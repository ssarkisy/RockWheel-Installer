use super::*;
use crate::volume::DirVolume;

const GUID: &str = "000A27001C2D3E4F";

fn xml(family: u64, updater: u64, build: &str, guid: &str) -> Vec<u8> {
    format!(
        r#"<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
<key>FamilyID</key><integer>{family}</integer>
<key>UpdaterFamilyID</key><integer>{updater}</integer>
<key>VisibleBuildID</key>{build}
<key>FireWireGUID</key><string>{guid}</string>
<key>AlbumArt</key><array><dict><key>FormatId</key><integer>1060</integer></dict></array>
</dict>
</plist>
"#
    )
    .into_bytes()
}

/// A device that answers INQUIRY with `xml` cut into pages 0xc2…
fn pages(xml: &[u8], per: usize) -> Vec<(u8, Vec<u8>)> {
    let chunks: Vec<&[u8]> = xml.chunks(per).collect();
    let mut list = vec![0, LIST_PAGE, 0, chunks.len() as u8];
    list.extend((0..chunks.len()).map(|i| 0xc2 + i as u8));
    let mut v = vec![(LIST_PAGE, list)];
    for (i, c) in chunks.iter().enumerate() {
        let mut p = vec![0, 0xc2 + i as u8, 0, c.len() as u8];
        p.extend_from_slice(c);
        v.push((0xc2 + i as u8, p));
    }
    v
}

fn ask(device: &[(u8, Vec<u8>)]) -> impl FnMut(u8, &mut [u8; ALLOC]) -> io::Result<usize> + '_ {
    move |page, buf| {
        let (_, p) = device.iter().find(|(n, _)| *n == page).ok_or_else(|| io::Error::other("no such page"))?;
        buf[..p.len()].copy_from_slice(p);
        Ok(p.len())
    }
}

#[test]
fn the_pages_joined() {
    let x = xml(11, 33, "<string>2.0.1</string>", GUID);
    for per in [9, 100, 248, 251] {
        let d = pages(&x, per);
        assert_eq!(collect(&mut ask(&d)).unwrap(), x, "{per}");
    }
    assert_eq!(cdb(0xc2), [0x12, 1, 0xc2, 0, 255, 0]);
}

#[test]
fn a_page_that_isnt_whole_or_itself() {
    let x = xml(11, 33, "<string>2.0.1</string>", GUID);
    let mut d = pages(&x, 200);
    d[1].1[1] = 0xc9; // came back as another page
    assert!(collect(&mut ask(&d)).unwrap_err().contains("came back"));
    let d = pages(&x, 200);
    let mut cut = ask(&d);
    let mut short = |page, buf: &mut [u8; ALLOC]| cut(page, buf).map(|n| if page == 0xc3 { n - 1 } else { n });
    assert!(collect(&mut short).unwrap_err().contains("bytes of"));
    let none = vec![(LIST_PAGE, vec![0, LIST_PAGE, 0, 0])];
    assert!(collect(&mut ask(&none)).unwrap_err().contains("lists no pages"));
    let mut fail = |_, _: &mut [u8; ALLOC]| -> io::Result<usize> { Err(io::Error::other("unplugged")) };
    assert!(collect(&mut fail).is_err());
    // more than the XML's limit: 63 full pages
    let mut list = vec![0, LIST_PAGE, 0, 63];
    list.extend(std::iter::repeat_n(0xc2, 63));
    let mut full = vec![0, 0xc2, 0, 251];
    full.extend(std::iter::repeat_n(b'x', 251));
    let d = vec![(LIST_PAGE, list), (0xc2, full)];
    assert!(collect(&mut ask(&d)).unwrap_err().contains("more than"));
}

#[test]
fn the_version_gate() {
    let g = |f, u, b: &str| gate(Some(&xml(f, u, b, GUID)));
    assert_eq!(g(11, 33, "<string>2.0.1</string>").ok, Verdict::Yes);
    assert_eq!(g(11, 33, "<string>2.0.1</string>").latest, Some("2.0.1"));
    assert_eq!(g(11, 33, "<string>2.0</string>").ok, Verdict::Old);
    assert_eq!(g(11, 24, "<string>1.1.2</string>").ok, Verdict::Yes);
    assert_eq!(g(11, 24, "<string>1.0.1</string>").ok, Verdict::Old);
    assert_eq!(g(11, 35, "<string>2.0.4</string>").ok, Verdict::Yes);
    assert_eq!(g(11, 38, "<string>2.0.4</string>").ok, Verdict::Old);
    assert_eq!(g(11, 38, "<string>2.0.5</string>").ok, Verdict::Yes);
    // an integer build, Apple's encoding
    assert_eq!(g(11, 33, "<integer>33652736</integer>").version.as_deref(), Some("2.0.1"));
    // an unknown family, another iPod, no version, no description
    assert_eq!(g(11, 99, "<string>2.0.1</string>").ok, Verdict::Unknown);
    assert_eq!(g(6, 33, "<string>2.0.1</string>").ok, Verdict::Unknown);
    assert_eq!(g(11, 33, "<string>2.0.1 beta</string>").ok, Verdict::Unknown);
    assert_eq!(gate(None).ok, Verdict::Unknown);
    assert_eq!(gate(Some(b"<plist")).ok, Verdict::Unknown);
    assert!(older("2.0", "2.0.1") && !older("2.0.1", "2.0") && !older("2.0.1", "2.0.1") && older("1.1.2", "2.0"));
    assert_eq!(version_of(&Build::Number(0x0112_8000)).as_deref(), Some("1.1.2"));
    assert_eq!(version_of(&Build::Number(0xffff_ffff)), None);
}

#[test]
fn what_is_written_and_what_never_is() {
    let mine = xml(11, 33, "<string>2.0.1</string>", GUID);
    assert!(writable(&mine, GUID).is_ok());
    assert!(writable(&mine, &GUID.to_lowercase()).is_ok());
    let mut nul = mine.clone();
    nul.extend_from_slice(b"\0\0\n");
    assert!(writable(&nul, GUID).is_ok());
    assert!(writable(&mine[..mine.len() - 3], GUID).is_err(), "cut");
    assert!(writable(&xml(6, 33, "<string>2.0.1</string>", GUID), GUID).is_err(), "a Video's");
    assert!(writable(&mine, "000A27001C2D3E40").is_err(), "another iPod's");
    let mut big = mine.clone();
    let at = big.len() - "</dict>\n</plist>\n".len();
    big.splice(at..at, std::iter::repeat_n(b' ', WRITE_MAX));
    assert!(writable(&big, GUID).unwrap_err().contains("more than"));

    let root = crate::testvol::scratch("classic-describe");
    let vol = DirVolume::new(&root);
    // missing: written, with its folder
    assert!(needed(&vol, GUID).unwrap());
    assert!(write(&vol, &nul, GUID).unwrap());
    assert!(!needed(&vol, GUID).unwrap());
    assert_eq!(std::fs::read(root.join(SYSINFO_EXTENDED)).unwrap(), mine);
    // this iPod's own whole file: never again
    let older_own = xml(11, 33, "<string>2.0</string>", GUID);
    std::fs::write(root.join(SYSINFO_EXTENDED), &older_own).unwrap();
    assert!(!write(&vol, &mine, GUID).unwrap());
    assert_eq!(std::fs::read(root.join(SYSINFO_EXTENDED)).unwrap(), older_own);
    // cut, or another iPod's: written over
    std::fs::write(root.join(SYSINFO_EXTENDED), &mine[..mine.len() / 2]).unwrap();
    assert!(needed(&vol, GUID).unwrap());
    assert!(write(&vol, &mine, GUID).unwrap());
    std::fs::write(root.join(SYSINFO_EXTENDED), xml(11, 33, "<string>2.0.1</string>", "000A27001C2D3E40")).unwrap();
    assert!(needed(&vol, GUID).unwrap());
    assert!(write(&vol, &mine, GUID).unwrap());
    assert_eq!(std::fs::read(root.join(SYSINFO_EXTENDED)).unwrap(), mine);
    // a description that fails the checks is never written
    std::fs::remove_file(root.join(SYSINFO_EXTENDED)).unwrap();
    assert!(write(&vol, &mine[..100], GUID).is_err());
    assert!(!root.join(SYSINFO_EXTENDED).exists());
    let _ = std::fs::remove_dir_all(&root);
}

/// A description with the parts that name the volume's format as Apple's
/// has them (RB/firmware/usbstack/ipod_sysinfo_6g.h), made up for a disk
/// that is HFS+ or FAT32 while the iPod gives it
fn formatted(hfs: bool) -> Vec<u8> {
    let (name, on, off) = if hfs { ("HFSPLUS", "<true/>", "<false/>") } else { ("FAT32", "<false/>", "<true/>") };
    let volume = format!(
        "<key>FireWireGUID</key><string>{GUID}</string>\n\
         <key>VolumeFormat</key>\n<string>{name}</string>\n\
         <key>VolumeInformation</key>\n<dict>\n\
         <key>HFSPLUS</key>\n<dict>\n\
         <key>SupportedFormat</key>\n<true/>\n<key>ConversionSupported</key>\n{on}\n<key>CurrentFormat</key>\n{on}\n\
         </dict>\n\
         <key>FAT32</key>\n<dict>\n\
         <key>SelfFormatSupport</key>\n<true/>\n<key>SupportedFormat</key>\n<true/>\n<key>ConversionSupported</key>\n<false/>\n<key>CurrentFormat</key>\n{off}\n\
         </dict>\n</dict>\n"
    );
    let plain = String::from_utf8(xml(11, 33, "<string>2.0.1</string>", GUID)).unwrap();
    plain.replace(&format!("<key>FireWireGUID</key><string>{GUID}</string>\n"), &volume).into_bytes()
}

#[test]
fn what_is_written_names_the_fat32_it_is_written_to() {
    let (mac, fat) = (formatted(true), formatted(false));
    assert_ne!(mac, fat);
    // read before the conversion, written after it: as Apple's from FAT32
    let root = crate::testvol::scratch("classic-describe-format");
    let vol = DirVolume::new(&root);
    assert!(write(&vol, &mac, GUID).unwrap());
    assert_eq!(std::fs::read(root.join(SYSINFO_EXTENDED)).unwrap(), fat);
    assert!(serves(&vol, GUID).unwrap());
    // Apple's own from a FAT32 disk, and one that names no format: as they are
    assert_eq!(file_bytes(&fat), fat);
    let none = xml(11, 33, "<string>2.0.1</string>", GUID);
    assert_eq!(file_bytes(&none), none);
    let _ = std::fs::remove_dir_all(&root);
}

#[test]
fn a_file_that_names_the_mac_format_is_corrected() {
    let (mac, fat) = (formatted(true), formatted(false));
    let root = crate::testvol::scratch("classic-describe-correct");
    let vol = DirVolume::new(&root);
    let file = root.join(SYSINFO_EXTENDED);
    assert!(!correct(&vol).unwrap(), "no file");
    assert!(!root.join("iPod_Control").exists());
    std::fs::create_dir_all(file.parent().unwrap()).unwrap();
    // as an earlier version left it: served, so `write` leaves it
    std::fs::write(&file, &mac).unwrap();
    assert!(!write(&vol, &fat, GUID).unwrap());
    assert!(correct(&vol).unwrap());
    assert_eq!(std::fs::read(&file).unwrap(), fat);
    assert!(serves(&vol, GUID).unwrap());
    assert_eq!(std::fs::read_dir(file.parent().unwrap()).unwrap().count(), 1, "no temporary file left");
    // once
    assert!(!correct(&vol).unwrap());
    // left as they are: one the firmware reads no end of, another family's,
    // one longer than it reads, a folder
    let text = String::from_utf8(mac.clone()).unwrap();
    let mut long = mac.clone();
    long.resize(WRITE_MAX + 1, b'\n');
    for (name, bytes) in [
        ("cut", mac[..mac.len() - 4].to_vec()),
        ("NULs after it", [&mac[..], b"\0\0"].concat()),
        ("a Video's", text.replace("<integer>11</integer>", "<integer>6</integer>").into_bytes()),
        ("too long", long),
        ("not a list", b"</plist>".to_vec()),
    ] {
        std::fs::write(&file, &bytes).unwrap();
        assert!(!correct(&vol).unwrap(), "{name}");
        assert_eq!(std::fs::read(&file).unwrap(), bytes, "{name}");
    }
    std::fs::remove_file(&file).unwrap();
    std::fs::create_dir(&file).unwrap();
    assert!(!correct(&vol).unwrap());
    let _ = std::fs::remove_dir_all(&root);
}

#[test]
fn only_the_format_s_words_change() {
    let mac = String::from_utf8(formatted(true)).unwrap();
    let fat = |x: &str| String::from_utf8(for_fat32(x.as_bytes())).unwrap();
    // what follows the list stays, and the longest the firmware reads is no
    // longer after it
    assert_eq!(fat(&format!("{mac} \r\n")), format!("{} \r\n", fat(&mac)));
    let full = mac.replace("<key>AlbumArt</key>", &format!("{}<key>AlbumArt</key>", " ".repeat(WRITE_MAX - mac.len())));
    assert_eq!(full.len(), WRITE_MAX);
    assert!(fat(&full).len() < WRITE_MAX && served(fat(&full).as_bytes(), GUID));
    assert!(writable(full.as_bytes(), GUID).is_ok());
    // the same words elsewhere in the list aren't the volume's
    let other = "<key>Other</key><dict><key>FAT32</key><dict><key>CurrentFormat</key><false/></dict><key>In</key><dict/></dict>\n";
    let more = mac.replace("<key>AlbumArt</key>", &format!("{other}<key>AlbumArt</key>"));
    assert_eq!(fat(&more), fat(&mac).replace("<key>AlbumArt</key>", &format!("{other}<key>AlbumArt</key>")));
    let no_fat = mac.replace("<key>FAT32</key>", "<key>FAT16</key>").replace("<key>AlbumArt</key>", &format!("{other}<key>AlbumArt</key>"));
    assert!(fat(&no_fat).contains(other));
    // the other order of keys, and no VolumeInformation at all
    let short = |f: &str| format!("<plist version=\"1.0\"><dict><key>VolumeInformation</key><dict><key>FAT32</key><dict><key>CurrentFormat</key>{}</dict></dict><key>VolumeFormat</key> <string>{f}</string></dict></plist>", if f == "FAT32" { "<true/>" } else { "<false/>" });
    assert_eq!(fat(&short("HFSPLUS")), short("FAT32"));
    let bare = |f: &str| format!("<plist version=\"1.0\"><dict><key>VolumeFormat</key><string>{f}</string></dict></plist>");
    assert_eq!(fat(&bare("HFSPLUS")), bare("FAT32"));
    // a format these words don't cover: nothing is changed, nor written
    for odd in [mac.replace("<string>HFSPLUS</string>", "<string>HFSX</string>"), mac.replace("<string>HFSPLUS</string>", "<string >HFSPLUS</string>")] {
        assert_eq!(fat(&odd), odd);
        let e = writable(odd.as_bytes(), GUID).unwrap_err();
        assert!(e.contains("not FAT32"), "{e}");
    }
}

/// A real description, captured read-only in Apple's disk mode:
/// `RW_CLASSIC_SYSINFO=<file> cargo test …`; its own GUID stands for the
/// USB serial unless RW_CLASSIC_GUID gives one. With RW_CLASSIC_SYSINFO_FAT32,
/// the same iPod's from a FAT32 disk, what is written is that one. Nothing
/// private is printed.
#[test]
#[ignore = "needs RW_CLASSIC_SYSINFO"]
fn a_real_description() {
    let x = std::fs::read(std::env::var("RW_CLASSIC_SYSINFO").unwrap()).unwrap();
    let guid = std::env::var("RW_CLASSIC_GUID").ok().or_else(|| top_level(&x)?.firewire_guid).unwrap();
    let g = gate(Some(&x));
    eprintln!("family {:?} version {:?} latest {:?} ok {:?}, {} bytes", g.family, g.version, g.latest, g.ok, x.len());
    assert_eq!(g.ok, Verdict::Yes);
    writable(&x, &guid).unwrap();
    assert!(served(&file_bytes(&x), &guid));
    if let Some(f) = std::env::var_os("RW_CLASSIC_SYSINFO_FAT32") {
        assert!(file_bytes(&x) == file_bytes(&std::fs::read(f).unwrap()), "not FAT32's words");
    }
}

/// The review's probe rows (A/review/tools/review_probe.rs), for `guid`:
/// each with whether the firmware serves it
fn probe(guid: &str) -> Vec<(&'static str, Vec<u8>, bool)> {
    let doc = |family: bool, pad: usize| {
        let fam = if family { "<key>FamilyID</key><integer>11</integer>\n" } else { "" };
        let filler = " ".repeat(pad);
        format!("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<plist version=\"1.0\">\n<dict>\n{fam}<key>UpdaterFamilyID</key><integer>33</integer>\n<key>FireWireGUID</key><string>{guid}</string>\n<key>X</key><string>{filler}</string>\n</dict>\n</plist>").into_bytes()
    };
    let base = doc(true, 0);
    let fill = |size: usize| doc(true, size - base.len());
    let at = base.windows(16).position(|w| w == guid.as_bytes()).unwrap() + 16;
    vec![
        ("whole, no newline", base.clone(), true),
        ("whole and a newline", [&base[..], b"\n"].concat(), true),
        ("whole, space, tab, CRLF", [&base[..], b" \t\r\n"].concat(), true),
        ("NULs after </plist>", [&base[..], b"\n\0\0\0\0"].concat(), false),
        ("a NUL right after </plist>", [&base[..], b"\0"].concat(), false),
        ("form feed after </plist>", [&base[..], b"\x0c"].concat(), false),
        ("</plist >", [&base[..base.len() - 1], b" >"].concat(), true),
        ("cut right after the GUID", base[..at].to_vec(), false),
        ("cut after the GUID's </string>", base[..at + 9].to_vec(), false),
        ("no FamilyID, else whole", doc(false, 0), true),
        ("exactly 15,376 B", fill(WRITE_MAX), true),
        ("15,376 B and a newline", [&fill(WRITE_MAX)[..], b"\n"].concat(), false),
        ("15,370 B and 7 spaces", [&fill(WRITE_MAX - 6)[..], b"       "].concat(), false),
        ("15,377 B", fill(WRITE_MAX + 1), false),
        ("the app's own file from a 15,376 B description", file_bytes(&fill(WRITE_MAX)), true),
        ("the app's own file from a 15,375 B description", file_bytes(&fill(WRITE_MAX - 1)), true),
        ("lower-case GUID", String::from_utf8(base.clone()).unwrap().replace(guid, &guid.to_lowercase()).into_bytes(), true),
        ("white space before <string>", String::from_utf8(base.clone()).unwrap().replace("</key><string>", "</key>\r\n\t <string>").into_bytes(), true),
        ("a space inside <string>", String::from_utf8(base.clone()).unwrap().replace("<string>0", "<string> 0").into_bytes(), false),
        ("another iPod's GUID", String::from_utf8(base.clone()).unwrap().replace(guid, "000A2700000000FF").into_bytes(), false),
        ("a NUL before the GUID's key", String::from_utf8(base.clone()).unwrap().replace("<key>UpdaterFamilyID", "\0<key>UpdaterFamilyID").into_bytes(), false),
        ("a NUL inside the list, after the GUID", String::from_utf8(base.clone()).unwrap().replace("<key>X", "\0<key>X").into_bytes(), true),
        ("empty", Vec::new(), false),
    ]
}

#[test]
fn what_the_firmware_serves() {
    let root = crate::testvol::scratch("classic-served");
    let vol = DirVolume::new(&root);
    std::fs::create_dir_all(root.join("iPod_Control/Device")).unwrap();
    for (name, bytes, file) in probe(GUID) {
        assert_eq!(served(&bytes, GUID), file, "{name}");
        std::fs::write(root.join(SYSINFO_EXTENDED), &bytes).unwrap();
        assert_eq!(serves(&vol, GUID).unwrap(), file, "{name} on a volume");
        assert_eq!(needed(&vol, GUID).unwrap(), !file, "{name}");
    }
    // no file, a folder in its place, a serial that isn't a GUID
    std::fs::remove_file(root.join(SYSINFO_EXTENDED)).unwrap();
    assert!(!serves(&vol, GUID).unwrap());
    std::fs::create_dir(root.join(SYSINFO_EXTENDED)).unwrap();
    assert!(!serves(&vol, GUID).unwrap());
    let mine = xml(11, 33, "<string>2.0.1</string>", GUID);
    assert!(!served(&mine, "4C530001"));
    assert!(!served(&mine, ""));
    let _ = std::fs::remove_dir_all(&root);
}

#[test]
fn what_is_written_is_served() {
    let mine = xml(11, 33, "<string>2.0.1</string>", GUID);
    // `size` bytes before the newline xml() ends with
    let pad = |size: usize| {
        let mut x = mine.clone();
        let at = x.len() - "</dict>\n</plist>\n".len();
        x.splice(at..at, std::iter::repeat_n(b'\n', size + 1 - mine.len()));
        x
    };
    // the trimmed description, and a newline only within the bound
    for (size, written) in [(WRITE_MAX - 1, WRITE_MAX), (WRITE_MAX, WRITE_MAX), (WRITE_MAX + 1, WRITE_MAX + 1)] {
        let x = pad(size);
        assert_eq!(file_bytes(&x).len(), written, "{size}");
        match writable(&x, GUID) {
            Ok(()) => assert!(size <= WRITE_MAX && served(&file_bytes(&x), GUID), "{size}"),
            Err(e) => assert!(size > WRITE_MAX && e.contains("more than"), "{size}: {e}"),
        }
    }
    // NULs or a form feed after Apple's </plist> aren't written
    let mut tail = mine.clone();
    tail.extend_from_slice(b"\x0c\0\0");
    assert!(writable(&tail, GUID).is_ok());
    assert_eq!(file_bytes(&tail), mine);
    // a GUID the parse finds and the firmware doesn't: never written
    let odd = String::from_utf8(mine.clone()).unwrap().replace("<string>000A", "<string >000A").into_bytes();
    assert!(writable(&odd, GUID).unwrap_err().contains("serve"));
    // FamilyID decides whether to write, never what is served
    let video = xml(6, 33, "<string>2.0.1</string>", GUID);
    assert!(writable(&video, GUID).is_err());
    assert!(served(&video, GUID));
    // a gate read through NULs after the list
    let mut nul = mine.clone();
    nul.extend_from_slice(&[0; 8]);
    assert_eq!(gate(Some(&nul)).ok, Verdict::Yes);
}

/// The firmware's own functions, compiled from B's tree, on B's c5 cases
/// and fixtures and on the review's probe rows: `served` and `serves` agree
/// with each. `RW_C5_DIR=<B>/tests/c5 RW_FW_DIR=<B>/fw cargo test … --ignored`
#[test]
#[ignore = "needs RW_C5_DIR and RW_FW_DIR, python3 and cc"]
fn the_firmwares_compiled_rule() {
    use std::path::{Path, PathBuf};
    use std::process::Command;
    let c5 = PathBuf::from(std::env::var_os("RW_C5_DIR").expect("RW_C5_DIR"));
    let fw = PathBuf::from(std::env::var_os("RW_FW_DIR").expect("RW_FW_DIR"));
    let out = crate::testvol::scratch("classic-c5");
    let run = |c: &mut Command| {
        let o = c.output().unwrap();
        assert!(o.status.success(), "{c:?}: {}", String::from_utf8_lossy(&o.stderr));
        o.stdout
    };
    let usb_storage = fw.join("firmware/usbstack/usb_storage.c");
    let load = run(Command::new("python3")
        .arg("-I")
        .arg(c5.join("extract.py"))
        .arg(&usb_storage)
        .args(["ipod_xml_is_ours", "ipod_xml_is_whole", "usb_storage_load_ipod_xml"]));
    std::fs::write(out.join("load.inc"), load).unwrap();
    let bin = out.join("c5-IPOD_6G");
    run(Command::new("cc").args(["-O2", "-Wall", "-Wextra", "-Werror", "-DIPOD_6G"]).arg("-I").arg(&out).arg("-o").arg(&bin).arg(c5.join("c5_host.c")));
    let fixtures = c5.join("../scripts/fixtures");
    let cases = out.join("cases");
    run(Command::new("python3")
        .arg("-I")
        .arg(c5.join("cases.py"))
        .arg(fw.join("firmware/usbstack/ipod_sysinfo_6g.h"))
        .arg(fixtures.join("description"))
        .arg(&cases));
    const C5_GUID: &str = "000A270000000001";
    let firmware = |f: &Path| String::from_utf8(run(Command::new(&bin).arg(f))).unwrap().trim().to_string();
    let vol_root = out.join("vol");
    std::fs::create_dir_all(vol_root.join("iPod_Control/Device")).unwrap();
    let vol = DirVolume::new(&vol_root);
    let mut checked = 0;
    let mut check = |name: &str, f: &Path, want: Option<&str>| {
        let bytes = std::fs::read(f).ok();
        let given = firmware(f);
        if let Some(w) = want {
            assert_eq!(given, w, "{name}: the firmware against the expectation");
        }
        assert!(given == "file" || given == "template", "{name}: {given}");
        let ours = bytes.as_deref().is_some_and(|b| served(b, C5_GUID));
        assert_eq!(ours, given == "file", "{name}: served against the firmware");
        let _ = std::fs::remove_file(vol_root.join(SYSINFO_EXTENDED));
        if let Some(b) = &bytes {
            std::fs::write(vol_root.join(SYSINFO_EXTENDED), b).unwrap();
        }
        assert_eq!(serves(&vol, C5_GUID).unwrap(), given == "file", "{name}: serves against the firmware");
        checked += 1;
    };
    let expect = std::fs::read_to_string(cases.join("expect.tsv")).unwrap();
    for line in expect.lines() {
        let cols: Vec<&str> = line.split('\t').collect();
        check(cols[0], &cases.join(cols[0]), Some(cols[1]));
    }
    for (name, want) in [
        ("description", "file"),
        ("description-other", "template"),
        ("description-cut", "template"),
        ("description-cut-after-guid", "template"),
        ("description-nul-padded", "template"),
    ] {
        check(name, &fixtures.join(name), Some(want));
    }
    for (i, (name, bytes, file)) in probe(C5_GUID).into_iter().enumerate() {
        let f = out.join(format!("probe-{i}"));
        std::fs::write(&f, &bytes).unwrap();
        check(name, &f, Some(if file { "file" } else { "template" }));
    }
    eprintln!("{checked} cases agree with the firmware's compiled functions");
    let _ = std::fs::remove_dir_all(&out);
}
