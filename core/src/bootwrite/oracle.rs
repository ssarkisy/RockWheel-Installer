//! The oracle: ipodpatcher's own `add_bootloader` (core/oracle/, compiled
//! here with `cc` against a file-backed ipodio) run on the same images as
//! the writer. The two resulting images must be equal, byte for byte, over
//! the whole image. Nothing here touches a device: the images are files in
//! the temporary directory.

use super::testimg::{around, bootloader, build, ipod_file, ipod_file_for, Layout};
use crate::model::PatcherModel;
use super::*;
use crate::testvol::scratch;
use std::process::Command;
use std::sync::OnceLock;

fn oracle() -> &'static Path {
    static BIN: OnceLock<PathBuf> = OnceLock::new();
    BIN.get_or_init(|| {
        let src = Path::new(env!("CARGO_MANIFEST_DIR")).join("oracle");
        let out = std::env::temp_dir().join(format!("rw-oracle-bin-{}", std::process::id()));
        fs::create_dir_all(&out).unwrap();
        let bin = out.join("oracle");
        let st = Command::new("cc")
            .args(["-std=gnu99", "-O1", "-w", "-I"])
            .arg(src.join("ipodpatcher"))
            .arg("-o")
            .arg(&bin)
            .arg(src.join("oracle.c"))
            .arg(src.join("ipodio-file.c"))
            .arg(src.join("ipodpatcher/ipodpatcher.c"))
            .status()
            .expect("the oracle needs a C compiler (cc)");
        assert!(st.success(), "compiling the oracle failed");
        bin
    })
}

struct Run {
    code: i32,
    image: Vec<u8>,
    stderr: String,
}

fn ipodpatcher(name: &str, img: &[u8], sector: u32, file: &[u8], poison: bool) -> Run {
    let dir = scratch(&format!("oracle-{name}"));
    let disk = dir.join("disk.img");
    let boot = dir.join("bootloader.ipod");
    fs::write(&disk, img).unwrap();
    fs::write(&boot, file).unwrap();
    let mut cmd = Command::new(oracle());
    cmd.arg(&disk).arg(&boot).env("ORACLE_SECTOR_SIZE", sector.to_string());
    if poison {
        cmd.env("ORACLE_POISON", "1");
    }
    let out = cmd.output().unwrap();
    let image = fs::read(&disk).unwrap();
    fs::remove_dir_all(&dir).unwrap();
    Run { code: out.status.code().unwrap_or(-1), image, stderr: String::from_utf8_lossy(&out.stderr).into_owned() }
}

/// ipodpatcher's delete_bootloader() on an image file
fn ipodpatcher_delete(name: &str, img: &[u8], sector: u32) -> Run {
    let dir = scratch(&format!("oracle-del-{name}"));
    let disk = dir.join("disk.img");
    fs::write(&disk, img).unwrap();
    let out = Command::new(oracle()).arg(&disk).arg("--delete").env("ORACLE_SECTOR_SIZE", sector.to_string()).output().unwrap();
    let image = fs::read(&disk).unwrap();
    fs::remove_dir_all(&dir).unwrap();
    Run { code: out.status.code().unwrap_or(-1), image, stderr: String::from_utf8_lossy(&out.stderr).into_owned() }
}

/// The removal, ours and ipodpatcher's: the same image, byte for byte
fn same_removal(name: &str, img: &[u8], sector: u32) -> Vec<u8> {
    let theirs = ipodpatcher_delete(name, img, sector);
    assert_eq!(theirs.code, 0, "{name}: ipodpatcher failed: {}", theirs.stderr);
    let mut d = MemDisk(img.to_vec());
    let r = remove::plan(&mut d, sector).unwrap_or_else(|e| panic!("{name}: {e}"));
    remove::write(&mut d, &r).unwrap_or_else(|e| panic!("{name}: {e}"));
    if let Some(i) = (0..img.len()).find(|&i| d.0[i] != theirs.image[i]) {
        panic!("{name}: the images differ first at {i:#x}");
    }
    d.0
}

#[test]
fn removal_as_ipodpatcher_removes() {
    // ours written by ipodpatcher's own add, then taken out
    let added = same("for-removal", &stock_owner(5), 2048, &our_file(), Policy::FirstInstallOnly);
    let out = same_removal("owner", &added, 2048);
    let mut r: &[u8] = &out;
    let l = crate::fwpart::read_layout(&mut r, 2048).unwrap();
    assert_eq!(l.images[0].entry_offset, 0);
    // a 512-byte sector Video, Apple's length off a sector
    let boot = bootloader(30_001, 52);
    same_removal("512", &build(&Layout::sector512(0x61c000 + 30_001, 0x61c000), Some(&boot), 53), 512);
    // the photo, its AUPD moved by the add
    let photo = build(&Layout::photo_stock(), None, 60);
    let file = ipod_file_for(PatcherModel::Photo, &bootloader(56_488, 61));
    let added = same("photo-for-removal", &photo, 512, &file, Policy::Replaceable);
    same_removal("photo", &added, 512);
}

fn writer(name: &str, img: &[u8], sector: u32, file: &[u8], policy: Policy) -> Result<Vec<u8>, String> {
    let f = parse_ipod_file(file).map_err(|e| e.to_string())?;
    let mut d = MemDisk(img.to_vec());
    let p = plan(&mut d, sector, None, &f, policy).map_err(|e| e.to_string())?;
    let dir = scratch(&format!("oracle-ours-{name}"));
    let k = keep_from_disk(&p, &dir, &mut d).unwrap();
    let r = write(&mut d, &p, None, &k).map_err(|e| e.to_string());
    fs::remove_dir_all(&dir).unwrap();
    r.map(|()| d.0)
}

/// Both write, and the images are equal everywhere
fn same(name: &str, img: &[u8], sector: u32, file: &[u8], policy: Policy) -> Vec<u8> {
    let theirs = ipodpatcher(name, img, sector, file, false);
    assert_eq!(theirs.code, 0, "{name}: ipodpatcher failed: {}", theirs.stderr);
    let ours = writer(name, img, sector, file, policy).unwrap_or_else(|e| panic!("{name}: {e}"));
    assert_eq!(ours.len(), theirs.image.len());
    if let Some(i) = (0..ours.len()).find(|&i| ours[i] != theirs.image[i]) {
        panic!("{name}: the images differ first at {i:#x}");
    }
    ours
}

fn stock_owner(seed: u64) -> Vec<u8> {
    build(&Layout::owner(0x736000 - 1000, 0), None, seed)
}

/// The owner's Video with a bootloader of `len` already there
fn owner_with(len: u32, seed: u64) -> (Vec<u8>, Vec<u8>) {
    let boot = bootloader(len as usize, seed);
    (build(&Layout::owner(0x736000 + len, 0x736000), Some(&boot), 100 + seed), boot)
}

fn our_file() -> Vec<u8> {
    ipod_file(&bootloader(51_988, 1))
}

#[test]
fn owner_video_first_install() {
    let img = stock_owner(1);
    let out = same("first", &img, 2048, &our_file(), Policy::FirstInstallOnly);
    assert!(out != img);
}

#[test]
fn owner_video_our_bootloader_again() {
    // the same bytes as the file: both leave the disk exactly as it was
    let (img, _) = owner_with(51_988, 1);
    let out = same("again", &img, 2048, &our_file(), Policy::AllowAny);
    assert!(out == img, "the same bootloader again changed the disk");
}

#[test]
fn owner_video_older_rockwheel_bootloader() {
    // shorter, and longer within the same padded sectors
    for (i, len) in [49_000u32, 52_600].into_iter().enumerate() {
        let (img, _) = owner_with(len, 20 + i as u64);
        let out = same(&format!("older-{len}"), &img, 2048, &our_file(), Policy::AllowAny);
        assert!(out != img);
    }
}

#[test]
fn owner_video_unknown_third_party_bootloader() {
    let (img, _) = owner_with(40_000, 30);
    same("unknown", &img, 2048, &our_file(), Policy::AllowAny);
}

#[test]
fn sector_512_video() {
    // stock, Apple's length not on a sector
    let img = build(&Layout::sector512(0x61b8f0, 0), None, 40);
    same("512-first", &img, 512, &our_file(), Policy::FirstInstallOnly);
    // stock, its length exactly on a sector
    let img = build(&Layout::sector512(0x61c000, 0), None, 41);
    same("512-aligned", &img, 512, &our_file(), Policy::FirstInstallOnly);
    // an unknown bootloader there
    let boot = bootloader(30_001, 42);
    let img = build(&Layout::sector512(0x61c000 + 30_001, 0x61c000), Some(&boot), 43);
    same("512-unknown", &img, 512, &our_file(), Policy::AllowAny);
}

#[test]
fn a_bigger_bootloader_moves_rsrc_and_aupd() {
    // 60,000 bytes after 0x736000 run past RSRC at 0x748000: ipodpatcher
    // moves the images after OSOS (diskmove) and rewrites their offsets, and
    // so does the writer
    let img = stock_owner(50);
    let file = ipod_file(&bootloader(60_000, 51));
    let theirs = ipodpatcher("bigger", &img, 2048, &file, false);
    assert!(theirs.stderr.contains("Moving images"), "{}", theirs.stderr);
    let out = same("bigger", &img, 2048, &file, Policy::FirstInstallOnly);
    let l = Layout::owner(0x736000 - 1000, 0);
    let dir = l.fw_start() + 0x4200;
    let rsrc_after = u32::from_le_bytes(out[dir + 40 + 12..dir + 40 + 16].try_into().unwrap());
    assert_eq!(rsrc_after, 0x748000 + 4 * 2048);
}

/// More than MAX_MOVE (16 MiB) to move, at both sector sizes: the writer's
/// version 3 (a CHUNK at a time from the end) gives ipodpatcher's image,
/// but for the bootloader's padding. ipodpatcher moves through its 8 MB
/// buffer, then puts OSOS and the bootloader in the same buffer and writes
/// it to the sector's end: when more than `entryOffset + length` moved, the
/// padding is what its last diskmove chunks left there, bytes of the moved
/// images. The writer's are
/// zeros. Neither is in the image's length or its checksum.
#[test]
fn a_move_above_16_mb_is_ipodpatchers_but_for_the_padding() {
    for (sector, len) in [(512u32, 51_988usize), (2048, 60_000)] {
        let name = format!("big-{sector}");
        let img = build(&Layout::big(sector), None, 400 + sector as u64);
        let file = ipod_file(&bootloader(len, 51));
        let p = plan(&mut MemDisk(img.clone()), sector, None, &parse_ipod_file(&file).unwrap(), Policy::FirstInstallOnly).unwrap();
        let m = p.moved.clone().unwrap();
        assert!(m.len > MAX_MOVE, "{sector}");
        let theirs = ipodpatcher(&name, &img, sector, &file, false);
        assert_eq!(theirs.code, 0, "{name}: {}", theirs.stderr);
        assert!(theirs.stderr.contains("Moving images"), "{}", theirs.stderr);
        let ours = writer(&name, &img, sector, &file, Policy::FirstInstallOnly).unwrap();
        let boot = &p.regions[0];
        let (pad0, pad1) = (boot.offset as usize + len, boot.offset as usize + boot.new.len());
        let diff: Vec<usize> = (0..ours.len()).filter(|&i| ours[i] != theirs.image[i]).collect();
        assert!(diff.iter().all(|&i| (pad0..pad1).contains(&i)), "{name}: a difference outside the padding, first at {:#x}", diff[0]);
        assert!(ours[pad0..pad1].iter().all(|&b| b == 0));
        // ipodpatcher's: its buffer at the padding's offsets in OSOS, as its
        // last chunk (the remainder, at the moved bytes' start) or the one
        // before it left it
        let src = (m.offset - p.delta as u64) as usize;
        let r = match m.len as usize % BUFFER_SIZE as usize {
            0 => BUFFER_SIZE as usize,
            r => r,
        };
        let osos = boot.offset as usize - p.entry_offset as usize;
        for (i, &b) in theirs.image.iter().enumerate().take(pad1).skip(pad0) {
            let o = i - osos;
            let left = if o < r { img[src + o] } else { img[src + r + o] };
            assert_eq!(b, left, "{name}: padding at {i:#x}");
        }
    }
}

/// iPodFirm's layout (its OSOS grown into RSRC's old place, RSRC moved
/// after the last image, the directory no longer in the disk's order):
/// nothing needs to move, and both write the same bootloader; an OSOS so big
/// that the bootloader would end past 8 MB both refuse
#[test]
fn a_modded_firmware_s_layout() {
    for osos_len in [0x736800u32, 0x7a0000, 0x7f0000] {
        let img = build(&Layout::modded(osos_len), None, 420);
        let p = plan(&mut MemDisk(img.clone()), 2048, None, &parse_ipod_file(&our_file()).unwrap(), Policy::FirstInstallOnly).unwrap();
        assert_eq!(p.delta, 0, "{osos_len:#x}");
        same(&format!("modded-{osos_len:x}"), &img, 2048, &our_file(), Policy::FirstInstallOnly);
    }
    let img = build(&Layout::modded(0x7f6000), None, 421);
    let e = plan(&mut MemDisk(img.clone()), 2048, None, &parse_ipod_file(&our_file()).unwrap(), Policy::FirstInstallOnly).unwrap_err();
    assert_eq!(e, BootError::TooBig);
    let theirs = ipodpatcher("modded-big", &img, 2048, &our_file(), false);
    assert_ne!(theirs.code, 0);
    assert!(theirs.image == img, "ipodpatcher wrote");
}

#[test]
fn bad_files_are_refused_by_both() {
    let img = stock_owner(60);
    let mut wrong_sum = our_file();
    wrong_sum[3] ^= 1;
    let mut wrong_model = our_file();
    wrong_model[4..8].copy_from_slice(b"ipco");
    for (name, file) in [("sum", wrong_sum), ("model", wrong_model)] {
        let theirs = ipodpatcher(&format!("bad-{name}"), &img, 2048, &file, false);
        assert_ne!(theirs.code, 0, "{name}");
        assert!(theirs.image == img, "{name}: ipodpatcher refuses before writing");
        assert!(writer(name, &img, 2048, &file, Policy::FirstInstallOnly).is_err());
    }
}

/// The bytes after the bootloader, to the end of its last sector, come from
/// ipodpatcher's buffer. A fresh 8 MB malloc is zeros, and the writer writes
/// zeros; with a buffer full of 0xa5 those bytes, and only those, differ.
#[test]
fn only_the_padding_comes_from_ipodpatchers_buffer() {
    let img = stock_owner(70);
    let l = Layout::owner(0x736000 - 1000, 0);
    let poisoned = ipodpatcher("poison", &img, 2048, &our_file(), true);
    assert_eq!(poisoned.code, 0);
    let ours = writer("poison", &img, 2048, &our_file(), Policy::FirstInstallOnly).unwrap();
    let diff: Vec<usize> = (0..ours.len()).filter(|&i| ours[i] != poisoned.image[i]).collect();
    let start = l.osos_data() + 0x736000 + 51_988;
    let end = l.osos_data() + 0x736000 + 53_248;
    assert_eq!(diff.first(), Some(&start));
    assert_eq!(diff.last(), Some(&(end - 1)));
    assert!(diff.iter().all(|&i| poisoned.image[i] == 0xa5));
}

// The iPod photo: AUPD right after OSOS, moved by every bootloader write

fn photo_file(len: usize, seed: u64) -> Vec<u8> {
    ipod_file_for(PatcherModel::Photo, &bootloader(len, seed))
}

#[test]
fn photo_first_install_moves_aupd() {
    let img = build(&Layout::photo_stock(), None, 300);
    let theirs = ipodpatcher("photo-move", &img, 512, &photo_file(56_488, 402), false);
    assert!(theirs.stderr.contains("Moving images"), "{}", theirs.stderr);
    same("photo-first", &img, 512, &photo_file(56_488, 402), Policy::Replaceable);
    // a bootloader the size of upstream's v4.0, and one a sector longer
    same("photo-v4-size", &img, 512, &photo_file(49_988, 303), Policy::Replaceable);
    same("photo-longer", &img, 512, &photo_file(56_488 + 512, 304), Policy::Replaceable);
}

#[test]
fn photo_1_2_1_and_its_v4_replaced() {
    // Apple's 1.2.1: OSOS 0x523514 long, AUPD at 0x527c00
    let stock = build(&Layout::photo(0x523514, 0, 0x527c00), None, 310);
    same("photo-121", &stock, 512, &photo_file(56_488, 402), Policy::Replaceable);
    // v4.0 there, as Rockbox Utility leaves it: replaced at its entryOffset
    let l = Layout::photo(0x523600 + 49_988, 0x523600, 0x534000);
    let v4 = build(&l, Some(&bootloader(49_988, 400)), 311);
    same("photo-v4", &v4, 512, &photo_file(56_488, 402), Policy::Replaceable);
    // RockWheel's again over the result: nothing moves, nothing changes
    let ours = same("photo-v4", &v4, 512, &photo_file(56_488, 402), Policy::Replaceable);
    let again = same("photo-again", &ours, 512, &photo_file(56_488, 402), Policy::AllowKnown);
    assert!(again == ours);
}

/// With a move, ipodpatcher's buffer has held the moved bytes before the
/// bootloader goes in; on the photo they end before entryOffset, so the
/// padding still comes from the fresh buffer: with 0xa5 in it, only the
/// padding differs, as on the Video
#[test]
fn photo_padding_comes_from_ipodpatchers_buffer() {
    let l = Layout::photo_stock();
    let img = build(&l, None, 320);
    let file = photo_file(56_488, 402);
    let poisoned = ipodpatcher("photo-poison", &img, 512, &file, true);
    assert_eq!(poisoned.code, 0);
    let ours = writer("photo-poison", &img, 512, &file, Policy::Replaceable).unwrap();
    let diff: Vec<usize> = (0..ours.len()).filter(|&i| ours[i] != poisoned.image[i]).collect();
    let start = l.osos_data() + 0x4cc000 + 56_488;
    assert_eq!(diff.first(), Some(&start));
    assert_eq!(diff.last(), Some(&(l.osos_data() + 0x4cc000 + 56_832 - 1)));
    assert!(diff.iter().all(|&i| poisoned.image[i] == 0xa5));
}

/// The owner's photo, from the dumps of its firmware partition: read only,
/// from RW_PHOTO_DUMPS (by default ~/ipod-data/port-photo/backup), checked
/// against their recorded SHA-256 first, and put into a disk in memory as on
/// his iPod (the partition at sector 63, 512-byte sectors). Nothing is
/// written to the files; the oracle works on a copy in the temporary folder.
fn dump(name: &str, sha256: &str) -> Vec<u8> {
    let dir = std::env::var_os("RW_PHOTO_DUMPS")
        .map(PathBuf::from)
        .unwrap_or_else(|| Path::new(&std::env::var_os("HOME").unwrap()).join("ipod-data/port-photo/backup"));
    let bytes = fs::read(dir.join(name)).unwrap_or_else(|e| panic!("{name}: {e} (RW_PHOTO_DUMPS)"));
    assert_eq!(crate::archive::sha256_bytes(&bytes), sha256, "{name} isn't the recorded dump");
    bytes
}

const STOCK_1_0: (&str, &str) = (
    "photo-firmware-partition-20261114-193920.bin",
    "426d0b4c0c26265891745e6a52061a12e1badf28ed0b4144b63b3f64bb04c696",
);
const STOCK_1_2_1: (&str, &str) = (
    "photo-firmware-partition-20261114-221142.bin",
    "21f48bcec64d2af8d0197e456d84095f9645a8ac853d079c50aaee6952be59f5",
);
const WITH_V4: (&str, &str) = (
    "photo-firmware-partition-20261115-115353.bin",
    "681b34b71110029ba3d22eb7190043c56479dfba1a3eb87f26119d3d00c3f1c2",
);
/// STOCK_1_0 after ipodpatcher put upstream's v4.0 on the owner's photo
/// (2026-11-14 19:57)
const AFTER_V4: (&str, &str) = (
    "after-bootloader.bin",
    "4d07de10fa38b07a2786fc872556efe7a82ab0a1339f7c41785dce95ac4fdc51",
);

fn photo_disk(d: (&str, &str)) -> Vec<u8> {
    around(&dump(d.0, d.1), 512, 63, 7)
}

/// Upstream's v4.0 for the photo, as Rockbox Utility downloads it:
/// RW_PHOTO_V40, by default ~/ipod-data/port-photo/bootloader/
fn v4_file() -> Vec<u8> {
    let path = std::env::var_os("RW_PHOTO_V40").map(PathBuf::from).unwrap_or_else(|| {
        Path::new(&std::env::var_os("HOME").unwrap()).join("ipod-data/port-photo/bootloader/bootloader-ipodcolor.ipod")
    });
    let b = fs::read(&path).unwrap_or_else(|e| panic!("{}: {e} (RW_PHOTO_V40)", path.display()));
    assert_eq!(crate::archive::sha256_bytes(&b), "fcf86669a91aa4dfb5cbbad58467565d666606871fd45d98412c60416c59257b");
    b
}

fn rw_bl2() -> Vec<u8> {
    crate::bootloaders::embedded(PatcherModel::Photo).expect("vendor/bootloader/bootloader-ipodcolor.ipod").to_vec()
}

fn partition(img: &[u8]) -> &[u8] {
    &img[63 * 512..img.len() - 512]
}

/// What ipodpatcher did on the owner's photo, the oracle and the writer do
/// on the same bytes: his stock 1.0 with upstream's v4.0 is, byte for byte
/// over the whole firmware partition, the partition he dumped after it
#[test]
#[ignore = "reads the owner's photo dumps (RW_PHOTO_DUMPS)"]
fn real_photo_as_ipodpatcher_did_it() {
    let img = photo_disk(STOCK_1_0);
    let after = dump(AFTER_V4.0, AFTER_V4.1);
    let theirs = ipodpatcher("real-v4", &img, 512, &v4_file(), false);
    assert_eq!(theirs.code, 0, "{}", theirs.stderr);
    assert!(partition(&theirs.image) == &after[..], "the oracle isn't what ipodpatcher did on the iPod");
    let ours = writer("real-v4", &img, 512, &v4_file(), Policy::FirstInstallOnly).unwrap();
    assert!(partition(&ours) == &after[..], "the writer isn't what ipodpatcher did on the iPod");
}

/// RockWheel's bootloader on the owner's firmware states: refused on Apple's
/// 1.0 (where it hung), and on 1.2.1, with and without upstream's v4.0, the
/// writer and the oracle agree everywhere
#[test]
#[ignore = "reads the owner's photo dumps (RW_PHOTO_DUMPS)"]
fn real_photo_rockwheel_installs() {
    let f = known_file(&rw_bl2()).unwrap();
    let old = photo_disk(STOCK_1_0);
    let i = crate::diskinfo::read(&mut MemDisk(old.clone()), 512, None).unwrap();
    assert_eq!((i.osos_vers, i.apple_software.as_deref()), (0x6000, Some("1.0")));
    assert_eq!(i.osos_checksum.map(|c| c.matches), Some(true));
    assert_eq!(
        crate::diskinfo::readiness(&i),
        crate::diskinfo::Readiness::OldFirmware { has: "1.0".into(), needs: "1.2.1".into() }
    );
    assert_eq!(
        plan(&mut MemDisk(old), 512, None, &f, Policy::Replaceable),
        Err(BootError::OldFirmware { has: "1.0".into(), needs: "1.2.1".into() })
    );
    for d in [STOCK_1_2_1, WITH_V4] {
        let img = photo_disk(d);
        let i = crate::diskinfo::read(&mut MemDisk(img.clone()), 512, None).unwrap();
        assert_eq!((i.osos_vers, i.apple_software.as_deref()), (0x6013, Some("1.2.1")), "{}", d.0);
        assert_eq!(i.osos_checksum.map(|c| c.matches), Some(true), "{}", d.0);
        assert_eq!(crate::diskinfo::readiness(&i), crate::diskinfo::Readiness::NeedsBootloader, "{}", d.0);
        let out = same(d.0, &img, 512, &rw_bl2(), Policy::Replaceable);
        // the result checks out against the real table, and as the window reads it
        let mut disk = MemDisk(out);
        let i = crate::diskinfo::read(&mut disk, 512, None).unwrap();
        assert_eq!(crate::diskinfo::readiness(&i), crate::diskinfo::Readiness::Ready);
        assert_eq!(i.osos_checksum.map(|c| c.matches), Some(true), "{}: the new checksum", d.0);
        let p = plan(&mut MemDisk(img.clone()), 512, None, &f, Policy::Replaceable).unwrap();
        assert!(p.delta > 0, "{}: AUPD moves", d.0);
        check_plan(&mut MemDisk(img.clone()), &p, None).unwrap();
        check_plan(&mut disk, &p, None).unwrap();
        assert_eq!(recovery(&mut disk, &p, None), Recovery::Settle { status: "done".into() });
    }
    // v4.0 is named and replaced
    let f = known_file(&rw_bl2()).unwrap();
    let p = plan(&mut MemDisk(photo_disk(WITH_V4)), 512, None, &f, Policy::Replaceable).unwrap();
    assert_eq!(p.existing, Existing::Known { name: "Rockbox bootloader v4.0".into() });
}

/// Apple's own firmware images, from the iTunes cache (read only):
/// RW_VIDEO_IPSW, by default iPod_25.1.3.ipsw (the Video's 1.3), and
/// RW_PHOTO_IPSW, iPod_5.1.2.1.ipsw (the photo's 1.2.1). Their Firmware-*
/// file is the firmware partition as iTunes writes it, for 2048-byte and
/// 512-byte sectors. On both, OSOS's stored checksum is the sum of its bytes
/// (what a write now requires) and its vers is the one the app takes for
/// Apple's last: a stock iPod with them needs a bootloader, nothing else.
#[test]
#[ignore = "reads Apple's firmware images in the iTunes cache (RW_VIDEO_IPSW, RW_PHOTO_IPSW)"]
fn apples_last_firmware_images() {
    use std::io::Read;
    let cache = Path::new(&std::env::var_os("HOME").unwrap()).join("Library/iTunes/iPod Software Updates");
    for (var, name, sector, vers, version) in [
        ("RW_VIDEO_IPSW", "iPod_25.1.3.ipsw", 2048usize, 0xb012u32, "1.3"),
        ("RW_PHOTO_IPSW", "iPod_5.1.2.1.ipsw", 512, 0x6013, "1.2.1"),
    ] {
        let path = std::env::var_os(var).map(PathBuf::from).unwrap_or_else(|| cache.join(name));
        let mut z = zip::ZipArchive::new(fs::File::open(&path).unwrap_or_else(|e| panic!("{}: {e} ({var})", path.display()))).unwrap();
        let fw_name = (0..z.len())
            .filter_map(|k| z.by_index(k).ok().and_then(|f| f.name().ok().map(|n| n.to_string())))
            .find(|n| n.starts_with("Firmware-"))
            .expect("a Firmware- file");
        let mut fw = Vec::new();
        z.by_name(&fw_name).unwrap().read_to_end(&mut fw).unwrap();
        fw.resize(fw.len().div_ceil(sector) * sector, 0);
        let img = around(&fw, sector, 63, 9);
        let i = crate::diskinfo::read(&mut MemDisk(img), sector as u32, None).unwrap();
        assert_eq!(i.osos_vers, vers, "{name}");
        assert_eq!(i.apple_software.as_deref(), Some(version), "{name}");
        let c = i.osos_checksum.expect("OSOS read");
        assert!(c.matches, "{name}: stored {:#x}, sum {:#x}", c.stored, c.sum);
        assert_eq!(crate::diskinfo::readiness(&i), crate::diskinfo::Readiness::NeedsBootloader, "{name}");
    }
}
