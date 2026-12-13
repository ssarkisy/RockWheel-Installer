//! Windows: iPod disks and their volumes without administrator rights.
//!
//! - Each `\\.\PhysicalDriveN` is opened with no access rights, which any user
//!   may do, and asked IOCTL_STORAGE_QUERY_PROPERTY for its vendor and product
//!   (install.ps1 matches "iPod" in Win32_DiskDrive's Model, which is the two).
//! - Each drive letter is opened the same way and asked
//!   IOCTL_STORAGE_GET_DEVICE_NUMBER, which gives its disk's number.
//! - The volume's file system and free space come from GetVolumeInformationW
//!   and GetDiskFreeSpaceExW.
//!
//! Windows doesn't mount HFS+, so a Mac-formatted iPod is a disk with no
//! volume here. IOCTL_DISK_GET_DRIVE_LAYOUT_EX, also asked with no access
//! rights, tells it from a winpod without a drive letter: Windows reads no
//! partition table on it (`winparse::windows_format`). If Windows refuses that
//! question, the disk is "no volume", and the helper's `inspect` tells which.

use super::winparse::{
    parse_device_descriptor, parse_device_number, parse_geometry_ex, parse_layout, parse_partition_number, usb_ids, windows_format,
    LayoutEntry, BUS_TYPE_USB, PARTITION_STYLE_MBR, PARTITION_STYLE_RAW,
};
use crate::state::{DiskFormat, IpodDisk};
use std::ffi::OsStr;
use std::os::windows::ffi::OsStrExt;
use std::path::{Path, PathBuf};
use std::ptr::{null, null_mut};
use windows_sys::Win32::Foundation::{CloseHandle, HANDLE, INVALID_HANDLE_VALUE};
use windows_sys::Win32::Storage::FileSystem::{
    CreateFileW, GetDiskFreeSpaceExW, GetDriveTypeW, GetLogicalDrives, GetVolumeInformationW,
    FILE_SHARE_READ, FILE_SHARE_WRITE, OPEN_EXISTING,
};
use windows_sys::Win32::System::IO::DeviceIoControl;

const IOCTL_STORAGE_QUERY_PROPERTY: u32 = 0x002D_1400;
const IOCTL_STORAGE_GET_DEVICE_NUMBER: u32 = 0x002D_1080;
const IOCTL_DISK_GET_DRIVE_GEOMETRY_EX: u32 = 0x0007_00A0;
/// CTL_CODE(IOCTL_DISK_BASE, 0x14, METHOD_BUFFERED, FILE_ANY_ACCESS)
const IOCTL_DISK_GET_DRIVE_LAYOUT_EX: u32 = 0x0007_0050;
const DRIVE_REMOVABLE: u32 = 2;
const DRIVE_FIXED: u32 = 3;
/// Disks looked at: PhysicalDrive0 to 31
const MAX_DISKS: u32 = 32;

fn wide(s: &str) -> Vec<u16> {
    OsStr::new(s).encode_wide().chain(std::iter::once(0)).collect()
}

/// A handle with no access rights, closed when dropped
struct Device(HANDLE);

impl Device {
    fn open(path: &str) -> Option<Device> {
        let w = wide(path);
        // SAFETY: a NUL-terminated path; no security attributes, no template
        let h = unsafe {
            CreateFileW(
                w.as_ptr(),
                0,
                FILE_SHARE_READ | FILE_SHARE_WRITE,
                null(),
                OPEN_EXISTING,
                0,
                null_mut(),
            )
        };
        (h != INVALID_HANDLE_VALUE && !h.is_null()).then_some(Device(h))
    }

    fn ioctl(&self, code: u32, input: &[u8], out: &mut [u8]) -> Option<usize> {
        let mut returned = 0u32;
        // SAFETY: both buffers are valid for their lengths; no overlapped I/O
        let ok = unsafe {
            DeviceIoControl(
                self.0,
                code,
                input.as_ptr().cast(),
                input.len() as u32,
                out.as_mut_ptr().cast(),
                out.len() as u32,
                &mut returned,
                null_mut(),
            )
        };
        (ok != 0).then_some(returned as usize)
    }
}

impl Drop for Device {
    fn drop(&mut self) {
        // SAFETY: a handle CreateFileW gave and nothing else closes
        unsafe { CloseHandle(self.0) };
    }
}

struct Found {
    number: u32,
    size: Option<u64>,
    /// PartitionStyle, when Windows answers
    layout: Option<u32>,
    sector: Option<u32>,
    entries: Vec<LayoutEntry>,
    inquiry: (String, String),
}

fn ipod_disks() -> Vec<Found> {
    let mut found = Vec::new();
    for n in 0..MAX_DISKS {
        let Some(dev) = Device::open(&format!(r"\\.\PhysicalDrive{n}")) else { continue };
        // STORAGE_PROPERTY_QUERY { StorageDeviceProperty, PropertyStandardQuery }
        let query = [0u8; 12];
        let mut buf = vec![0u8; 1024];
        let Some(len) = dev.ioctl(IOCTL_STORAGE_QUERY_PROPERTY, &query, &mut buf) else { continue };
        let Some(desc) = parse_device_descriptor(&buf[..len]) else { continue };
        let plain = (desc.vendor.trim(), desc.product.trim()) == crate::classic::PLAIN_INQUIRY;
        if !desc.is_ipod() && !(plain && desc.bus_type == BUS_TYPE_USB) {
            continue;
        }
        let mut geo = [0u8; 256];
        let geometry = dev.ioctl(IOCTL_DISK_GET_DRIVE_GEOMETRY_EX, &[], &mut geo).and_then(|l| parse_geometry_ex(&geo[..l]));
        // 128 entries of 144 bytes after the 48-byte header: more than any iPod has
        let mut lay = vec![0u8; 48 + 128 * 144];
        let parsed = dev.ioctl(IOCTL_DISK_GET_DRIVE_LAYOUT_EX, &[], &mut lay).and_then(|l| parse_layout(&lay[..l]));
        found.push(Found {
            number: n,
            size: geometry.map(|(_, size)| size),
            layout: parsed.as_ref().map(|(style, _)| *style),
            sector: geometry.map(|(sector, _)| sector),
            entries: parsed.map(|(_, e)| e).unwrap_or_default(),
            inquiry: (desc.vendor.trim().to_string(), desc.product.trim().to_string()),
        });
    }
    found
}

struct Volume {
    root: String,
    disk: u32,
    partition: Option<u32>,
    fs: String,
    label: String,
    serial: Option<u32>,
}

fn volumes() -> Vec<Volume> {
    let mut out = Vec::new();
    // SAFETY: no arguments
    let mask = unsafe { GetLogicalDrives() };
    for i in 0..26u32 {
        if mask & (1 << i) == 0 {
            continue;
        }
        let letter = (b'A' + i as u8) as char;
        let root = format!("{letter}:\\");
        let wroot = wide(&root);
        // SAFETY: a NUL-terminated path
        let kind = unsafe { GetDriveTypeW(wroot.as_ptr()) };
        if kind != DRIVE_REMOVABLE && kind != DRIVE_FIXED {
            continue;
        }
        let Some(dev) = Device::open(&format!(r"\\.\{letter}:")) else { continue };
        let mut num = [0u8; 12];
        let Some(got) = dev.ioctl(IOCTL_STORAGE_GET_DEVICE_NUMBER, &[], &mut num) else { continue };
        let Some(disk) = parse_device_number(&num[..got]) else { continue };
        let partition = parse_partition_number(&num[..got]);
        let mut label = [0u16; 261];
        let mut fs = [0u16; 261];
        let mut serial = 0u32;
        // SAFETY: buffers of the lengths given; the other outputs aren't wanted
        let ok = unsafe {
            GetVolumeInformationW(
                wroot.as_ptr(),
                label.as_mut_ptr(),
                label.len() as u32,
                &mut serial,
                null_mut(),
                null_mut(),
                fs.as_mut_ptr(),
                fs.len() as u32,
            )
        };
        let text = |b: &[u16]| {
            let end = b.iter().position(|&c| c == 0).unwrap_or(b.len());
            String::from_utf16_lossy(&b[..end])
        };
        let (label, fs) = if ok != 0 { (text(&label), text(&fs)) } else { (String::new(), String::new()) };
        out.push(Volume { root, disk, partition, fs, label, serial: (ok != 0).then_some(serial) });
    }
    out
}

/// The USB device `PhysicalDrive<number>` is on, of any vendor: the first
/// of the disk's two nearest parents whose device ID is a USB device's
fn usb_device(number: u32) -> Option<(u16, u16, Option<String>)> {
    use windows_sys::Win32::Devices::DeviceAndDriverInstallation::{CM_Get_Device_IDW, CM_Get_Parent, CR_SUCCESS};
    let mut node = crate::eject::windows::disk_devinst(number)?;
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
            if let Some(ids) = usb_ids(&String::from_utf16_lossy(&id[..end])) {
                return Some(ids);
            }
        }
        node = parent;
    }
    None
}

/// C1's inputs for a classic candidate: the layout's entries, each FAT32
/// volume Windows mounted on one of them, the USB IDs and serial
fn classic_facts(d: &Found, vols: &[&Volume]) -> Option<crate::classic::Facts> {
    use crate::classic::{Facts, Part, Scheme};
    let (vid, pid, serial) = usb_device(d.number)?;
    if !crate::classic::is_candidate(vid, pid, Some((d.inquiry.0.as_str(), d.inquiry.1.as_str()))) {
        return None;
    }
    let scheme = match d.layout {
        Some(PARTITION_STYLE_MBR) => Scheme::Mbr,
        Some(PARTITION_STYLE_RAW) => Scheme::Unread,
        _ => Scheme::Other,
    };
    let parts = d
        .entries
        .iter()
        .map(|e| {
            let vol = vols.iter().find(|v| v.partition == Some(e.number) && v.fs.eq_ignore_ascii_case("FAT32"));
            Part {
                offset: e.offset,
                bytes: e.len,
                mbr_type: e.mbr_type,
                apm_type: None,
                fs: vol.is_some(),
                mount: vol.map(|v| PathBuf::from(&v.root)),
                id: vol.map(|v| v.root.clone()),
            }
        })
        .collect();
    Some(Facts {
        block: d.sector.unwrap_or(0),
        bytes: d.size.unwrap_or(0),
        scheme,
        parts,
        vid,
        pid,
        serial,
        inquiry: Some(d.inquiry.clone()),
    })
}

pub fn free_bytes(mount: &Path) -> Option<u64> {
    let w = wide(&mount.to_string_lossy());
    let mut free = 0u64;
    // SAFETY: a NUL-terminated path and one output; the others may be null
    let ok = unsafe { GetDiskFreeSpaceExW(w.as_ptr(), &mut free, null_mut(), null_mut()) };
    (ok != 0).then_some(free)
}

pub fn find_ipods() -> Result<Vec<IpodDisk>, String> {
    let disks = ipod_disks();
    if disks.is_empty() {
        return Ok(Vec::new());
    }
    let vols = volumes();
    Ok(disks
        .into_iter()
        .filter_map(|d| {
            let mine: Vec<&Volume> = vols.iter().filter(|v| v.disk == d.number).collect();
            let classic = classic_facts(&d, &mine).and_then(crate::classic::accept);
            // a plain drive whose volume isn't the classic's is another model's
            let plain = (d.inquiry.0.trim(), d.inquiry.1.trim()) == crate::classic::PLAIN_INQUIRY;
            if plain && classic.is_none() {
                return None;
            }
            let systems: Vec<&str> = mine.iter().map(|v| v.fs.as_str()).collect();
            let format = windows_format(&systems, d.layout);
            let vol = match format {
                DiskFormat::Fat32 => mine.iter().find(|v| v.fs.eq_ignore_ascii_case("FAT32")).copied(),
                _ => mine.first().copied(),
            };
            let mount = vol.map(|v| PathBuf::from(&v.root));
            Some(IpodDisk {
                disk: format!("PhysicalDrive{}", d.number),
                format,
                volume_name: vol.map(|v| v.label.clone()).filter(|l| !l.is_empty()),
                free_bytes: mount.as_deref().and_then(free_bytes),
                volume_serial: vol.and_then(|v| v.serial),
                mount_point: mount,
                partition: None,
                disk_bytes: d.size,
                usb_product: crate::eject::windows::usb_product(d.number),
                classic,
            })
        })
        .collect())
}
