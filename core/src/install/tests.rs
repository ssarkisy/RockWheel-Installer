//! The engine on a folder, on FAT32 image files, and through injected faults.
//! No real disk is touched: the folders are in the temporary directory and
//! the images are files read and written by the `fatfs` crate in-process.

use super::*;
use crate::archive::testzip;
use crate::state::{ROCKWHEEL_MARKER, ROCKWHEEL_STATE};
use crate::testvol::{scratch, snapshot, FatVolume, Faulty};
use crate::volume::DirVolume;
use std::collections::BTreeMap;
use std::path::{Path, PathBuf};

struct Kit {
    dir: PathBuf,
    fw: PathBuf,
    games: PathBuf,
}

fn kit(name: &str, version: &str, seed: u8) -> Kit {
    let dir = scratch(&format!("install-{name}"));
    let fw = dir.join("rockbox.zip");
    let games = dir.join("rockbox-games.zip");
    std::fs::write(&fw, testzip::firmware(version, seed)).unwrap();
    std::fs::write(&games, testzip::games(seed)).unwrap();
    Kit { dir, fw, games }
}

fn volume_dir(k: &Kit) -> PathBuf {
    let v = k.dir.join("IPOD");
    std::fs::create_dir_all(&v).unwrap();
    v
}

/// What the archives say every written file must hold
fn expected(fw: &Path, games: Option<&Path>) -> BTreeMap<String, Vec<u8>> {
    let mut out = BTreeMap::new();
    for p in std::iter::once(fw).chain(games) {
        let mut a = Archive::open(p).unwrap();
        for e in a.files().to_vec() {
            let mut v = Vec::new();
            a.extract(&e, &mut v, &mut |_| Ok(())).unwrap();
            out.insert(e.name.clone(), v);
        }
    }
    out
}

fn run(vol: &mut dyn Volume, fw: &Path, games: Option<&Path>, choice: GamesChoice, to: &str) -> Result<Outcome, EngineError> {
    let mut f = Archive::open_firmware(fw, crate::model::Model::Video).unwrap();
    let mut g = games.map(|p| Archive::open(p).unwrap());
    let plan = plan(&*vol, &f, g.as_ref(), &choice).unwrap();
    // the person agreed to a rename, as the window asks before a run that
    // renames another firmware's .rockbox (not_agreed_writes_nothing)
    let mut job = Job { firmware: &mut f, games: g.as_mut(), plan, to: to.into(), tag: Some(format!("v{to}")), aside_agreed: true };
    let stop = AtomicBool::new(false);
    install(vol, &mut job, &stop, &mut |_| {})
}

fn assert_has(vol: &dyn Volume, want: &BTreeMap<String, Vec<u8>>) {
    let got = snapshot(vol, ".rockbox");
    for (name, bytes) in want {
        assert_eq!(got.get(name), Some(bytes), "{name}");
    }
}

fn assert_clean(vol: &dyn Volume) {
    for name in snapshot(vol, ".rockbox").keys() {
        let leaf = name.rsplit('/').next().unwrap();
        assert!(!leaf.starts_with("._"), "{name}");
        assert!(!leaf.ends_with(TEMP_SUFFIX), "{name}");
        assert_ne!(name, MARK);
    }
}

#[test]
fn mark_round_trip() {
    let m = Mark { to: "1.4.1".into(), from: Some("1.4.0".into()), tag: Some("v1.4.1".into()), started: "2026-11-16 03:12:00".into() };
    assert_eq!(Mark::parse(&m.render()), Some(m.clone()));
    assert!(m.applies_to(None));
    assert!(m.applies_to(Some("1.4.0")));
    assert!(m.applies_to(Some("1.4.1")));
    assert!(!m.applies_to(Some("1.5")));
    assert_eq!(Mark::parse("# nothing\nFrom: 1.0\n"), None);
    let folder = Mark { to: "35cd89d4ffM-261110".into(), from: None, tag: None, started: "x".into() };
    assert_eq!(Mark::parse(&folder.render()), Some(folder));
}

#[test]
fn order_puts_info_then_firmware_last() {
    let k = kit("order", "1.4.1", 1);
    let a = Archive::open(&k.fw).unwrap();
    let names: Vec<String> = firmware_order(a.files()).into_iter().map(|e| e.name).collect();
    assert_eq!(names[names.len() - 2], INFO_FILE);
    assert_eq!(names[names.len() - 1], FIRMWARE_FILE);
    assert_eq!(names[0], ".rockbox/database.ignore");
}

#[test]
fn fresh_install_on_a_folder() {
    let k = kit("fresh", "1.4.1", 1);
    let (mut vol, f) = Faulty::new(DirVolume::new(volume_dir(&k)));
    // a .rockbox without RockWheel's marker goes aside
    std::fs::create_dir_all(volume_dir(&k).join(".rockbox")).unwrap();
    std::fs::write(volume_dir(&k).join(".rockbox/config.cfg"), b"x").unwrap();
    let out = run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Keep, "1.4.1").unwrap();
    assert!(out.moved_aside.is_some());
    assert_eq!(out.files_written, 7); // the games aren't added uninvited
    assert!(out.rewritten.is_empty());
    assert_has(&vol, &expected(&k.fw, None));
    assert_clean(&vol);
    assert_eq!(vol.stat(".rockbox/rocks/games/2048.rock").unwrap(), None);
    // the order of the renames: info, then firmware, last of the files
    let renames: Vec<String> = f.borrow().renames.iter().filter(|r| *r != MARK).cloned().collect();
    let n = renames.len();
    assert_eq!(&renames[n - 2..], &[INFO_FILE.to_string(), FIRMWARE_FILE.to_string()]);
    assert_eq!(f.borrow().renames[0], out.moved_aside.clone().unwrap());
    assert_eq!(f.borrow().reloads, 1);
    std::fs::remove_dir_all(&k.dir).unwrap();
}

/// A `.rockbox` with none of RockWheel's signs (plain Rockbox, or another
/// fork) is renamed only when the person agreed: without it the run writes
/// nothing at all, not even its mark
#[test]
fn not_agreed_writes_nothing() {
    let k = kit("not-agreed", "3.0.0", 20);
    let root = volume_dir(&k);
    std::fs::create_dir_all(root.join(".rockbox")).unwrap();
    std::fs::write(root.join(".rockbox/config.cfg"), b"theme: cabbiev2\n").unwrap();
    std::fs::write(root.join(INFO_FILE), b"Target: ipodvideo\nVersion: 4.0\n").unwrap();
    let mut vol = DirVolume::new(&root);
    assert!(goes_aside(&vol).unwrap());
    let before = snapshot(&vol, "");
    let mut a = Archive::open_firmware(&k.fw, crate::model::Model::Video).unwrap();
    let p = plan(&vol, &a, None, &GamesChoice::Keep).unwrap();
    assert!(p.moving_aside);
    assert_eq!(p.rockwheel, None);
    let mut job = Job { firmware: &mut a, games: None, plan: p, to: "3.0.0".into(), tag: None, aside_agreed: false };
    let stop = AtomicBool::new(false);
    let err = install(&mut vol, &mut job, &stop, &mut |_| {}).unwrap_err();
    assert!(matches!(err, EngineError::NotAgreed), "{err}");
    assert_eq!(err.code(), "not-agreed");
    assert_eq!(snapshot(&vol, ""), before, "nothing written");
    assert_eq!(vol.list_dir("").unwrap().len(), 1, "no .rockbox-old-<date>");
    // agreed: the folder goes aside whole, and RockWheel's comes in its place
    job.aside_agreed = true;
    let out = install(&mut vol, &mut job, &stop, &mut |_| {}).unwrap();
    let old = out.moved_aside.expect("moved aside");
    assert!(old.starts_with(".rockbox-old-"), "{old}");
    assert_eq!(std::fs::read(root.join(&old).join("config.cfg")).unwrap(), b"theme: cabbiev2\n");
    assert_eq!(vol.stat(".rockbox/config.cfg").unwrap(), None);
    assert_has(&vol, &expected(&k.fw, None));
    assert!(!goes_aside(&vol).unwrap(), "RockWheel's now");
    std::fs::remove_dir_all(&k.dir).unwrap();
}

/// RockWheel by any of its signs is updated in place, the settings kept,
/// with nobody asked: 3.0's line with the marker or without it, the marker
/// alone (before 3.0), and RockWheel's own state alone (its marker gone, or
/// a build that had neither). A build with neither that never started has
/// nothing to tell it by: the window asks.
#[test]
fn rockwheel_by_any_sign_is_updated_in_place() {
    let cases: [(&str, bool, bool, Option<&str>, Sign); 5] = [
        ("line-marker", true, true, None, Sign::Info),
        ("line", true, false, None, Sign::Info),
        ("marker", false, true, None, Sign::Marker),
        ("health", false, false, Some(ROCKWHEEL_STATE[0]), Sign::State),
        ("ids", false, false, Some(ROCKWHEEL_STATE[1]), Sign::State),
    ];
    for (name, line, marker, state, want) in cases {
        let dir = scratch(&format!("install-signs-{name}"));
        let fw = dir.join("rockbox.zip");
        std::fs::write(&fw, testzip::firmware_signed("3.0.0", 21, line, marker)).unwrap();
        let root = dir.join("IPOD");
        std::fs::create_dir_all(root.join("iPod_Control")).unwrap();
        let mut vol = DirVolume::new(&root);
        let stop = AtomicBool::new(false);
        // the fresh install: a stock iPod, nothing to agree to
        assert!(!goes_aside(&vol).unwrap(), "{name}");
        let mut a = Archive::open_firmware(&fw, crate::model::Model::Video).unwrap();
        let p = plan(&vol, &a, None, &GamesChoice::Keep).unwrap();
        assert!(!p.moving_aside, "{name}");
        let mut job = Job { firmware: &mut a, games: None, plan: p, to: "3.0.0".into(), tag: None, aside_agreed: false };
        assert_eq!(install(&mut vol, &mut job, &stop, &mut |_| {}).unwrap().moved_aside, None, "{name}");
        assert_eq!(vol.stat(ROCKWHEEL_MARKER).unwrap().is_some(), marker, "{name}");
        if state.is_some() {
            assert!(goes_aside(&vol).unwrap(), "{name}: never started, nothing tells it");
        }
        // what the first start leaves: settings, and RockWheel's own files
        std::fs::write(root.join(".rockbox/config.cfg"), b"theme: classic\n").unwrap();
        if let Some(f) = state {
            vol.create(f).unwrap().finish().unwrap();
        }
        // the update: in place, by that sign
        assert!(!goes_aside(&vol).unwrap(), "{name}");
        let mut a = Archive::open_firmware(&fw, crate::model::Model::Video).unwrap();
        let p = plan(&vol, &a, None, &GamesChoice::Keep).unwrap();
        assert!(!p.moving_aside, "{name}");
        assert_eq!(p.rockwheel, Some(want), "{name}");
        let mut job = Job { firmware: &mut a, games: None, plan: p, to: "3.0.0".into(), tag: None, aside_agreed: false };
        assert_eq!(install(&mut vol, &mut job, &stop, &mut |_| {}).unwrap().moved_aside, None, "{name}");
        assert_eq!(std::fs::read(root.join(".rockbox/config.cfg")).unwrap(), b"theme: classic\n", "{name}");
        assert_eq!(vol.list_dir("").unwrap().len(), 2, "{name}: iPod_Control and .rockbox only");
        std::fs::remove_dir_all(&dir).unwrap();
    }
}

#[test]
fn update_keeps_settings_and_updates_games_that_are_there() {
    let k = kit("update", "1.4.0", 1);
    let mut vol = DirVolume::new(volume_dir(&k));
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "1.4.0").unwrap();
    std::fs::write(vol.root().join(".rockbox/config.cfg"), b"volume: -20\n").unwrap();
    // the classic's bootloader report and the firmware's cache of it (C4)
    std::fs::write(vol.root().join(".rockbox/bootloader-info.txt"), b"Format: 1\n").unwrap();
    std::fs::write(vol.root().join(".rockbox/bootloader-info.dat"), b"RWB1").unwrap();

    let k2 = kit("update-new", "1.4.1", 9);
    let out = run(&mut vol, &k2.fw, Some(&k2.games), GamesChoice::Keep, "1.4.1").unwrap();
    assert_eq!(out.moved_aside, None);
    assert_eq!(out.files_written, 7 + 3);
    assert_has(&vol, &expected(&k2.fw, Some(&k2.games)));
    assert_eq!(std::fs::read(vol.root().join(".rockbox/config.cfg")).unwrap(), b"volume: -20\n");
    assert_eq!(std::fs::read(vol.root().join(".rockbox/bootloader-info.txt")).unwrap(), b"Format: 1\n");
    assert_eq!(std::fs::read(vol.root().join(".rockbox/bootloader-info.dat")).unwrap(), b"RWB1");
    assert_clean(&vol);
    std::fs::remove_dir_all(&k.dir).unwrap();
    std::fs::remove_dir_all(&k2.dir).unwrap();
}

#[test]
fn plain_rockbox_goes_aside_once() {
    let k = kit("aside", "1.4.1", 2);
    let root = volume_dir(&k);
    std::fs::create_dir_all(root.join(".rockbox/rocks")).unwrap();
    std::fs::write(root.join(".rockbox/rockbox-info.txt"), "Target: ipodvideo\nVersion: 4.0\n").unwrap();
    std::fs::write(root.join(".rockbox/config.cfg"), b"theme: old\n").unwrap();
    let (mut vol, f) = Faulty::new(DirVolume::new(&root));
    // the cable comes out half-way through
    f.borrow_mut().cut_after = Some(400_000);
    let err = run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.1").unwrap_err();
    assert!(matches!(err, EngineError::Write { .. }), "{err}");
    // reconnected
    f.borrow_mut().cut = false;
    f.borrow_mut().cut_after = None;
    let olds: Vec<_> = std::fs::read_dir(&root)
        .unwrap()
        .filter_map(|e| e.ok()?.file_name().into_string().ok())
        .filter(|n| n.starts_with(".rockbox-old-"))
        .collect();
    assert_eq!(olds.len(), 1);
    assert_eq!(std::fs::read(root.join(&olds[0]).join("config.cfg")).unwrap(), b"theme: old\n");
    // the new .rockbox has the mark, so it isn't taken for another Rockbox
    let a = Archive::open_firmware(&k.fw, crate::model::Model::Video).unwrap();
    let p = plan(&vol, &a, None, &GamesChoice::Keep).unwrap();
    assert!(!p.moving_aside);
    assert_eq!(p.unfinished.as_ref().map(|m| m.to.as_str()), Some("1.4.1"));
    assert_eq!(p.unfinished.as_ref().unwrap().from, None);
    // finishing doesn't move it aside again
    let out = run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.1").unwrap();
    assert_eq!(out.moved_aside, None);
    assert_has(&vol, &expected(&k.fw, None));
    assert_clean(&vol);
    let olds = std::fs::read_dir(&root).unwrap().filter(|e| {
        e.as_ref().unwrap().file_name().to_string_lossy().starts_with(".rockbox-old-")
    });
    assert_eq!(olds.count(), 1);
    std::fs::remove_dir_all(&k.dir).unwrap();
}

#[test]
fn a_cut_leaves_old_files_whole_and_finish_completes() {
    let old = kit("cut-old", "1.4.0", 3);
    let new = kit("cut-new", "1.4.1", 4);
    let root = volume_dir(&old);
    let mut plain = DirVolume::new(&root);
    run(&mut plain, &old.fw, None, GamesChoice::Keep, "1.4.0").unwrap();
    let before = snapshot(&plain, ".rockbox");

    let (mut vol, f) = Faulty::new(DirVolume::new(&root));
    // past the big font, into the codec or the info
    f.borrow_mut().cut_after = Some(760_000);
    let err = run(&mut vol, &new.fw, None, GamesChoice::Keep, "1.4.1").unwrap_err();
    assert!(matches!(err, EngineError::Write { .. }), "{err}");
    f.borrow_mut().cut = false;
    f.borrow_mut().cut_after = None;

    // every file is the old one or the new one, never part of one
    let now = snapshot(&vol, ".rockbox");
    let want = expected(&new.fw, None);
    for (name, bytes) in &now {
        if name == MARK || name.ends_with(TEMP_SUFFIX) {
            continue;
        }
        let ok = before.get(name) == Some(bytes) || want.get(name) == Some(bytes);
        assert!(ok, "{name} is neither the old nor the new file");
    }
    // the old firmware is still the one that starts
    assert_eq!(now.get(FIRMWARE_FILE), before.get(FIRMWARE_FILE));
    let mark = read_mark(&vol).unwrap().unwrap();
    assert_eq!((mark.to.as_str(), mark.from.as_deref()), ("1.4.1", Some("1.4.0")));
    assert!(mark.applies_to(Some("1.4.0")));

    // "Finish update" from the mark
    run(&mut vol, &new.fw, None, GamesChoice::Keep, "1.4.1").unwrap();
    assert_has(&vol, &want);
    assert_clean(&vol);
    std::fs::remove_dir_all(&old.dir).unwrap();
    std::fs::remove_dir_all(&new.dir).unwrap();
}

#[test]
fn short_writes_still_copy_everything() {
    let k = kit("short", "1.4.1", 5);
    let (mut vol, f) = Faulty::new(DirVolume::new(volume_dir(&k)));
    f.borrow_mut().short_writes = Some(4093);
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "1.4.1").unwrap();
    assert_has(&vol, &expected(&k.fw, Some(&k.games)));
    std::fs::remove_dir_all(&k.dir).unwrap();
}

#[test]
fn a_read_error_stops_and_continue_finishes() {
    let k = kit("readerr", "1.4.1", 6);
    let (mut vol, f) = Faulty::new(DirVolume::new(volume_dir(&k)));
    f.borrow_mut().read_error = Some((".rockbox/fonts/24-Inter-Bold.fnt".into(), 1));
    let mut a = Archive::open_firmware(&k.fw, crate::model::Model::Video).unwrap();
    let plan = plan(&vol, &a, None, &GamesChoice::Keep).unwrap();
    let mut job = Job { firmware: &mut a, games: None, plan, to: "1.4.1".into(), tag: None, aside_agreed: false };
    let stop = AtomicBool::new(false);
    let err = install(&mut vol, &mut job, &stop, &mut |_| {}).unwrap_err();
    assert!(matches!(&err, EngineError::Read { path, .. } if path.ends_with("24-Inter-Bold.fnt")), "{err}");
    assert_eq!(err.code(), "read");
    assert!(read_mark(&vol).unwrap().is_some(), "the mark stays until the check passes");
    // Continue: the check again, then finish
    assert!(check(&mut vol, &mut job, &stop, &mut |_| {}).unwrap().is_empty());
    finish(&vol).unwrap();
    assert!(read_mark(&vol).unwrap().is_none());
    assert_has(&vol, &expected(&k.fw, None));
    std::fs::remove_dir_all(&k.dir).unwrap();
}

#[test]
fn a_crc_mismatch_is_written_once_more() {
    let k = kit("crc", "1.4.1", 7);
    let (mut vol, f) = Faulty::new(DirVolume::new(volume_dir(&k)));
    f.borrow_mut().corrupt = Some((".rockbox/codecs/mpa.codec".into(), 1));
    let out = run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.1").unwrap();
    assert_eq!(out.rewritten, vec![".rockbox/codecs/mpa.codec".to_string()]);
    assert_eq!(f.borrow().reloads, 2);
    assert_has(&vol, &expected(&k.fw, None));
    assert_clean(&vol);

    // a file that is wrong every time: an error, and the mark stays
    let k2 = kit("crc2", "1.4.1", 8);
    let (mut vol, f) = Faulty::new(DirVolume::new(volume_dir(&k2)));
    f.borrow_mut().corrupt = Some((FIRMWARE_FILE.into(), 9));
    let err = run(&mut vol, &k2.fw, None, GamesChoice::Keep, "1.4.1").unwrap_err();
    assert!(matches!(&err, EngineError::Mismatch { path } if path == FIRMWARE_FILE), "{err}");
    assert!(read_mark(&vol).unwrap().is_some());
    std::fs::remove_dir_all(&k.dir).unwrap();
    std::fs::remove_dir_all(&k2.dir).unwrap();
}

#[test]
fn no_room_writes_nothing() {
    let k = kit("room", "1.4.1", 9);
    let (mut vol, f) = Faulty::new(DirVolume::new(volume_dir(&k)));
    let a = Archive::open_firmware(&k.fw, crate::model::Model::Video).unwrap();
    let p = plan(&vol, &a, None, &GamesChoice::Keep).unwrap();
    let s = space(&vol, &p, &a, None).unwrap();
    assert_eq!(s.need, a.total_bytes() + SPARE);
    f.borrow_mut().free = Some(s.need - 1);
    let err = run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.1").unwrap_err();
    match err {
        EngineError::NoRoom(s) => assert_eq!((s.short_by(), s.short_mb()), (1, 1)),
        e => panic!("{e}"),
    }
    assert!(snapshot(&vol, "").is_empty(), "nothing written");
    f.borrow_mut().free = Some(s.need);
    run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.1").unwrap();
    std::fs::remove_dir_all(&k.dir).unwrap();
}

#[test]
fn space_formula_counts_replaced_files() {
    let k = kit("formula", "1.4.1", 10);
    let mut vol = DirVolume::new(volume_dir(&k));
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "1.4.1").unwrap();
    let a = Archive::open_firmware(&k.fw, crate::model::Model::Video).unwrap();
    let g = Archive::open(&k.games).unwrap();
    let p = plan(&vol, &a, Some(&g), &GamesChoice::Keep).unwrap();
    assert_eq!(p.games.copy, ["2048", "sokoban"]);
    let s = space(&vol, &p, &a, Some(&g)).unwrap();
    // everything is replaced by the same sizes: 40 MB plus the largest file,
    // which sits beside its new copy until the rename
    let largest = a.files().iter().chain(g.files()).map(|e| e.size).max().unwrap();
    assert_eq!(s.need, SPARE + largest);
    // another Rockbox goes aside: nothing is subtracted
    std::fs::remove_file(vol.root().join(ROCKWHEEL_MARKER)).unwrap();
    let p = plan(&vol, &a, Some(&g), &GamesChoice::Keep).unwrap();
    assert!(p.moving_aside);
    assert_eq!(p.games, GamesPlan::default());
    assert_eq!(space(&vol, &p, &a, Some(&g)).unwrap().need, a.total_bytes() + SPARE);
    std::fs::remove_dir_all(&k.dir).unwrap();
}

#[test]
fn games_choices() {
    let k = kit("games", "1.4.1", 11);
    let mut vol = DirVolume::new(volume_dir(&k));
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "1.4.1").unwrap();
    assert!(vol.stat(".rockbox/rocks/games/2048.rock").unwrap().is_some());
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Remove, "1.4.1").unwrap();
    assert!(vol.stat(".rockbox/rocks/games/2048.rock").unwrap().is_none());
    assert!(vol.stat(GAMES_DECLINED).unwrap().is_some());
    // kept off on the next update
    let out = run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Keep, "1.4.1").unwrap();
    assert_eq!(out.files_written, 7);
    assert!(vol.stat(".rockbox/rocks/games/2048.rock").unwrap().is_none());
    // added again, and the no is forgotten
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "1.4.1").unwrap();
    assert!(vol.stat(GAMES_DECLINED).unwrap().is_none());
    assert_has(&vol, &expected(&k.fw, Some(&k.games)));
    std::fs::remove_dir_all(&k.dir).unwrap();
}

/// The Options sheet's games choice, kept by an update: what the iPod has
/// decides when the person doesn't choose again (`GamesFound::choice`)
#[test]
fn an_update_keeps_the_games_choice_found_on_the_ipod() {
    use crate::games::{found, GamesFound};
    // added with 1.4.0: 1.4.1 brings its own games
    let k = kit("games-kept", "1.4.0", 31);
    let mut vol = DirVolume::new(volume_dir(&k));
    assert_eq!(found(&vol, &[], &[]).unwrap(), GamesFound::NotChosen);
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "1.4.0").unwrap();
    assert_eq!(found(&vol, &[], &[]).unwrap(), GamesFound::Added);
    let new = kit("games-kept-new", "1.4.1", 32);
    let choice = found(&vol, &[], &[]).unwrap().choice(None);
    assert_eq!(choice, GamesChoice::Add);
    let out = run(&mut vol, &new.fw, Some(&new.games), choice, "1.4.1").unwrap();
    assert_eq!(out.files_written, 7 + 3);
    assert_has(&vol, &expected(&new.fw, Some(&new.games)));
    assert_eq!(found(&vol, &[], &[]).unwrap(), GamesFound::Added);

    // turned off on the sheet: taken off, and the note written
    let choice = found(&vol, &[], &[]).unwrap().choice(Some(GamesChoice::Remove));
    run(&mut vol, &new.fw, Some(&new.games), choice, "1.4.1").unwrap();
    assert_eq!(vol.stat(".rockbox/rocks/games/2048.rock").unwrap(), None);
    assert_eq!(vol.stat(GAMES_DECLINED).unwrap().map(|m| m.len), Some(0), "the scripts' empty file");
    assert_eq!(found(&vol, &[], &[]).unwrap(), GamesFound::Declined);

    // the next update keeps them off and keeps the note
    let newer = kit("games-kept-newer", "1.4.2", 33);
    let choice = found(&vol, &[], &[]).unwrap().choice(None);
    assert_eq!(choice, GamesChoice::Remove);
    let out = run(&mut vol, &newer.fw, Some(&newer.games), choice, "1.4.2").unwrap();
    assert_eq!(out.files_written, 7);
    assert_eq!(vol.stat(".rockbox/rocks/games/2048.rock").unwrap(), None);
    assert_eq!(found(&vol, &[], &[]).unwrap(), GamesFound::Declined);
    assert_has(&vol, &expected(&newer.fw, None));

    // turned on again: added, and the note goes
    let choice = found(&vol, &[], &[]).unwrap().choice(Some(GamesChoice::Add));
    run(&mut vol, &newer.fw, Some(&newer.games), choice, "1.4.2").unwrap();
    assert_has(&vol, &expected(&newer.fw, Some(&newer.games)));
    assert_eq!(vol.stat(GAMES_DECLINED).unwrap(), None);
    assert_eq!(found(&vol, &[], &[]).unwrap(), GamesFound::Added);
    assert_clean(&vol);
    for d in [&k.dir, &new.dir, &newer.dir] {
        std::fs::remove_dir_all(d).unwrap();
    }
}

/// The same on a FAT32 image, read after a fresh mount each time
#[test]
fn fat32_image_games_choice_across_updates() {
    use crate::games::{found, GamesFound};
    let k = kit("games-fat", "1.4.0", 41);
    let img = k.dir.join("ipod.img");
    let mut vol = FatVolume::format(&img, 48 << 20);
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Remove, "1.4.0").unwrap();
    vol.close();
    let mut vol = FatVolume::open(&img);
    assert_eq!(found(&vol, &[], &[]).unwrap(), GamesFound::Declined);
    let new = kit("games-fat-new", "1.4.1", 42);
    let choice = found(&vol, &[], &[]).unwrap().choice(None);
    run(&mut vol, &new.fw, Some(&new.games), choice, "1.4.1").unwrap();
    vol.close();
    let vol = FatVolume::open(&img);
    assert_eq!(found(&vol, &[], &[]).unwrap(), GamesFound::Declined);
    assert_eq!(vol.stat(".rockbox/rocks/games/sokoban.rock").unwrap(), None);
    assert_has(&vol, &expected(&new.fw, None));
    vol.close();
    std::fs::remove_dir_all(&k.dir).unwrap();
    std::fs::remove_dir_all(&new.dir).unwrap();
}

#[test]
fn stop_after_the_current_file() {
    let k = kit("stop", "1.4.0", 12);
    let new = kit("stop-new", "1.4.1", 13);
    let mut vol = DirVolume::new(volume_dir(&k));
    run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.0").unwrap();
    let before = snapshot(&vol, ".rockbox");
    let mut a = Archive::open_firmware(&new.fw, crate::model::Model::Video).unwrap();
    let plan = plan(&vol, &a, None, &GamesChoice::Keep).unwrap();
    let mut job = Job { firmware: &mut a, games: None, plan, to: "1.4.1".into(), tag: None, aside_agreed: false };
    let stop = AtomicBool::new(false);
    let err = install(&mut vol, &mut job, &stop, &mut |p| {
        if p.files_done == 2 {
            stop.store(true, Ordering::SeqCst);
        }
    })
    .unwrap_err();
    assert!(matches!(err, EngineError::Stopped));
    assert!(read_mark(&vol).unwrap().is_some());
    assert_eq!(snapshot(&vol, ".rockbox").get(FIRMWARE_FILE), before.get(FIRMWARE_FILE));
    std::fs::remove_dir_all(&k.dir).unwrap();
    std::fs::remove_dir_all(&new.dir).unwrap();
}

#[test]
fn a_damaged_archive_is_not_a_write_error() {
    let k = kit("damaged", "1.4.1", 14);
    let mut bytes = std::fs::read(&k.fw).unwrap();
    let pos = bytes.windows(21).position(|w| w == FIRMWARE_FILE.as_bytes()).unwrap();
    bytes[pos + 21 + 50] ^= 1;
    std::fs::write(&k.fw, bytes).unwrap();
    let mut vol = DirVolume::new(volume_dir(&k));
    let err = run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.1").unwrap_err();
    assert!(matches!(&err, EngineError::Archive { path, .. } if path == FIRMWARE_FILE), "{err}");
    // the old file wasn't replaced by a broken one, and the temporary is gone
    assert!(vol.stat(FIRMWARE_FILE).unwrap().is_none());
    assert!(vol.stat(&format!("{FIRMWARE_FILE}{TEMP_SUFFIX}")).unwrap().is_none());
    std::fs::remove_dir_all(&k.dir).unwrap();
}

#[test]
fn fat32_image_install_update_and_remount() {
    let k = kit("fat", "1.4.0", 15);
    let img = k.dir.join("ipod.img");
    let mut vol = FatVolume::format(&img, 48 << 20);
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "1.4.0").unwrap();
    assert_eq!(vol.reloads, 1);
    let new = kit("fat-new", "1.4.1", 16);
    run(&mut vol, &new.fw, Some(&new.games), GamesChoice::Keep, "1.4.1").unwrap();
    vol.close();
    // mounted afresh: everything is on the image
    let vol = FatVolume::open(&img);
    assert_has(&vol, &expected(&new.fw, Some(&new.games)));
    assert_clean(&vol);
    assert_eq!(read_mark(&vol).unwrap(), None);
    assert!(vol.stat(ROCKWHEEL_MARKER).unwrap().is_some());
    vol.close();
    std::fs::remove_dir_all(&k.dir).unwrap();
    std::fs::remove_dir_all(&new.dir).unwrap();
}

#[test]
fn fat32_image_full_then_room_made_and_finished() {
    let k = kit("fatfull", "1.4.1", 17);
    let img = k.dir.join("ipod.img");
    let mut vol = FatVolume::format(&img, 48 << 20);
    // music fills it but for 256 KB, less than the firmware's 830 KB
    let free = vol.free_bytes().unwrap();
    {
        let mut w = vol.create("music.bin").unwrap();
        let block = vec![7u8; 1 << 20];
        let mut left = free - (256 << 10);
        while left > 0 {
            let n = left.min(block.len() as u64) as usize;
            w.write_all(&block[..n]).unwrap();
            left -= n as u64;
        }
        w.finish().unwrap();
    }
    // the check refuses before writing
    let err = run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.1").unwrap_err();
    assert!(matches!(err, EngineError::NoRoom(_)), "{err}");
    assert_eq!(vol.stat(".rockbox").unwrap(), None);

    // past the check (it was wrong, or the disk filled meanwhile): a real
    // "no space" from the file system
    let mut a = Archive::open_firmware(&k.fw, crate::model::Model::Video).unwrap();
    let plan = plan(&vol, &a, None, &GamesChoice::Keep).unwrap();
    let mut job = Job { firmware: &mut a, games: None, plan, to: "1.4.1".into(), tag: None, aside_agreed: false };
    let stop = AtomicBool::new(false);
    let err = copy(&vol, &mut job, &stop, &mut |_| {}).unwrap_err();
    assert!(matches!(err, EngineError::Full { .. }), "{err}");
    assert!(read_mark(&vol).unwrap().is_some());

    // room made in Finder, then Finish
    vol.remove_file("music.bin").unwrap();
    run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.1").unwrap();
    assert_has(&vol, &expected(&k.fw, None));
    assert_clean(&vol);
    vol.close();
    std::fs::remove_dir_all(&k.dir).unwrap();
}

#[test]
fn fat32_image_cut_and_resume() {
    let old = kit("fatcut-old", "1.4.0", 18);
    let new = kit("fatcut-new", "1.4.1", 19);
    let img = old.dir.join("ipod.img");
    let mut fat = FatVolume::format(&img, 48 << 20);
    run(&mut fat, &old.fw, None, GamesChoice::Keep, "1.4.0").unwrap();
    let before = snapshot(&fat, ".rockbox");
    let (mut vol, f) = Faulty::new(fat);
    f.borrow_mut().cut_after = Some(150_000);
    assert!(run(&mut vol, &new.fw, None, GamesChoice::Keep, "1.4.1").is_err());
    f.borrow_mut().cut = false;
    f.borrow_mut().cut_after = None;
    assert_eq!(snapshot(&vol, ".rockbox").get(FIRMWARE_FILE), before.get(FIRMWARE_FILE));
    run(&mut vol, &new.fw, None, GamesChoice::Keep, "1.4.1").unwrap();
    let Faulty { inner, .. } = vol;
    inner.close();
    let vol = FatVolume::open(&img);
    assert_has(&vol, &expected(&new.fw, None));
    assert_clean(&vol);
    vol.close();
    std::fs::remove_dir_all(&old.dir).unwrap();
    std::fs::remove_dir_all(&new.dir).unwrap();
}

/// L5: a cut inside the rename over rockbox.ipod on FAT32: the old file is
/// gone, the whole new one is under its temporary name; Finish completes
#[test]
fn fat32_image_cut_inside_a_rename() {
    let old = kit("fatren-old", "1.4.0", 22);
    let new = kit("fatren-new", "1.4.1", 23);
    let img = old.dir.join("ipod.img");
    let mut vol = FatVolume::format(&img, 48 << 20);
    run(&mut vol, &old.fw, None, GamesChoice::Keep, "1.4.0").unwrap();
    vol.cut_inside_rename_of.replace(Some(FIRMWARE_FILE.to_string()));
    let err = run(&mut vol, &new.fw, None, GamesChoice::Keep, "1.4.1").unwrap_err();
    assert!(matches!(err, EngineError::Write { .. }), "{err}");
    // reconnected
    vol.gone.set(false);
    assert_eq!(vol.stat(FIRMWARE_FILE).unwrap(), None);
    let want = expected(&new.fw, None);
    let tmp = format!("{FIRMWARE_FILE}{TEMP_SUFFIX}");
    assert_eq!(snapshot(&vol, ".rockbox").get(&tmp), want.get(FIRMWARE_FILE));
    assert!(read_mark(&vol).unwrap().is_some());
    // Finish
    run(&mut vol, &new.fw, None, GamesChoice::Keep, "1.4.1").unwrap();
    assert_has(&vol, &want);
    assert_clean(&vol);
    vol.close();
    std::fs::remove_dir_all(&old.dir).unwrap();
    std::fs::remove_dir_all(&new.dir).unwrap();
}

#[test]
fn sweep_takes_only_dot_underscore_and_temporaries() {
    let k = kit("sweep", "1.4.1", 20);
    let root = volume_dir(&k);
    std::fs::create_dir_all(root.join(".rockbox/a/b")).unwrap();
    for n in [".rockbox/._x", ".rockbox/a/b/._y", ".rockbox/a/z.rw-new", ".rockbox/keep", ".rockbox/a/_keep", ".rockbox/a/b/x._"] {
        std::fs::write(root.join(n), b"1").unwrap();
    }
    std::fs::write(root.join("._root"), b"1").unwrap();
    let vol = DirVolume::new(&root);
    sweep(&vol, ".rockbox").unwrap();
    let left: Vec<String> = snapshot(&vol, ".rockbox").into_keys().collect();
    assert_eq!(left, vec![".rockbox/a/_keep", ".rockbox/a/b/x._", ".rockbox/keep"]);
    assert!(root.join("._root").exists(), "only .rockbox is swept, as the scripts do");
    std::fs::remove_dir_all(&k.dir).unwrap();
}

/// The `._` files a Mac leaves at the root for `.rockbox` and the folder
/// moved aside go once the run has ended; the root's others stay
#[test]
fn the_folders_own_dot_underscore_files_go_at_the_end() {
    let k = kit("root-dot", "1.4.1", 21);
    let root = volume_dir(&k);
    std::fs::create_dir_all(root.join(".rockbox")).unwrap();
    std::fs::write(root.join(".rockbox/config.cfg"), b"theme: old\n").unwrap();
    std::fs::create_dir_all(root.join("._.rockbox-old-dir")).unwrap();
    let gone = ["._.rockbox", "._.rockbox-old-20261215-100405", "._.rockbox-old-20261215-100405-2"];
    let kept = ["._root", "._Music", "._.rockboxen", "._.rockbox-older", "x._.rockbox"];
    for n in gone.iter().chain(&kept) {
        std::fs::write(root.join(n), [0u8; 4096]).unwrap();
    }
    let (mut vol, f) = Faulty::new(DirVolume::new(&root));
    // a cut: nothing is taken from the root before the end
    f.borrow_mut().cut_after = Some(400_000);
    run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.1").unwrap_err();
    for n in gone.iter().chain(&kept) {
        assert!(root.join(n).exists(), "{n}");
    }
    f.borrow_mut().cut = false;
    f.borrow_mut().cut_after = None;
    run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.1").unwrap();
    for n in gone {
        assert!(!root.join(n).exists(), "{n}");
    }
    for n in kept {
        assert!(root.join(n).exists(), "{n}");
    }
    assert!(root.join("._.rockbox-old-dir").is_dir(), "a folder isn't a `._` file");
    assert_clean(&vol);
    std::fs::remove_dir_all(&k.dir).unwrap();

    // on a FAT32 image, as a Mac writes them there
    let k = kit("root-dot-fat", "1.4.1", 22);
    let img = k.dir.join("ipod.img");
    let mut vol = FatVolume::format(&img, 48 << 20);
    for n in ["._.rockbox", "._root"] {
        let mut w = vol.create(n).unwrap();
        w.write_all(&[0u8; 4096]).unwrap();
        w.finish().unwrap();
    }
    run(&mut vol, &k.fw, None, GamesChoice::Keep, "1.4.1").unwrap();
    assert_eq!(vol.stat("._.rockbox").unwrap(), None);
    assert!(vol.stat("._root").unwrap().is_some());
    vol.close();
    std::fs::remove_dir_all(&k.dir).unwrap();
}

// ---- the extra games one by one (games-choice)

use crate::games::{self, GamesFound, Note};
use std::collections::BTreeSet;

const EIGHT: [&str; 8] = ["rockblox", "2048", "sudoku", "sokoban", "reversi", "spacerocks", "bubbles", "clix"];

fn names(v: &[&str]) -> Vec<String> {
    v.iter().map(|s| s.to_string()).collect()
}

fn only(v: &[&str]) -> GamesChoice {
    GamesChoice::Only(v.iter().map(|s| s.to_string()).collect::<BTreeSet<_>>())
}

/// A release with these extra games
fn kit_of(name: &str, version: &str, seed: u8, games_in_it: &[&str]) -> Kit {
    let k = kit(name, version, seed);
    std::fs::write(&k.games, testzip::games_of(seed, games_in_it, &[])).unwrap();
    k
}

fn game(g: &str) -> String {
    format!("{}/{g}.rock", games::DIR)
}

fn has(vol: &dyn Volume, path: &str) -> bool {
    matches!(vol.stat(path).unwrap(), Some(m) if !m.is_dir)
}

/// Which of these games' plugins are on the volume
fn on_ipod(vol: &dyn Volume, among: &[&str]) -> Vec<String> {
    among.iter().filter(|g| has(vol, &game(g))).map(|g| g.to_string()).collect()
}

fn plan_for(vol: &dyn Volume, k: &Kit, choice: &GamesChoice) -> (Plan, Space) {
    let f = Archive::open_firmware(&k.fw, crate::model::Model::Video).unwrap();
    let g = Archive::open(&k.games).unwrap();
    let p = plan(vol, &f, Some(&g), choice).unwrap();
    let s = space(vol, &p, &f, Some(&g)).unwrap();
    (p, s)
}

/// What a selection's run writes and checks: the firmware and these games'
/// files (Sokoban's levels with it), nothing of the others
fn expected_for(k: &Kit, chosen: &[&str]) -> BTreeMap<String, Vec<u8>> {
    let mut want = expected(&k.fw, Some(&k.games));
    want.retain(|name, _| match name.strip_prefix(&format!("{}/", games::DIR)) {
        Some(leaf) => chosen.iter().any(|g| games::owner(leaf, [*g]).is_some()),
        None => true,
    });
    want
}

/// All of them, some, none: what is written, taken off and noted, and the
/// high scores and saves beside them kept throughout
#[test]
fn all_some_and_none_of_the_games() {
    let k = kit_of("g-some", "2.2.1", 51, &EIGHT);
    let mut vol = DirVolume::new(volume_dir(&k));

    // all of them, on a fresh RockWheel
    let (p, s) = plan_for(&vol, &k, &GamesChoice::Add);
    assert_eq!(p.games.copy, names(&EIGHT));
    assert_eq!((p.games.note.clone(), p.games.remove_files.len()), (Some(Note::All), 0));
    assert_eq!(p.files, 7 + 9, "eight plugins and Sokoban's levels");
    let all_bytes: u64 = expected(&k.fw, Some(&k.games)).values().map(|v| v.len() as u64).sum();
    assert_eq!((p.bytes, s.need), (all_bytes, all_bytes + SPARE));
    let out = run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "2.2.1").unwrap();
    assert_eq!(out.files_written, 16);
    assert_has(&vol, &expected(&k.fw, Some(&k.games)));
    assert!(!has(&vol, GAMES_CHOSEN) && !has(&vol, GAMES_DECLINED));
    assert_eq!(games::found(&vol, &[], &[]).unwrap(), GamesFound::Added);

    // what the games wrote themselves, and what isn't the installer's
    let root = vol.root().to_path_buf();
    let keep = [
        ".rockbox/rocks/games/2048.score",
        ".rockbox/rocks/games/2048.save",
        ".rockbox/rocks/games/bubbles.score",
        ".rockbox/rocks/games/bubbles.data",
        ".rockbox/rocks/games/sokoban.save",
        ".rockbox/rocks/games/rockblox.resume",
        ".rockbox/rocks/games/mygame.rock",
        ".rockbox/rocks/games/sokoban.levels.mine",
        ".rockbox/rocks/apps/bubbles.rock",
        ".rockbox/bubbles.rock",
    ];
    for f in keep {
        std::fs::create_dir_all(root.join(f).parent().unwrap()).unwrap();
        std::fs::write(root.join(f), format!("{f} of mine")).unwrap();
    }

    // some: Sudoku and 2048, in the archive's order whatever the choice's
    let (p, s) = plan_for(&vol, &k, &only(&["sudoku", "2048"]));
    assert_eq!(p.games.copy, names(&["2048", "sudoku"]));
    assert_eq!(p.games.note, Some(Note::Only(names(&["2048", "sudoku"]))));
    assert_eq!(p.games.remove, names(&["rockblox", "sokoban", "reversi", "spacerocks", "bubbles", "clix"]));
    let mut gone: Vec<String> = p.games.remove_files.clone();
    gone.sort();
    let mut want_gone: Vec<String> =
        ["rockblox", "sokoban", "reversi", "spacerocks", "bubbles", "clix"].iter().map(|g| game(g)).collect();
    want_gone.push(".rockbox/rocks/games/sokoban.levels".into());
    want_gone.sort();
    assert_eq!(gone, want_gone, "only the plugins and the levels, by their names");
    assert_eq!(p.files, 7 + 2);
    // the room: the firmware's and the two games' files replace themselves
    let largest = expected_for(&k, &["2048", "sudoku"]).values().map(|v| v.len() as u64).max().unwrap();
    assert_eq!(s.need, SPARE + largest);
    let out = run(&mut vol, &k.fw, Some(&k.games), only(&["sudoku", "2048"]), "2.2.1").unwrap();
    assert_eq!(out.files_written, 9);
    assert_eq!(on_ipod(&vol, &EIGHT), names(&["2048", "sudoku"]));
    assert!(!has(&vol, ".rockbox/rocks/games/sokoban.levels"));
    assert_eq!(games::read_chosen(&vol).unwrap(), Some(names(&["2048", "sudoku"])));
    assert!(!has(&vol, GAMES_DECLINED));
    assert_eq!(games::found(&vol, &[], &[]).unwrap(), GamesFound::Selected { games: names(&["2048", "sudoku"]) });
    for f in keep {
        assert_eq!(std::fs::read_to_string(root.join(f)).unwrap(), format!("{f} of mine"), "{f}");
    }

    // the next update keeps the choice: only those two, written anew
    let k2 = kit_of("g-some-2", "2.2.2", 52, &EIGHT);
    let choice = games::found(&vol, &[], &[]).unwrap().choice(None);
    assert_eq!(choice, only(&["2048", "sudoku"]));
    let out = run(&mut vol, &k2.fw, Some(&k2.games), choice, "2.2.2").unwrap();
    assert_eq!(out.files_written, 9);
    assert_has(&vol, &expected_for(&k2, &["2048", "sudoku"]));
    assert_eq!(on_ipod(&vol, &EIGHT), names(&["2048", "sudoku"]));
    // Keep, as the CLI's default, reads the same choice
    let (p, _) = plan_for(&vol, &k2, &GamesChoice::Keep);
    assert_eq!((p.games.copy.clone(), p.games.remove_files.len()), (names(&["2048", "sudoku"]), 0));

    // none: everything of theirs off, the scripts' empty no written, the
    // choice of some gone
    let (p, _) = plan_for(&vol, &k2, &GamesChoice::Remove);
    assert_eq!((p.games.copy.len(), p.games.note.clone()), (0, Some(Note::Declined)));
    assert_eq!(p.games.remove, names(&["2048", "sudoku"]));
    let out = run(&mut vol, &k2.fw, Some(&k2.games), GamesChoice::Remove, "2.2.2").unwrap();
    assert_eq!(out.files_written, 7);
    assert!(on_ipod(&vol, &EIGHT).is_empty());
    assert_eq!(vol.stat(GAMES_DECLINED).unwrap().map(|m| m.len), Some(0));
    assert!(!has(&vol, GAMES_CHOSEN));
    assert_eq!(games::found(&vol, &[], &[]).unwrap(), GamesFound::Declined);
    // a choice of none of the release's is none
    let (p, _) = plan_for(&vol, &k2, &only(&["gone"]));
    assert_eq!((p.games.copy.len(), p.games.note), (0, Some(Note::Declined)));

    // all again: the choice files go, everything is back
    let out = run(&mut vol, &k2.fw, Some(&k2.games), GamesChoice::Add, "2.2.2").unwrap();
    assert_eq!(out.files_written, 16);
    assert_has(&vol, &expected(&k2.fw, Some(&k2.games)));
    assert!(!has(&vol, GAMES_CHOSEN) && !has(&vol, GAMES_DECLINED));
    // a choice that names all of the release's games is all of them: no file
    run(&mut vol, &k2.fw, Some(&k2.games), only(&EIGHT), "2.2.2").unwrap();
    assert!(!has(&vol, GAMES_CHOSEN) && !has(&vol, GAMES_DECLINED));
    assert_eq!(games::found(&vol, &[], &[]).unwrap(), GamesFound::Added);
    for f in keep {
        assert_eq!(std::fs::read_to_string(root.join(f)).unwrap(), format!("{f} of mine"), "{f}");
    }
    assert_clean(&vol);
    for d in [&k.dir, &k2.dir] {
        std::fs::remove_dir_all(d).unwrap();
    }
}

/// An iPod an earlier installer set up: games there and no choice file is
/// all of them, and `no-extra-games` none, with nothing new needed
#[test]
fn keep_reads_an_earlier_installers_ipod() {
    let k = kit_of("g-keep", "2.2.1", 53, &EIGHT);
    let mut vol = DirVolume::new(volume_dir(&k));
    run(&mut vol, &k.fw, None, GamesChoice::Keep, "2.2.1").unwrap();
    let root = vol.root().to_path_buf();
    // what 2.2.1's installers leave: the archive unzipped, no file of the choice
    std::fs::create_dir_all(root.join(games::DIR)).unwrap();
    for g in EIGHT {
        std::fs::write(root.join(game(g)), b"old").unwrap();
    }
    let (p, _) = plan_for(&vol, &k, &GamesChoice::Keep);
    assert_eq!((p.games.copy.clone(), p.games.note.clone()), (names(&EIGHT), Some(Note::All)));
    assert!(p.games.remove_files.is_empty());
    let out = run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Keep, "2.2.1").unwrap();
    assert_eq!(out.files_written, 16);
    assert_has(&vol, &expected(&k.fw, Some(&k.games)));
    assert!(!has(&vol, GAMES_CHOSEN));

    // ...and one where they were declined: kept off, the no kept
    for g in EIGHT {
        std::fs::remove_file(root.join(game(g))).unwrap();
    }
    std::fs::remove_file(root.join(".rockbox/rocks/games/sokoban.levels")).unwrap();
    std::fs::write(root.join(GAMES_DECLINED), b"").unwrap();
    assert_eq!(games::found(&vol, &[], &[]).unwrap(), GamesFound::Declined);
    let (p, _) = plan_for(&vol, &k, &GamesChoice::Keep);
    assert_eq!((p.games.copy.len(), p.games.remove_files.len(), p.games.note.clone()), (0, 0, Some(Note::Declined)));
    assert_eq!(p.files, 7);
    let out = run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Keep, "2.2.1").unwrap();
    assert_eq!(out.files_written, 7);
    assert!(on_ipod(&vol, &EIGHT).is_empty());
    assert_eq!(vol.stat(GAMES_DECLINED).unwrap().map(|m| m.len), Some(0));
    assert!(!has(&vol, GAMES_CHOSEN));

    // nobody chose (all of them deleted by hand, no note): nothing is added
    std::fs::remove_file(root.join(GAMES_DECLINED)).unwrap();
    let (p, _) = plan_for(&vol, &k, &GamesChoice::Keep);
    assert_eq!(p.games, GamesPlan::default());
    std::fs::remove_dir_all(&k.dir).unwrap();
}

/// A `.rockbox/extra-games` made by hand, as advanced.md tells: names in
/// capitals and a byte order mark still choose, and the run writes them
/// back as the app does; a file that names no game known is no choice
#[test]
fn a_hand_made_choice_file() {
    let k = kit_of("g-hand", "2.2.1", 64, &EIGHT);
    let mut vol = DirVolume::new(volume_dir(&k));
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "2.2.1").unwrap();
    let chosen = vol.root().join(GAMES_CHOSEN);
    std::fs::write(&chosen, "\u{feff}Sudoku\r\nClix\r\n").unwrap();
    let choice = games::found(&vol, &[], &[]).unwrap().choice(None);
    assert_eq!(choice, only(&["sudoku", "clix"]));
    run(&mut vol, &k.fw, Some(&k.games), choice, "2.2.1").unwrap();
    assert_eq!(on_ipod(&vol, &EIGHT), names(&["sudoku", "clix"]));
    assert_eq!(std::fs::read_to_string(&chosen).unwrap(), games::render_chosen(&names(&["sudoku", "clix"])));

    // a typo alone: no choice, and with games there that is all of them
    std::fs::write(&chosen, "sudok\n").unwrap();
    let (p, _) = plan_for(&vol, &k, &GamesChoice::Keep);
    assert_eq!((p.games.copy.clone(), p.games.note.clone()), (names(&EIGHT), Some(Note::All)));
    // ...and with none there, nothing: neither added nor taken off
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Remove, "2.2.1").unwrap();
    std::fs::remove_file(vol.root().join(GAMES_DECLINED)).unwrap();
    std::fs::write(&chosen, "sudok\n").unwrap();
    assert_eq!(games::found(&vol, &[], &[]).unwrap(), GamesFound::NotChosen);
    let (p, _) = plan_for(&vol, &k, &GamesChoice::Keep);
    assert_eq!(p.games, GamesPlan::default());
    std::fs::remove_dir_all(&k.dir).unwrap();
}

/// A game new in a release, by iTunes' rule: on with all of them, off with
/// a choice of some; and a choice of all of a release's takes the next
/// one's new game
#[test]
fn a_game_new_in_a_release() {
    let old = kit_of("g-new-old", "2.2.1", 54, &EIGHT);
    let mut nine = EIGHT.to_vec();
    nine.push("newgame");
    let new = kit_of("g-new", "2.3.0", 55, &nine);

    // all of them: the new one comes on
    let mut vol = DirVolume::new(volume_dir(&old));
    run(&mut vol, &old.fw, Some(&old.games), GamesChoice::Add, "2.2.1").unwrap();
    let choice = games::found(&vol, &[], &[]).unwrap().choice(None);
    let (p, _) = plan_for(&vol, &new, &choice);
    assert_eq!(p.games.copy, names(&nine));
    run(&mut vol, &new.fw, Some(&new.games), choice, "2.3.0").unwrap();
    assert!(has(&vol, &game("newgame")));
    assert_has(&vol, &expected(&new.fw, Some(&new.games)));
    // the app doesn't know it, the release does: still all of them
    assert_eq!(games::found(&vol, &names(&nine), &[]).unwrap(), GamesFound::Added);
    std::fs::remove_dir_all(vol.root()).unwrap();

    // some: it comes off, and stays out of the choice
    let mut vol = DirVolume::new(volume_dir(&old));
    run(&mut vol, &old.fw, Some(&old.games), only(&["sudoku", "clix"]), "2.2.1").unwrap();
    let choice = games::found(&vol, &[], &[]).unwrap().choice(None);
    let (p, _) = plan_for(&vol, &new, &choice);
    assert_eq!(p.games.copy, names(&["sudoku", "clix"]));
    assert_eq!(p.games.note, Some(Note::Only(names(&["sudoku", "clix"]))));
    let out = run(&mut vol, &new.fw, Some(&new.games), choice, "2.3.0").unwrap();
    assert_eq!(out.files_written, 7 + 2);
    assert_eq!(on_ipod(&vol, &nine), names(&["sudoku", "clix"]));
    assert_eq!(games::read_chosen(&vol).unwrap(), Some(names(&["sudoku", "clix"])));

    // a game new in a release that was there before (from an app that had
    // it) and isn't chosen is taken off like any other of the release's
    std::fs::write(vol.root().join(game("newgame")), b"x").unwrap();
    let (p, _) = plan_for(&vol, &new, &games::found(&vol, &[], &[]).unwrap().choice(None));
    assert_eq!(p.games.remove, names(&["newgame"]));
    std::fs::remove_dir_all(vol.root()).unwrap();

    // every game of the old release chosen one by one is all of them: the
    // new one comes on
    let mut vol = DirVolume::new(volume_dir(&old));
    run(&mut vol, &old.fw, Some(&old.games), only(&EIGHT), "2.2.1").unwrap();
    assert!(!has(&vol, GAMES_CHOSEN));
    let choice = games::found(&vol, &[], &[]).unwrap().choice(None);
    run(&mut vol, &new.fw, Some(&new.games), choice, "2.3.0").unwrap();
    assert_eq!(on_ipod(&vol, &nine), names(&nine));
    for d in [&old.dir, &new.dir] {
        std::fs::remove_dir_all(d).unwrap();
    }
}

/// A game dropped from a release: its files are taken off (the app's
/// tables know them) and its name leaves the choice; one that went over to
/// rockbox.zip is the firmware's and stays
#[test]
fn a_game_dropped_from_a_release() {
    let old = kit_of("g-drop-old", "2.2.1", 56, &EIGHT);
    let seven: Vec<&str> = EIGHT.iter().copied().filter(|g| *g != "sokoban").collect();
    let new = kit_of("g-drop", "2.3.0", 57, &seven);

    // chosen: it goes, files and name
    let mut vol = DirVolume::new(volume_dir(&old));
    run(&mut vol, &old.fw, Some(&old.games), only(&["sokoban", "sudoku"]), "2.2.1").unwrap();
    assert!(has(&vol, ".rockbox/rocks/games/sokoban.levels"));
    std::fs::write(vol.root().join(".rockbox/rocks/games/sokoban.save"), b"level 12").unwrap();
    let choice = games::found(&vol, &[], &[]).unwrap().choice(None);
    let (p, _) = plan_for(&vol, &new, &choice);
    assert_eq!(p.games.copy, names(&["sudoku"]));
    assert_eq!(p.games.remove, names(&["sokoban"]));
    assert_eq!(p.games.note, Some(Note::Only(names(&["sudoku"]))));
    run(&mut vol, &new.fw, Some(&new.games), choice, "2.3.0").unwrap();
    assert!(!has(&vol, &game("sokoban")) && !has(&vol, ".rockbox/rocks/games/sokoban.levels"));
    assert!(has(&vol, ".rockbox/rocks/games/sokoban.save"), "its save stays");
    assert_eq!(games::read_chosen(&vol).unwrap(), Some(names(&["sudoku"])));
    // the only one chosen dropped: none of them
    let none_left = kit_of("g-drop-2", "2.3.1", 58, &["2048", "clix"]);
    let choice = games::found(&vol, &[], &[]).unwrap().choice(None);
    let (p, _) = plan_for(&vol, &none_left, &choice);
    assert_eq!((p.games.copy.len(), p.games.note.clone()), (0, Some(Note::Declined)));
    assert_eq!(p.games.remove, names(&["sudoku"]));
    std::fs::remove_dir_all(vol.root()).unwrap();

    // all of them: it goes too
    let mut vol = DirVolume::new(volume_dir(&old));
    run(&mut vol, &old.fw, Some(&old.games), GamesChoice::Add, "2.2.1").unwrap();
    let choice = games::found(&vol, &[], &[]).unwrap().choice(None);
    let (p, _) = plan_for(&vol, &new, &choice);
    assert_eq!((p.games.copy.clone(), p.games.remove.clone()), (names(&seven), names(&["sokoban"])));
    run(&mut vol, &new.fw, Some(&new.games), choice, "2.3.0").unwrap();
    assert_eq!(on_ipod(&vol, &EIGHT), names(&seven));
    assert!(!has(&vol, GAMES_CHOSEN));
    std::fs::remove_dir_all(vol.root()).unwrap();

    // moved over to the firmware: its plugin and levels are rockbox.zip's
    let (moved, rock) = sokoban_moved("g-moved", "2.3.0", 59);
    let mut vol = DirVolume::new(volume_dir(&old));
    run(&mut vol, &old.fw, Some(&old.games), only(&["sokoban", "sudoku"]), "2.2.1").unwrap();
    let choice = games::found(&vol, &[], &[]).unwrap().choice(None);
    let (p, _) = plan_for(&vol, &moved, &choice);
    assert!(p.games.remove.is_empty(), "{:?}", p.games);
    assert_eq!(p.games.note, Some(Note::Only(names(&["sudoku"]))));
    run(&mut vol, &moved.fw, Some(&moved.games), choice, "2.3.0").unwrap();
    assert_eq!(std::fs::read(vol.root().join(game("sokoban"))).unwrap(), rock);
    assert_eq!(std::fs::read(vol.root().join(".rockbox/rocks/games/sokoban.levels")).unwrap(), b"levels 2\n");
    assert_eq!(games::read_chosen(&vol).unwrap(), Some(names(&["sudoku"])));
    for d in [&old.dir, &new.dir, &none_left.dir, &moved.dir] {
        std::fs::remove_dir_all(d).unwrap();
    }
}

/// A release where Sokoban went over to rockbox.zip, its plugin and levels
/// the firmware's, and the seven others in the games' archive; and the
/// firmware's sokoban.rock
fn sokoban_moved(name: &str, version: &str, seed: u8) -> (Kit, Vec<u8>) {
    let k = kit(name, version, seed);
    let rock = vec![seed; 4321];
    std::fs::write(
        &k.fw,
        testzip::firmware_with(
            version,
            seed,
            &[
                testzip::Item { name: ".rockbox/rocks/", data: b"" },
                testzip::Item { name: ".rockbox/rocks/games/", data: b"" },
                testzip::Item { name: ".rockbox/rocks/games/sokoban.rock", data: &rock },
                testzip::Item { name: ".rockbox/rocks/games/sokoban.levels", data: b"levels 2\n" },
            ],
        ),
    )
    .unwrap();
    let seven: Vec<&str> = EIGHT.iter().copied().filter(|g| *g != "sokoban").collect();
    std::fs::write(&k.games, testzip::games_of(seed, &seven, &[])).unwrap();
    (k, rock)
}

/// The run's choice as the app's flow makes it when the person chose
/// nothing: what the iPod notes, read with the release's games and the
/// firmware's
fn flow_choice(vol: &dyn Volume, k: &Kit) -> (GamesFound, GamesChoice) {
    let f = Archive::open_firmware(&k.fw, crate::model::Model::Video).unwrap();
    let g = Archive::open(&k.games).unwrap();
    let found = games::found(vol, &games::rocks_in(&g), &games::rocks_in(&f)).unwrap();
    let choice = found.choice(None);
    (found, choice)
}

/// A game that went over to rockbox.zip while the app's EXTRA still lists
/// it: the firmware's sokoban.rock on an iPod where nobody chose, or where
/// the games were declined, says nothing about the extra games. Two updates
/// in a row add none of them, and the no stays.
#[test]
fn a_game_moved_into_the_firmware_adds_nothing() {
    let old = kit_of("g-into-old", "2.2.1", 61, &EIGHT);
    let (m1, rock) = sokoban_moved("g-into-1", "2.3.0", 62);
    let (m2, rock2) = sokoban_moved("g-into-2", "2.3.1", 63);
    let seven: Vec<&str> = EIGHT.iter().copied().filter(|g| *g != "sokoban").collect();
    assert!(games::EXTRA.iter().any(|k| k.name == "sokoban"), "the app still lists it");

    // nobody chose: nothing of the games' archive, before or after
    let mut vol = DirVolume::new(volume_dir(&old));
    run(&mut vol, &old.fw, Some(&old.games), GamesChoice::Keep, "2.2.1").unwrap();
    assert_eq!(flow_choice(&vol, &old), (GamesFound::NotChosen, GamesChoice::Keep));
    for (k, to, r) in [(&m1, "2.3.0", &rock), (&m2, "2.3.1", &rock2)] {
        let (found, choice) = flow_choice(&vol, k);
        assert_eq!((found, &choice), (GamesFound::NotChosen, &GamesChoice::Keep), "{to}");
        let (p, _) = plan_for(&vol, k, &choice);
        assert_eq!(p.games, GamesPlan::default(), "{to}");
        let out = run(&mut vol, &k.fw, Some(&k.games), choice, to).unwrap();
        assert_eq!(out.files_written, 7 + 2, "{to}: the firmware's own, sokoban's two among them");
        assert_eq!(std::fs::read(vol.root().join(game("sokoban"))).unwrap(), *r);
        assert!(on_ipod(&vol, &seven).is_empty(), "{to}");
        assert!(!has(&vol, GAMES_CHOSEN) && !has(&vol, GAMES_DECLINED), "{to}");
    }
    std::fs::remove_dir_all(vol.root()).unwrap();

    // declined: none of them, and the no stays
    let mut vol = DirVolume::new(volume_dir(&old));
    run(&mut vol, &old.fw, Some(&old.games), GamesChoice::Remove, "2.2.1").unwrap();
    assert_eq!(flow_choice(&vol, &old), (GamesFound::Declined, GamesChoice::Remove));
    for (k, to) in [(&m1, "2.3.0"), (&m2, "2.3.1")] {
        let (found, choice) = flow_choice(&vol, k);
        assert_eq!((found, &choice), (GamesFound::Declined, &GamesChoice::Remove), "{to}");
        let (p, _) = plan_for(&vol, k, &choice);
        assert_eq!((p.games.copy.len(), p.games.note.clone()), (0, Some(Note::Declined)), "{to}");
        assert!(p.games.remove_files.is_empty(), "{to}: the firmware's sokoban isn't taken off");
        // Keep, as the CLI's default, reads the same
        let (p, _) = plan_for(&vol, k, &GamesChoice::Keep);
        assert_eq!((p.games.copy.len(), p.games.note), (0, Some(Note::Declined)), "{to}");
        run(&mut vol, &k.fw, Some(&k.games), choice, to).unwrap();
        assert!(has(&vol, &game("sokoban")) && has(&vol, ".rockbox/rocks/games/sokoban.levels"), "{to}");
        assert!(on_ipod(&vol, &seven).is_empty(), "{to}");
        assert_eq!(vol.stat(GAMES_DECLINED).unwrap().map(|m| m.len), Some(0), "{to}");
        assert!(!has(&vol, GAMES_CHOSEN), "{to}");
    }
    for d in [&old.dir, &m1.dir, &m2.dir] {
        std::fs::remove_dir_all(d).unwrap();
    }
}

/// Only known names in `.rockbox/rocks/games` are ever taken off, whatever
/// else a games archive lists
#[test]
fn only_known_names_are_taken_off() {
    let k = kit("g-known", "2.2.1", 60);
    std::fs::write(
        &k.games,
        testzip::games_of(
            60,
            &["2048", "sudoku"],
            &[
                // no game's: written with any game, never taken off outside the folder
                testzip::Item { name: ".rockbox/themes/", data: b"" },
                testzip::Item { name: ".rockbox/themes/games.cfg", data: b"shared\n" },
                testzip::Item { name: ".rockbox/rocks/games/readme.txt", data: b"shared\n" },
            ],
        ),
    )
    .unwrap();
    let mut vol = DirVolume::new(volume_dir(&k));
    run(&mut vol, &k.fw, Some(&k.games), only(&["sudoku"]), "2.2.1").unwrap();
    assert!(has(&vol, ".rockbox/themes/games.cfg") && has(&vol, ".rockbox/rocks/games/readme.txt"));
    // the person's own, beside them
    let root = vol.root().to_path_buf();
    for f in [".rockbox/rocks/games/2048.score", ".rockbox/rocks/games/mine.rock", ".rockbox/rocks/games/sudoku.ss"] {
        std::fs::write(root.join(f), b"mine").unwrap();
    }
    let (p, _) = plan_for(&vol, &k, &GamesChoice::Remove);
    let mut gone = p.games.remove_files.clone();
    gone.sort();
    assert_eq!(gone, [".rockbox/rocks/games/readme.txt", ".rockbox/rocks/games/sudoku.rock"]);
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Remove, "2.2.1").unwrap();
    for f in [".rockbox/themes/games.cfg", ".rockbox/rocks/games/2048.score", ".rockbox/rocks/games/mine.rock", ".rockbox/rocks/games/sudoku.ss"] {
        assert!(has(&vol, f), "{f}");
    }
    assert!(!has(&vol, &game("sudoku")) && !has(&vol, ".rockbox/rocks/games/readme.txt"));
    // the firmware's own games are never the games archive's to take off
    let a = Archive::open_firmware(&k.fw, crate::model::Model::Video).unwrap();
    assert!(a.files().iter().all(|e| !p.games.remove_files.contains(&e.name)));
    std::fs::remove_dir_all(&k.dir).unwrap();
}

/// The check reads back the chosen games' files, and writes a bad one again
#[test]
fn the_check_covers_the_chosen_games() {
    let k = kit_of("g-check", "2.2.1", 61, &EIGHT);
    let (mut vol, f) = Faulty::new(DirVolume::new(volume_dir(&k)));
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "2.2.1").unwrap();
    f.borrow_mut().corrupt = Some((game("sudoku"), 1));
    let out = run(&mut vol, &k.fw, Some(&k.games), only(&["sudoku", "clix"]), "2.2.1").unwrap();
    assert_eq!(out.rewritten, vec![game("sudoku")]);
    assert_has(&vol, &expected_for(&k, &["sudoku", "clix"]));
    assert_eq!(on_ipod(&vol, &EIGHT), names(&["sudoku", "clix"]));
    std::fs::remove_dir_all(&k.dir).unwrap();
}

/// A cut while the games are written leaves the new choice noted: Finish,
/// with the iPod's own choice, completes it
#[test]
fn a_cut_in_the_games_keeps_the_new_choice() {
    let k = kit_of("g-cut", "2.2.1", 62, &EIGHT);
    let (mut vol, f) = Faulty::new(DirVolume::new(volume_dir(&k)));
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "2.2.1").unwrap();
    let fw_bytes: u64 = expected(&k.fw, None).values().map(|v| v.len() as u64).sum();
    let mark_bytes = 200;
    f.borrow_mut().written = 0;
    f.borrow_mut().cut_after = Some(fw_bytes + mark_bytes + 1000);
    let err = run(&mut vol, &k.fw, Some(&k.games), only(&["clix", "reversi"]), "2.2.1").unwrap_err();
    assert!(matches!(err, EngineError::Write { .. }), "{err}");
    f.borrow_mut().cut = false;
    f.borrow_mut().cut_after = None;
    assert!(read_mark(&vol).unwrap().is_some());
    let found = games::found(&vol, &[], &[]).unwrap();
    assert_eq!(found, GamesFound::Selected { games: names(&["reversi", "clix"]) });
    run(&mut vol, &k.fw, Some(&k.games), found.choice(None), "2.2.1").unwrap();
    assert_eq!(on_ipod(&vol, &EIGHT), names(&["reversi", "clix"]));
    assert_has(&vol, &expected_for(&k, &["reversi", "clix"]));
    assert_clean(&vol);
    std::fs::remove_dir_all(&k.dir).unwrap();
}

/// A choice of some on a FAT32 image, read after a fresh mount each time
#[test]
fn fat32_image_a_choice_of_some_across_updates() {
    let k = kit_of("g-fat", "2.2.1", 63, &EIGHT);
    let img = k.dir.join("ipod.img");
    let mut vol = FatVolume::format(&img, 48 << 20);
    run(&mut vol, &k.fw, Some(&k.games), GamesChoice::Add, "2.2.1").unwrap();
    {
        let mut w = vol.create(".rockbox/rocks/games/2048.score").unwrap();
        w.write_all(b"2048 points").unwrap();
        w.finish().unwrap();
    }
    run(&mut vol, &k.fw, Some(&k.games), only(&["sokoban", "spacerocks"]), "2.2.1").unwrap();
    vol.close();
    let mut vol = FatVolume::open(&img);
    assert_eq!(games::found(&vol, &[], &[]).unwrap(), GamesFound::Selected { games: names(&["sokoban", "spacerocks"]) });
    let new = kit_of("g-fat-new", "2.2.2", 64, &EIGHT);
    let choice = games::found(&vol, &[], &[]).unwrap().choice(None);
    run(&mut vol, &new.fw, Some(&new.games), choice, "2.2.2").unwrap();
    vol.close();
    let vol = FatVolume::open(&img);
    assert_eq!(on_ipod(&vol, &EIGHT), names(&["sokoban", "spacerocks"]));
    assert_has(&vol, &expected_for(&new, &["sokoban", "spacerocks"]));
    assert_eq!(snapshot(&vol, ".rockbox").get(".rockbox/rocks/games/2048.score").map(Vec::as_slice), Some(&b"2048 points"[..]));
    assert_clean(&vol);
    vol.close();
    for d in [&k.dir, &new.dir] {
        std::fs::remove_dir_all(d).unwrap();
    }
}

/// Stop pressed while the check's remount waits is the run's stop, not a
/// failed remount
#[test]
fn a_remount_ended_by_stop_is_a_stop() {
    use crate::volume::ReloadError;
    assert!(matches!(reload_failed(ReloadError::Stopped.into()), EngineError::Stopped));
    assert!(matches!(reload_failed(ReloadError::NotMounted("disk4s2 isn't there".into()).into()), EngineError::Reload(_)));
    assert!(matches!(reload_failed(io::Error::other("untyped")), EngineError::Reload(_)));
}
