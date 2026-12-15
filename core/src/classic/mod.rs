//! The iPod classic (SPEC C1): which of its views and layouts a disk is, from
//! what the system says without privilege, and what that means for a run.
//!
//! Apple's disk mode shows the window, physical blocks W… of the medium,
//! with its own MBR at window block 0 (the W view). RockWheel's USB mode,
//! upstream Rockbox's and the bootloaders' show the whole medium from
//! physical block 0, Apple's firmware partition (0x3F) first (the P view).
//! The two look the same over USB (RockWheel copies Apple's IDs, INQUIRY and
//! serial): only the medium tells them apart.
//!
//! In the P view nothing but file operations on the mounted FAT32 happens:
//! no raw write, no format. The FAT32 is chosen by its type and byte offset,
//! never by a partition number (partition 2 there is Apple's firmware).

pub mod cli;
pub mod convert;
pub mod describe;
pub mod dfu;
pub mod layout;
#[cfg(all(test, target_os = "macos"))]
mod oracle;
pub mod report;

use crate::bootloaders::Role;
use crate::state::Installed;
use serde::Serialize;
use std::path::{Path, PathBuf};

/// Apple's block on the classic, and the only logical block size accepted
pub const BLOCK: u32 = 4096;
/// The FAT32's byte offset in the window: window block 63
pub const OFF63: u64 = 63 * BLOCK as u64;
/// The classic's USB product ID, under Apple's vendor ID
pub const CLASSIC_PID: u16 = 0x1261;
/// RockWheel's plain drive (firmware/export/usb_fallback.h): SanDisk's IDs
pub const PLAIN_VID: u16 = 0x0781;
pub const PLAIN_PID: u16 = 0x5567;
/// The plain drive's INQUIRY vendor and product
pub const PLAIN_INQUIRY: (&str, &str) = ("Rockbox", "RockWheel Drive");

/// The partition scheme the system found
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Scheme {
    Apm,
    Mbr,
    /// The system reads no table there: Windows' RAW or its pseudo-partition
    /// at byte 0 (`discover::winparse::no_known_table`), which an Apple
    /// partition map is to it. G4 reads the map before anything is changed.
    Unread,
    Other,
}

/// One partition, as the system lists it
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Part {
    /// Byte offset and size on the disk
    pub offset: u64,
    pub bytes: u64,
    /// The MBR type byte, where the system gives it (a type the system
    /// names but this doesn't know is none: never FAT)
    pub mbr_type: Option<u8>,
    /// The Apple partition map's type (`Apple_HFS`, `Apple_partition_map`)
    pub apm_type: Option<String>,
    /// The system found a file system on it
    pub fs: bool,
    pub mount: Option<PathBuf>,
    /// The system's name for it (disk4s2, /dev/sdb1, a udisks object): only
    /// for mounting and unmounting it, never to choose it
    pub id: Option<String>,
}

impl Part {
    pub fn is_fat32(&self) -> bool {
        matches!(self.mbr_type, Some(0x0b | 0x0c))
    }
}

/// What the system says of a disk on a classic's USB IDs, without privilege
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Facts {
    /// Logical block size and the whole disk's bytes
    pub block: u32,
    pub bytes: u64,
    pub scheme: Scheme,
    pub parts: Vec<Part>,
    pub vid: u16,
    pub pid: u16,
    /// The USB serial number: Apple's FireWire GUID, 16 hex digits. Kept out
    /// of logs and reports.
    #[serde(skip)]
    pub serial: Option<String>,
    /// SCSI INQUIRY vendor and product, as the system has them
    pub inquiry: Option<(String, String)>,
}

/// Whether a USB device with a disk is a classic candidate: Apple's classic
/// ID, or RockWheel's plain drive by its INQUIRY too
pub fn is_candidate(vid: u16, pid: u16, inquiry: Option<(&str, &str)>) -> bool {
    match (vid, pid) {
        (crate::model::APPLE_USB_VENDOR, CLASSIC_PID) => true,
        (PLAIN_VID, PLAIN_PID) => inquiry.is_some_and(|(v, p)| v.trim() == PLAIN_INQUIRY.0 && p.trim() == PLAIN_INQUIRY.1),
        _ => false,
    }
}

/// Whether the firmware on a mounted volume is the classic's: a line
/// `Target: ipod6g` in the first 64 KiB of its rockbox-info.txt, CRs aside
/// (B's says_classic). None when this user can't read the volume or the
/// file, which tells nothing of its model.
pub fn says_classic(mount: &Path) -> Option<bool> {
    use std::io::Read;
    let path = mount.join(crate::state::ROCKBOX_INFO);
    let f = match crate::sysinfo::open_file(&path) {
        Ok(Some(f)) => f,
        Ok(None) => return Some(false),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Some(false),
        // a link or a folder isn't the firmware's file (Unix opens no link
        // here, Windows no folder); a file this user can't open tells nothing
        Err(_) => return std::fs::symlink_metadata(&path).ok().filter(|m| !m.is_file()).map(|_| false),
    };
    let mut head = Vec::new();
    f.take(65536).read_to_end(&mut head).ok()?;
    head.retain(|&b| b != b'\r');
    Some(head.split(|&b| b == b'\n').any(|l| l == b"Target: ipod6g"))
}

/// A candidate's facts, or none for RockWheel's plain drive unless one of its
/// mounted volumes says ipod6g: every RockWheel iPod without its GUID shows
/// that drive. One this user can't read stays, to be told unreadable.
pub fn accept(f: Facts) -> Option<Facts> {
    (!is_plain(&f) || plain_says(&f).any(|s| s != Some(false))).then_some(f)
}

/// rwclassic's candidates, by B's scripts' says_classic, whose own checks
/// its lines answer: the plain drive only with a volume this user reads
/// that says ipod6g
pub fn scripts_accept(f: &Facts) -> bool {
    !is_plain(f) || plain_says(f).any(|s| s == Some(true))
}

fn is_plain(f: &Facts) -> bool {
    (f.vid, f.pid) == (PLAIN_VID, PLAIN_PID)
}

/// says_classic of each of the plain drive's mounted volumes
fn plain_says(f: &Facts) -> impl Iterator<Item = Option<bool>> + '_ {
    f.parts.iter().filter_map(|p| p.mount.as_deref()).map(says_classic)
}

/// A USB serial that can be a FireWire GUID: 16 hex digits
pub fn is_guid(serial: &str) -> bool {
    serial.len() == 16 && serial.bytes().all(|b| b.is_ascii_hexdigit())
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum View {
    Window,
    Physical,
    Unusual,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Layout {
    /// APM, one Apple_HFS: Apple's Mac format, W view
    Mac,
    /// One FAT32 at window block 63, as Apple puts it
    AppleFat,
    /// One FAT32 elsewhere: Apple's firmware finds it, RockWheel can't start
    MisplacedFat,
    /// Our window MBR without a FAT32 on it: a conversion cut short
    Unfinished,
    /// The whole medium: Apple's firmware partition, then the FAT32
    Physical,
    Other,
}

impl Layout {
    pub fn view(self) -> View {
        match self {
            Layout::Mac | Layout::AppleFat | Layout::MisplacedFat | Layout::Unfinished => View::Window,
            Layout::Physical => View::Physical,
            Layout::Other => View::Unusual,
        }
    }

    /// The layouts the conversion takes (G1)
    pub fn converts(self) -> bool {
        matches!(self, Layout::Mac | Layout::MisplacedFat | Layout::Unfinished)
    }

    pub fn name(self) -> &'static str {
        match self {
            Layout::Mac => "mac",
            Layout::AppleFat => "apple_fat",
            Layout::MisplacedFat => "misplaced_fat",
            Layout::Unfinished => "unfinished",
            Layout::Physical => "physical",
            Layout::Other => "other",
        }
    }
}

impl View {
    pub fn name(self) -> &'static str {
        match self {
            View::Window => "window",
            View::Physical => "physical",
            View::Unusual => "unusual",
        }
    }
}

/// C1's answer for one disk
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Classified {
    pub view: View,
    pub layout: Layout,
    /// The FAT32 partition, where the layout has one
    pub fat: Option<Part>,
    /// P view: the FAT32's physical block − 63 (W), and the same from the
    /// firmware partition's size + 63, for the log
    pub window_offset: Option<u64>,
    pub window_offset_check: Option<u64>,
}

impl Classified {
    pub fn mount(&self) -> Option<&PathBuf> {
        self.fat.as_ref().and_then(|p| p.mount.as_ref())
    }
}

/// The window's size in blocks, when the disk is a whole number of them
pub fn window_blocks(f: &Facts) -> Option<u64> {
    (f.block == BLOCK && f.bytes.is_multiple_of(BLOCK as u64)).then_some(f.bytes / BLOCK as u64)
}

/// C1's layout rows, the first that matches
pub fn classify(f: &Facts) -> Classified {
    let none = |layout| Classified { view: View::Unusual, layout, fat: None, window_offset: None, window_offset_check: None };
    let window = |layout, fat: Option<&Part>| Classified {
        view: View::Window,
        layout,
        fat: fat.cloned(),
        window_offset: None,
        window_offset_check: None,
    };
    match f.scheme {
        Scheme::Apm => {
            let hfs = f.parts.iter().filter(|p| matches!(p.apm_type.as_deref(), Some("Apple_HFS" | "Apple_HFSX"))).count();
            let map = f.parts.iter().any(|p| p.apm_type.as_deref() == Some("Apple_partition_map"));
            let others = f.parts.iter().all(|p| {
                matches!(p.apm_type.as_deref(), Some("Apple_HFS" | "Apple_HFSX" | "Apple_partition_map" | "Apple_Free"))
            });
            if f.block == BLOCK && map && hfs == 1 && others {
                window(Layout::Mac, None)
            } else {
                none(Layout::Other)
            }
        }
        Scheme::Unread => {
            let apple = (f.vid, f.pid) == (crate::model::APPLE_USB_VENDOR, CLASSIC_PID);
            if f.block == BLOCK && apple && f.parts.is_empty() {
                window(Layout::Mac, None)
            } else {
                none(Layout::Other)
            }
        }
        Scheme::Other => none(Layout::Other),
        Scheme::Mbr => {
            let fats: Vec<&Part> = f.parts.iter().filter(|p| p.is_fat32()).collect();
            // Apple's firmware area by its type, or anything not FAT where
            // the window's FAT32 would start: the P view
            let apple_fw = f.parts.iter().any(|p| p.mbr_type == Some(0x3f) || (p.offset == OFF63 && !p.is_fat32()));
            let protective = f.parts.iter().any(|p| p.mbr_type == Some(0xee));
            if !apple_fw && !protective {
                if fats.len() != 1 || f.parts.len() != 1 {
                    return none(Layout::Other);
                }
                let p = fats[0];
                let unfinished_shape = p.mbr_type == Some(0x0b)
                    && p.offset == OFF63
                    && window_blocks(f).is_some_and(|t| t >= 64 && p.bytes == (t - 64) * BLOCK as u64);
                if p.offset == OFF63 && (p.fs || !unfinished_shape) {
                    window(Layout::AppleFat, Some(p))
                } else if p.offset != OFF63 {
                    window(Layout::MisplacedFat, Some(p))
                } else {
                    window(Layout::Unfinished, Some(p))
                }
            } else {
                physical(f, &fats).unwrap_or_else(|| none(Layout::Other))
            }
        }
    }
}

/// The P view: a partition at OFF63 that isn't FAT (Apple's 0x3F), and one
/// FAT32 after it
fn physical(f: &Facts, fats: &[&Part]) -> Option<Classified> {
    let fw = f.parts.iter().find(|p| p.offset == OFF63 && !p.is_fat32())?;
    let after: Vec<&&Part> = fats.iter().filter(|p| p.offset > fw.offset).collect();
    if after.len() != 1 || fats.len() != 1 || f.parts.iter().any(|p| p.mbr_type == Some(0xee)) {
        return None;
    }
    let fat = *after[0];
    let b = BLOCK as u64;
    let window_offset = (fat.offset.is_multiple_of(b) && fat.offset / b >= 63).then(|| fat.offset / b - 63);
    let window_offset_check = fw.bytes.is_multiple_of(b).then(|| fw.bytes / b + 63);
    Some(Classified { view: View::Physical, layout: Layout::Physical, fat: Some(fat.clone()), window_offset, window_offset_check })
}

/// What the FAT32 holds, in C1's words
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Content {
    None,
    Rockwheel,
    Rockbox,
    OtherModel,
    NoVolume,
    /// A mounted volume this user can't read: macOS's Removable Volumes
    /// permission denied, a mount root made (Linux: 0700 under
    /// /run/media/root). Not a missing one.
    Unreadable,
}

impl Content {
    pub fn of(installed: Option<&Installed>) -> Content {
        match installed {
            None => Content::NoVolume,
            Some(Installed::Unreadable { .. }) => Content::Unreadable,
            Some(Installed::StockOnly) => Content::None,
            Some(Installed::RockWheel { .. }) => Content::Rockwheel,
            Some(Installed::Rockbox { .. }) => Content::Rockbox,
            Some(Installed::OtherModel { .. }) => Content::OtherModel,
            // our own mark: what it installs is RockWheel
            Some(Installed::Unfinished { .. }) => Content::Rockwheel,
        }
    }

    pub fn name(self) -> &'static str {
        match self {
            Content::None => "none",
            Content::Rockwheel => "rockwheel",
            Content::Rockbox => "rockbox",
            Content::OtherModel => "other_model",
            // C7's find has no other word for it; the scripts tell it apart by the mount
            Content::NoVolume | Content::Unreadable => "no_volume",
        }
    }
}

/// The bootloader in the NOR, as the firmware's report (C4) names it
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Boot {
    /// One in the app's table
    Known { name: String, role: KnownRole },
    /// A report that names none the app knows
    Unknown,
    /// No report on the volume (no RockWheel has started from it yet)
    None,
    /// A report the firmware couldn't fill (`CRC-32: unknown`), or that
    /// can't be read or parsed
    Unread,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum KnownRole {
    Writes,
    Kept,
    Replaced,
}

impl KnownRole {
    /// C7's `bootloader_role=`
    pub fn name(self) -> &'static str {
        match self {
            KnownRole::Writes => "writes",
            KnownRole::Kept => "kept",
            KnownRole::Replaced => "replaced",
        }
    }
}

impl From<Role> for KnownRole {
    fn from(r: Role) -> KnownRole {
        match r {
            Role::Writes => KnownRole::Writes,
            Role::Kept => KnownRole::Kept,
            Role::Replaced => KnownRole::Replaced,
        }
    }
}

impl Boot {
    /// C7's `bootloader=` value
    pub fn code(&self) -> String {
        match self {
            Boot::Known { name, .. } => format!("known:{name}"),
            Boot::Unknown => "unknown".into(),
            Boot::None => "none".into(),
            Boot::Unread => "unread".into(),
        }
    }

    /// RockWheel's own bootloader, the release's or an earlier build's
    pub fn is_ours(&self) -> bool {
        matches!(self, Boot::Known { role: KnownRole::Writes | KnownRole::Kept, .. })
    }
}

/// What a classic run does (§1.4)
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Action {
    /// W / mac: the conversion, then the first install
    ConvertAndInstall,
    /// W / apple_fat with nothing on it, or P with nothing: the files and DFU
    FirstInstall,
    /// RockWheel there: the files
    Update,
    /// Plain Rockbox: aside, the files, then DFU's replace
    OverRockbox,
    /// W / misplaced_fat or unfinished: Apple's place again, after ERASE
    Reformat,
    /// P view without a FAT32 volume to use: a format would be needed, which
    /// only Apple's disk mode allows
    NeedsDiskMode,
    /// Another player's firmware: its folder set aside, then a first install
    OtherModel,
    /// A mounted volume this user can't read: the run mounts it again as
    /// this user where it can (C7 amendments 15, 17), then decides
    Unreadable,
    /// Anything else: nothing is changed
    Refuse,
}

pub fn action(c: &Classified, content: Content) -> Action {
    match (c.layout, content) {
        (Layout::Mac, _) => Action::ConvertAndInstall,
        (Layout::MisplacedFat | Layout::Unfinished, _) => Action::Reformat,
        (Layout::Other, _) => Action::Refuse,
        (_, Content::OtherModel) => Action::OtherModel,
        (Layout::AppleFat | Layout::Physical, Content::None) => Action::FirstInstall,
        (Layout::AppleFat | Layout::Physical, Content::Rockwheel) => Action::Update,
        (Layout::AppleFat | Layout::Physical, Content::Rockbox) => Action::OverRockbox,
        (Layout::AppleFat | Layout::Physical, Content::Unreadable) => Action::Unreadable,
        (Layout::AppleFat, Content::NoVolume) => Action::Refuse,
        (Layout::Physical, Content::NoVolume) => Action::NeedsDiskMode,
    }
}

/// How a run's files are followed by the DFU install
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum DfuNeed {
    /// Part of the install: its unfinished mark stays until the DFU succeeds
    Required,
    /// Offered after the files, which are complete without it
    Offered,
}

/// SPEC §1.4, row by row (C7 amendments 8, 10, 11):
/// - W / mac, misplaced or unfinished: the conversion's first install;
/// - none, and another player's folder (other_model, whose files the
///   classic's replace): a first install, required in Apple's disk mode and
///   wherever C4 doesn't name ours;
/// - rockwheel: files only; offered where C4 doesn't name ours. In Apple's
///   disk mode a report naming ours may be stale (amendment 9), so the done
///   screen keeps "Reinstall Bootloader…" there whatever this says;
/// - rockbox: W offers the replace (the NOR can't be seen), P requires it;
/// - an unfinished install of ours (§4.3) requires it until C4 names ours.
///
/// Offered is the person's choice after the files, never started for them.
pub fn dfu_need(c: &Classified, content: Content, boot: &Boot, unfinished: bool) -> Option<DfuNeed> {
    let w = c.view == View::Window;
    let ours = boot.is_ours();
    match action(c, content) {
        Action::ConvertAndInstall | Action::Reformat => Some(DfuNeed::Required),
        Action::FirstInstall if w => Some(DfuNeed::Required),
        Action::FirstInstall | Action::OtherModel => (!ours).then_some(DfuNeed::Required),
        Action::Update if unfinished => (!ours).then_some(DfuNeed::Required),
        Action::Update => (!ours).then_some(DfuNeed::Offered),
        Action::OverRockbox if w => Some(DfuNeed::Offered),
        Action::OverRockbox => Some(DfuNeed::Required),
        Action::NeedsDiskMode | Action::Refuse | Action::Unreadable => None,
    }
}

/// Why the version gate stops a run or a DFU
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "code", rename_all = "snake_case")]
pub enum Gated {
    /// Apple's software is older than its generation's last
    OldFirmware { has: String, needs: String },
    /// Its version isn't known, and the person hasn't read `needs` on it
    VersionUnknown { needs: String },
}

/// G5 (§3.8): Apple's software is its generation's last, or the person
/// read it in Settings › About and said so (`confirmed` is what it says)
pub fn gate_passes(g: &describe::Gate, confirmed: Option<&str>) -> Result<(), Gated> {
    match g.ok {
        describe::Verdict::Yes => Ok(()),
        describe::Verdict::Old => Err(Gated::OldFirmware { has: g.version.clone().unwrap_or_default(), needs: g.latest.unwrap_or_default().to_string() }),
        describe::Verdict::Unknown if confirmed == Some(g.needs()) => Ok(()),
        describe::Verdict::Unknown => Err(Gated::VersionUnknown { needs: g.needs().to_string() }),
    }
}

/// C7 amendment 16: the gate before a DFU, by the view the classic was last
/// seen in and its description there (`gate(None)` when none was read).
/// RockWheel's bootloader goes in only past G5 unless the classic is in the
/// P view, which shows RockWheel's own description; the uninstaller always
/// may go.
pub fn dfu_gate(kind: dfu::Kind, view: View, g: &describe::Gate, confirmed: Option<&str>) -> Result<(), Gated> {
    match (kind, view) {
        (dfu::Kind::Uninstall, _) | (_, View::Physical) => Ok(()),
        _ => gate_passes(g, confirmed),
    }
}

/// Whether this user can write in `dir`, the FAT32's mount (C7 amendment
/// 15): udisks2 mounts for root, as rwclassic run with sudo, under
/// /run/media/root, 0700 and root's files. access() asks for the real user.
pub fn user_can_write(dir: &Path) -> bool {
    #[cfg(unix)]
    {
        use std::os::unix::ffi::OsStrExt;
        let Ok(c) = std::ffi::CString::new(dir.as_os_str().as_bytes()) else {
            return false;
        };
        // SAFETY: a NUL-terminated path that outlives the call
        unsafe { libc::access(c.as_ptr(), libc::W_OK | libc::X_OK) == 0 }
    }
    // a FAT32's drive letter carries no owner
    #[cfg(not(unix))]
    {
        let _ = dir;
        true
    }
}

/// Whether mounting the FAT32 again as this user can make its mount usable
/// (C7 amendment 15): this user can't write it, and not because the
/// system's policy forbids it. macOS's Removable Volumes permission denies
/// with EPERM, which no mount changes; a mount's owner and mode deny with
/// EACCES.
pub fn remount_helps(dir: &Path) -> bool {
    if user_can_write(dir) {
        return false;
    }
    #[cfg(unix)]
    {
        let policy = |e: &std::io::Error| e.raw_os_error() == Some(libc::EPERM);
        !std::fs::read_dir(dir).as_ref().err().is_some_and(policy)
    }
    #[cfg(not(unix))]
    false
}

/// The classic's disk now, for a DFU session: its view, its FAT32's mount
/// and its serial; an error when the disks couldn't be listed, which is no
/// answer
pub fn now() -> Result<Option<dfu::Disk>, String> {
    let disks = crate::discover::find_ipods()?;
    Ok(disks.into_iter().find_map(|d| d.classic).map(|f| {
        let c = classify(&f);
        dfu::Disk { view: c.view, mount: c.mount().cloned(), serial: f.serial.clone() }
    }))
}

/// The candidates among a list of disks: exactly one is needed
pub fn one<T>(mut v: Vec<T>) -> Result<T, usize> {
    if v.len() == 1 {
        Ok(v.remove(0))
    } else {
        Err(v.len())
    }
}

#[cfg(test)]
pub(crate) mod tests;
