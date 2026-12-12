//! The system's side of rwclassic. It runs as root (sudo) on a Mac and on
//! Linux, elevated on Windows, as the scripts start it. A test build opens
//! no device: [`Env::open`] and the description refuse.

use super::Env;
use crate::classic::dfu::{Clock, RealClock, SystemUsb, Usb};
use crate::classic::{classify, View};
use crate::rawdisk::RawDisk;
use crate::state::IpodDisk;
use std::io;
use std::path::PathBuf;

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

/// The classic's disk now, for the DFU session: its view and its FAT32's mount
fn classic_now() -> Option<(View, Option<PathBuf>)> {
    let disks = crate::discover::find_ipods().ok()?;
    let f = disks.into_iter().find_map(|d| d.classic)?;
    let c = classify(&f);
    Some((c.view, c.mount().cloned()))
}

#[cfg(windows)]
struct Locked(Vec<windows_sys::Win32::Foundation::HANDLE>);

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
            let roots = disk.classic.iter().flat_map(|f| f.parts.iter()).filter_map(|p| p.mount.clone());
            for root in roots {
                let letter = root.to_string_lossy().trim_end_matches(['\\', '/']).to_string();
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
            crate::classic::describe::collect(&mut |page, buf| crate::classic::describe::spt_inquiry(d.handle(), page, buf))
        }
    }

    fn usb(&mut self) -> Box<dyn Usb> {
        Box::new(SystemUsb::new(Box::new(classic_now)))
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
