//! The conversion on synthetic macpods: the map's checks, the plan, the
//! format's figures against install.sh's own arithmetic (run by bash), the
//! whole write on a sparse disk read back by the fatfs crate, the
//! bootloader's write after it, and faults at every step. Nothing here
//! touches a device: the disks are memory.

use super::*;
use crate::bootwrite::testimg::{bootloader, build, ipod_file_for, noise, Layout};
use std::collections::BTreeMap;
use std::io::{Read, Seek, SeekFrom};

const CH: u64 = 64 * 1024;

/// A disk of `size` bytes, its first bytes from `base`, the rest zeros until
/// written; written in 64 KB chunks kept in memory. Every write is logged.
pub(crate) struct Sparse {
    pub size: u64,
    base: Vec<u8>,
    chunks: BTreeMap<u64, Vec<u8>>,
    pub log: Vec<(u64, u64)>,
}

impl Sparse {
    pub fn new(base: Vec<u8>, size: u64) -> Sparse {
        assert!(base.len() as u64 <= size);
        Sparse { size, base, chunks: BTreeMap::new(), log: Vec::new() }
    }

    fn byte_at_base(&self, at: u64) -> u8 {
        self.base.get(at as usize).copied().unwrap_or(0)
    }

    pub fn bytes(&self, offset: u64, len: usize) -> Vec<u8> {
        let mut out = vec![0u8; len];
        for (i, o) in out.iter_mut().enumerate() {
            let at = offset + i as u64;
            *o = match self.chunks.get(&(at / CH)) {
                Some(c) => c[(at % CH) as usize],
                None => self.byte_at_base(at),
            };
        }
        out
    }
}

impl SectorRead for Sparse {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> io::Result<()> {
        if offset + buf.len() as u64 > self.size {
            return Err(io::Error::new(io::ErrorKind::UnexpectedEof, "past the end"));
        }
        // whole chunks at a time: the format reads back tens of MB
        let mut done = 0usize;
        while done < buf.len() {
            let at = offset + done as u64;
            let ci = at / CH;
            let within = (at % CH) as usize;
            let n = (CH as usize - within).min(buf.len() - done);
            match self.chunks.get(&ci) {
                Some(c) => buf[done..done + n].copy_from_slice(&c[within..within + n]),
                None => {
                    for (i, b) in buf[done..done + n].iter_mut().enumerate() {
                        *b = self.byte_at_base(at + i as u64);
                    }
                }
            }
            done += n;
        }
        Ok(())
    }
}

impl SectorWrite for Sparse {
    fn write_at(&mut self, offset: u64, buf: &[u8]) -> io::Result<usize> {
        if offset + buf.len() as u64 > self.size {
            return Err(io::Error::new(io::ErrorKind::UnexpectedEof, "past the end"));
        }
        self.log.push((offset, buf.len() as u64));
        let mut done = 0usize;
        while done < buf.len() {
            let at = offset + done as u64;
            let ci = at / CH;
            let within = (at % CH) as usize;
            let n = (CH as usize - within).min(buf.len() - done);
            if !self.chunks.contains_key(&ci) {
                let start = ci * CH;
                let c: Vec<u8> = (0..CH).map(|i| self.byte_at_base(start + i)).collect();
                self.chunks.insert(ci, c);
            }
            self.chunks.get_mut(&ci).unwrap()[within..within + n].copy_from_slice(&buf[done..done + n]);
            done += n;
        }
        Ok(buf.len())
    }
    fn sync(&mut self) -> io::Result<()> {
        Ok(())
    }
}

/// The music partition as a std file for the fatfs crate
pub(crate) struct Part<'a> {
    pub d: &'a mut Sparse,
    pub base: u64,
    pub len: u64,
    pub pos: u64,
}

impl Read for Part<'_> {
    fn read(&mut self, buf: &mut [u8]) -> io::Result<usize> {
        let n = (buf.len() as u64).min(self.len - self.pos) as usize;
        self.d.read_at(self.base + self.pos, &mut buf[..n])?;
        self.pos += n as u64;
        Ok(n)
    }
}

impl std::io::Write for Part<'_> {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        let n = (buf.len() as u64).min(self.len - self.pos) as usize;
        self.d.write_at(self.base + self.pos, &buf[..n])?;
        self.pos += n as u64;
        Ok(n)
    }
    fn flush(&mut self) -> io::Result<()> {
        Ok(())
    }
}

impl Seek for Part<'_> {
    fn seek(&mut self, p: SeekFrom) -> io::Result<u64> {
        self.pos = match p {
            SeekFrom::Start(n) => n,
            SeekFrom::End(n) => (self.len as i64 + n) as u64,
            SeekFrom::Current(n) => (self.pos as i64 + n) as u64,
        };
        Ok(self.pos)
    }
}

/// A macpod as Finder lays one out (the owner's 2048-byte Video, read from
/// his disk before its conversion: the map at block 1 for 62 blocks, the
/// firmware at 63, one free block, the HFS+ partition to 8 blocks before the
/// end): a driver descriptor, the map's entries, the firmware partition of
/// `l`, and an HFS+ volume header at the data partition's 1024
pub(crate) struct Mac {
    pub entries: Vec<(&'static str, u64, u64)>,
    pub disk_sectors: u64,
    pub data: (u64, u64),
}

pub(crate) fn finder(l: &Layout, disk_sectors: u64) -> Mac {
    let fw = (l.fw_lba as u64, l.fw_sectors as u64);
    let data_start = fw.0 + fw.1 + 1;
    let data = (data_start, disk_sectors - 8 - data_start);
    Mac { entries: vec![("Apple_partition_map", 1, 62), ("Apple_MDFW", fw.0, fw.1), ("Apple_HFS", data.0, data.1)], disk_sectors, data }
}

/// The head of the disk: everything up to 16 sectors into the data
/// partition (the rest of the disk reads as zeros)
pub(crate) fn macpod_head(l: &Layout, m: &Mac, seed: u64) -> Vec<u8> {
    let ss = l.sector as usize;
    let mut img = build(l, None, seed);
    let end = (m.data.0 as usize + 16) * ss;
    if img.len() < end {
        img.resize(end, 0);
    }
    // what build wrote outside the firmware partition: the MBR and a FAT boot
    for b in &mut img[..l.fw_start()] {
        *b = 0;
    }
    let fw_end = (l.fw_lba + l.fw_sectors) as usize * ss;
    for b in &mut img[fw_end..] {
        *b = 0;
    }
    img[0..2].copy_from_slice(b"ER");
    img[2..4].copy_from_slice(&(l.sector as u16).to_be_bytes());
    img[4..8].copy_from_slice(&(m.disk_sectors as u32).to_be_bytes());
    let n = m.entries.len() as u32;
    for (i, (name, start, size)) in m.entries.iter().enumerate() {
        let e = (i + 1) * ss;
        img[e..e + 2].copy_from_slice(b"PM");
        img[e + 4..e + 8].copy_from_slice(&n.to_be_bytes());
        img[e + 8..e + 12].copy_from_slice(&(*start as u32).to_be_bytes());
        img[e + 12..e + 16].copy_from_slice(&(*size as u32).to_be_bytes());
        let label: &[u8] = match *name {
            "Apple_partition_map" => b"partition map",
            "Apple_MDFW" => b"firmware",
            _ => b"disk",
        };
        img[e + 16..e + 16 + label.len()].copy_from_slice(label);
        img[e + 48..e + 48 + name.len()].copy_from_slice(name.as_bytes());
        img[e + 84..e + 88].copy_from_slice(&(*size as u32).to_be_bytes());
    }
    // an HFS+ volume header: its signature, then a used volume's bytes
    let d = m.data.0 as usize * ss;
    img[d + 1024..d + 1026].copy_from_slice(b"H+");
    img[d + 1026..d + 4096].copy_from_slice(&noise(4096 - 1026, seed ^ 0x4846));
    img
}

pub(crate) fn disk(l: &Layout, m: &Mac, seed: u64) -> Sparse {
    Sparse::new(macpod_head(l, m, seed), m.disk_sectors * l.sector as u64)
}

/// The three layouts: the 30 GB Video's 512-byte sectors, the owner's
/// 2048-byte Video at 80 GB, the photo at 30 GB
pub(crate) fn video512() -> (Layout, Mac) {
    let l = Layout::sector512(0x61c000, 0);
    let m = finder(&l, 58_605_120);
    (l, m)
}

pub(crate) fn video2048() -> (Layout, Mac) {
    let l = Layout::owner(0x736000 - 1000, 0);
    let m = finder(&l, 156_301_488 / 4);
    (l, m)
}

pub(crate) fn photo() -> (Layout, Mac) {
    let l = Layout::photo(0x4cbff8, 0, 0x4d0600);
    let m = finder(&l, 58_605_120);
    (l, m)
}

/// The plan with the disk's size, as the device gives it
fn plan_sized(d: &mut Sparse, sector: u32) -> Result<ConvertPlan, ConvertError> {
    let size = Some(d.size);
    plan(d, sector, size)
}

fn clock() -> Clock {
    Clock::utc(1_795_000_000, 123_456)
}

fn boot_for(model: PatcherModel) -> BootFile {
    bootwrite::parse_ipod_file(&ipod_file_for(model, &bootloader(51_988, 7))).unwrap()
}

#[test]
fn the_word() {
    assert!(confirmed("ERASE"));
    assert!(confirmed("  ERASE \n"));
    for no in ["erase", "Erase", "ERASED", "E R A S E", "", "СТЕРЕТЬ", "ERASE ERASE"] {
        assert!(!confirmed(no), "{no:?}");
    }
}

/// install.sh's format_data, its lines as they are there (block, offset and
/// size from diskutil), run by bash
#[cfg(unix)]
fn bash_args(block: u64, off: u64, size: u64) -> (u64, u64, u64) {
    let script = r#"
    block=$1; off=$2; size=$3
    per4m=$((4194304 / block))
    off=$((off / block))
    reserved=$(( (per4m - off % per4m) % per4m ))
    while [ "$reserved" -lt 32 ]; do reserved=$((reserved + per4m)); done
    cluster=$((32768 / block))
    clusters=$((size / 32768 + 2))
    fat=$(( (clusters * 4 + block - 1) / block ))
    fatunit=$((per4m / 2))
    fat=$(( (fat + fatunit - 1) / fatunit * fatunit ))
    echo "$cluster $reserved $fat"
    "#;
    let out = std::process::Command::new("bash")
        .args(["-c", script, "format_data"])
        .args([block.to_string(), off.to_string(), size.to_string()])
        .output()
        .unwrap();
    let s = String::from_utf8(out.stdout).unwrap();
    let v: Vec<u64> = s.split_whitespace().map(|x| x.parse().unwrap()).collect();
    (v[0], v[1], v[2])
}

/// The sizes of the tests: the photo at 30 GB, the Video at 30, 60 and 80 GB
/// with 512- and 2048-byte sectors, the owner's 256 GB card, and odd ones
#[cfg(unix)]
pub(crate) fn sizes() -> Vec<(&'static str, u32, u64, u64)> {
    // (name, sector, data start, data sectors)
    vec![
        ("photo-30", 512, 80_390, 58_605_120 - 8 - 80_390),
        ("video-30-512", 512, 41_024, 58_605_120 - 8 - 41_024),
        ("video-60-512", 512, 160_651, 117_210_240 - 160_651),
        ("video-80-512", 512, 160_651, 156_301_488 - 160_651),
        ("video-30-2048", 2048, 20_096, 58_605_120 / 4 - 8 - 20_096),
        ("video-60-2048", 2048, 40_164, 117_210_240 / 4 - 40_164),
        ("video-80-2048", 2048, 40_164, 156_301_488 / 4 - 40_164),
        ("owner-256-2048", 2048, 0x14040, 0x0774_bfb8),
        ("odd-512", 512, 4_194_303, 9_999_991),
        ("odd-2048", 2048, 1_048_577, 3_333_331),
    ]
}

#[cfg(unix)]
#[test]
fn format_figures_are_install_shs() {
    for (name, ss, start, n) in sizes() {
        let ours = install_sh_args(ss as u64, start * ss as u64, n * ss as u64);
        assert_eq!(ours, bash_args(ss as u64, start * ss as u64, n * ss as u64), "{name}");
        let f = fat_params(ss, start, n).unwrap();
        assert_eq!((f.per_cluster as u64, f.reserved as u64, f.fat_sectors as u64), ours, "{name}");
        // 32 KB clusters; the first FAT and the clusters on 4 MiB
        assert_eq!(f.per_cluster * ss, 32768, "{name}");
        let mib4 = 4 << 20;
        assert_eq!((start + f.reserved as u64) * ss as u64 % mib4, 0, "{name}: FAT 1");
        // install.sh rounds a FAT to 2 MiB: the second one is on 2 MiB when
        // the first is an odd number of them, and the clusters always on 4
        assert_eq!((start + (f.reserved + f.fat_sectors) as u64) * ss as u64 % (mib4 / 2), 0, "{name}: FAT 2");
        assert_eq!((start + (f.reserved + 2 * f.fat_sectors) as u64) * ss as u64 % mib4, 0, "{name}: clusters");
        // the FAT holds every cluster, so newfs_msdos takes the whole partition
        assert_eq!(f.total as u64, n, "{name}");
        assert!(f.clusters as u64 * 4 + 8 <= f.fat_sectors as u64 * ss as u64, "{name}");
    }
    // the owner's card, as he formatted it by hand on 2026-10-29
    let f = fat_params(2048, 0x14040, 0x0774_bfb8).unwrap();
    assert_eq!(f.newfs_args(), "newfs_msdos -F 32 -c 16 -r 1984 -a 15360 -v IPOD");
}

/// Without the disk's size its partitions can't be held to its end: no plan
#[test]
fn no_plan_without_the_disk_s_size() {
    for (l, m) in [video512(), video2048(), photo()] {
        let mut d = disk(&l, &m, 60);
        assert!(matches!(plan(&mut d, l.sector, None), Err(ConvertError::Layout(_))));
        assert!(plan_sized(&mut d, l.sector).is_ok());
    }
    // the reviewer's probe: an HFS+ partition 16 MiB past the disk's end is
    // refused with the size known, and nothing is planned without it
    let (l, base) = video512();
    let m = Mac { entries: vec![base.entries[0], base.entries[1], ("Apple_HFS", base.data.0, base.data.1 + 32768)], ..base };
    let mut d = disk(&l, &m, 61);
    assert!(matches!(plan_sized(&mut d, 512), Err(ConvertError::Layout(_))));
    assert!(matches!(plan(&mut d, 512, None), Err(ConvertError::Layout(_))));
}

/// Where newfs_msdos would shrink the file system (a FAT too small for the
/// clusters, more clusters than FAT32 has), this refuses
#[test]
fn no_shrunk_file_system() {
    // install.sh's FAT for 58 M sectors is 8192; half of it can't hold them
    assert!(newfs_clusters(512, 58_564_088, 64, 8128, 8192).is_ok());
    assert!(matches!(newfs_clusters(512, 58_564_088, 64, 8128, 4096), Err(ConvertError::Layout(_))));
    // a FAT that holds them, but more than FAT32's 0x0ffffff4 clusters
    let (res, bspf) = (32, 2_200_000);
    let fits = res + 2 * bspf + 0x0fff_fff4;
    assert_eq!(newfs_clusters(512, fits, 1, res, bspf), Ok((fits, 0x0fff_fff4)));
    let e = newfs_clusters(512, fits + 1, 1, res, bspf).unwrap_err();
    assert!(matches!(&e, ConvertError::Layout(m) if m.contains("too many")), "{e}");
}

#[test]
fn fat32_limits() {
    // under 2 GB of 32 KB clusters: too few for FAT32
    assert!(matches!(fat_params(512, 2048, 4_000_000), Err(ConvertError::Layout(_))));
    assert!(fat_params(512, 2048, 4_300_000).is_ok());
    assert!(matches!(fat_params(4096, 2048, 4_300_000), Err(ConvertError::Layout(_))));
    assert!(matches!(fat_params(512, 1 << 33, 4_300_000), Err(ConvertError::Layout(_))));
}

#[test]
fn the_clock_as_newfs_msdos_takes_it() {
    let c = Clock::utc(1_795_000_000, 123_456);
    // 2026-11-18 11:06:40 UTC
    assert_eq!((c.year, c.month, c.day, c.hour, c.minute, c.second), (2026, 11, 18, 11, 6, 40));
    let a = (11u32 << 8 | 18) + (40 << 8 | 12345);
    assert_eq!(c.volume_id(), a << 16 | (2026 + (11 << 8 | 6)));
    // what Apple's newfs_msdos wrote at that time (TZ=UTC): 0x434b12f0
    assert_eq!(c.volume_id(), 0x434b_12f0);
    assert_eq!(Clock::utc(0, 0).year, 1970);
    assert_eq!(Clock::utc(951_782_400, 0), Clock { year: 2000, month: 2, day: 29, hour: 0, minute: 0, second: 0, micros: 0 });
}

#[test]
fn plans_each_layout() {
    for (name, (l, m)) in [("video512", video512()), ("video2048", video2048()), ("photo", photo())] {
        let mut d = disk(&l, &m, 1);
        let bytes = Some(d.size);
        let p = plan(&mut d, l.sector, bytes).unwrap_or_else(|e| panic!("{name}: {e}"));
        assert_eq!((p.fw_start, p.fw_sectors), (l.fw_lba as u64, l.fw_sectors as u64), "{name}");
        assert_eq!((p.data_start, p.data_sectors), m.data, "{name}");
        assert_eq!(p.head.len(), l.fw_start(), "{name}");
        assert_eq!(p.model, if name == "photo" { PatcherModel::Photo } else { PatcherModel::Video });
        // the MBR: entries 0 and 1, 0x55aa, nothing else in sector 0
        let s0 = &p.new_head[..l.sector as usize];
        assert_eq!(&s0[0x1be + 4..0x1be + 16], &[0, 0, 0, 0, l.fw_lba as u8, (l.fw_lba >> 8) as u8, 0, 0, l.fw_sectors as u8, (l.fw_sectors >> 8) as u8, (l.fw_sectors >> 16) as u8, 0][..]);
        assert_eq!(s0[0x1ce + 4], 0x0b);
        assert_eq!(u32::from_le_bytes(s0[0x1ce + 8..0x1ce + 12].try_into().unwrap()) as u64, m.data.0);
        assert_eq!(u32::from_le_bytes(s0[0x1ce + 12..0x1ce + 16].try_into().unwrap()) as u64, m.data.1);
        assert_eq!(&s0[0x1fe..0x200], &[0x55, 0xaa]);
        assert!(s0[..0x1be].iter().all(|&b| b == 0) && s0[0x1de..0x1fe].iter().all(|&b| b == 0));
        assert!(p.new_head[l.sector as usize..].iter().all(|&b| b == 0));
        // the bootloader would follow
        let boot = boot_for(p.model);
        assert_eq!(follows(&mut d, &p, Some(&boot)), Ok(Readiness::NeedsBootloader), "{name}");
        assert!(d.log.is_empty(), "{name}: planning wrote");
    }
}

#[test]
fn the_maps_it_takes_and_refuses() {
    let (l, base) = video2048();
    let try_map = |entries: Vec<(&'static str, u64, u64)>| {
        let m = Mac { entries, disk_sectors: base.disk_sectors, data: base.data };
        let mut d = disk(&l, &m, 2);
        let size = Some(d.size);
        plan(&mut d, l.sector, size).map(|p| (p.fw_start, p.data_start, p.data_sectors))
    };
    let (fw, data) = ((l.fw_lba as u64, l.fw_sectors as u64), base.data);
    // Finder's, with free space between and after
    assert!(try_map(base.entries.clone()).is_ok());
    let mut free = base.entries.clone();
    free.insert(2, ("Apple_Free", fw.0 + fw.1, 1));
    free.push(("Apple_Free", data.0 + data.1, 8));
    assert_eq!(try_map(free), Ok((fw.0, data.0, data.1)));
    // refused: another kind of partition, a second HFS+, HFSX, the order, overlap, past the end
    let with = |i: usize, e: (&'static str, u64, u64)| {
        let mut v = base.entries.clone();
        v.insert(i, e);
        v
    };
    for (why, entries) in [
        ("driver", with(1, ("Apple_Driver43", 1, 1))),
        ("second HFS", with(3, ("Apple_HFS", data.0 + data.1, 4))),
        ("second MDFW", with(2, ("Apple_MDFW", fw.0 + fw.1, 1))),
        ("HFSX", vec![base.entries[0], base.entries[1], ("Apple_HFSX", data.0, data.1)]),
        ("HFS first", vec![base.entries[0], base.entries[2], base.entries[1]]),
        ("no map entry at 1", vec![("Apple_partition_map", 2, 62), base.entries[1], base.entries[2]]),
        ("map over the firmware", vec![("Apple_partition_map", 1, 63 + 5), base.entries[1], base.entries[2]]),
        ("overlap", vec![base.entries[0], base.entries[1], ("Apple_HFS", fw.0 + 10, data.1)]),
        ("past the end", vec![base.entries[0], base.entries[1], ("Apple_HFS", data.0, data.1 + 9)]),
        ("no firmware", vec![base.entries[0], base.entries[2]]),
    ] {
        assert!(matches!(try_map(entries), Err(ConvertError::Layout(_))), "{why}");
    }

    // the map's blocks not the disk's sectors; a winpod; a count the map doesn't hold
    let m = finder(&l, base.disk_sectors);
    let mut img = macpod_head(&l, &m, 3);
    img[2..4].copy_from_slice(&512u16.to_be_bytes());
    let mut d = Sparse::new(img, m.disk_sectors * 2048);
    assert!(matches!(plan_sized(&mut d, 2048), Err(ConvertError::Layout(_))));
    let mut d = Sparse::new(build(&l, None, 3), m.disk_sectors * 2048);
    assert_eq!(plan_sized(&mut d, 2048).unwrap_err(), ConvertError::NotMacFormatted);
    let mut img = macpod_head(&l, &m, 3);
    img[2048 + 4..2048 + 8].copy_from_slice(&5u32.to_be_bytes());
    let mut d = Sparse::new(img, m.disk_sectors * 2048);
    assert!(matches!(plan_sized(&mut d, 2048), Err(ConvertError::Layout(_))));
    // a sector size ipodpatcher doesn't convert
    let mut d = disk(&l, &m, 3);
    assert!(matches!(plan_sized(&mut d, 4096), Err(ConvertError::Layout(_))));
}

#[test]
fn the_firmware_must_take_the_bootloader() {
    // the photo's Apple 1.0: refused before anything is written
    let (mut l, _) = photo();
    l.images[0].vers = 0x60 << 8;
    l.images[1].vers = 0x60 << 8;
    let m = finder(&l, 58_605_120);
    let mut d = disk(&l, &m, 4);
    let p = plan_sized(&mut d, 512).unwrap();
    assert_eq!(follows(&mut d, &p, Some(&boot_for(PatcherModel::Photo))), Err(ConvertError::OldFirmware { has: "1.0".into(), needs: "1.2.1".into() }));
    // a Nano's firmware: not converted at all
    let (mut l, _) = video512();
    l.images[0].vers = 0x62 << 8;
    let m = finder(&l, 58_605_120);
    let mut d = disk(&l, &m, 5);
    assert_eq!(plan_sized(&mut d, 512).unwrap_err(), ConvertError::NotSupported);
    // OSOS's checksum not its bytes'
    let (l, m) = video512();
    let mut img = macpod_head(&l, &m, 6);
    let dir = l.fw_start() + 0x4200;
    img[dir + 28] ^= 1;
    let mut d = Sparse::new(img, m.disk_sectors * 512);
    let p = plan_sized(&mut d, 512).unwrap();
    assert!(matches!(follows(&mut d, &p, Some(&boot_for(PatcherModel::Video))), Err(ConvertError::Unusual(_))));
    // a bootloader there that RockWheel keeps (one it doesn't know): after
    // the conversion the iPod is Ready, and a first install writes none
    let len = 51_988u32;
    let l = Layout::photo(0x523600 + len, 0x523600, 0x534000);
    let m = finder(&l, 58_605_120);
    let with_boot = build(&l, Some(&bootloader(len as usize, 401)), 8);
    let mut head = macpod_head(&l, &m, 8);
    let fw = l.fw_start()..(l.fw_lba + l.fw_sectors) as usize * 512;
    head[fw.clone()].copy_from_slice(&with_boot[fw]);
    let mut d = Sparse::new(head, m.disk_sectors * 512);
    let p = plan_sized(&mut d, 512).unwrap();
    assert_eq!(follows(&mut d, &p, Some(&boot_for(PatcherModel::Photo))), Ok(Readiness::Ready));
}

/// The FAT32 the conversion leaves, read by the fatfs crate: its label, an
/// empty root, its free space, a file written and read back
fn check_fat(d: &mut Sparse, p: &ConvertPlan) {
    let base = p.data_start * p.sector as u64;
    let len = p.data_sectors * p.sector as u64;
    let part = Part { d, base, len, pos: 0 };
    let fs = fatfs::FileSystem::new(part, fatfs::FsOptions::new()).unwrap();
    assert_eq!(fs.fat_type(), fatfs::FatType::Fat32);
    assert_eq!(fs.volume_label(), "IPOD");
    assert_eq!(fs.root_dir().iter().filter(|e| e.is_ok()).count(), 0);
    let st = fs.stats().unwrap();
    assert_eq!(st.cluster_size(), 32768);
    assert_eq!(st.total_clusters(), p.fat.clusters);
    assert_eq!(st.free_clusters(), p.fat.clusters - 1);
    {
        let mut f = fs.root_dir().create_file("rockbox.ipod").unwrap();
        std::io::Write::write_all(&mut f, &noise(100_000, 9)).unwrap();
    }
    let mut back = Vec::new();
    fs.root_dir().open_file("rockbox.ipod").unwrap().read_to_end(&mut back).unwrap();
    assert_eq!(back, noise(100_000, 9));
}

#[test]
fn converts_and_the_bootloader_follows() {
    for (name, (l, m)) in [("video512", video512()), ("video2048", video2048()), ("photo", photo())] {
        let mut d = disk(&l, &m, 10);
        let fw_before = d.bytes(l.fw_start() as u64, (l.fw_sectors * l.sector) as usize);
        let size = Some(d.size);
        let p = plan(&mut d, l.sector, size).unwrap();
        let mut seen = 0;
        write(&mut d, &p, size, &clock(), &mut |done, total| {
            assert!(done <= total);
            seen = done;
        })
        .unwrap_or_else(|e| panic!("{name}: {e}"));
        assert!(seen > 0);
        // a winpod now, its firmware partition untouched
        let info = diskinfo::read(&mut d, l.sector, size).unwrap();
        assert_eq!(info.scheme, Scheme::Dos, "{name}");
        assert_eq!(diskinfo::readiness(&info), Readiness::NeedsBootloader, "{name}");
        assert_eq!(d.bytes(l.fw_start() as u64, (l.fw_sectors * l.sector) as usize), fw_before, "{name}");
        let (_, parts) = fwpart::read_partitions(&mut d, l.sector).unwrap();
        assert_eq!(parts[1], fwpart::Partition { kind: 0x0b, start: m.data.0, size: m.data.1 });
        // what it wrote, and only that, in that order
        let want: Vec<(u64, u64)> = p.writes().iter().map(|w| (w.offset, w.len)).collect();
        let mut got: Vec<(u64, u64)> = Vec::new();
        for &(o, n) in &d.log {
            match got.last_mut() {
                Some(g) if g.0 + g.1 == o && !want.contains(&(g.0, g.1)) => g.1 += n,
                _ => got.push((o, n)),
            }
        }
        assert_eq!(got, want, "{name}");
        check_fat(&mut d, &p);
        // then the bootloader's write, as a first install makes it
        let boot = boot_for(p.model);
        let bp = bootwrite::plan(&mut d, l.sector, size, &boot, Policy::Replaceable).unwrap();
        let dir = crate::testvol::scratch(&format!("convert-boot-{name}"));
        let k = bootwrite::keep(&bp, &dir).unwrap();
        bootwrite::write(&mut d, &bp, size, &k).unwrap();
        let info = diskinfo::read(&mut d, l.sector, size).unwrap();
        assert_eq!(diskinfo::readiness(&info), Readiness::Ready, "{name}");
        std::fs::remove_dir_all(&dir).unwrap();
        // the volume's serial number is the format's
        assert_eq!(bp.volume_serial(), Some(clock().volume_id()));
    }
}

/// A disk that fails as told: a write that errors (`fail`), a write whose
/// first byte is flipped (`garble`), a cut after which nothing is written
/// or read (`cut`), each counted in write calls; writes that take half
/// (`short`); reads that fail once anything was written (`bad_reads`)
struct Faulty {
    d: Sparse,
    calls: usize,
    fail: Option<usize>,
    garble: Option<usize>,
    cut: Option<usize>,
    /// writes from this one on are refused, reads still answer
    refuse_from: Option<usize>,
    short: bool,
    bad_reads: bool,
    syncs: usize,
}

impl Faulty {
    fn new(d: Sparse) -> Faulty {
        Faulty { d, calls: 0, fail: None, garble: None, cut: None, refuse_from: None, short: false, bad_reads: false, syncs: 0 }
    }
    fn cut_now(&self) -> bool {
        self.cut.is_some_and(|c| self.calls > c)
    }
}

impl SectorRead for Faulty {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> io::Result<()> {
        if self.cut_now() || (self.bad_reads && self.calls > 0) {
            return Err(io::Error::other("the cable is out"));
        }
        self.d.read_at(offset, buf)
    }
}

impl SectorWrite for Faulty {
    fn write_at(&mut self, offset: u64, buf: &[u8]) -> io::Result<usize> {
        let n = self.calls;
        self.calls += 1;
        if self.cut.is_some_and(|c| n >= c) {
            return Err(io::Error::other("the cable is out"));
        }
        if self.fail == Some(n) || self.refuse_from.is_some_and(|k| n >= k) {
            return Err(io::Error::other("I/O error"));
        }
        let take = if self.short && buf.len() > 512 { buf.len() / 2 / 512 * 512 } else { buf.len() };
        if self.garble == Some(n) {
            let mut b = buf[..take].to_vec();
            b[0] ^= 0xff;
            return self.d.write_at(offset, &b);
        }
        self.d.write_at(offset, &buf[..take])
    }
    fn sync(&mut self) -> io::Result<()> {
        self.syncs += 1;
        if self.cut_now() {
            return Err(io::Error::other("the cable is out"));
        }
        Ok(())
    }
}

/// The number of writes a clean conversion makes
fn g_calls_of(p: &ConvertPlan) -> usize {
    let (mut g, _, _) = faulty(23);
    run(&mut g, p).unwrap();
    g.calls
}

fn faulty(seed: u64) -> (Faulty, ConvertPlan, Vec<u8>) {
    let (l, m) = photo();
    let mut d = disk(&l, &m, seed);
    let size = Some(d.size);
    let p = plan(&mut d, 512, size).unwrap();
    let before = d.bytes(0, (m.data.0 as usize + 16) * 512);
    (Faulty::new(d), p, before)
}

fn run(f: &mut Faulty, p: &ConvertPlan) -> Result<(), WriteError> {
    let size = Some(f.d.size);
    write(f, p, size, &clock(), &mut |_, _| {})
}

#[test]
fn nothing_is_written_to_another_disk() {
    let (mut f, p, before) = faulty(20);
    // another size
    assert!(matches!(write(&mut f, &p, Some(p.disk_bytes.unwrap() + 512), &clock(), &mut |_, _| {}), Err(WriteError::NotTheSameDisk(_))));
    // the device no longer gives its size
    assert!(matches!(write(&mut f, &p, None, &clock(), &mut |_, _| {}), Err(WriteError::NotTheSameDisk(_))));
    // its map changed
    let mut q = p.clone();
    q.head[512 + 20] ^= 1;
    assert!(matches!(run(&mut f, &q), Err(WriteError::NotTheSameDisk(_))));
    // another HFS+ volume: its creation date, its Finder info (the
    // volume's identifier)
    for at in [1024 + 16, 1024 + 104] {
        let mut q = p.clone();
        q.data_head[at] ^= 1;
        assert!(matches!(run(&mut f, &q), Err(WriteError::NotTheSameDisk(_))), "{at}");
        assert_ne!(p.identity(), q.identity());
    }
    assert_eq!(f.calls, 0);
    assert_eq!(f.d.bytes(0, before.len()), before);
    let (_, p2, _) = faulty(20);
    assert_eq!(p.identity(), p2.identity());
}

/// The HFS+ volume is mounted when the plan is made and unmounted before
/// the write: its header's attributes, last-mounted version, modification
/// date and free count change then, and the disk is still the same one
#[test]
fn an_unmount_between_check_and_write_is_the_same_disk() {
    let (mut f, p, _) = faulty(26);
    let at = p.data_start * 512 + 1024;
    let mut h = f.d.bytes(at, 512);
    // attributes (+4), lastMountedVersion (+8), modifyDate (+20), freeBlocks (+48)
    for r in [4..8, 8..12, 20..24, 48..52] {
        for b in &mut h[r] {
            *b ^= 0x5a;
        }
    }
    f.d.write_at(at, &h).unwrap();
    f.d.log.clear();
    let mut q = p.clone();
    q.data_head = f.d.bytes(p.data_start * 512, p.data_head.len());
    assert_eq!(p.identity(), q.identity(), "the helper's plan, made after the unmount, has the app's identity");
    run(&mut f, &p).unwrap();
    check_fat(&mut f.d, &p);
}

#[test]
fn a_table_that_doesnt_take_is_put_back() {
    for (what, set) in [("first write fails", 0usize), ("second write fails", 1), ("first garbled", 10), ("second garbled", 11)] {
        let (mut f, p, before) = faulty(21);
        match set {
            0 | 1 => f.fail = Some(set),
            _ => f.garble = Some(set - 10),
        }
        let e = run(&mut f, &p).unwrap_err();
        assert!(matches!(e, WriteError::TableRestored(_)), "{what}: {e}");
        assert!(!e.erased());
        assert_eq!(f.d.bytes(0, before.len()), before, "{what}: the disk isn't as it was");
        // still a macpod the plan takes again
        let size = Some(f.d.size);
        assert!(plan(&mut f.d, 512, size).is_ok(), "{what}");
    }
}

#[test]
fn a_cut_in_the_table_is_half_erased() {
    // a cut at the first write, or at the second (the map's zeros): the
    // write back is cut too
    for cut in [0usize, 1] {
        let (mut f, p, _) = faulty(22);
        f.cut = Some(cut);
        let e = run(&mut f, &p).unwrap_err();
        assert!(matches!(e, WriteError::TableHalf(_)), "cut {cut}: {e}");
        assert!(e.erased());
    }
}

#[test]
fn a_format_that_fails_is_told_erased() {
    let (clean, n_writes) = {
        let (mut g, p, _) = faulty(23);
        run(&mut g, &p).unwrap();
        (g, g_calls_of(&p))
    };
    assert!(n_writes > 4);
    // every write of the format failing, one at a time; and garbled
    for k in 2..n_writes {
        for garble in [false, true] {
            let (mut f, p, _) = faulty(23);
            if garble {
                f.garble = Some(k);
            } else {
                f.fail = Some(k);
            }
            let r = run(&mut f, &p);
            if garble && r.is_ok() {
                // the byte garbled was written again later: the metadata's
                // sector 0, which the boot sector replaces last
                for w in p.writes() {
                    assert_eq!(f.d.bytes(w.offset, w.len as usize), clean.d.bytes(w.offset, w.len as usize), "write {k}");
                }
                assert_eq!(f.d.log[k].0, p.data_start * 512, "write {k}");
                continue;
            }
            let e = r.unwrap_err();
            assert!(matches!(e, WriteError::Format(_)), "write {k} {garble}: {e}");
            assert!(e.erased());
            // the new table stays: the Mac sees a FAT32 partition, Finder can restore it
            let (scheme, _) = fwpart::read_partitions(&mut f.d, 512).unwrap();
            assert_eq!(scheme, Scheme::Dos);
        }
    }
    // a cut during the format
    let (mut f, p, _) = faulty(23);
    f.cut = Some(5);
    assert!(matches!(run(&mut f, &p), Err(WriteError::Format(_))));
}

#[test]
fn short_writes_still_finish() {
    let (mut f, p, _) = faulty(24);
    f.short = true;
    run(&mut f, &p).unwrap();
    check_fat(&mut f.d, &p);
}

/// The table's write refused outright, and so is putting it back: the map
/// read again tells whether anything changed
#[test]
fn a_refused_table_is_told_by_what_reads_back() {
    let (mut f, p, before) = faulty(27);
    f.refuse_from = Some(0);
    let e = run(&mut f, &p).unwrap_err();
    assert!(matches!(e, WriteError::TableRestored(_)) && !e.erased(), "{e}");
    assert!(e.to_string().contains("read back as it was"), "{e}");
    assert_eq!(f.d.bytes(0, before.len()), before, "untouched");
    assert_eq!(f.syncs, 1, "flushed before the map is read again");
    // sector 0 written, then the rest refused: neither format whole
    let (mut f, p, before) = faulty(27);
    f.refuse_from = Some(1);
    let e = run(&mut f, &p).unwrap_err();
    assert!(matches!(e, WriteError::TableHalf(_)) && e.erased(), "{e}");
    assert_ne!(f.d.bytes(0, 512), before[..512]);
}

#[test]
fn reads_that_fail_after_the_first_write() {
    // the table's read-back fails, and so does putting it back
    let (mut f, p, _) = faulty(25);
    f.bad_reads = true;
    let e = run(&mut f, &p).unwrap_err();
    assert!(matches!(e, WriteError::TableHalf(_)), "{e}");
}

#[test]
fn the_writes_listed_are_the_conversion_s() {
    let (l, m) = video2048();
    let mut d = disk(&l, &m, 30);
    let size = Some(d.size);
    let p = plan(&mut d, 2048, size).unwrap();
    let w = p.writes();
    // the table first, both put back if they don't take; then the format
    assert_eq!((w[0].offset, w[0].len, w[0].put_back), (0, 2048, true));
    assert_eq!((w[1].offset, w[1].len, w[1].put_back), (2048, 62 * 2048, true));
    assert!(w[2..].iter().all(|x| !x.put_back));
    let base = m.data.0 * 2048;
    let end = base + m.data.1 * 2048;
    // wipefs's: the partition's middle 64 KB and last 2 MB (the first 2 MB
    // are inside the metadata)
    assert_eq!(w[2].len, 64 * 1024);
    assert_eq!(w[2].offset, base + (m.data.1 * 2048 / 2 - 32 * 1024));
    assert_eq!((w[3].offset, w[3].len), (end - 2 * 1024 * 1024, 2 * 1024 * 1024));
    assert_eq!((w[4].offset, w[4].len), (base, p.fat.metadata_sectors() as u64 * 2048));
    assert_eq!((w[5].offset, w[5].len), (base, 2048));
    assert_eq!(w.len(), 6);
}
