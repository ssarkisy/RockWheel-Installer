//! Linux, as root in a VM (plan §4.2 points 3 and 4): the Linux paths on
//! real block devices, which the other tests can't reach. Each test makes
//! its own loop device from an image file and takes it down after; nothing
//! else is touched. Ignored, and they run only with RW_LINUX_ROOT_TESTS=1:
//!
//!   cargo test -p rw-core --lib --no-run
//!   sudo RW_LINUX_ROOT_TESTS=1 RW_IPODPATCHER=<ipodpatcher-linux-…> \
//!       RW_TEST_IMAGES=<folder with video-2048-stock.img…> <test binary> linux_root -- --ignored --test-threads=1
//!
//! They need losetup, mkfs.fat, mount, dmsetup, udisks2 and, for the
//! bootloader's write, ipodpatcher for Linux and the bootloaders built in
//! (vendor/bootloader).

use crate::archive::{testzip, Archive};
use crate::bootwrite::SectorWrite;
use crate::fwpart::SectorRead;
use crate::install::{self, EngineError, GamesChoice, Job, MARK, TEMP_SUFFIX};
use crate::testvol::snapshot;
use crate::volume::{DirVolume, Volume};
use std::io::{Read, Write};
use std::os::unix::fs::OpenOptionsExt;
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::AtomicBool;

fn wanted() -> bool {
    let on = std::env::var("RW_LINUX_ROOT_TESTS").is_ok_and(|v| v == "1");
    // SAFETY: no arguments
    on && unsafe { libc::geteuid() } == 0
}

fn sh(cmd: &str, args: &[&str]) -> String {
    let out = Command::new(cmd).args(args).output().unwrap_or_else(|e| panic!("{cmd}: {e}"));
    assert!(out.status.success(), "{cmd} {args:?}: {}", String::from_utf8_lossy(&out.stderr));
    String::from_utf8_lossy(&out.stdout).trim().to_string()
}

fn scratch(name: &str) -> PathBuf {
    let d = PathBuf::from(format!("/var/tmp/rw-linux-root-{name}-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&d);
    std::fs::create_dir_all(&d).unwrap();
    d
}

/// A loop device over `img`, taken down when dropped
struct Loop(String);

impl Loop {
    fn new(img: &Path, sector: u32, parts: bool) -> Loop {
        let ss = sector.to_string();
        let mut args = vec!["--find", "--show", "--sector-size", &ss];
        if parts {
            args.push("--partscan");
        }
        let img = img.to_str().unwrap();
        args.push(img);
        let dev = sh("losetup", &args);
        if parts {
            // losetup scans the partitions before the sector size is set
            let _ = Command::new("blockdev").args(["--rereadpt", &dev]).status();
            let _ = Command::new("udevadm").arg("settle").status();
        }
        Loop(dev)
    }
    fn name(&self) -> &str {
        self.0.trim_start_matches("/dev/")
    }
}

impl Drop for Loop {
    fn drop(&mut self) {
        let _ = Command::new("losetup").args(["-d", &self.0]).status();
    }
}

/// A mount, unmounted when dropped (lazily, after a cut device)
struct Mount(PathBuf);

impl Mount {
    fn new(dev: &str, at: &Path) -> Mount {
        std::fs::create_dir_all(at).unwrap();
        sh("mount", &["-t", "vfat", dev, at.to_str().unwrap()]);
        Mount(at.to_path_buf())
    }
}

impl Drop for Mount {
    fn drop(&mut self) {
        if Command::new("umount").arg(&self.0).status().map(|s| !s.success()).unwrap_or(true) {
            let _ = Command::new("umount").arg("-l").arg(&self.0).status();
        }
    }
}

/// Aligned I/O on a block device, past its cache
fn direct(dev: &str, write: bool) -> std::fs::File {
    std::fs::OpenOptions::new().read(true).write(write).custom_flags(libc::O_DIRECT).open(dev).unwrap()
}

struct Aligned {
    buf: Vec<u8>,
    at: usize,
}

impl Aligned {
    fn new(len: usize) -> Aligned {
        let buf = vec![0u8; len + 4096];
        let at = buf.as_ptr().align_offset(4096);
        Aligned { buf, at }
    }
    fn get(&mut self, len: usize) -> &mut [u8] {
        &mut self.buf[self.at..self.at + len]
    }
}

/// The volume's copy check reads past the computer's cache: a byte changed
/// on the device under a file whose pages are cached is seen by the
/// O_DIRECT read (volume::uncached, the copy's check) and not by a plain one
#[test]
#[ignore = "root in a Linux VM: RW_LINUX_ROOT_TESTS=1"]
fn linux_root_o_direct_sees_what_the_cache_hides() {
    if !wanted() {
        return;
    }
    let dir = scratch("odirect");
    let img = dir.join("fat.img");
    std::fs::File::create(&img).unwrap().set_len(64 << 20).unwrap();
    let lo = Loop::new(&img, 512, false);
    sh("mkfs.fat", &["-F", "32", "-n", "IPOD", &lo.0]);
    let m = Mount::new(&lo.0, &dir.join("mnt"));
    // a file with a marker no other place on the device has
    let mut data: Vec<u8> = (0..(256u32 << 10)).map(|i| (i % 251) as u8).collect();
    data[..32].copy_from_slice(b"RockWheel O_DIRECT check marker!");
    let path = m.0.join("check.bin");
    let mut f = std::fs::File::create(&path).unwrap();
    f.write_all(&data).unwrap();
    f.sync_all().unwrap();
    drop(f);
    // its pages are in the cache now; read it once more to be sure
    assert_eq!(std::fs::read(&path).unwrap(), data);

    // where its first block sits on the device
    let dev = direct(&lo.0, false);
    let mut a = Aligned::new(1 << 20);
    let mut at = None;
    let mut off = 0u64;
    while at.is_none() && off < (64 << 20) {
        let n = {
            use std::os::unix::fs::FileExt;
            dev.read_at(a.get(1 << 20), off).unwrap()
        };
        if n == 0 {
            break;
        }
        at = a.get(n).windows(32).position(|w| w == b"RockWheel O_DIRECT check marker!").map(|p| off + p as u64);
        off += n as u64;
    }
    let at = at.expect("the file's data on the device");
    assert_eq!(at % 512, 0, "a cluster starts on a sector");
    drop(dev);

    // the device changed under the cached file
    let w = direct(&lo.0, true);
    {
        use std::os::unix::fs::FileExt;
        let blk = a.get(4096);
        blk.fill(0xEE);
        w.write_at(blk, at).unwrap();
        w.sync_all().unwrap();
    }
    drop(w);

    let plain = std::fs::read(&path).unwrap();
    assert_eq!(plain, data, "a plain read is served from the cache");
    let mut seen = Vec::new();
    crate::volume::uncached::open(&path).unwrap().read_to_end(&mut seen).unwrap();
    assert_eq!(seen.len(), data.len());
    assert_eq!(&seen[..4096], &[0xEE; 4096][..], "the O_DIRECT read sees the device");
    assert_eq!(&seen[4096..], &data[4096..]);
    // the engine's own path: the volume's uncached read
    let v = DirVolume::new(&m.0);
    let mut via = Vec::new();
    v.open_read_uncached("check.bin").unwrap().read_to_end(&mut via).unwrap();
    assert_eq!(via, seen);
    drop(m);
    drop(lo);
    std::fs::remove_dir_all(&dir).unwrap();
}

/// A device-mapper device over a loop device, whose table can turn to
/// "error" (every read and write fails, as with a cable pulled) and back
struct Dm {
    name: String,
    sectors: u64,
    under: String,
}

impl Dm {
    fn new(under: &str, sectors: u64) -> Dm {
        let name = format!("rwcut{}", std::process::id());
        sh("dmsetup", &["create", &name, "--table", &format!("0 {sectors} linear {under} 0")]);
        let _ = Command::new("udevadm").arg("settle").status();
        Dm { name, sectors, under: under.to_string() }
    }
    fn dev(&self) -> String {
        format!("/dev/mapper/{}", self.name)
    }
    /// A table of one or more lines, given to dmsetup on its input
    fn table(&self, t: &str) {
        sh("dmsetup", &["suspend", "--noflush", &self.name]);
        let mut c = Command::new("dmsetup").args(["load", &self.name]).stdin(std::process::Stdio::piped()).spawn().unwrap();
        c.stdin.take().unwrap().write_all(t.as_bytes()).unwrap();
        assert!(c.wait().unwrap().success(), "dmsetup load {t:?}");
        sh("dmsetup", &["resume", &self.name]);
    }
    fn cut(&self) {
        self.table(&format!("0 {} error", self.sectors));
    }
    fn back(&self) {
        self.table(&format!("0 {} linear {} 0", self.sectors, self.under));
    }
}

impl Drop for Dm {
    fn drop(&mut self) {
        let _ = Command::new("dmsetup").args(["remove", "--force", &self.name]).status();
    }
}

fn job_run(vol: &mut dyn Volume, fw: &Path, to: &str, each: &mut dyn FnMut(&install::Progress)) -> Result<install::Outcome, EngineError> {
    let mut f = Archive::open_firmware(fw, crate::model::Model::Video).unwrap();
    let plan = install::plan(&*vol, &f, None, &GamesChoice::Keep).unwrap();
    let mut job = Job { firmware: &mut f, games: None, plan, to: to.into(), tag: Some(format!("v{to}")), aside_agreed: false };
    install::install(vol, &mut job, &AtomicBool::new(false), each)
}

/// An update cut mid-copy (the device errors, as with the cable pulled),
/// then the iPod back, twice:
///
/// - after the kernel has written back what the copy wrote so far (its
///   mark and first files): the volume says the update didn't finish, and
///   "Finish the Update" (the same run again) leaves exactly the new files,
///   no mark and no temporary file;
/// - before any writeback: nothing of the update reached the disk (vfat's
///   renames, the mark's included, wait for writeback), so the volume is
///   the previous version, whole; the update offered again completes.
#[test]
#[ignore = "root in a Linux VM: RW_LINUX_ROOT_TESTS=1"]
fn linux_root_a_cut_update_finishes() {
    if !wanted() {
        return;
    }
    for written_back in [true, false] {
        let dir = scratch(&format!("cut-{written_back}"));
        let img = dir.join("fat.img");
        std::fs::File::create(&img).unwrap().set_len(64 << 20).unwrap();
        let lo = Loop::new(&img, 512, false);
        let dm = Dm::new(&lo.0, (64 << 20) / 512);
        sh("mkfs.fat", &["-F", "32", "-n", "IPOD", &dm.dev()]);
        let old = dir.join("old.zip");
        let new = dir.join("new.zip");
        std::fs::write(&old, testzip::firmware("2.1.1", 1)).unwrap();
        std::fs::write(&new, testzip::firmware("2.2.0", 2)).unwrap();
        let mnt = dir.join("mnt");

        // RockWheel 2.1.1 on it
        {
            let _m = Mount::new(&dm.dev(), &mnt);
            let mut v = DirVolume::new(&mnt);
            job_run(&mut v, &old, "2.1.1", &mut |_| {}).unwrap();
        }

        // the update, cut once two files are written
        {
            let m = Mount::new(&dm.dev(), &mnt);
            let mut v = DirVolume::new(&mnt);
            let mut cut = false;
            let r = job_run(&mut v, &new, "2.2.0", &mut |p| {
                if !cut && p.phase == install::Phase::Copy && p.files_done >= 2 {
                    if written_back {
                        // SAFETY: no arguments
                        unsafe { libc::sync() };
                    }
                    dm.cut();
                    cut = true;
                }
            });
            assert!(cut, "the copy reached its second file");
            let e = r.expect_err("the copy fails on a device that errors");
            eprintln!("cut (written back: {written_back}): {e}");
            drop(m);
        }

        // connected again
        dm.back();
        let fsck = Command::new("fsck.fat").args(["-a", &dm.dev()]).output().unwrap();
        eprintln!("fsck.fat: {}", String::from_utf8_lossy(&fsck.stdout).lines().last().unwrap_or(""));
        let m = Mount::new(&dm.dev(), &mnt);
        let before = crate::state::read_installed(&mnt);
        let v211 = crate::version::VersionKind::classify("2.1.1");
        match (&before, written_back) {
            (crate::state::Installed::Unfinished { mark, .. }, true) => assert_eq!(mark.to, "2.2.0"),
            (crate::state::Installed::RockWheel { version: Some(v), .. }, false) => assert_eq!(v, &v211),
            (other, _) => panic!("written back {written_back}: {other:?}"),
        }
        if !written_back {
            // the previous version whole: every file as 2.1.1 wrote it
            let mut a = Archive::open(&old).unwrap();
            let got = snapshot(&DirVolume::new(&mnt), ".rockbox");
            for e in a.files().to_vec() {
                let mut want = Vec::new();
                a.extract(&e, &mut want, &mut |_| Ok(())).unwrap();
                assert_eq!(got.get(&e.name), Some(&want), "{}", e.name);
            }
        }
        // Finish the Update, or the update again
        let mut v = DirVolume::new(&mnt);
        job_run(&mut v, &new, "2.2.0", &mut |_| {}).unwrap();
        let mut a = Archive::open(&new).unwrap();
        let got = snapshot(&v, ".rockbox");
        for e in a.files().to_vec() {
            let mut want = Vec::new();
            a.extract(&e, &mut want, &mut |_| Ok(())).unwrap();
            assert_eq!(got.get(&e.name), Some(&want), "{}", e.name);
        }
        for name in got.keys() {
            assert!(!name.ends_with(TEMP_SUFFIX) && name != MARK, "{name} left behind");
        }
        assert!(matches!(crate::state::read_installed(&mnt), crate::state::Installed::RockWheel { .. }));
        eprintln!("written back {written_back}: {before:?}, then finished");
        drop(m);
        drop(dm);
        drop(lo);
        std::fs::remove_dir_all(&dir).unwrap();
    }
}

/// The first install's bootloader through udisks2 (linux_disk: OpenDevice
/// "r", then "rw" with O_EXCL and O_DIRECT) on a synthetic iPod image, and
/// ipodpatcher for Linux's own --add-bootloader on a copy of the same image:
/// the two disks end byte for byte the same, and ipodpatcher --list reads
/// them alike
#[test]
#[ignore = "root in a Linux VM: RW_LINUX_ROOT_TESTS=1"]
fn linux_root_the_bootloader_through_udisks_as_ipodpatcher() {
    if !wanted() {
        return;
    }
    let patcher = std::env::var("RW_IPODPATCHER").expect("RW_IPODPATCHER: ipodpatcher for Linux");
    let images = PathBuf::from(std::env::var("RW_TEST_IMAGES").expect("RW_TEST_IMAGES: the stock images"));
    let boot = crate::bootloaders::embedded(crate::model::PatcherModel::Video).expect("vendor/bootloader built in");
    for (name, sector) in [("video-2048-stock.img", 2048u32), ("video-512-stock.img", 512)] {
        let dir = scratch(&format!("boot-{sector}"));
        let ours = dir.join("ours.img");
        let theirs = dir.join("theirs.img");
        std::fs::copy(images.join(name), &ours).unwrap();
        std::fs::copy(images.join(name), &theirs).unwrap();
        std::fs::write(dir.join("bootloader-ipodvideo.ipod"), boot).unwrap();

        // ours, through udisks
        {
            let lo = Loop::new(&ours, sector, true);
            std::env::set_var("RW_DEV_DISK", &lo.0);
            let mut s = crate::linux_disk::Session::begin(lo.name()).unwrap_or_else(|e| panic!("{}: {e}", lo.0));
            let (info, mut rd) = crate::linux_disk::inspect_with(&mut s, None).unwrap();
            assert!(rd.direct, "O_DIRECT through udisks");
            assert_eq!(rd.sector, sector);
            assert_eq!(info.model, Some(crate::model::PatcherModel::Video));
            assert_eq!(crate::diskinfo::readiness(&info), crate::diskinfo::Readiness::NeedsBootloader);
            let file = crate::bootwrite::known_file(boot).unwrap();
            let (ss, bytes) = (rd.sector, rd.bytes);
            let plan = crate::bootwrite::plan(&mut rd, ss, bytes, &file, crate::bootwrite::Policy::Replaceable).unwrap();
            let kept = crate::bootwrite::keep_from_disk(&plan, &dir.join("backup"), &mut rd).unwrap();
            drop(rd);
            crate::linux_disk::unmount_disk(lo.name()).unwrap();
            let mut w = s.open(true).unwrap_or_else(|e| panic!("read-write: {e}"));
            assert!(w.direct);
            let bytes = w.bytes;
            crate::bootwrite::write(&mut w, &plan, bytes, &kept).unwrap();
            drop(w);
            // and read back through a new descriptor: the bootloader is there
            let (after, _) = crate::linux_disk::inspect_with(&mut s, None).unwrap();
            assert!(matches!(after.bootloader, crate::diskinfo::Bootloader::Installed { known: Some(_), .. }), "{:?}", after.bootloader);
            std::env::remove_var("RW_DEV_DISK");
        }
        // ipodpatcher's own, on the copy
        let (ours_list, theirs_list) = {
            let lo = Loop::new(&theirs, sector, true);
            let b = dir.join("bootloader-ipodvideo.ipod");
            let out = Command::new(&patcher).args([&lo.0, "--add-bootloader", b.to_str().unwrap()]).output().unwrap();
            assert!(out.status.success(), "ipodpatcher: {}", String::from_utf8_lossy(&out.stdout));
            let theirs_list = list(&patcher, &lo.0);
            drop(lo);
            let lo = Loop::new(&ours, sector, true);
            (list(&patcher, &lo.0), theirs_list)
        };
        assert_eq!(ours_list, theirs_list, "ipodpatcher --list");
        assert!(ours_list.contains("Bootloader") || ours_list.contains("bootloader"), "{ours_list}");
        let (a, b) = (std::fs::read(&ours).unwrap(), std::fs::read(&theirs).unwrap());
        assert!(a == b, "{name}: the disks differ");
        eprintln!("{name}: the same {} bytes; ipodpatcher --list:\n{ours_list}", a.len());
        std::fs::remove_dir_all(&dir).unwrap();
    }
}

/// `ipodpatcher --list` without the lines that name the device
fn list(patcher: &str, dev: &str) -> String {
    let out = Command::new(patcher).args([dev, "--list"]).output().unwrap();
    String::from_utf8_lossy(&out.stdout).lines().filter(|l| !l.contains(dev) && !l.contains("/dev/")).collect::<Vec<_>>().join("\n")
}

/// The iPod unplugged during the bootloader's write: mounting its volume
/// again doesn't wait out its 15 s for a disk that is gone (here a loop
/// device taken down: udisks keeps its object, with no size; a USB disk's
/// object goes)
#[test]
#[ignore = "root in a Linux VM: RW_LINUX_ROOT_TESTS=1"]
fn linux_root_no_wait_for_a_disk_gone() {
    if !wanted() {
        return;
    }
    let dir = scratch("gone");
    let img = dir.join("fat.img");
    std::fs::File::create(&img).unwrap().set_len(16 << 20).unwrap();
    let lo = Loop::new(&img, 512, false);
    let name = lo.name().to_string();
    drop(lo);
    let _ = Command::new("udevadm").arg("settle").status();
    let t = std::time::Instant::now();
    let r = crate::linux_disk::mount_music(&name, std::time::Duration::from_secs(15));
    assert!(r.is_err(), "{r:?}");
    assert!(t.elapsed() < std::time::Duration::from_secs(2), "waited {:?}", t.elapsed());
    std::fs::remove_dir_all(&dir).unwrap();
}

/// The owner's Deck (2026-11-30): a first install planned while the music
/// volume was mounted read-write, so Linux's vfat had set the boot sector's
/// state byte; the unmount before the write cleared it, and the write's
/// identity check took the volume for another. Now the same volume is
/// written; a volume formatted again in between (another serial) is still
/// refused, with nothing written.
#[test]
#[ignore = "root in a Linux VM: RW_LINUX_ROOT_TESTS=1"]
fn linux_root_a_volume_mounted_at_the_plan_is_written_after_its_unmount() {
    if !wanted() {
        return;
    }
    let images = PathBuf::from(std::env::var("RW_TEST_IMAGES").expect("RW_TEST_IMAGES: the stock images"));
    let boot = crate::bootloaders::embedded(crate::model::PatcherModel::Video).expect("vendor/bootloader built in");
    let file = crate::bootwrite::known_file(boot).unwrap();
    for another in [false, true] {
        let dir = scratch(&format!("dirty-{another}"));
        let img = dir.join("ipod.img");
        std::fs::copy(images.join("video-512-stock.img"), &img).unwrap();
        // room past the firmware for a real FAT32 music volume
        std::fs::OpenOptions::new().write(true).open(&img).unwrap().set_len(256 << 20).unwrap();
        let lo = Loop::new(&img, 512, true);
        let part = format!("{}p2", lo.0);
        sh("mkfs.fat", &["-F", "32", "-n", "IPOD", "-i", "1A2B3C4D", &part]);
        let _ = Command::new("udevadm").arg("settle").status();
        let m = Mount::new(&part, &dir.join("mnt"));
        std::env::set_var("RW_DEV_DISK", &lo.0);

        let mut s = crate::linux_disk::Session::begin(lo.name()).unwrap_or_else(|e| panic!("{}: {e}", lo.0));
        let (_, mut rd) = crate::linux_disk::inspect_with(&mut s, None).unwrap();
        let (ss, bytes) = (rd.sector, rd.bytes);
        let plan = crate::bootwrite::plan(&mut rd, ss, bytes, &file, crate::bootwrite::Policy::Replaceable).unwrap();
        assert_eq!(plan.fat_boot[0x41] & 1, 1, "read while mounted: vfat's dirty state");
        let kept = crate::bootwrite::keep_from_disk(&plan, &dir.join("backup"), &mut rd).unwrap();
        drop(rd);
        crate::linux_disk::unmount_disk(lo.name()).unwrap();
        std::mem::forget(m); // unmounted already
        if another {
            sh("mkfs.fat", &["-F", "32", "-n", "IPOD", "-i", "5E6F7A8B", &part]);
        }
        let mut w = s.open(true).unwrap_or_else(|e| panic!("read-write: {e}"));
        let mut now = vec![0u8; 512];
        crate::fwpart::SectorRead::read_at(&mut w, plan.fat_boot_offset, &mut now).unwrap();
        // what the check before this fix compared: every byte
        let differ: Vec<usize> = (0..512).filter(|&i| now[i] != plan.fat_boot[i]).collect();
        let before = std::fs::read(&img).unwrap();
        let bytes = w.bytes;
        let r = crate::bootwrite::write(&mut w, &plan, bytes, &kept);
        drop(w);
        std::env::remove_var("RW_DEV_DISK");
        if another {
            assert!(differ.iter().any(|&i| i != 0x41), "another serial: {differ:?}");
            assert!(matches!(r, Err(crate::bootwrite::WriteError::NotTheSameDisk(_))), "{r:?}");
            assert!(std::fs::read(&img).unwrap() == before, "nothing written");
            eprintln!("formatted again: refused ({:?})", r.unwrap_err());
        } else {
            assert_eq!(differ, vec![0x41], "the unmount cleared the state byte only");
            r.unwrap_or_else(|e| panic!("the same volume, refused: {e}"));
            assert!(std::fs::read(&img).unwrap() != before, "written");
            eprintln!("dirty at the plan, clean at the write: written");
        }
        drop(lo);
        std::fs::remove_dir_all(&dir).unwrap();
    }
}

/// rwclassic's raw reads ask the device: after a write that failed, the
/// computer's cache holds what was to be written, and a plain read of the
/// block device would answer from it
#[test]
#[ignore = "root in a Linux VM: RW_LINUX_ROOT_TESTS=1"]
fn linux_root_a_raw_read_after_a_failed_write_asks_the_device() {
    if !wanted() {
        return;
    }
    let dir = scratch("rawread");
    let img = dir.join("disk.img");
    std::fs::File::create(&img).unwrap().set_len(8 << 20).unwrap();
    let lo = Loop::new(&img, 4096, false);
    let dm = Dm::new(&lo.0, 16384);
    // 1 MiB that writes reach, then 1 MiB where every read and write fails
    dm.table(&format!("0 2048 linear {u} 0\n2048 2048 error\n4096 12288 linear {u} 4096\n", u = lo.0));
    let mut d = crate::rawdisk::RawDisk::open_rw_through(&dm.dev()).unwrap();
    let data = vec![0x5a; 1 << 20];
    assert!(d.write_at(512 << 10, &data).is_err(), "a write into the error segment fails");
    let mut back = vec![0u8; 512 << 10];
    d.read_at(512 << 10, &mut back).unwrap();
    assert_eq!(back, data[..512 << 10], "what reached the disk reads back");
    assert!(d.read_at(1 << 20, &mut back).is_err(), "what didn't reach the disk was read from the cache");
    drop(d);
    drop(dm);
    drop(lo);
    std::fs::remove_dir_all(&dir).unwrap();
}

/// The disk dying under the classic's conversion: as its first write
/// begins, writes past the first 128 KiB fail; as the second at block 0
/// begins (the put-back), everything fails, as with a cable pulled
struct Dying<'a> {
    d: crate::rawdisk::RawDisk,
    dm: &'a Dm,
    starts: usize,
}

impl SectorRead for Dying<'_> {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> std::io::Result<()> {
        self.d.read_at(offset, buf)
    }
}

impl SectorWrite for Dying<'_> {
    fn write_at(&mut self, offset: u64, buf: &[u8]) -> std::io::Result<usize> {
        if offset == 0 {
            self.starts += 1;
            match self.starts {
                1 => self.dm.table(&format!("0 256 linear {} 0\n256 {} error\n", self.dm.under, self.dm.sectors - 256)),
                2 => self.dm.cut(),
                _ => {}
            }
        }
        self.d.write_at(offset, buf)
    }
    fn sync(&mut self) -> std::io::Result<()> {
        self.d.sync()
    }
}

/// The put-back's re-read (O2) on a disk that died during step 2: the cache
/// holds the put-back's bytes and the disk the window MBR, so the outcome is
/// "other", never "restored"
#[test]
#[ignore = "root in a Linux VM: RW_LINUX_ROOT_TESTS=1"]
fn linux_root_a_classic_whose_put_back_failed_isnt_told_restored() {
    if !wanted() {
        return;
    }
    use crate::classic::convert::{self as cc, Now, WriteError};
    use crate::classic::BLOCK;
    let t = 7_814_036u64;
    let b = BLOCK as u64;
    let dir = scratch("putback");
    let img = dir.join("classic.img");
    let mut f = std::fs::File::create(&img).unwrap();
    f.set_len(t * b).unwrap();
    f.write_all(&cc::tests::mac_head(t)).unwrap();
    f.sync_all().unwrap();
    drop(f);
    let lo = Loop::new(&img, 4096, false);
    let dm = Dm::new(&lo.0, t * b / 512);
    let mut facts = crate::classic::tests::window_mac();
    facts.bytes = t * b;
    let mut d = crate::rawdisk::RawDisk::open_rw_through(&dm.dev()).unwrap();
    let p = cc::plan(&mut d, &facts, &crate::classic::classify(&facts), 1).unwrap();
    let now = Now { block: BLOCK, bytes: t * b, serial: facts.serial.as_deref().unwrap() };
    let mut dying = Dying { d, dm: &dm, starts: 0 };
    let e = cc::write(&mut dying, &p, now, &crate::convert::Clock::utc(1_765_000_000, 0), &mut |_, _| {}).unwrap_err();
    assert_eq!(dying.starts, 2, "step 2 and the put-back");
    drop(dying);
    assert!(matches!(e, WriteError::PutBackFailed(_)) && e.state() == "other", "{e}");
    // what the disk holds
    dm.back();
    let dev = direct(&dm.dev(), false);
    let mut a = Aligned::new(4096);
    {
        use std::os::unix::fs::FileExt;
        dev.read_exact_at(a.get(4096), 0).unwrap();
    }
    assert_eq!(a.get(4096), &crate::classic::layout::window_mbr(t)[..], "block 0 is the window MBR");
    drop(dev);
    drop(dm);
    drop(lo);
    std::fs::remove_dir_all(&dir).unwrap();
}
