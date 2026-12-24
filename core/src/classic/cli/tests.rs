//! rwclassic on memory images this test makes: each command's lines and
//! exit code, and a `--disk` naming any other disk refused before anything
//! is opened. The system's own side opens no device in a test build.

use super::*;
use crate::classic::convert::tests::mac_head;
use crate::classic::dfu::mock::{self, Device, Quirk, Script, TestClock};
use crate::classic::dfu::Bus;
use crate::classic::tests::{facts, window_mac};
use crate::classic::{Facts, Layout, Part, Scheme, BLOCK, OFF63};
use crate::convert::tests::Sparse;
use crate::state::DiskFormat;
use std::cell::RefCell;
use std::rc::Rc;

/// A 32 GB card's window: quick to format in memory
const T: u64 = 7_814_036;
const B: u64 = BLOCK as u64;

struct Img(Rc<RefCell<Sparse>>);

impl SectorRead for Img {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> io::Result<()> {
        self.0.borrow_mut().read_at(offset, buf)
    }
}

impl SectorWrite for Img {
    fn write_at(&mut self, offset: u64, buf: &[u8]) -> io::Result<usize> {
        self.0.borrow_mut().write_at(offset, buf)
    }
    fn sync(&mut self) -> io::Result<()> {
        self.0.borrow_mut().sync()
    }
}

#[derive(Default)]
struct Images {
    disks: Vec<IpodDisk>,
    /// What discovery lists once the disk was written to
    after: Vec<IpodDisk>,
    image: Option<Rc<RefCell<Sparse>>>,
    xml: Option<Vec<u8>>,
    usb: Option<(TestClock, Script)>,
    out: Vec<String>,
    opened: Vec<(String, bool)>,
    unmounted: usize,
    written: bool,
}

impl Env for Images {
    fn disks(&mut self) -> Result<Vec<IpodDisk>, String> {
        Ok(if self.written { self.after.clone() } else { self.disks.clone() })
    }
    fn open(&mut self, disk: &IpodDisk, write: bool) -> io::Result<Box<dyn Disk>> {
        self.opened.push((disk.disk.clone(), write));
        self.written |= write;
        let img = self.image.clone().ok_or_else(|| io::Error::other("no image"))?;
        Ok(Box::new(Img(img)))
    }
    fn unmount(&mut self, _: &IpodDisk) -> Result<Box<dyn std::any::Any>, String> {
        self.unmounted += 1;
        Ok(Box::new(()))
    }
    fn rescan(&mut self, _: &IpodDisk) -> Result<(), String> {
        Ok(())
    }
    fn describe(&mut self, _: &IpodDisk) -> Result<Vec<u8>, String> {
        self.xml.clone().ok_or_else(|| "no description".into())
    }
    fn usb(&mut self) -> Box<dyn Usb> {
        let (_, s) = self.usb.as_mut().expect("a script");
        let s = std::mem::replace(s, Script::new(&TestClock::default(), Bus::default(), vec![], Device::new(Quirk::None)));
        Box::new(s)
    }
    fn clock(&mut self) -> Box<dyn Clock> {
        let (c, _) = self.usb.as_mut().expect("a script");
        Box::new(std::mem::take(c))
    }
    fn sleep(&mut self, _: u64) {}
    fn out(&mut self, line: &str) {
        self.out.extend(line.lines().map(str::to_string));
    }
}

fn disk(name: &str, f: Option<Facts>) -> IpodDisk {
    IpodDisk {
        disk: name.into(),
        format: DiskFormat::Fat32,
        volume_name: None,
        mount_point: None,
        partition: None,
        volume_serial: None,
        disk_bytes: None,
        free_bytes: None,
        usb_product: Some(0x1261),
        classic: f,
    }
}

fn mac_facts() -> Facts {
    let mut f = window_mac();
    f.bytes = T * B;
    f
}

fn args(a: &str) -> Vec<String> {
    a.split_whitespace().map(str::to_string).collect()
}

fn value<'a>(out: &'a [String], key: &str) -> Option<&'a str> {
    out.iter().find_map(|l| l.strip_prefix(key)?.strip_prefix('='))
}

#[test]
fn usage() {
    for a in ["", "nonsense", "find --disk x", "plan", "convert --disk image0 --identity 00", "dfu --install f", "dfu --install f --uninstall g --sha256 0", "plan --disk a --disk b"] {
        let mut e = Images::default();
        assert_eq!(run(&args(a), &mut e), exit::USAGE, "{a}");
        assert!(e.opened.is_empty());
    }
}

#[test]
fn find_needs_exactly_one_candidate() {
    let mut e = Images::default();
    assert_eq!(run(&args("find"), &mut e), exit::CANDIDATES);
    assert_eq!(value(&e.out, "candidates"), Some("0"));
    // a Video is no candidate; two classics are too many
    let mut e = Images { disks: vec![disk("disk3", None), disk("image0", Some(mac_facts())), disk("image1", Some(mac_facts()))], ..Default::default() };
    assert_eq!(run(&args("find"), &mut e), exit::CANDIDATES);
    assert_eq!(value(&e.out, "candidates"), Some("2"));
}

#[test]
fn the_plain_drive_as_b_s_scripts_judge_it() {
    // RockWheel's plain drive is a candidate only where the scripts'
    // says_classic reads ipod6g; the app keeps one it can't read
    let dir = std::env::temp_dir().join(format!("rw-cli-plain-{}", std::process::id()));
    std::fs::create_dir_all(dir.join(".rockbox")).unwrap();
    let file = dir.join(ROCKBOX_INFO);
    std::fs::write(&file, "Target: ipod6g\n").unwrap();
    let mut f = crate::classic::tests::physical();
    (f.vid, f.pid, f.serial) = (crate::classic::PLAIN_VID, crate::classic::PLAIN_PID, None);
    for p in &mut f.parts {
        p.mount = p.mount.as_ref().map(|_| dir.clone());
    }
    let find = |f: &Facts| {
        let mut e = Images { disks: vec![disk("disk5", Some(f.clone()))], ..Default::default() };
        let code = run(&args("find"), &mut e);
        (code, value(&e.out, "candidates").map(str::to_string))
    };
    assert_eq!(find(&f), (exit::DONE, None));
    std::fs::write(&file, "Target: ipodvideo\n").unwrap();
    assert_eq!(find(&f), (exit::CANDIDATES, Some("0".into())));
    std::fs::write(&file, "Target: ipod6g\n").unwrap();
    #[cfg(unix)]
    if unsafe { libc::geteuid() } != 0 {
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(&file, std::fs::Permissions::from_mode(0o000)).unwrap();
        assert!(crate::classic::accept(f.clone()).is_some());
        assert_eq!(find(&f), (exit::CANDIDATES, Some("0".into())));
        std::fs::set_permissions(&file, std::fs::Permissions::from_mode(0o644)).unwrap();
    }
    std::fs::remove_dir_all(&dir).unwrap();
}

#[test]
fn find_s_lines() {
    let root = crate::testvol::scratch("rwclassic-find");
    std::fs::create_dir_all(root.join(".rockbox")).unwrap();
    std::fs::write(root.join(ROCKBOX_INFO), "Target: ipod6g\nVersion: 3.0.0\nDistribution: RockWheel\n").unwrap();
    let w = 49_215u64;
    let mut f = facts(
        Scheme::Mbr,
        (w + T) * B,
        vec![
            Part { offset: OFF63, bytes: (w - 63) * B, mbr_type: Some(0x3f), apm_type: None, fs: false, mount: None, id: None },
            Part { offset: (w + 63) * B, bytes: (T - 64) * B, mbr_type: Some(0x0c), apm_type: None, fs: true, mount: Some(root.clone()), id: None },
        ],
    );
    f.serial = Some("000A27001C2D3E4F".into());
    let mut e = Images { disks: vec![disk("disk4", Some(f))], ..Default::default() };
    assert_eq!(run(&args("find"), &mut e), exit::DONE);
    let v = |k| value(&e.out, k).unwrap_or_else(|| panic!("{k}"));
    assert_eq!((v("disk"), v("usb"), v("view"), v("layout")), ("disk4", "05ac:1261", "physical", "physical"));
    assert_eq!((v("block"), v("window_offset"), v("content"), v("target"), v("version")), ("4096", "49215", "rockwheel", "ipod6g", "3.0.0"));
    assert_eq!((v("bootloader"), v("bootloader_role")), ("none", ""));
    assert_eq!(v("mount"), root.display().to_string());
    // nothing private: no serial on any line
    assert!(!e.out.iter().any(|l| l.contains("1C2D3E4F")));
    assert!(e.opened.is_empty(), "find opens nothing");
    // a report naming A′: known, and kept
    std::fs::write(root.join(".rockbox/bootloader-info.txt"), "Format: 1\nSize: 100352\nCRC-32: c85bb05c\n").unwrap();
    let mut e = Images { disks: e.disks.clone(), ..Default::default() };
    assert_eq!(run(&args("find"), &mut e), exit::DONE);
    let v = |k| value(&e.out, k).unwrap_or_else(|| panic!("{k}"));
    assert!(v("bootloader").starts_with("known:RockWheel bootloader A"));
    assert_eq!(v("bootloader_role"), "kept");
    let _ = std::fs::remove_dir_all(&root);
}

/// Only the disk discovery found: a real disk's name is refused before
/// anything is opened, unmounted or written
#[test]
fn another_disk_is_refused() {
    for name in ["/dev/disk0", "disk0", "/dev/rdisk4", r"\\.\PhysicalDrive0", "PhysicalDrive0", "/dev/sda", "image01", ""] {
        for cmd in ["plan --disk", "describe --out /nonexistent/x --disk"] {
            let mut e = Images { disks: vec![disk("image0", Some(mac_facts()))], image: Some(Rc::new(RefCell::new(Sparse::new(mac_head(T), T * B)))), ..Default::default() };
            let mut a = args(cmd);
            a.push(name.into());
            assert_eq!(run(&a, &mut e), exit::CANDIDATES, "{cmd} {name}");
            assert!(e.opened.is_empty() && e.unmounted == 0, "{cmd} {name}");
        }
        let mut e = Images { disks: vec![disk("image0", Some(mac_facts()))], ..Default::default() };
        let a: Vec<String> = ["convert", "--disk", name, "--identity", &"0".repeat(64), "--confirm", "ERASE"].iter().map(|s| s.to_string()).collect();
        assert_eq!(run(&a, &mut e), exit::CANDIDATES, "convert {name}");
        assert!(e.opened.is_empty() && e.unmounted == 0);
    }
}

/// The system's own side, in a test build, opens and unmounts nothing
#[test]
fn the_system_opens_no_device_in_a_test() {
    let mut s = System;
    for name in ["disk0", "/dev/sda", "PhysicalDrive0"] {
        let d = disk(name, Some(mac_facts()));
        assert!(s.open(&d, false).is_err(), "{name}");
        assert!(s.open(&d, true).is_err(), "{name}");
        assert!(s.unmount(&d).is_err(), "{name}");
        assert!(s.describe(&d).is_err(), "{name}");
    }
}

#[test]
fn plan_and_convert_an_image() {
    let img = Rc::new(RefCell::new(Sparse::new(mac_head(T), T * B)));
    let mut converted = facts(Scheme::Mbr, T * B, vec![Part { offset: OFF63, bytes: (T - 64) * B, mbr_type: Some(0x0b), apm_type: None, fs: true, mount: Some("/Volumes/IPOD".into()), id: None }]);
    converted.serial = mac_facts().serial;
    let fresh = || Images {
        disks: vec![disk("image0", Some(mac_facts()))],
        after: vec![disk("image0", Some(converted.clone()))],
        image: Some(img.clone()),
        ..Default::default()
    };
    let mut e = fresh();
    assert_eq!(run(&args("plan --disk image0"), &mut e), exit::DONE);
    assert_eq!(value(&e.out, "layout"), Some("mac"));
    assert_eq!(value(&e.out, "t"), Some(T.to_string().as_str()));
    let id = value(&e.out, "identity").unwrap().to_string();
    assert_eq!(e.opened, vec![("image0".to_string(), false)]);
    // a wrong identity or no ERASE: nothing written
    let mut e = fresh();
    let a = |id: &str, confirm: &str| -> Vec<String> { ["convert", "--disk", "image0", "--identity", id, "--confirm", confirm].iter().map(|s| s.to_string()).collect() };
    assert_eq!(run(&a(&"0".repeat(64), "ERASE"), &mut e), exit::REFUSED);
    assert_eq!(value(&e.out, "state"), Some("unchanged"));
    assert!(!e.written && e.unmounted == 0);
    let mut e = fresh();
    assert_eq!(run(&a(&id, "erase"), &mut e), exit::REFUSED);
    assert!(e.opened.is_empty());
    // the conversion: unmounted, written, the volume found again
    let mut e = fresh();
    assert_eq!(run(&a(&id, "ERASE"), &mut e), exit::DONE, "{:?}", e.out);
    assert_eq!((value(&e.out, "state"), value(&e.out, "mount")), (Some("converted"), Some("/Volumes/IPOD")));
    assert_eq!(e.unmounted, 1);
    let mut b0 = vec![0u8; 512];
    img.borrow_mut().read_at(0, &mut b0).unwrap();
    assert_eq!((b0[0x1ce + 4], &b0[510..]), (0x0b, &[0x55u8, 0xaa][..]));
    let c = classify(&converted);
    assert_eq!(c.layout, Layout::AppleFat);
    // once converted, a plan is refused: the layout is Apple's
    let mut e = Images { disks: vec![disk("image0", Some(converted.clone()))], image: Some(img.clone()), ..Default::default() };
    assert_eq!(run(&args("plan --disk image0"), &mut e), exit::REFUSED);
}

#[test]
fn describe_writes_a_new_file_only() {
    let root = crate::testvol::scratch("rwclassic-describe");
    let xml = |guid: &str| format!("<?xml version=\"1.0\"?><plist version=\"1.0\"><dict><key>FamilyID</key><integer>11</integer><key>UpdaterFamilyID</key><integer>33</integer><key>VisibleBuildID</key><string>2.0</string><key>FireWireGUID</key><string>{guid}</string></dict></plist>").into_bytes();
    let f = mac_facts();
    let mine = xml(f.serial.as_deref().unwrap());
    let mut e = Images { disks: vec![disk("image0", Some(f.clone()))], xml: Some(mine.clone()), ..Default::default() };
    let out = root.join("d.xml");
    let a = |p: &Path| -> Vec<String> { vec!["describe".into(), "--disk".into(), "image0".into(), "--out".into(), p.display().to_string()] };
    assert_eq!(run(&a(&out), &mut e), exit::DONE);
    assert_eq!((value(&e.out, "family"), value(&e.out, "version"), value(&e.out, "latest"), value(&e.out, "ok")), (Some("33"), Some("2.0"), Some("2.0.1"), Some("old")));
    // the bytes the app writes as SysInfoExtended
    assert_eq!(std::fs::read(&out).unwrap(), [&mine[..], b"\n"].concat());
    // read while the disk is Mac-formatted, as here: FILE is for the FAT32
    // the conversion makes, where the scripts put it
    let mac = String::from_utf8(mine.clone()).unwrap().replace("</dict>", "<key>VolumeFormat</key><string>HFSPLUS</string></dict>");
    let hfs = root.join("mac.xml");
    let mut e = Images { disks: vec![disk("image0", Some(f.clone()))], xml: Some(mac.clone().into_bytes()), ..Default::default() };
    assert_eq!(run(&a(&hfs), &mut e), exit::DONE, "{:?}", e.out);
    assert_eq!(std::fs::read_to_string(&hfs).unwrap(), mac.replace("HFSPLUS", "FAT32") + "\n");
    // never over an existing file
    let mut e = Images { disks: vec![disk("image0", Some(f.clone()))], xml: Some(xml("FFFF")), ..Default::default() };
    assert_eq!(run(&a(&out), &mut e), exit::REFUSED);
    assert_eq!(std::fs::read(&out).unwrap(), [&mine[..], b"\n"].concat());
    // not whole: no file, the version's lines all the same
    let cut = root.join("c.xml");
    let mut e = Images { disks: vec![disk("image0", Some(f.clone()))], xml: Some(mine[..mine.len() - 8].to_vec()), ..Default::default() };
    assert_eq!(run(&a(&cut), &mut e), exit::REFUSED);
    assert!(!cut.exists() && value(&e.out, "error").is_some() && value(&e.out, "ok").is_some());
    // another iPod's: refused, no file left
    let other = root.join("o.xml");
    let mut e = Images { disks: vec![disk("image0", Some(f.clone()))], xml: Some(xml("000A270000000000")), ..Default::default() };
    assert_eq!(run(&a(&other), &mut e), exit::REFUSED);
    assert!(!other.exists());
    // the P view's description is RockWheel's own
    let p = crate::classic::tests::physical();
    let mut e = Images { disks: vec![disk("image0", Some(p))], xml: Some(mine), ..Default::default() };
    assert_eq!(run(&a(&root.join("p.xml")), &mut e), exit::REFUSED);
    let _ = std::fs::remove_dir_all(&root);
}

#[test]
fn dfu_s_lines() {
    let dir = crate::testvol::scratch("rwclassic-dfu");
    let img = mock::image(20_000, 9);
    let file = dir.join("install.dfu");
    std::fs::write(&file, &img).unwrap();
    let sha = crate::archive::sha256_bytes(&img);
    let script = |back: Bus| {
        let clock = TestClock::default();
        let start = mock::disk(View::Window, Some("/Volumes/IPOD"));
        let s = Script::new(&clock, start, vec![(2_000, Bus::default()), (8_000, mock::dfu()), (19_000, Bus::default()), (23_000, back)], Device::new(Quirk::None));
        (clock, s)
    };
    let a = |sha: &str| -> Vec<String> { vec!["dfu".into(), "--install".into(), file.display().to_string(), "--sha256".into(), sha.into()] };
    let classic = || vec![disk("image0", Some(mac_facts()))];
    let mut e = Images { disks: classic(), usb: Some(script(mock::disk(View::Physical, Some("/Volumes/IPOD")))), ..Default::default() };
    assert_eq!(run(&a(&sha), &mut e), exit::DONE, "{:?}", e.out);
    let lines: Vec<&str> = e.out.iter().map(String::as_str).filter(|l| !l.starts_with("log=") && !l.starts_with("seconds=")).collect();
    assert_eq!(lines, ["waiting=1", "dfu=seen", "release=1", "sent=1", "left=1", "outcome=installed", "returned=physical"]);
    assert!(value(&e.out, "seconds").unwrap().parse::<u64>().unwrap() <= 15);
    // a W view back: refused, exit 7
    let mut e = Images { disks: classic(), usb: Some(script(mock::disk(View::Window, None))), ..Default::default() };
    assert_eq!(run(&a(&sha), &mut e), exit::DFU);
    assert_eq!(value(&e.out, "outcome"), Some("refused"));
    // no classic seen: refused, unless the caller saw it and ejected it
    let mut e = Images { usb: Some(script(mock::disk(View::Physical, Some("/Volumes/IPOD")))), ..Default::default() };
    assert_eq!(run(&a(&sha), &mut e), exit::REFUSED);
    let mut seen = a(&sha);
    seen.push("--seen".into());
    let mut e = Images { usb: Some(script(mock::disk(View::Physical, Some("/Volumes/IPOD")))), ..Default::default() };
    assert_eq!(run(&seen, &mut e), exit::DONE, "{:?}", e.out);
    assert_eq!(run(&args("find --seen"), &mut Images::default()), exit::USAGE);
    // an image whose hash isn't the one given: nothing waited for
    let mut e = Images::default();
    assert_eq!(run(&a(&"0".repeat(64)), &mut e), exit::DFU);
    assert_eq!(value(&e.out, "outcome"), Some("wrong_image"));
    let _ = std::fs::remove_dir_all(&dir);
}
