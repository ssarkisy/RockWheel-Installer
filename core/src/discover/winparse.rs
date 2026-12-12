//! Windows structures read from byte buffers, so that the parsing is tested on
//! every system. The layouts are those of winioctl.h.

/// From a STORAGE_DEVICE_DESCRIPTOR (IOCTL_STORAGE_QUERY_PROPERTY,
/// StorageDeviceProperty)
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct DeviceDescriptor {
    pub vendor: String,
    pub product: String,
    pub removable: bool,
    /// STORAGE_BUS_TYPE: 7 is USB
    pub bus_type: u32,
}

pub const BUS_TYPE_USB: u32 = 7;

fn u32_at(b: &[u8], at: usize) -> Option<u32> {
    Some(u32::from_le_bytes(b.get(at..at + 4)?.try_into().ok()?))
}

/// A NUL-terminated ASCII string at `offset`, trimmed; offset 0 means none
fn string_at(b: &[u8], offset: u32) -> String {
    if offset == 0 {
        return String::new();
    }
    let Some(rest) = b.get(offset as usize..) else { return String::new() };
    let end = rest.iter().position(|&c| c == 0).unwrap_or(rest.len());
    String::from_utf8_lossy(&rest[..end]).trim().to_string()
}

/// Version @0, Size @4, DeviceType @8, DeviceTypeModifier @9, RemovableMedia
/// @10, CommandQueueing @11, VendorIdOffset @12, ProductIdOffset @16,
/// ProductRevisionOffset @20, SerialNumberOffset @24, BusType @28
pub fn parse_device_descriptor(b: &[u8]) -> Option<DeviceDescriptor> {
    let size = u32_at(b, 4)? as usize;
    let b = &b[..size.min(b.len())];
    Some(DeviceDescriptor {
        removable: *b.get(10)? != 0,
        vendor: string_at(b, u32_at(b, 12)?),
        product: string_at(b, u32_at(b, 16)?),
        bus_type: u32_at(b, 28)?,
    })
}

impl DeviceDescriptor {
    /// install.ps1's `Model -match 'iPod' -or PNPDeviceID -match 'PROD_IPOD'`:
    /// WMI's Model is the vendor and product together
    pub fn is_ipod(&self) -> bool {
        format!("{} {}", self.vendor, self.product).to_ascii_lowercase().contains("ipod")
    }
}

/// From a DISK_GEOMETRY_EX: BytesPerSector @20, DiskSize @24
/// The product ID in a USB device ID with Apple's vendor ID:
/// `USB\VID_05AC&PID_1209\000A27001…` gives 0x1209; any other vendor, or
/// no such part, none
pub fn usb_product(device_id: &str) -> Option<u16> {
    let id = device_id.to_ascii_uppercase();
    let rest = id.strip_prefix("USB\\")?;
    let ids = rest.split('\\').next()?;
    let mut vid = None;
    let mut pid = None;
    for part in ids.split('&') {
        if let Some(v) = part.strip_prefix("VID_") {
            vid = Some(v);
        } else if let Some(p) = part.strip_prefix("PID_") {
            pid = Some(p);
        }
    }
    let hex4 = |s: &str| (s.len() == 4).then(|| u16::from_str_radix(s, 16).ok()).flatten();
    (vid.and_then(hex4)? == crate::model::APPLE_USB_VENDOR).then(|| pid.and_then(hex4)).flatten()
}

pub fn parse_geometry_ex(b: &[u8]) -> Option<(u32, u64)> {
    let sector = u32_at(b, 20)?;
    let size = u64::from_le_bytes(b.get(24..32)?.try_into().ok()?);
    Some((sector, size))
}

/// From a STORAGE_DEVICE_NUMBER: DeviceType @0, DeviceNumber @4
pub fn parse_device_number(b: &[u8]) -> Option<u32> {
    u32_at(b, 4)
}

/// DRIVE_LAYOUT_INFORMATION_EX's PartitionStyle (@0)
pub const PARTITION_STYLE_MBR: u32 = 0;
pub const PARTITION_STYLE_GPT: u32 = 1;
/// No partition table Windows knows: an Apple partition map, or a blank disk
pub const PARTITION_STYLE_RAW: u32 = 2;

/// From a DRIVE_LAYOUT_INFORMATION_EX (IOCTL_DISK_GET_DRIVE_LAYOUT_EX):
/// PartitionStyle @0, PartitionCount @4
pub fn parse_layout_style(b: &[u8]) -> Option<u32> {
    u32_at(b, 4)?;
    u32_at(b, 0)
}

/// One entry of a DRIVE_LAYOUT_INFORMATION_EX: PARTITION_INFORMATION_EX
/// of 144 bytes from offset 48, StartingOffset @8, PartitionLength @16,
/// PartitionNumber @24, and for MBR the PartitionType @32. MBR's empty
/// slots (type 0) are left out.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct LayoutEntry {
    pub offset: u64,
    pub len: u64,
    pub number: u32,
    pub mbr_type: Option<u8>,
}

pub fn parse_layout(b: &[u8]) -> Option<(u32, Vec<LayoutEntry>)> {
    let style = u32_at(b, 0)?;
    let count = u32_at(b, 4)? as usize;
    let mut v = Vec::new();
    for i in 0..count.min(128) {
        let e = b.get(48 + i * 144..48 + (i + 1) * 144)?;
        let u64_at = |at: usize| u64::from_le_bytes(e[at..at + 8].try_into().unwrap());
        let entry_style = u32::from_le_bytes(e[0..4].try_into().unwrap());
        let mbr_type = (entry_style == PARTITION_STYLE_MBR).then_some(e[32]);
        if mbr_type == Some(0) {
            continue;
        }
        v.push(LayoutEntry { offset: u64_at(8), len: u64_at(16), number: u32::from_le_bytes(e[24..28].try_into().unwrap()), mbr_type });
    }
    Some((style, v))
}

/// A USB device's IDs of any vendor and its serial number, from its
/// device ID (`USB\VID_05AC&PID_1261\000A2700…`); none for an interface
/// of a composite device (`…&MI_00\…`), whose parent is the device. A
/// serial Windows made up (with `&`) is none.
pub fn usb_ids(device_id: &str) -> Option<(u16, u16, Option<String>)> {
    let up = device_id.to_ascii_uppercase();
    let mut it = up.strip_prefix("USB\\")?.split('\\');
    let ids = it.next()?;
    let mut vid = None;
    let mut pid = None;
    for part in ids.split('&') {
        if let Some(v) = part.strip_prefix("VID_") {
            vid = Some(v);
        } else if let Some(p) = part.strip_prefix("PID_") {
            pid = Some(p);
        } else if part.starts_with("MI_") {
            return None;
        }
    }
    let hex4 = |s: &str| (s.len() == 4).then(|| u16::from_str_radix(s, 16).ok()).flatten();
    let serial = it.next().filter(|s| !s.is_empty() && !s.contains('&')).map(str::to_string);
    Some((vid.and_then(hex4)?, pid.and_then(hex4)?, serial))
}

/// The partition a volume is on: STORAGE_DEVICE_NUMBER's PartitionNumber @8
pub fn parse_partition_number(b: &[u8]) -> Option<u32> {
    u32_at(b, 8)
}

/// How an iPod disk is formatted, from what Windows shows without
/// administrator rights: the file systems of its volumes, and its partition
/// style when it has none.
///
/// Windows doesn't read an Apple partition map, so a Mac-formatted iPod is a
/// disk with no partition table it knows and no volume. A blank disk looks the
/// same; either is restored in iTunes on the PC, which formats it as FAT32.
/// An HFS+ driver of another maker can mount a Mac-formatted iPod; its volume
/// says HFS.
pub fn windows_format(file_systems: &[&str], layout_style: Option<u32>) -> crate::state::DiskFormat {
    use crate::state::DiskFormat;
    if file_systems.iter().any(|f| f.eq_ignore_ascii_case("FAT32")) {
        DiskFormat::Fat32
    } else if file_systems.iter().any(|f| f.to_ascii_uppercase().starts_with("HFS")) {
        DiskFormat::MacHfs
    } else if !file_systems.is_empty() {
        DiskFormat::Other
    } else if layout_style == Some(PARTITION_STYLE_RAW) {
        DiskFormat::MacHfs
    } else {
        DiskFormat::NoVolume
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn descriptor(vendor: &str, product: &str, removable: bool, bus: u32) -> Vec<u8> {
        let mut b = vec![0u8; 64];
        let vo = 40u32;
        let po = vo + vendor.len() as u32 + 1;
        b[0..4].copy_from_slice(&1u32.to_le_bytes());
        b[10] = removable as u8;
        b[12..16].copy_from_slice(&vo.to_le_bytes());
        b[16..20].copy_from_slice(&po.to_le_bytes());
        b[28..32].copy_from_slice(&bus.to_le_bytes());
        b.resize(po as usize + product.len() + 1, 0);
        b[vo as usize..vo as usize + vendor.len()].copy_from_slice(vendor.as_bytes());
        b[po as usize..po as usize + product.len()].copy_from_slice(product.as_bytes());
        let size = b.len() as u32;
        b[4..8].copy_from_slice(&size.to_le_bytes());
        b
    }

    #[test]
    fn ipod_descriptor() {
        // SCSI INQUIRY pads vendor to 8 and product to 16 characters
        let d = parse_device_descriptor(&descriptor("Apple   ", "iPod            ", true, 7)).unwrap();
        assert_eq!(d.vendor, "Apple");
        assert_eq!(d.product, "iPod");
        assert!(d.removable);
        assert_eq!(d.bus_type, BUS_TYPE_USB);
        assert!(d.is_ipod());
    }

    #[test]
    fn other_disks() {
        let d = parse_device_descriptor(&descriptor("Samsung", "SSD 980 PRO", false, 17)).unwrap();
        assert!(!d.is_ipod());
        // no vendor string at all
        let mut b = descriptor("", "Flash Disk", true, 7);
        b[12..16].copy_from_slice(&0u32.to_le_bytes());
        let d = parse_device_descriptor(&b).unwrap();
        assert_eq!(d.vendor, "");
        assert!(!d.is_ipod());
        // offsets past the end are empty, not a panic
        let mut b = descriptor("Apple", "iPod", true, 7);
        b[16..20].copy_from_slice(&9999u32.to_le_bytes());
        assert_eq!(parse_device_descriptor(&b).unwrap().product, "");
        assert_eq!(parse_device_descriptor(&[0u8; 8]), None);
    }

    #[test]
    fn layout_and_format() {
        use crate::state::DiskFormat;
        let layout = |style: u32, count: u32| {
            let mut b = vec![0u8; 48];
            b[0..4].copy_from_slice(&style.to_le_bytes());
            b[4..8].copy_from_slice(&count.to_le_bytes());
            b
        };
        assert_eq!(parse_layout_style(&layout(PARTITION_STYLE_RAW, 0)), Some(2));
        assert_eq!(parse_layout_style(&layout(PARTITION_STYLE_MBR, 4)), Some(0));
        assert_eq!(parse_layout_style(&[2, 0, 0, 0]), None);

        // a winpod: its FAT32 volume, whatever else is mounted from it
        assert_eq!(windows_format(&["FAT32"], Some(PARTITION_STYLE_MBR)), DiskFormat::Fat32);
        assert_eq!(windows_format(&["NTFS", "fat32"], None), DiskFormat::Fat32);
        // a macpod: no volume and a raw disk, or an HFS+ driver's volume
        assert_eq!(windows_format(&[], Some(PARTITION_STYLE_RAW)), DiskFormat::MacHfs);
        assert_eq!(windows_format(&["HFS+"], None), DiskFormat::MacHfs);
        assert_eq!(windows_format(&["HFSX"], Some(PARTITION_STYLE_RAW)), DiskFormat::MacHfs);
        // a partition table but nothing mounted: no drive letter, not Mac
        assert_eq!(windows_format(&[], Some(PARTITION_STYLE_MBR)), DiskFormat::NoVolume);
        assert_eq!(windows_format(&[], Some(PARTITION_STYLE_GPT)), DiskFormat::NoVolume);
        // the layout refused: unknown, as before
        assert_eq!(windows_format(&[], None), DiskFormat::NoVolume);
        assert_eq!(windows_format(&["exFAT"], Some(PARTITION_STYLE_MBR)), DiskFormat::Other);
    }

    #[test]
    fn usb_product_ids() {
        assert_eq!(usb_product(r"USB\VID_05AC&PID_1209\000A2700138A1F84"), Some(0x1209));
        assert_eq!(usb_product(r"USB\VID_05AC&PID_1261\000A27001A2B3C4D"), Some(0x1261));
        assert_eq!(usb_product(r"usb\vid_05ac&pid_1204&mi_00\6&2f1c&0&0000"), Some(0x1204));
        // another vendor, or not a USB device's id
        assert_eq!(usb_product(r"USB\VID_0781&PID_5567\4C530001"), None);
        assert_eq!(usb_product(r"USBSTOR\DISK&VEN_APPLE&PROD_IPOD&REV_1.62\000A27&0"), None);
        assert_eq!(usb_product(r"USB\VID_05AC&PID_12\X"), None);
        assert_eq!(usb_product(r"USB\VID_05AC\X"), None);
        assert_eq!(usb_product(""), None);
    }

    #[test]
    fn layout_entries_and_usb_ids() {
        let mut b = vec![0u8; 48 + 4 * 144];
        b[4..8].copy_from_slice(&4u32.to_le_bytes());
        let mut put = |i: usize, off: u64, len: u64, n: u32, ty: u8| {
            let e = &mut b[48 + i * 144..48 + (i + 1) * 144];
            e[8..16].copy_from_slice(&off.to_le_bytes());
            e[16..24].copy_from_slice(&len.to_le_bytes());
            e[24..28].copy_from_slice(&n.to_le_bytes());
            e[32] = ty;
        };
        // Apple's physical MBR on a 6.5G: the firmware area, then the FAT32
        put(0, 49_278 * 4096, 30_632_321 * 4096, 1, 0x0c);
        put(1, 63 * 4096, 49_152 * 4096, 2, 0x3f);
        let (style, v) = parse_layout(&b).unwrap();
        assert_eq!(style, PARTITION_STYLE_MBR);
        assert_eq!(v.len(), 2, "empty slots left out");
        assert_eq!(v[1], LayoutEntry { offset: 258_048, len: 49_152 * 4096, number: 2, mbr_type: Some(0x3f) });
        assert_eq!(parse_layout(&b[..100]), None);
        assert_eq!(usb_ids(r"USB\VID_05AC&PID_1261\000A27001C2D3E4F"), Some((0x05ac, 0x1261, Some("000A27001C2D3E4F".into()))));
        assert_eq!(usb_ids(r"USB\VID_0781&PID_5567\4C530001"), Some((0x0781, 0x5567, Some("4C530001".into()))));
        assert_eq!(usb_ids(r"USB\VID_05AC&PID_1261\5&1A2B&0&3"), Some((0x05ac, 0x1261, None)));
        assert_eq!(usb_ids(r"USB\VID_05AC&PID_1261&MI_00\6&2F1C&0&0000"), None);
        assert_eq!(usb_ids(r"USBSTOR\DISK&VEN_APPLE"), None);
        let mut n = vec![0u8; 12];
        n[8..12].copy_from_slice(&2u32.to_le_bytes());
        assert_eq!(parse_partition_number(&n), Some(2));
    }

    #[test]
    fn geometry_and_number() {
        let mut g = vec![0u8; 40];
        g[20..24].copy_from_slice(&2048u32.to_le_bytes());
        g[24..32].copy_from_slice(&80_026_361_856u64.to_le_bytes());
        assert_eq!(parse_geometry_ex(&g), Some((2048, 80_026_361_856)));
        let mut n = vec![0u8; 12];
        n[4..8].copy_from_slice(&3u32.to_le_bytes());
        assert_eq!(parse_device_number(&n), Some(3));
        assert_eq!(parse_device_number(&[0u8; 4]), None);
    }
}
