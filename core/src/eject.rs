//! Ejecting the iPod: at the end of an install or update (plan §7.5), and
//! by the window's Eject (the iPod card's ⏏, the done screens').
//!
//! - Mac: `diskutil eject diskN`, the whole disk: DiskArbitration's unmount
//!   of every volume, then the eject. When something holds it, diskutil
//!   names the process ("dissented by PID n (path)"): the window says which,
//!   with its process number.
//! - Windows: `CM_Request_Device_EjectW` on the iPod's USB device, as Safely
//!   Remove Hardware does; a refusal by an app or a service names it in its
//!   veto (`veto::holder`).
//! - Linux: udisks2's `Filesystem.Unmount` of each mounted volume, then
//!   `Drive.PowerOff` (the iPod sees the computer let go, as after a Mac's
//!   eject), or `Drive.Eject` where udisks can't power it off. A volume in
//!   use is named by the process of this user's holding it, when found.
//!
//! Never run by the tests: they check the parsing only.

use serde::Serialize;

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum EjectOutcome {
    Ejected,
    /// Something holds the disk: the program's name, and on a Mac its
    /// process number, when the system said
    Busy { by: Option<String>, pid: Option<u32> },
    Failed { detail: String },
}

/// The app a dissenter's path belongs to: `Finder` from
/// `/System/Library/CoreServices/Finder.app/Contents/MacOS/Finder`
pub fn app_name(path: &str) -> String {
    if let Some(i) = path.find(".app/") {
        let head = &path[..i];
        return head.rsplit('/').next().unwrap_or(head).to_string();
    }
    path.trim_end_matches('/').rsplit('/').next().unwrap_or(path).to_string()
}

/// diskutil's "… PID 389 (/path/to/app) …": the app's name, and the
/// process number. The path runs to the line's last ")": it may hold
/// parentheses of its own ("Foo (Beta).app").
pub fn dissenter(text: &str) -> Option<(String, Option<u32>)> {
    let at = text.find("PID ")?;
    let line = text[at..].lines().next()?;
    let open = line.find('(')?;
    let close = line.rfind(')').filter(|&c| c > open)?;
    let path = line[open + 1..close].trim();
    let pid = line[4..open].trim().parse().ok();
    (!path.is_empty()).then(|| (app_name(path), pid))
}

/// A refused Windows eject's veto, read on every system for the tests
#[cfg(any(windows, test))]
mod veto {
    /// PNP_VETO_TYPE (cfg.h)
    pub(super) const WINDOWS_APP: i32 = 3;
    pub(super) const WINDOWS_SERVICE: i32 = 4;

    /// The program to name for a veto: an app's module name without its
    /// folder and ".exe", or a service's name. The other types' names are
    /// a device instance path or a driver's (PNP_VETO_TYPE's remarks),
    /// nothing the person can quit.
    pub(super) fn holder(veto: i32, name: &str) -> Option<String> {
        let name = name.trim();
        let held = match veto {
            WINDOWS_APP => {
                let file = name.rsplit(['\\', '/']).next().unwrap_or(name);
                let cut = file.len().saturating_sub(4);
                match file.get(cut..) {
                    Some(ext) if ext.eq_ignore_ascii_case(".exe") => &file[..cut],
                    _ => file,
                }
            }
            WINDOWS_SERVICE => name,
            _ => return None,
        };
        (!held.is_empty()).then(|| held.to_string())
    }
}

#[cfg(target_os = "macos")]
pub fn eject(disk: &str) -> EjectOutcome {
    use crate::inspect::{parse_disk, Platform};
    if parse_disk(disk, Platform::Mac).is_err() {
        return EjectOutcome::Failed { detail: format!("not a disk number: {disk}") };
    }
    let out = match std::process::Command::new("/usr/sbin/diskutil").args(["eject", disk]).output() {
        Ok(o) => o,
        Err(e) => return EjectOutcome::Failed { detail: format!("diskutil: {e}") },
    };
    if out.status.success() {
        return EjectOutcome::Ejected;
    }
    let text = format!("{}\n{}", String::from_utf8_lossy(&out.stdout), String::from_utf8_lossy(&out.stderr));
    match dissenter(&text) {
        Some((by, pid)) => EjectOutcome::Busy { by: Some(by), pid },
        None if text.contains("dissent") || text.contains("in use") => EjectOutcome::Busy { by: None, pid: None },
        None => EjectOutcome::Failed { detail: text.trim().to_string() },
    }
}

#[cfg(windows)]
pub fn eject(disk: &str) -> EjectOutcome {
    use crate::inspect::{parse_disk, Platform};
    match parse_disk(disk, Platform::Windows) {
        Ok(d) => windows::eject(d.number),
        Err(_) => EjectOutcome::Failed { detail: format!("not a disk number: {disk}") },
    }
}

#[cfg(all(target_os = "linux", feature = "udisks"))]
pub fn eject(disk: &str) -> EjectOutcome {
    use crate::udisks::{self, Bus};
    // every mounted volume first; a busy one names its holder when found
    match crate::linux_disk::unmount_disk(disk) {
        Ok(()) => {}
        Err(e) if e.busy => return EjectOutcome::Busy { by: e.by, pid: e.pid },
        Err(e) => return EjectOutcome::Failed { detail: e.detail },
    }
    let bus = match Bus::system() {
        Ok(b) => b,
        Err(e) => return EjectOutcome::Failed { detail: e.to_string() },
    };
    let objs = match bus.objects() {
        Ok(o) => o,
        Err(e) => return EjectOutcome::Failed { detail: e.to_string() },
    };
    let Some(block) = udisks::block_of(&objs, disk) else {
        return EjectOutcome::Failed { detail: format!("{disk} isn't there") };
    };
    // a loop device (a debug build's test device) has no drive: unmounted is all
    let Some((drive, can_power_off)) = crate::discover::linux::drive_of(&objs, &block) else {
        return EjectOutcome::Ejected;
    };
    let r = if can_power_off { bus.power_off(&drive) } else { bus.eject(&drive) };
    match r {
        Ok(()) => EjectOutcome::Ejected,
        Err(e) if e.busy() => EjectOutcome::Busy { by: None, pid: None },
        Err(e) => EjectOutcome::Failed { detail: e.to_string() },
    }
}

#[cfg(not(any(target_os = "macos", windows, all(target_os = "linux", feature = "udisks"))))]
pub fn eject(_: &str) -> EjectOutcome {
    EjectOutcome::Failed { detail: "only macOS, Windows and Linux (with udisks2) are supported".into() }
}

#[cfg(windows)]
pub(crate) mod windows {
    use super::{veto, EjectOutcome};
    use crate::discover::winparse::parse_device_number;
    use std::ptr::{null, null_mut};
    use windows_sys::core::GUID;
    use windows_sys::Win32::Devices::DeviceAndDriverInstallation::{
        CM_Get_Parent, CM_Request_Device_EjectW, SetupDiDestroyDeviceInfoList, SetupDiEnumDeviceInterfaces,
        SetupDiGetClassDevsW, SetupDiGetDeviceInterfaceDetailW, CR_SUCCESS, DIGCF_DEVICEINTERFACE, DIGCF_PRESENT,
        PNP_VetoWindowsApp, PNP_VetoWindowsService, SP_DEVICE_INTERFACE_DATA, SP_DEVICE_INTERFACE_DETAIL_DATA_W,
        SP_DEVINFO_DATA,
    };
    use windows_sys::Win32::Foundation::{CloseHandle, INVALID_HANDLE_VALUE};
    use windows_sys::Win32::Storage::FileSystem::{CreateFileW, FILE_SHARE_READ, FILE_SHARE_WRITE, OPEN_EXISTING};
    use windows_sys::Win32::System::IO::DeviceIoControl;

    const GUID_DEVINTERFACE_DISK: GUID = GUID::from_u128(0x53f56307_b6bf_11d0_94f2_00a0c91efb8b);
    const IOCTL_STORAGE_GET_DEVICE_NUMBER: u32 = 0x002D_1080;
    const PNP_VETO_TYPE_UNKNOWN: i32 = 0;
    const _: () = assert!(veto::WINDOWS_APP == PNP_VetoWindowsApp && veto::WINDOWS_SERVICE == PNP_VetoWindowsService);
    const MAX_PATH: usize = 260;
    /// A refused eject is asked again a few times: a volume often lets go
    /// a moment after the copy's last flush
    const TRIES: u32 = 3;

    /// The disk number of a device interface path, asked with no access rights
    fn number_of(path: *const u16) -> Option<u32> {
        // SAFETY: a NUL-terminated path from SetupAPI; no security attributes
        let h = unsafe { CreateFileW(path, 0, FILE_SHARE_READ | FILE_SHARE_WRITE, null(), OPEN_EXISTING, 0, null_mut()) };
        if h == INVALID_HANDLE_VALUE || h.is_null() {
            return None;
        }
        let mut buf = [0u8; 12];
        let mut got = 0u32;
        // SAFETY: an output buffer of the length given; no overlapped I/O
        let ok = unsafe {
            DeviceIoControl(
                h,
                IOCTL_STORAGE_GET_DEVICE_NUMBER,
                null(),
                0,
                buf.as_mut_ptr().cast(),
                buf.len() as u32,
                &mut got,
                null_mut(),
            )
        };
        // SAFETY: the handle CreateFileW gave
        unsafe { CloseHandle(h) };
        if ok == 0 {
            return None;
        }
        parse_device_number(&buf[..got as usize])
    }

    /// The device node of `PhysicalDrive<number>`
    pub(crate) fn disk_devinst(number: u32) -> Option<u32> {
        // SAFETY: the interface class GUID; no enumerator or window
        let set = unsafe { SetupDiGetClassDevsW(&GUID_DEVINTERFACE_DISK, null(), null_mut(), DIGCF_PRESENT | DIGCF_DEVICEINTERFACE) };
        if set == -1 {
            return None;
        }
        let mut found = None;
        for i in 0..64 {
            // SAFETY: zeroed is the documented empty state, with cbSize set
            let mut iface: SP_DEVICE_INTERFACE_DATA = unsafe { std::mem::zeroed() };
            iface.cbSize = std::mem::size_of::<SP_DEVICE_INTERFACE_DATA>() as u32;
            // SAFETY: a live set and an output struct
            if unsafe { SetupDiEnumDeviceInterfaces(set, null(), &GUID_DEVINTERFACE_DISK, i, &mut iface) } == 0 {
                break;
            }
            let mut need = 0u32;
            // SAFETY: asking the size only
            unsafe { SetupDiGetDeviceInterfaceDetailW(set, &iface, null_mut(), 0, &mut need, null_mut()) };
            if !(8..=4096).contains(&need) {
                continue;
            }
            // u32s: aligned for the struct
            let mut buf = vec![0u32; (need as usize).div_ceil(4)];
            let detail = buf.as_mut_ptr() as *mut SP_DEVICE_INTERFACE_DETAIL_DATA_W;
            // SAFETY: the buffer is at least `need` bytes and aligned
            unsafe { (*detail).cbSize = std::mem::size_of::<SP_DEVICE_INTERFACE_DETAIL_DATA_W>() as u32 };
            // SAFETY: zeroed is the documented empty state, with cbSize set
            let mut info: SP_DEVINFO_DATA = unsafe { std::mem::zeroed() };
            info.cbSize = std::mem::size_of::<SP_DEVINFO_DATA>() as u32;
            // SAFETY: buffers of the sizes stated
            let ok = unsafe { SetupDiGetDeviceInterfaceDetailW(set, &iface, detail, need, null_mut(), &mut info) };
            if ok == 0 {
                continue;
            }
            // SAFETY: DevicePath is NUL-terminated inside the buffer
            let path = unsafe { std::ptr::addr_of!((*detail).DevicePath) as *const u16 };
            if number_of(path) == Some(number) {
                found = Some(info.DevInst);
                break;
            }
        }
        // SAFETY: the set SetupDiGetClassDevsW gave
        unsafe { SetupDiDestroyDeviceInfoList(set) };
        found
    }

    /// The USB product ID of the device `PhysicalDrive<number>` is on: the
    /// device IDs of the disk's parents (`USB\VID_05AC&PID_1209\…`, or a
    /// composite device's interface, `…&MI_00\…`), the first two that are
    /// there, for Apple's vendor ID only
    pub(crate) fn usb_product(number: u32) -> Option<u16> {
        use windows_sys::Win32::Devices::DeviceAndDriverInstallation::CM_Get_Device_IDW;
        let mut node = disk_devinst(number)?;
        for _ in 0..2 {
            let mut parent = 0u32;
            // SAFETY: an output u32
            if unsafe { CM_Get_Parent(&mut parent, node, 0) } != CR_SUCCESS {
                return None;
            }
            // MAX_DEVICE_ID_LEN is 200, with its NUL
            let mut id = [0u16; 201];
            // SAFETY: a buffer of the length given
            if unsafe { CM_Get_Device_IDW(parent, id.as_mut_ptr(), 200, 0) } == CR_SUCCESS {
                let end = id.iter().position(|&c| c == 0).unwrap_or(id.len());
                if let Some(p) = crate::discover::winparse::usb_product(&String::from_utf16_lossy(&id[..end])) {
                    return Some(p);
                }
            }
            node = parent;
        }
        None
    }

    pub fn eject(number: u32) -> EjectOutcome {
        let Some(disk) = disk_devinst(number) else {
            return EjectOutcome::Failed { detail: format!("PhysicalDrive{number} isn't there") };
        };
        let mut parent = 0u32;
        // SAFETY: an output u32
        if unsafe { CM_Get_Parent(&mut parent, disk, 0) } != CR_SUCCESS {
            return EjectOutcome::Failed { detail: "no USB device above the disk".into() };
        }
        let mut last = EjectOutcome::Busy { by: None, pid: None };
        for _ in 0..TRIES {
            let mut veto_type = PNP_VETO_TYPE_UNKNOWN;
            let mut name = [0u16; MAX_PATH];
            // SAFETY: an output veto type and a name buffer of MAX_PATH
            let r = unsafe { CM_Request_Device_EjectW(parent, &mut veto_type, name.as_mut_ptr(), MAX_PATH as u32, 0) };
            if r == CR_SUCCESS && veto_type == PNP_VETO_TYPE_UNKNOWN {
                return EjectOutcome::Ejected;
            }
            let end = name.iter().position(|&c| c == 0).unwrap_or(name.len());
            let by = veto::holder(veto_type, &String::from_utf16_lossy(&name[..end]));
            last = EjectOutcome::Busy { by, pid: None };
            std::thread::sleep(std::time::Duration::from_millis(500));
        }
        last
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn dissenters() {
        // the shapes of diskutil's messages, written by hand
        let finder = "Unmount of disk4 failed: at least one volume could not be unmounted\n\
                      Unmount was refused due to a dissenter with PID 389 \
                      (/System/Library/CoreServices/Finder.app/Contents/MacOS/Finder)";
        assert_eq!(dissenter(finder), Some(("Finder".into(), Some(389))));
        let music = "Disk disk4 failed to eject: dissented by PID 1234 (/System/Applications/Music.app/Contents/MacOS/Music)";
        assert_eq!(dissenter(music), Some(("Music".into(), Some(1234))));
        let tool = "dissented by PID 77 (/usr/libexec/mds_stores)";
        assert_eq!(dissenter(tool), Some(("mds_stores".into(), Some(77))));
        let login = "Unmount was refused due to a dissenter with PID 401 (/System/Library/CoreServices/loginwindow.app/Contents/MacOS/loginwindow)";
        assert_eq!(dissenter(login), Some(("loginwindow".into(), Some(401))));
        assert_eq!(dissenter("Disk disk4 failed to eject"), None);
        assert_eq!(dissenter("PID 5 ()"), None);
        assert_eq!(dissenter("PID x (/bin/thing)"), Some(("thing".into(), None)));
        // a path with parentheses of its own
        let beta = "Unmount was refused due to a dissenter with PID 12 (/Applications/Foo (Beta).app/Contents/MacOS/Foo)";
        assert_eq!(dissenter(beta), Some(("Foo (Beta)".into(), Some(12))));
        let two = "dissented by PID 13 (/Applications/Bar (2).app/Contents/MacOS/Bar)\nDisk disk4 failed (busy)";
        assert_eq!(dissenter(two), Some(("Bar (2)".into(), Some(13))));
    }

    #[test]
    fn a_veto_names_only_a_program() {
        use veto::holder;
        // what each PNP_VETO_TYPE's name holds, in cfg.h's order; the serial is made up
        let volume = r"STORAGE\Volume\_??_USBSTOR#Disk&Ven_Apple&Prod_iPod&Rev_1.62#000A270000000000&0#{53f56307-b6bf-11d0-94f2-00a0c91efb8b}";
        let usb = r"USB\VID_05AC&PID_1261\000A270000000000";
        let not_named = [
            (0, ""),          // PNP_VetoTypeUnknown: none
            (1, usb),         // PNP_VetoLegacyDevice: a device instance path
            (2, volume),      // PNP_VetoPendingClose: a device instance path
            (5, volume),      // PNP_VetoOutstandingOpen: a device instance path
            (6, usb),         // PNP_VetoDevice: a device instance path
            (7, "USBSTOR"),   // PNP_VetoDriver: a driver name
            (8, usb),         // PNP_VetoIllegalDeviceRequest: a device instance path
            (9, ""),          // PNP_VetoInsufficientPower: none
            (10, usb),        // PNP_VetoNonDisableable: a device instance path
            (11, "USBSTOR"),  // PNP_VetoLegacyDriver: a (driver's) Windows service name
            (12, ""),         // PNP_VetoInsufficientRights: none listed
            (13, usb),        // PNP_VetoAlreadyRemoved: none listed
            // outside the enumeration
            (14, "iTunes.exe"),
            (-1, "iTunes.exe"),
        ];
        for (veto, name) in not_named {
            assert_eq!(holder(veto, name), None, "veto type {veto}");
        }
        // PNP_VetoWindowsApp: an application module name, with or without its folder
        assert_eq!(holder(3, "iTunes.exe"), Some("iTunes".into()));
        assert_eq!(holder(3, r"C:\Program Files\iTunes\iTunes.exe"), Some("iTunes".into()));
        assert_eq!(holder(3, r"\Device\HarddiskVolume3\Windows\explorer.EXE"), Some("explorer".into()));
        assert_eq!(holder(3, "C:/Tools/Foo (Beta).exe"), Some("Foo (Beta)".into()));
        assert_eq!(holder(3, "Notepad"), Some("Notepad".into()));
        assert_eq!(holder(3, "setup.exe.bak"), Some("setup.exe.bak".into()));
        // its last four bytes cut a character
        assert_eq!(holder(3, "Player€12"), Some("Player€12".into()));
        assert_eq!(holder(3, ""), None);
        assert_eq!(holder(3, ".exe"), None);
        assert_eq!(holder(3, r"C:\Apps\"), None);
        // PNP_VetoWindowsService: a Windows service name, as it is
        assert_eq!(holder(4, "iPod Service"), Some("iPod Service".into()));
        assert_eq!(holder(4, " "), None);
        // the window says "Something is using the iPod" when nothing is named
        let unnamed = serde_json::to_value(EjectOutcome::Busy { by: holder(5, volume), pid: None }).unwrap();
        assert_eq!(unnamed, serde_json::json!({ "kind": "busy", "by": null, "pid": null }));
    }
}
