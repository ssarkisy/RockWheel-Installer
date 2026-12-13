//! Linux: the iPod's disks as udisks2 sees them (plan §3.1), without
//! administrator rights: a Drive on USB whose vendor or model says iPod (as
//! install.sh reads lsblk's VENDOR and MODEL), its whole disk's Block and
//! partitions, the music volume's file system, label, serial and mount
//! point. The USB product ID comes from sysfs, above the disk's device.
//! Nothing here opens a disk device. The parsing is plain code, tested on
//! every system from saved answers.

use crate::state::{DiskFormat, IpodDisk};
use crate::udisks::{self, flag, iface, number, text, Objects, BLOCK, DRIVE, TABLE};
use std::path::{Path, PathBuf};

/// A whole disk's kernel name: `sdb` (a USB disk), or `loop3`, which only a
/// debug build's test device can name
pub fn is_whole_disk_name(name: &str) -> bool {
    let digits = |s: &str| !s.is_empty() && s.len() <= 3 && s.bytes().all(|b| b.is_ascii_digit());
    if let Some(r) = name.strip_prefix("sd") {
        return !r.is_empty() && r.len() <= 3 && r.bytes().all(|b| b.is_ascii_lowercase());
    }
    name.strip_prefix("loop").is_some_and(digits)
}

/// A partition's kernel name of that disk: `sdb2` of `sdb`, `loop3p2` of `loop3`
pub fn is_partition_of(partition: &str, disk: &str) -> bool {
    let Some(rest) = partition.strip_prefix(disk) else { return false };
    let rest = if disk.starts_with("loop") { rest.strip_prefix('p').unwrap_or("") } else { rest };
    is_whole_disk_name(disk) && !rest.is_empty() && rest.len() <= 3 && rest.bytes().all(|b| b.is_ascii_digit())
}

/// install.sh's `*[iI][pP][oO][dD]*`, on the drive's vendor or model
pub fn looks_like_ipod(vendor: &str, model: &str) -> bool {
    vendor.to_ascii_lowercase().contains("ipod") || model.to_ascii_lowercase().contains("ipod")
}

/// A FAT volume's serial number from udisks' IdUUID (`1A2B-3C4D`)
pub fn fat_serial(uuid: &str) -> Option<u32> {
    let (a, b) = uuid.split_once('-')?;
    if a.len() != 4 || b.len() != 4 {
        return None;
    }
    u32::from_str_radix(&format!("{a}{b}"), 16).ok()
}

/// The whole disks to consider: a Drive on USB that says iPod, each with its
/// whole disk's Block object; and `test_device` (`/dev/loop3`, a debug
/// build's only), whatever it says
pub fn ipod_blocks(objs: &Objects, test_device: Option<&str>) -> Vec<String> {
    let mut out = Vec::new();
    for (path, ifaces) in objs {
        let Some(b) = ifaces.get(BLOCK) else { continue };
        if ifaces.contains_key(udisks::PARTITION) {
            continue;
        }
        let dev = text(b, "Device").unwrap_or_default();
        let Some(name) = dev.strip_prefix("/dev/") else { continue };
        if test_device.is_some_and(|t| t == dev) {
            if is_whole_disk_name(name) {
                out.push(path.clone());
            }
            continue;
        }
        let Some(drive) = text(b, "Drive").and_then(|d| iface(objs, &d, DRIVE).cloned()) else { continue };
        let usb = text(&drive, "ConnectionBus").as_deref() == Some("usb");
        let (vendor, model) = (text(&drive, "Vendor").unwrap_or_default(), text(&drive, "Model").unwrap_or_default());
        let plain = (vendor.trim(), model.trim()) == crate::classic::PLAIN_INQUIRY;
        let says = looks_like_ipod(&vendor, &model) || plain;
        if usb && says && name.starts_with("sd") && is_whole_disk_name(name) {
            out.push(path.clone());
        }
    }
    out
}

/// What a listed iPod disk is, without reading anything on it: as the Mac's
/// candidate, an Apple partition map or an HFS+ volume is Mac-formatted, a
/// FAT32 volume is the music volume
pub fn candidate(objs: &Objects, disk_block: &str, sys: Option<&Sys>, free: impl Fn(&Path) -> Option<u64>) -> Option<IpodDisk> {
    let b = iface(objs, disk_block, BLOCK)?;
    let disk = udisks::device_name(objs, disk_block)?;
    let table = iface(objs, disk_block, TABLE).and_then(|t| text(t, "Type")).unwrap_or_default();
    let parts = udisks::partitions(objs, disk_block);
    let id = |p: &String, k: &str| iface(objs, p, BLOCK).and_then(|x| text(x, k)).unwrap_or_default();
    let hfs = parts.iter().find(|p| matches!(id(p, "IdType").as_str(), "hfsplus" | "hfsx" | "hfs"));
    let fat = parts.iter().find(|p| id(p, "IdType") == "vfat");
    let mounted = |p: &String| !udisks::mount_points(objs, p).is_empty();
    let (format, part) = if matches!(table.as_str(), "mac" | "apm") || hfs.is_some() {
        (DiskFormat::MacHfs, hfs)
    } else if let Some(p) = fat {
        if id(p, "IdVersion") == "FAT32" {
            (DiskFormat::Fat32, Some(p))
        } else {
            (DiskFormat::Other, Some(p))
        }
    } else if let Some(p) = parts.iter().find(|p| mounted(p)) {
        (DiskFormat::Other, Some(p))
    } else {
        (DiskFormat::NoVolume, None)
    };
    let classic = sys.and_then(|s| classic_facts(objs, disk_block, s)).and_then(crate::classic::accept);
    // a plain drive whose volume isn't the classic's is another model's
    let drive = text(b, "Drive").and_then(|d| iface(objs, &d, DRIVE));
    let names = drive.map(|d| (text(d, "Vendor").unwrap_or_default(), text(d, "Model").unwrap_or_default()));
    if classic.is_none() && names.is_some_and(|(v, m)| (v.trim(), m.trim()) == crate::classic::PLAIN_INQUIRY) {
        return None;
    }
    let mount = part.and_then(|p| udisks::mount_points(objs, p).into_iter().next()).map(PathBuf::from);
    let label = part.map(|p| id(p, "IdLabel")).filter(|l| !l.is_empty());
    let serial = part.filter(|_| format == DiskFormat::Fat32).and_then(|p| fat_serial(&id(p, "IdUUID")));
    Some(IpodDisk {
        disk,
        format,
        volume_name: label,
        free_bytes: mount.as_deref().and_then(&free),
        mount_point: mount,
        partition: part.and_then(|p| udisks::device_name(objs, p)),
        volume_serial: serial,
        disk_bytes: number(b, "Size").filter(|&n| n > 0),
        usb_product: sys.filter(|s| s.vid == crate::model::APPLE_USB_VENDOR).map(|s| s.pid),
        classic,
    })
}

/// The disks that look like iPods, as candidates
pub fn candidates(
    objs: &Objects,
    test_device: Option<&str>,
    sys: impl Fn(&str) -> Option<Sys>,
    free: impl Fn(&Path) -> Option<u64>,
) -> Vec<IpodDisk> {
    ipod_blocks(objs, test_device)
        .iter()
        .filter_map(|b| {
            let name = udisks::device_name(objs, b)?;
            candidate(objs, b, sys(name.trim_start_matches("/dev/")).as_ref(), &free)
        })
        .collect()
}

/// What sysfs says above a whole disk: its USB device's IDs and serial
/// number, and the disk's logical block size
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Sys {
    pub vid: u16,
    pub pid: u16,
    pub serial: Option<String>,
    pub block: u32,
}

/// C1's inputs for a classic candidate: udisks' table, partitions and
/// file systems, sysfs's IDs and block size, the drive's INQUIRY names
pub fn classic_facts(objs: &Objects, disk_block: &str, sys: &Sys) -> Option<crate::classic::Facts> {
    use crate::classic::{Facts, Part, Scheme};
    let drive = iface(objs, disk_block, BLOCK).and_then(|b| text(b, "Drive")).and_then(|d| iface(objs, &d, DRIVE));
    let inquiry = drive.and_then(|d| Some((text(d, "Vendor")?, text(d, "Model")?)));
    if !crate::classic::is_candidate(sys.vid, sys.pid, inquiry.as_ref().map(|(v, m)| (v.as_str(), m.as_str()))) {
        return None;
    }
    let scheme = match iface(objs, disk_block, TABLE).and_then(|t| text(t, "Type")).as_deref() {
        Some("dos") => Scheme::Mbr,
        Some("mac" | "apm") => Scheme::Apm,
        _ => Scheme::Other,
    };
    let parts = udisks::partitions(objs, disk_block)
        .iter()
        .filter_map(|p| {
            let part = iface(objs, p, udisks::PARTITION)?;
            let ty = text(part, "Type").unwrap_or_default();
            let hex = ty.strip_prefix("0x").and_then(|h| u8::from_str_radix(h, 16).ok());
            Some(Part {
                offset: number(part, "Offset")?,
                bytes: number(part, "Size")?,
                mbr_type: (scheme == Scheme::Mbr).then_some(hex).flatten(),
                apm_type: (scheme == Scheme::Apm).then_some(ty),
                fs: iface(objs, p, BLOCK).and_then(|b| text(b, "IdType")).as_deref() == Some("vfat"),
                mount: udisks::mount_points(objs, p).into_iter().next().map(PathBuf::from),
                id: Some(p.clone()),
            })
        })
        .collect();
    Some(Facts {
        block: sys.block,
        bytes: iface(objs, disk_block, BLOCK).and_then(|b| number(b, "Size")).unwrap_or(0),
        scheme,
        parts,
        vid: sys.vid,
        pid: sys.pid,
        serial: sys.serial.clone(),
        inquiry,
    })
}

pub fn sys(name: &str) -> Option<Sys> {
    sys_in(Path::new("/sys/class/block"), name)
}

pub fn sys_in(class_block: &Path, name: &str) -> Option<Sys> {
    if !is_whole_disk_name(name) {
        return None;
    }
    let read = |p: &Path, f: &str| std::fs::read_to_string(p.join(f)).ok().map(|s| s.trim().to_string());
    let block = read(&class_block.join(name), "queue/logical_block_size").and_then(|b| b.parse().ok()).unwrap_or(0);
    let mut p = std::fs::canonicalize(class_block.join(name)).ok()?;
    while p.pop() {
        if let (Some(v), Some(pid)) = (read(&p, "idVendor"), read(&p, "idProduct")) {
            let serial = read(&p, "serial").filter(|s| !s.is_empty());
            return Some(Sys { vid: u16::from_str_radix(&v, 16).ok()?, pid: u16::from_str_radix(&pid, 16).ok()?, serial, block });
        }
    }
    None
}

/// The drive a whole disk's Block is on, when it has one (a loop device has
/// none), and whether udisks may power it off
pub fn drive_of(objs: &Objects, disk_block: &str) -> Option<(String, bool)> {
    let d = iface(objs, disk_block, BLOCK).and_then(|b| text(b, "Drive")).filter(|d| d != "/")?;
    let can = iface(objs, &d, DRIVE).is_some_and(|x| flag(x, "CanPowerOff"));
    Some((d, can))
}

/// The USB product ID above a block device in sysfs: the nearest parent
/// with `idVendor` and `idProduct`, for Apple's vendor ID only
pub fn usb_product(name: &str) -> Option<u16> {
    usb_product_in(Path::new("/sys/class/block"), name)
}

pub fn usb_product_in(class_block: &Path, name: &str) -> Option<u16> {
    sys_in(class_block, name).filter(|s| s.vid == crate::model::APPLE_USB_VENDOR).map(|s| s.pid)
}

/// Debug builds only: `RW_DEV_DISK=/dev/loopN` is offered as an iPod, for
/// trying the app on a synthetic image in a Linux VM
pub fn test_device() -> Option<String> {
    if cfg!(debug_assertions) {
        std::env::var("RW_DEV_DISK").ok().filter(|d| d.starts_with("/dev/loop"))
    } else {
        None
    }
}

/// What find_ipods says when udisks2 isn't there to ask: the window tells
/// it by this word
pub const NO_UDISKS: &str = "no_udisks";

#[cfg(all(target_os = "linux", feature = "udisks"))]
pub fn find_ipods() -> Result<Vec<IpodDisk>, String> {
    let bus = udisks::Bus::system().map_err(|_| NO_UDISKS.to_string())?;
    let objs = bus.objects().map_err(|e| if e.no_service() { NO_UDISKS.to_string() } else { format!("udisks2: {e}") })?;
    Ok(candidates(&objs, test_device().as_deref(), sys, super::free_bytes))
}

#[cfg(test)]
mod tests {
    use super::*;

    /// udisks2's answer for a Video on the stock firmware as a winpod,
    /// mounted by KDE, beside a USB stick and the computer's own disk.
    /// Written after udisks' documented properties and the VM's answers for
    /// loop devices (linux/out/udisks-*.json), not captured from an iPod.
    pub(crate) const WINPOD: &str = r#"{
  "/org/freedesktop/UDisks2/drives/Apple_iPod_000A27001A2B3C4D": {
    "org.freedesktop.UDisks2.Drive": {
      "Vendor": "Apple", "Model": "iPod", "Revision": "1.62", "Serial": "000A27001A2B3C4D",
      "ConnectionBus": "usb", "Removable": true, "Ejectable": true, "CanPowerOff": true,
      "Size": 30005821440, "MediaRemovable": true
    }
  },
  "/org/freedesktop/UDisks2/block_devices/sdb": {
    "org.freedesktop.UDisks2.Block": {
      "Device": "/dev/sdb", "PreferredDevice": "/dev/sdb", "DeviceNumber": 2064, "Size": 30005821440,
      "Drive": "/org/freedesktop/UDisks2/drives/Apple_iPod_000A27001A2B3C4D", "ReadOnly": false,
      "IdUsage": "", "IdType": "", "IdLabel": "", "IdUUID": "", "HintSystem": false
    },
    "org.freedesktop.UDisks2.PartitionTable": { "Type": "dos", "Partitions": [
      "/org/freedesktop/UDisks2/block_devices/sdb1", "/org/freedesktop/UDisks2/block_devices/sdb2"] }
  },
  "/org/freedesktop/UDisks2/block_devices/sdb1": {
    "org.freedesktop.UDisks2.Block": { "Device": "/dev/sdb1", "Size": 84213760,
      "Drive": "/org/freedesktop/UDisks2/drives/Apple_iPod_000A27001A2B3C4D", "IdUsage": "", "IdType": "" },
    "org.freedesktop.UDisks2.Partition": { "Number": 1, "Type": "0x00",
      "Table": "/org/freedesktop/UDisks2/block_devices/sdb", "Offset": 32256, "Size": 84213760 }
  },
  "/org/freedesktop/UDisks2/block_devices/sdb2": {
    "org.freedesktop.UDisks2.Block": { "Device": "/dev/sdb2", "Size": 29921509376,
      "Drive": "/org/freedesktop/UDisks2/drives/Apple_iPod_000A27001A2B3C4D",
      "IdUsage": "filesystem", "IdType": "vfat", "IdVersion": "FAT32", "IdLabel": "IPOD", "IdUUID": "1A2B-3C4D" },
    "org.freedesktop.UDisks2.Partition": { "Number": 2, "Type": "0x0b",
      "Table": "/org/freedesktop/UDisks2/block_devices/sdb" },
    "org.freedesktop.UDisks2.Filesystem": { "MountPoints": ["/run/media/deck/IPOD"], "Size": 29921509376 }
  },
  "/org/freedesktop/UDisks2/drives/SanDisk_Ultra_1234": {
    "org.freedesktop.UDisks2.Drive": { "Vendor": "SanDisk", "Model": "Ultra", "ConnectionBus": "usb", "CanPowerOff": true }
  },
  "/org/freedesktop/UDisks2/block_devices/sdc": {
    "org.freedesktop.UDisks2.Block": { "Device": "/dev/sdc", "Size": 32000000000,
      "Drive": "/org/freedesktop/UDisks2/drives/SanDisk_Ultra_1234" }
  },
  "/org/freedesktop/UDisks2/drives/Samsung_SSD_990": {
    "org.freedesktop.UDisks2.Drive": { "Vendor": "", "Model": "Samsung SSD 990 PRO 1TB", "ConnectionBus": "" }
  },
  "/org/freedesktop/UDisks2/block_devices/nvme0n1": {
    "org.freedesktop.UDisks2.Block": { "Device": "/dev/nvme0n1", "Size": 1000204886016,
      "Drive": "/org/freedesktop/UDisks2/drives/Samsung_SSD_990" }
  },
  "/org/freedesktop/UDisks2/block_devices/loop3": {
    "org.freedesktop.UDisks2.Block": { "Device": "/dev/loop3", "Size": 30005821440, "Drive": "/" },
    "org.freedesktop.UDisks2.Loop": { "BackingFile": "/tmp/video.img" }
  },
  "/org/freedesktop/UDisks2/Manager": { "org.freedesktop.UDisks2.Manager": { "Version": "2.10.1" } }
}"#;

    fn saved(json: &str) -> Objects {
        serde_json::from_str(json).expect("a saved answer")
    }

    #[test]
    fn names() {
        for ok in ["sda", "sdb", "sdaa", "loop0", "loop127"] {
            assert!(is_whole_disk_name(ok), "{ok}");
        }
        for bad in ["sd", "sdb1", "sdB", "nvme0n1", "/dev/sdb", "loop", "loop1234", "loopx", "mmcblk0", "sdb ", "../sdb"] {
            assert!(!is_whole_disk_name(bad), "{bad}");
        }
        assert!(is_partition_of("sdb2", "sdb"));
        assert!(is_partition_of("loop3p2", "loop3"));
        for (p, d) in [("sdc2", "sdb"), ("sdb", "sdb"), ("sdbx", "sdb"), ("loop32", "loop3"), ("sdb2", "nvme0n1")] {
            assert!(!is_partition_of(p, d), "{p} of {d}");
        }
        assert!(looks_like_ipod("Apple", "iPod"));
        assert!(looks_like_ipod("Apple", "IPOD"));
        assert!(!looks_like_ipod("Apple", "Studio Display"));
        assert_eq!(fat_serial("1A2B-3C4D"), Some(0x1A2B_3C4D));
        assert_eq!(fat_serial("1a2b-3c4d"), Some(0x1A2B_3C4D));
        for bad in ["", "1A2B3C4D", "1A2B-3C4", "e3b0c442-98fc-1c14-9afb-f4c8996fb924", "XXXX-YYYY"] {
            assert_eq!(fat_serial(bad), None, "{bad}");
        }
    }

    #[test]
    fn a_winpod_beside_other_disks() {
        let o = saved(WINPOD);
        let found = candidates(&o, None, |n| (n == "sdb").then_some(Sys { vid: 0x05ac, pid: 0x1209, serial: None, block: 512 }), |m| {
            assert_eq!(m, Path::new("/run/media/deck/IPOD"));
            Some(11_400_000_000)
        });
        assert_eq!(found.len(), 1, "{found:?}");
        let c = &found[0];
        assert_eq!(c.disk, "sdb");
        assert_eq!(c.format, DiskFormat::Fat32);
        assert_eq!(c.partition.as_deref(), Some("sdb2"));
        assert_eq!(c.volume_name.as_deref(), Some("IPOD"));
        assert_eq!(c.mount_point.as_deref(), Some(Path::new("/run/media/deck/IPOD")));
        assert_eq!(c.volume_serial, Some(0x1A2B_3C4D));
        assert_eq!(c.disk_bytes, Some(30005821440));
        assert_eq!(c.free_bytes, Some(11_400_000_000));
        assert_eq!(c.usb_product, Some(0x1209));
        assert_eq!(
            drive_of(&o, "/org/freedesktop/UDisks2/block_devices/sdb"),
            Some(("/org/freedesktop/UDisks2/drives/Apple_iPod_000A27001A2B3C4D".into(), true))
        );
        assert_eq!(drive_of(&o, "/org/freedesktop/UDisks2/block_devices/loop3"), None);
        // the main screen's state: one iPod, its volume read
        let st = crate::state::decide(found, |m| {
            assert_eq!(m, Path::new("/run/media/deck/IPOD"));
            crate::state::Installed::StockOnly
        });
        assert!(matches!(st, crate::state::IpodState::One { .. }), "{st:?}");
    }

    #[test]
    fn a_test_device_only_when_named() {
        let o = saved(WINPOD);
        let found = candidates(&o, Some("/dev/loop3"), |_| None, |_| None);
        assert_eq!(found.iter().map(|c| c.disk.as_str()).collect::<Vec<_>>(), ["loop3", "sdb"]);
        let loop3 = &found[0];
        assert_eq!(loop3.format, DiskFormat::NoVolume);
        // a test device that isn't a loop device's name: nothing more
        assert_eq!(candidates(&o, Some("/dev/nvme0n1"), |_| None, |_| None).len(), 1);
    }

    #[test]
    fn unmounted_and_mac_formatted() {
        let unmounted = WINPOD.replace(r#""MountPoints": ["/run/media/deck/IPOD"]"#, r#""MountPoints": []"#);
        let c = &candidates(&saved(&unmounted), None, |_| None, |_| panic!("nothing mounted to measure"))[0];
        assert_eq!(c.format, DiskFormat::Fat32);
        assert_eq!(c.mount_point, None);
        assert_eq!(c.partition.as_deref(), Some("sdb2"));
        assert_eq!(crate::state::decide(vec![c.clone()], |_| panic!("no volume")), crate::state::IpodState::NoMusicVolume { ipod: c.clone() });

        // the Apple partition map (libblkid's "mac"), its HFS+ volume
        // mounted read-only by the kernel
        let macpod = WINPOD
            .replace(r#""Type": "dos""#, r#""Type": "mac""#)
            .replace(r#""IdType": "vfat", "IdVersion": "FAT32", "IdLabel": "IPOD""#, r#""IdType": "hfsplus", "IdVersion": "", "IdLabel": "Alex's iPod""#);
        let c = &candidates(&saved(&macpod), None, |_| None, |_| None)[0];
        assert_eq!(c.format, DiskFormat::MacHfs);
        assert_eq!(c.volume_name.as_deref(), Some("Alex's iPod"));
        assert_eq!(c.volume_serial, None);
        let st = crate::state::decide(vec![c.clone()], |_| panic!("a macpod's volume isn't read"));
        assert_eq!(st, crate::state::IpodState::MacFormatted { ipod: c.clone() });

        // FAT16: neither the music volume nor Mac's
        let fat16 = WINPOD.replace(r#""IdVersion": "FAT32""#, r#""IdVersion": "FAT16""#);
        assert_eq!(candidates(&saved(&fat16), None, |_| None, |_| None)[0].format, DiskFormat::Other);
        // no partitions udisks knows
        let bare = r#"{
          "/org/freedesktop/UDisks2/drives/A": {"org.freedesktop.UDisks2.Drive": {"Vendor": "Apple", "Model": "iPod", "ConnectionBus": "usb"}},
          "/org/freedesktop/UDisks2/block_devices/sdd": {"org.freedesktop.UDisks2.Block": {"Device": "/dev/sdd", "Size": 0, "Drive": "/org/freedesktop/UDisks2/drives/A"}}
        }"#;
        let c = &candidates(&saved(bare), None, |_| None, |_| None)[0];
        assert_eq!((c.disk.as_str(), &c.format, c.disk_bytes), ("sdd", &DiskFormat::NoVolume, None));
    }

    /// An iPod on another bus, or one udisks calls by another name, isn't
    /// taken; two iPods are two candidates
    #[test]
    fn what_isnt_an_ipod_and_two_that_are() {
        let sata = WINPOD.replacen(r#""ConnectionBus": "usb""#, r#""ConnectionBus": "sdio""#, 1);
        assert!(candidates(&saved(&sata), None, |_| None, |_| None).is_empty());
        let two = WINPOD.replace(
            r#""/org/freedesktop/UDisks2/drives/SanDisk_Ultra_1234": {
    "org.freedesktop.UDisks2.Drive": { "Vendor": "SanDisk", "Model": "Ultra""#,
            r#""/org/freedesktop/UDisks2/drives/SanDisk_Ultra_1234": {
    "org.freedesktop.UDisks2.Drive": { "Vendor": "Apple", "Model": "iPod""#,
        );
        let st = crate::state::decide(candidates(&saved(&two), None, |_| None, |_| None), |_| crate::state::Installed::StockOnly);
        assert_eq!(st, crate::state::IpodState::MoreThanOne { count: 2 });
    }

    #[test]
    fn usb_product_from_a_sysfs_tree() {
        let root = std::env::temp_dir().join(format!("rw-sysfs-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&root);
        let dev = root.join("devices/pci0000:00/usb1/1-2");
        let blk = dev.join("1-2:1.0/host6/target6:0:0/6:0:0:0/block/sdb");
        std::fs::create_dir_all(&blk).unwrap();
        std::fs::write(dev.join("idVendor"), "05ac\n").unwrap();
        std::fs::write(dev.join("idProduct"), "1209\n").unwrap();
        let class = root.join("class/block");
        std::fs::create_dir_all(&class).unwrap();
        #[cfg(unix)]
        std::os::unix::fs::symlink(&blk, class.join("sdb")).unwrap();
        #[cfg(unix)]
        {
            assert_eq!(usb_product_in(&class, "sdb"), Some(0x1209));
            std::fs::write(dev.join("idVendor"), "0781\n").unwrap();
            assert_eq!(usb_product_in(&class, "sdb"), None, "not Apple's");
        }
        assert_eq!(usb_product_in(&class, "../sdb"), None);
        assert_eq!(usb_product_in(&class, "sdz"), None);
        std::fs::remove_dir_all(&root).unwrap();
    }
}
