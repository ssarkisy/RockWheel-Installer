//! Converting a Mac-formatted iPod (a "macpod") to FAT32, as install.sh's
//! convert_to_fat32 and format_data do it, after the person typed ERASE:
//!
//! 1. the partition table: exactly ipodpatcher's `--convert`
//!    (write_dos_partition_table, utils/ipodpatcher/ipodpatcher.c): sector 0
//!    zeroed, an MBR in its first 512 bytes with entry 0 the firmware
//!    partition (type 0) and entry 1 the Mac's HFS+ partition as FAT32
//!    (type 0x0b), both where the Apple partition map had them, counted in
//!    the disk's own sectors (512 or 2048 bytes), then 0x55aa; the rest of
//!    the map, sectors 1 up to the firmware partition, zeroed;
//! 2. the music partition's FAT32: exactly what Apple's newfs_msdos writes
//!    (msdosfs-788, lib_newfs_msdos/format.c, with libutil's wipefs) for
//!    install.sh's `newfs_msdos -F 32 -c <32 KB> -r <reserved> -a <FAT
//!    sectors> -v IPOD` on that partition: clusters of 32 KB; the first FAT
//!    and the clusters on 4 MiB boundaries, the second FAT on a 2 MiB one
//!    (install.sh rounds each FAT to 2 MiB). The oracle test runs Apple's own
//!    newfs_msdos on an image file and requires the same bytes.
//!
//! What install.sh does differently: ipodpatcher's `--convert` also formats
//! a 512-byte iPod with its own fat32format, which install.sh's newfs_msdos
//! then formats again; this formats once, with newfs_msdos's result. Both
//! steps write through the one whole-disk descriptor, so nothing waits for
//! the Mac to see the new table in between, and nothing can format the
//! wrong partition by its name (install.sh's s2, which is the firmware
//! partition on a macpod until the Mac rereads the table).
//!
//! The safety: nothing is written unless the map is one this knows (the
//! map itself, free space, one firmware partition, one HFS+ partition after
//! it), the iPod is one RockWheel runs on with Apple's latest firmware, and
//! the bootloader's write would follow on the converted disk ([`follows`]);
//! right before the first write the disk must still be the one planned for
//! ([`ConvertPlan::identity`]); the table is read back, and put back from
//! the bytes read before when it doesn't match; the format is read back
//! whole. Once the format has begun the iPod is erased: a failure then is
//! told as such (Finder's Restore gives it back Apple's format).

use crate::archive::sha256_bytes;
use crate::bootwrite::{self, BootFile, Policy, SectorWrite};
use crate::diskinfo::{self, Readiness};
use crate::fwpart::{self, Scheme, SectorRead};
use crate::model::PatcherModel;
use serde::Serialize;
use std::fmt;
use std::io;

/// The word the person types before anything is erased (install.sh's)
pub const WORD: &str = "ERASE";

/// The word as typed, with spaces around it ignored; nothing else counts
pub fn confirmed(typed: &str) -> bool {
    typed.trim() == WORD
}

/// The HFS+ partition's first bytes read for the identity: its volume
/// header is at 1024
const DATA_HEAD: u64 = 8192;
/// What a write takes at a time
const CHUNK: usize = 1 << 20;
/// An iPod's map has a handful of entries; more is not an iPod's
const MAX_MAP: u64 = 63;

// newfs_msdos's constants (lib_newfs_msdos/newfs_data_types.h)
pub(crate) const MINCLS32: u32 = 0xfff5;
const MAXCLS32: u32 = 0xffffff4;
const RESFTE: u32 = 2;
const BACKUP_BOOT_SECTOR: u32 = 6;
const INFO_SECTOR: u32 = 1;

/// newfs_msdos's boot code, after the BPB at offset 90
const BOOTCODE: &[u8; 84] = b"\xfa\x31\xc0\x8e\xd0\xbc\x00\x7c\xfb\x8e\xd8\xe8\x00\x00\x5e\x83\xc6\x19\xbb\x07\x00\xfc\xac\x84\xc0\x74\x06\xb4\x0e\xcd\x10\xeb\xf5\x30\xe4\xcd\x16\xcd\x19\r\nNon-system disk\r\nPress any key to reboot\r\n\0";

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ConvertError {
    /// The disk has a DOS partition table already
    NotMacFormatted,
    /// The map, or the disk, isn't one this converts; nothing was written
    Layout(String),
    /// Neither a Video nor a photo
    NotSupported,
    /// Apple's firmware is older than RockWheel's bootloader needs
    OldFirmware { has: String, needs: String },
    /// The bootloader couldn't be written after the conversion
    Bootloader(bootwrite::BootError),
    /// The firmware partition isn't laid out as the bootloader's write needs
    Unusual(String),
    Read(String),
}

impl fmt::Display for ConvertError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ConvertError::NotMacFormatted => f.write_str("the iPod isn't formatted for Mac"),
            ConvertError::Layout(e) => write!(f, "the disk can't be converted: {e}"),
            ConvertError::NotSupported => f.write_str("neither an iPod Video nor an iPod photo"),
            ConvertError::OldFirmware { has, needs } => write!(f, "Apple's firmware {has} on the iPod; RockWheel needs {needs}"),
            ConvertError::Bootloader(e) => write!(f, "the bootloader couldn't follow: {e}"),
            ConvertError::Unusual(e) => write!(f, "the firmware partition isn't laid out as expected: {e}"),
            ConvertError::Read(e) => write!(f, "reading the disk failed: {e}"),
        }
    }
}

impl std::error::Error for ConvertError {}

/// One entry of the Apple partition map
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct MapEntry {
    pub kind: String,
    pub start: u64,
    pub size: u64,
}

/// The FAT32 file system's figures: install.sh's arithmetic for the options,
/// newfs_msdos's for the rest
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
pub struct FatParams {
    pub bytes_per_sector: u32,
    /// The partition's first sector on the disk: the BPB's hidden sectors
    pub hidden: u32,
    /// The partition's sectors (DKIOCGETBLOCKCOUNT on it)
    pub partition_sectors: u32,
    /// install.sh's -c, -r and -a
    pub per_cluster: u32,
    pub reserved: u32,
    pub fat_sectors: u32,
    /// What newfs_msdos makes of them: the file system's sectors (the BPB's
    /// total, the partition's unless the FAT limits it) and its clusters
    pub total: u32,
    pub clusters: u32,
    pub heads: u32,
    pub per_track: u32,
}

impl FatParams {
    /// The sectors newfs_msdos writes from the partition's start: reserved,
    /// both FATs and the root directory's cluster
    pub fn metadata_sectors(&self) -> u32 {
        self.reserved + 2 * self.fat_sectors + self.per_cluster
    }

    /// install.sh's command line for the same partition
    pub fn newfs_args(&self) -> String {
        format!("newfs_msdos -F 32 -c {} -r {} -a {} -v IPOD", self.per_cluster, self.reserved, self.fat_sectors)
    }
}

/// install.sh's format_data, from what diskutil says of s2: its block size,
/// its offset and its size in bytes. (cluster, reserved, FAT sectors): the
/// reserved sectors end on 4 MiB, each FAT is a whole number of 2 MiB, so
/// the clusters start on 4 MiB and the second FAT on 2 MiB.
pub fn install_sh_args(block: u64, offset_bytes: u64, size_bytes: u64) -> (u64, u64, u64) {
    let per4m = 4_194_304 / block;
    let off = offset_bytes / block;
    let mut reserved = (per4m - off % per4m) % per4m;
    while reserved < 32 {
        reserved += per4m;
    }
    let cluster = 32768 / block;
    let clusters = size_bytes / 32768 + 2;
    let mut fat = (clusters * 4).div_ceil(block);
    let fatunit = per4m / 2;
    fat = fat.div_ceil(fatunit) * fatunit;
    (cluster, reserved, fat)
}

/// newfs_msdos's figures for `-F 32 -c c -r r -a a` on a partition of
/// `sectors` sectors of `bps` bytes starting `hidden` sectors in
/// (format.c's FAT32 path; getdiskinfo's geometry)
pub fn fat_params(bps: u32, hidden: u64, sectors: u64) -> Result<FatParams, ConvertError> {
    if !(bps == 512 || bps == 2048) {
        return Err(ConvertError::Layout(format!("{bps}-byte sectors")));
    }
    let hidden = u32::try_from(hidden).map_err(|_| ConvertError::Layout("the partition starts past 2^32 sectors".into()))?;
    let bsec0 = u32::try_from(sectors).map_err(|_| ConvertError::Layout("the partition has more than 2^32 sectors".into()))?;
    let (c, r, a) = install_sh_args(bps as u64, hidden as u64 * bps as u64, sectors * bps as u64);
    let (spc, res, bspf) = (c as u32, r as u32, u32::try_from(a).map_err(|_| ConvertError::Layout("the FAT is too big".into()))?);
    let (bsec, cls) = newfs_clusters(bps, bsec0, spc, res, bspf)?;
    let (heads, per_track) = newfs_geometry(sectors);
    Ok(FatParams {
        bytes_per_sector: bps,
        hidden,
        partition_sectors: bsec0,
        per_cluster: spc,
        reserved: res,
        fat_sectors: bspf,
        total: bsec,
        clusters: cls,
        heads,
        per_track,
    })
}

/// getdiskinfo's made-up geometry for a disk that gives none, by its
/// sectors: (heads, sectors per track)
pub(crate) fn newfs_geometry(sectors: u64) -> (u32, u32) {
    let heads = match sectors {
        s if s < 8 * 32 * 1024 => 16,
        s if s < 16 * 32 * 1024 => 32,
        s if s < 32 * 32 * 1024 => 54,
        s if s < 64 * 32 * 1024 => 128,
        _ => 255,
    };
    (heads, 32)
}

/// newfs_msdos's FAT32 sizing for given options: the file system's sectors
/// and its clusters. Where newfs_msdos would shrink the file system to fit
/// its FAT or FAT32's largest cluster count, this refuses instead: install.sh's
/// FAT always holds every cluster of an iPod's partition, and the shrunk
/// figures aren't covered by the oracle.
pub(crate) fn newfs_clusters(bps: u32, bsec: u32, spc: u32, res: u32, bspf: u32) -> Result<(u32, u32), ConvertError> {
    let nft = 2u64;
    // the metadata must fit
    if res as u64 + bspf as u64 * nft > bsec as u64 {
        return Err(ConvertError::Layout("the partition is too small for FAT32".into()));
    }
    let x1 = res + bspf * nft as u32;
    let cls = (bsec - x1) / spc;
    // the FAT's usable entries
    let usable = (bspf as u64 * bps as u64 / 4).saturating_sub(RESFTE as u64);
    if cls as u64 > usable {
        return Err(ConvertError::Layout(format!("a FAT of {bspf} sectors can't hold {cls} clusters")));
    }
    if cls < MINCLS32 {
        return Err(ConvertError::Layout(format!("{cls} clusters, too few for FAT32")));
    }
    if cls > MAXCLS32 {
        return Err(ConvertError::Layout(format!("{cls} clusters, too many for FAT32")));
    }
    Ok((bsec, cls))
}

/// The time newfs_msdos takes for the volume's serial number and its label's
/// date: the local time, to the microsecond
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Clock {
    pub year: u32,
    /// 1 to 12
    pub month: u32,
    pub day: u32,
    pub hour: u32,
    pub minute: u32,
    pub second: u32,
    pub micros: u32,
}

impl Clock {
    /// Now, in the computer's time zone where the system says it (unix);
    /// UTC otherwise
    pub fn now() -> Clock {
        let d = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).unwrap_or_default();
        Clock::at(d.as_secs() as i64, d.subsec_micros())
    }

    /// `secs` since 1970 in the local time zone (unix), else UTC
    pub fn at(secs: i64, micros: u32) -> Clock {
        #[cfg(unix)]
        {
            // musl deprecates the alias for 32-bit targets; it is i64 on ours
            #[allow(deprecated)]
            let t = secs as libc::time_t;
            // SAFETY: a zeroed tm for localtime_r to fill
            let mut tm: libc::tm = unsafe { std::mem::zeroed() };
            // SAFETY: valid pointers to a time_t and a tm
            if !unsafe { libc::localtime_r(&t, &mut tm) }.is_null() {
                return Clock {
                    year: (tm.tm_year + 1900) as u32,
                    month: (tm.tm_mon + 1) as u32,
                    day: tm.tm_mday as u32,
                    hour: tm.tm_hour as u32,
                    minute: tm.tm_min as u32,
                    second: tm.tm_sec as u32,
                    micros,
                };
            }
        }
        Clock::utc(secs, micros)
    }

    /// `secs` since 1970 in UTC (the civil-from-days of the proleptic calendar)
    pub fn utc(secs: i64, micros: u32) -> Clock {
        let days = secs.div_euclid(86400);
        let rem = secs.rem_euclid(86400);
        let z = days + 719_468;
        let era = z.div_euclid(146_097);
        let doe = z - era * 146_097;
        let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146_096) / 365;
        let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
        let mp = (5 * doy + 2) / 153;
        let day = doy - (153 * mp + 2) / 5 + 1;
        let month = if mp < 10 { mp + 3 } else { mp - 9 };
        let year = yoe + era * 400 + if month <= 2 { 1 } else { 0 };
        Clock {
            year: year as u32,
            month: month as u32,
            day: day as u32,
            hour: (rem / 3600) as u32,
            minute: (rem % 3600 / 60) as u32,
            second: (rem % 60) as u32,
            micros,
        }
    }

    /// newfs_msdos's volume ID: `((mon<<8 | mday) + (sec<<8 | usec/10)) << 16
    /// | ((year) + (hour<<8 | min))`, in 32 bits
    pub fn volume_id(&self) -> u32 {
        let a = ((self.month << 8) | self.day).wrapping_add((self.second << 8) | (self.micros / 10));
        a.wrapping_shl(16) | self.year.wrapping_add((self.hour << 8) | self.minute)
    }

    fn dos_time(&self) -> u16 {
        ((self.hour << 11) | (self.minute << 5) | (self.second >> 1)) as u16
    }

    fn dos_date(&self) -> u16 {
        ((self.year.wrapping_sub(1980) << 9) | (self.month << 5) | self.day) as u16
    }
}

/// Everything decided before the conversion, from what the disk holds
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct ConvertPlan {
    pub sector: u32,
    pub disk_bytes: Option<u64>,
    pub map: Vec<MapEntry>,
    /// The firmware partition and the HFS+ one, in sectors
    pub fw_start: u64,
    pub fw_sectors: u64,
    pub data_start: u64,
    pub data_sectors: u64,
    pub model: PatcherModel,
    /// Sectors 0 up to the firmware partition as they are: the map, written
    /// back if the new table doesn't take
    #[serde(skip)]
    pub head: Vec<u8>,
    /// The HFS+ partition's first 8 KB, its volume header at 1024: the
    /// identity takes only its fields an unmount doesn't change
    /// ([`volume_marks`])
    #[serde(skip)]
    pub data_head: Vec<u8>,
    /// What goes there: the MBR's sector, then zeros
    #[serde(skip)]
    pub new_head: Vec<u8>,
    pub fat: FatParams,
}

/// A byte range the conversion writes, in the order it writes them
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Write {
    pub offset: u64,
    pub len: u64,
    pub what: &'static str,
    /// Put back from the plan's bytes if the table doesn't read back
    pub put_back: bool,
}

fn read(d: &mut impl SectorRead, offset: u64, len: usize) -> Result<Vec<u8>, ConvertError> {
    let mut buf = vec![0u8; len];
    d.read_at(offset, &mut buf).map_err(|e| ConvertError::Read(e.to_string()))?;
    Ok(buf)
}

fn be16(b: &[u8], at: usize) -> u64 {
    u16::from_be_bytes([b[at], b[at + 1]]) as u64
}

fn be32(b: &[u8], at: usize) -> u64 {
    u32::from_be_bytes([b[at], b[at + 1], b[at + 2], b[at + 3]]) as u64
}

/// The Apple partition map, entry by entry, as ipodpatcher's read_partinfo
/// walks it (block 1 up to the map's count), with its block size checked
/// against the disk's sectors
pub fn read_map(d: &mut impl SectorRead, sector: u32) -> Result<Vec<MapEntry>, ConvertError> {
    let ss = sector as u64;
    let ddm = read(d, 0, sector as usize)?;
    if ddm[510] == 0x55 && ddm[511] == 0xaa {
        return Err(ConvertError::NotMacFormatted);
    }
    if &ddm[0..2] != b"ER" {
        return Err(ConvertError::Layout("no Apple partition map".into()));
    }
    let block = be16(&ddm, 2);
    if block != ss {
        return Err(ConvertError::Layout(format!("the map counts {block}-byte blocks on a disk of {ss}-byte sectors")));
    }
    let first = read(d, ss, sector as usize)?;
    if &first[0..2] != b"PM" {
        return Err(ConvertError::Layout("the map has no entries".into()));
    }
    let count = be32(&first, 4);
    if count == 0 || count > MAX_MAP {
        return Err(ConvertError::Layout(format!("the map says it has {count} entries")));
    }
    let mut out = Vec::new();
    for b in 1..=count {
        let e = if b == 1 { first.clone() } else { read(d, b * ss, sector as usize)? };
        if &e[0..2] != b"PM" || be32(&e, 4) != count {
            return Err(ConvertError::Layout(format!("map entry {b} isn't one of its {count}")));
        }
        let name = &e[48..80];
        let name = &name[..name.iter().position(|&c| c == 0).unwrap_or(32)];
        out.push(MapEntry { kind: String::from_utf8_lossy(name).into_owned(), start: be32(&e, 8), size: be32(&e, 12) });
    }
    Ok(out)
}

/// A partition: its first sector and its sectors
pub type Span = (u64, u64);

/// The map's partitions as the conversion takes them: the map itself at
/// block 1, any free space, exactly one firmware partition (Apple_MDFW) and
/// after it exactly one HFS+ partition (Apple_HFS), each on the disk. Any
/// other kind refuses: ipodpatcher would leave it out of the new table.
/// (firmware, data)
pub fn partitions(map: &[MapEntry], disk_sectors: Option<u64>) -> Result<(Span, Span), ConvertError> {
    let count = map.len() as u64;
    let bad = |s: String| Err(ConvertError::Layout(s));
    let mut fw = None;
    let mut data = None;
    let mut map_end = 1 + count;
    for (i, e) in map.iter().enumerate() {
        match e.kind.as_str() {
            "Apple_partition_map" => {
                if e.start != 1 || e.size < count {
                    return bad(format!("the map's own entry is at {} for {}", e.start, e.size));
                }
                map_end = e.start + e.size;
            }
            "Apple_Free" => {}
            "Apple_MDFW" if fw.is_none() => {
                if data.is_some() {
                    return bad("the HFS+ partition comes before the firmware".into());
                }
                fw = Some((e.start, e.size));
            }
            "Apple_HFS" if data.is_none() => data = Some((e.start, e.size)),
            "Apple_MDFW" | "Apple_HFS" => return bad(format!("a second {} partition (entry {})", e.kind, i + 1)),
            other => return bad(format!("a partition of kind {other:?} (entry {})", i + 1)),
        }
    }
    let (Some(fw), Some(data)) = (fw, data) else {
        return bad("no firmware partition and HFS+ partition".into());
    };
    if fw.0 < map_end || fw.1 == 0 {
        return bad(format!("the firmware partition is at {} for {}", fw.0, fw.1));
    }
    if data.0 < fw.0 + fw.1 || data.1 == 0 {
        return bad(format!("the HFS+ partition at {} overlaps the firmware", data.0));
    }
    if let Some(n) = disk_sectors {
        if data.0 + data.1 > n {
            return bad(format!("the HFS+ partition ends past the disk ({} of {n} sectors)", data.0 + data.1));
        }
    }
    if u32::try_from(data.0 + data.1).is_err() {
        return bad("the partitions end past 2^32 sectors".into());
    }
    Ok((fw, data))
}

/// ipodpatcher's MBR sector for these partitions: zeros, then entries 0
/// (type 0, the firmware) and 1 (type 0x0b, the data), the type written as
/// a 32-bit word as put_int32le writes it, and 0x55aa
pub fn mbr_sector(sector: u32, fw: Span, data: Span) -> Vec<u8> {
    let mut s = vec![0u8; sector as usize];
    for (i, (kind, (start, size))) in [(0u32, fw), (0x0b, data)].into_iter().enumerate() {
        let p = 0x1be + i * 16;
        s[p + 4..p + 8].copy_from_slice(&kind.to_le_bytes());
        s[p + 8..p + 12].copy_from_slice(&(start as u32).to_le_bytes());
        s[p + 12..p + 16].copy_from_slice(&(size as u32).to_le_bytes());
    }
    s[0x1fe] = 0x55;
    s[0x1ff] = 0xaa;
    s
}

/// The disk as it reads after the new table, nothing else written: what the
/// bootloader's checks see
struct Converted<'a, D: SectorRead> {
    d: &'a mut D,
    head: &'a [u8],
}

impl<D: SectorRead> SectorRead for Converted<'_, D> {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> io::Result<()> {
        self.d.read_at(offset, buf)?;
        let end = offset + buf.len() as u64;
        let h = self.head.len() as u64;
        if offset < h {
            let n = (end.min(h) - offset) as usize;
            buf[..n].copy_from_slice(&self.head[offset as usize..offset as usize + n]);
        }
        Ok(())
    }
}

/// Reads what the conversion needs and decides it. Refuses (nothing written)
/// a disk of unknown size (its partitions couldn't be checked against its
/// end), a disk that isn't Mac-formatted, a map it doesn't know, a firmware
/// partition ipodpatcher can't read, or a model RockWheel doesn't run on.
pub fn plan(d: &mut impl SectorRead, sector: u32, disk_bytes: Option<u64>) -> Result<ConvertPlan, ConvertError> {
    if !(sector == 512 || sector == 2048) {
        return Err(ConvertError::Layout(format!("{sector}-byte sectors (ipodpatcher converts 512 and 2048)")));
    }
    if disk_bytes.is_none() {
        return Err(ConvertError::Layout("the disk's size is unknown".into()));
    }
    let ss = sector as u64;
    let map = read_map(d, sector)?;
    let (fw, data) = partitions(&map, disk_bytes.map(|b| b / ss))?;
    // ipodpatcher's own reading of the same disk: its partitions are these
    let layout = fwpart::read_layout(d, sector).map_err(|e| ConvertError::Layout(e.to_string()))?;
    if layout.scheme != Scheme::Apple
        || layout.partitions[0] != (fwpart::Partition { kind: 0, start: fw.0, size: fw.1 })
        || layout.partitions[1] != (fwpart::Partition { kind: fwpart::PARTTYPE_HFS, start: data.0, size: data.1 })
        || layout.partitions[2..].iter().any(|p| *p != fwpart::Partition::default())
    {
        return Err(ConvertError::Layout("ipodpatcher would read other partitions".into()));
    }
    let model = PatcherModel::from_fw_model(layout.osos().vers >> 8).ok_or(ConvertError::NotSupported)?;
    let fat = fat_params(sector, data.0, data.1)?;
    let head = read(d, 0, (fw.0 * ss) as usize)?;
    let data_head = read(d, data.0 * ss, DATA_HEAD.max(ss) as usize)?;
    let mut new_head = vec![0u8; head.len()];
    new_head[..sector as usize].copy_from_slice(&mbr_sector(sector, fw, data));
    Ok(ConvertPlan {
        sector,
        disk_bytes,
        map,
        fw_start: fw.0,
        fw_sectors: fw.1,
        data_start: data.0,
        data_sectors: data.1,
        model,
        head,
        data_head,
        new_head,
        fat,
    })
}

/// What the bootloader's write finds on the converted disk: Ready (a
/// bootloader RockWheel keeps is there) or NeedsBootloader, whose plan for
/// `boot` must then succeed; anything else refuses before anything is
/// written. Reads OSOS (5 to 7.5 MB) for its checksum.
pub fn follows(d: &mut impl SectorRead, p: &ConvertPlan, boot: Option<&BootFile>) -> Result<Readiness, ConvertError> {
    let mut v = Converted { d, head: &p.new_head };
    let info = diskinfo::read(&mut v, p.sector, p.disk_bytes).map_err(|e| ConvertError::Unusual(e.to_string()))?;
    if info.model != Some(p.model) {
        return Err(ConvertError::Unusual("the converted disk reads another model".into()));
    }
    match diskinfo::readiness(&info) {
        Readiness::Ready => Ok(Readiness::Ready),
        Readiness::NeedsBootloader => {
            if let Some(b) = boot {
                bootwrite::plan(&mut v, p.sector, p.disk_bytes, b, Policy::Replaceable).map_err(|e| match e {
                    bootwrite::BootError::OldFirmware { has, needs } => ConvertError::OldFirmware { has, needs },
                    e => ConvertError::Bootloader(e),
                })?;
            }
            Ok(Readiness::NeedsBootloader)
        }
        Readiness::OldFirmware { has, needs } => Err(ConvertError::OldFirmware { has, needs }),
        Readiness::NotSupported => Err(ConvertError::NotSupported),
        other => Err(ConvertError::Unusual(format!("{other:?}"))),
    }
}

/// What tells one HFS+ volume from another and doesn't change when it is
/// unmounted: of the volume header at 1024, its signature, creation date,
/// block size and count, and Finder info (with the volume's 64-bit
/// identifier). Its attributes, modification date, last-mounted version and
/// free count change on a mount and an unmount, which comes between the
/// check (the volume mounted) and the write.
pub fn volume_marks(data_head: &[u8]) -> Vec<u8> {
    let h = data_head.get(1024..1536).unwrap_or(&[]);
    let mut m = Vec::with_capacity(46);
    for r in [0..2, 16..20, 40..48, 80..112] {
        m.extend_from_slice(h.get(r).unwrap_or(&[]));
    }
    m
}

impl ConvertPlan {
    /// SHA-256 of what identifies the disk: the sector size, the disk's
    /// size, the map's sectors and the HFS+ volume's marks. The helper is
    /// given it, and writes only to a disk that reads the same.
    pub fn identity(&self) -> String {
        let mut b = b"rw-convert-1".to_vec();
        b.extend_from_slice(&self.sector.to_le_bytes());
        b.extend_from_slice(&self.disk_bytes.unwrap_or(0).to_le_bytes());
        b.extend_from_slice(&(self.head.len() as u64).to_le_bytes());
        b.extend_from_slice(&self.head);
        b.extend_from_slice(&volume_marks(&self.data_head));
        sha256_bytes(&b)
    }

    fn part_offset(&self) -> u64 {
        self.data_start * self.sector as u64
    }

    fn part_bytes(&self) -> u64 {
        self.data_sectors * self.sector as u64
    }

    /// The partition's byte ranges libutil's wipefs zeroes for newfs_msdos,
    /// outside the sectors newfs_msdos writes itself; relative to the
    /// partition, in its order (ascending)
    pub fn wipe_ranges(&self) -> Vec<(u64, u64)> {
        wipe_ranges(self.sector as u64, self.part_bytes(), self.fat.metadata_sectors() as u64)
    }

    /// Every write, in order, with the disk's offsets
    pub fn writes(&self) -> Vec<Write> {
        let ss = self.sector as u64;
        let base = self.part_offset();
        let meta = self.fat.metadata_sectors() as u64 * ss;
        let mut w = vec![
            Write { offset: 0, len: ss, what: "the MBR's sector (sector 0)", put_back: true },
            Write { offset: ss, len: self.head.len() as u64 - ss, what: "the rest of the Apple map, zeroed", put_back: true },
        ];
        for (o, l) in self.wipe_ranges() {
            w.push(Write { offset: base + o, len: l, what: "wipefs's zeros", put_back: false });
        }
        w.push(Write { offset: base, len: meta, what: "reserved sectors, both FATs and the root cluster (sector 0 zero)", put_back: false });
        w.push(Write { offset: base, len: ss, what: "the FAT32 boot sector, last", put_back: false });
        w
    }
}

/// wipefs_alloc's extents for a device of `total` bytes in blocks of `bps`
/// (ExtentManager: byte ranges to whole blocks, clamped, merged), less the
/// first `except` blocks (wipefs_except_blocks), as byte ranges
pub fn wipe_ranges(bps: u64, total: u64, except: u64) -> Vec<(u64, u64)> {
    let blocks = total.div_ceil(bps) as i64;
    let mut ext: Vec<(i64, i64)> = Vec::new();
    let mut add_blocks = |addr: i64, n: i64| {
        if addr > blocks || addr + n < 0 {
            return;
        }
        let (mut addr, mut n) = (addr, n);
        if addr < 0 {
            n += addr;
            addr = 0;
        }
        if addr + n > blocks {
            n = blocks - addr;
        }
        if n > 0 {
            ext.push((addr, addr + n));
        }
    };
    let t = total as i64;
    let b = bps as i64;
    // C's division truncates toward zero, as off_t's does
    let mut bytes = |off: i64, len: i64| {
        let addr = off / b;
        let last = (off + len - 1) / b;
        add_blocks(addr, last - addr + 1);
    };
    let mb2 = 2 * 1024 * 1024;
    let k32 = 32 * 1024;
    bytes(0, mb2);
    bytes(t - mb2, mb2);
    bytes(0, 1024 + 512);
    bytes(t - 1024, 1024);
    bytes(0, k32);
    bytes(0, k32);
    bytes(t - k32, k32);
    bytes(t / 2 - k32, 64 * 1024);
    bytes(k32, 14 * 1024);
    let last_block = blocks - 1;
    let mut udf: Vec<(i64, i64)> = vec![(256, 1), (512, 1), (last_block, 1), (last_block - 256, 1)];
    if b != 2048 {
        for (off, len) in [(256 * 2048, 2048), (512 * 2048, 2048), (t - 2048, 2048), (t - 256 * 2048, 2048)] {
            let addr = off / b;
            let last = (off + len - 1) / b;
            udf.push((addr, last - addr + 1));
        }
    }
    bytes(8192, 8192);
    bytes(0, 512 * 1024);
    bytes(t - 512 * 1024, 512 * 1024);
    bytes(0, 512 * 34);
    bytes(t - 512 * 33, 512 * 33);
    bytes(0, 512);
    bytes(t - 512, 512);
    for (a, n) in udf {
        add_blocks(a, n);
    }
    ext.sort();
    let mut merged: Vec<(i64, i64)> = Vec::new();
    for (s, e) in ext {
        match merged.last_mut() {
            // BeforeExtent is a strict `end < start`: touching extents merge
            Some(m) if s <= m.1 => m.1 = m.1.max(e),
            _ => merged.push((s, e)),
        }
    }
    let except = except as i64;
    merged
        .into_iter()
        .filter_map(|(s, e)| {
            let s = s.max(except);
            (s < e).then(|| ((s as u64) * bps, ((e - s) as u64) * bps))
        })
        .collect()
}

/// newfs_msdos's sector `lsn` of the file system (0 is the boot sector;
/// the format writes it last)
pub fn fat_sector(f: &FatParams, clock: &Clock, lsn: u32) -> Vec<u8> {
    let bps = f.bytes_per_sector as usize;
    let mut img = vec![0u8; bps];
    let dir = f.reserved + 2 * f.fat_sectors;
    let le16 = |v: &mut [u8], at: usize, x: u32| v[at..at + 2].copy_from_slice(&(x as u16).to_le_bytes());
    let le32 = |v: &mut [u8], at: usize, x: u32| v[at..at + 4].copy_from_slice(&x.to_le_bytes());
    if lsn == 0 || lsn == BACKUP_BOOT_SECTOR {
        // struct bs (11), bsbpb (25) at 11, bsxbpb (28) at 36, bsx (26) at 64
        img[0] = 0xeb;
        img[1] = 90 - 2;
        img[2] = 0x90;
        img[3..11].copy_from_slice(b"BSD  4.4");
        le16(&mut img, 11, f.bytes_per_sector);
        img[13] = f.per_cluster as u8;
        le16(&mut img, 14, f.reserved);
        img[16] = 2;
        // rde 0, sec 0 (FAT32), mid, spf 0
        img[21] = 0xf8;
        le16(&mut img, 24, f.per_track);
        le16(&mut img, 26, f.heads);
        le32(&mut img, 28, f.hidden);
        le32(&mut img, 32, f.total);
        le32(&mut img, 36, f.fat_sectors);
        // xflg 0, vers 0
        le32(&mut img, 44, 2);
        le16(&mut img, 48, INFO_SECTOR);
        le16(&mut img, 50, BACKUP_BOOT_SECTOR);
        img[64] = if f.hidden != 0 { 0x80 } else { 0 };
        img[66] = 0x29;
        le32(&mut img, 67, clock.volume_id());
        img[71..82].copy_from_slice(b"IPOD       ");
        img[82..90].copy_from_slice(b"FAT32   ");
        img[90..90 + BOOTCODE.len()].copy_from_slice(BOOTCODE);
        img[510] = 0x55;
        img[511] = 0xaa;
    } else if lsn == INFO_SECTOR || lsn == BACKUP_BOOT_SECTOR + INFO_SECTOR {
        le32(&mut img, 0, 0x4161_5252);
        le32(&mut img, 484, 0x6141_7272);
        le32(&mut img, 488, f.clusters - 1);
        le32(&mut img, 492, 3);
        img[510] = 0x55;
        img[511] = 0xaa;
    } else if lsn >= f.reserved && lsn < dir && (lsn - f.reserved).is_multiple_of(f.fat_sectors) {
        img[..12].copy_from_slice(&[0xf8, 0xff, 0xff, 0x0f, 0xff, 0xff, 0xff, 0x0f, 0xff, 0xff, 0xff, 0x0f]);
    } else if lsn == dir {
        img[..11].copy_from_slice(b"IPOD       ");
        img[11] = 0o50;
        le16(&mut img, 22, clock.dos_time() as u32);
        le16(&mut img, 24, clock.dos_date() as u32);
    }
    img
}

/// The format's bytes for `[from, from + len)` of the partition, sector 0
/// zero (it goes last, on its own)
fn fat_bytes(f: &FatParams, clock: &Clock, from: u64, len: usize) -> Vec<u8> {
    let bps = f.bytes_per_sector as u64;
    let mut out = vec![0u8; len];
    let first = from / bps;
    let last = (from + len as u64).div_ceil(bps);
    for lsn in first..last {
        let l = lsn as u32;
        let special = l == INFO_SECTOR
            || l == BACKUP_BOOT_SECTOR
            || l == BACKUP_BOOT_SECTOR + INFO_SECTOR
            || l == f.reserved
            || l == f.reserved + f.fat_sectors
            || l == f.reserved + 2 * f.fat_sectors;
        if !special {
            continue;
        }
        let s = fat_sector(f, clock, l);
        let at = (lsn * bps) as i64 - from as i64;
        for (i, b) in s.iter().enumerate() {
            let p = at + i as i64;
            if p >= 0 && (p as usize) < len {
                out[p as usize] = *b;
            }
        }
    }
    out
}

/// What went wrong during the write
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum WriteError {
    /// The disk isn't the one planned for, or no longer as it was: nothing
    /// was written
    NotTheSameDisk(String),
    /// The new table didn't take; the old one was written back and reads
    /// back, or reads back as it was when that write failed: the iPod is as
    /// it was, formatted for Mac
    TableRestored(String),
    /// The new table didn't take, and the old one couldn't be put back
    TableHalf(String),
    /// The table is new and the format failed: the iPod is erased
    Format(String),
}

impl fmt::Display for WriteError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            WriteError::NotTheSameDisk(e) => write!(f, "the disk isn't the one checked ({e}); nothing was written"),
            WriteError::TableRestored(e) => write!(f, "the new partition table didn't take ({e}); the disk has the old one as it was"),
            WriteError::TableHalf(e) => write!(f, "the new partition table didn't take, and the old one couldn't be put back: {e}"),
            WriteError::Format(e) => write!(f, "formatting failed after the new table: {e}"),
        }
    }
}

impl std::error::Error for WriteError {}

impl WriteError {
    /// The iPod's music is gone: the format had begun, or the table is neither
    pub fn erased(&self) -> bool {
        matches!(self, WriteError::Format(_) | WriteError::TableHalf(_))
    }
}

pub(crate) fn write_all_at(d: &mut impl SectorWrite, offset: u64, buf: &[u8]) -> io::Result<()> {
    let mut done = 0;
    while done < buf.len() {
        match d.write_at(offset + done as u64, &buf[done..]) {
            Ok(0) => return Err(io::Error::new(io::ErrorKind::WriteZero, "the disk took nothing")),
            Ok(n) => done += n,
            Err(e) if e.kind() == io::ErrorKind::Interrupted => {}
            Err(e) => return Err(e),
        }
    }
    Ok(())
}

/// The disk is still the one `p` was made from: its size and the map's
/// sectors, byte for byte, and the HFS+ volume's marks
pub fn same_disk(d: &mut impl SectorRead, p: &ConvertPlan, disk_bytes: Option<u64>) -> Result<(), String> {
    // a plan always has the size; the device must give it again
    let (Some(a), Some(b)) = (p.disk_bytes, disk_bytes) else {
        return Err("the disk's size is unknown".into());
    };
    if a != b {
        return Err(format!("the disk is {b} bytes, not {a}"));
    }
    let ss = p.sector as u64;
    let head = read(d, 0, p.head.len()).map_err(|e| e.to_string())?;
    if head != p.head {
        return Err("its partition map changed".into());
    }
    let dh = read(d, p.data_start * ss, p.data_head.len()).map_err(|e| e.to_string())?;
    if volume_marks(&dh) != volume_marks(&p.data_head) {
        return Err("its HFS+ volume changed".into());
    }
    Ok(())
}

/// The progress of [`write`]: bytes written and read back, of the total
pub type Progress<'a> = &'a mut dyn FnMut(u64, u64);

/// The bytes [`format`] writes and reads back, for its progress
pub fn format_bytes(f: &FatParams) -> u64 {
    let bps = f.bytes_per_sector as u64;
    let wiped: u64 = wipe_ranges(bps, f.partition_sectors as u64 * bps, f.metadata_sectors() as u64).iter().map(|w| w.1).sum();
    2 * (wiped + f.metadata_sectors() as u64 * bps + bps)
}

/// newfs_msdos's format of the partition at `base` bytes on `d`, in its
/// order: wipefs's zeros, the metadata with its sector 0 zero, the boot
/// sector last; then all of it read back. `tick` is told each chunk's bytes.
pub fn format(d: &mut impl SectorWrite, base: u64, f: &FatParams, clock: &Clock, tick: &mut dyn FnMut(u64)) -> Result<(), String> {
    let ss = f.bytes_per_sector as u64;
    let meta = f.metadata_sectors() as u64 * ss;
    let wipes = wipe_ranges(ss, f.partition_sectors as u64 * ss, f.metadata_sectors() as u64);
    let zeros = vec![0u8; CHUNK];
    let e = |e: io::Error| e.to_string();
    for &(o, l) in &wipes {
        let mut at = 0;
        while at < l {
            let n = (l - at).min(CHUNK as u64) as usize;
            write_all_at(d, base + o + at, &zeros[..n]).map_err(e)?;
            at += n as u64;
            tick(n as u64);
        }
    }
    let mut at = 0u64;
    while at < meta {
        let n = (meta - at).min(CHUNK as u64) as usize;
        write_all_at(d, base + at, &fat_bytes(f, clock, at, n)).map_err(e)?;
        at += n as u64;
        tick(n as u64);
    }
    write_all_at(d, base, &fat_sector(f, clock, 0)).map_err(e)?;
    tick(ss);
    d.sync().map_err(e)?;

    let mut buf = vec![0u8; CHUNK];
    for &(o, l) in &wipes {
        let mut at = 0;
        while at < l {
            let n = (l - at).min(CHUNK as u64) as usize;
            d.read_at(base + o + at, &mut buf[..n]).map_err(e)?;
            if buf[..n].iter().any(|&b| b != 0) {
                return Err(format!("the zeros at {:#x} read back differently", base + o + at));
            }
            at += n as u64;
            tick(n as u64);
        }
    }
    let mut at = 0u64;
    while at < meta {
        let n = (meta - at).min(CHUNK as u64) as usize;
        d.read_at(base + at, &mut buf[..n]).map_err(e)?;
        let mut want = fat_bytes(f, clock, at, n);
        if at == 0 {
            want[..ss as usize].copy_from_slice(&fat_sector(f, clock, 0));
        }
        if buf[..n] != want[..] {
            return Err(format!("the file system at {:#x} read back differently", base + at));
        }
        at += n as u64;
        tick(n as u64);
    }
    tick(ss);
    Ok(())
}

/// The conversion: the identity check, the table (read back, put back), the
/// format (read back). `disk_bytes`: the device's size now. Nothing is
/// written if the check fails.
pub fn write(d: &mut impl SectorWrite, p: &ConvertPlan, disk_bytes: Option<u64>, clock: &Clock, progress: Progress) -> Result<(), WriteError> {
    same_disk(d, p, disk_bytes).map_err(WriteError::NotTheSameDisk)?;
    let ss = p.sector as u64;
    let total = 2 * p.new_head.len() as u64 + format_bytes(&p.fat);

    // 1. the table: as ipodpatcher, sector 0 then the map's sectors
    let table = (|| -> io::Result<()> {
        write_all_at(d, 0, &p.new_head[..ss as usize])?;
        write_all_at(d, ss, &p.new_head[ss as usize..])?;
        d.sync()?;
        let mut back = vec![0u8; p.new_head.len()];
        d.read_at(0, &mut back)?;
        if back != p.new_head {
            return Err(io::Error::other("it read back differently"));
        }
        Ok(())
    })();
    if let Err(e) = table {
        let why = e.to_string();
        let put = (|| -> io::Result<()> {
            write_all_at(d, 0, &p.head)?;
            d.sync()?;
            let mut b = vec![0u8; p.head.len()];
            d.read_at(0, &mut b)?;
            if b != p.head {
                return Err(io::Error::other("the old map read back differently"));
            }
            Ok(())
        })();
        return Err(match put {
            Ok(()) => WriteError::TableRestored(why),
            // a write refused outright (the system's, a driver's) changed nothing
            Err(e2) => {
                let _ = d.sync();
                match read(d, 0, p.head.len()) {
                    Ok(now) if now == p.head => WriteError::TableRestored(format!("{why}; putting it back: {e2}; it read back as it was")),
                    _ => WriteError::TableHalf(format!("{why}; putting it back: {e2}")),
                }
            }
        });
    }
    let mut done = 2 * p.new_head.len() as u64;
    progress(done, total);

    // 2. the format
    format(d, p.part_offset(), &p.fat, clock, &mut |n| {
        done += n;
        progress(done.min(total), total);
    })
    .map_err(WriteError::Format)
}

/// Only the table, as ipodpatcher's --convert writes it (the oracle test's)
#[cfg(all(test, unix))]
pub(crate) fn write_table(d: &mut impl SectorWrite, p: &ConvertPlan) -> io::Result<()> {
    write_all_at(d, 0, &p.new_head)
}

#[cfg(test)]
pub(crate) mod tests;
#[cfg(all(test, unix))]
pub(crate) mod oracle;
