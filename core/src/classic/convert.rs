//! The classic's conversion (SPEC C2 §2.4–2.7): Apple's layout written over
//! a Mac-formatted window, a FAT32 elsewhere in it, or a conversion cut short,
//! in Apple's disk mode only, through one whole-disk descriptor.
//!
//! 1. Window blocks 0–1023 are read and kept (the plan holds them; the app
//!    keeps a copy in its cache folder too).
//! 2. Block 0 (the window MBR) and blocks 1–62 (zeros) are written and read
//!    back; on a mismatch the 4 MiB go back, and nothing was changed.
//! 3. The FAT32 at block 63, exactly newfs_msdos's write set, the boot
//!    sector last, all read back ([`crate::convert::format`], the Video's
//!    format at 4096-byte sectors).
//! 4. The flush. The system's rescan and the wait for the volume are the
//!    caller's.
//!
//! The gates G1–G4 and the identity G7 are checked here when the plan is
//! made; G7 again right before the first write. G5 (Apple's version), G6
//! (ERASE) and G8 (every volume unmounted) are the caller's, before
//! [`write`]. Once step 3 has begun the iPod counts as erased.

use super::layout::{self, LayoutError};
use super::{is_guid, Classified, Facts, Layout, View, BLOCK, CLASSIC_PID, OFF63};
use crate::archive::sha256_bytes;
use crate::bootwrite::SectorWrite;
use crate::convert::{self as video, write_all_at, Clock, FatParams};
use crate::fwpart::SectorRead;
use crate::model::APPLE_USB_VENDOR;
use serde::Serialize;
use std::fmt;
use std::io;

/// Window blocks 0–1023: what is read and kept before the first write
pub const KEPT: usize = 1024 * BLOCK as usize;
/// Window blocks 0–63: what the identity covers
const IDENTITY_BLOCKS: usize = 64;
/// Window blocks 0–62: what step 2 writes
const HEAD_BLOCKS: usize = 63;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum PlanError {
    /// G1: not the W view, or a layout the conversion doesn't take
    NotWindow(Layout),
    /// G2: not exactly one classic by Apple's IDs with a GUID serial
    Candidate(String),
    /// G3
    Layout(LayoutError),
    /// G4: the disk's first blocks aren't what the layout says
    Raw(String),
    Read(String),
}

impl fmt::Display for PlanError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            PlanError::NotWindow(l) => write!(f, "not Apple's disk mode with a layout to convert ({})", l.name()),
            PlanError::Candidate(e) => write!(f, "not one iPod classic: {e}"),
            PlanError::Layout(e) => write!(f, "{e}"),
            PlanError::Raw(e) => write!(f, "the disk's first blocks: {e}"),
            PlanError::Read(e) => write!(f, "reading the disk: {e}"),
        }
    }
}

/// Everything decided before the first write
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Plan {
    pub layout: Layout,
    pub bytes: u64,
    /// The window's blocks, and the physical block taken for its first
    pub t: u64,
    pub w: u64,
    pub fat: FatParams,
    pub identity: String,
    #[serde(skip)]
    pub serial: String,
    /// Window blocks 0–1023 as they were
    #[serde(skip)]
    pub kept: Vec<u8>,
}

impl Plan {
    pub fn newfs_args(&self) -> String {
        layout::newfs_args(&self.fat)
    }

    /// The bytes [`write`] writes and reads back, for its progress
    pub fn total_bytes(&self) -> u64 {
        2 * (HEAD_BLOCKS * BLOCK as usize) as u64 + video::format_bytes(&self.fat)
    }
}

/// G7's identity: SHA-256 of the block size, the bytes, the USB serial and
/// window blocks 0–63
pub fn identity(block: u32, bytes: u64, serial: &str, head: &[u8]) -> String {
    let mut b = b"rw-classic-1".to_vec();
    b.extend_from_slice(&block.to_le_bytes());
    b.extend_from_slice(&bytes.to_le_bytes());
    b.extend_from_slice(&(serial.len() as u32).to_le_bytes());
    b.extend_from_slice(serial.as_bytes());
    b.extend_from_slice(&head[..IDENTITY_BLOCKS * BLOCK as usize]);
    sha256_bytes(&b)
}

fn read(d: &mut impl SectorRead, offset: u64, len: usize) -> io::Result<Vec<u8>> {
    let mut v = vec![0u8; len];
    d.read_at(offset, &mut v)?;
    Ok(v)
}

/// G2: exactly one candidate, Apple's classic IDs, a serial of 16 hex digits
fn candidate(f: &Facts, candidates: usize) -> Result<String, PlanError> {
    if candidates != 1 {
        return Err(PlanError::Candidate(format!("{candidates} candidates")));
    }
    if (f.vid, f.pid) != (APPLE_USB_VENDOR, CLASSIC_PID) {
        return Err(PlanError::Candidate(format!("USB {:04x}:{:04x}", f.vid, f.pid)));
    }
    match f.serial.as_deref() {
        Some(s) if is_guid(s) => Ok(s.to_ascii_uppercase()),
        _ => Err(PlanError::Candidate("no FireWire GUID for its serial".into())),
    }
}

/// G4: the raw head is what the system's layout said
fn check_raw(layout: Layout, c: &Classified, t: u64, kept: &[u8]) -> Result<(), PlanError> {
    let raw = |s: &str| Err(PlanError::Raw(s.to_string()));
    match layout {
        Layout::Mac => {
            let map = video::read_map(&mut &kept[..], BLOCK).map_err(|e| PlanError::Raw(e.to_string()))?;
            let hfs = map.iter().filter(|e| e.kind == "Apple_HFS" || e.kind == "Apple_HFSX").count();
            let others = map.iter().all(|e| matches!(e.kind.as_str(), "Apple_partition_map" | "Apple_HFS" | "Apple_HFSX" | "Apple_Free"));
            if hfs != 1 || !others || !map.iter().any(|e| e.kind == "Apple_partition_map") {
                return raw("its map isn't one map and one HFS+ volume");
            }
            Ok(())
        }
        Layout::MisplacedFat => {
            let Some(e) = layout::parse_mbr(kept) else { return raw("no MBR") };
            if e.iter().any(|p| p.0 == 0x3f || p.0 == 0xee) {
                return raw("a firmware area or a GPT in the window's MBR");
            }
            let used: Vec<_> = e.iter().filter(|p| p.0 != 0 || p.2 != 0).collect();
            let at = c.fat.as_ref().map(|p| p.offset);
            match used.as_slice() {
                [p] if matches!(p.0, 0x0b | 0x0c) && Some(p.1 as u64 * BLOCK as u64) == at && p.1 as u64 != layout::START => Ok(()),
                _ => raw("not one FAT32 entry where the system has it"),
            }
        }
        Layout::Unfinished => {
            if kept[..BLOCK as usize] != layout::window_mbr(t)[..] {
                return raw("not the window MBR RockWheel writes");
            }
            if layout::is_fat32_boot(&kept[OFF63 as usize..OFF63 as usize + BLOCK as usize]) {
                return raw("a FAT32 boot sector at block 63");
            }
            Ok(())
        }
        other => Err(PlanError::NotWindow(other)),
    }
}

/// The plan for the disk `d`, which the system described as `f` and C1
/// classified as `c`; `candidates`: how many classic candidates are there.
/// Reads window blocks 0–1023.
pub fn plan(d: &mut impl SectorRead, f: &Facts, c: &Classified, candidates: usize) -> Result<Plan, PlanError> {
    if c.view != View::Window || !c.layout.converts() {
        return Err(PlanError::NotWindow(c.layout));
    }
    let serial = candidate(f, candidates)?;
    let t = layout::window(f.block, f.bytes).map_err(PlanError::Layout)?;
    let fat = layout::fat(t, layout::W).map_err(PlanError::Layout)?;
    let kept = read(d, 0, KEPT).map_err(|e| PlanError::Read(e.to_string()))?;
    check_raw(c.layout, c, t, &kept)?;
    Ok(Plan { layout: c.layout, bytes: f.bytes, t, w: layout::W, fat, identity: identity(f.block, f.bytes, &serial, &kept), serial, kept })
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum WriteError {
    /// G7 failed: nothing was written
    NotTheSameDisk(String),
    /// Step 2 didn't read back; the 4 MiB went back and read back, or read
    /// back as they were when the put-back failed: nothing was changed
    Restored(String),
    /// Step 2 didn't read back, nor did the put-back
    PutBackFailed(String),
    /// Step 3 or 4 failed: the iPod is erased, its layout `unfinished`
    Format(String),
}

impl WriteError {
    pub fn erased(&self) -> bool {
        matches!(self, WriteError::Format(_) | WriteError::PutBackFailed(_))
    }

    /// The first write was made: C7's exit 3
    pub fn written(&self) -> bool {
        !matches!(self, WriteError::NotTheSameDisk(_))
    }

    /// C7's `state=` after a failed write
    pub fn state(&self) -> &'static str {
        match self {
            WriteError::NotTheSameDisk(_) => "unchanged",
            WriteError::Restored(_) => "restored",
            WriteError::PutBackFailed(_) => "other",
            WriteError::Format(_) => "unfinished",
        }
    }
}

impl fmt::Display for WriteError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            WriteError::NotTheSameDisk(e) => write!(f, "the disk isn't the one planned for ({e}); nothing was written"),
            WriteError::Restored(e) => write!(f, "the new MBR didn't take ({e}); the disk has the old blocks as they were"),
            WriteError::PutBackFailed(e) => write!(f, "the new MBR didn't read back, and the old blocks couldn't be put back: {e}"),
            WriteError::Format(e) => write!(f, "the format failed after the new MBR: {e}"),
        }
    }
}

impl std::error::Error for WriteError {}

/// What the device and the system say now, for G7
pub struct Now<'a> {
    pub block: u32,
    pub bytes: u64,
    pub serial: &'a str,
}

/// The conversion, after the caller's G5, G6 and G8. `progress(done, total)`.
pub fn write(d: &mut impl SectorWrite, p: &Plan, now: Now, clock: &Clock, progress: &mut dyn FnMut(u64, u64)) -> Result<(), WriteError> {
    // G7, right before the first write
    let head = read(d, 0, IDENTITY_BLOCKS * BLOCK as usize).map_err(|e| WriteError::NotTheSameDisk(e.to_string()))?;
    if identity(now.block, now.bytes, &now.serial.to_ascii_uppercase(), &head) != p.identity {
        return Err(WriteError::NotTheSameDisk("its identity changed".into()));
    }
    let total = p.total_bytes();
    let len = HEAD_BLOCKS * BLOCK as usize;
    let mut new = vec![0u8; len];
    new[..BLOCK as usize].copy_from_slice(&layout::window_mbr(p.t));

    // 2. the MBR and the zeros, read back; else the 4 MiB back
    let step2 = (|| -> io::Result<()> {
        write_all_at(d, 0, &new)?;
        d.sync()?;
        if read(d, 0, len)? != new {
            return Err(io::Error::other("it read back differently"));
        }
        Ok(())
    })();
    if let Err(e) = step2 {
        let why = e.to_string();
        let put = (|| -> io::Result<()> {
            write_all_at(d, 0, &p.kept)?;
            d.sync()?;
            if read(d, 0, p.kept.len())? != p.kept {
                return Err(io::Error::other("the old blocks read back differently"));
            }
            Ok(())
        })();
        return Err(match put {
            Ok(()) => WriteError::Restored(why),
            // a write refused outright (the system's, a driver's) changed nothing
            Err(e2) => {
                let _ = d.sync();
                match read(d, 0, p.kept.len()) {
                    Ok(now) if now == p.kept => WriteError::Restored(format!("{why}; putting them back: {e2}; they read back as they were")),
                    _ => WriteError::PutBackFailed(format!("{why}; putting them back: {e2}")),
                }
            }
        });
    }
    let mut done = 2 * len as u64;
    progress(done, total);

    // 3. the format, read back; 4. the flush
    video::format(d, OFF63, &p.fat, clock, &mut |n| {
        done += n;
        progress(done.min(total), total);
    })
    .map_err(WriteError::Format)?;
    d.sync().map_err(|e| WriteError::Format(e.to_string()))
}

#[cfg(test)]
pub(crate) mod tests;

/// Image files for the oracle: a window laid out as Finder leaves a classic
#[cfg(all(test, target_os = "macos"))]
pub(crate) mod tests_support {
    use super::*;
    use crate::classic::{Facts, Part, Scheme};
    use std::fs::File;
    use std::os::unix::fs::FileExt;
    use std::path::Path;

    /// An image file created here and nothing else
    pub(crate) struct FileDisk(File);

    impl FileDisk {
        pub(crate) fn new(f: File) -> FileDisk {
            FileDisk(f)
        }
    }

    impl SectorRead for FileDisk {
        fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> io::Result<()> {
            self.0.read_exact_at(buf, offset)
        }
    }

    impl SectorWrite for FileDisk {
        fn write_at(&mut self, offset: u64, buf: &[u8]) -> io::Result<usize> {
            self.0.write_all_at(buf, offset)?;
            Ok(buf.len())
        }
        fn sync(&mut self) -> io::Result<()> {
            self.0.sync_all()
        }
    }

    /// A new sparse window image of `t` blocks at `path` with the stock
    /// head, and what the system would say of it
    pub(crate) fn mac_window_file(path: &Path, t: u64) -> (Facts, File) {
        let f = std::fs::OpenOptions::new().read(true).write(true).create_new(true).open(path).unwrap();
        f.set_len(t * BLOCK as u64).unwrap();
        f.write_all_at(&tests::mac_head(t), 0).unwrap();
        let part = |offset: u64, bytes: u64, ty: &str| Part { offset, bytes, mbr_type: None, apm_type: Some(ty.into()), fs: false, mount: None, id: None };
        let facts = Facts {
            block: BLOCK,
            bytes: t * BLOCK as u64,
            scheme: Scheme::Apm,
            parts: vec![part(BLOCK as u64, 62 * BLOCK as u64, "Apple_partition_map"), part(64 * BLOCK as u64, (t - 73) * BLOCK as u64, "Apple_HFS")],
            vid: APPLE_USB_VENDOR,
            pid: CLASSIC_PID,
            serial: Some("000A270012345678".into()),
            inquiry: None,
        };
        (facts, f)
    }
}
