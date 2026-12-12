//! The conversion's oracles. Nothing here touches a device: the images are
//! files in the temporary directory.
//!
//! - The table: ipodpatcher's own write_dos_partition_table (core/oracle/,
//!   convert.c, with ipodpatcher.c and the file-backed ipodio) and the
//!   installer's table on the same image must leave the same image, byte for
//!   byte; ipodpatcher must refuse what this refuses.
//! - The format (ignored, macOS): Apple's own newfs_msdos, run on a regular
//!   file through a shim (core/oracle/newfs-shim.c: the file answers the
//!   disk ioctls for a partition at an offset; any /dev path but /dev/null
//!   and any child process is refused; the clock fixed), with install.sh's
//!   options, and this format on another file of the same size must write
//!   the same sectors with the same bytes, the boot sector last. The x86_64
//!   slice of /sbin/newfs_msdos is copied and ad-hoc signed into the
//!   temporary directory and run under Rosetta, so that the shim may load
//!   into it; the system's file is only read.
//! - The owner's Video as it was before its conversion (ignored: the head of
//!   its disk, RW_MACPOD_HEAD, by default
//!   ~/ipod-data/archive/files/ipod-head.img; read only, copied): the plan
//!   takes it, the bootloader would follow, and both tables are the same.

use super::tests::{finder, macpod_head, photo, sizes, video2048, video512, Mac};
use super::*;
use crate::testvol::scratch;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::OnceLock;

fn oracle() -> &'static Path {
    static BIN: OnceLock<PathBuf> = OnceLock::new();
    BIN.get_or_init(|| {
        let src = Path::new(env!("CARGO_MANIFEST_DIR")).join("oracle");
        let out = std::env::temp_dir().join(format!("rw-convert-oracle-bin-{}", std::process::id()));
        fs::create_dir_all(&out).unwrap();
        let bin = out.join("convert");
        let st = Command::new("cc")
            .args(["-std=gnu99", "-O1", "-w", "-I"])
            .arg(src.join("ipodpatcher"))
            .arg("-o")
            .arg(&bin)
            .arg(src.join("convert.c"))
            .arg(src.join("ipodio-file.c"))
            .arg(src.join("ipodpatcher/ipodpatcher.c"))
            .status()
            .expect("the oracle needs a C compiler (cc)");
        assert!(st.success(), "compiling the oracle failed");
        bin
    })
}

/// ipodpatcher's --convert on a copy of `img`: its exit code and the image
fn ipodpatcher(name: &str, img: &[u8], sector: u32) -> (i32, Vec<u8>) {
    let dir = scratch(&format!("convert-oracle-{name}"));
    let disk = dir.join("disk.img");
    fs::write(&disk, img).unwrap();
    let out = Command::new(oracle()).arg(&disk).env("ORACLE_SECTOR_SIZE", sector.to_string()).output().unwrap();
    let image = fs::read(&disk).unwrap();
    fs::remove_dir_all(&dir).unwrap();
    (out.status.code().unwrap_or(-1), image)
}

/// The disk's size: an Apple map's, from its driver descriptor (an image
/// holds the disk's head only); a DOS disk's, the image's
fn size_of(img: &[u8]) -> Option<u64> {
    if &img[0..2] == b"ER" {
        let blk = u16::from_be_bytes([img[2], img[3]]) as u64;
        let n = u32::from_be_bytes([img[4], img[5], img[6], img[7]]) as u64;
        return Some(blk * n);
    }
    Some(img.len() as u64)
}

fn ours(img: &[u8], sector: u32) -> Result<Vec<u8>, ConvertError> {
    let mut d = bootwrite::MemDisk(img.to_vec());
    let p = plan(&mut d, sector, size_of(img))?;
    write_table(&mut d, &p).unwrap();
    Ok(d.0)
}

fn same(name: &str, img: &[u8], sector: u32) {
    let (code, theirs) = ipodpatcher(name, img, sector);
    assert_eq!(code, 0, "{name}: ipodpatcher refused");
    let mine = ours(img, sector).unwrap_or_else(|e| panic!("{name}: {e}"));
    assert_eq!(mine.len(), theirs.len());
    if let Some(i) = (0..mine.len()).find(|&i| mine[i] != theirs[i]) {
        panic!("{name}: the images differ first at {i:#x}");
    }
    assert!(mine != img, "{name}: nothing changed");
}

#[test]
fn the_table_is_ipodpatchers() {
    for (name, (l, m)) in [("video512", video512()), ("video2048", video2048()), ("photo", photo())] {
        same(name, &macpod_head(&l, &m, 40), l.sector);
        // with free space between the partitions and after them
        let mut free = m.entries.clone();
        free.insert(2, ("Apple_Free", (l.fw_lba + l.fw_sectors) as u64, 1));
        free.push(("Apple_Free", m.data.0 + m.data.1, 8));
        let m2 = Mac { entries: free, disk_sectors: m.disk_sectors, data: m.data };
        same(&format!("{name}-free"), &macpod_head(&l, &m2, 41), l.sector);
    }
}

#[test]
fn ipodpatcher_refuses_what_this_refuses() {
    // a winpod: "iPod is already FAT32, aborting"
    let (l, m) = video512();
    let img = crate::bootwrite::testimg::build(&l, None, 42);
    assert_eq!(ipodpatcher("winpod", &img, 512).0, 22);
    assert_eq!(ours(&img, 512).unwrap_err(), ConvertError::NotMacFormatted);
    // a model ipodpatcher doesn't know: no write (getmodel's -1)
    let mut l2 = l.clone();
    l2.images[0].vers = 0x99 << 8;
    let img = macpod_head(&l2, &finder(&l2, m.disk_sectors), 43);
    let (code, after) = ipodpatcher("unknown", &img, 512);
    assert_ne!(code, 0);
    assert_eq!(after, img);
    assert_eq!(ours(&img, 512).unwrap_err(), ConvertError::NotSupported);
    // the HFS+ partition before the firmware: ipodpatcher's read_partinfo
    // calls it no iPod
    let m3 = Mac { entries: vec![m.entries[0], m.entries[2], m.entries[1]], disk_sectors: m.disk_sectors, data: m.data };
    let img = macpod_head(&l, &m3, 44);
    let (code, after) = ipodpatcher("hfs-first", &img, 512);
    assert_ne!(code, 0);
    assert_eq!(after, img);
    assert!(matches!(ours(&img, 512), Err(ConvertError::Layout(_))));
}

fn home() -> PathBuf {
    PathBuf::from(std::env::var_os("HOME").expect("HOME"))
}

/// The owner's Video before its conversion: 2048-byte sectors, the map at
/// block 1 for 62, the firmware at 63 for 0x14000, the HFS+ partition at
/// 0x14040 for 0x0774bfb8 (blocks), as his notes of 2026-10-29 have it
#[test]
#[ignore = "reads the owner's disk head (RW_MACPOD_HEAD)"]
fn the_owners_video_before_its_conversion() {
    let path = std::env::var_os("RW_MACPOD_HEAD").map(PathBuf::from).unwrap_or_else(|| home().join("ipod-data/archive/files/ipod-head.img"));
    let img = fs::read(&path).unwrap_or_else(|e| panic!("{}: {e} (RW_MACPOD_HEAD)", path.display()));
    let mut d = bootwrite::MemDisk(img.clone());
    let map = read_map(&mut d, 2048).unwrap();
    assert_eq!(
        map,
        vec![
            MapEntry { kind: "Apple_partition_map".into(), start: 1, size: 0x3e },
            MapEntry { kind: "Apple_MDFW".into(), start: 0x3f, size: 0x14000 },
            MapEntry { kind: "Apple_HFS".into(), start: 0x14040, size: 0x0774_bfb8 },
        ]
    );
    let p = plan(&mut d, 2048, size_of(&img)).unwrap();
    assert_eq!(p.model, PatcherModel::Video);
    assert_eq!(p.fat.newfs_args(), "newfs_msdos -F 32 -c 16 -r 1984 -a 15360 -v IPOD");
    // the bootloader would follow: Apple's firmware on it, its checksum its bytes'
    let boot = crate::bootloaders::embedded(PatcherModel::Video).map(|b| bootwrite::known_file(b).unwrap());
    assert_eq!(follows(&mut d, &p, boot.as_ref()).unwrap(), Readiness::NeedsBootloader);
    same("owner", &img, 2048);
}

// ------------------------------------------------------------ newfs_msdos

struct Newfs {
    bin: PathBuf,
    shim: PathBuf,
}

fn newfs() -> &'static Newfs {
    static N: OnceLock<Newfs> = OnceLock::new();
    N.get_or_init(|| {
        let dir = std::env::temp_dir().join(format!("rw-newfs-oracle-{}", std::process::id()));
        fs::create_dir_all(&dir).unwrap();
        let bin = dir.join("newfs_msdos");
        let ok = |c: &mut Command| assert!(c.status().unwrap().success(), "{c:?}");
        ok(Command::new("lipo").args(["/sbin/newfs_msdos", "-thin", "x86_64", "-output"]).arg(&bin));
        ok(Command::new("codesign").args(["-f", "-s", "-"]).arg(&bin));
        let shim = dir.join("shim.dylib");
        let src = Path::new(env!("CARGO_MANIFEST_DIR")).join("oracle/newfs-shim.c");
        ok(Command::new("cc").args(["-arch", "x86_64", "-dynamiclib", "-O1", "-o"]).arg(&shim).arg(src));
        Newfs { bin, shim }
    })
}

/// Byte ranges as one set: sorted, overlapping and touching ones joined
fn merged(mut v: Vec<(u64, u64)>) -> Vec<(u64, u64)> {
    v.sort();
    let mut out: Vec<(u64, u64)> = Vec::new();
    for (o, n) in v {
        match out.last_mut() {
            Some(m) if o <= m.0 + m.1 => m.1 = m.1.max(o + n - m.0),
            _ => out.push((o, n)),
        }
    }
    out
}

/// A partition's bytes in a sparse file, as a disk on which the partition
/// is at `base`; its writes logged relative to the partition
struct FileDisk {
    f: fs::File,
    base: u64,
    log: Vec<(u64, u64)>,
}

impl SectorRead for FileDisk {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> io::Result<()> {
        use std::os::unix::fs::FileExt;
        self.f.read_exact_at(buf, offset - self.base)
    }
}

impl SectorWrite for FileDisk {
    fn write_at(&mut self, offset: u64, buf: &[u8]) -> io::Result<usize> {
        use std::os::unix::fs::FileExt;
        self.log.push((offset - self.base, buf.len() as u64));
        self.f.write_all_at(buf, offset - self.base)?;
        Ok(buf.len())
    }
    fn sync(&mut self) -> io::Result<()> {
        Ok(())
    }
}

fn sparse_file(path: &Path, len: u64) -> fs::File {
    let f = fs::OpenOptions::new().read(true).write(true).create_new(true).open(path).unwrap();
    f.set_len(len).unwrap();
    f
}

fn bytes_of(f: &fs::File, at: u64, len: u64) -> Vec<u8> {
    use std::os::unix::fs::FileExt;
    let mut b = vec![0u8; len as usize];
    f.read_exact_at(&mut b, at).unwrap();
    b
}

/// Apple's newfs_msdos and this, on a partition of `sectors` sectors of
/// `ss` bytes at sector `start`: the same sectors written, the same bytes
fn same_format(name: &str, ss: u32, start: u64, sectors: u64) {
    let f = fat_params(ss, start, sectors).unwrap();
    same_format_as(name, &f, &f.newfs_args());
}

/// Apple's newfs_msdos run with `args` (its command line, `newfs_msdos`
/// first) and this format for `f`, on a partition image each: the same
/// sectors written, the same bytes, the boot sector last
pub(crate) fn same_format_as(name: &str, f: &FatParams, args: &str) {
    let n = newfs();
    let dir = scratch(&format!("newfs-{name}"));
    let (ss, start, sectors) = (f.bytes_per_sector, f.hidden as u64, f.partition_sectors as u64);
    let len = sectors * ss as u64;
    let secs = 1_795_000_000i64;
    let clock = Clock::utc(secs, 123_456);

    let theirs = dir.join("newfs.img");
    let tf = sparse_file(&theirs, len);
    let log = dir.join("newfs.log");
    let out = Command::new(&n.bin)
        .args(args.split_whitespace().skip(1))
        .arg(&theirs)
        .env_clear()
        .env("TZ", "UTC")
        .env("ORACLE_IMG", &theirs)
        .env("ORACLE_BPS", ss.to_string())
        .env("ORACLE_BASE", (start * ss as u64).to_string())
        .env("ORACLE_LOG", &log)
        .env("ORACLE_TIME", secs.to_string())
        .env("ORACLE_USEC", "123456")
        .env("DYLD_INSERT_LIBRARIES", &n.shim)
        .output()
        .unwrap();
    let said = String::from_utf8_lossy(&out.stdout).into_owned() + &String::from_utf8_lossy(&out.stderr);
    assert!(out.status.success(), "{name}: newfs_msdos failed: {said}");
    // it took the whole partition, with the figures computed here
    assert!(!said.contains("warning"), "{name}: {said}");
    let bpb = format!(
        "bps={ss} spc={} res={} nft=2 mid=0xf8 spt=32 hds={} hid={start} drv=0x80 bsec={} bspf={} rdcl=2 infs=1 bkbs=6",
        f.per_cluster, f.reserved, f.heads, f.total, f.fat_sectors
    );
    assert!(said.contains(&bpb), "{name}: {said}");
    assert!(said.contains(&format!("in {} FAT32 clusters", f.clusters)), "{name}: {said}");
    let their_writes: Vec<(u64, u64)> = fs::read_to_string(&log)
        .unwrap()
        .lines()
        .map(|l| {
            let mut it = l.split_whitespace().map(|x| x.parse::<u64>().unwrap());
            (it.next().unwrap(), it.next().unwrap())
        })
        .collect();

    let mine = dir.join("ours.img");
    let base = start * ss as u64;
    let mut d = FileDisk { f: sparse_file(&mine, len), base, log: Vec::new() };
    format(&mut d, base, f, &clock, &mut |_| {}).unwrap();

    let a = merged(their_writes.clone());
    let b = merged(d.log.clone());
    assert_eq!(a, b, "{name}: other sectors written");
    for &(o, l) in &a {
        let mut at = 0;
        while at < l {
            let k = (l - at).min(1 << 20);
            assert!(bytes_of(&tf, o + at, k) == bytes_of(&d.f, o + at, k), "{name}: the bytes differ in {:#x}..{:#x}", o + at, o + at + k);
            at += k;
        }
    }
    // the boot sector last, as newfs_msdos writes it
    assert_eq!(their_writes.last(), Some(&(0, ss as u64)), "{name}");
    assert_eq!(d.log.last(), Some(&(0, ss as u64)), "{name}");
    eprintln!("{name}: {} ranges, {} bytes the same as newfs_msdos's ({bpb})", a.len(), a.iter().map(|r| r.1).sum::<u64>());
    fs::remove_dir_all(&dir).unwrap();
}

#[test]
#[ignore = "runs Apple's newfs_msdos on image files (macOS, Rosetta)"]
fn the_format_is_newfs_msdos() {
    let mut all = sizes();
    // and the tests' own layouts
    for (name, (l, m)) in [("layout-video512", video512()), ("layout-video2048", video2048()), ("layout-photo", photo())] {
        all.push((name, l.sector, m.data.0, m.data.1));
    }
    for (name, ss, start, n) in all {
        same_format(name, ss, start, n);
    }
}
