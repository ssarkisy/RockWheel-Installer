//! What the iPod's disk says about itself, read in the app's own process from
//! a disk opened read-only (through authopen on a Mac), or by the helper:
//! the partition table, the firmware partition's image directory, the model,
//! and the bootloader's bytes, named by their hash. A few sectors and the
//! bootloader (about 50 KB).

use crate::bootloaders::{self, Role};
use crate::fwpart::{read_layout, Gap, Layout, LayoutError, Scheme, SectorRead};
use crate::model::PatcherModel;
use serde::Serialize;

/// No bootloader of this installer's era is anywhere near this
const MAX_BOOTLOADER: u32 = 1 << 20;

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "state", rename_all = "snake_case")]
pub enum Bootloader {
    /// OSOS has no entryOffset: the stock firmware alone
    None,
    Installed {
        bytes: u32,
        sha256: String,
        /// Its name when the hash is in the app's table
        known: Option<String>,
    },
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct DiskInfo {
    pub sector_size: u32,
    pub scheme: Scheme,
    /// `vers >> 8` of the OSOS image, as `getmodel` reads it
    pub model_number: u32,
    /// The iPod RockWheel runs on that number names (0xb0 the Video, 0x60
    /// the photo), if any
    pub model: Option<PatcherModel>,
    /// OSOS's `vers`, and Apple's firmware version it means, where known
    pub osos_vers: u32,
    pub apple_software: Option<String>,
    /// OSOS's stored checksum against the sum of its bytes: equal on Apple's
    /// own images and after ipodpatcher; a write needs it equal
    pub osos_checksum: Option<OsosChecksum>,
    pub fw_partition_bytes: u64,
    /// ipodpatcher takes image 0 for OSOS (`ipod_has_bootloader`,
    /// `add_bootloader`); an iPod Video has it there
    pub osos_index: usize,
    pub gap: Gap,
    pub bootloader: Bootloader,
    /// The whole disk, when the device said
    pub disk_bytes: Option<u64>,
    /// The firmware partition's images, as its directory lists them
    pub images: Vec<crate::fwpart::Image>,
}

impl DiskInfo {
    /// "winpod" or "macpod", as ipodpatcher says it
    pub fn kind(&self) -> &'static str {
        match self.scheme {
            Scheme::Dos => "winpod",
            Scheme::Apple => "macpod",
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum InfoError {
    Layout(LayoutError),
    BadBootloader(String),
}

impl std::fmt::Display for InfoError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            InfoError::Layout(e) => write!(f, "{e}"),
            InfoError::BadBootloader(e) => write!(f, "the bootloader's entry doesn't add up: {e}"),
        }
    }
}

impl std::error::Error for InfoError {}

/// Whole sectors around `[offset, offset + len)`, then that slice
fn read_span(r: &mut impl SectorRead, sector: u32, offset: u64, len: usize) -> Result<Vec<u8>, InfoError> {
    let ss = sector as u64;
    let start = offset / ss * ss;
    let end = (offset + len as u64).div_ceil(ss) * ss;
    let mut buf = vec![0u8; (end - start) as usize];
    r.read_at(start, &mut buf).map_err(|e| InfoError::Layout(LayoutError::Read(e.to_string())))?;
    let at = (offset - start) as usize;
    Ok(buf[at..at + len].to_vec())
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
pub struct OsosChecksum {
    pub stored: u32,
    pub sum: u32,
    pub matches: bool,
}

/// OSOS's checksum against its bytes (5 to 7.5 MB read)
pub fn osos_checksum(r: &mut impl SectorRead, l: &Layout) -> Result<OsosChecksum, InfoError> {
    let o = l.osos();
    let bytes = read_span(r, l.sector_size, l.fw_offset + o.dev_offset as u64, o.len as usize)?;
    let sum = bytes.iter().fold(0u32, |s, &b| s.wrapping_add(b as u32));
    Ok(OsosChecksum { stored: o.chksum, sum, matches: sum == o.chksum })
}

/// The bootloader in OSOS, named by its hash
pub fn bootloader_of(r: &mut impl SectorRead, l: &Layout) -> Result<Bootloader, InfoError> {
    let o = l.osos();
    if o.entry_offset == 0 {
        return Ok(Bootloader::None);
    }
    let len = o.len.checked_sub(o.entry_offset).ok_or_else(|| {
        InfoError::BadBootloader(format!("entryOffset {:#x} past len {:#x}", o.entry_offset, o.len))
    })?;
    if len == 0 || len > MAX_BOOTLOADER {
        return Err(InfoError::BadBootloader(format!("{len} bytes")));
    }
    let at = l.fw_offset + o.dev_offset as u64 + o.entry_offset as u64;
    let bytes = read_span(r, l.sector_size, at, len as usize)?;
    let sha256 = crate::archive::sha256_bytes(&bytes);
    let known = bootloaders::by_payload_hash(&sha256).map(|k| k.name.to_string());
    Ok(Bootloader::Installed { bytes: len, sha256, known })
}

/// Everything above from a disk; `disk_bytes` from the device, if known
pub fn read(r: &mut impl SectorRead, sector: u32, disk_bytes: Option<u64>) -> Result<DiskInfo, InfoError> {
    read_with(r, sector, disk_bytes, true)
}

/// As [`read`]; `checksum`: OSOS's checksum against its bytes too (5 to
/// 7.5 MB more to read: the writer's own check after a write leaves it out)
pub fn read_with(r: &mut impl SectorRead, sector: u32, disk_bytes: Option<u64>, checksum: bool) -> Result<DiskInfo, InfoError> {
    let l = read_layout(r, sector).map_err(InfoError::Layout)?;
    let gap = l.gap();
    let bootloader = bootloader_of(r, &l)?;
    Ok(DiskInfo {
        sector_size: sector,
        scheme: l.scheme,
        model_number: gap.model_number,
        model: PatcherModel::from_fw_model(gap.model_number),
        osos_vers: l.osos().vers,
        apple_software: PatcherModel::from_fw_model(gap.model_number)
            .and_then(|m| m.apple_version(l.osos().vers))
            .map(str::to_string),
        osos_checksum: if checksum { osos_checksum(r, &l).ok() } else { None },
        fw_partition_bytes: l.fw_size,
        osos_index: l.osos_index,
        gap,
        bootloader,
        disk_bytes,
        images: l.images.clone(),
    })
}

/// What an install may do on this disk
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Readiness {
    /// A Video or a photo, FAT32, with a bootloader it keeps: an update
    /// copies files only
    Ready,
    /// A Video or a photo, FAT32, with no bootloader, or one the app's table
    /// replaces (the photo's v4.0): a first install writes it first
    NeedsBootloader,
    /// As NeedsBootloader, but on Apple's firmware older than its last for
    /// this iPod (the photo's 1.0), where RockWheel's bootloader doesn't
    /// start: nothing is written until Apple's Update. `has`: its version,
    /// or OSOS's vers when unknown
    OldFirmware { has: String, needs: String },
    /// Neither a Video nor a photo
    NotSupported,
    MacFormatted,
    /// A directory laid out otherwise than ipodpatcher expects: nothing is
    /// written to it
    Unusual,
}

/// A bootloader of these bytes is one the table replaces on `model`
pub fn is_replaced(model: PatcherModel, sha256: &str) -> bool {
    bootloaders::by_payload_hash(sha256).is_some_and(|k| k.model == model && k.role == Role::Replaced)
}

pub fn readiness(i: &DiskInfo) -> Readiness {
    let Some(model) = i.model else {
        return Readiness::NotSupported;
    };
    if i.scheme == Scheme::Apple {
        Readiness::MacFormatted
    } else if i.osos_index != 0 {
        Readiness::Unusual
    } else {
        let needs = match &i.bootloader {
            Bootloader::None => true,
            Bootloader::Installed { sha256, .. } => is_replaced(model, sha256),
        };
        if !needs {
            Readiness::Ready
        } else {
            to_write(model, i.osos_vers, i.osos_checksum.map(|c| c.matches))
        }
    }
}

/// What a disk that needs a bootloader may do: Apple's last firmware, and
/// OSOS's checksum its bytes' (when it was read)
pub fn to_write(model: PatcherModel, osos_vers: u32, checksum_ok: Option<bool>) -> Readiness {
    if !model.has_latest_apple(osos_vers) {
        let has = model.apple_version(osos_vers).map(str::to_string).unwrap_or_else(|| format!("{osos_vers:#06x}"));
        Readiness::OldFirmware { has, needs: model.latest_apple().1.to_string() }
    } else if checksum_ok == Some(false) {
        Readiness::Unusual
    } else {
        Readiness::NeedsBootloader
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::fwpart::synth;

    fn with_bootloader(boot: &[u8]) -> synth::Img {
        let entry = 0x61c000u32;
        let mut img = synth::winpod(512, 63, 160587, &synth::video_entries(entry, boot.len() as u32));
        // OSOS data at fw_offset + devOffset; the bootloader at + entryOffset
        let at = 63 * 512 + 512 + 0x4400 + entry as usize;
        if img.data.len() < at + boot.len() + 512 {
            img.data.resize(at + boot.len() + 512, 0);
        }
        img.data[at..at + boot.len()].copy_from_slice(boot);
        img
    }

    #[test]
    fn names_a_bootloader_by_its_hash() {
        let boot: Vec<u8> = (0..51_988u32).map(|i| (i * 7) as u8).collect();
        let img = with_bootloader(&boot);
        let mut r: &[u8] = &img.data;
        let i = read(&mut r, 512, Some(img.data.len() as u64)).unwrap();
        assert_eq!(i.model, Some(PatcherModel::Video));
        assert_eq!(i.kind(), "winpod");
        match &i.bootloader {
            Bootloader::Installed { bytes, sha256, known } => {
                assert_eq!(*bytes, 51_988);
                assert_eq!(*sha256, crate::archive::sha256_bytes(&boot));
                assert_eq!(*known, None, "not the real one");
            }
            b => panic!("{b:?}"),
        }
        assert_eq!(readiness(&i), Readiness::Ready);
    }

    #[test]
    fn stock_and_refusals() {
        let img = synth::winpod(2048, 4, 20076, &synth::video_entries(0, 0));
        let mut r: &[u8] = &img.data;
        let i = read(&mut r, 2048, None).unwrap();
        assert_eq!(i.bootloader, Bootloader::None);
        assert_eq!(readiness(&i), Readiness::NeedsBootloader);

        // a Nano's model number
        let mut e = synth::video_entries(0, 0);
        e[0].vers = 0x62 << 8;
        let img = synth::winpod(512, 63, 160587, &e);
        let mut r: &[u8] = &img.data;
        assert_eq!(readiness(&read(&mut r, 512, None).unwrap()), Readiness::NotSupported);

        // entryOffset past the image's length
        let mut e = synth::video_entries(0x100, 0);
        e[0].len = 0x80;
        let img = synth::winpod(512, 63, 160587, &e);
        let mut r: &[u8] = &img.data;
        assert!(matches!(read(&mut r, 512, None), Err(InfoError::BadBootloader(_))));

        // a disk that ends inside the bootloader
        let img = with_bootloader(&[1u8; 4000]);
        let mut r: &[u8] = &img.data[..img.data.len() - 4000];
        assert!(matches!(read(&mut r, 512, None), Err(InfoError::Layout(LayoutError::Read(_)))));
    }

    /// The photo: model 0x60; its upstream v4.0 is replaced, an earlier
    /// RockWheel bootloader or a stranger's is kept
    #[test]
    fn the_photo_and_what_it_keeps() {
        use crate::bootwrite::testimg::{bootloader, build, Layout};
        let mut r = crate::bootwrite::MemDisk(build(&Layout::photo_stock(), None, 1));
        let i = read(&mut r, 512, None).unwrap();
        assert_eq!((i.model, i.model_number), (Some(PatcherModel::Photo), 0x60));
        assert_eq!(readiness(&i), Readiness::NeedsBootloader);
        for (len, seed, want) in [(49_988, 400, Readiness::NeedsBootloader), (56_232, 401, Readiness::Ready), (56_488, 402, Readiness::Ready), (50_000, 9, Readiness::Ready)] {
            let l = Layout::photo(0x523600 + len as u32, 0x523600, 0x534000);
            let mut r = crate::bootwrite::MemDisk(build(&l, Some(&bootloader(len, seed)), 2));
            assert_eq!(readiness(&read(&mut r, 512, None).unwrap()), want, "{seed}");
        }
        // the Video's table entry isn't the photo's to replace
        assert!(!is_replaced(PatcherModel::Video, "d97cf7cfd1c270d35cbaf817bdee6d480461d715b5b246d59987de3af3349940"));
        assert!(is_replaced(PatcherModel::Photo, "d97cf7cfd1c270d35cbaf817bdee6d480461d715b5b246d59987de3af3349940"));
    }
}
