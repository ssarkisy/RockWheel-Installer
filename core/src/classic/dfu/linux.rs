//! Linux: the DFU device through usbfs (/dev/bus/usb), found in sysfs, as
//! ipoddfu.c's libusb backend uses it (configuration 1, interface 0 claimed
//! after the kernel's driver lets go, 500 ms per request).
//!
//! /dev/bus/usb is root's by default. The app asks once, before the steps,
//! for a udev rule in /run (gone at the next restart) that gives the
//! logged-in user 05ac:1223; the whole app never runs as root.

use super::{Bus, Control, OpenError, Setup, APPLE_VID, DFU_PID};
use std::fs::{File, OpenOptions};
use std::io;
use std::os::unix::io::AsRawFd;
use std::path::{Path, PathBuf};

pub const RULE_PATH: &str = "/run/udev/rules.d/70-rockwheel-dfu.rules";
pub const RULE: &str = "SUBSYSTEM==\"usb\", ATTR{idVendor}==\"05ac\", ATTR{idProduct}==\"1223\", TAG+=\"uaccess\", MODE=\"0660\"\n";

/// The fixed command pkexec runs: the rule written, udev told
pub fn rule_script() -> String {
    format!("mkdir -p /run/udev/rules.d && printf '%s\\n' '{}' > {RULE_PATH} && udevadm control --reload", RULE.trim_end())
}

/// The rule is there with exactly this content
pub fn rule_in_place() -> bool {
    crate::sysinfo::read_plain(Path::new(RULE_PATH), 4096).is_some_and(|b| b == RULE.as_bytes())
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum RuleError {
    /// No pkexec, no polkit agent, or the person said no
    Refused(String),
    /// It ran, and the rule isn't what was written
    NotWritten,
}

/// The rule, asked for through pkexec unless it is already in place
pub fn ensure_rule() -> Result<(), RuleError> {
    if rule_in_place() {
        return Ok(());
    }
    let out = std::process::Command::new("pkexec")
        .args(["/bin/sh", "-c"])
        .arg(rule_script())
        .output()
        .map_err(|e| RuleError::Refused(format!("pkexec: {e}")))?;
    if !out.status.success() {
        return Err(RuleError::Refused(format!("pkexec: {}", out.status)));
    }
    if rule_in_place() {
        Ok(())
    } else {
        Err(RuleError::NotWritten)
    }
}

const SYS: &str = "/sys/bus/usb/devices";

fn hex(dir: &Path, name: &str) -> Option<u16> {
    let t = std::fs::read_to_string(dir.join(name)).ok()?;
    u16::from_str_radix(t.trim(), 16).ok()
}

fn dec(dir: &Path, name: &str) -> Option<u32> {
    std::fs::read_to_string(dir.join(name)).ok()?.trim().parse().ok()
}

/// Apple's devices on the bus: (product, sysfs folder)
fn apple_devices() -> io::Result<Vec<(u16, PathBuf)>> {
    let mut v = Vec::new();
    for e in std::fs::read_dir(SYS)?.flatten() {
        let p = e.path();
        if hex(&p, "idVendor") == Some(APPLE_VID) {
            if let Some(pid) = hex(&p, "idProduct") {
                v.push((pid, p));
            }
        }
    }
    Ok(v)
}

/// The 1223s, Apple's recovery and a classic's USB on the bus
pub fn scan() -> io::Result<Bus> {
    let apple: Vec<u16> = apple_devices()?.into_iter().map(|(p, _)| p).collect();
    Ok(Bus::of_apple(&apple, false))
}

/// struct usbdevfs_ctrltransfer
#[repr(C)]
struct CtrlTransfer {
    request_type: u8,
    request: u8,
    value: u16,
    index: u16,
    length: u16,
    timeout: u32,
    data: *mut libc::c_void,
}

/// struct usbdevfs_ioctl
#[repr(C)]
struct UsbIoctl {
    ifno: libc::c_int,
    ioctl_code: libc::c_int,
    data: *mut libc::c_void,
}

const fn ioc(dir: u64, nr: u64, size: usize) -> u64 {
    (dir << 30) | ((size as u64) << 16) | ((b'U' as u64) << 8) | nr
}
const USBDEVFS_CONTROL: u64 = ioc(3, 0, std::mem::size_of::<CtrlTransfer>());
const USBDEVFS_SETCONFIGURATION: u64 = ioc(2, 5, 4);
const USBDEVFS_CLAIMINTERFACE: u64 = ioc(2, 15, 4);
const USBDEVFS_RELEASEINTERFACE: u64 = ioc(2, 16, 4);
const USBDEVFS_IOCTL: u64 = ioc(3, 18, std::mem::size_of::<UsbIoctl>());
const USBDEVFS_RESET: u64 = ioc(0, 20, 0);
const USBDEVFS_DISCONNECT: u64 = ioc(0, 22, 0);

pub struct Device {
    f: File,
}

fn ioctl(f: &File, req: u64, arg: *mut libc::c_void) -> io::Result<i32> {
    // SAFETY: a usbfs descriptor and the argument its request takes
    let r = unsafe { libc::ioctl(f.as_raw_fd(), req as _, arg) };
    if r < 0 {
        Err(io::Error::last_os_error())
    } else {
        Ok(r)
    }
}

/// The one 1223, opened and its interface 0 claimed
pub fn open() -> Result<Box<dyn Control>, OpenError> {
    let d = apple_devices().map_err(|e| OpenError::Other(e.to_string()))?;
    let found: Vec<&PathBuf> = d.iter().filter(|(p, _)| *p == DFU_PID).map(|(_, p)| p).collect();
    let [dir] = found.as_slice() else { return Err(OpenError::Other(format!("{} DFU devices", found.len()))) };
    let (Some(bus), Some(dev)) = (dec(dir, "busnum"), dec(dir, "devnum")) else {
        return Err(OpenError::Other("no bus number".into()));
    };
    let node = format!("/dev/bus/usb/{bus:03}/{dev:03}");
    let f = OpenOptions::new().read(true).write(true).open(&node).map_err(|e| match e.kind() {
        io::ErrorKind::PermissionDenied => OpenError::Permission(format!("{node}: {e}")),
        _ => OpenError::Other(format!("{node}: {e}")),
    })?;
    // The kernel has normally set configuration 1 already. Setting it again
    // sends SET_CONFIGURATION to the device (usb_reset_configuration), and
    // the session opens it at its arrival, before Timers::ready_ms.
    if dec(dir, "bConfigurationValue") != Some(1) {
        let mut config: libc::c_uint = 1;
        // busy with it: as libusb, carry on
        let _ = ioctl(&f, USBDEVFS_SETCONFIGURATION, (&mut config as *mut libc::c_uint).cast());
    }
    let mut detach = UsbIoctl { ifno: 0, ioctl_code: USBDEVFS_DISCONNECT as libc::c_int, data: std::ptr::null_mut() };
    // no driver bound is ENODATA: nothing to let go
    let _ = ioctl(&f, USBDEVFS_IOCTL, (&mut detach as *mut UsbIoctl).cast());
    let mut iface: libc::c_uint = 0;
    ioctl(&f, USBDEVFS_CLAIMINTERFACE, (&mut iface as *mut libc::c_uint).cast()).map_err(|e| OpenError::Other(format!("claiming its interface: {e}")))?;
    Ok(Box::new(Device { f }))
}

impl Control for Device {
    fn request(&mut self, s: Setup, data: &mut [u8]) -> io::Result<()> {
        let mut t = CtrlTransfer {
            request_type: s.request_type,
            request: s.request,
            value: s.value,
            index: s.index,
            length: s.length,
            timeout: 500,
            data: if data.is_empty() { std::ptr::null_mut() } else { data.as_mut_ptr().cast() },
        };
        let n = ioctl(&self.f, USBDEVFS_CONTROL, (&mut t as *mut CtrlTransfer).cast())?;
        if s.is_in() && (n as usize) < data.len() {
            return Err(io::Error::other(format!("{n} of {} bytes", data.len())));
        }
        Ok(())
    }

    fn reset(&mut self) -> io::Result<()> {
        ioctl(&self.f, USBDEVFS_RESET, std::ptr::null_mut()).map(|_| ())
    }
}

impl Drop for Device {
    fn drop(&mut self) {
        let mut iface: libc::c_uint = 0;
        let _ = ioctl(&self.f, USBDEVFS_RELEASEINTERFACE, (&mut iface as *mut libc::c_uint).cast());
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_rule_and_its_command_are_fixed() {
        assert_eq!(RULE, "SUBSYSTEM==\"usb\", ATTR{idVendor}==\"05ac\", ATTR{idProduct}==\"1223\", TAG+=\"uaccess\", MODE=\"0660\"\n");
        assert_eq!(
            rule_script(),
            "mkdir -p /run/udev/rules.d && printf '%s\\n' 'SUBSYSTEM==\"usb\", ATTR{idVendor}==\"05ac\", ATTR{idProduct}==\"1223\", TAG+=\"uaccess\", MODE=\"0660\"' > /run/udev/rules.d/70-rockwheel-dfu.rules && udevadm control --reload"
        );
        assert!(!RULE.contains('\''), "the rule is single-quoted in the command");
    }

    #[test]
    fn usbfs_requests() {
        // linux/usbdevice_fs.h on a 64-bit system
        if std::mem::size_of::<usize>() == 8 {
            assert_eq!(USBDEVFS_CONTROL, 0xc018_5500);
            assert_eq!(USBDEVFS_IOCTL, 0xc010_5512);
        }
        assert_eq!(USBDEVFS_CLAIMINTERFACE, 0x8004_550f);
        assert_eq!(USBDEVFS_SETCONFIGURATION, 0x8004_5505);
        assert_eq!(USBDEVFS_RESET, 0x5514);
        assert_eq!(USBDEVFS_DISCONNECT, 0x5516);
    }
}
