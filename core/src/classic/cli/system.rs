//! The system's side of rwclassic. It runs as root (sudo) on a Mac and on
//! Linux, elevated on Windows, as the scripts start it. A test build opens
//! no device: [`Env::open`] and the description refuse.

use super::Env;
use crate::classic::dfu::{Clock, RealClock, SystemUsb, Usb};
use crate::rawdisk::RawDisk;
use crate::state::IpodDisk;
use std::io;

pub struct System;

/// The device of a disk discovery listed: `disk4`, `/dev/sdb`, `PhysicalDrive2`
fn device(disk: &IpodDisk, raw: bool) -> io::Result<String> {
    let bad = || io::Error::other(format!("not a whole disk: {}", disk.disk));
    #[cfg(target_os = "macos")]
    {
        if !crate::discover::mac::is_whole_disk_id(&disk.disk) {
            return Err(bad());
        }
        Ok(format!("/dev/{}{}", if raw { "r" } else { "" }, disk.disk))
    }
    #[cfg(target_os = "linux")]
    {
        let _ = raw;
        let name = disk.disk.trim_start_matches("/dev/");
        if !crate::discover::linux::is_whole_disk_name(name) {
            return Err(bad());
        }
        Ok(format!("/dev/{name}"))
    }
    #[cfg(windows)]
    {
        let _ = raw;
        let n = disk.disk.strip_prefix("PhysicalDrive").filter(|n| !n.is_empty() && n.len() <= 3 && n.bytes().all(|b| b.is_ascii_digit()));
        n.map(|n| format!(r"\\.\PhysicalDrive{n}")).ok_or_else(bad)
    }
}

#[cfg(windows)]
struct Locked(Vec<windows_sys::Win32::Foundation::HANDLE>);

/// The volumes G8 locks and dismounts on Windows, by drive letter: each
/// partition's, and the disk's own mount when it is another (an HFS+
/// driver's volume on Windows' pseudo-partition). The own mount counts only
/// for a FAT32 or Mac-formatted disk, where discovery gives it only to a
/// volume with a file system: one Windows reads none on stays, as writes
/// into it aren't refused and a handle Explorer holds would refuse the lock.
#[cfg(any(windows, test))]
fn lock_roots(disk: &IpodDisk) -> Vec<String> {
    let letter = |p: &std::path::Path| p.to_string_lossy().trim_end_matches(['\\', '/']).to_ascii_uppercase();
    let mut roots: Vec<String> = Vec::new();
    let parts = disk.classic.iter().flat_map(|f| f.parts.iter()).filter_map(|p| p.mount.as_deref());
    let own = disk.mount_point.as_deref().filter(|_| matches!(disk.format, crate::state::DiskFormat::Fat32 | crate::state::DiskFormat::MacHfs));
    for root in parts.chain(own) {
        let l = letter(root);
        if !l.is_empty() && !roots.contains(&l) {
            roots.push(l);
        }
    }
    roots
}

#[cfg(windows)]
impl Drop for Locked {
    fn drop(&mut self) {
        for h in &self.0 {
            // SAFETY: handles CreateFileW gave, closed once
            unsafe { windows_sys::Win32::Foundation::CloseHandle(*h) };
        }
    }
}

impl Env for System {
    fn disks(&mut self) -> Result<Vec<IpodDisk>, String> {
        crate::discover::find_ipods()
    }

    fn open(&mut self, disk: &IpodDisk, write: bool) -> io::Result<Box<dyn super::Disk>> {
        let path = device(disk, write)?;
        if cfg!(test) {
            return Err(io::Error::other(format!("a test opens no device: {path}")));
        }
        Ok(Box::new(if write { RawDisk::open_rw_through(&path)? } else { RawDisk::open(&path)? }))
    }

    fn unmount(&mut self, disk: &IpodDisk) -> Result<Box<dyn std::any::Any>, String> {
        let path = device(disk, false).map_err(|e| e.to_string())?;
        if cfg!(test) {
            return Err(format!("a test unmounts nothing: {path}"));
        }
        #[cfg(target_os = "macos")]
        {
            let out = std::process::Command::new("/usr/sbin/diskutil").args(["unmountDisk", &path]).output().map_err(|e| e.to_string())?;
            if !out.status.success() {
                return Err(String::from_utf8_lossy(&out.stderr).trim().to_string());
            }
            Ok(Box::new(()))
        }
        #[cfg(target_os = "linux")]
        {
            crate::linux_disk::unmount_disk(path.trim_start_matches("/dev/")).map_err(|e| e.detail)?;
            Ok(Box::new(()))
        }
        #[cfg(windows)]
        {
            use windows_sys::Win32::Foundation::{GENERIC_READ, GENERIC_WRITE, INVALID_HANDLE_VALUE};
            use windows_sys::Win32::Storage::FileSystem::{CreateFileW, FILE_SHARE_READ, FILE_SHARE_WRITE, OPEN_EXISTING};
            use windows_sys::Win32::System::IO::DeviceIoControl;
            const FSCTL_LOCK_VOLUME: u32 = 0x0009_0018;
            const FSCTL_DISMOUNT_VOLUME: u32 = 0x0009_0020;
            let mut held = Locked(Vec::new());
            for letter in lock_roots(disk) {
                let w: Vec<u16> = format!(r"\\.\{letter}").encode_utf16().chain(std::iter::once(0)).collect();
                // SAFETY: a NUL-terminated path; no security attributes or template
                let h = unsafe { CreateFileW(w.as_ptr(), GENERIC_READ | GENERIC_WRITE, FILE_SHARE_READ | FILE_SHARE_WRITE, std::ptr::null(), OPEN_EXISTING, 0, std::ptr::null_mut()) };
                if h == INVALID_HANDLE_VALUE || h.is_null() {
                    return Err(format!("{letter}: {}", io::Error::last_os_error()));
                }
                held.0.push(h);
                for code in [FSCTL_LOCK_VOLUME, FSCTL_DISMOUNT_VOLUME] {
                    let mut got = 0u32;
                    // SAFETY: no buffers; no overlapped I/O
                    if unsafe { DeviceIoControl(h, code, std::ptr::null(), 0, std::ptr::null_mut(), 0, &mut got, std::ptr::null_mut()) } == 0 {
                        return Err(format!("{letter}: {}", io::Error::last_os_error()));
                    }
                }
            }
            Ok(Box::new(held))
        }
    }

    fn rescan(&mut self, disk: &IpodDisk) -> Result<(), String> {
        let path = device(disk, false).map_err(|e| e.to_string())?;
        #[cfg(target_os = "macos")]
        {
            let out = std::process::Command::new("/usr/sbin/diskutil").args(["mountDisk", &path]).output().map_err(|e| e.to_string())?;
            out.status.success().then_some(()).ok_or_else(|| String::from_utf8_lossy(&out.stderr).trim().to_string())
        }
        #[cfg(target_os = "linux")]
        {
            const BLKRRPART: libc::c_ulong = 0x125f;
            let d = RawDisk::open(&path).map_err(|e| e.to_string())?;
            // SAFETY: a whole disk's descriptor; no argument
            let _ = unsafe { libc::ioctl(d.fd(), BLKRRPART as _) };
            drop(d);
            crate::linux_disk::mount_music(path.trim_start_matches("/dev/"), std::time::Duration::from_secs(30)).map(|_| ())
        }
        #[cfg(windows)]
        {
            use windows_sys::Win32::System::IO::DeviceIoControl;
            const IOCTL_DISK_UPDATE_PROPERTIES: u32 = 0x0007_0140;
            let d = RawDisk::open(&path).map_err(|e| e.to_string())?;
            let mut got = 0u32;
            // SAFETY: no buffers; no overlapped I/O
            let ok = unsafe { DeviceIoControl(d.handle(), IOCTL_DISK_UPDATE_PROPERTIES, std::ptr::null(), 0, std::ptr::null_mut(), 0, &mut got, std::ptr::null_mut()) };
            (ok != 0).then_some(()).ok_or_else(|| io::Error::last_os_error().to_string())
        }
    }

    fn describe(&mut self, disk: &IpodDisk) -> Result<Vec<u8>, String> {
        let path = device(disk, false).map_err(|e| e.to_string())?;
        if cfg!(test) {
            return Err(format!("a test asks no device: {path}"));
        }
        #[cfg(target_os = "macos")]
        {
            crate::classic::describe::mac::read()
        }
        #[cfg(target_os = "linux")]
        {
            let d = RawDisk::open(&path).map_err(|e| e.to_string())?;
            crate::classic::describe::collect(&mut |page, buf| crate::classic::describe::sg_inquiry(d.fd(), page, buf))
        }
        #[cfg(windows)]
        {
            let d = RawDisk::open_rw(&path).map_err(|e| e.to_string())?;
            crate::classic::describe::collect(&mut |page, buf| crate::classic::describe::spt_inquiry(&d, page, buf))
        }
    }

    fn usb(&mut self) -> Box<dyn Usb> {
        Box::new(SystemUsb::new(Box::new(crate::classic::now)))
    }

    fn clock(&mut self) -> Box<dyn Clock> {
        Box::new(RealClock::new())
    }

    fn sleep(&mut self, ms: u64) {
        std::thread::sleep(std::time::Duration::from_millis(ms));
    }

    fn out(&mut self, line: &str) {
        println!("{line}");
    }
}

#[cfg(test)]
mod tests {
    use super::lock_roots;
    use crate::classic::{Facts, Part, Scheme};
    use crate::state::{DiskFormat, IpodDisk};
    use std::path::PathBuf;

    fn disk(format: DiskFormat, mount: Option<&str>, parts: &[Option<&str>]) -> IpodDisk {
        let part = |m: &Option<&str>| Part { offset: 0, bytes: 0, mbr_type: Some(0x0b), apm_type: None, fs: m.is_some(), mount: m.map(PathBuf::from), id: None };
        IpodDisk {
            disk: "PhysicalDrive1".into(),
            format,
            volume_name: None,
            mount_point: mount.map(PathBuf::from),
            partition: None,
            volume_serial: None,
            disk_bytes: None,
            free_bytes: None,
            usb_product: None,
            classic: Some(Facts { block: 4096, bytes: 0, scheme: Scheme::Mbr, parts: parts.iter().map(part).collect(), vid: 0x05ac, pid: 0x1261, serial: None, inquiry: None }),
        }
    }

    #[test]
    fn the_volumes_g8_locks_on_windows() {
        // Windows' pseudo-partition with an HFS+ driver's volume: no parts, the disk's own mount
        assert_eq!(lock_roots(&disk(DiskFormat::MacHfs, Some(r"F:\"), &[])), vec!["F:"]);
        // with none (discovery gives a RAW volume no mount): nothing to lock
        assert!(lock_roots(&disk(DiskFormat::MacHfs, None, &[])).is_empty());
        // a winpod: its FAT32 once, however the letter is written
        assert_eq!(lock_roots(&disk(DiskFormat::Fat32, Some(r"e:\"), &[Some(r"E:\")])), vec!["E:"]);
        assert_eq!(lock_roots(&disk(DiskFormat::Fat32, Some("E:/"), &[Some("E:"), None])), vec!["E:"]);
        // another volume of another format isn't the iPod's own: only the parts'
        assert_eq!(lock_roots(&disk(DiskFormat::Other, Some(r"G:\"), &[Some(r"E:\")])), vec!["E:"]);
        assert!(lock_roots(&disk(DiskFormat::NoVolume, Some(r"G:\"), &[None])).is_empty());
    }
}
