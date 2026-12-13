//! C1 on the system's answers for each mode of SPEC §1.1, in the shapes the
//! three systems give them (offsets in bytes, MBR types or APM names)

use super::*;
use crate::version::VersionKind;

/// The owner's classic: W = 49,215, T = 30,632,385
pub(crate) const W: u64 = 49_215;
pub(crate) const T: u64 = 30_632_385;
const B: u64 = BLOCK as u64;

fn part(offset: u64, bytes: u64, mbr: Option<u8>, fs: bool) -> Part {
    Part { offset, bytes, mbr_type: mbr, apm_type: None, fs, mount: fs.then(|| PathBuf::from("/Volumes/IPOD")), id: None }
}

fn apm(offset: u64, bytes: u64, ty: &str) -> Part {
    Part { offset, bytes, mbr_type: None, apm_type: Some(ty.into()), fs: ty == "Apple_HFS", mount: None, id: None }
}

pub(crate) fn facts(scheme: Scheme, bytes: u64, parts: Vec<Part>) -> Facts {
    Facts {
        block: BLOCK,
        bytes,
        scheme,
        parts,
        vid: 0x05ac,
        pid: 0x1261,
        serial: Some("000A270012345678".into()),
        inquiry: Some(("Apple".into(), "iPod".into())),
    }
}

/// Apple's disk mode on a Mac-formatted classic: the map in blocks 1–62,
/// HFS+ from block 63
pub(crate) fn window_mac() -> Facts {
    facts(Scheme::Apm, T * B, vec![apm(B, 62 * B, "Apple_partition_map"), apm(OFF63, (T - 64) * B, "Apple_HFS")])
}

/// Apple's disk mode after the conversion, or after a restore on Windows
pub(crate) fn window_fat(ty: u8) -> Facts {
    facts(Scheme::Mbr, T * B, vec![part(OFF63, (T - 64) * B, Some(ty), true)])
}

/// RockWheel's USB mode, a bootloader's or upstream's: Apple's physical MBR
pub(crate) fn physical() -> Facts {
    facts(
        Scheme::Mbr,
        (W + T) * B,
        vec![part(OFF63, (W - 63) * B, Some(0x3f), false), part((W + 63) * B, (T - 64) * B, Some(0x0c), true)],
    )
}

#[test]
fn every_mode_of_a_classic() {
    let c = classify(&window_mac());
    assert_eq!((c.view, c.layout), (View::Window, Layout::Mac));
    for ty in [0x0b, 0x0c] {
        let c = classify(&window_fat(ty));
        assert_eq!((c.view, c.layout), (View::Window, Layout::AppleFat));
        assert_eq!(c.fat.as_ref().unwrap().offset, OFF63);
        assert_eq!(c.window_offset, None, "W can't be seen in the W view");
    }
    let c = classify(&physical());
    assert_eq!((c.view, c.layout), (View::Physical, Layout::Physical));
    assert_eq!(c.fat.as_ref().unwrap().offset, (W + 63) * B);
    assert_eq!((c.window_offset, c.window_offset_check), (Some(W), Some(W)));
    assert_eq!(c.mount(), Some(&PathBuf::from("/Volumes/IPOD")));
    // the system names 0x3F otherwise, or not at all: only "not FAT" counts
    let mut f = physical();
    f.parts[0].mbr_type = None;
    assert_eq!(classify(&f).layout, Layout::Physical);
    // the P view's order as a system may list it
    let mut f = physical();
    f.parts.reverse();
    assert_eq!(classify(&f).layout, Layout::Physical);
}

#[test]
fn a_fat32_elsewhere_or_cut_short() {
    // Windows' own format of a whole disk: 1 MiB in, 512-byte blocks' habit
    let f = facts(Scheme::Mbr, T * B, vec![part(1 << 20, T * B - (1 << 20), Some(0x0c), true)]);
    assert_eq!(classify(&f).layout, Layout::MisplacedFat);
    // the owner's 12-02 head: FAT32 at window block 1
    let f = facts(Scheme::Mbr, T * B, vec![part(B, (T - 1) * B, Some(0x0b), true)]);
    assert_eq!(classify(&f).layout, Layout::MisplacedFat);
    // our MBR, no file system on it: unfinished
    let mut f = window_fat(0x0b);
    f.parts[0].fs = false;
    f.parts[0].mount = None;
    let c = classify(&f);
    assert_eq!((c.view, c.layout), (View::Window, Layout::Unfinished));
    // the same with a file system: Apple's place (the converted iPod)
    assert_eq!(classify(&window_fat(0x0b)).layout, Layout::AppleFat);
    // at Apple's place but another shape, no file system seen: still Apple's
    // place, its volume not there
    let mut f = window_fat(0x0c);
    f.parts[0].fs = false;
    f.parts[0].mount = None;
    let c = classify(&f);
    assert_eq!(c.layout, Layout::AppleFat);
    assert_eq!(action(&c, Content::of(None)), Action::Refuse);
}

#[test]
fn anything_else_is_refused() {
    // a GPT's protective MBR
    let f = facts(Scheme::Mbr, T * B, vec![part(B, T * B - B, Some(0xee), false)]);
    assert_eq!(classify(&f).layout, Layout::Other);
    // two FAT32 partitions in the window
    let f = facts(Scheme::Mbr, T * B, vec![part(OFF63, 1 << 30, Some(0x0b), true), part(OFF63 + (1 << 30), 1 << 30, Some(0x0c), true)]);
    assert_eq!(classify(&f).layout, Layout::Other);
    // a FAT32 beside another partition
    let f = facts(Scheme::Mbr, T * B, vec![part(OFF63, 1 << 30, Some(0x0b), true), part(OFF63 + (1 << 30), 1 << 30, Some(0x07), true)]);
    assert_eq!(classify(&f).layout, Layout::Other);
    // the P view without its FAT32, or with the FAT first
    let mut f = physical();
    f.parts.pop();
    assert_eq!(classify(&f).layout, Layout::Other);
    let f = facts(Scheme::Mbr, (W + T) * B, vec![part(OFF63, (W - 63) * B, Some(0x0c), true), part((W + 63) * B, (T - 64) * B, Some(0x3f), false)]);
    assert_eq!(classify(&f).layout, Layout::Other);
    // a map at another block size, or with a second volume
    let mut f = window_mac();
    f.block = 512;
    assert_eq!(classify(&f).layout, Layout::Other);
    let mut f = window_mac();
    f.parts.push(apm(OFF63 + (1 << 30), 1 << 30, "Apple_HFS"));
    assert_eq!(classify(&f).layout, Layout::Other);
    let f = facts(Scheme::Other, T * B, vec![]);
    let c = classify(&f);
    assert_eq!((c.view, c.layout), (View::Unusual, Layout::Other));
    assert_eq!(action(&c, Content::NoVolume), Action::Refuse);
    // an empty MBR
    assert_eq!(classify(&facts(Scheme::Mbr, T * B, vec![])).layout, Layout::Other);
}

#[test]
fn candidates() {
    assert!(is_candidate(0x05ac, 0x1261, Some(("Apple", "iPod"))));
    assert!(is_candidate(0x05ac, 0x1261, None));
    assert!(is_candidate(0x0781, 0x5567, Some(("Rockbox ", "RockWheel Drive  "))));
    // SanDisk's IDs alone, Car's "USB Drive" product or another Rockbox drive
    assert!(!is_candidate(0x0781, 0x5567, None));
    assert!(!is_candidate(0x0781, 0x5567, Some(("Rockbox", "USB Drive"))));
    assert!(!is_candidate(0x0781, 0x5567, Some(("SanDisk", "Cruzer"))));
    // the ROM's DFU, Apple's recovery, a Video, a nano
    for pid in [0x1223, 0x1245, 0x1241, 0x1247, 0x1250, 0x1209, 0x1262] {
        assert!(!is_candidate(0x05ac, pid, Some(("Apple", "iPod"))), "{pid:#x}");
    }
    // the plain drive only with a volume whose firmware is the classic's
    let dir = std::env::temp_dir().join(format!("rw-says-classic-{}", std::process::id()));
    let info = |text: &[u8]| {
        let _ = std::fs::remove_dir_all(&dir);
        std::fs::create_dir_all(dir.join(".rockbox")).unwrap();
        std::fs::write(dir.join(crate::state::ROCKBOX_INFO), text).unwrap();
        says_classic(&dir)
    };
    assert_eq!(info(b"Target: ipod6g\nVersion: 3.0.0\n"), Some(true));
    assert_eq!(info(b"Version: 3.0.0\r\nTarget: ipod6g\r\n"), Some(true));
    assert_eq!(info(b"Target: ipod6g"), Some(true));
    assert_eq!(info(b"Target: ipodvideo\n"), Some(false));
    assert_eq!(info(b"Target: ipod6g \n"), Some(false));
    assert_eq!(info(b"target: ipod6g\n"), Some(false));
    let mut late = vec![b'#'; 65536];
    late.extend_from_slice(b"\nTarget: ipod6g\n");
    assert_eq!(info(&late), Some(false));
    let mut plain = physical();
    (plain.vid, plain.pid) = (PLAIN_VID, PLAIN_PID);
    for p in &mut plain.parts {
        p.mount = p.mount.as_ref().map(|_| dir.clone());
    }
    info(b"Target: ipod6g\n");
    assert!(accept(plain.clone()).is_some());
    info(b"Target: ipodvideo\n");
    assert!(accept(plain.clone()).is_none());
    // a volume this user can't read (root's 0700 mount, macOS's privacy
    // settings) may be the classic's: it stays, to be told unreadable
    #[cfg(unix)]
    if unsafe { libc::geteuid() } != 0 {
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(&dir, std::fs::Permissions::from_mode(0o000)).unwrap();
        assert_eq!(says_classic(&dir), None);
        assert!(accept(plain.clone()).is_some());
        std::fs::set_permissions(&dir, std::fs::Permissions::from_mode(0o755)).unwrap();
        // the file there, and this user can't open it
        let file = dir.join(crate::state::ROCKBOX_INFO);
        std::fs::set_permissions(&file, std::fs::Permissions::from_mode(0o000)).unwrap();
        assert_eq!(says_classic(&dir), None);
        assert!(accept(plain.clone()).is_some());
        std::fs::set_permissions(&file, std::fs::Permissions::from_mode(0o644)).unwrap();
        // a link to the classic's file isn't one
        let real = dir.join("info");
        std::fs::rename(&file, &real).unwrap();
        std::os::unix::fs::symlink(&real, &file).unwrap();
        assert_eq!(says_classic(&dir), Some(false));
        std::fs::remove_file(&file).unwrap();
    }
    // a folder in its place isn't it either
    let _ = std::fs::remove_file(dir.join(crate::state::ROCKBOX_INFO));
    std::fs::create_dir_all(dir.join(crate::state::ROCKBOX_INFO)).unwrap();
    assert_eq!(says_classic(&dir), Some(false));
    std::fs::remove_dir_all(&dir).unwrap();
    assert_eq!(says_classic(&dir), Some(false));
    assert!(accept(plain.clone()).is_none());
    plain.parts.iter_mut().for_each(|p| p.mount = None);
    assert!(accept(plain).is_none());
    // Apple's IDs need no volume
    assert!(accept(window_mac()).is_some());
    assert!(is_guid("000A27001A2B3C4D"));
    assert!(!is_guid("000A27001A2B3C4"));
    assert!(!is_guid("000A27001A2B3C4G"));
    assert_eq!(one(vec![1]), Ok(1));
    assert_eq!(one::<u8>(vec![]), Err(0));
    assert_eq!(one(vec![1, 2]), Err(2));
}

fn rockwheel() -> Installed {
    Installed::RockWheel { version: Some(VersionKind::classify("3.0")), by: crate::state::Sign::Info }
}

fn known(role: KnownRole) -> Boot {
    Boot::Known { name: "x".into(), role }
}

#[test]
fn actions_and_the_dfu() {
    let w = classify(&window_fat(0x0c));
    let p = classify(&physical());
    let m = classify(&window_mac());
    let rb = Installed::Rockbox { version: None };
    let other = Installed::OtherModel { target: "ipodvideo".into() };
    let none = Content::of(Some(&Installed::StockOnly));
    assert_eq!(action(&m, Content::NoVolume), Action::ConvertAndInstall);
    assert_eq!(action(&w, none), Action::FirstInstall);
    assert_eq!(action(&w, Content::of(Some(&rockwheel()))), Action::Update);
    assert_eq!(action(&w, Content::of(Some(&rb))), Action::OverRockbox);
    assert_eq!(action(&p, Content::of(Some(&rb))), Action::OverRockbox);
    assert_eq!(action(&p, Content::of(Some(&other))), Action::OtherModel);
    assert_eq!(action(&p, Content::NoVolume), Action::NeedsDiskMode);
    assert_eq!(action(&p, none), Action::FirstInstall);
    let mut cut = window_fat(0x0b);
    cut.parts[0].fs = false;
    assert_eq!(action(&classify(&cut), Content::NoVolume), Action::Reformat);

    let rw = Content::Rockwheel;
    let req = Some(DfuNeed::Required);
    let off = Some(DfuNeed::Offered);
    let not_ours = [Boot::None, Boot::Unknown, Boot::Unread, known(KnownRole::Replaced)];
    // rockwheel: files only, offered in both views where C4 doesn't name
    // ours (C7 amendments 5, 11)
    for v in [&w, &p] {
        for b in [known(KnownRole::Writes), known(KnownRole::Kept)] {
            assert_eq!(dfu_need(v, rw, &b, false), None, "{:?} {b:?}", v.view);
        }
        for b in &not_ours {
            assert_eq!(dfu_need(v, rw, b, false), off, "{:?} {b:?}", v.view);
        }
    }
    // none, and another player's folder (amendment 10): a first install,
    // required in W, and in P unless C4 names ours
    for c in [none, Content::OtherModel] {
        for b in &not_ours {
            assert_eq!(dfu_need(&w, c, b, false), req, "{c:?} {b:?}");
            assert_eq!(dfu_need(&p, c, b, false), req, "{c:?} {b:?}");
        }
        assert_eq!(dfu_need(&p, c, &known(KnownRole::Writes), false), None, "{c:?}");
        assert_eq!(dfu_need(&p, c, &known(KnownRole::Kept), false), None, "{c:?}");
    }
    assert_eq!(dfu_need(&w, none, &known(KnownRole::Writes), false), req);
    assert_eq!(dfu_need(&w, Content::OtherModel, &known(KnownRole::Kept), false), None);
    // rockbox: W offers the replace, P requires it
    for b in not_ours.iter().chain(&[known(KnownRole::Writes)]) {
        assert_eq!(dfu_need(&w, Content::Rockbox, b, false), off, "{b:?}");
        assert_eq!(dfu_need(&p, Content::Rockbox, b, false), req, "{b:?}");
    }
    // the conversion's first install
    assert_eq!(dfu_need(&m, Content::NoVolume, &Boot::Unread, false), req);
    assert_eq!(dfu_need(&classify(&cut), Content::NoVolume, &Boot::Unread, false), req);
    // an unfinished install of ours resumes at DFU until the report names ours
    assert_eq!(dfu_need(&w, rw, &Boot::None, true), req);
    assert_eq!(dfu_need(&w, rw, &known(KnownRole::Writes), true), None);
    assert_eq!(dfu_need(&p, rw, &Boot::Unknown, true), req);
    // nothing for what isn't installed on
    assert_eq!(dfu_need(&p, Content::NoVolume, &Boot::None, false), None);
    // a volume this user can't read isn't a missing one, in either view
    let unread = Content::of(Some(&Installed::Unreadable { error: "EACCES".into() }));
    assert_eq!(unread, Content::Unreadable);
    assert_eq!((action(&w, unread), action(&p, unread)), (Action::Unreadable, Action::Unreadable));
    assert_eq!(dfu_need(&w, unread, &Boot::Unread, false), None);
    assert_eq!(Content::of(None), Content::NoVolume);
    assert_eq!(action(&w, Content::NoVolume), Action::Refuse);
    assert_eq!(action(&m, unread), Action::ConvertAndInstall);
}

#[test]
fn codes() {
    assert_eq!(known(KnownRole::Writes).code(), "known:x");
    assert_eq!(Boot::Unknown.code(), "unknown");
    assert_eq!(Boot::None.code(), "none");
    assert_eq!(Boot::Unread.code(), "unread");
    assert_eq!(Layout::AppleFat.name(), "apple_fat");
    assert_eq!(Layout::Physical.view().name(), "physical");
    assert_eq!(Content::OtherModel.name(), "other_model");
    // C7's find keeps its words
    assert_eq!(Content::Unreadable.name(), "no_volume");
    assert_eq!(serde_json::to_string(&Content::Unreadable).unwrap(), r#""unreadable""#);
    assert!(Layout::Unfinished.converts() && Layout::Mac.converts() && Layout::MisplacedFat.converts());
    assert!(!Layout::AppleFat.converts() && !Layout::Physical.converts() && !Layout::Other.converts());
}

/// C7 amendment 15: a mount this user can't write isn't used, whether its
/// folder or the way to it is closed
#[cfg(unix)]
#[test]
fn a_mount_is_used_only_where_this_user_writes() {
    use std::os::unix::fs::PermissionsExt;
    let root = crate::testvol::scratch("classic-mount-owner");
    let open = root.join("open");
    let closed = root.join("closed");
    let behind = root.join("root-only");
    let inside = behind.join("IPOD");
    for d in [&open, &closed, &inside] {
        std::fs::create_dir_all(d).unwrap();
    }
    let mode = |d: &Path, m: u32| std::fs::set_permissions(d, std::fs::Permissions::from_mode(m)).unwrap();
    mode(&closed, 0o555);
    mode(&behind, 0o000);
    // root writes anywhere: the check means nothing as root
    let root_user = unsafe { libc::geteuid() } == 0;
    assert!(user_can_write(&open));
    assert_eq!(user_can_write(&closed), root_user);
    assert_eq!(user_can_write(&inside), root_user);
    assert!(!user_can_write(&root.join("gone")));
    // a mount behind root's folder, or root's own: mounted again; one this
    // user writes: kept
    assert_eq!(remount_helps(&inside), !root_user);
    assert_eq!(remount_helps(&closed), !root_user);
    assert!(!remount_helps(&open));
    mode(&behind, 0o755);
    assert!(user_can_write(&inside));
    assert!(!remount_helps(&inside));
    mode(&closed, 0o755);
    let _ = std::fs::remove_dir_all(&root);
}

/// C7 amendment 16: a DFU that puts RockWheel's bootloader in from the W
/// view (or an unusual one) passes G5 first, Required or offered alike
#[test]
fn the_gate_before_a_dfu() {
    use describe::{gate, Gate, Verdict};
    use dfu::Kind;
    let g = |ok, version: Option<&str>, latest: Option<&'static str>| Gate { family: Some(33), version: version.map(String::from), latest, ok };
    let yes = g(Verdict::Yes, Some("2.0.1"), Some("2.0.1"));
    let old = g(Verdict::Old, Some("2.0"), Some("2.0.1"));
    let unknown = gate(None);
    for view in [View::Window, View::Unusual] {
        assert_eq!(dfu_gate(Kind::Install, view, &yes, None), Ok(()));
        assert_eq!(dfu_gate(Kind::Install, view, &old, None), Err(Gated::OldFirmware { has: "2.0".into(), needs: "2.0.1".into() }));
        // a person's word never passes an old version
        assert!(dfu_gate(Kind::Install, view, &old, Some("2.0.1")).is_err());
        let needs = unknown.needs().to_string();
        assert_eq!(dfu_gate(Kind::Install, view, &unknown, None), Err(Gated::VersionUnknown { needs: needs.clone() }));
        assert_eq!(dfu_gate(Kind::Install, view, &unknown, Some(&needs)), Ok(()));
        assert!(dfu_gate(Kind::Install, view, &unknown, Some("2.0.1")).is_err());
        // Remove's uninstaller isn't gated
        assert_eq!(dfu_gate(Kind::Uninstall, view, &old, None), Ok(()));
    }
    // the P view shows RockWheel's own description: no gate
    assert_eq!(dfu_gate(Kind::Install, View::Physical, &old, None), Ok(()));
    assert_eq!(dfu_gate(Kind::Install, View::Physical, &unknown, None), Ok(()));
    let json = serde_json::to_string(&Gated::VersionUnknown { needs: "2.0.1".into() }).unwrap();
    assert_eq!(json, r#"{"code":"version_unknown","needs":"2.0.1"}"#);
}
