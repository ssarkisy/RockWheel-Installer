//! The classic's description of itself (SPEC §3.8, C5): the XML Apple's
//! disk mode gives as SCSI INQUIRY vital product data, page 0xC0 listing
//! the pages whose data, joined, is the XML (ipodpatcher.c's
//! ipod_get_xmlinfo, RB/utils/ipodvpd/vpd.c's vpd_collect). Its
//! UpdaterFamilyID and VisibleBuildID give Apple's version for the gate;
//! the whole of it becomes iPod_Control/Device/SysInfoExtended when
//! RockWheel's firmware wouldn't serve the file there (served). It names
//! the disk's format: read before the conversion that is HFSPLUS, and it is
//! written for the FAT32 it goes to (for_fat32).
//!
//! Only the W view's is Apple's: in the P view RockWheel serves its own.

use crate::sysinfo::{top_level, Build, SYSINFO_EXTENDED};
use crate::volume::Volume;
use serde::Serialize;
use std::io;
use std::ops::Range;

pub const LIST_PAGE: u8 = 0xc0;
/// vpd.h's VPD_ALLOC: the allocation length asked for each page
pub const ALLOC: usize = 255;
/// vpd.h's VPD_XML_MAX
pub const XML_MAX: usize = 62 * (ALLOC - 4);
/// The most of SysInfoExtended RockWheel's firmware reads, whole or not at
/// all: sizeof(ipod_xml) − 1, 0xF8 × 62 (usb_storage.c)
pub const WRITE_MAX: usize = 0xf8 * 62;
pub const CLASSIC_FAMILY: u64 = 11;

/// INQUIRY with EVPD for `page`
pub fn cdb(page: u8) -> [u8; 6] {
    [0x12, 1, page, 0, ALLOC as u8, 0]
}

/// One INQUIRY: the page into the buffer, and the bytes the device sent
pub type Inquiry<'a> = &'a mut dyn FnMut(u8, &mut [u8; ALLOC]) -> io::Result<usize>;

/// vpd_collect: the listed pages' data, joined; every page must come back
/// as itself and whole
pub fn collect(inquiry: Inquiry) -> Result<Vec<u8>, String> {
    let mut list = [0u8; ALLOC];
    let sent = inquiry(LIST_PAGE, &mut list).map_err(|e| format!("INQUIRY of page 0xc0: {e}"))?;
    let pages = list[3] as usize;
    if list[1] != LIST_PAGE || pages == 0 || pages > ALLOC - 4 {
        return Err(format!("page 0xc0 lists no pages ({:02x} {:02x} {:02x} {:02x})", list[0], list[1], list[2], list[3]));
    }
    if sent < 4 + pages {
        return Err(format!("page 0xc0: {sent} bytes of {}", 4 + pages));
    }
    let mut xml = Vec::new();
    for &page in &list[4..4 + pages] {
        let mut buf = [0u8; ALLOC];
        let sent = inquiry(page, &mut buf).map_err(|e| format!("INQUIRY of page {page:#04x}: {e}"))?;
        let n = buf[3] as usize;
        if buf[1] != page || n > ALLOC - 4 {
            return Err(format!("page {page:#04x} came back as {:#04x}, {n} bytes", buf[1]));
        }
        if sent < 4 + n {
            return Err(format!("page {page:#04x}: {sent} bytes of {}", 4 + n));
        }
        if xml.len() + n > XML_MAX {
            return Err(format!("more than {XML_MAX} bytes of XML"));
        }
        xml.extend_from_slice(&buf[4..4 + n]);
    }
    Ok(xml)
}

/// The latest Apple software for a classic's UpdaterFamilyID (dualboot.c
/// knows 1.0.1 to 2.0.5) [V against libgpod before release]
pub fn latest(updater_family: u64) -> Option<&'static str> {
    match updater_family {
        24 => Some("1.1.2"),
        33 => Some("2.0.1"),
        35 => Some("2.0.4"),
        38 => Some("2.0.5"),
        _ => None,
    }
}

/// A `VisibleBuildID` as a version: the classic's string, or an integer
/// read as Apple's 0xMMmp…: 0x02018000 is 2.0.1 [V: integers on a classic]
pub fn version_of(b: &Build) -> Option<String> {
    match b {
        Build::Text(t) => {
            let t = t.trim();
            (!t.is_empty() && t.len() <= 16 && t.bytes().all(|c| c.is_ascii_digit() || c == b'.')).then(|| t.to_string())
        }
        Build::Number(n) => {
            let (major, minor, patch) = ((n >> 24) & 0xff, (n >> 20) & 0xf, (n >> 16) & 0xf);
            let bcd = |v: u64| (v >> 4) * 10 + (v & 0xf);
            (*n <= u32::MAX as u64 && major & 0xf <= 9 && major >> 4 <= 9 && minor <= 9 && patch <= 9)
                .then(|| format!("{}.{minor}.{patch}", bcd(major)))
        }
    }
}

fn parts(v: &str) -> Vec<u32> {
    v.split('.').map(|p| p.parse().unwrap_or(0)).collect()
}

/// a < b, as versions
pub fn older(a: &str, b: &str) -> bool {
    let (mut x, mut y) = (parts(a), parts(b));
    let n = x.len().max(y.len());
    x.resize(n, 0);
    y.resize(n, 0);
    x < y
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Verdict {
    Yes,
    Old,
    Unknown,
}

impl Verdict {
    pub fn code(self) -> &'static str {
        match self {
            Verdict::Yes => "yes",
            Verdict::Old => "old",
            Verdict::Unknown => "unknown",
        }
    }
}

/// What the description says for the gate (C7's describe line)
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Gate {
    pub family: Option<u64>,
    pub version: Option<String>,
    pub latest: Option<&'static str>,
    pub ok: Verdict,
}

/// Every generation's last version, for a description that names none
const EVERY_LATEST: &str = "1.1.2 / 2.0.1 / 2.0.4 / 2.0.5";

impl Gate {
    /// What Settings › About must say when the gate can't tell: its
    /// generation's last, or any generation's last when its family is
    /// unknown, since each line of versions is one generation's own
    pub fn needs(&self) -> &'static str {
        self.latest.unwrap_or(EVERY_LATEST)
    }
}

pub fn gate(xml: Option<&[u8]>) -> Gate {
    let top = xml.map(trimmed).and_then(top_level).unwrap_or_default();
    let family = top.updater_family;
    let version = top.visible_build.as_ref().and_then(version_of);
    let latest = family.and_then(latest).filter(|_| top.family == Some(CLASSIC_FAMILY));
    let ok = match (&version, latest) {
        (Some(v), Some(l)) if older(v, l) => Verdict::Old,
        (Some(_), Some(_)) => Verdict::Yes,
        _ => Verdict::Unknown,
    };
    Gate { family, version, latest, ok }
}

/// The XML without the NULs and white space after it
fn trimmed(xml: &[u8]) -> &[u8] {
    &xml[..xml.iter().rposition(|&b| !(b == 0 || b.is_ascii_whitespace())).map_or(0, |i| i + 1)]
}

/// Whether RockWheel's firmware serves `file`, SysInfoExtended's bytes as
/// stored, to the iPod whose FireWire GUID is `guid`, rather than its 6.5G
/// template: usb_storage_load_ipod_xml on IPOD_6G (B's delta 3 r4), ported
/// as it is. The file is read whole or not at all, 1 to WRITE_MAX bytes;
/// then ipod_xml_is_ours and ipod_xml_is_whole.
pub fn served(file: &[u8], guid: &str) -> bool {
    (1..=WRITE_MAX).contains(&file.len()) && is_ours(file, guid) && is_whole(file)
}

/// ipod_xml_is_ours: strstr's first `<key>FireWireGUID</key>`, which ends
/// the text at its first NUL; space, tab, CR or LF; `<string>`; the GUID in
/// any case (strncasecmp); `<`. The firmware's GUID is always 16 digits.
fn is_ours(file: &[u8], guid: &str) -> bool {
    const KEY: &[u8] = b"<key>FireWireGUID</key>";
    let text = &file[..file.iter().position(|&b| b == 0).unwrap_or(file.len())];
    let Some(at) = text.windows(KEY.len()).position(|w| w == KEY) else {
        return false;
    };
    let mut v = &text[at + KEY.len()..];
    while let [b' ' | b'\t' | b'\r' | b'\n', rest @ ..] = v {
        v = rest;
    }
    let Some(v) = v.strip_prefix(b"<string>".as_slice()) else {
        return false;
    };
    super::is_guid(guid) && v.len() > 16 && v[..16].eq_ignore_ascii_case(guid.as_bytes()) && v[16] == b'<'
}

/// ipod_xml_is_whole: from the end, space, tab, CR and LF skipped wherever
/// they are, the last bytes are `</plist>`
fn is_whole(file: &[u8]) -> bool {
    const END: &[u8] = b"</plist>";
    let (mut i, mut n) = (END.len(), file.len());
    while i > 0 && n > 0 {
        n -= 1;
        let c = file[n];
        if matches!(c, b' ' | b'\t' | b'\r' | b'\n') {
            continue;
        }
        i -= 1;
        if c != END[i] {
            return false;
        }
    }
    i == 0
}

/// What tells the disk's format in a description, by its keys from the root
/// dictionary: Apple's words on HFS+, and those on FAT32, as a classic gave
/// them from each (RB/firmware/usbstack/ipod_sysinfo_6g.h is one from FAT32)
const FORMAT_WORDS: [(&[&str], &str, &str); 4] = [
    (&["VolumeFormat"], "<string>HFSPLUS</string>", "<string>FAT32</string>"),
    (&["VolumeInformation", "HFSPLUS", "ConversionSupported"], "<true/>", "<false/>"),
    (&["VolumeInformation", "HFSPLUS", "CurrentFormat"], "<true/>", "<false/>"),
    (&["VolumeInformation", "FAT32", "CurrentFormat"], "<false/>", "<true/>"),
];

/// The format a description names, unless it is FAT32: RockWheel starts from
/// no other, so every volume the description is written to is one
fn other_format(xml: &[u8]) -> Option<String> {
    top_level(trimmed(xml))?.volume_format.filter(|f| f != "FAT32")
}

/// The description for a FAT32 disk: one that names HFSPLUS with
/// FORMAT_WORDS changed and nothing else, never longer than it was. Any
/// other, and one that would still name HFSPLUS, as it is.
fn for_fat32(xml: &[u8]) -> Vec<u8> {
    let mut to = xml.to_vec();
    if other_format(xml).as_deref() == Some("HFSPLUS") {
        for (path, hfs, fat) in FORMAT_WORDS {
            if let Some(at) = value_at(&to, path).filter(|&at| to[at..].starts_with(hfs.as_bytes())) {
                to.splice(at..at + hfs.len(), fat.bytes());
            }
        }
    }
    if other_format(&to).is_some() { xml.to_vec() } else { to }
}

fn find(text: &[u8], what: &[u8]) -> Option<usize> {
    text.windows(what.len()).position(|w| w == what)
}

/// Where the value of the last key of `path` begins, each key before it
/// naming a dictionary inside the one before
fn value_at(xml: &[u8], path: &[&str]) -> Option<usize> {
    let (key, outer) = path.split_last()?;
    let within = if outer.is_empty() { 0..xml.len() } else { dict_at(xml, value_at(xml, outer)?)? };
    let key = format!("<key>{key}</key>");
    let at = within.start + find(&xml[within.clone()], key.as_bytes())? + key.len();
    Some(at + xml[at..within.end].iter().take_while(|b| b.is_ascii_whitespace()).count())
}

/// What is inside the dictionary at `at`, up to its own `</dict>`
fn dict_at(xml: &[u8], at: usize) -> Option<Range<usize>> {
    const OPEN: &[u8] = b"<dict>";
    const CLOSE: &[u8] = b"</dict>";
    let start = xml[at..].starts_with(OPEN).then_some(at + OPEN.len())?;
    let (mut i, mut open) = (start, 1);
    loop {
        let close = i + find(&xml[i..], CLOSE)?;
        match find(&xml[i..close], OPEN) {
            Some(inner) => (i, open) = (i + inner + OPEN.len(), open + 1),
            None if open == 1 => return Some(start..close),
            None => (i, open) = (close + CLOSE.len(), open - 1),
        }
    }
}

/// C5's checks on Apple's description before it is written for
/// `usb_serial`. The bytes written (file_bytes) must be what the firmware
/// serves and name FAT32, where they name a format; FamilyID 11 and the
/// GUID's match in the parsed list only decide whether to write.
pub fn writable(xml: &[u8], usb_serial: &str) -> Result<(), String> {
    let file = file_bytes(xml);
    if !trimmed(xml).ends_with(b"</plist>") {
        return Err("the description isn't whole".into());
    }
    if file.len() > WRITE_MAX {
        return Err(format!("{} bytes, more than {WRITE_MAX}", file.len()));
    }
    let top = top_level(trimmed(xml)).ok_or("the description isn't a property list")?;
    if top.family != Some(CLASSIC_FAMILY) {
        return Err("the description isn't an iPod classic's".into());
    }
    if !top.firewire_guid.is_some_and(|g| g.eq_ignore_ascii_case(usb_serial)) {
        return Err("the description is another iPod's".into());
    }
    if let Some(f) = other_format(&file) {
        return Err(format!("the description names the format {f}, not FAT32"));
    }
    if !served(&file, usb_serial) {
        return Err("RockWheel's firmware wouldn't serve the description as written".into());
    }
    Ok(())
}

/// The volume's own file, as stored: none there, an empty one, one longer
/// than the firmware reads, or a folder is None
fn stored(vol: &dyn Volume) -> io::Result<Option<Vec<u8>>> {
    match vol.stat(SYSINFO_EXTENDED)? {
        Some(m) if !m.is_dir && (1..=WRITE_MAX as u64).contains(&m.len) => {
            let mut b = Vec::new();
            io::Read::read_to_end(&mut io::Read::take(vol.open_read(SYSINFO_EXTENDED)?, WRITE_MAX as u64 + 1), &mut b)?;
            Ok(Some(b))
        }
        _ => Ok(None),
    }
}

/// Whether the firmware serves the volume's own file to the iPod whose GUID
/// is `guid` (served, on the file as stored), rather than its template
pub fn serves(vol: &dyn Volume, guid: &str) -> io::Result<bool> {
    Ok(stored(vol)?.is_some_and(|b| served(&b, guid)))
}

/// The volume's own file, when it is a classic's whole description that
/// names the Mac format, as the app wrote it up to 1.2.0, corrected in place
/// (for_fat32); whether it was. It needs no reading from the iPod, so it
/// does in RockWheel's USB mode too.
pub fn correct(vol: &dyn Volume) -> io::Result<bool> {
    let Some(file) = stored(vol)?.filter(|f| is_whole(f) && top_level(f).is_some_and(|t| t.family == Some(CLASSIC_FAMILY))) else {
        return Ok(false);
    };
    let fat = for_fat32(&file);
    if fat == file {
        return Ok(false);
    }
    crate::install::write_bytes(vol, SYSINFO_EXTENDED, &fat)?;
    Ok(true)
}

/// Whether this iPod's description should be written: the firmware
/// wouldn't serve the volume's file. A file it serves is never written over
/// (correct changes the format it names).
pub fn needed(vol: &dyn Volume, usb_serial: &str) -> io::Result<bool> {
    serves(vol, usb_serial).map(|s| !s)
}

/// The description into iPod_Control/Device/SysInfoExtended when it is
/// needed and passes C5's checks, as file_bytes; whether it was written
pub fn write(vol: &dyn Volume, xml: &[u8], usb_serial: &str) -> io::Result<bool> {
    writable(xml, usb_serial).map_err(io::Error::other)?;
    if !needed(vol, usb_serial)? {
        return Ok(false);
    }
    vol.create_dir_all("iPod_Control/Device")?;
    crate::install::write_bytes(vol, SYSINFO_EXTENDED, &file_bytes(xml))?;
    Ok(true)
}

/// The file's bytes: the description for a FAT32 disk (for_fat32) cut after
/// `</plist>`, and a newline where it stays within what the firmware reads
pub fn file_bytes(xml: &[u8]) -> Vec<u8> {
    let mut bytes = for_fat32(trimmed(xml));
    if bytes.len() < WRITE_MAX {
        bytes.push(b'\n');
    }
    bytes
}

/// macOS: Apple's iPod driver offers the iPod's SCSI device to programs
/// ("iPodUserClientDevice", as iTunes reads it); exactly one must be there
#[cfg(target_os = "macos")]
pub mod mac;

/// Linux: SG_IO INQUIRY on the disk's descriptor
#[cfg(target_os = "linux")]
pub fn sg_inquiry(fd: std::os::fd::RawFd, page: u8, buf: &mut [u8; ALLOC]) -> io::Result<usize> {
    #[repr(C)]
    struct SgIoHdr {
        interface_id: i32,
        dxfer_direction: i32,
        cmd_len: u8,
        mx_sb_len: u8,
        iovec_count: u16,
        dxfer_len: u32,
        dxferp: *mut libc::c_void,
        cmdp: *const u8,
        sbp: *mut u8,
        timeout: u32,
        flags: u32,
        pack_id: i32,
        usr_ptr: *mut libc::c_void,
        status: u8,
        masked_status: u8,
        msg_status: u8,
        sb_len_wr: u8,
        host_status: u16,
        driver_status: u16,
        resid: i32,
        duration: u32,
        info: u32,
    }
    const SG_IO: libc::c_ulong = 0x2285;
    const SG_DXFER_FROM_DEV: i32 = -3;
    let c = cdb(page);
    let mut sense = [0u8; 32];
    let mut h = SgIoHdr {
        interface_id: b'S' as i32,
        dxfer_direction: SG_DXFER_FROM_DEV,
        cmd_len: 6,
        mx_sb_len: sense.len() as u8,
        iovec_count: 0,
        dxfer_len: ALLOC as u32,
        dxferp: buf.as_mut_ptr().cast(),
        cmdp: c.as_ptr(),
        sbp: sense.as_mut_ptr(),
        timeout: 10_000,
        flags: 0,
        pack_id: 0,
        usr_ptr: std::ptr::null_mut(),
        status: 0,
        masked_status: 0,
        msg_status: 0,
        sb_len_wr: 0,
        host_status: 0,
        driver_status: 0,
        resid: 0,
        duration: 0,
        info: 0,
    };
    // SAFETY: a filled sg_io_hdr whose buffers outlive the call
    if unsafe { libc::ioctl(fd, SG_IO as _, &mut h) } != 0 {
        return Err(io::Error::last_os_error());
    }
    if h.info & 1 != 0 || h.status != 0 {
        return Err(io::Error::other(format!("SCSI status {:#04x}, host {:#06x}, driver {:#06x}", h.status, h.host_status, h.driver_status)));
    }
    Ok(ALLOC.saturating_sub(h.resid.max(0) as usize))
}

/// Windows: IOCTL_SCSI_PASS_THROUGH on `\\.\PhysicalDriveN` opened for
/// reading and writing, which needs an administrator (the helper's
/// classic-describe); the layout is ipodpatcher's
/// SCSI_PASS_THROUGH_WITH_BUFFERS on 64-bit Windows
#[cfg(all(windows, target_pointer_width = "64"))]
pub fn spt_inquiry(d: &crate::rawdisk::RawDisk, page: u8, buf: &mut [u8; ALLOC]) -> io::Result<usize> {
    use windows_sys::Win32::System::IO::DeviceIoControl;
    let h = d.handle();
    const IOCTL_SCSI_PASS_THROUGH: u32 = 0x0004_d004;
    const SENSE_AT: usize = 60;
    const DATA_AT: usize = 92;
    let mut b = vec![0u8; DATA_AT + ALLOC];
    b[0..2].copy_from_slice(&56u16.to_le_bytes()); // Length: sizeof(SCSI_PASS_THROUGH)
    b[6] = 6; // CdbLength
    b[7] = 32; // SenseInfoLength
    b[8] = 1; // DataIn: SCSI_IOCTL_DATA_IN
    b[12..16].copy_from_slice(&(ALLOC as u32).to_le_bytes());
    b[16..20].copy_from_slice(&10u32.to_le_bytes()); // seconds
    b[24..32].copy_from_slice(&(DATA_AT as u64).to_le_bytes());
    b[32..36].copy_from_slice(&(SENSE_AT as u32).to_le_bytes());
    b[36..42].copy_from_slice(&cdb(page));
    let mut got = 0u32;
    let len = b.len() as u32;
    // SAFETY: one buffer in and out, of the length given; no overlapped I/O
    let ok = unsafe { DeviceIoControl(h, IOCTL_SCSI_PASS_THROUGH, b.as_ptr().cast(), len, b.as_mut_ptr().cast(), len, &mut got, std::ptr::null_mut()) };
    if ok == 0 {
        return Err(io::Error::last_os_error());
    }
    if b[2] != 0 {
        return Err(io::Error::other(format!("SCSI status {:#04x}", b[2])));
    }
    let n = u32::from_le_bytes(b[12..16].try_into().unwrap()) as usize;
    buf.copy_from_slice(&b[DATA_AT..DATA_AT + ALLOC]);
    Ok(n.min(ALLOC))
}

#[cfg(test)]
mod tests;
