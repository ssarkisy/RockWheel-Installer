//! The writer's rules, its backup, and faults: a cut at every write, short
//! writes, a read-back that doesn't match, a disk swapped between the check
//! and the write. All on disks in memory.

use super::testimg::{bootloader, build, ipod_file, ipod_file_for, Layout, PHOTO_AUPD_LEN};
use super::*;
use crate::model::PatcherModel;
use crate::testvol::scratch;

/// The owner's Video without a bootloader: Apple's firmware ends 1000 bytes
/// before 0x736000, so entryOffset becomes 0x736000 as on his iPod
fn stock_owner(seed: u64) -> (Layout, Vec<u8>) {
    let l = Layout::owner(0x736000 - 1000, 0);
    let img = build(&l, None, seed);
    (l, img)
}

fn ours() -> BootFile {
    parse_ipod_file(&ipod_file(&bootloader(51_988, 1))).unwrap()
}

/// The test bootloaders aren't in the app's table: the checks of a kept
/// plan take this one instead (one test keeps the real table)
fn known(sha: &str) -> bool {
    sha == ours().payload_sha256
}

/// A disk with faults, counting what is written
struct Faulty {
    d: MemDisk,
    written: u64,
    /// After this many bytes the cable is out: that write keeps its prefix,
    /// and every call after it fails until `cut` is cleared
    cut_after: Option<u64>,
    cut: bool,
    short: Option<usize>,
    /// A read of this offset gets a flipped byte, after this many reads of
    /// it went through (the write reads each region once before writing)
    garble_read_at: Option<(u64, usize)>,
    /// The next write at this offset gets a flipped byte
    garble_write_at: Option<u64>,
    writes: usize,
}

impl Faulty {
    fn new(img: Vec<u8>) -> Faulty {
        Faulty { d: MemDisk(img), written: 0, cut_after: None, cut: false, short: None, garble_read_at: None, garble_write_at: None, writes: 0 }
    }
}

fn gone() -> io::Error {
    io::Error::other("the iPod went away")
}

impl SectorRead for Faulty {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> io::Result<()> {
        if self.cut {
            return Err(gone());
        }
        self.d.read_at(offset, buf)?;
        if let Some((at, skip)) = self.garble_read_at {
            if at == offset {
                if skip == 0 {
                    self.garble_read_at = None;
                    buf[0] ^= 0xff;
                } else {
                    self.garble_read_at = Some((at, skip - 1));
                }
            }
        }
        Ok(())
    }
}

impl SectorWrite for Faulty {
    fn write_at(&mut self, offset: u64, buf: &[u8]) -> io::Result<usize> {
        if self.cut {
            return Err(gone());
        }
        self.writes += 1;
        let mut n = buf.len().min(self.short.unwrap_or(usize::MAX));
        if let Some(limit) = self.cut_after {
            if self.written + n as u64 >= limit {
                n = (limit - self.written) as usize;
                self.d.write_at(offset, &buf[..n])?;
                self.written += n as u64;
                self.cut = true;
                return Err(gone());
            }
        }
        if self.garble_write_at == Some(offset) {
            self.garble_write_at = None;
            let mut copy = buf[..n].to_vec();
            copy[0] ^= 0xff;
            self.d.write_at(offset, &copy)?;
        } else {
            self.d.write_at(offset, &buf[..n])?;
        }
        self.written += n as u64;
        Ok(n)
    }
    fn sync(&mut self) -> io::Result<()> {
        if self.cut {
            Err(gone())
        } else {
            Ok(())
        }
    }
}

fn kept(p: &Plan, name: &str) -> (Kept, PathBuf) {
    let dir = scratch(&format!("bootwrite-{name}"));
    let k = keep(p, &dir.join("backup")).unwrap();
    (k, dir)
}

#[test]
fn ipod_files() {
    let good = ipod_file(&[1, 2, 3]);
    let f = parse_ipod_file(&good).unwrap();
    assert_eq!(f.payload, vec![1, 2, 3]);
    let mut wrong_model = good.clone();
    wrong_model[4..8].copy_from_slice(b"ipco");
    assert!(matches!(parse_ipod_file(&wrong_model), Err(BootError::BadFile(_))));
    let mut wrong_sum = good.clone();
    wrong_sum[3] ^= 1;
    assert!(matches!(parse_ipod_file(&wrong_sum), Err(BootError::BadFile(_))));
    assert!(parse_ipod_file(&good[..8]).is_err());
    // not in the table
    assert_eq!(known_file(&good), Err(BootError::UnknownFile));
}

#[test]
fn a_first_install_writes_two_regions_only() {
    let (l, img) = stock_owner(1);
    let mut d = MemDisk(img.clone());
    let p = plan(&mut d, 2048, None, &ours(), Policy::FirstInstallOnly).unwrap();
    assert_eq!(p.entry_offset, 0x736000);
    assert_eq!(p.length, 51_988);
    assert_eq!(p.padded, 53_248);
    assert_eq!(p.existing, Existing::None);
    assert_eq!(p.regions[0].offset as usize, l.osos_data() + 0x736000);
    assert_eq!(p.regions[1].offset as usize, l.fw_start() + 0x4000);
    let (k, dir) = kept(&p, "first");
    write(&mut d, &p, None, &k).unwrap();
    // only those bytes changed
    let changed: Vec<usize> = (0..img.len()).filter(|&i| img[i] != d.0[i]).collect();
    let in_region = |i: usize| p.regions.iter().any(|r| (r.offset as usize..r.offset as usize + r.new.len()).contains(&i));
    assert!(changed.iter().all(|&i| in_region(i)));
    // as the window reads it
    let info = crate::diskinfo::read(&mut d, 2048, None).unwrap();
    assert_eq!(crate::diskinfo::readiness(&info), crate::diskinfo::Readiness::Ready);
    assert_eq!(state(&mut d, &p).unwrap(), State::New);
    std::fs::remove_dir_all(dir).unwrap();
}

#[test]
fn policies_and_refusals() {
    // a bootloader is there: a first install refuses, whatever it is
    let l = Layout::owner(0x736000 + 49_000, 0x736000);
    let img = build(&l, Some(&bootloader(49_000, 7)), 2);
    let mut d = MemDisk(img);
    let e = plan(&mut d, 2048, None, &ours(), Policy::FirstInstallOnly).unwrap_err();
    assert_eq!(e, BootError::AlreadyInstalled { known: None });
    assert!(matches!(plan(&mut d, 2048, None, &ours(), Policy::AllowKnown), Err(BootError::AlreadyInstalled { .. })));
    assert!(plan(&mut d, 2048, None, &ours(), Policy::AllowAny).is_ok());

    // too big to fit before RSRC: RSRC and AUPD move, as ipodpatcher moves them
    let (_, img) = stock_owner(3);
    let big = parse_ipod_file(&ipod_file(&bootloader(60_000, 2))).unwrap();
    let p = plan(&mut MemDisk(img), 2048, None, &big, Policy::FirstInstallOnly).unwrap();
    assert_eq!(p.regions.len(), 3);
    assert_eq!(p.delta, 0x4800 + 0x736000 + 61_440 - 0x748000 + 2048);

    // the largest that fits without moving: 0x748000 - 0x4800 - 0x736000 = 55,296
    let (_, img) = stock_owner(4);
    let edge = parse_ipod_file(&ipod_file(&bootloader(55_296, 3))).unwrap();
    assert_eq!(plan(&mut MemDisk(img.clone()), 2048, None, &edge, Policy::FirstInstallOnly).unwrap().delta, 0);
    let over = parse_ipod_file(&ipod_file(&bootloader(55_297, 3))).unwrap();
    assert_eq!(plan(&mut MemDisk(img), 2048, None, &over, Policy::FirstInstallOnly).unwrap().delta, 2 * 2048);

    // OSOS not first, another model
    let mut l = Layout::owner(0x736000 - 1000, 0);
    l.images.swap(0, 1);
    let img = build(&l, None, 5);
    assert!(matches!(plan(&mut MemDisk(img), 2048, None, &ours(), Policy::FirstInstallOnly), Err(BootError::Unusual(_))));
    let mut l = Layout::owner(0x736000 - 1000, 0);
    l.images[0].vers = 0x62 << 8;
    let img = build(&l, None, 6);
    assert_eq!(plan(&mut MemDisk(img), 2048, None, &ours(), Policy::FirstInstallOnly), Err(BootError::NotSupported));
    // a photo's disk takes no Video bootloader
    let mut l = Layout::owner(0x736000 - 1000, 0);
    l.images[0].vers = 0x60 << 8 | 1;
    let img = build(&l, None, 7);
    assert_eq!(
        plan(&mut MemDisk(img), 2048, None, &ours(), Policy::FirstInstallOnly),
        Err(BootError::WrongModel { disk: PatcherModel::Photo, file: PatcherModel::Video })
    );
}

#[test]
fn the_backup_round_trips_and_is_kept_before_writing() {
    let (_, img) = stock_owner(8);
    let mut d = MemDisk(img);
    let p = plan(&mut d, 2048, Some(1 << 30), &ours(), Policy::FirstInstallOnly).unwrap();
    let (k, dir) = kept(&p, "backup");
    let back = dir.join("backup");
    assert_eq!(k.dir(), back);
    assert_eq!(load(&back).unwrap(), p);
    assert_eq!(status(&back).as_deref(), Some("writing"));
    assert_eq!(pending(&dir), vec![back.clone()]);
    // the ~55 KB that change, old and new, as hex
    let file = back.join("backup.json");
    let size = std::fs::metadata(&file).unwrap().len();
    assert!(size < 400_000, "{size}");
    // a crash before the status file: still pending (L4)
    std::fs::remove_file(back.join("status")).unwrap();
    assert_eq!(pending(&dir), vec![back.clone()]);
    // tampered: refused, and a write with it refuses before writing (L7)
    let mut json = std::fs::read(&file).unwrap();
    let i = json.len() / 2;
    json[i] = if json[i] == b'0' { b'1' } else { b'0' };
    std::fs::write(&file, &json).unwrap();
    assert!(load(&back).is_err());
    let mut d = MemDisk(build(&Layout::owner(0x736000 - 1000, 0), None, 8));
    let before = d.0.clone();
    assert!(matches!(write(&mut d, &p, Some(1 << 30), &k), Err(WriteError::Backup(_))));
    assert!(d.0 == before);
    set_status(&back, "restored").unwrap();
    assert!(pending(&dir).is_empty());
    std::fs::remove_dir_all(dir).unwrap();
}

/// The reviewer's probe (H1): a link planted under any name keep() writes
/// is never followed and nothing is truncated. Since round 2 (N2) a leftover
/// at the temporary name is unlinked first, which removes the link itself:
/// the backup is kept as plain files and the link's target is untouched.
#[cfg(unix)]
#[test]
fn keep_never_follows_a_planted_link() {
    let (_, img) = stock_owner(15);
    let p = plan(&mut MemDisk(img), 2048, None, &ours(), Policy::FirstInstallOnly).unwrap();
    for name in ["backup.json.tmp", "backup.json.sha256.tmp", "status.tmp"] {
        let base = scratch(&format!("bootwrite-link-{name}"));
        let run = base.join("run");
        std::fs::create_dir_all(&run).unwrap();
        let victim = base.join("victim.txt");
        std::fs::write(&victim, b"precious").unwrap();
        std::os::unix::fs::symlink(&victim, run.join(name)).unwrap();
        keep(&p, &run).unwrap();
        assert_eq!(std::fs::read(&victim).unwrap(), b"precious", "{name}");
        for f in ["backup.json", "backup.json.sha256", "status"] {
            assert!(std::fs::symlink_metadata(run.join(f)).unwrap().file_type().is_file(), "{name} {f}");
        }
        assert_eq!(load(&run).unwrap(), p);
        // a hard link too
        let hard = base.join("hard");
        std::fs::create_dir_all(&hard).unwrap();
        std::fs::hard_link(&victim, hard.join(name)).unwrap();
        keep(&p, &hard).unwrap();
        assert_eq!(std::fs::read(&victim).unwrap(), b"precious", "{name}");
        std::fs::remove_dir_all(&base).unwrap();
    }
}

/// A disk whose flush is always refused
struct NoSync(MemDisk);

impl SectorRead for NoSync {
    fn read_at(&mut self, o: u64, b: &mut [u8]) -> io::Result<()> {
        self.0.read_at(o, b)
    }
}

impl SectorWrite for NoSync {
    fn write_at(&mut self, o: u64, b: &[u8]) -> io::Result<usize> {
        self.0.write_at(o, b)
    }
    fn sync(&mut self) -> io::Result<()> {
        Err(io::Error::other("the flush was refused"))
    }
}

/// The reviewer's probe (M2): a failing flush rolls back, and the putting
/// back decides by reading back, so the result is "put back", not "left
/// half prepared", on a disk that is the original byte for byte
#[test]
fn a_failing_sync_rolls_back_to_the_original() {
    let (_, img) = stock_owner(16);
    let p = plan(&mut MemDisk(img.clone()), 2048, None, &ours(), Policy::FirstInstallOnly).unwrap();
    let (k, dir) = kept(&p, "nosync");
    let mut d = NoSync(MemDisk(img.clone()));
    let e = write(&mut d, &p, None, &k).unwrap_err();
    assert!(matches!(e, WriteError::RolledBack(_)), "{e}");
    assert!(d.0 .0 == img, "not the original");
    std::fs::remove_dir_all(dir).unwrap();
}

/// Every place the cable can come out during the write. After the cut the
/// disk is reconnected and the kept backup applied (as the next run does):
/// - a replace, or a write that moves images, ends as the original or the
///   new disk, byte for byte;
/// - a first install that moves nothing the same, except where it was cut
///   before its directory sector changed: that is settled without writing,
///   the directory and everything outside the bootloader's sectors being the
///   original's.
///
/// (A replace is the photo's v4.0, below: the app replaces no other one.)
#[test]
fn a_cut_at_every_write() {
    cuts("first install", stock_owner(9).1, 2048, &ours(), Policy::FirstInstallOnly, &known);
}

/// Review of fix1, F1-1: a kept backup of a write over a bootloader the
/// table doesn't replace (a stranger's, AllowAny, which the app never uses)
/// isn't put back after a cut, whatever it says of the old one
#[test]
fn a_cut_replace_of_a_stranger_s_bootloader_isnt_put_back() {
    let older = bootloader(49_000, 77);
    let img = build(&Layout::owner(0x736000 + 49_000, 0x736000), Some(&older), 90);
    let p = plan(&mut MemDisk(img.clone()), 2048, None, &ours(), Policy::AllowAny).unwrap();
    assert!(matches!(p.existing, Existing::Unknown { .. }));
    // cut inside the bootloader's sectors
    let mut cut = img.clone();
    let b = p.regions[0].offset as usize;
    cut[b..b + 4096].copy_from_slice(&p.regions[0].new[..4096]);
    let mut d = MemDisk(cut.clone());
    assert!(matches!(recovery_with(&mut d, &p, None, &known), Recovery::Stale { .. }));
    assert!(restore_with(&mut d, &p, None, &known).is_err());
    assert!(d.0 == cut, "written");
    // the photo's v4.0 named as an unknown one, coherent with its bytes
    let (_, v4) = photo_v4(292);
    let mut q = plan(&mut MemDisk(v4.clone()), 512, None, &photo_ours(), Policy::Replaceable).unwrap();
    let x = q.regions[2].old.windows(8).position(|w| w == b"!ATAsoso").unwrap();
    let len = le32(&q.regions[2].old, x + 16) - q.entry_offset;
    q.existing = Existing::Unknown { sha256: crate::archive::sha256_bytes(&q.regions[1].old[..len as usize]), bytes: len };
    let mut mixed = v4.clone();
    let m = &q.regions[0];
    mixed[m.offset as usize..m.offset as usize + 4096].copy_from_slice(&m.new[..4096]);
    let mut d = MemDisk(mixed.clone());
    match recovery_with(&mut d, &q, None, &photo_known) {
        Recovery::Stale { why } => assert!(why.contains("old bootloader"), "{why}"),
        r => panic!("{r:?}"),
    }
    assert!(d.0 == mixed);
}

/// The same on the photo, where each write moves its AUPD
#[test]
fn a_cut_at_every_write_on_the_photo() {
    cuts("photo first install", build(&Layout::photo_stock(), None, 92), 512, &photo_ours(), Policy::Replaceable, &photo_known);
    cuts("photo v4.0 replaced", photo_v4(93).1, 512, &photo_ours(), Policy::Replaceable, &photo_known);
}

fn cuts(name: &str, img: Vec<u8>, sector: u32, boot: &BootFile, policy: Policy, known: Known) {
    let ss = sector as usize;
    let mut clean = MemDisk(img.clone());
    let p = plan(&mut clean, sector, None, boot, policy).unwrap();
    let (k, dir) = kept(&p, &format!("cuts-{}", name.replace(' ', "-")));
    write(&mut clean, &p, None, &k).unwrap();
    let new_img = clean.0.clone();
    let dir_r = p.regions.last().unwrap();
    let boot_r = &p.regions[p.regions.len() - 2];
    let (b0, b1) = (boot_r.offset as usize, boot_r.offset as usize + boot_r.new.len());
    let x = crate::fwpart::read_layout(&mut MemDisk(img.clone()), sector).unwrap().dir_offset % sector as u64;
    // the start, the middle and the end of each region, and inside the
    // directory sector's changed bytes (entry 0's fields, entry 1's
    // devOffset): a torn directory sector
    let mut points = Vec::new();
    let mut at = 0u64;
    for r in &p.regions {
        let n = r.new.len() as u64;
        points.extend([at, at + 1, at + n / 2, at + n - 1]);
        if r.offset == dir_r.offset {
            points.extend([at + x + 17, at + x + 30, at + x + 53]);
        }
        at += n;
    }
    points.push(at);
    let mut table = Vec::new();
    for &at in &points {
        let mut d = Faulty::new(img.clone());
        d.cut_after = Some(at);
        let res = write(&mut d, &p, None, &k);
        d.cut = false;
        d.cut_after = None;
        let after_cut = state(&mut d, &p).unwrap();
        let dir_at = dir_r.offset as usize;
        let dir_old = d.d.0[dir_at..dir_at + ss] == dir_r.old[..];
        // reconnected: the backup from the computer
        let plan_back = load(&dir.join("backup")).unwrap();
        let r = restore_with(&mut d, &plan_back, None, known).unwrap();
        let outside_same = d.d.0[..b0] == img[..b0] && d.d.0[b1..] == img[b1..];
        let fin = if d.d.0 == img {
            "original"
        } else if d.d.0 == new_img {
            "new"
        } else if r == Restored::Settled && outside_same {
            "original but for the unused bootloader sectors"
        } else {
            "NEITHER"
        };
        table.push(format!(
            "{name}: cut after {at:>7} bytes: write {:?}; then {after_cut:?}; restore {r:?}; result {fin}",
            res.err().map(|e| e.to_string().chars().take(40).collect::<String>())
        ));
        assert_ne!(fin, "NEITHER", "{}", table.last().unwrap());
        match after_cut {
            State::Mixed if p.delta == 0 && p.existing == Existing::None && dir_old => assert_eq!(r, Restored::Settled),
            State::Mixed => {
                assert_eq!(r, Restored::PutBack);
                assert_eq!(fin, "original", "{}", table.last().unwrap());
            }
            State::Original => assert_eq!(fin, "original"),
            State::New => assert_eq!(fin, "new"),
            State::Foreign => panic!("a cut can't leave a foreign sector"),
        }
    }
    eprintln!("{}", table.join("\n"));
    std::fs::remove_dir_all(dir).unwrap();
}

/// A cut while putting back after a mismatch, the directory going back
/// first: 100 bytes into the old directory sector (its first 528 bytes are
/// the same old and new) leaves it new; 100 bytes into the old bootloader
/// sectors leaves the directory old, which settles a first install (the
/// photo's tests put a replace back)
#[test]
fn a_cut_during_the_putting_back() {
    for (img, policy) in [(stock_owner(10).1, Policy::FirstInstallOnly)] {
        let p = plan(&mut MemDisk(img.clone()), 2048, None, &ours(), policy).unwrap();
        let (k, dir) = kept(&p, &format!("cutback-{policy:?}"));
        let total = p.regions[0].new.len() as u64 + p.regions[1].new.len() as u64;
        let second = if policy == Policy::FirstInstallOnly { Restored::Settled } else { Restored::PutBack };
        for (cut, then, restored) in [(total + 100, State::New, Restored::WasNew), (total + 2048 + 100, State::Mixed, second)] {
            let mut d = Faulty::new(img.clone());
            // the directory reads back wrong, then the cable comes out during the undo
            d.garble_read_at = Some((p.regions[1].offset, 1));
            d.cut_after = Some(cut);
            let e = write(&mut d, &p, None, &k).unwrap_err();
            assert!(matches!(e, WriteError::RestoreFailed { .. }), "{e}");
            d.cut = false;
            d.cut_after = None;
            assert_eq!(state(&mut d, &p).unwrap(), then);
            assert_eq!(restore_with(&mut d, &load(&dir.join("backup")).unwrap(), None, &known).unwrap(), restored);
            if restored == Restored::PutBack {
                assert!(d.d.0 == img, "not the original");
            }
        }
        std::fs::remove_dir_all(dir).unwrap();
    }
}

#[test]
fn short_writes_give_the_same_disk() {
    let (_, img) = stock_owner(11);
    let mut clean = MemDisk(img.clone());
    let p = plan(&mut clean, 2048, None, &ours(), Policy::FirstInstallOnly).unwrap();
    let (k, dir) = kept(&p, "short");
    write(&mut clean, &p, None, &k).unwrap();
    let mut d = Faulty::new(img);
    d.short = Some(2048);
    write(&mut d, &p, None, &k).unwrap();
    assert!(d.writes > 2);
    assert!(d.d.0 == clean.0, "short writes gave another disk");
    std::fs::remove_dir_all(dir).unwrap();
}

#[test]
fn a_mismatch_puts_the_old_bytes_back() {
    let (_, img) = stock_owner(12);
    let p = plan(&mut MemDisk(img.clone()), 2048, None, &ours(), Policy::FirstInstallOnly).unwrap();
    let (k, dir) = kept(&p, "mismatch");
    for (what, region) in [("read", 0), ("read", 1), ("write", 0), ("write", 1)] {
        let mut d = Faulty::new(img.clone());
        if what == "read" {
            d.garble_read_at = Some((p.regions[region].offset, 1));
        } else {
            d.garble_write_at = Some(p.regions[region].offset);
        }
        let e = write(&mut d, &p, None, &k).unwrap_err();
        assert!(matches!(e, WriteError::RolledBack(_)), "{what} {region}: {e}");
        assert!(d.d.0 == img, "{what} {region}: not the original");
    }
    std::fs::remove_dir_all(dir).unwrap();
}

#[test]
fn another_disk_between_the_check_and_the_write() {
    let (l, img) = stock_owner(13);
    let p = plan(&mut MemDisk(img.clone()), 2048, Some(img.len() as u64), &ours(), Policy::FirstInstallOnly).unwrap();
    let (k, dir) = kept(&p, "swap");
    // another iPod of the same model: another volume serial
    let other = build(&l, None, 14);
    let mut d = MemDisk(other.clone());
    assert!(matches!(write(&mut d, &p, Some(other.len() as u64), &k), Err(WriteError::NotTheSameDisk(_))));
    assert!(d.0 == other);
    // the same disk, another size reported
    let mut d = MemDisk(img.clone());
    assert!(matches!(write(&mut d, &p, Some(img.len() as u64 + 2048), &k), Err(WriteError::NotTheSameDisk(_))));
    assert!(d.0 == img);
    // the same identity, but its firmware changed since the check (a restore
    // in Finder, say): the bytes to change aren't as planned
    let mut changed = img.clone();
    let at = p.regions[1].offset as usize + 2048 / 4 + 16;
    changed[at] ^= 1;
    let mut d = MemDisk(changed.clone());
    assert!(matches!(write(&mut d, &p, None, &k), Err(WriteError::NotTheSameDisk(_))));
    assert!(d.0 == changed);
    // and a restore isn't applied to another disk either
    let mut d = MemDisk(other.clone());
    assert!(restore_with(&mut d, &p, None, &known).is_err());
    assert!(d.0 == other);
    std::fs::remove_dir_all(dir).unwrap();
}

/// The Deck's first install (2026-11-30): the plan read the boot sector
/// while KDE had the volume mounted, Linux's vfat had set its state byte,
/// and the clean unmount before the write cleared it. The write goes on;
/// another serial, label or BPB byte is still another volume
#[test]
fn a_volume_unmounted_since_the_plan_is_the_same_volume() {
    let (_, img) = stock_owner(15);
    let p = plan(&mut MemDisk(img.clone()), 2048, Some(img.len() as u64), &ours(), Policy::FirstInstallOnly).unwrap();
    let at = p.fat_boot_offset as usize;
    assert_eq!(fat_state_offset(&p.fat_boot), 0x41, "the synthetic music volume is FAT32");
    // the plan as read with the volume mounted: its state byte dirty
    let mut dirty = p.clone();
    dirty.fat_boot[0x41] |= 0x01;
    let (k, dir) = kept(&dirty, "dirty");
    let mut d = MemDisk(img.clone());
    write(&mut d, &dirty, Some(img.len() as u64), &k).unwrap();
    assert!(d.0 != img, "written");
    // and the other way: planned clean, written while marked dirty
    let mut marked = img.clone();
    marked[at + 0x41] |= 0x01;
    assert!(same_disk(&mut MemDisk(marked.clone()), &p, None).is_ok());
    // every other byte of the boot sector still tells volumes apart
    for off in [0x43, 0x47, 0x0d, 0x24, 0x40, 0x42, 0x1fe] {
        let mut other = img.clone();
        other[at + off] ^= 0x01;
        assert_eq!(same_disk(&mut MemDisk(other), &p, None), Err("another music volume".into()), "{off:#x}");
    }
    // FAT12/16 keep it at 0x25
    let mut fat16 = vec![0u8; 512];
    fat16[0x16] = 0x20;
    assert_eq!(fat_state_offset(&fat16), 0x25);
    let mut f16b = fat16.clone();
    f16b[0x25] = 1;
    assert!(same_fat_boot(&fat16, &f16b));
    f16b[0x41] = 1;
    assert!(!same_fat_boot(&fat16, &f16b));
    assert!(!same_fat_boot(&fat16, &fat16[..511]));
    std::fs::remove_dir_all(dir).unwrap();
}

/// M3: a kept plan is put back only onto sectors that hold its old or new
/// bytes, and only when it checks out against the disk and the table
#[test]
fn a_stale_or_planted_backup_writes_nothing() {
    let (_, img) = stock_owner(17);
    let p = plan(&mut MemDisk(img.clone()), 2048, None, &ours(), Policy::FirstInstallOnly).unwrap();
    // a Mixed disk the honest way, one that is put back: the bootloader's
    // sectors written, then the cable out inside the directory sector's
    // changed bytes (entry 0's len new, the rest of it old)
    let mut mixed = img.clone();
    let dir_at = p.regions[1].offset as usize;
    let b = p.regions[0].offset as usize;
    mixed[b..b + p.regions[0].new.len()].copy_from_slice(&p.regions[0].new);
    mixed[dir_at..dir_at + 532].copy_from_slice(&p.regions[1].new[..532]);
    assert_eq!(state(&mut MemDisk(mixed.clone()), &p).unwrap(), State::Mixed);
    assert_eq!(recovery_with(&mut MemDisk(mixed.clone()), &p, None, &known), Recovery::PutBack);
    // the directory new over a bootloader sector still old: no cut leaves
    // that (the directory goes last, after a sync), so it isn't put back
    let mut odd = img.clone();
    odd[dir_at..dir_at + 2048].copy_from_slice(&p.regions[1].new);
    odd[b + 2048..b + p.regions[0].new.len()].copy_from_slice(&p.regions[0].new[2048..]);
    assert_eq!(state(&mut MemDisk(odd.clone()), &p).unwrap(), State::Mixed);
    assert!(matches!(recovery_with(&mut MemDisk(odd.clone()), &p, None, &known), Recovery::Stale { .. }));

    // (a) since then something else changed a sector: foreign, nothing written
    let mut foreign = mixed.clone();
    foreign[b + 4096 + 7] ^= 0x40;
    let mut d = MemDisk(foreign.clone());
    assert!(matches!(recovery_with(&mut d, &p, None, &known), Recovery::Stale { .. }));
    assert!(restore_with(&mut d, &p, None, &known).is_err());
    assert!(d.0 == foreign);

    // (b) planted plans: another region offset, other old bytes for the
    // directory, a bootloader the app doesn't know, a wrong checksum
    let mut moved = p.clone();
    moved.regions[0].offset += 2048;
    let mut bad_old = p.clone();
    bad_old.regions[1].old[100] ^= 1;
    let mut bad_sum = p.clone();
    bad_sum.chksum ^= 1;
    bad_sum.regions[1].new[512 + 28] ^= 1;
    for (what, planted) in [("moved", &moved), ("old directory", &bad_old), ("checksum", &bad_sum)] {
        let mut d = MemDisk(mixed.clone());
        assert!(matches!(recovery_with(&mut d, planted, None, &known), Recovery::Stale { .. }), "{what}");
        assert!(restore_with(&mut d, planted, None, &known).is_err(), "{what}");
        assert!(d.0 == mixed, "{what}");
    }
    // the real table doesn't know the test bootloader
    let mut d = MemDisk(mixed.clone());
    assert!(matches!(recovery(&mut d, &p, None), Recovery::Stale { .. }));
    assert!(restore(&mut d, &p, None).is_err());
    assert!(d.0 == mixed);
    // another disk
    assert_eq!(recovery_with(&mut MemDisk(stock_owner(18).1), &p, None, &known), Recovery::NotThisDisk);
}

/// prepare.rs's recover acts on [`recovery`]'s decision; these are its cases
#[test]
fn recovery_decisions() {
    let (_, img) = stock_owner(19);
    let p = plan(&mut MemDisk(img.clone()), 2048, None, &ours(), Policy::FirstInstallOnly).unwrap();
    let (k, dir) = kept(&p, "recovery");
    let mut new_disk = MemDisk(img.clone());
    write(&mut new_disk, &p, None, &k).unwrap();
    let settle = |s: &str| Recovery::Settle { status: s.into() };
    assert_eq!(recovery_with(&mut MemDisk(img.clone()), &p, None, &known), settle("restored"));
    assert_eq!(recovery_with(&mut new_disk.clone(), &p, None, &known), settle("done"));
    // a first install cut inside its bootloader sectors: the directory is
    // the old one, so nothing is written
    let mut cut = img.clone();
    let b = p.regions[0].offset as usize;
    cut[b..b + 2048].copy_from_slice(&p.regions[0].new[..2048]);
    let mut d = MemDisk(cut.clone());
    assert_eq!(recovery_with(&mut d, &p, None, &known), settle("settled"));
    assert_eq!(restore_with(&mut d, &p, None, &known).unwrap(), Restored::Settled);
    assert!(d.0 == cut, "settling writes nothing");
    // and a new plan on that disk takes the gap's bytes as its "old"
    let again = plan(&mut d, 2048, None, &ours(), Policy::FirstInstallOnly).unwrap();
    assert_eq!(again.regions[0].old[..2048], p.regions[0].new[..2048]);
    std::fs::remove_dir_all(dir).unwrap();
}

/// The helper's add-bootloader, after its argument checks: the same writer
#[test]
fn the_helpers_first_install() {
    let (_, img) = stock_owner(20);
    let serial = plan(&mut MemDisk(img.clone()), 2048, None, &ours(), Policy::FirstInstallOnly).unwrap().volume_serial().unwrap();
    // written, and kept
    let run = scratch("helper-ok");
    let mut d = MemDisk(img.clone());
    let o = first_install(&mut d, 2048, Some(img.len() as u64), &ours(), serial, &run);
    assert_eq!(o.outcome, "written", "{:?}", o.detail);
    assert_eq!(load(&run).unwrap(), o.plan.clone().unwrap());
    assert_eq!(status(&run).as_deref(), Some("done"));
    assert_eq!(state(&mut d, o.plan.as_ref().unwrap()).unwrap(), State::New);
    std::fs::remove_dir_all(&run).unwrap();
    // another music volume than the one the app checked: refused, nothing
    // written, and no serial number in the words (N8)
    let run = scratch("helper-serial");
    let mut d = MemDisk(img.clone());
    let o = first_install(&mut d, 2048, None, &ours(), serial ^ 1, &run);
    assert_eq!(o.outcome, "refused");
    let words = o.detail.clone().unwrap();
    assert!(!words.contains(&format!("{serial:08x}")) && !words.contains(&format!("{:08x}", serial ^ 1)), "{words}");
    assert!(d.0 == img);
    assert!(!run.join("backup.json").exists());
    std::fs::remove_dir_all(&run).unwrap();
    // a bootloader already there: refused
    let present = build(&Layout::owner(0x736000 + 49_000, 0x736000), Some(&bootloader(49_000, 3)), 21);
    let run = scratch("helper-present");
    let mut d = MemDisk(present.clone());
    let o = first_install(&mut d, 2048, None, &ours(), serial, &run);
    assert_eq!(o.outcome, "refused");
    assert!(d.0 == present);
    std::fs::remove_dir_all(&run).unwrap();
    // a mismatch: rolled back; a cut: restore_failed, and the backup stays pending
    let run = scratch("helper-faults");
    for (garble, outcome, st) in [(true, "rolled_back", "restored"), (false, "restore_failed", "writing")] {
        let sub = run.join(outcome);
        let mut d = Faulty::new(img.clone());
        let p = plan(&mut MemDisk(img.clone()), 2048, None, &ours(), Policy::FirstInstallOnly).unwrap();
        if garble {
            // the plan and the check before writing read it first
            d.garble_read_at = Some((p.regions[0].offset, 2));
        } else {
            d.cut_after = Some(4096);
        }
        let o = first_install(&mut d, 2048, None, &ours(), serial, &sub);
        assert_eq!(o.outcome, outcome);
        assert_eq!(status(&sub).as_deref(), Some(st));
        if garble {
            assert!(d.d.0 == img);
        }
    }
    std::fs::remove_dir_all(&run).unwrap();
    // a link planted in the launch folder (the helper itself refuses a
    // folder that isn't empty; this is one planted after that check): it is
    // never followed, and its target is untouched
    #[cfg(unix)]
    {
        let base = scratch("helper-link");
        let victim = base.join("victim");
        std::fs::write(&victim, b"precious").unwrap();
        let run = base.join("run");
        std::fs::create_dir_all(&run).unwrap();
        std::os::unix::fs::symlink(&victim, run.join("backup.json.tmp")).unwrap();
        let mut d = MemDisk(img.clone());
        let o = first_install(&mut d, 2048, None, &ours(), serial, &run);
        assert_eq!(o.outcome, "written", "{:?}", o.detail);
        assert_eq!(std::fs::read(&victim).unwrap(), b"precious");
        std::fs::remove_dir_all(&base).unwrap();
    }
}

/// Round 2's probe (N2): a temporary file a crash left doesn't block the
/// backup's status, so it doesn't stay pending for good
#[test]
fn a_leftover_temporary_file_doesnt_block_the_status() {
    let (_, img) = stock_owner(24);
    let p = plan(&mut MemDisk(img), 2048, None, &ours(), Policy::FirstInstallOnly).unwrap();
    let root = scratch("bootwrite-leftover");
    let dir = root.join("20261116-030000");
    keep(&p, &dir).unwrap();
    std::fs::write(dir.join("status.tmp"), b"done").unwrap();
    set_status(&dir, "settled").unwrap();
    assert_eq!(status(&dir).as_deref(), Some("settled"));
    assert!(pending(&root).is_empty());
    std::fs::remove_dir_all(&root).unwrap();
}

/// N5: a FIFO where a backup file should be is refused at once, not waited on
#[cfg(unix)]
#[test]
fn a_fifo_in_place_of_the_backup_is_refused_without_waiting() {
    let dir = scratch("bootwrite-fifo");
    let c = std::ffi::CString::new(dir.join("backup.json").to_string_lossy().as_bytes()).unwrap();
    // SAFETY: a NUL-terminated path
    assert_eq!(unsafe { libc::mkfifo(c.as_ptr(), 0o600) }, 0);
    std::fs::write(dir.join("backup.json.sha256"), "00  backup.json\n").unwrap();
    let start = std::time::Instant::now();
    assert!(load(&dir).is_err());
    assert!(start.elapsed() < std::time::Duration::from_secs(2));
    std::fs::remove_dir_all(&dir).unwrap();
}

#[test]
fn hex_in_a_backup_is_ascii_only() {
    #[derive(Deserialize)]
    struct H {
        #[serde(with = "hexbytes")]
        v: Vec<u8>,
    }
    assert_eq!(serde_json::from_str::<H>(r#"{"v":"00ff"}"#).unwrap().v, vec![0, 0xff]);
    // a multi-byte character used to split inside a character and panic (L9)
    for bad in [r#"{"v":"0é"}"#, r#"{"v":"éé"}"#, r#"{"v":"0"}"#, r#"{"v":"zz"}"#, r#"{"v":"+1"}"#] {
        assert!(serde_json::from_str::<H>(bad).is_err(), "{bad}");
    }
}

// The iPod photo: its AUPD follows OSOS directly, so a bootloader moves it

fn photo_file(len: usize, seed: u64) -> BootFile {
    parse_ipod_file(&ipod_file_for(PatcherModel::Photo, &bootloader(len, seed))).unwrap()
}

/// The test table's bootloader to write on the photo (seed 402, rw-bl2's size)
fn photo_ours() -> BootFile {
    photo_file(56_488, 402)
}

fn photo_known(sha: &str) -> bool {
    sha == photo_ours().payload_sha256
}

/// The photo with upstream's v4.0 (the test table's "replaced", seed 400) as
/// Rockbox Utility leaves Apple's 1.2.1: OSOS 0x523514 long, v4.0 at
/// 0x523600, AUPD at 0x534000
fn photo_v4(seed: u64) -> (Layout, Vec<u8>) {
    let l = Layout::photo(0x523600 + 49_988, 0x523600, 0x534000);
    let img = build(&l, Some(&bootloader(49_988, 400)), seed);
    (l, img)
}

/// What a write changed lies in its regions only
fn only_regions_changed(before: &[u8], after: &[u8], p: &Plan) {
    let in_region = |i: usize| p.regions.iter().any(|r| (r.offset as usize..r.offset as usize + r.new.len()).contains(&i));
    if let Some(i) = (0..before.len()).find(|&i| before[i] != after[i] && !in_region(i)) {
        panic!("{i:#x} changed outside the regions");
    }
}

/// AUPD's bytes, where a disk's directory puts them
fn aupd(img: &[u8]) -> Vec<u8> {
    let l = crate::fwpart::read_layout(&mut MemDisk(img.to_vec()), 512).unwrap();
    let a = l.images[1];
    let at = l.fw_offset as usize + a.dev_offset as usize;
    img[at..at + a.len as usize].to_vec()
}

#[test]
fn a_photo_first_install_moves_its_aupd() {
    let l = Layout::photo_stock();
    let img = build(&l, None, 200);
    let mut d = MemDisk(img.clone());
    let p = plan(&mut d, 512, None, &photo_ours(), Policy::Replaceable).unwrap();
    assert_eq!(p.entry_offset, 0x4cc000);
    assert_eq!(p.padded, 56_832);
    assert_eq!(p.existing, Existing::None);
    // devOffset0 + entryOffset + padded - devOffset1 + a sector
    let delta = 0x4400 + 0x4cc000 + 56_832 - 0x4d0600 + 512;
    assert_eq!(p.delta, delta);
    assert_eq!(p.version, 2);
    let fw = l.fw_start() as u64;
    assert_eq!(p.regions.len(), 3);
    assert_eq!(p.regions[0].offset, fw + 0x4d0600 + delta as u64);
    // from a sector before AUPD's data to its end, rounded up to a sector
    let block = (0x4d0600 + 512 + PHOTO_AUPD_LEN as u64).div_ceil(512) * 512 - 0x4d0600;
    assert_eq!(p.regions[0].new.len() as u64, block);
    // the bootloader's sectors end where the moved bytes begin
    assert_eq!(p.regions[1].offset + p.padded as u64, p.regions[0].offset);
    check_plan_with(&mut MemDisk(img.clone()), &p, None, &photo_known).unwrap();

    let (k, dir) = kept(&p, "photo-first");
    // the backup holds the moved bytes, old and new, as hex
    let size = std::fs::metadata(k.dir().join("backup.json")).unwrap().len();
    assert!(size > 4 * block && size < MAX_BACKUP, "{size}");
    write(&mut d, &p, None, &k).unwrap();
    only_regions_changed(&img, &d.0, &p);
    let after = crate::fwpart::read_layout(&mut d, 512).unwrap();
    assert_eq!(after.images[1].dev_offset, 0x4d0600 + delta);
    assert!(aupd(&d.0) == aupd(&img), "AUPD isn't the same where it is now");
    let info = crate::diskinfo::read(&mut d, 512, None).unwrap();
    assert_eq!(crate::diskinfo::readiness(&info), crate::diskinfo::Readiness::Ready);
    assert_eq!(state(&mut d, &p).unwrap(), State::New);
    check_plan_with(&mut d, &p, None, &photo_known).unwrap();
    assert_eq!(recovery_with(&mut d.clone(), &p, None, &photo_known), Recovery::Settle { status: "done".into() });

    // the same bootloader again: nothing moves, nothing changes
    let again = plan(&mut d, 512, None, &photo_ours(), Policy::AllowKnown).unwrap();
    assert_eq!(again.delta, 0);
    assert!(again.regions.iter().all(|r| r.old == r.new));
    std::fs::remove_dir_all(dir).unwrap();
}

#[test]
fn the_photo_s_v4_is_replaced_and_its_aupd_moves() {
    let (_, img) = photo_v4(201);
    let mut d = MemDisk(img.clone());
    let e = plan(&mut d, 512, None, &photo_ours(), Policy::FirstInstallOnly).unwrap_err();
    assert_eq!(e, BootError::AlreadyInstalled { known: Some("test: replaced".into()) });
    let p = plan(&mut d, 512, None, &photo_ours(), Policy::Replaceable).unwrap();
    assert_eq!(p.existing, Existing::Known { name: "test: replaced".into() });
    assert_eq!(p.entry_offset, 0x523600);
    assert_eq!(p.delta, 0x4400 + 0x523600 + 56_832 - 0x534000 + 512);
    let (k, dir) = kept(&p, "photo-v4");
    write(&mut d, &p, None, &k).unwrap();
    only_regions_changed(&img, &d.0, &p);
    assert!(aupd(&d.0) == aupd(&img));
    match crate::diskinfo::read(&mut d, 512, None).unwrap().bootloader {
        crate::diskinfo::Bootloader::Installed { known, bytes, .. } => {
            assert_eq!(known.as_deref(), Some("test: writes"));
            assert_eq!(bytes, 56_488);
        }
        b => panic!("{b:?}"),
    }
    std::fs::remove_dir_all(dir).unwrap();
}

/// Replaceable replaces only what the table marks to be replaced, on its model
#[test]
fn what_a_first_install_of_rockwheel_replaces() {
    let at = |len: usize, seed: u64| {
        let l = Layout::photo(0x523600 + len as u32, 0x523600, 0x534000);
        build(&l, Some(&bootloader(len, seed)), 202 + seed)
    };
    // the earlier RockWheel bootloader is kept, ours is there, a stranger's
    for (img, known) in [(at(56_232, 401), Some("test: kept")), (at(56_488, 402), Some("test: writes")), (at(50_000, 9), None)] {
        let e = plan(&mut MemDisk(img), 512, None, &photo_ours(), Policy::Replaceable).unwrap_err();
        assert_eq!(e, BootError::AlreadyInstalled { known: known.map(str::to_string) });
    }
    // none on a Video: written as before
    assert!(plan(&mut MemDisk(stock_owner(25).1), 2048, None, &ours(), Policy::Replaceable).is_ok());
    // a photo's bootloader on a Video's disk, and the other way round
    assert_eq!(
        plan(&mut MemDisk(stock_owner(26).1), 2048, None, &photo_ours(), Policy::Replaceable),
        Err(BootError::WrongModel { disk: PatcherModel::Video, file: PatcherModel::Photo })
    );
    assert_eq!(
        plan(&mut MemDisk(build(&Layout::photo_stock(), None, 27)), 512, None, &ours(), Policy::Replaceable),
        Err(BootError::WrongModel { disk: PatcherModel::Photo, file: PatcherModel::Video })
    );
}

/// The layouts where a move wouldn't mean what ipodpatcher assumes
#[test]
fn moves_it_refuses() {
    let refuse = |l: &Layout, why: &str| {
        let img = build(l, None, 210);
        let e = plan(&mut MemDisk(img), 512, None, &photo_ours(), Policy::Replaceable).unwrap_err();
        assert!(e.to_string().contains(why), "{why}: {e}");
    };
    // AUPD starting inside OSOS
    refuse(&Layout::photo(0x4cbff8, 0, 0x4d0200), "aren't in order");
    // AUPD not on a sector
    refuse(&Layout::photo(0x4cbff8, 0, 0x4d0610), "on a sector");
    // the moved bytes would end past the partition: they end at 0x5ec400,
    // 12,130 sectors
    let mut l = Layout::photo_stock();
    l.fw_sectors = 12_129;
    refuse(&l, "past the next image");
    l.fw_sectors = 12_130;
    assert!(plan(&mut MemDisk(build(&l, None, 211)), 512, None, &photo_ours(), Policy::Replaceable).is_ok());
    // a version-2 directory (fwoffset is the partition's start)
    let l = Layout::photo_stock();
    let mut img = build(&l, None, 212);
    img[l.fw_start() + 0x10a] = 2;
    let e = plan(&mut MemDisk(img), 512, None, &photo_ours(), Policy::Replaceable).unwrap_err();
    assert!(matches!(e, BootError::Unusual(_)), "{e}");
    // more than 16 MB to move is a move like any other (version 3's), as
    // long as it ends inside the partition
    let mut big = crate::fwpart::read_layout(&mut MemDisk(build(&Layout::photo_stock(), None, 213)), 512).unwrap();
    big.images[1].len = MAX_MOVE as u32 * 4;
    big.fw_size = 1 << 30;
    assert!(matches!(move_for(&big, 0x4d0600 + 1, 0), Ok(Some(_))));
    big.fw_size = 0x4d0600 + MAX_MOVE * 4;
    assert!(matches!(move_for(&big, 0x4d0600 + 1, 0), Err(BootError::NoRoom { .. })));
}

#[test]
fn a_mismatch_on_the_photo_puts_everything_back() {
    let img = build(&Layout::photo_stock(), None, 220);
    let p = plan(&mut MemDisk(img.clone()), 512, None, &photo_ours(), Policy::Replaceable).unwrap();
    let (k, dir) = kept(&p, "photo-mismatch");
    for (what, region) in [("read", 0), ("read", 1), ("read", 2), ("write", 0), ("write", 1), ("write", 2)] {
        let mut d = Faulty::new(img.clone());
        if what == "read" {
            d.garble_read_at = Some((p.regions[region].offset, 1));
        } else {
            d.garble_write_at = Some(p.regions[region].offset);
        }
        let e = write(&mut d, &p, None, &k).unwrap_err();
        assert!(matches!(e, WriteError::RolledBack(_)), "{what} {region}: {e}");
        assert!(d.d.0 == img, "{what} {region}: not the original");
    }
    // short writes: the same disk as one write each
    let mut clean = MemDisk(img.clone());
    write(&mut clean, &p, None, &k).unwrap();
    let mut d = Faulty::new(img.clone());
    d.short = Some(4096);
    write(&mut d, &p, None, &k).unwrap();
    assert!(d.writes > 250);
    assert!(d.d.0 == clean.0, "short writes gave another disk");
    std::fs::remove_dir_all(dir).unwrap();
}

/// A cut while putting back on the photo: the directory goes back first. 10
/// bytes into it nothing has changed yet (its first 16 bytes are the same old
/// and new): the disk is the new one. 100 bytes in, the directory is the old
/// one again with the rest still new, and 1,000 bytes into the bootloader's
/// old bytes the same; so is a cut inside the moved bytes, which go back
/// last: all are put back to the original.
#[test]
fn a_cut_during_the_putting_back_on_the_photo() {
    for (name, img) in [("first", build(&Layout::photo_stock(), None, 230)), ("v4", photo_v4(231).1)] {
        cut_back_on_the_photo(name, img);
    }
}

fn cut_back_on_the_photo(name: &str, img: Vec<u8>) {
    let p = plan(&mut MemDisk(img.clone()), 512, None, &photo_ours(), Policy::Replaceable).unwrap();
    let (k, dir) = kept(&p, &format!("photo-cutback-{name}"));
    let total: u64 = p.regions.iter().map(|r| r.new.len() as u64).sum();
    // and inside the moved bytes' putting back, the last to go back
    let block = p.regions[0].new.len() as u64;
    let moved_back = total + 512 + 56_832;
    for (cut, then, restored) in [
        (total + 10, State::New, Restored::WasNew),
        (total + 100, State::Mixed, Restored::PutBack),
        (total + 512 + 1000, State::Mixed, Restored::PutBack),
        (moved_back + 1, State::Mixed, Restored::PutBack),
        (moved_back + block / 2, State::Mixed, Restored::PutBack),
        (moved_back + block - 1, State::Mixed, Restored::PutBack),
    ] {
        let mut d = Faulty::new(img.clone());
        d.garble_read_at = Some((p.regions[2].offset, 1));
        d.cut_after = Some(cut);
        let e = write(&mut d, &p, None, &k).unwrap_err();
        assert!(matches!(e, WriteError::RestoreFailed { .. }), "{e}");
        d.cut = false;
        d.cut_after = None;
        assert_eq!(state(&mut d, &p).unwrap(), then, "{cut}");
        assert_eq!(restore_with(&mut d, &load(&dir.join("backup")).unwrap(), None, &photo_known).unwrap(), restored);
        if restored == Restored::PutBack {
            assert!(d.d.0 == img, "not the original");
        }
    }
    std::fs::remove_dir_all(dir).unwrap();
}

/// A kept move is put back only when it checks out: its moved bytes, where
/// they go and what they were, and the directory's moved devOffsets
#[test]
fn a_stale_or_planted_move_writes_nothing() {
    let img = build(&Layout::photo_stock(), None, 240);
    let p = plan(&mut MemDisk(img.clone()), 512, None, &photo_ours(), Policy::Replaceable).unwrap();
    // cut before the directory: the moved images and the bootloader written
    let mut mixed = img.clone();
    for r in &p.regions[..2] {
        mixed[r.offset as usize..r.offset as usize + r.new.len()].copy_from_slice(&r.new);
    }
    assert_eq!(state(&mut MemDisk(mixed.clone()), &p).unwrap(), State::Mixed);
    // the old directory, but AUPD's old bytes overwritten: put back, never settled
    assert_eq!(recovery_with(&mut MemDisk(mixed.clone()), &p, None, &photo_known), Recovery::PutBack);
    let mut d = MemDisk(mixed.clone());
    assert_eq!(restore_with(&mut d, &p, None, &photo_known).unwrap(), Restored::PutBack);
    assert!(d.0 == img);

    let planted = |f: &dyn Fn(&mut Plan)| {
        let mut q = p.clone();
        f(&mut q);
        q
    };
    let cases: Vec<(&str, Plan)> = vec![
        ("a moved byte", planted(&|q| q.regions[0].new[1000] ^= 1)),
        ("an old byte where the images go", planted(&|q| q.regions[0].old[10] ^= 1)),
        ("an old byte of the bootloader's sectors", planted(&|q| q.regions[1].old[100] ^= 1)),
        ("another delta", planted(&|q| q.delta += 512)),
        ("the moved bytes elsewhere", planted(&|q| q.regions[0].offset += 512)),
        ("AUPD's new devOffset", planted(&|q| q.regions[2].new[52] ^= 1)),
        ("no moved region", planted(&|q| {
            q.regions.remove(0);
        })),
        ("no delta", planted(&|q| q.delta = 0)),
        ("a moved region without a delta", planted(&|q| {
            q.delta = 0;
            q.regions.remove(0);
        })),
    ];
    for (what, q) in &cases {
        let mut d = MemDisk(mixed.clone());
        assert!(matches!(recovery_with(&mut d, q, None, &photo_known), Recovery::Stale { .. }), "{what}");
        assert!(restore_with(&mut d, q, None, &photo_known).is_err(), "{what}");
        assert!(d.0 == mixed, "{what}");
    }
    // the real table knows the test table's bootloader to write
    assert_eq!(recovery(&mut MemDisk(mixed.clone()), &p, None), Recovery::PutBack);
}

/// The helper replaces the photo's v4.0, moving AUPD
#[test]
fn the_helpers_first_install_on_the_photo() {
    let (_, img) = photo_v4(250);
    let serial = plan(&mut MemDisk(img.clone()), 512, None, &photo_ours(), Policy::Replaceable).unwrap().volume_serial().unwrap();
    let run = scratch("helper-photo");
    let mut d = MemDisk(img.clone());
    let o = first_install(&mut d, 512, Some(img.len() as u64), &photo_ours(), serial, &run);
    assert_eq!(o.outcome, "written", "{:?}", o.detail);
    assert_eq!(o.plan.as_ref().unwrap().regions.len(), 3);
    assert_eq!(status(&run).as_deref(), Some("done"));
    assert!(aupd(&d.0) == aupd(&img));
    std::fs::remove_dir_all(&run).unwrap();
}

/// Windows' next run after a cut: the helper settles the app's pending
/// backup first, as a Mac's next run does
#[test]
fn the_helper_settles_a_pending_backup_first() {
    let img = build(&Layout::photo_stock(), None, 260);
    let p = plan(&mut MemDisk(img.clone()), 512, None, &photo_ours(), Policy::Replaceable).unwrap();
    let serial = p.volume_serial().unwrap();
    // cut inside the moved bytes: put back to the original
    let mut cut = img.clone();
    let r = &p.regions[0];
    cut[r.offset as usize..r.offset as usize + 4096].copy_from_slice(&r.new[..4096]);
    let mut d = MemDisk(cut);
    let s = settle_pending(&mut d, &p, None, serial);
    assert_eq!((s.outcome.as_str(), s.status.as_deref()), ("put_back", Some("restored")), "{s:?}");
    assert!(d.0 == img);
    // then a fresh plan is the same plan
    assert_eq!(plan(&mut d, 512, None, &photo_ours(), Policy::Replaceable).unwrap(), p);
    // nothing written yet: restored, nothing written
    let s = settle_pending(&mut d, &p, None, serial);
    assert_eq!((s.outcome.as_str(), s.status.as_deref()), ("settled", Some("restored")));
    // another volume's backup, or the iPod changed since: nothing written
    assert_eq!(settle_pending(&mut d, &p, None, serial ^ 1).outcome, "not_this_disk");
    let mut changed = img.clone();
    changed[r.offset as usize + 9] ^= 0x10;
    let mut d = MemDisk(changed.clone());
    let s = settle_pending(&mut d, &p, None, serial);
    assert_eq!((s.outcome.as_str(), s.status.as_deref()), ("stale", Some("stale")), "{s:?}");
    assert!(d.0 == changed);
}

/// The cable out at each single write call, the writes 256 KB at most (so
/// the photo's moved bytes take five): as one call ends, and one byte into the
/// next. Reconnected, the backup puts the disk back to the original or leaves
/// it new, byte for byte.
#[test]
fn a_cut_at_each_write_call_on_the_photo() {
    const CALL: u64 = 256 << 10;
    for (name, img) in [("first", build(&Layout::photo_stock(), None, 270)), ("v4", photo_v4(271).1)] {
        let p = plan(&mut MemDisk(img.clone()), 512, None, &photo_ours(), Policy::Replaceable).unwrap();
        let (k, dir) = kept(&p, &format!("photo-calls-{name}"));
        let mut clean = Faulty::new(img.clone());
        clean.short = Some(CALL as usize);
        write(&mut clean, &p, None, &k).unwrap();
        let new_img = clean.d.0.clone();
        // the bytes written when each call ends
        let mut ends = Vec::new();
        let mut sum = 0u64;
        for r in &p.regions {
            let mut left = r.new.len() as u64;
            while left > 0 {
                let n = left.min(CALL);
                sum += n;
                left -= n;
                ends.push(sum);
            }
        }
        assert_eq!(ends.len(), clean.writes);
        assert!(ends.len() >= 7, "{}", ends.len());
        let mut seen = std::collections::BTreeSet::new();
        for &end in &ends {
            for cut in [end, end + 1] {
                let mut d = Faulty::new(img.clone());
                d.short = Some(CALL as usize);
                d.cut_after = Some(cut);
                if write(&mut d, &p, None, &k).is_ok() {
                    // the last call's end: everything was written before the cut
                    assert_eq!(cut, sum + 1);
                    continue;
                }
                d.cut = false;
                d.cut_after = None;
                let after = state(&mut d, &p).unwrap();
                let r = restore_with(&mut d, &load(&dir.join("backup")).unwrap(), None, &photo_known).unwrap();
                let fin = if d.d.0 == img { "original" } else if d.d.0 == new_img { "new" } else { "NEITHER" };
                assert_ne!(fin, "NEITHER", "{name}: cut after {cut} bytes: {after:?}, {r:?}");
                seen.insert(format!("{after:?} {r:?} {fin}"));
            }
        }
        eprintln!("{name}: {} write calls; {seen:?}", ends.len());
        std::fs::remove_dir_all(dir).unwrap();
    }
}

/// Inside one region the sectors may reach the disk in any order (a drive's
/// cache): written back to front and cut halfway, in the moved bytes, then
/// in the bootloader's after the moved bytes were all written, it is put
/// back to the original
#[test]
fn sectors_of_a_region_out_of_order() {
    let img = build(&Layout::photo_stock(), None, 280);
    let p = plan(&mut MemDisk(img.clone()), 512, None, &photo_ours(), Policy::Replaceable).unwrap();
    let back_to_front = |disk: &mut Vec<u8>, r: &Region| {
        let n = r.new.len() / 512;
        for s in (n / 2..n).rev() {
            let at = r.offset as usize + s * 512;
            disk[at..at + 512].copy_from_slice(&r.new[s * 512..s * 512 + 512]);
        }
    };
    let mut half_moved = img.clone();
    back_to_front(&mut half_moved, &p.regions[0]);
    let mut half_boot = img.clone();
    let m = &p.regions[0];
    half_boot[m.offset as usize..m.offset as usize + m.new.len()].copy_from_slice(&m.new);
    back_to_front(&mut half_boot, &p.regions[1]);
    for (what, disk) in [("the moved bytes", half_moved), ("the bootloader's", half_boot)] {
        let mut d = MemDisk(disk);
        assert_eq!(state(&mut d, &p).unwrap(), State::Mixed, "{what}");
        assert_eq!(recovery_with(&mut d, &p, None, &photo_known), Recovery::PutBack, "{what}");
        assert_eq!(restore_with(&mut d, &p, None, &photo_known).unwrap(), Restored::PutBack, "{what}");
        assert!(d.0 == img, "{what}: not the original");
    }
}

/// Review of part 1, P1: a planted move plan made coherent with itself, on
/// a photo whose install finished. Its moved region is the disk's now
/// ("old"), its bootloader's old bytes 0xa5, its old entry 0 another
/// checksum and loadAddr: before the fix it was put back, and the photo
/// started nothing. Now its old checksum isn't the disk's, and no cut leaves
/// the moved bytes old under a new bootloader and directory: nothing is
/// written. With the true old fields kept, the order alone refuses it.
#[test]
fn a_coherent_planted_move_plan_on_an_installed_photo() {
    let img = build(&Layout::photo_stock(), None, 240);
    let p = plan(&mut MemDisk(img.clone()), 512, None, &photo_ours(), Policy::Replaceable).unwrap();
    let mut installed = img.clone();
    for r in &p.regions {
        installed[r.offset as usize..r.offset as usize + r.new.len()].copy_from_slice(&r.new);
    }
    assert_eq!(recovery_with(&mut MemDisk(installed.clone()), &p, None, &photo_known), Recovery::Settle { status: "done".into() });
    let planted = |fields: bool| {
        let mut q = p.clone();
        let (dest, block) = (q.regions[0].offset as usize, q.regions[0].new.len());
        let boot_at = q.regions[1].offset as usize;
        let src = dest - q.delta as usize;
        let src_end = src + block;
        let x = q.regions[2].old.windows(8).position(|w| w == b"!ATAsoso").unwrap();
        if fields {
            q.regions[2].old[x + 28..x + 32].copy_from_slice(&0xdead_beefu32.to_le_bytes());
            q.regions[2].old[x + 36..x + 40].copy_from_slice(&0x1234_5678u32.to_le_bytes());
        }
        for b in q.regions[1].old.iter_mut() {
            *b = 0xa5;
        }
        q.regions[0].old = installed[dest..dest + block].to_vec();
        let mut was = installed[src.min(boot_at)..boot_at].to_vec();
        was.extend_from_slice(&q.regions[1].old[src.max(boot_at) - boot_at..dest - boot_at]);
        was.extend_from_slice(&q.regions[0].old[..src_end - dest]);
        q.regions[0].new = was;
        q
    };
    for (what, q, why) in [
        ("the reviewer's", planted(true), "old checksum"),
        ("with the true old fields", planted(false), "cut"),
    ] {
        let mut d = MemDisk(installed.clone());
        match recovery_with(&mut d, &q, None, &photo_known) {
            Recovery::Stale { why: w } => assert!(w.contains(why), "{what}: {w}"),
            r => panic!("{what}: {r:?}"),
        }
        assert!(restore_with(&mut d, &q, None, &photo_known).is_err(), "{what}");
        assert!(d.0 == installed, "{what}: written");
    }
}

/// P1's binding on a replace: the old bootloader the backup names must be
/// the one its old bytes are, with a bootloader's loadAddr
#[test]
fn a_replace_s_old_bootloader_is_the_one_named() {
    let (_, img) = photo_v4(290);
    let p = plan(&mut MemDisk(img.clone()), 512, None, &photo_ours(), Policy::Replaceable).unwrap();
    check_plan_with(&mut MemDisk(img.clone()), &p, None, &photo_known).unwrap();
    let mut other_bytes = p.clone();
    other_bytes.regions[1].old[100] ^= 1;
    let mut other_name = p.clone();
    other_name.existing = Existing::Known { name: "test: kept".into() };
    let mut load = p.clone();
    let x = load.regions[2].old.windows(8).position(|w| w == b"!ATAsoso").unwrap();
    load.regions[2].old[x + 36..x + 40].copy_from_slice(&0x1000_0000u32.to_le_bytes());
    for (what, q) in [("other bytes", other_bytes), ("another name", other_name), ("loadAddr", load)] {
        let e = check_plan_with(&mut MemDisk(img.clone()), &q, None, &photo_known).unwrap_err();
        assert!(e.contains("old bootloader") || e.contains("old checksum") || e.contains("moved bytes") || e.contains("directory sectors"), "{what}: {e}");
    }
}

/// A firmware whose checksum isn't its bytes' sum isn't one to write to
#[test]
fn a_wrong_osos_checksum_is_refused() {
    let l = Layout::photo_stock();
    let mut img = build(&l, None, 291);
    let dir = l.fw_start() + 0x4200;
    img[dir + 28] ^= 1;
    let e = plan(&mut MemDisk(img), 512, None, &photo_ours(), Policy::Replaceable).unwrap_err();
    assert!(matches!(e, BootError::Unusual(ref w) if w.contains("checksum")), "{e}");
}

// ---- Moves above MAX_MOVE: version 3, moved.bin beside the JSON

/// The bootloader of the big layouts: at 2048 one that runs past RSRC (as
/// `a_bigger_bootloader_moves_rsrc_and_aupd`), at 512 the usual size
fn big_ours(sector: u32) -> BootFile {
    let len = if sector == 2048 { 60_000 } else { 51_988 };
    parse_ipod_file(&ipod_file(&bootloader(len, 51))).unwrap()
}

fn big_known(sector: u32) -> impl Fn(&str) -> bool {
    let sha = big_ours(sector).payload_sha256;
    move |s: &str| s == sha
}

/// A big layout's disk and its version-3 plan, kept with its moved.bin
fn big_kept(sector: u32, seed: u64, name: &str) -> (Vec<u8>, Plan, Kept, PathBuf) {
    let img = build(&Layout::big(sector), None, seed);
    let mut d = MemDisk(img.clone());
    let p = plan(&mut d, sector, None, &big_ours(sector), Policy::Replaceable).unwrap();
    let dir = scratch(&format!("bootwrite-big-{name}-{sector}"));
    let k = keep_from_disk(&p, &dir.join("backup"), &mut d).unwrap();
    (img, p, k, dir)
}

/// Every byte outside the regions and the moved images' new place is as it was
fn only_v3_changed(before: &[u8], after: &[u8], p: &Plan) {
    let m = p.moved.as_ref().unwrap();
    let mut spans: Vec<(usize, usize)> = p.regions.iter().map(|r| (r.offset as usize, r.offset as usize + r.new.len())).collect();
    spans.push((m.offset as usize, (m.offset + m.len) as usize));
    let inside = |i: usize| spans.iter().any(|&(a, b)| (a..b).contains(&i));
    assert!((0..before.len()).filter(|&i| before[i] != after[i]).all(inside), "a byte changed outside");
}

#[test]
fn a_move_above_16_mb_keeps_its_bytes_once_in_a_binary_file() {
    for sector in [512u32, 2048] {
        let (img, p, k, dir) = big_kept(sector, 300 + sector as u64, "plan");
        let l = Layout::big(sector);
        assert_eq!((p.version, p.regions.len()), (3, 2), "{sector}");
        let m = p.moved.as_ref().unwrap();
        assert!(m.len > MAX_MOVE, "{sector}: {} bytes", m.len);
        assert_eq!(m.bytes, m.len + p.delta as u64);
        assert_eq!(m.offset, l.fw_start() as u64 + l.images[1].dev_offset as u64 + p.delta as u64);
        // the files: moved.bin once, binary; the JSON small
        let back = dir.join("backup");
        assert_eq!(std::fs::metadata(back.join(MOVED_FILE)).unwrap().len(), m.bytes);
        let json = std::fs::metadata(back.join("backup.json")).unwrap().len();
        assert!(json < 600_000, "{sector}: {json}");
        let src = m.offset - p.delta as u64;
        assert!(std::fs::read(back.join(MOVED_FILE)).unwrap() == img[src as usize..(src + m.bytes) as usize]);
        assert_eq!(load(&back).unwrap(), p);
        // the write
        let mut d = MemDisk(img.clone());
        write(&mut d, &p, None, &k).unwrap();
        only_v3_changed(&img, &d.0, &p);
        // every image after OSOS is where the directory now says, the same bytes
        let after = crate::fwpart::read_layout(&mut d, sector).unwrap();
        for (i, im) in l.images.iter().enumerate().skip(1) {
            let was = l.fw_offset() + im.dev_offset as usize;
            let now = l.fw_offset() + after.images[i].dev_offset as usize;
            assert_eq!(after.images[i].dev_offset, im.dev_offset + p.delta, "{sector}: image {i}");
            assert!(d.0[now..now + im.len as usize] == img[was..was + im.len as usize], "{sector}: image {i}'s bytes");
        }
        let info = crate::diskinfo::read(&mut d, sector, None).unwrap();
        assert_eq!(crate::diskinfo::readiness(&info), crate::diskinfo::Readiness::Ready);
        assert_eq!(state(&mut d, &load(&back).unwrap()).unwrap(), State::New);
        // a copy of the backup elsewhere (the helper's into the app's) reads the same
        let copy = dir.join("copy");
        let c = keep_copy(&p, &copy, &back).unwrap();
        assert_eq!(load(c.dir()).unwrap(), p);
        assert!(std::fs::read(copy.join(MOVED_FILE)).unwrap() == std::fs::read(back.join(MOVED_FILE)).unwrap());
        // and `keep` of a loaded plan copies from where it was loaded
        let again = dir.join("again");
        keep(&load(&copy).unwrap(), &again).unwrap();
        assert_eq!(load(&again).unwrap(), p);
        std::fs::remove_dir_all(dir).unwrap();
    }
}

/// A fresh plan's moved bytes come from the disk, held to the plan's hashes:
/// one changed since isn't kept; nor is a plan with no moved.bin to copy
#[test]
fn a_big_backup_is_the_disk_s_bytes() {
    let img = build(&Layout::big(512), None, 310);
    let p = plan(&mut MemDisk(img.clone()), 512, None, &big_ours(512), Policy::Replaceable).unwrap();
    let dir = scratch("bootwrite-big-changed");
    let mut changed = img.clone();
    let m = p.moved.as_ref().unwrap();
    changed[(m.offset + m.len / 2) as usize] ^= 1;
    assert!(keep_from_disk(&p, &dir.join("a"), &mut MemDisk(changed)).is_err());
    assert!(load(&dir.join("a")).is_err(), "no JSON without its moved.bin");
    assert!(keep(&p, &dir.join("b")).is_err());
    std::fs::remove_dir_all(dir).unwrap();
}

/// moved.bin damaged or gone: nothing is written, and a pending backup of it
/// is damaged, never put back or planned over
#[test]
fn a_big_backup_s_moved_bin_must_be_as_kept() {
    let (img, p, k, dir) = big_kept(512, 320, "damaged");
    let back = dir.join("backup");
    let file = back.join(MOVED_FILE);
    let good = std::fs::read(&file).unwrap();
    let mut bad = good.clone();
    bad[good.len() - 10] ^= 1;
    std::fs::write(&file, &bad).unwrap();
    let mut d = MemDisk(img.clone());
    assert!(matches!(write(&mut d, &p, None, &k), Err(WriteError::Backup(_))));
    assert!(d.0 == img, "written");
    let loaded = load(&back).unwrap();
    assert!(matches!(recovery_with(&mut d, &loaded, None, &big_known(512)), Recovery::Damaged { .. }));
    assert!(restore_with(&mut d, &loaded, None, &big_known(512)).is_err());
    std::fs::remove_file(&file).unwrap();
    assert!(matches!(recovery_with(&mut d, &loaded, None, &big_known(512)), Recovery::Damaged { .. }));
    let s = settle_pending(&mut d, &loaded, None, p.volume_serial().unwrap());
    assert_eq!((s.outcome.as_str(), s.status), ("damaged", None));
    assert!(d.0 == img, "written");
    // another disk's damaged backup is only not this disk's
    let other = build(&Layout::big(512), None, 321);
    assert_eq!(recovery_with(&mut MemDisk(other), &loaded, None, &big_known(512)), Recovery::NotThisDisk);
    std::fs::remove_dir_all(dir).unwrap();
}

/// The cable out at each chunk of a big move (as one ends, and halfway into
/// the next), in the bootloader's sectors and the directory's: reconnected,
/// the kept backup puts the disk back to the original or leaves it new,
/// byte for byte
#[test]
fn a_cut_at_every_chunk_of_a_big_move() {
    for sector in [512u32, 2048] {
        let (img, p, k, dir) = big_kept(sector, 330 + sector as u64, "cuts");
        let known = big_known(sector);
        let m = p.moved.as_ref().unwrap();
        let mut clean = MemDisk(img.clone());
        write(&mut clean, &p, None, &k).unwrap();
        let new_img = clean.0;
        // the move goes from its end a CHUNK at a time: its writes end at
        // the CHUNK boundaries counted from the end
        let mut points = Vec::new();
        let mut done = 0u64;
        while done < m.len {
            points.extend([done, done + CHUNK.min(m.len - done) / 2]);
            done += CHUNK.min(m.len - done);
        }
        for r in &p.regions {
            let n = r.new.len() as u64;
            points.extend([done, done + 1, done + n / 2, done + n - 1]);
            done += n;
        }
        points.push(done);
        let back = load(&dir.join("backup")).unwrap();
        for &at in &points {
            let mut d = Faulty::new(img.clone());
            d.cut_after = Some(at);
            let res = write(&mut d, &p, None, &k);
            d.cut = false;
            d.cut_after = None;
            let after_cut = state(&mut d, &back).unwrap();
            let r = restore_with(&mut d, &back, None, &known).unwrap();
            let fin = if d.d.0 == img { "original" } else if d.d.0 == new_img { "new" } else { "NEITHER" };
            let why = format!("{sector}: cut after {at}: {:?}, {after_cut:?}, {r:?}, {fin}", res.err());
            match after_cut {
                State::Original => assert_eq!(fin, "original", "{why}"),
                State::New => assert_eq!(fin, "new", "{why}"),
                State::Mixed => assert_eq!((r, fin), (Restored::PutBack, "original"), "{why}"),
                State::Foreign => panic!("{why}"),
            }
        }
        std::fs::remove_dir_all(dir).unwrap();
    }
}

/// A read-back that fails after the move makes the writer put everything
/// back; the cable out during that, in the directory, the bootloader's
/// sectors or the moved images, leaves what the next run puts back
#[test]
fn a_cut_during_the_putting_back_of_a_big_move() {
    for sector in [512u32, 2048] {
        let (img, p, k, dir) = big_kept(sector, 340 + sector as u64, "cutback");
        let m = p.moved.as_ref().unwrap();
        let (boot, dirr) = (&p.regions[0], &p.regions[1]);
        let written = m.len + boot.new.len() as u64 + dirr.new.len() as u64;
        // into the putting back: the directory, the bootloader's sectors, the
        // moved images' first and a later chunk
        for into in [100, dirr.new.len() as u64 + 100, written - m.len + 10, written - m.len + 3 * CHUNK + 7] {
            let mut d = Faulty::new(img.clone());
            d.garble_read_at = Some((dirr.offset, 1));
            d.cut_after = Some(written + into);
            let e = write(&mut d, &p, None, &k).unwrap_err();
            assert!(matches!(e, WriteError::RestoreFailed { .. }), "{sector} {into}: {e}");
            d.cut = false;
            d.cut_after = None;
            let back = load(&dir.join("backup")).unwrap();
            let r = restore_with(&mut d, &back, None, &big_known(sector)).unwrap();
            assert!(matches!(r, Restored::PutBack | Restored::WasNew), "{sector} {into}: {r:?}");
            if r == Restored::PutBack {
                assert!(d.d.0 == img, "{sector} {into}: not the original");
            }
        }
        // and a mismatch with no cut is put back whole
        let mut d = Faulty::new(img.clone());
        d.garble_write_at = Some(m.offset + m.len - CHUNK);
        assert!(matches!(write(&mut d, &p, None, &k), Err(WriteError::RolledBack(_))));
        assert!(d.d.0 == img);
        std::fs::remove_dir_all(dir).unwrap();
    }
}

/// A big move's plan, planted or stale: a fresh disk that isn't the plan's,
/// moved.bin's bytes not the disk's, or the regions changed
#[test]
fn a_stale_or_planted_big_move_writes_nothing() {
    let (img, _p, _k, dir) = big_kept(512, 350, "planted");
    let known = big_known(512);
    let back = load(&dir.join("backup")).unwrap();
    check_plan_with(&mut MemDisk(img.clone()), &back, None, &known).unwrap();
    // a byte of the moved images changed on the disk since, where they are
    // (the bootloader's sectors start over image 1 here) or where they go:
    // neither the old bytes nor the new, so the iPod changed, and nothing
    // is written
    let m = back.moved.as_ref().unwrap();
    let src = (m.offset - back.delta as u64) as usize;
    for at in [src + 10, (m.offset + m.len / 2) as usize] {
        let mut changed = img.clone();
        changed[at] ^= 1;
        let mut d = MemDisk(changed.clone());
        assert!(matches!(recovery_with(&mut d, &back, None, &known), Recovery::Stale { .. }), "{at:#x}");
        assert!(restore_with(&mut d, &back, None, &known).is_err());
        assert!(d.0 == changed, "{at:#x}: written");
    }
    // the moved images claimed elsewhere, or a version-2 plan's size
    let mut q = back.clone();
    q.moved.as_mut().unwrap().offset += 512;
    assert!(check_plan_with(&mut MemDisk(img.clone()), &q, None, &known).is_err());
    let mut q = back.clone();
    q.moved.as_mut().unwrap().len = MAX_MOVE;
    assert!(check_plan_with(&mut MemDisk(img.clone()), &q, None, &known).is_err());
    // a bootloader region whose old bytes aren't moved.bin's where they overlap
    let mut q = back.clone();
    let b = q.regions[0].old.len() - 1;
    q.regions[0].old[b] ^= 1;
    assert!(check_plan_with(&mut MemDisk(img.clone()), &q, None, &known).is_err());
    std::fs::remove_dir_all(dir).unwrap();
}

/// The helper's first install of a big move keeps moved.bin in its folder;
/// the app's pending copy of it settles the next run
#[test]
fn the_helpers_big_first_install_and_its_pending_backup() {
    // settle_pending takes the app's own table: the Video's bootloader built
    // in (a checkout without vendor/bootloader has none to test with)
    let Some(boot) = crate::bootloaders::embedded(PatcherModel::Video).map(|b| known_file(b).unwrap()) else {
        eprintln!("no Video bootloader built in: skipped");
        return;
    };
    let img = build(&Layout::big(512), None, 360);
    let serial = plan(&mut MemDisk(img.clone()), 512, None, &boot, Policy::Replaceable).unwrap().volume_serial().unwrap();
    let run = scratch("helper-big");
    let mut d = MemDisk(img.clone());
    let o = first_install(&mut d, 512, None, &boot, serial, &run);
    assert_eq!(o.outcome, "written", "{:?}", o.detail);
    let p = o.plan.unwrap();
    assert!(p.moved.is_some());
    assert_eq!(status(&run).as_deref(), Some("done"));
    // finished: the record stays, the moved images' copy goes
    assert!(!run.join(MOVED_FILE).exists());
    assert!(!run.join(format!("{MOVED_FILE}.tmp")).exists());
    assert_eq!(load(&run).unwrap(), p);
    // the app keeps the finished write's record only
    let record = scratch("helper-big-record");
    keep_record(&p, &record, "done").unwrap();
    assert!(!record.join(MOVED_FILE).exists());
    assert_eq!((status(&record).as_deref(), load(&record).unwrap()), (Some("done"), p.clone()));
    assert!(keep_record(&p, &record, "writing").is_err(), "a pending backup is kept whole");
    // a write the helper couldn't finish or undo leaves its backup whole
    // (status writing), and the app copies it into its folder
    let cut_run = scratch("helper-big-cut");
    keep_from_disk(&p, &cut_run, &mut MemDisk(img.clone())).unwrap();
    let app = scratch("helper-big-app");
    keep_copy(&p, &app, &cut_run).unwrap();
    // a cut write: the pending backup, handed back, puts the disk back
    let mut cut = d.0.clone();
    let m = p.moved.as_ref().unwrap();
    let src = (m.offset - p.delta as u64) as usize;
    cut[m.offset as usize..(m.offset + m.len) as usize].copy_from_slice(&img[src..src + m.len as usize]);
    let dir_r = &p.regions[1];
    cut[dir_r.offset as usize..dir_r.offset as usize + dir_r.old.len()].copy_from_slice(&dir_r.old);
    let boot_r = &p.regions[0];
    cut[boot_r.offset as usize..boot_r.offset as usize + boot_r.old.len()].copy_from_slice(&boot_r.old);
    // only the top two chunks moved
    let top = (m.offset + m.len - 2 * CHUNK) as usize;
    cut[m.offset as usize..top].copy_from_slice(&img[m.offset as usize..top]);
    let pending = scratch("helper-big-pending");
    keep(&load(&app).unwrap(), &pending).unwrap();
    let mut d = MemDisk(cut);
    let s = settle_pending(&mut d, &load(&pending).unwrap(), None, serial);
    assert_eq!((s.outcome.as_str(), s.status.as_deref()), ("put_back", Some("restored")), "{s:?}");
    assert!(d.0 == img);
    // restored: its moved images' copy goes too
    set_status(&pending, "restored").unwrap();
    assert!(!pending.join(MOVED_FILE).exists());
    for dir in [run, record, cut_run, app, pending] {
        std::fs::remove_dir_all(dir).unwrap();
    }
}

/// A big backup whose moved.bin is gone: a write that had finished (its
/// bootloader's sectors and directory new, which come after the move) is
/// settled as done, nothing written; any other state is damaged, nothing
/// written either (review 1, P4)
#[test]
fn a_finished_big_write_without_its_moved_bin_is_done() {
    let (img, p, k, dir) = big_kept(512, 390, "gone");
    let mut d = MemDisk(img.clone());
    write(&mut d, &p, None, &k).unwrap();
    let new_img = d.0.clone();
    let back = dir.join("backup");
    std::fs::remove_file(back.join(MOVED_FILE)).unwrap();
    let loaded = load(&back).unwrap();
    let known = big_known(512);
    assert_eq!(recovery_with(&mut d, &loaded, None, &known), Recovery::Settle { status: "done".into() });
    assert_eq!(restore_with(&mut d, &loaded, None, &known), Ok(Restored::WasNew));
    assert!(d.0 == new_img);
    // the directory put back first, then cut: damaged, and the helper writes nothing
    let mut half = new_img.clone();
    let r = &p.regions[1];
    half[r.offset as usize..r.offset as usize + r.old.len()].copy_from_slice(&r.old);
    let mut d = MemDisk(half.clone());
    assert!(matches!(recovery_with(&mut d, &loaded, None, &known), Recovery::Damaged { .. }));
    let s = settle_pending(&mut d, &loaded, None, p.volume_serial().unwrap());
    assert_eq!((s.outcome.as_str(), s.status), ("damaged", None));
    assert!(d.0 == half);
    assert!(check_moved(&loaded).is_err());
    std::fs::remove_dir_all(dir).unwrap();
}

/// The moved images are old below and new above, a CHUNK at most between:
/// any other mix isn't a cut's, and nothing is put back (review 1, P12)
#[test]
fn a_big_move_s_bytes_must_be_old_below_and_new_above() {
    let (img, p, k, dir) = big_kept(512, 395, "shape");
    let back = load(&dir.join("backup")).unwrap();
    let known = big_known(512);
    let m = back.moved.as_ref().unwrap();
    let mut clean = MemDisk(img.clone());
    write(&mut clean, &p, None, &k).unwrap();
    let new_img = clean.0;
    let at = |off: u64| (m.offset + off) as usize;
    // the top three chunks new, the rest old: a cut's
    let mut cut = img.clone();
    let top = at(m.len - 3 * CHUNK);
    cut[top..at(m.len)].copy_from_slice(&new_img[top..at(m.len)]);
    let mut d = MemDisk(cut.clone());
    assert_eq!(recovery_with(&mut d, &back, None, &known), Recovery::PutBack);
    // a new chunk low down and an old one high up: not a cut's
    let mut odd = img.clone();
    odd[at(0)..at(CHUNK)].copy_from_slice(&new_img[at(0)..at(CHUNK)]);
    let mut d = MemDisk(odd.clone());
    assert!(matches!(recovery_with(&mut d, &back, None, &known), Recovery::Stale { .. }));
    assert!(restore_with(&mut d, &back, None, &known).is_err());
    assert!(d.0 == odd, "written");
    // mixed sectors within less than a CHUNK, the old below: a cut's
    let mut torn = img.clone();
    let mid = at(m.len / 2);
    torn[mid..at(m.len)].copy_from_slice(&new_img[mid..at(m.len)]);
    let ss = 512;
    torn[mid + 4 * ss..mid + 5 * ss].copy_from_slice(&img[mid + 4 * ss..mid + 5 * ss]);
    let mut d = MemDisk(torn);
    assert_eq!(recovery_with(&mut d, &back, None, &known), Recovery::PutBack);
    std::fs::remove_dir_all(dir).unwrap();
}

/// A keep that fails leaves no temporary moved.bin behind (review 1, P11)
#[test]
fn a_failed_big_keep_leaves_nothing() {
    let img = build(&Layout::big(512), None, 396);
    let p = plan(&mut MemDisk(img.clone()), 512, None, &big_ours(512), Policy::Replaceable).unwrap();
    let dir = scratch("bootwrite-big-tmp");
    let mut changed = img.clone();
    let m = p.moved.as_ref().unwrap();
    changed[(m.offset + m.len - 10) as usize] ^= 1;
    assert!(keep_from_disk(&p, &dir, &mut MemDisk(changed)).is_err());
    assert!(!dir.join(MOVED_FILE).exists() && !dir.join(format!("{MOVED_FILE}.tmp")).exists());
    std::fs::remove_dir_all(dir).unwrap();
}

/// No room on the computer for a big backup: nothing is kept or written,
/// and the helper asks for room for its copy and the app's
#[test]
fn no_room_on_the_computer_for_a_big_backup() {
    let img = build(&Layout::big(512), None, 370);
    let p = plan(&mut MemDisk(img.clone()), 512, None, &big_ours(512), Policy::Replaceable).unwrap();
    let need = room_needed(&p);
    assert_eq!(need, p.moved.as_ref().unwrap().bytes + ROOM_MARGIN);
    let dir = scratch("bootwrite-big-room");
    FREE.with(|f| f.set(Some(need - 1)));
    let e = keep_from_disk(&p, &dir.join("a"), &mut MemDisk(img.clone())).err().unwrap();
    assert_eq!(e.kind(), io::ErrorKind::StorageFull, "{e}");
    assert!(!dir.join("a").join(MOVED_FILE).exists());
    let mut d = MemDisk(img.clone());
    let o = first_install(&mut d, 512, None, &big_ours(512), p.volume_serial().unwrap(), &dir.join("b"));
    assert_eq!((o.outcome.as_str(), o.needed_mb), ("backup_room", Some(mb(2 * need))), "{:?}", o.detail);
    assert!(d.0 == img, "written");
    // enough for one copy only isn't enough for the helper
    FREE.with(|f| f.set(Some(need)));
    keep_from_disk(&p, &dir.join("c"), &mut MemDisk(img.clone())).unwrap();
    assert_eq!(first_install(&mut d, 512, None, &big_ours(512), p.volume_serial().unwrap(), &dir.join("d")).outcome, "backup_room");
    FREE.with(|f| f.set(Some(2 * need)));
    assert_eq!(first_install(&mut d, 512, None, &big_ours(512), p.volume_serial().unwrap(), &dir.join("e")).outcome, "written");
    FREE.with(|f| f.set(None));
    // a version-2 or version-1 backup asks for nothing
    let (_, small) = stock_owner(371);
    let q = plan(&mut MemDisk(small), 2048, None, &ours(), Policy::FirstInstallOnly).unwrap();
    assert_eq!(room_needed(&q), 0);
    std::fs::remove_dir_all(dir).unwrap();
}

/// A big move that doesn't fit the partition: no room, as ipodpatcher
/// wouldn't check
#[test]
fn a_big_move_past_the_partition_has_no_room() {
    let mut l = Layout::big(512);
    // the moved bytes end 49,664 bytes past the images' end
    let end = (l.fw_offset() - l.fw_start()) as u64 + l.images.last().map(|i| i.dev_offset as u64 + i.len as u64).unwrap();
    l.fw_sectors = (end / 512) as u32 + 50;
    let e = plan(&mut MemDisk(build(&l, None, 380)), 512, None, &big_ours(512), Policy::Replaceable).unwrap_err();
    assert!(matches!(e, BootError::NoRoom { .. }), "{e}");
}

/// A disk whose `fail`-th read fails (counting from 0), once
struct ReadFails {
    d: MemDisk,
    reads: usize,
    fail: usize,
}

impl SectorRead for ReadFails {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> io::Result<()> {
        let n = self.reads;
        self.reads += 1;
        if n == self.fail {
            return Err(io::Error::other("the iPod went away"));
        }
        self.d.read_at(offset, buf)
    }
}

impl SectorWrite for ReadFails {
    fn write_at(&mut self, offset: u64, buf: &[u8]) -> io::Result<usize> {
        self.d.write_at(offset, buf)
    }
    fn sync(&mut self) -> io::Result<()> {
        Ok(())
    }
}

/// A read error anywhere while deciding about a half-moved disk decides
/// nothing: retry, nothing written, the backup pending and whole; then a
/// read without errors puts it back (review 2, R2)
#[test]
fn a_read_error_while_deciding_is_a_retry() {
    let (img, p, _k, dir) = big_kept(512, 397, "retry");
    let back = dir.join("backup");
    let plan_back = load(&back).unwrap();
    let known = big_known(512);
    let m = plan_back.moved.as_ref().unwrap();
    // half moved: the top three chunks went
    let mut clean = MemDisk(img.clone());
    let k2 = keep_from_disk(&p, &dir.join("other"), &mut MemDisk(img.clone())).unwrap();
    write(&mut clean, &p, None, &k2).unwrap();
    let mut half = img.clone();
    let top = (m.offset + m.len - 3 * CHUNK) as usize;
    let end = (m.offset + m.len) as usize;
    half[top..end].copy_from_slice(&clean.0[top..end]);
    // every read the decision makes, failing in turn
    let mut fail = 0;
    loop {
        let mut d = ReadFails { d: MemDisk(half.clone()), reads: 0, fail };
        match recovery_with(&mut d, &plan_back, None, &known) {
            Recovery::Retry { why } => {
                assert!(why.contains("went away"), "{why}");
                let mut h = ReadFails { d: MemDisk(half.clone()), reads: 0, fail };
                assert!(restore_with(&mut h, &plan_back, None, &known).is_err());
                assert!(h.d.0 == half, "read {fail}: written");
            }
            r => {
                // past the last read: the decision, made with every read
                assert!(fail > 0 && d.reads <= fail, "read {fail}: {r:?}");
                assert_eq!(r, Recovery::PutBack);
                break;
            }
        }
        fail += 1;
    }
    // the helper's settling (the app's own table) the same: the disk's first read failing
    let mut h = ReadFails { d: MemDisk(half.clone()), reads: 0, fail: 0 };
    let s = settle_pending(&mut h, &plan_back, None, p.volume_serial().unwrap());
    assert_eq!((s.outcome.as_str(), s.status), ("retry", None));
    assert!(h.d.0 == half);
    assert!(back.join(MOVED_FILE).is_file() && pending(&dir).contains(&back));
    // a stale backup keeps its moved images too; a settled one doesn't
    set_status(&back, "stale").unwrap();
    assert!(back.join(MOVED_FILE).is_file());
    set_status(&back, "unused").unwrap();
    assert!(!back.join(MOVED_FILE).exists());
    std::fs::remove_dir_all(dir).unwrap();
}

/// A pending backup whose moved.bin is damaged goes to the helper as its
/// JSON only (Windows, review 2, R3): a finished write is settled done,
/// anything else damaged, nothing written either way
#[test]
fn a_damaged_backup_handed_over_without_its_moved_bin() {
    let (img, p, k, dir) = big_kept(512, 398, "handover");
    let mut d = MemDisk(img.clone());
    write(&mut d, &p, None, &k).unwrap();
    let finished = d.0.clone();
    let back = load(&dir.join("backup")).unwrap();
    let to = dir.join("pending");
    keep_without_moved(&back, &to).unwrap();
    assert!(!to.join(MOVED_FILE).exists());
    assert_eq!(status(&to).as_deref(), Some("writing"));
    let handed = load(&to).unwrap();
    assert_eq!(handed, back);
    // the real table: this test's bootloader isn't in it, so only the
    // first decision (finished or not), made before the table, is checked
    let serial = p.volume_serial().unwrap();
    let mut f = MemDisk(finished.clone());
    let s = settle_pending(&mut f, &handed, None, serial);
    assert_eq!((s.outcome.as_str(), s.status.as_deref()), ("settled", Some("done")), "{s:?}");
    assert!(f.0 == finished);
    let mut half = finished.clone();
    let r = &p.regions[1];
    half[r.offset as usize..r.offset as usize + r.old.len()].copy_from_slice(&r.old);
    let mut h = MemDisk(half.clone());
    let s = settle_pending(&mut h, &handed, None, serial);
    assert_eq!((s.outcome.as_str(), s.status), ("damaged", None));
    assert!(h.0 == half);
    // a record keeps the status first and never counts as pending
    let rec = dir.join("record");
    keep_record(&back, &rec, "restored").unwrap();
    assert!(!pending(&dir).contains(&rec));
    std::fs::remove_dir_all(dir).unwrap();
}

/// Not a check: writes the synthetic disks to the folder in
/// RW_DUMP_TEST_IMAGES, for runs on a Linux loop device (ipodpatcher for
/// Linux, the Linux probe). `cargo test -p rw-core dump_test_images --
/// --ignored`; without the variable it writes nothing.
#[test]
#[ignore]
fn dump_test_images() {
    let Some(dir) = std::env::var_os("RW_DUMP_TEST_IMAGES") else { return };
    let dir = Path::new(&dir);
    std::fs::create_dir_all(dir).unwrap();
    for (name, l) in [
        ("video-2048-stock.img", Layout::owner(0x736000 - 1000, 0)),
        ("video-512-stock.img", Layout::sector512(0x61b8f0, 0)),
        ("photo-512-stock.img", Layout::photo_stock()),
    ] {
        std::fs::write(dir.join(name), build(&l, None, 7)).unwrap();
    }
}
