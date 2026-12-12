//! The privileged helper's contract: the arguments it takes and the report it
//! writes. Shared by rw-helper (which runs with administrator rights) and the
//! app (which launches it and reads the report).
//!
//! The helper takes an action and a disk number, nothing else: no paths, no
//! options. It writes [`RESULT_FILE`] into its working directory, which the
//! app creates for each launch and names `rw-run-<16 hex digits>`. For
//! add-bootloader that folder may hold [`PENDING_DIR`]: a backup of the
//! app's whose write didn't finish, settled first.

use crate::fwpart::{Gap, Layout};
use crate::patcher::PatcherList;
use serde::{Deserialize, Serialize};
use std::fmt;

pub const RESULT_FILE: &str = "result.json";
/// The app's pending backup in add-bootloader's launch folder: the files
/// rw_core::bootwrite::keep writes, and nothing else
pub const PENDING_DIR: &str = "pending";
pub const PENDING_FILES: [&str; 4] = ["backup.json", "backup.json.sha256", "status", crate::bootwrite::MOVED_FILE];
pub const RUN_DIR_PREFIX: &str = "rw-run-";

/// What the helper can do
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum Action {
    /// `ipodpatcher --list`, and the partition table and image directory
    /// read directly: a few sectors, read-only
    Inspect,
    /// A first install's bootloader (Windows, and a Mac where authopen can't
    /// write), with rw_core::bootwrite on the helper's own descriptor: the
    /// bootloader built into the helper for the disk's model, only on an
    /// iPod Video or photo without one (or with one the table replaces),
    /// only on the music volume with this serial number (the one the app
    /// checked). A pending backup the app put in the launch folder is
    /// settled first. The new backup is kept in the launch folder (files
    /// created new, never through a link) and returned in the report.
    AddBootloader { serial: u32 },
    /// A Mac-formatted iPod converted to FAT32 (a Mac where authopen can't
    /// write), with rw_core::convert on the helper's own descriptor: only a
    /// disk whose conversion plan has this identity (the SHA-256 the app
    /// computed from what it read and showed: the map's sectors and the
    /// HFS+ volume's head), so that a disk swapped or changed since is left
    /// alone. Mac only; the app asks for it only after the person typed ERASE.
    Convert { identity: [u8; 32] },
    /// The iPod classic's conversion to Apple's layout by rwclassic's
    /// convert: only the one classic candidate, only with this plan
    /// identity, after the person typed ERASE. Windows, and a Mac where
    /// authopen can't write.
    ClassicConvert { identity: [u8; 32] },
    /// The iPod classic's description through SCSI pass-through, by
    /// rwclassic's describe, into `describe.xml` in the launch folder, then
    /// its conversion plan, whose identity classic-convert takes (Windows,
    /// where only an administrator reads either)
    ClassicDescribe,
    /// A Video's or a photo's bootloader taken out, as ipodpatcher's
    /// `--delete-bootloader` (Windows, and a Mac where authopen can't write)
    RemoveBootloader,
}

impl Action {
    pub fn name(self) -> &'static str {
        match self {
            Action::Inspect => "inspect",
            Action::AddBootloader { .. } => "add-bootloader",
            Action::Convert { .. } => "convert",
            Action::ClassicConvert { .. } => "classic-convert",
            Action::ClassicDescribe => "classic-describe",
            Action::RemoveBootloader => "remove-bootloader",
        }
    }
}

/// The classic's description, as classic-describe leaves it in the launch folder
pub const DESCRIBE_FILE: &str = "describe.xml";

/// What one rwclassic command printed in the helper, and its exit code
#[derive(Debug, Clone, Default, Serialize, Deserialize, PartialEq, Eq)]
pub struct ClassicRun {
    pub command: String,
    pub code: u8,
    pub lines: Vec<String>,
}

impl ClassicRun {
    pub fn value(&self, key: &str) -> Option<&str> {
        self.lines.iter().find_map(|l| l.strip_prefix(key)?.strip_prefix('='))
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Platform {
    Mac,
    Windows,
}

impl Platform {
    pub fn current() -> Platform {
        if cfg!(windows) {
            Platform::Windows
        } else {
            Platform::Mac
        }
    }
}

/// A whole disk, by number only
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Disk {
    pub number: u32,
    pub platform: Platform,
}

impl Disk {
    /// The name the helper and discovery use: `disk4`, `PhysicalDrive2`
    pub fn name(&self) -> String {
        match self.platform {
            Platform::Mac => format!("disk{}", self.number),
            Platform::Windows => format!("PhysicalDrive{}", self.number),
        }
    }

    /// The device to open: `/dev/disk4`, `\\.\PhysicalDrive2`
    pub fn device_path(&self) -> String {
        match self.platform {
            Platform::Mac => format!("/dev/disk{}", self.number),
            Platform::Windows => format!(r"\\.\PhysicalDrive{}", self.number),
        }
    }

    /// The device without the system's cache: `/dev/rdisk4`; Windows' is
    /// uncached already
    pub fn raw_device_path(&self) -> String {
        match self.platform {
            Platform::Mac => format!("/dev/rdisk{}", self.number),
            Platform::Windows => self.device_path(),
        }
    }

    /// What ipodpatcher takes for it: the device on a Mac, the number on Windows
    pub fn patcher_arg(&self) -> String {
        match self.platform {
            Platform::Mac => self.device_path(),
            Platform::Windows => self.number.to_string(),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ArgError {
    Usage,
    UnknownAction(String),
    BadDisk(String),
    BadSerial(String),
    BadIdentity(String),
    TooMany,
}

impl fmt::Display for ArgError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ArgError::Usage => f.write_str(
                "usage: rw-helper inspect <disk> | add-bootloader <disk> <volume serial, 8 hex digits> | convert <disk> <identity, 64 hex digits>",
            ),
            ArgError::UnknownAction(a) => write!(f, "unknown action {a:?}"),
            ArgError::BadDisk(d) => write!(f, "not a disk number: {d:?}"),
            ArgError::BadSerial(d) => write!(f, "not a volume serial: {d:?}"),
            ArgError::BadIdentity(d) => write!(f, "not a conversion's identity: {d:?}"),
            ArgError::TooMany => f.write_str("too many arguments"),
        }
    }
}

/// Digits only, 1 to 3 of them, no leading zero (but `0` itself)
fn small_number(text: &str) -> Option<u32> {
    let ok = !text.is_empty()
        && text.len() <= 3
        && text.bytes().all(|b| b.is_ascii_digit())
        && !(text.len() > 1 && text.starts_with('0'));
    if ok {
        text.parse().ok()
    } else {
        None
    }
}

/// A disk as the helper takes it: `disk4` on a Mac; `PhysicalDrive2` or `2`
/// on Windows. Paths, partitions (`disk4s2`), raw devices and anything else
/// are refused.
pub fn parse_disk(text: &str, platform: Platform) -> Result<Disk, ArgError> {
    let number = match platform {
        Platform::Mac => text.strip_prefix("disk").and_then(small_number),
        Platform::Windows => small_number(text)
            .or_else(|| text.strip_prefix("PhysicalDrive").and_then(small_number)),
    };
    number
        .map(|number| Disk { number, platform })
        .ok_or_else(|| ArgError::BadDisk(text.to_string()))
}

/// A FAT volume serial as the helper takes it: 8 lowercase hex digits
pub fn parse_serial(text: &str) -> Result<u32, ArgError> {
    let ok = text.len() == 8 && text.bytes().all(|b| matches!(b, b'0'..=b'9' | b'a'..=b'f'));
    ok.then(|| u32::from_str_radix(text, 16).ok())
        .flatten()
        .ok_or_else(|| ArgError::BadSerial(text.to_string()))
}

/// A conversion's identity as the helper takes it: 64 lowercase hex digits
pub fn parse_identity(text: &str) -> Result<[u8; 32], ArgError> {
    let bad = || ArgError::BadIdentity(text.to_string());
    if text.len() != 64 || !text.bytes().all(|b| matches!(b, b'0'..=b'9' | b'a'..=b'f')) {
        return Err(bad());
    }
    let mut out = [0u8; 32];
    for (i, o) in out.iter_mut().enumerate() {
        *o = u8::from_str_radix(&text[2 * i..2 * i + 2], 16).map_err(|_| bad())?;
    }
    Ok(out)
}

/// The helper's command line without the program name:
/// `inspect <disk>`, `add-bootloader <disk> <serial>`, (Mac) `convert
/// <disk> <identity>`, `classic-convert <disk> <identity>`, (Windows)
/// `classic-describe <disk>`, or `remove-bootloader <disk>`
pub fn parse_args(args: &[String], platform: Platform) -> Result<(Action, Disk), ArgError> {
    let classic = |a: &str| (a == "classic-convert" || a == "remove-bootloader") || (a == "classic-describe" && platform == Platform::Windows);
    let known = |a: &str| a == "inspect" || a == "add-bootloader" || (a == "convert" && platform == Platform::Mac) || classic(a);
    match args {
        [] | [_] => Err(ArgError::Usage),
        [action, ..] if !known(action) => Err(ArgError::UnknownAction(action.to_string())),
        [action, disk] if action == "inspect" => Ok((Action::Inspect, parse_disk(disk, platform)?)),
        [action, _] if action == "add-bootloader" => Err(ArgError::Usage),
        [action, disk, serial] if action == "add-bootloader" => {
            let disk = parse_disk(disk, platform)?;
            Ok((Action::AddBootloader { serial: parse_serial(serial)? }, disk))
        }
        [action, disk] if action == "classic-describe" => Ok((Action::ClassicDescribe, parse_disk(disk, platform)?)),
        [action, disk] if action == "remove-bootloader" => Ok((Action::RemoveBootloader, parse_disk(disk, platform)?)),
        [action, _] if action == "classic-convert" => Err(ArgError::Usage),
        [action, disk, id] if action == "classic-convert" => {
            let disk = parse_disk(disk, platform)?;
            Ok((Action::ClassicConvert { identity: parse_identity(id)? }, disk))
        }
        [action, _] if action == "convert" => Err(ArgError::Usage),
        [action, disk, id] if action == "convert" => {
            let disk = parse_disk(disk, platform)?;
            Ok((Action::Convert { identity: parse_identity(id)? }, disk))
        }
        _ => Err(ArgError::TooMany),
    }
}

/// `rw-run-` and 16 lowercase hex digits
pub fn is_run_dir_name(name: &str) -> bool {
    name.strip_prefix(RUN_DIR_PREFIX)
        .is_some_and(|h| h.len() == 16 && h.bytes().all(|b| matches!(b, b'0'..=b'9' | b'a'..=b'f')))
}

/// What ipodpatcher printed and what was made of it
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct PatcherRun {
    pub ran: bool,
    pub exit_code: Option<i32>,
    pub timed_out: bool,
    pub stdout: String,
    pub stderr: String,
    /// The parse of stdout and stderr together, as the scripts read `2>&1`
    #[serde(skip_deserializing)]
    pub list: Option<PatcherList>,
    pub error: Option<String>,
}

/// The directory read directly
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct DirectRead {
    pub sector_size: Option<u32>,
    #[serde(skip_deserializing)]
    pub layout: Option<Layout>,
    #[serde(skip_deserializing)]
    pub gap: Option<Gap>,
    /// The bootloader in OSOS, named by its hash
    #[serde(skip_deserializing)]
    pub bootloader: Option<crate::diskinfo::Bootloader>,
    /// OSOS's checksum against its bytes
    #[serde(skip_deserializing)]
    pub osos_checksum: Option<crate::diskinfo::OsosChecksum>,
    pub error: Option<String>,
    /// The error is that the disk isn't laid out as an iPod Video's or
    /// photo's (fwpart::LayoutError::not_an_ipods), with sector 0's table
    #[serde(default)]
    pub not_an_ipods: bool,
    #[serde(default)]
    pub table: Option<String>,
}

/// The helper's report, written as [`RESULT_FILE`]
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct Report {
    pub helper_version: String,
    pub action: String,
    pub disk: String,
    /// The disk was checked to be an external iPod before anything was read
    pub disk_checked: Option<String>,
    pub patcher: PatcherRun,
    pub direct: DirectRead,
    /// A refusal before anything ran
    pub refused: Option<String>,
    /// add-bootloader: what happened to the disk, with the plan (the backup)
    pub write: Option<crate::bootwrite::HelperOutcome>,
    /// add-bootloader: what happened to the app's pending backup, first
    #[serde(default)]
    pub settled: Option<crate::bootwrite::Settled>,
    /// convert: what happened to the disk
    #[serde(default)]
    pub convert: Option<ConvertOutcome>,
    /// classic-convert and classic-describe: each rwclassic command run
    #[serde(default)]
    pub classic: Vec<ClassicRun>,
    /// remove-bootloader: what happened to the disk
    #[serde(default)]
    pub removed: Option<ConvertOutcome>,
}

/// The helper's conversion: "converted"; nothing written: "busy" and
/// "not_opened" (the disk couldn't be opened for writing), "refused_layout"
/// (not a disk to convert), "refused_bootloader" (the bootloader couldn't
/// follow), "not_the_same_disk"; "table_restored" (the old map back,
/// nothing erased); "table_half" and "format_failed" (erased). A disk
/// discovery doesn't call an iPod is the report's `refused`.
#[derive(Debug, Clone, Default, Serialize, Deserialize, PartialEq, Eq)]
pub struct ConvertOutcome {
    pub outcome: String,
    pub detail: Option<String>,
}

/// The summary the window shows, read back from a report's JSON
#[derive(Debug, Clone, Default, Serialize, Deserialize, PartialEq, Eq)]
pub struct Summary {
    pub disk: String,
    pub refused: Option<String>,
    pub patcher_error: Option<String>,
    pub direct_error: Option<String>,
    pub model: Option<String>,
    /// winpod or macpod
    pub format: Option<String>,
    /// An iPod RockWheel runs on (a Video or a photo); None when unknown
    pub supported: Option<bool>,
    pub has_bootloader: Option<bool>,
    pub bootloader_bytes: Option<u64>,
    pub sector_size: Option<u32>,
    pub fw_partition_bytes: Option<u64>,
    pub osos_dev_offset: Option<u64>,
    pub osos_len: Option<u64>,
    pub osos_entry_offset: Option<u64>,
    pub next_dev_offset: Option<u64>,
    pub gap_after_osos: Option<i64>,
    pub max_bootloader_without_move: Option<i64>,
    pub model_number: Option<u64>,
    /// OSOS's `vers`, and Apple's firmware version it means
    pub osos_vers: Option<u64>,
    pub apple_software: Option<String>,
    /// OSOS's stored checksum is the sum of its bytes
    pub osos_checksum_matches: Option<bool>,
    /// The installed bootloader's name, when its hash is in the app's table
    pub bootloader_known: Option<String>,
    pub bootloader_sha256: Option<String>,
    /// How the disk was read: "authopen", "direct", "helper"
    pub method: Option<String>,
    /// The disk was read and isn't laid out as an iPod Video's or photo's
    #[serde(default)]
    pub not_an_ipods: bool,
    /// The firmware images (fwpart::images_text) and, when the layout isn't
    /// an iPod's, sector 0's table: for the report
    #[serde(default)]
    pub images: Option<String>,
    #[serde(default)]
    pub table: Option<String>,
}

impl Summary {
    /// What an install may do, when the check found out; None when it
    /// couldn't tell (a refused read is never taken for "no bootloader")
    pub fn readiness(&self) -> Option<crate::diskinfo::Readiness> {
        use crate::diskinfo::{is_replaced, Readiness};
        let model = self.model_number.and_then(|n| crate::model::PatcherModel::from_fw_model(n as u32));
        // a bootloader the table replaces (the photo's v4.0) is as none
        let replaced = match (model, &self.bootloader_sha256) {
            (Some(m), Some(sha)) => is_replaced(m, sha),
            _ => false,
        };
        match (self.supported, self.format.as_deref(), self.has_bootloader) {
            (Some(false), _, _) => Some(Readiness::NotSupported),
            (Some(true), Some("macpod"), _) => Some(Readiness::MacFormatted),
            (Some(true), Some("winpod"), Some(true)) if !replaced => Some(Readiness::Ready),
            // a bootloader to write: Apple's last firmware, OSOS's checksum
            (Some(true), Some("winpod"), Some(_)) => match (model, self.osos_vers) {
                (Some(m), Some(v)) => Some(crate::diskinfo::to_write(m, v as u32, self.osos_checksum_matches)),
                _ => None,
            },
            _ => None,
        }
    }

    /// The same summary from a read in the app's own process (authopen)
    pub fn from_disk_info(disk: &str, i: &crate::diskinfo::DiskInfo, method: &str) -> Summary {
        use crate::diskinfo::Bootloader;
        let (has, bytes, known, sha) = match &i.bootloader {
            Bootloader::None => (false, None, None, None),
            Bootloader::Installed { bytes, sha256, known } => (true, Some(*bytes as u64), known.clone(), Some(sha256.clone())),
        };
        Summary {
            disk: disk.to_string(),
            model: Some(match i.model {
                Some(m) => m.patcher_name().to_string(),
                None => format!("another iPod (model {:#x})", i.model_number),
            }),
            format: Some(i.kind().to_string()),
            supported: Some(i.model.is_some()),
            has_bootloader: Some(has),
            bootloader_bytes: bytes,
            sector_size: Some(i.sector_size),
            fw_partition_bytes: Some(i.fw_partition_bytes),
            osos_dev_offset: Some(i.gap.osos_dev_offset as u64),
            osos_len: Some(i.gap.osos_len as u64),
            osos_entry_offset: Some(i.gap.osos_entry_offset as u64),
            next_dev_offset: i.gap.next_dev_offset.map(u64::from),
            gap_after_osos: i.gap.gap_after_osos,
            max_bootloader_without_move: i.gap.max_bootloader_without_move,
            model_number: Some(i.model_number as u64),
            osos_vers: Some(i.osos_vers as u64),
            apple_software: i.apple_software.clone(),
            osos_checksum_matches: i.osos_checksum.map(|c| c.matches),
            bootloader_known: known,
            bootloader_sha256: sha,
            method: Some(method.to_string()),
            images: Some(crate::fwpart::images_text(&i.images)),
            ..Default::default()
        }
    }
}

/// Whether a bootloader is installed, as far as the report knows: what
/// ipodpatcher said when it recognised the disk, otherwise what the direct
/// read of the directory said (OSOS's entryOffset). When the two disagree, or
/// neither read worked, it is unknown: never "not installed" by default.
fn bootloader_state(v: &serde_json::Value) -> Option<bool> {
    // only when ipodpatcher recognised the disk (stage 0's helper wrote
    // `false` for a disk it couldn't read)
    let patcher = v
        .pointer("/patcher/list/has_bootloader")
        .and_then(|x| x.as_bool())
        .filter(|_| v.pointer("/patcher/list/kind").is_some_and(|k| k.is_string()));
    let direct = v
        .pointer("/direct/gap/osos_entry_offset")
        .and_then(|x| x.as_u64())
        .map(|entry| entry > 0)
        .filter(|_| v.pointer("/direct/error").is_none_or(|e| e.is_null()));
    match (patcher, direct) {
        (Some(p), Some(d)) if p != d => None,
        (Some(p), _) => Some(p),
        (None, d) => d,
    }
}

/// The report's JSON, read loosely: the window shows what is there
pub fn summarize(json: &str) -> Result<Summary, String> {
    let v: serde_json::Value = serde_json::from_str(json).map_err(|e| format!("report: {e}"))?;
    let s = |p: &str| v.pointer(p).and_then(|x| x.as_str()).map(str::to_string);
    let u = |p: &str| v.pointer(p).and_then(|x| x.as_u64());
    let i = |p: &str| v.pointer(p).and_then(|x| x.as_i64());
    Ok(Summary {
        disk: s("/disk").unwrap_or_default(),
        refused: s("/refused"),
        patcher_error: s("/patcher/error"),
        direct_error: s("/direct/error"),
        model: s("/patcher/list/model"),
        format: s("/patcher/list/kind"),
        // "not supported" only when ipodpatcher recognised the disk: its
        // model line names a Video or a photo, or another iPod
        supported: v
            .pointer("/patcher/list/kind")
            .filter(|k| k.is_string())
            .map(|_| v.pointer("/patcher/list/ipod").is_some_and(|m| m.is_string())),
        has_bootloader: bootloader_state(&v),
        bootloader_bytes: u("/patcher/list/bootloader_bytes"),
        sector_size: u("/direct/sector_size").map(|n| n as u32),
        fw_partition_bytes: u("/direct/layout/fw_size"),
        osos_dev_offset: u("/direct/gap/osos_dev_offset"),
        osos_len: u("/direct/gap/osos_len"),
        osos_entry_offset: u("/direct/gap/osos_entry_offset"),
        next_dev_offset: u("/direct/gap/next_dev_offset"),
        gap_after_osos: i("/direct/gap/gap_after_osos"),
        max_bootloader_without_move: i("/direct/gap/max_bootloader_without_move"),
        model_number: u("/direct/gap/model_number"),
        osos_vers: u("/direct/gap/osos_vers"),
        apple_software: u("/direct/gap/model_number")
            .zip(u("/direct/gap/osos_vers"))
            .and_then(|(n, v)| crate::model::PatcherModel::from_fw_model(n as u32)?.apple_version(v as u32))
            .map(str::to_string),
        osos_checksum_matches: v.pointer("/direct/osos_checksum/matches").and_then(|x| x.as_bool()),
        bootloader_known: s("/direct/bootloader/known"),
        bootloader_sha256: s("/direct/bootloader/sha256"),
        method: Some("helper".into()),
        not_an_ipods: v.pointer("/direct/not_an_ipods").and_then(|x| x.as_bool()).unwrap_or(false),
        images: v.pointer("/direct/layout/images").and_then(|x| x.as_array()).map(|a| {
            a.iter()
                .map(|i| {
                    let kind = i.get("kind").and_then(|k| k.as_str()).unwrap_or("?");
                    let at = i.get("dev_offset").and_then(|k| k.as_u64()).unwrap_or(0);
                    let len = i.get("len").and_then(|k| k.as_u64()).unwrap_or(0);
                    format!("{kind} {at:#x}+{len}")
                })
                .collect::<Vec<_>>()
                .join(", ")
        }),
        table: s("/direct/table"),
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn args(list: &[&str]) -> Vec<String> {
        list.iter().map(|s| s.to_string()).collect()
    }

    #[test]
    fn takes_an_action_and_a_disk_number() {
        let (a, d) = parse_args(&args(&["inspect", "disk4"]), Platform::Mac).unwrap();
        assert_eq!(a, Action::Inspect);
        assert_eq!(d.device_path(), "/dev/disk4");
        assert_eq!(d.patcher_arg(), "/dev/disk4");
        let (_, d) = parse_args(&args(&["inspect", "PhysicalDrive2"]), Platform::Windows).unwrap();
        assert_eq!(d.device_path(), r"\\.\PhysicalDrive2");
        assert_eq!(d.patcher_arg(), "2");
        assert_eq!(d.name(), "PhysicalDrive2");
        let (_, d) = parse_args(&args(&["inspect", "0"]), Platform::Windows).unwrap();
        assert_eq!(d.number, 0);
    }

    #[test]
    fn refuses_paths_and_everything_else() {
        let mac_bad = [
            "/dev/disk4",
            "/dev/rdisk4",
            "rdisk4",
            "disk4s2",
            "disk",
            "disk04",
            "disk1000",
            "disk-1",
            "disk4 ",
            " disk4",
            "disk4\n",
            "disk４",
            "../disk4",
            "disk4/..",
            "PhysicalDrive2",
            "2",
            "",
        ];
        for d in mac_bad {
            assert_eq!(
                parse_args(&args(&["inspect", d]), Platform::Mac),
                Err(ArgError::BadDisk(d.to_string())),
                "{d:?}"
            );
        }
        let win_bad = [
            r"\\.\PhysicalDrive2",
            "physicaldrive2",
            "PhysicalDrive",
            "PhysicalDrive02",
            "E:",
            r"E:\",
            "disk4",
            "-1",
            "2.0",
            "0x2",
        ];
        for d in win_bad {
            assert_eq!(
                parse_args(&args(&["inspect", d]), Platform::Windows),
                Err(ArgError::BadDisk(d.to_string())),
                "{d:?}"
            );
        }
    }

    #[test]
    fn refuses_other_actions_and_shapes() {
        assert_eq!(parse_args(&args(&[]), Platform::Mac), Err(ArgError::Usage));
        assert_eq!(parse_args(&args(&["inspect"]), Platform::Mac), Err(ArgError::Usage));
        let (a, _) = parse_args(&args(&["add-bootloader", "disk4", "0a1b2c3d"]), Platform::Mac).unwrap();
        assert_eq!(a, Action::AddBootloader { serial: 0x0a1b_2c3d });
        assert_eq!(parse_args(&args(&["add-bootloader", "disk4"]), Platform::Mac), Err(ArgError::Usage));
        for bad in ["0A1B2C3D", "a1b2c3d", "0a1b2c3d0", "0x1b2c3d", "-1b2c3d4", "", "0a1b 2c3"] {
            assert_eq!(
                parse_args(&args(&["add-bootloader", "disk4", bad]), Platform::Mac),
                Err(ArgError::BadSerial(bad.to_string())),
                "{bad}"
            );
        }
        assert_eq!(
            parse_args(&args(&["add-bootloader", "/dev/disk4", "0a1b2c3d"]), Platform::Mac),
            Err(ArgError::BadDisk("/dev/disk4".into()))
        );
        assert_eq!(
            parse_args(&args(&["add-bootloader", "disk4", "0a1b2c3d", "x"]), Platform::Mac),
            Err(ArgError::TooMany)
        );
        for a in ["add-bootloader ", "--add-bootloader", "--list", "Inspect", "inspect ", "backup", "write", "delete-bootloader"] {
            assert_eq!(
                parse_args(&args(&[a, "disk4"]), Platform::Mac),
                Err(ArgError::UnknownAction(a.to_string()))
            );
        }
        // convert: a Mac's, with a 64-digit identity
        let id = "0123456789abcdef".repeat(4);
        let (a, d) = parse_args(&args(&["convert", "disk4", &id]), Platform::Mac).unwrap();
        assert_eq!(a.name(), "convert");
        assert_eq!(d.name(), "disk4");
        assert!(matches!(a, Action::Convert { identity } if identity[0] == 0x01 && identity[31] == 0xef));
        for bad in [&id[..63], &id.to_uppercase(), &format!("{}g", &id[..63]), ""] {
            assert_eq!(parse_args(&args(&["convert", "disk4", bad]), Platform::Mac), Err(ArgError::BadIdentity(bad.to_string())));
        }
        assert_eq!(parse_args(&args(&["convert", "disk4"]), Platform::Mac), Err(ArgError::Usage));
        assert_eq!(parse_args(&args(&["convert", "2", &id]), Platform::Windows), Err(ArgError::UnknownAction("convert".into())));
        // the classic's and the removal
        let (a, d) = parse_args(&args(&["classic-convert", "PhysicalDrive2", &id]), Platform::Windows).unwrap();
        assert!(matches!(a, Action::ClassicConvert { identity } if identity[0] == 0x01) && d.name() == "PhysicalDrive2");
        assert!(parse_args(&args(&["classic-convert", "disk4", &id]), Platform::Mac).is_ok());
        assert_eq!(parse_args(&args(&["classic-convert", "disk4"]), Platform::Mac), Err(ArgError::Usage));
        assert_eq!(parse_args(&args(&["classic-describe", "2"]), Platform::Windows).unwrap().0, Action::ClassicDescribe);
        assert_eq!(parse_args(&args(&["classic-describe", "disk4"]), Platform::Mac), Err(ArgError::UnknownAction("classic-describe".into())));
        assert_eq!(parse_args(&args(&["remove-bootloader", "disk4"]), Platform::Mac).unwrap().0, Action::RemoveBootloader);
        assert_eq!(parse_args(&args(&["remove-bootloader", "disk4", "x"]), Platform::Mac), Err(ArgError::TooMany));
        assert_eq!(
            parse_args(&args(&["inspect", "disk4", "/tmp/out"]), Platform::Mac),
            Err(ArgError::TooMany)
        );
        assert_eq!(
            parse_args(&args(&["inspect", "disk4", "--verbose"]), Platform::Mac),
            Err(ArgError::TooMany)
        );
    }

    #[test]
    fn run_dir_names() {
        assert!(is_run_dir_name("rw-run-0123456789abcdef"));
        for bad in ["rw-run-0123456789ABCDEF", "rw-run-0123", "rw-run-0123456789abcdef0", "tmp", "rw-run-../../x"] {
            assert!(!is_run_dir_name(bad), "{bad}");
        }
    }

    #[test]
    fn a_refused_read_leaves_the_bootloader_unknown() {
        // the owner's stage-0 report without Full Disk Access, as saved
        let refused = r#"{"helper_version":"0.1.0","action":"inspect","disk":"disk4",
            "disk_checked":"disk4 is an external iPod disk",
            "patcher":{"ran":true,"exit_code":10,"timed_out":false,"stdout":"",
              "stderr":"/dev/disk4: Operation not permitted\n",
              "list":{"model":null,"kind":null,"is_video":false,"ram_mb":null,"has_bootloader":false,
                "bootloader_bytes":null,"main_firmware_bytes":null,"sector_size":null,
                "partitions":[],"images":[],"errors":[]},
              "error":"ipodpatcher didn't recognise the disk as an iPod"},
            "direct":{"sector_size":null,"layout":null,"gap":null,
              "error":"couldn't open /dev/disk4: Operation not permitted (os error 1)"},
            "refused":null}"#;
        // stage 0's helper wrote `false` for an unrecognised disk; it doesn't count
        assert_eq!(summarize(refused).unwrap().has_bootloader, None);
        let fixed = refused.replace(r#""has_bootloader":false"#, r#""has_bootloader":null"#);
        assert_eq!(summarize(&fixed).unwrap().has_bootloader, None);
        assert_eq!(summarize(refused).unwrap().supported, None);
        assert_eq!(summarize(refused).unwrap().readiness(), None);
        // the direct read alone decides when ipodpatcher failed
        let direct = fixed.replace(
            r#""gap":null,
              "error":"couldn't open /dev/disk4: Operation not permitted (os error 1)""#,
            r#""gap":{"osos_entry_offset":7561216},"error":null"#,
        );
        assert_eq!(summarize(&direct).unwrap().has_bootloader, Some(true));
    }

    #[test]
    fn summary_of_a_report() {
        use crate::fwpart::{read_layout, synth};
        use crate::patcher::{fixtures, parse_list};
        let img = synth::winpod(512, 63, 160587, &synth::video_entries(0x61c000, 51988));
        let mut r: &[u8] = &img.data;
        let layout = read_layout(&mut r, 512).unwrap();
        let report = Report {
            helper_version: "0.1.0".into(),
            action: "inspect".into(),
            disk: "disk4".into(),
            disk_checked: Some("Apple iPod Media".into()),
            patcher: PatcherRun {
                ran: true,
                exit_code: Some(0),
                list: Some(parse_list(&fixtures::winpod_with_bootloader())),
                ..Default::default()
            },
            direct: DirectRead {
                sector_size: Some(512),
                gap: Some(layout.gap()),
                layout: Some(layout),
                bootloader: None,
                osos_checksum: None,
                error: None,
                ..Default::default()
            },
            refused: None,
            write: None,
            settled: None,
            convert: None,
            classic: Vec::new(),
            removed: None,
        };
        let json = serde_json::to_string(&report).unwrap();
        let s = summarize(&json).unwrap();
        assert_eq!(s.format.as_deref(), Some("winpod"));
        assert_eq!(s.supported, Some(true));
        assert_eq!(s.has_bootloader, Some(true));
        assert_eq!(s.bootloader_bytes, Some(51988));
        assert_eq!(s.fw_partition_bytes, Some(160587 * 512));
        assert_eq!(s.osos_entry_offset, Some(0x61c000));
        assert_eq!(s.next_dev_offset, Some(0x640000));
        assert_eq!(s.model_number, Some(0xb0));
        assert!(s.gap_after_osos.unwrap() > 0);
    }

    /// The photo through the helper (Windows): ipodpatcher's model line and
    /// the bootloader's hash from the direct read decide; its v4.0 is
    /// replaced, as none would be
    #[test]
    fn summary_of_a_photo_report() {
        use crate::bootwrite::testimg::{bootloader, build, Layout as Img};
        use crate::patcher::parse_list;
        let list = "[INFO] Sector size is 512 bytes\n[INFO] iPod model: Photo/Color (\"winpod\")\n\
                    Image 1:\n    Main firmware - 5387776 bytes\n    Third-party bootloader - 49988 bytes\n";
        let report = |boot: (usize, u64)| {
            let l = Img::photo(0x523600 + boot.0 as u32, 0x523600, 0x534000);
            let mut d = crate::bootwrite::MemDisk(build(&l, Some(&bootloader(boot.0, boot.1)), 3));
            let layout = crate::fwpart::read_layout(&mut d, 512).unwrap();
            let b = crate::diskinfo::bootloader_of(&mut d, &layout).unwrap();
            let r = Report {
                patcher: PatcherRun { ran: true, exit_code: Some(0), list: Some(parse_list(list)), ..Default::default() },
                direct: DirectRead { sector_size: Some(512), gap: Some(layout.gap()), layout: Some(layout), bootloader: Some(b), osos_checksum: None, error: None, ..Default::default() },
                ..Default::default()
            };
            summarize(&serde_json::to_string(&r).unwrap()).unwrap()
        };
        let s = report((49_988, 400));
        assert_eq!(s.supported, Some(true));
        assert_eq!(s.model_number, Some(0x60));
        assert_eq!(s.bootloader_known.as_deref(), Some("test: replaced"));
        assert_eq!(s.readiness(), Some(crate::diskinfo::Readiness::NeedsBootloader));
        assert_eq!(report((56_232, 401)).readiness(), Some(crate::diskinfo::Readiness::Ready));
        // a Nano: recognised, not supported
        let nano = Report {
            patcher: PatcherRun { list: Some(parse_list(&crate::patcher::fixtures::nano())), ..Default::default() },
            ..Default::default()
        };
        let s = summarize(&serde_json::to_string(&nano).unwrap()).unwrap();
        assert_eq!(s.supported, Some(false));
        assert_eq!(s.readiness(), Some(crate::diskinfo::Readiness::NotSupported));
    }
}
