//! Apple's layout of the classic's window (SPEC C2 §2.2), as
//! ~/ipod-data/port-classic/tools/classic_fat32.py computes it: the window's
//! MBR with the FAT32 in entry 2 at block 63, T − 64 blocks long, and that
//! FAT32 as `newfs_msdos -F 32 -S 4096 -c 8 -r R -a F -o 63 -v IPOD` makes
//! it, its first FAT and its clusters on 4 MiB of the physical medium.

use super::BLOCK;
use crate::convert::{self, FatParams};
use std::fmt;

/// The window's physical block on the owner's 6.5G. It can't be seen in
/// Apple's disk mode; a wrong value costs only the 4 MiB alignment.
pub const W: u64 = 49_215;
/// The FAT32's first window block, and the blocks left after it
pub const START: u64 = 63;
const TAIL: u64 = 1;
const PER_4M: u64 = 4 * 1024 * 1024 / BLOCK as u64;
const CLUSTER_BLOCKS: u32 = 8;
/// The window MBR's entry the FAT32 takes (0x1CE)
const ENTRY: usize = 2;
const FAT32_TYPE: u8 = 0x0b;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum LayoutError {
    Block(u32),
    NotWhole(u64),
    TooSmall(u64),
    TooBig(u64),
    Fat(String),
}

impl fmt::Display for LayoutError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            LayoutError::Block(b) => write!(f, "the disk has {b}-byte blocks, not {BLOCK}"),
            LayoutError::NotWhole(b) => write!(f, "{b} bytes isn't a whole number of {BLOCK}-byte blocks"),
            LayoutError::TooSmall(t) => write!(f, "a window of {t} blocks is too small for FAT32"),
            LayoutError::TooBig(t) => write!(f, "a window of {t} blocks doesn't fit an MBR partition"),
            LayoutError::Fat(e) => f.write_str(e),
        }
    }
}

/// The window's size in blocks, for a disk of `bytes` in blocks of `block`
pub fn window(block: u32, bytes: u64) -> Result<u64, LayoutError> {
    if block != BLOCK {
        return Err(LayoutError::Block(block));
    }
    if !bytes.is_multiple_of(BLOCK as u64) {
        return Err(LayoutError::NotWhole(bytes));
    }
    Ok(bytes / BLOCK as u64)
}

/// §2.2's reserved sectors: the first FAT on 4 MiB of the medium
pub fn reserved(w: u64) -> u32 {
    let mut r = (PER_4M - (w + START) % PER_4M) % PER_4M;
    while r < 32 {
        r += PER_4M;
    }
    r as u32
}

/// The FAT32 for a window of `t` blocks at physical block `w`
pub fn fat(t: u64, w: u64) -> Result<FatParams, LayoutError> {
    if t <= START + TAIL {
        return Err(LayoutError::TooSmall(t));
    }
    let sectors = t - START - TAIL;
    let partition_sectors = u32::try_from(sectors).map_err(|_| LayoutError::TooBig(t))?;
    let res = reserved(w);
    let clusters = sectors / CLUSTER_BLOCKS as u64 + 2;
    let per_fat = (clusters * 4).div_ceil(BLOCK as u64).div_ceil(PER_4M / 2) * (PER_4M / 2);
    let fat_sectors = u32::try_from(per_fat).map_err(|_| LayoutError::TooBig(t))?;
    let (total, clusters) = convert::newfs_clusters(BLOCK, partition_sectors, CLUSTER_BLOCKS, res, fat_sectors).map_err(|e| match e {
        convert::ConvertError::Layout(s) if s.contains("too few") || s.contains("too small") => LayoutError::TooSmall(t),
        e => LayoutError::Fat(e.to_string()),
    })?;
    let (heads, per_track) = convert::newfs_geometry(sectors);
    Ok(FatParams {
        bytes_per_sector: BLOCK,
        hidden: START as u32,
        partition_sectors,
        per_cluster: CLUSTER_BLOCKS,
        reserved: res,
        fat_sectors,
        total,
        clusters,
        heads,
        per_track,
    })
}

/// newfs_msdos's command line for the same format, for the log
pub fn newfs_args(f: &FatParams) -> String {
    format!("newfs_msdos -F 32 -S {BLOCK} -c {} -r {} -a {} -o {} -v IPOD", f.per_cluster, f.reserved, f.fat_sectors, f.hidden)
}

/// A block's CHS in the 255-head, 63-sector geometry, or `far` past
/// cylinder 1023 (fdisk's FE FF FF; Apple's own MBR has FF FF FF)
fn chs(lba: u64, far: [u8; 3]) -> [u8; 3] {
    let (c, rem) = (lba / (255 * 63), lba % (255 * 63));
    let (h, s) = (rem / 63, rem % 63);
    if c > 1023 {
        return far;
    }
    [h as u8, (((c >> 2) & 0xc0) as u8) | (s as u8 + 1), (c & 0xff) as u8]
}

fn entry(boot: u8, ty: u8, start: u64, size: u64, far: [u8; 3]) -> [u8; 16] {
    let mut e = [0u8; 16];
    e[0] = boot;
    e[1..4].copy_from_slice(&chs(start, far));
    e[4] = ty;
    e[5..8].copy_from_slice(&chs(start + size - 1, far));
    e[8..12].copy_from_slice(&(start as u32).to_le_bytes());
    e[12..16].copy_from_slice(&(size as u32).to_le_bytes());
    e
}

/// Window block 0: the MBR, no boot code, entry 2 the FAT32, 55 AA, then
/// zeros to the block's end
pub fn window_mbr(t: u64) -> Vec<u8> {
    let mut b = vec![0u8; BLOCK as usize];
    let at = 0x1be + 16 * (ENTRY - 1);
    b[at..at + 16].copy_from_slice(&entry(0, FAT32_TYPE, START, t - START - TAIL, [0xfe, 0xff, 0xff]));
    b[510] = 0x55;
    b[511] = 0xaa;
    b
}

/// Apple's own MBR in physical block 0 (§1.2): entry 1 the FAT32 at W + 63,
/// entry 2 the firmware area (0x3F) from 63. For test images of the P view.
pub fn apple_mbr(t: u64, w: u64) -> [u8; 512] {
    let mut m = [0u8; 512];
    m[0x1be..0x1ce].copy_from_slice(&entry(0x80, 0x0c, w + START, t - START - TAIL, [0xff; 3]));
    m[0x1ce..0x1de].copy_from_slice(&entry(0, 0x3f, START, w - START, [0xff; 3]));
    m[510] = 0x55;
    m[511] = 0xaa;
    m
}

/// An MBR's four entries (type, start, size), or none without 55 AA
pub fn parse_mbr(sector: &[u8]) -> Option<[(u8, u32, u32); 4]> {
    if sector.len() < 512 || sector[510..512] != [0x55, 0xaa] {
        return None;
    }
    let mut out = [(0u8, 0u32, 0u32); 4];
    for (i, o) in out.iter_mut().enumerate() {
        let e = &sector[0x1be + 16 * i..0x1ce + 16 * i];
        *o = (e[4], u32::from_le_bytes(e[8..12].try_into().ok()?), u32::from_le_bytes(e[12..16].try_into().ok()?));
    }
    Some(out)
}

/// A FAT32 boot sector of 4096-byte sectors: the jump, 55 AA, the BPB's
/// sector size and "FAT32   " (what fat.c's mount checks first)
pub fn is_fat32_boot(b: &[u8]) -> bool {
    b.len() >= 512
        && matches!(b[0], 0xeb | 0xe9)
        && b[510..512] == [0x55, 0xaa]
        && u16::from_le_bytes([b[11], b[12]]) as u32 == BLOCK
        && &b[82..90] == b"FAT32   "
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::classic::tests::T;

    #[test]
    fn the_owner_s_numbers() {
        assert_eq!(reserved(W), 898);
        let f = fat(T, W).unwrap();
        assert_eq!((f.reserved, f.fat_sectors, f.per_cluster, f.hidden), (898, 4096, 8, 63));
        assert_eq!(f.partition_sectors as u64, T - 64);
        // ⌊(T − 64)/8⌋ + 2 for the FAT's size: 3,829,042
        assert_eq!((T - 64) / 8 + 2, 3_829_042);
        // the first FAT on physical 50,176 = 49 × 4 MiB, the data on 58,368 = 57 × 4 MiB
        assert_eq!(W + START + f.reserved as u64, 50_176);
        assert_eq!(W + START + f.reserved as u64 + 2 * f.fat_sectors as u64, 58_368);
        assert_eq!(newfs_args(&f), "newfs_msdos -F 32 -S 4096 -c 8 -r 898 -a 4096 -o 63 -v IPOD");
        // the clusters newfs counts: what is left after reserved and FATs
        assert_eq!(f.clusters as u64, (T - 64 - 898 - 2 * 4096) / 8);
    }

    #[test]
    fn reserved_for_other_windows() {
        for w in [0u64, 1, 961, 962, 1023, 49_215, 65_536, 1_000_000] {
            let r = reserved(w) as u64;
            assert!(r >= 32, "{w}");
            assert_eq!((w + START + r) % PER_4M, 0, "{w}");
            assert!(r < 32 + PER_4M);
        }
        assert_eq!(reserved(961), 1024, "0 would be below 32");
    }

    #[test]
    fn limits() {
        assert_eq!(window(512, T * 4096), Err(LayoutError::Block(512)));
        assert_eq!(window(4096, T * 4096 + 512), Err(LayoutError::NotWhole(T * 4096 + 512)));
        assert_eq!(window(4096, T * 4096), Ok(T));
        assert_eq!(fat(64, W), Err(LayoutError::TooSmall(64)));
        assert!(matches!(fat(0x1_0000_0000 + 64, W), Err(LayoutError::TooBig(_))));
        // the FAT32 minimum: 65,525 clusters
        let min = min_window(W);
        assert_eq!(fat(min, W).unwrap().clusters, 65_525);
        assert!(matches!(fat(min - 1, W), Err(LayoutError::TooSmall(_))));
    }

    /// The smallest window with 65,525 clusters at `w`
    pub(crate) fn min_window(w: u64) -> u64 {
        let mut t = 64 + 65_525 * 8;
        while fat(t, w).is_err() {
            t += 1;
        }
        t
    }

    #[test]
    fn the_window_mbr() {
        let b = window_mbr(T);
        assert_eq!(b.len(), 4096);
        assert_eq!(&b[0x1ce..0x1de], &[0, 1, 1, 0, 0x0b, 0xfe, 0xff, 0xff, 63, 0, 0, 0, 0x81, 0x69, 0xd3, 0x01]);
        assert!(b[..0x1ce].iter().all(|&x| x == 0));
        assert!(b[0x1de..510].iter().all(|&x| x == 0));
        assert!(b[512..].iter().all(|&x| x == 0));
        assert_eq!(parse_mbr(&b).unwrap()[1], (0x0b, 63, (T - 64) as u32));
        assert_eq!(parse_mbr(&b).unwrap()[0], (0, 0, 0));
        // a small window's CHS is real
        let small = window_mbr(100_000);
        assert_ne!(&small[0x1d3..0x1d6], &[0xfe, 0xff, 0xff]);
    }

    /// Apple's MBR as read on the owner's iPod (blocks-0-49215-49278-50239.bin:
    /// physical block 0 first), when RW_CLASSIC_BLOCKS names that file
    #[test]
    fn apple_s_mbr_is_the_one_read() {
        let m = apple_mbr(T, W);
        assert_eq!(parse_mbr(&m).unwrap()[0], (0x0c, 49_278, 30_632_321));
        assert_eq!(parse_mbr(&m).unwrap()[1], (0x3f, 63, 49_152));
        assert_eq!(&m[0x1be..0x1de], &[0x80, 0x11, 0x0d, 0x03, 0x0c, 0xff, 0xff, 0xff, 0x7e, 0xc0, 0x00, 0x00, 0x81, 0x69, 0xd3, 0x01, 0x00, 0x01, 0x01, 0x00, 0x3f, 0x10, 0x0c, 0x03, 0x3f, 0x00, 0x00, 0x00, 0x00, 0xc0, 0x00, 0x00]);
        let Ok(p) = std::env::var("RW_CLASSIC_BLOCKS") else { return };
        let b = std::fs::read(p).unwrap();
        assert_eq!(&b[..512], &m[..]);
    }
}
