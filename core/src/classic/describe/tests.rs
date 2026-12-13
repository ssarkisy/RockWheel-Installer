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

/// A real description, captured read-only in Apple's disk mode:
/// `RW_CLASSIC_SYSINFO=<file> cargo test …`; its own GUID stands for the
/// USB serial unless RW_CLASSIC_GUID gives one. Nothing private is printed.
#[test]
#[ignore = "needs RW_CLASSIC_SYSINFO"]
fn a_real_description() {
    let x = std::fs::read(std::env::var("RW_CLASSIC_SYSINFO").unwrap()).unwrap();
    let guid = std::env::var("RW_CLASSIC_GUID").ok().or_else(|| top_level(&x)?.firewire_guid).unwrap();
    let g = gate(Some(&x));
    eprintln!("family {:?} version {:?} latest {:?} ok {:?}, {} bytes", g.family, g.version, g.latest, g.ok, x.len());
    assert_eq!(g.ok, Verdict::Yes);
    writable(&x, &guid).unwrap();
}
