//! The classic conversion's two oracles (SPEC §2.8), on image files in the
//! temporary directory only; nothing here opens a device.
//!
//! 1. Apple's newfs_msdos through the Video's shim (crate::convert's
//!    oracle) at 4096-byte sectors, the partition at window block 63 for
//!    T − 64 blocks, with §2.2's options: this format on a second image of
//!    the same size must write the same sectors with the same bytes, the
//!    boot sector last (ignored: macOS, Rosetta).
//! 2. ~/ipod-data/port-classic/tools/classic_fat32.py (RW_CLASSIC_FAT32_PY,
//!    run with `python3 -I`, never copied here): its `layout()` and
//!    `build_mbr(…, 2)` give the same numbers and block 0, and its `check`
//!    reads a converted window both through the window's MBR and as Rockbox
//!    does through Apple's physical MBR.

use super::convert::tests_support::{mac_window_file, FileDisk};
use super::layout::{self, START};
use crate::convert::Clock;
use crate::testvol::scratch;
use std::path::PathBuf;
use std::process::Command;

/// §2.8's window sizes: his, about 80 GB, about 160 GB, a 32 GB card
const SIZES: &[(&str, u64)] = &[("owner", 30_632_385), ("80gb", 19_532_873), ("160gb", 39_064_592), ("card32", 7_814_036)];
/// W: his, and two others that move R
const WS: &[u64] = &[layout::W, 0, 1_000_003];

fn all_sizes() -> Vec<(String, u64, u64)> {
    let mut v = Vec::new();
    for &w in WS {
        for &(n, t) in SIZES {
            v.push((format!("{n}-w{w}"), t, w));
        }
        let min = min_window(w);
        v.push((format!("min-w{w}"), min, w));
        v.push((format!("min+1-w{w}"), min + 1, w));
    }
    v
}

fn min_window(w: u64) -> u64 {
    let mut t = 64 + 65_525 * 8;
    while layout::fat(t, w).is_err() {
        t += 1;
    }
    t
}

#[test]
fn the_fat32_minimum_and_below() {
    for &w in WS {
        let min = min_window(w);
        assert_eq!(layout::fat(min, w).unwrap().clusters, 65_525);
        assert!(layout::fat(min - 1, w).is_err());
    }
}

#[test]
#[ignore = "runs Apple's newfs_msdos on image files (macOS, Rosetta)"]
fn the_format_is_newfs_msdos_at_4096() {
    for (name, t, w) in all_sizes() {
        let f = layout::fat(t, w).unwrap();
        assert_eq!(f.hidden as u64, START);
        crate::convert::oracle::same_format_as(&format!("classic-{name}"), &f, &layout::newfs_args(&f));
    }
}

fn script() -> Option<PathBuf> {
    let p = PathBuf::from(std::env::var_os("RW_CLASSIC_FAT32_PY")?);
    assert!(p.is_file(), "RW_CLASSIC_FAT32_PY: {}", p.display());
    Some(p)
}

/// classic_fat32.py's layout() and build_mbr(…, 2) for a window of `t`
/// blocks at `w`, as "reserved fat hidden start size mbr-hex"
fn theirs(py: &PathBuf, t: u64, w: u64) -> String {
    let code = "import importlib.util,sys\n\
        s=importlib.util.spec_from_file_location('c',sys.argv[1]);m=importlib.util.module_from_spec(s);s.loader.exec_module(m)\n\
        m.APPLE_WINDOW=int(sys.argv[3])\n\
        l=m.layout(4096,int(sys.argv[2])*4096)\n\
        print(l['reserved'],l['fat'],l['hidden'],l['start'],l['size'],m.build_mbr(l,2).hex())";
    let out = Command::new("python3").args(["-I", "-c", code]).arg(py).arg(t.to_string()).arg(w.to_string()).output().unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    String::from_utf8(out.stdout).unwrap().trim().to_string()
}

#[test]
fn classic_fat32_py_has_the_same_numbers() {
    let Some(py) = script() else { return };
    for (name, t, w) in all_sizes() {
        let f = layout::fat(t, w).unwrap();
        let mbr = layout::window_mbr(t);
        let ours = format!("{} {} {} {} {} {}", f.reserved, f.fat_sectors, f.hidden, START, f.partition_sectors, crate::archive::hex(&mbr[..512]));
        assert_eq!(theirs(&py, t, w), ours, "{name}");
    }
}

/// A Mac-formatted window converted here, then read by classic_fat32.py's
/// check: through the window's MBR and through Apple's physical MBR
#[test]
fn classic_fat32_py_reads_the_converted_window() {
    let Some(py) = script() else { return };
    let t = 7_814_036;
    let dir = scratch("classic-check");
    let img = dir.join("window.img");
    let (facts, file) = mac_window_file(&img, t);
    let c = super::classify(&facts);
    let mut d = FileDisk::new(file);
    let p = super::convert::plan(&mut d, &facts, &c, 1).unwrap();
    let now = super::convert::Now { block: facts.block, bytes: facts.bytes, serial: facts.serial.as_deref().unwrap() };
    super::convert::write(&mut d, &p, now, &Clock::utc(1_765_000_000, 0), &mut |_, _| {}).unwrap();
    drop(d);
    let out = Command::new("python3").arg("-I").arg(&py).args(["check"]).arg(&img).args(["--sector", "512", "--sector", "4096"]).output().unwrap();
    let said = String::from_utf8_lossy(&out.stdout).into_owned() + &String::from_utf8_lossy(&out.stderr);
    assert!(out.status.success(), "{said}");
    eprintln!("{said}");
    std::fs::remove_dir_all(&dir).unwrap();
}
