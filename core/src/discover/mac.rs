//! macOS: `diskutil list -plist external physical`, then `diskutil info -plist`
//! for each whole disk's MediaName, as install.sh does. Nothing here opens a
//! disk device. The parsing is plain code, tested on every system.

use crate::state::{DiskFormat, IpodDisk};
use plist::Value;
use std::path::PathBuf;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ListedPart {
    pub id: String,
    pub content: String,
    pub mount_point: Option<String>,
    pub volume_name: Option<String>,
    pub size: Option<u64>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ListedDisk {
    pub id: String,
    /// `FDisk_partition_scheme` for a winpod, `Apple_partition_scheme` for a macpod
    pub content: String,
    pub size: Option<u64>,
    pub partitions: Vec<ListedPart>,
}

fn string(d: &plist::Dictionary, key: &str) -> Option<String> {
    d.get(key).and_then(Value::as_string).map(str::to_string)
}

fn number(d: &plist::Dictionary, key: &str) -> Option<u64> {
    d.get(key).and_then(Value::as_unsigned_integer)
}

/// The whole disks of `diskutil list -plist`, with their partitions
pub fn parse_list(bytes: &[u8]) -> Result<Vec<ListedDisk>, String> {
    let v = Value::from_reader(std::io::Cursor::new(bytes)).map_err(|e| e.to_string())?;
    let root = v.as_dictionary().ok_or("diskutil list: not a dictionary")?;
    let mut out = Vec::new();
    let Some(all) = root.get("AllDisksAndPartitions").and_then(Value::as_array) else {
        return Ok(out);
    };
    for disk in all.iter().filter_map(Value::as_dictionary) {
        let Some(id) = string(disk, "DeviceIdentifier") else { continue };
        let partitions = disk
            .get("Partitions")
            .and_then(Value::as_array)
            .map(|ps| {
                ps.iter()
                    .filter_map(Value::as_dictionary)
                    .filter_map(|p| {
                        Some(ListedPart {
                            id: string(p, "DeviceIdentifier")?,
                            content: string(p, "Content").unwrap_or_default(),
                            mount_point: string(p, "MountPoint").filter(|m| !m.is_empty()),
                            volume_name: string(p, "VolumeName").filter(|m| !m.is_empty()),
                            size: number(p, "Size"),
                        })
                    })
                    .collect()
            })
            .unwrap_or_default();
        out.push(ListedDisk {
            id,
            content: string(disk, "Content").unwrap_or_default(),
            size: number(disk, "Size"),
            partitions,
        });
    }
    Ok(out)
}

/// `MediaName` of `diskutil info -plist`
pub fn media_name(info: &[u8]) -> Option<String> {
    let v = Value::from_reader(std::io::Cursor::new(info)).ok()?;
    string(v.as_dictionary()?, "MediaName")
}

/// install.sh's `*[iI][pP][oO][dD]*`
pub fn looks_like_ipod(media_name: &str) -> bool {
    media_name.to_ascii_lowercase().contains("ipod")
}

/// A disk number diskutil gave: `disk` and digits, the only form the helper takes
pub fn is_whole_disk_id(id: &str) -> bool {
    id.strip_prefix("disk")
        .is_some_and(|n| !n.is_empty() && n.len() <= 3 && n.bytes().all(|b| b.is_ascii_digit()))
}

/// What a listed iPod disk is, without reading anything on it
pub fn candidate(disk: &ListedDisk, free: impl Fn(&str) -> Option<u64>) -> IpodDisk {
    let hfs = disk
        .partitions
        .iter()
        .find(|p| p.content == "Apple_HFS" || p.content == "Apple_HFSX");
    let fat = disk
        .partitions
        .iter()
        .find(|p| p.content == "DOS_FAT_32" || p.content == "Windows_FAT_32");
    let (format, part) = if disk.content == "Apple_partition_scheme" || hfs.is_some() {
        (DiskFormat::MacHfs, hfs)
    } else if let Some(p) = fat {
        (DiskFormat::Fat32, Some(p))
    } else if disk.partitions.iter().any(|p| p.mount_point.is_some()) {
        (DiskFormat::Other, disk.partitions.iter().find(|p| p.mount_point.is_some()))
    } else {
        (DiskFormat::NoVolume, None)
    };
    let mount = part.and_then(|p| p.mount_point.clone());
    IpodDisk {
        disk: disk.id.clone(),
        format,
        volume_name: part.and_then(|p| p.volume_name.clone()),
        free_bytes: mount.as_deref().and_then(&free),
        mount_point: mount.map(PathBuf::from),
        partition: part.map(|p| p.id.clone()),
        volume_serial: None,
        disk_bytes: disk.size,
        usb_product: None,
        classic: None,
    }
}

/// What `diskutil info -plist` says of a whole disk or a partition
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct Info {
    pub block: Option<u32>,
    pub size: Option<u64>,
    /// A partition's byte offset on its disk
    pub offset: Option<u64>,
    pub content: String,
    pub fs_type: Option<String>,
    pub mount: Option<String>,
}

pub fn parse_info(bytes: &[u8]) -> Option<Info> {
    let v = Value::from_reader(std::io::Cursor::new(bytes)).ok()?;
    let d = v.as_dictionary()?;
    Some(Info {
        block: number(d, "DeviceBlockSize").and_then(|n| u32::try_from(n).ok()),
        size: number(d, "TotalSize").or_else(|| number(d, "Size")),
        offset: number(d, "PartitionMapPartitionOffset"),
        content: string(d, "Content").unwrap_or_default(),
        fs_type: string(d, "FilesystemType").filter(|t| !t.is_empty()),
        mount: string(d, "MountPoint").filter(|m| !m.is_empty()),
    })
}

/// A partition's MBR type from diskutil's Content: the FAT32 names, or a
/// type macOS shows as a number (`0x3F`); any other name is none, which is
/// never FAT
pub fn mbr_type(content: &str) -> Option<u8> {
    match content {
        "DOS_FAT_32" => Some(0x0b),
        "Windows_FAT_32" => Some(0x0c),
        c => c.strip_prefix("0x").or_else(|| c.strip_prefix("0X")).and_then(|h| u8::from_str_radix(h, 16).ok()),
    }
}

/// The USB device a disk is on, as the I/O Registry has it
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct Usb {
    pub vid: u16,
    pub pid: u16,
    pub serial: Option<String>,
    pub inquiry: Option<(String, String)>,
}

/// C1's inputs for a classic candidate: the whole disk's info and each
/// partition's
pub fn classic_facts(disk: &ListedDisk, whole: &Info, parts: &[(String, Info)], usb: &Usb) -> crate::classic::Facts {
    use crate::classic::{Part, Scheme};
    let scheme = match disk.content.as_str() {
        "FDisk_partition_scheme" => Scheme::Mbr,
        "Apple_partition_scheme" => Scheme::Apm,
        _ => Scheme::Other,
    };
    let parts = parts
        .iter()
        .filter_map(|(id, i)| {
            Some(Part {
                offset: i.offset?,
                bytes: i.size?,
                mbr_type: (scheme == Scheme::Mbr).then(|| mbr_type(&i.content)).flatten(),
                apm_type: (scheme == Scheme::Apm).then(|| i.content.clone()),
                fs: i.fs_type.as_deref() == Some("msdos"),
                mount: i.mount.as_ref().map(PathBuf::from),
                id: Some(id.clone()),
            })
        })
        .collect();
    crate::classic::Facts {
        block: whole.block.unwrap_or(0),
        bytes: whole.size.or(disk.size).unwrap_or(0),
        scheme,
        parts,
        vid: usb.vid,
        pid: usb.pid,
        serial: usb.serial.clone(),
        inquiry: usb.inquiry.clone(),
    }
}

#[cfg(target_os = "macos")]
fn diskutil(args: &[&str]) -> Result<Vec<u8>, String> {
    let out = std::process::Command::new("/usr/sbin/diskutil")
        .args(args)
        .output()
        .map_err(|e| format!("diskutil: {e}"))?;
    if !out.status.success() {
        return Err(format!("diskutil {} failed", args.join(" ")));
    }
    Ok(out.stdout)
}

#[cfg(target_os = "macos")]
pub fn find_ipods() -> Result<Vec<IpodDisk>, String> {
    let listed = parse_list(&diskutil(&["list", "-plist", "external", "physical"])?)?;
    let mut found = Vec::new();
    for disk in listed.iter().filter(|d| is_whole_disk_id(&d.id)) {
        // a disk that vanished between the two calls is simply not there
        let Ok(info) = diskutil(&["info", "-plist", &disk.id]) else { continue };
        let usb = iokit::usb(&disk.id);
        let classic = usb.as_ref().filter(|u| {
            crate::classic::is_candidate(u.vid, u.pid, u.inquiry.as_ref().map(|(v, p)| (v.as_str(), p.as_str())))
        });
        let ipod = media_name(&info).is_some_and(|n| looks_like_ipod(&n));
        if classic.is_none() && !ipod {
            continue;
        }
        let mut c = candidate(disk, |m| super::free_bytes(std::path::Path::new(m)));
        c.usb_product = usb.as_ref().filter(|u| u.vid == crate::model::APPLE_USB_VENDOR).map(|u| u.pid);
        if let Some(u) = classic {
            let whole = parse_info(&info).unwrap_or_default();
            let parts: Vec<(String, Info)> = disk
                .partitions
                .iter()
                .filter_map(|p| Some((p.id.clone(), parse_info(&diskutil(&["info", "-plist", &p.id]).ok()?)?)))
                .collect();
            c.classic = crate::classic::accept(classic_facts(disk, &whole, &parts, u));
        }
        // a plain drive whose volume isn't the classic's is another model's
        if c.classic.is_none() && !ipod {
            continue;
        }
        found.push(c);
    }
    Ok(found)
}

/// The USB product ID of the device a whole disk is on, from the I/O
/// Registry: the disk's IOMedia, then up through its parents to the first
/// `idVendor` and `idProduct` (the USB interface's or device's). Only
/// Apple's vendor ID gives one. Nothing is opened.
#[cfg(target_os = "macos")]
pub mod iokit {
    use std::ffi::{c_char, c_void, CString};
    use std::ptr::null;

    type CFTypeRef = *const c_void;
    type IoObject = u32;
    const UTF8: u32 = 0x0800_0100;
    const SINT32: isize = 3;
    /// kIORegistryIterateRecursively | kIORegistryIterateParents
    const UP: u32 = 1 | 2;

    #[link(name = "IOKit", kind = "framework")]
    extern "C" {
        fn IOBSDNameMatching(main_port: u32, options: u32, bsd_name: *const c_char) -> *mut c_void;
        fn IOServiceGetMatchingService(main_port: u32, matching: *mut c_void) -> IoObject;
        fn IORegistryEntrySearchCFProperty(entry: IoObject, plane: *const c_char, key: CFTypeRef, allocator: CFTypeRef, options: u32) -> CFTypeRef;
        fn IOObjectRelease(object: IoObject) -> i32;
    }

    #[link(name = "CoreFoundation", kind = "framework")]
    extern "C" {
        fn CFStringCreateWithCString(alloc: CFTypeRef, c_str: *const c_char, encoding: u32) -> CFTypeRef;
        fn CFGetTypeID(cf: CFTypeRef) -> usize;
        fn CFNumberGetTypeID() -> usize;
        fn CFNumberGetValue(number: CFTypeRef, the_type: isize, value: *mut c_void) -> u8;
        fn CFRelease(cf: CFTypeRef);
    }

    /// An integer property of `entry` or of its nearest parent with one
    fn number(entry: IoObject, key: &std::ffi::CStr) -> Option<i32> {
        // SAFETY: a NUL-terminated C string; the default allocator
        let k = unsafe { CFStringCreateWithCString(null(), key.as_ptr(), UTF8) };
        if k.is_null() {
            return None;
        }
        // SAFETY: a live registry entry, the service plane's name and a CFString key
        let v = unsafe { IORegistryEntrySearchCFProperty(entry, c"IOService".as_ptr(), k, null(), UP) };
        // SAFETY: the key this function created
        unsafe { CFRelease(k) };
        if v.is_null() {
            return None;
        }
        let mut out = 0i32;
        // SAFETY: v is a CF object (a copy we own); the value is read only
        // when it is a CFNumber, into an i32
        let ok = unsafe { CFGetTypeID(v) == CFNumberGetTypeID() && CFNumberGetValue(v, SINT32, (&mut out as *mut i32).cast()) != 0 };
        // SAFETY: the copy IORegistryEntrySearchCFProperty returned
        unsafe { CFRelease(v) };
        ok.then_some(out)
    }

    #[link(name = "CoreFoundation", kind = "framework")]
    extern "C" {
        fn CFStringGetTypeID() -> usize;
        fn CFDictionaryGetTypeID() -> usize;
        fn CFStringGetCString(s: CFTypeRef, buf: *mut c_char, len: isize, encoding: u32) -> u8;
        fn CFDictionaryGetValue(d: CFTypeRef, key: CFTypeRef) -> CFTypeRef;
    }

    fn cf_string(v: CFTypeRef) -> Option<String> {
        let mut buf = [0 as c_char; 256];
        // SAFETY: v is a live CF object; the text is copied only from a CFString
        let ok = unsafe { CFGetTypeID(v) == CFStringGetTypeID() && CFStringGetCString(v, buf.as_mut_ptr(), buf.len() as isize, UTF8) != 0 };
        // SAFETY: CFStringGetCString NUL-terminated the buffer
        ok.then(|| unsafe { std::ffi::CStr::from_ptr(buf.as_ptr()) }.to_string_lossy().into_owned())
    }

    /// A property of `entry` or of its nearest parent with one, owned
    fn search(entry: IoObject, key: &std::ffi::CStr) -> Option<CFTypeRef> {
        // SAFETY: a NUL-terminated C string; the default allocator
        let k = unsafe { CFStringCreateWithCString(null(), key.as_ptr(), UTF8) };
        if k.is_null() {
            return None;
        }
        // SAFETY: a live registry entry, the service plane's name and a CFString key
        let v = unsafe { IORegistryEntrySearchCFProperty(entry, c"IOService".as_ptr(), k, null(), UP) };
        // SAFETY: the key this function created
        unsafe { CFRelease(k) };
        (!v.is_null()).then_some(v)
    }

    fn text(entry: IoObject, key: &std::ffi::CStr) -> Option<String> {
        let v = search(entry, key)?;
        let s = cf_string(v);
        // SAFETY: the copy search returned
        unsafe { CFRelease(v) };
        s
    }

    /// SCSI INQUIRY's vendor and product, from the peripheral nub's
    /// "Device Characteristics"
    fn inquiry(entry: IoObject) -> Option<(String, String)> {
        let d = search(entry, c"Device Characteristics")?;
        let get = |k: &std::ffi::CStr| {
            // SAFETY: a NUL-terminated key; the value belongs to the dictionary
            let key = unsafe { CFStringCreateWithCString(null(), k.as_ptr(), UTF8) };
            if key.is_null() {
                return None;
            }
            // SAFETY: d is checked to be a dictionary before this is called
            let v = unsafe { CFDictionaryGetValue(d, key) };
            // SAFETY: the key made above
            unsafe { CFRelease(key) };
            (!v.is_null()).then(|| cf_string(v)).flatten()
        };
        // SAFETY: d is the copy search returned
        let r = if unsafe { CFGetTypeID(d) == CFDictionaryGetTypeID() } {
            get(c"Vendor Name").zip(get(c"Product Name"))
        } else {
            None
        };
        // SAFETY: the copy search returned
        unsafe { CFRelease(d) };
        r
    }

    /// The USB device a whole disk (`disk4`) is on: its IDs of any vendor,
    /// its serial number and the disk's INQUIRY names. Nothing is opened.
    pub fn usb(disk: &str) -> Option<super::Usb> {
        if !super::is_whole_disk_id(disk) {
            return None;
        }
        let name = CString::new(disk).ok()?;
        // SAFETY: a NUL-terminated BSD name; the default main port (0)
        let matching = unsafe { IOBSDNameMatching(0, 0, name.as_ptr()) };
        if matching.is_null() {
            return None;
        }
        // SAFETY: the dictionary IOBSDNameMatching made, which this consumes
        let media = unsafe { IOServiceGetMatchingService(0, matching) };
        if media == 0 {
            return None;
        }
        let ids = number(media, c"idVendor").zip(number(media, c"idProduct"));
        let usb = ids.and_then(|(v, p)| {
            Some(super::Usb {
                vid: u16::try_from(v).ok()?,
                pid: u16::try_from(p).ok()?,
                serial: text(media, c"USB Serial Number").or_else(|| text(media, c"kUSBSerialNumberString")),
                inquiry: inquiry(media),
            })
        });
        // SAFETY: the service IOServiceGetMatchingService returned
        unsafe { IOObjectRelease(media) };
        usb
    }

    /// `disk` is diskutil's whole-disk name (`disk4`)
    pub fn usb_product(disk: &str) -> Option<u16> {
        if !super::is_whole_disk_id(disk) {
            return None;
        }
        let name = CString::new(disk).ok()?;
        // SAFETY: a NUL-terminated BSD name; the default main port (0)
        let matching = unsafe { IOBSDNameMatching(0, 0, name.as_ptr()) };
        if matching.is_null() {
            return None;
        }
        // SAFETY: the dictionary IOBSDNameMatching made, which this consumes
        let media = unsafe { IOServiceGetMatchingService(0, matching) };
        if media == 0 {
            return None;
        }
        let vendor = number(media, c"idVendor");
        let product = number(media, c"idProduct");
        // SAFETY: the service IOServiceGetMatchingService returned
        unsafe { IOObjectRelease(media) };
        if vendor != Some(crate::model::APPLE_USB_VENDOR as i32) {
            return None;
        }
        product.and_then(|p| u16::try_from(p).ok())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    /// The I/O Registry's answer for disks here: none of them an iPod's, so
    /// none gives a product ID; nor does a name that isn't a whole disk's
    #[cfg(target_os = "macos")]
    #[test]
    fn usb_product_ids_of_the_disks_here() {
        // the internal disk, and one that isn't there
        for d in ["disk0", "disk999"] {
            assert_eq!(iokit::usb_product(d), None, "{d}");
        }
        assert_eq!(iokit::usb_product("disk0s1"), None);
        assert_eq!(iokit::usb_product("../disk0"), None);
    }

    /// A connected iPod's product ID, as discovery reads it from the I/O
    /// Registry (nothing is opened):
    /// `RW_IOKIT_DISK=disk4 cargo test -p rw-core --lib iokit_of_a_connected_ipod -- --ignored --nocapture`
    #[cfg(target_os = "macos")]
    #[test]
    #[ignore = "needs an iPod connected: RW_IOKIT_DISK=<its whole disk, diskN>"]
    fn iokit_of_a_connected_ipod() {
        let disk = std::env::var("RW_IOKIT_DISK").expect("RW_IOKIT_DISK=diskN");
        let p = iokit::usb_product(&disk);
        eprintln!("{disk}: USB product ID {:?}", p.map(|p| format!("{p:#06x}")));
        eprintln!("said: {:?}", crate::model::said(p, None));
        assert!(p.is_some(), "no Apple USB product ID above {disk}");
    }

    /// The keys and values diskutil prints, as install.sh reads them;
    /// written by hand, not a capture from an iPod
    fn list_plist(disks: &str) -> Vec<u8> {
        format!(
            r#"<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>AllDisks</key><array/>
<key>AllDisksAndPartitions</key><array>{disks}</array>
<key>VolumesFromDisks</key><array/>
<key>WholeDisks</key><array/>
</dict></plist>"#
        )
        .into_bytes()
    }

    const WINPOD: &str = r#"<dict>
<key>Content</key><string>FDisk_partition_scheme</string>
<key>DeviceIdentifier</key><string>disk4</string>
<key>OSInternal</key><false/>
<key>Partitions</key><array>
  <dict><key>Content</key><string>DOS_FAT_32</string>
  <key>DeviceIdentifier</key><string>disk4s2</string>
  <key>MountPoint</key><string>/Volumes/IPOD</string>
  <key>Size</key><integer>29921509376</integer>
  <key>VolumeName</key><string>IPOD</string></dict>
</array>
<key>Size</key><integer>30005821440</integer>
</dict>"#;

    const MACPOD: &str = r#"<dict>
<key>Content</key><string>Apple_partition_scheme</string>
<key>DeviceIdentifier</key><string>disk5</string>
<key>Partitions</key><array>
  <dict><key>Content</key><string>Apple_partition_map</string>
  <key>DeviceIdentifier</key><string>disk5s1</string><key>Size</key><integer>30720</integer></dict>
  <dict><key>Content</key><string>Apple_MDFW</string>
  <key>DeviceIdentifier</key><string>disk5s2</string><key>Size</key><integer>82214912</integer></dict>
  <dict><key>Content</key><string>Apple_HFS</string>
  <key>DeviceIdentifier</key><string>disk5s3</string>
  <key>MountPoint</key><string>/Volumes/Alex's iPod</string>
  <key>Size</key><integer>79923609600</integer>
  <key>VolumeName</key><string>Alex's iPod</string></dict>
</array>
<key>Size</key><integer>80026361856</integer>
</dict>"#;

    const UNMOUNTED: &str = r#"<dict>
<key>Content</key><string>FDisk_partition_scheme</string>
<key>DeviceIdentifier</key><string>disk6</string>
<key>Partitions</key><array>
  <dict><key>Content</key><string>DOS_FAT_32</string>
  <key>DeviceIdentifier</key><string>disk6s2</string>
  <key>Size</key><integer>29921509376</integer></dict>
</array>
<key>Size</key><integer>30005821440</integer>
</dict>"#;

    fn info(block: Option<u32>, size: u64, offset: Option<u64>, content: &str, fs: Option<&str>, mount: Option<&str>) -> Vec<u8> {
        let mut d = plist::Dictionary::new();
        if let Some(b) = block {
            d.insert("DeviceBlockSize".into(), Value::Integer((b as u64).into()));
        }
        d.insert("TotalSize".into(), Value::Integer(size.into()));
        if let Some(o) = offset {
            d.insert("PartitionMapPartitionOffset".into(), Value::Integer(o.into()));
        }
        d.insert("Content".into(), Value::String(content.into()));
        if let Some(f) = fs {
            d.insert("FilesystemType".into(), Value::String(f.into()));
        }
        if let Some(m) = mount {
            d.insert("MountPoint".into(), Value::String(m.into()));
        }
        let mut out = Vec::new();
        Value::Dictionary(d).to_writer_xml(&mut out).unwrap();
        out
    }

    /// The owner's 6.5G in each view, as diskutil gives its numbers (the
    /// layouts from PC/backup's blocks; the keys as `diskutil info -plist`
    /// names them), and the plain drive
    #[test]
    fn a_classic_s_views() {
        use crate::classic::{classify, Layout, View};
        let t: u64 = 30_632_385;
        let classic = Usb { vid: 0x05ac, pid: 0x1261, serial: Some("000A27001C2D3E4F".into()), inquiry: Some(("Apple".into(), "iPod".into())) };
        let disk = |content: &str, parts: &[&str]| ListedDisk {
            id: "disk4".into(),
            content: content.into(),
            size: Some(t * 4096),
            partitions: parts.iter().map(|p| ListedPart { id: p.to_string(), content: String::new(), mount_point: None, volume_name: None, size: None }).collect(),
        };
        let whole = parse_info(&info(Some(4096), t * 4096, None, "FDisk_partition_scheme", None, None)).unwrap();
        // Apple's disk mode, Mac-formatted
        let apm = [
            ("disk4s1".to_string(), parse_info(&info(None, 62 * 4096, Some(4096), "Apple_partition_map", None, None)).unwrap()),
            ("disk4s2".to_string(), parse_info(&info(None, 30_632_312 * 4096, Some(64 * 4096), "Apple_HFS", Some("hfs"), Some("/Volumes/iPod"))).unwrap()),
        ];
        let f = classic_facts(&disk("Apple_partition_scheme", &["disk4s1", "disk4s2"]), &whole, &apm, &classic);
        assert_eq!(classify(&f).layout, Layout::Mac);
        // Apple's disk mode, after the conversion
        let fat = [("disk4s1".to_string(), parse_info(&info(None, (t - 64) * 4096, Some(258_048), "DOS_FAT_32", Some("msdos"), Some("/Volumes/IPOD"))).unwrap())];
        let f = classic_facts(&disk("FDisk_partition_scheme", &["disk4s1"]), &whole, &fat, &classic);
        let c = classify(&f);
        assert_eq!((c.view, c.layout), (View::Window, Layout::AppleFat));
        assert_eq!(c.mount().map(|m| m.to_str().unwrap()), Some("/Volumes/IPOD"));
        // the conversion cut short: no file system there
        let cut = [("disk4s1".to_string(), parse_info(&info(None, (t - 64) * 4096, Some(258_048), "DOS_FAT_32", None, None)).unwrap())];
        assert_eq!(classify(&classic_facts(&disk("FDisk_partition_scheme", &["disk4s1"]), &whole, &cut, &classic)).layout, Layout::Unfinished);
        // RockWheel's USB mode: Apple's physical MBR, 0x3F shown as a number
        let w = 49_215u64;
        let whole_p = parse_info(&info(Some(4096), (w + t) * 4096, None, "FDisk_partition_scheme", None, None)).unwrap();
        let phys = [
            ("disk4s1".to_string(), parse_info(&info(None, (t - 64) * 4096, Some((w + 63) * 4096), "Windows_FAT_32", Some("msdos"), Some("/Volumes/IPOD"))).unwrap()),
            ("disk4s2".to_string(), parse_info(&info(None, 49_152 * 4096, Some(258_048), "0x3F", None, None)).unwrap()),
        ];
        let c = classify(&classic_facts(&disk("FDisk_partition_scheme", &["disk4s1", "disk4s2"]), &whole_p, &phys, &classic));
        assert_eq!((c.view, c.layout, c.window_offset, c.window_offset_check), (View::Physical, Layout::Physical, Some(w), Some(w)));
        // another name for Apple's firmware area: still not FAT
        let mut named = phys.clone();
        named[1].1.content = "Apple_Firmware".into();
        assert_eq!(classify(&classic_facts(&disk("FDisk_partition_scheme", &["disk4s1", "disk4s2"]), &whole_p, &named, &classic)).layout, Layout::Physical);
        assert_eq!(mbr_type("DOS_FAT_32"), Some(0x0b));
        assert_eq!(mbr_type("0x3F"), Some(0x3f));
        assert_eq!(mbr_type("Linux"), None);
    }

    #[test]
    fn parses_list() {
        let disks = parse_list(&list_plist(&format!("{WINPOD}{MACPOD}"))).unwrap();
        assert_eq!(disks.len(), 2);
        assert_eq!(disks[0].id, "disk4");
        assert_eq!(disks[0].size, Some(30005821440));
        assert_eq!(disks[0].partitions[0].mount_point.as_deref(), Some("/Volumes/IPOD"));
        assert_eq!(disks[1].partitions.len(), 3);
        assert!(parse_list(&list_plist("")).unwrap().is_empty());
        assert!(parse_list(b"not a plist").is_err());
    }

    #[test]
    fn winpod_candidate() {
        let disks = parse_list(&list_plist(WINPOD)).unwrap();
        let c = candidate(&disks[0], |m| {
            assert_eq!(m, "/Volumes/IPOD");
            Some(11_400_000_000)
        });
        assert_eq!(c.disk, "disk4");
        assert_eq!(c.format, DiskFormat::Fat32);
        assert_eq!(c.volume_name.as_deref(), Some("IPOD"));
        assert_eq!(c.mount_point, Some(PathBuf::from("/Volumes/IPOD")));
        assert_eq!(c.partition.as_deref(), Some("disk4s2"));
        assert_eq!(c.free_bytes, Some(11_400_000_000));
        assert_eq!(c.disk_bytes, Some(30005821440));
    }

    #[test]
    fn macpod_candidate() {
        let disks = parse_list(&list_plist(MACPOD)).unwrap();
        let c = candidate(&disks[0], |_| None);
        assert_eq!(c.format, DiskFormat::MacHfs);
        assert_eq!(c.volume_name.as_deref(), Some("Alex's iPod"));
    }

    /// A Mac-formatted iPod is told by its Apple partition map, mounted or
    /// not, and by an HFS+ volume even in another scheme
    #[test]
    fn macpod_unmounted_and_hfsx() {
        let unmounted = MACPOD.replace(
            "<key>MountPoint</key><string>/Volumes/Alex's iPod</string>",
            "",
        );
        let disks = parse_list(&list_plist(&unmounted)).unwrap();
        let c = candidate(&disks[0], |_| panic!("nothing mounted to measure"));
        assert_eq!(c.format, DiskFormat::MacHfs);
        assert_eq!(c.mount_point, None);
        assert_eq!(c.partition.as_deref(), Some("disk5s3"));

        let hfsx = WINPOD.replace("DOS_FAT_32", "Apple_HFSX");
        let disks = parse_list(&list_plist(&hfsx)).unwrap();
        assert_eq!(candidate(&disks[0], |_| None).format, DiskFormat::MacHfs);

        // and the main screen's state for it reads nothing on the volume
        let disks = parse_list(&list_plist(MACPOD)).unwrap();
        let c = candidate(&disks[0], |_| None);
        let state = crate::state::decide(vec![c.clone()], |_| panic!("a macpod's volume isn't read"));
        assert_eq!(state, crate::state::IpodState::MacFormatted { ipod: c });
    }

    #[test]
    fn unmounted_fat() {
        let disks = parse_list(&list_plist(UNMOUNTED)).unwrap();
        let c = candidate(&disks[0], |_| panic!("nothing mounted to measure"));
        assert_eq!(c.format, DiskFormat::Fat32);
        assert_eq!(c.mount_point, None);
    }

    #[test]
    fn media_names() {
        let info = br#"<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict><key>MediaName</key><string>Apple iPod Media</string></dict></plist>"#;
        assert_eq!(media_name(info).as_deref(), Some("Apple iPod Media"));
        assert!(looks_like_ipod("Apple iPod Media"));
        assert!(looks_like_ipod("IPOD"));
        assert!(!looks_like_ipod("SanDisk Extreme"));
        assert_eq!(media_name(b"<plist version=\"1.0\"><dict/></plist>"), None);
    }

    #[test]
    fn whole_disk_ids() {
        assert!(is_whole_disk_id("disk4"));
        assert!(is_whole_disk_id("disk123"));
        for bad in ["disk", "disk4s2", "/dev/disk4", "disk1234", "rdisk4", "disk 4"] {
            assert!(!is_whole_disk_id(bad), "{bad}");
        }
    }
}
