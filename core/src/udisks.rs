//! udisks2, the Linux service that manages disks, over the system bus (plan
//! §3.1): what it says about the disks, as plain data the tests build from
//! saved answers, and on Linux the few calls the app makes:
//!
//! - `GetManagedObjects`: every Drive, Block, Partition, PartitionTable and
//!   Filesystem it knows, with their properties ([`Objects`]);
//! - `Block.OpenDevice`: the whole disk opened by udisks after polkit's
//!   password dialog, the descriptor handed over the bus (linux_disk.rs);
//! - `Filesystem.Unmount` and `Mount` around the bootloader's write;
//! - `Drive.PowerOff`, else `Drive.Eject`, for the eject.
//!
//! Properties are kept as JSON values: strings and object paths as strings,
//! numbers as numbers, NUL-terminated byte strings (`ay`, the device's path,
//! mount points) as strings, lists of them as lists. A saved answer is
//! that, written out as JSON.

use serde_json::Value;
use std::collections::BTreeMap;

pub const SERVICE: &str = "org.freedesktop.UDisks2";
pub const DRIVE: &str = "org.freedesktop.UDisks2.Drive";
pub const BLOCK: &str = "org.freedesktop.UDisks2.Block";
pub const PARTITION: &str = "org.freedesktop.UDisks2.Partition";
pub const TABLE: &str = "org.freedesktop.UDisks2.PartitionTable";
pub const FILESYSTEM: &str = "org.freedesktop.UDisks2.Filesystem";

/// One interface's properties
pub type Props = BTreeMap<String, Value>;
/// Object path → interface → properties, as GetManagedObjects answers
pub type Objects = BTreeMap<String, BTreeMap<String, Props>>;

pub fn text(p: &Props, key: &str) -> Option<String> {
    p.get(key).and_then(Value::as_str).map(str::to_string)
}

pub fn number(p: &Props, key: &str) -> Option<u64> {
    p.get(key).and_then(Value::as_u64)
}

pub fn flag(p: &Props, key: &str) -> bool {
    p.get(key).and_then(Value::as_bool).unwrap_or(false)
}

pub fn texts(p: &Props, key: &str) -> Vec<String> {
    match p.get(key) {
        Some(Value::Array(a)) => a.iter().filter_map(Value::as_str).map(str::to_string).collect(),
        _ => Vec::new(),
    }
}

/// An object's interface, if it has it
pub fn iface<'a>(objs: &'a Objects, path: &str, name: &str) -> Option<&'a Props> {
    objs.get(path).and_then(|i| i.get(name))
}

/// The Block object whose device is `/dev/<name>`
pub fn block_of(objs: &Objects, name: &str) -> Option<String> {
    let dev = format!("/dev/{name}");
    objs.iter()
        .find(|(_, i)| i.get(BLOCK).and_then(|b| text(b, "Device")).as_deref() == Some(dev.as_str()))
        .map(|(p, _)| p.clone())
}

/// The kernel's name of a Block object's device: `sdb` of `/dev/sdb`
pub fn device_name(objs: &Objects, block: &str) -> Option<String> {
    let dev = text(iface(objs, block, BLOCK)?, "Device")?;
    dev.strip_prefix("/dev/").map(str::to_string)
}

/// The partitions of a whole disk's Block object, by their Table property,
/// in their number's order
pub fn partitions(objs: &Objects, disk_block: &str) -> Vec<String> {
    let mut v: Vec<(u64, String)> = objs
        .iter()
        .filter_map(|(p, i)| {
            let part = i.get(PARTITION)?;
            (text(part, "Table").as_deref() == Some(disk_block)).then(|| (number(part, "Number").unwrap_or(0), p.clone()))
        })
        .collect();
    v.sort();
    v.into_iter().map(|(_, p)| p).collect()
}

/// Where a Block object's file system is mounted, if it has one
pub fn mount_points(objs: &Objects, block: &str) -> Vec<String> {
    iface(objs, block, FILESYSTEM).map(|f| texts(f, "MountPoints")).unwrap_or_default()
}

/// A udisks error: its D-Bus name and message
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct CallError {
    pub name: String,
    pub message: String,
}

impl std::fmt::Display for CallError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "{}: {}", self.name, self.message)
    }
}

impl CallError {
    fn is(&self, suffix: &str) -> bool {
        self.name.strip_prefix("org.freedesktop.UDisks2.Error.").is_some_and(|n| n == suffix)
    }
    /// The password dialog was cancelled
    pub fn dismissed(&self) -> bool {
        self.is("NotAuthorizedDismissed")
    }
    /// polkit could have asked, and nothing could: no authentication agent
    /// in the session, or interaction not allowed
    pub fn no_agent(&self) -> bool {
        self.is("NotAuthorizedCanObtain")
    }
    /// The password was refused, or the user may not do this at all
    pub fn not_authorized(&self) -> bool {
        self.is("NotAuthorized")
    }
    /// The device or a file system on it is in use
    pub fn busy(&self) -> bool {
        self.is("DeviceBusy") || self.message.to_ascii_lowercase().contains("busy")
    }
    pub fn not_mounted(&self) -> bool {
        self.is("NotMounted")
    }
    pub fn already_mounted(&self) -> bool {
        self.is("AlreadyMounted")
    }
    /// udisks isn't there to answer: not installed, or not running
    pub fn no_service(&self) -> bool {
        self.name == "org.freedesktop.DBus.Error.ServiceUnknown"
            || self.name == "org.freedesktop.DBus.Error.NameHasNoOwner"
            || self.name == "org.freedesktop.DBus.Error.Spawn.ServiceNotFound"
            || self.name == "no_bus"
    }
}

#[cfg(all(target_os = "linux", feature = "udisks"))]
pub use bus::Bus;

#[cfg(all(target_os = "linux", feature = "udisks"))]
mod bus {
    use super::*;
    use std::collections::HashMap;
    use std::os::fd::OwnedFd;
    use zbus::blocking::{Connection, Proxy};
    use zbus::zvariant::{OwnedValue, Value as ZValue};

    const ROOT: &str = "/org/freedesktop/UDisks2";

    /// The system bus, and udisks2 on it. polkit keeps an administrator's
    /// password for the calling process for a few minutes (auth_admin_keep):
    /// within that time later calls from this process, through this Bus or
    /// another, aren't asked again (a Deck's three opens: 11 s with the
    /// dialog, then none).
    pub struct Bus {
        conn: Connection,
    }

    fn call_error(e: zbus::Error) -> CallError {
        match e {
            zbus::Error::MethodError(name, desc, _) => CallError { name: name.to_string(), message: desc.unwrap_or_default() },
            zbus::Error::FDO(e) => {
                let s = e.to_string();
                let (name, message) = s.split_once(':').map(|(a, b)| (a.trim().to_string(), b.trim().to_string())).unwrap_or((s.clone(), s));
                CallError { name: format!("org.freedesktop.DBus.Error.{name}"), message }
            }
            e => CallError { name: "zbus".into(), message: e.to_string() },
        }
    }

    /// A NUL-terminated byte string (`ay`)
    fn bytes(v: &ZValue) -> Option<String> {
        let ZValue::Array(a) = v else { return None };
        let mut out = Vec::new();
        for x in a.iter() {
            match x {
                ZValue::U8(c) => out.push(*c),
                _ => return None,
            }
        }
        while out.last() == Some(&0) {
            out.pop();
        }
        Some(String::from_utf8_lossy(&out).into_owned())
    }

    /// A property as JSON (the module's comment says how)
    pub(super) fn json(v: &ZValue) -> Value {
        match v {
            ZValue::Str(s) => Value::from(s.as_str()),
            ZValue::ObjectPath(p) => Value::from(p.as_str()),
            ZValue::Bool(b) => Value::from(*b),
            ZValue::U8(n) => Value::from(*n),
            ZValue::U16(n) => Value::from(*n),
            ZValue::U32(n) => Value::from(*n),
            ZValue::U64(n) => Value::from(*n),
            ZValue::I16(n) => Value::from(*n),
            ZValue::I32(n) => Value::from(*n),
            ZValue::I64(n) => Value::from(*n),
            ZValue::Array(a) => {
                if let Some(s) = bytes(v) {
                    return Value::from(s);
                }
                let items: Vec<Value> = a.iter().map(|x| bytes(x).map(Value::from).unwrap_or_else(|| json(x))).collect();
                Value::Array(items)
            }
            ZValue::Value(inner) => json(inner),
            _ => Value::Null,
        }
    }

    impl Bus {
        pub fn system() -> Result<Bus, CallError> {
            let conn = Connection::system().map_err(|e| CallError { name: "no_bus".into(), message: e.to_string() })?;
            Ok(Bus { conn })
        }

        fn proxy(&self, path: &str, iface: &str) -> Result<Proxy<'_>, CallError> {
            Proxy::new(&self.conn, SERVICE, path.to_string(), iface.to_string()).map_err(call_error)
        }

        pub fn objects(&self) -> Result<Objects, CallError> {
            let om = zbus::blocking::fdo::ObjectManagerProxy::builder(&self.conn)
                .destination(SERVICE)
                .and_then(|b| b.path(ROOT))
                .and_then(|b| b.build())
                .map_err(call_error)?;
            let all = om.get_managed_objects().map_err(|e| call_error(e.into()))?;
            let mut out = Objects::new();
            for (path, ifaces) in all {
                let mut m = BTreeMap::new();
                for (name, props) in ifaces {
                    let p: Props = props.iter().map(|(k, v): (&String, &OwnedValue)| (k.clone(), json(v))).collect();
                    m.insert(name.to_string(), p);
                }
                out.insert(path.to_string(), m);
            }
            Ok(out)
        }

        /// `Block.OpenDevice(mode, {flags})`: "r" or "rw", and open(2)'s
        /// flags udisks allows (O_DIRECT, O_EXCL, O_SYNC, O_CLOEXEC). polkit's
        /// dialog shows here, when it asks.
        pub fn open_device(&self, block: &str, mode: &str, flags: i32) -> Result<OwnedFd, CallError> {
            let mut opts: HashMap<&str, ZValue> = HashMap::new();
            opts.insert("flags", ZValue::from(flags));
            let fd: zbus::zvariant::OwnedFd = self.proxy(block, BLOCK)?.call("OpenDevice", &(mode, opts)).map_err(call_error)?;
            Ok(OwnedFd::from(fd))
        }

        /// `Filesystem.Unmount({})`
        pub fn unmount(&self, block: &str) -> Result<(), CallError> {
            let opts: HashMap<&str, ZValue> = HashMap::new();
            self.proxy(block, FILESYSTEM)?.call::<_, _, ()>("Unmount", &(opts,)).map_err(call_error)
        }

        /// `Filesystem.Mount({})`: where it is mounted now
        pub fn mount(&self, block: &str) -> Result<String, CallError> {
            let opts: HashMap<&str, ZValue> = HashMap::new();
            self.proxy(block, FILESYSTEM)?.call::<_, _, String>("Mount", &(opts,)).map_err(call_error)
        }

        /// `Drive.PowerOff({})`
        pub fn power_off(&self, drive: &str) -> Result<(), CallError> {
            let opts: HashMap<&str, ZValue> = HashMap::new();
            self.proxy(drive, DRIVE)?.call::<_, _, ()>("PowerOff", &(opts,)).map_err(call_error)
        }

        /// `Drive.Eject({})`
        pub fn eject(&self, drive: &str) -> Result<(), CallError> {
            let opts: HashMap<&str, ZValue> = HashMap::new();
            self.proxy(drive, DRIVE)?.call::<_, _, ()>("Eject", &(opts,)).map_err(call_error)
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    pub(crate) fn saved(json: &str) -> Objects {
        serde_json::from_str(json).expect("a saved answer")
    }

    #[test]
    fn errors_by_name() {
        let e = |n: &str, m: &str| CallError { name: n.into(), message: m.into() };
        assert!(e("org.freedesktop.UDisks2.Error.NotAuthorizedDismissed", "").dismissed());
        assert!(e("org.freedesktop.UDisks2.Error.NotAuthorizedCanObtain", "").no_agent());
        assert!(!e("org.freedesktop.UDisks2.Error.NotAuthorizedCanObtain", "").not_authorized());
        assert!(e("org.freedesktop.UDisks2.Error.NotAuthorized", "").not_authorized());
        assert!(e("org.freedesktop.UDisks2.Error.DeviceBusy", "").busy());
        assert!(e("org.freedesktop.UDisks2.Error.Failed", "Error opening device /dev/sdb: Device or resource busy").busy());
        assert!(!e("org.freedesktop.UDisks2.Error.Failed", "Error opening device /dev/sdb: No such device").busy());
        assert!(e("org.freedesktop.DBus.Error.ServiceUnknown", "The name is not activatable").no_service());
        assert!(e("no_bus", "x").no_service());
        assert!(e("org.freedesktop.UDisks2.Error.AlreadyMounted", "").already_mounted());
        assert!(e("org.freedesktop.UDisks2.Error.NotMounted", "").not_mounted());
        // another service's error of the same last word isn't udisks'
        assert!(!e("org.example.Error.NotAuthorizedDismissed", "").dismissed());
    }

    #[test]
    fn lookups() {
        let o = saved(
            r#"{
            "/org/freedesktop/UDisks2/block_devices/sdb": {"org.freedesktop.UDisks2.Block": {"Device": "/dev/sdb"}},
            "/org/freedesktop/UDisks2/block_devices/sdb2": {
              "org.freedesktop.UDisks2.Block": {"Device": "/dev/sdb2"},
              "org.freedesktop.UDisks2.Partition": {"Number": 2, "Table": "/org/freedesktop/UDisks2/block_devices/sdb"},
              "org.freedesktop.UDisks2.Filesystem": {"MountPoints": ["/run/media/deck/IPOD"]}},
            "/org/freedesktop/UDisks2/block_devices/sdb1": {
              "org.freedesktop.UDisks2.Block": {"Device": "/dev/sdb1"},
              "org.freedesktop.UDisks2.Partition": {"Number": 1, "Table": "/org/freedesktop/UDisks2/block_devices/sdb"}}
        }"#,
        );
        let disk = block_of(&o, "sdb").unwrap();
        assert_eq!(disk, "/org/freedesktop/UDisks2/block_devices/sdb");
        assert_eq!(block_of(&o, "sdc"), None);
        assert_eq!(device_name(&o, &disk).as_deref(), Some("sdb"));
        assert_eq!(
            partitions(&o, &disk),
            vec!["/org/freedesktop/UDisks2/block_devices/sdb1", "/org/freedesktop/UDisks2/block_devices/sdb2"]
        );
        assert_eq!(mount_points(&o, "/org/freedesktop/UDisks2/block_devices/sdb2"), vec!["/run/media/deck/IPOD"]);
        assert!(mount_points(&o, "/org/freedesktop/UDisks2/block_devices/sdb1").is_empty());
    }
}
