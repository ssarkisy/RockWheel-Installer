//! The report from made-up logs, lists and libraries: the small case, the
//! hundreds case, and what is kept across connects.

use super::*;
use crate::covers::state::Picture;
use crate::logs::damaged::{Entry, List};
use std::sync::Arc;

fn log(text: &str) -> Log {
    let mut l = Log::default();
    l.read(text);
    l
}

fn song(path: &str, title: &str, artist: &str, album: &str, bytes: u64) -> Named {
    Named { path: path_hash(path), title: title.into(), artist: artist.into(), album: album.into(), bytes }
}

fn covers(songs: Vec<String>, cant_show: usize, unreadable: Vec<Picture>) -> CoversState {
    CoversState { status: None, sideloaded: songs.len(), cant_show, unreadable, songs: Arc::new(songs) }
}

/// A volume of these files and sizes
fn volume(files: &[(&str, u64)]) -> HashMap<String, Found> {
    files.iter().map(|(p, b)| (p.to_lowercase(), Found::File { bytes: *b, mtime: Some(1_700_000_000) })).collect()
}

fn stat_in(v: &HashMap<String, Found>) -> impl FnMut(&str) -> Found + '_ {
    |p: &str| v.get(&p.to_lowercase()).copied().unwrap_or(Found::Gone)
}

fn files(g: &Group) -> Vec<&Item> {
    g.rows
        .iter()
        .flat_map(|r| match r {
            Row::File { item } => std::slice::from_ref(item).iter().collect::<Vec<_>>(),
            Row::Folder { items, .. } | Row::Album { items, .. } => items.iter().collect(),
        })
        .collect()
}

const SMALL: &str = "--- 2026-11-24 10:00:00, 90 s after start, 2.3.0\n\
    40 scan: AAC file of 9800000 bytes left out until it changes: reading its tags crashed the database's thread\n\
    41 usb: the disk given back without an eject, after 120 writes by the computer; its marks: boot sector 0x00, FAT[1] in use\n\
    --- 2026-12-07 21:10:00, 5321 s after start, 2.3.0\n\
    1 library check: changed (songs outside Finder's folder), 812 files, 40 ms\n\
    2 library check: an unreadable song of 4194304 bytes, 1048576 read, remembered: /<HDD0>/Music/Example Artist/Demo Album/Track 07.mp3\n\
    3 library check: an unreadable song of 23383244 bytes, 1048576 read, remembered: /<HDD0>/Music/Another Artist/Live Tapes/Interlude.flac\n\
    4 library check: unreadable songs left out 2, remembered 2 with 27577548 bytes, not named 0, not parsed again 0\n\
    5 library check: fingerprint saved, 812 files\n\
    6 codec: AAC ended on an error before any sound, from its start or a seek: /<HDD0>/iPod_Control/Music/F07/CWZV.m4a\n\
    7 covers: 6 frames looked like noise, of 2 albums: Demo Album; Sample Sessions\n\
    8 usb: the disk given back without an eject, after 9 writes by the computer; its marks: boot sector 0x00, FAT[1] in use\n\
    9 usb: the disk given back without an eject, after 3 writes by the computer; its marks: boot sector 0x00, FAT[1] in use\n";

#[test]
fn the_small_case_from_health_log() {
    let l = log(SMALL);
    let named = [song("/iPod_Control/Music/F07/CWZV.m4a", "Morning Song", "Example Artist", "Mornings", 5_000_000)];
    let c = covers(vec!["/Music/Example Artist/Demo Album/Track 07.mp3".into()], 5, Vec::new());
    let v = volume(&[("/Music/Example Artist/Demo Album/Track 07.mp3", 4194304), ("/Music/Another Artist/Live Tapes/Interlude.flac", 23383244)]);
    let mut mem = Memory::default();
    let src = Sources { log: &l, list: Err(Fallback::Missing), version: Some("2.3.0"), named: Some(&named), covers: Some(&c) };
    let r = build(&src, &mut mem, &mut stat_in(&v));
    assert!(!r.listed && r.fallback.is_none());
    assert_eq!(r.since.as_deref(), Some("2026-11-24"));
    assert_eq!(r.unplugged, 3);
    let kinds: Vec<&str> = r.groups.iter().map(|g| g.kind).collect();
    assert_eq!(kinds, ["left_out", "not_played", "froze", "noise", "cant_show"]);
    let k1 = r.group("left_out").unwrap();
    assert_eq!((k1.total, k1.named, k1.clusters), (2, 2, 0));
    let a = files(k1)[0];
    assert_eq!(a.name, "Track 07.mp3");
    assert_eq!(a.parent, ["Music", "Example Artist", "Demo Album"]);
    assert_eq!(a.reveal.as_deref(), Some("/Music/Example Artist/Demo Album/Track 07.mp3"));
    assert_eq!((a.bytes, a.now), (Some(4194304), None));
    let k2 = r.group("not_played").unwrap();
    assert_eq!((k2.total, k2.named, k2.unnamed_plays), (1, 1, 0));
    let m = files(k2)[0];
    assert_eq!((m.name.as_str(), m.artist.as_deref(), m.synced, m.reveal.as_deref()), ("Morning Song", Some("Example Artist"), true, None));
    assert_eq!((m.how, m.date.as_deref()), (Some(How::Before), Some("2026-12-07")));
    let k5 = r.group("froze").unwrap();
    assert_eq!(files(k5)[0].format.as_deref(), Some("AAC"));
    assert_eq!(files(k5)[0].bytes, Some(9800000));
    let k3 = r.group("noise").unwrap();
    assert_eq!(files(k3).iter().map(|i| i.name.as_str()).collect::<Vec<_>>(), ["Demo Album", "Sample Sessions"]);
    assert_eq!(r.group("cant_show").unwrap().total, 5);
    // kept for the next connect
    assert_eq!(mem.left_out.len(), 2);
    assert_eq!(mem.not_played.len(), 1);
    assert_eq!(mem.since.as_deref(), Some("2026-11-24"));
    // the report as the window gets it
    let json = serde_json::to_value(&r).unwrap();
    assert_eq!(json["groups"][0]["rows"][0]["t"], "file");
    assert_eq!(json["groups"][1]["rows"][0]["item"]["how"], "before");
}

#[test]
fn hundreds_from_the_firmware_s_list() {
    let mut entries = Vec::new();
    let mut walk = Vec::new();
    let mut vol = Vec::new();
    let add = |path: String, bytes: u64, entries: &mut Vec<Entry>| {
        entries.push(Entry { kind: Kind::Unreadable, bytes, path: path.into_bytes() });
    };
    for i in 1..=18 {
        add(format!("/Music/Example Artist/Demo Album/{i:02} Song.mp3"), 4_000_000 + i, &mut entries);
    }
    for i in 1..=64 {
        add(format!("/Music/Another Artist/Live Tapes/{i:02} Live.mp3"), 5_000_000 + i, &mut entries);
    }
    for i in 1..=230 {
        add(format!("/Music/Singles {i:03}/Single.mp3"), 3_000_000 + i, &mut entries);
    }
    entries.push(Entry { kind: Kind::Froze, bytes: 9_800_000, path: b"/Music/Example Artist/Demo Album/Bonus Track.m4a".to_vec() });
    for e in &entries {
        let p = String::from_utf8(e.path.clone()).unwrap();
        vol.push((p.clone(), e.bytes));
        walk.push(p);
    }
    // the folder has 21 songs, 18 of them left out
    walk.push("/Music/Example Artist/Demo Album/19 Fine.mp3".into());
    walk.push("/Music/Example Artist/Demo Album/20 Fine.mp3".into());
    // one gone since, one another size
    vol.retain(|(p, _)| p != "/Music/Singles 001/Single.mp3");
    for (p, b) in vol.iter_mut() {
        if p == "/Music/Singles 002/Single.mp3" {
            *b += 1;
        }
    }
    let v: HashMap<String, Found> = vol.iter().map(|(p, b)| (p.to_lowercase(), Found::File { bytes: *b, mtime: None })).collect();
    let list = List { version: "2.3.0".into(), at: Some("2026-12-08 14:03:12".into()), entries, more: 0, unreadable: 312, froze: 1 };
    // songs that didn't play: synced ones of three albums, and 23 plays not named
    let mut text = String::from("--- 2026-12-05 09:00:00, 90 s after start, 2.3.0\n");
    let mut named = Vec::new();
    for (album, n) in [("Night Drive", 12), ("Sample Sessions", 9), ("Demo Album", 6), ("Singles", 1)] {
        for i in 0..n {
            let path = format!("/iPod_Control/Music/F{:02}/{}{i:02}.m4a", n, album[..2].to_uppercase());
            text += &format!("1 codec: AAC ended on an error before any sound, from its start or a seek: /<HDD0>{path}\n");
            named.push(song(&path, &format!("{album} {i}"), "Example Artist", album, 1000));
        }
    }
    text += "23 more failed plays of songs not named\n";
    text += "2 covers: the slides the check found made of noise were of 37 albums: the first 4: Demo Album; ?; Night Drive; Live at the Ha...\n";
    named.push(song("/iPod_Control/Music/F99/LIVE.m4a", "x", "Example Artist", "Live at the Hall", 1));
    let l = log(&text);
    let c = covers(walk, 212, vec![
        Picture { song: "/Music/Sample Band/Radio Sessions/01 A.mp3".into(), folder: true },
        Picture { song: "/Music/Another Artist/Live Tapes/02 Live.mp3".into(), folder: false },
    ]);
    let mut mem = Memory::default();
    let src = Sources { log: &l, list: Ok(&list), version: Some(&list.version), named: Some(&named), covers: Some(&c) };
    let r = build(&src, &mut mem, &mut stat_in(&v));
    assert!(r.listed);
    assert_eq!(r.since.as_deref(), Some("2026-12-05"));
    let kinds: Vec<&str> = r.groups.iter().map(|g| g.kind).collect();
    assert_eq!(kinds, ["left_out", "not_played", "froze", "noise", "cant_show", "pictures"]);
    let k1 = r.group("left_out").unwrap();
    assert_eq!((k1.total, k1.named, k1.clusters, k1.rows.len()), (312, 312, 2, 232));
    match &k1.rows[0] {
        Row::Folder { name, parent, items, of, reveal } => {
            assert_eq!((name.as_str(), items.len(), *of), ("Live Tapes", 64, Some(64)));
            assert_eq!(parent, &["Music", "Another Artist"]);
            assert_eq!(reveal, "/Music/Another Artist/Live Tapes");
        }
        r => panic!("{r:?}"),
    }
    match &k1.rows[1] {
        Row::Folder { name, items, of, .. } => {
            assert_eq!((name.as_str(), items.len(), *of), ("Demo Album", 18, Some(21)));
            assert_eq!(items[0].name, "01 Song.mp3");
        }
        r => panic!("{r:?}"),
    }
    let all = files(k1);
    let gone = all.iter().find(|i| i.parent.last().map(String::as_str) == Some("Singles 001")).unwrap();
    assert_eq!((gone.now, gone.reveal.as_deref()), (Some("gone"), None));
    let changed = all.iter().find(|i| i.parent.last().map(String::as_str) == Some("Singles 002")).unwrap();
    assert_eq!(changed.now, Some("changed"));
    assert!(changed.reveal.is_some());
    // the list is kept for a connect without one
    assert_eq!(mem.left_out.len(), 312);
    let k2 = r.group("not_played").unwrap();
    assert_eq!((k2.total, k2.named, k2.unnamed_plays, k2.clusters), (28 + 23, 28, 23, 3));
    match &k2.rows[0] {
        Row::Album { album, artist, items } => assert_eq!((album.as_str(), artist.as_str(), items.len()), ("Night Drive", "Example Artist", 12)),
        r => panic!("{r:?}"),
    }
    assert!(matches!(&k2.rows[3], Row::File { item } if item.name == "Singles 0" && item.synced));
    let k5 = r.group("froze").unwrap();
    assert_eq!((k5.total, files(k5)[0].name.as_str()), (1, "Bonus Track.m4a"));
    let k3 = r.group("noise").unwrap();
    // "the first 4", one of them "?": named 4, three rows
    assert_eq!((k3.total, k3.named, k3.rows.len()), (37, 4, 3));
    // a name cut short, made whole by the iTunesDB's album
    assert_eq!(files(k3)[2].name, "Live at the Hall");
    let pics = files(r.group("pictures").unwrap());
    assert_eq!((pics[0].name.as_str(), pics[0].picture, pics[0].reveal.as_deref()), ("Radio Sessions", Some("folder"), Some("/Music/Sample Band/Radio Sessions")));
    assert_eq!((pics[1].name.as_str(), pics[1].picture), ("02 Live.mp3", Some("own")));
}

#[test]
fn kept_across_connects_until_the_file_changes_or_goes() {
    let dir = std::env::temp_dir().join(format!("rw-report-memory-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&dir);
    let file = super::super::memory::path_for(&dir, "serial:TEST0001");
    let check = |named: &[(&str, u64)], count: u64| {
        let mut t = String::from("--- 2026-12-01 10:00:00, 90 s after start, 2.3.0\n1 library check: changed (songs outside Finder's folder), 9 files, 4 ms\n");
        for (p, b) in named {
            t += &format!("2 library check: an unreadable song of {b} bytes, 1024 read, remembered: {p}\n");
        }
        if count > 0 {
            t += &format!("3 library check: unreadable songs left out {count}, remembered 8 with 0 bytes, not named {}, not parsed again 0\n", count - named.len() as u64);
        }
        t + "4 library check: fingerprint not saved (unreadable songs)\n"
    };
    let synced = "/iPod_Control/Music/F01/ABCD.m4a";
    let named = [song(synced, "Night Song", "Example Artist", "Night Drive", 900)];
    let mut v = volume(&[("/Music/A/One.mp3", 100), ("/Music/B/Two.mp3", 200), ("/Music/C/Three.mp3", 300), ("/Music/D/Played.ogg", 50), ("/Music/Artist/Long Folder Name/Three Again.mp3", 7)]);
    let walk = covers(vec!["/Music/A/One.mp3".into(), "/Music/Artist/Long Folder Name/Three Again.mp3".into()], 0, Vec::new());
    let run = |text: &str, named: &[Named], v: &HashMap<String, Found>| {
        let mut mem = Memory::load(&file);
        let l = log(text);
        let src = Sources { log: &l, list: Err(Fallback::Missing), version: Some("2.3.0"), named: Some(named), covers: Some(&walk) };
        let r = build(&src, &mut mem, &mut stat_in(v));
        mem.save(&file).unwrap();
        r
    };
    let names = |g: Option<&Group>| -> Vec<String> {
        let mut n: Vec<String> = g.map(files).unwrap_or_default().iter().map(|i| i.name.clone()).collect();
        n.sort();
        n
    };

    // 1: two named of 9, a sideloaded song and a synced one that didn't play
    let mut t = check(&[("/<HDD0>/Music/A/One.mp3", 100), ("/<HDD0>/Music/B/Two.mp3", 200)], 9);
    t += "5 codec: a song not played, its tags not made out: /<HDD0>/Music/D/Played.ogg\n";
    t += &format!("6 codec: AAC ended on an error before any sound, from its start or a seek: /<HDD0>{synced}\n");
    let r = run(&t, &named, &v);
    assert_eq!(r.group("left_out").map(|g| (g.total, g.named)), Some((9, 2)));
    assert_eq!(names(r.group("not_played")), ["Night Song", "Played.ogg"]);

    // 2: the logs went round; the next check names another, and a cut path
    // the walk makes whole
    let t = check(&[("/<HDD0>/Music/C/Three.mp3", 300), (".../Long Folder Name/Three Again.mp3", 7)], 9);
    let r = run(&t, &named, &v);
    assert_eq!(names(r.group("left_out")), ["One.mp3", "Three Again.mp3", "Three.mp3", "Two.mp3"]);
    assert_eq!(r.group("left_out").unwrap().total, 9);
    assert_eq!(names(r.group("not_played")), ["Night Song", "Played.ogg"]);
    assert_eq!(r.since.as_deref(), Some("2026-12-01"));

    // 3: One deleted, Two replaced, Played.ogg changed, Night Song gone
    // from the library; a check with nothing named
    v.remove("/music/a/one.mp3");
    v.insert("/music/b/two.mp3".into(), Found::File { bytes: 201, mtime: Some(1_700_000_000) });
    v.insert("/music/d/played.ogg".into(), Found::File { bytes: 50, mtime: Some(1_800_000_000) });
    let r = run(&check(&[], 9), &[], &v);
    assert_eq!(names(r.group("left_out")), ["Three Again.mp3", "Three.mp3"]);
    assert_eq!(r.group("not_played"), None);

    // 4: a line still naming Two, now another size: shown as changed, not
    // kept
    let r = run(&check(&[("/<HDD0>/Music/B/Two.mp3", 200)], 9), &[], &v);
    let two = files(r.group("left_out").unwrap()).into_iter().find(|i| i.name == "Two.mp3").unwrap().clone();
    assert_eq!(two.now, Some("changed"));
    assert!(!Memory::load(&file).left_out.iter().any(|k| k.path.ends_with("Two.mp3")));

    // 5: a check that ended with none left out forgets them all
    let r = run(&check(&[], 0), &[], &v);
    assert_eq!(r.group("left_out"), None);
    assert!(Memory::load(&file).left_out.is_empty());
    let _ = std::fs::remove_dir_all(&dir);
}

#[test]
fn only_paths_that_are_files_are_looked_at() {
    let root = std::env::temp_dir().join(format!("rw-report-stat-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&root);
    std::fs::create_dir_all(root.join("Music/A")).unwrap();
    std::fs::write(root.join("Music/A/x.mp3"), b"12345").unwrap();
    assert!(matches!(stat_on(&root, "/Music/A/x.mp3"), Found::File { bytes: 5, .. }));
    assert!(matches!(stat_on(&root, "/music/a/X.MP3"), Found::File { .. } | Found::Gone));
    assert_eq!(stat_on(&root, "/Music/A/y.mp3"), Found::Gone);
    // a folder isn't the file
    assert_eq!(stat_on(&root, "/Music/A"), Found::Gone);
    for bad in ["Music/A/x.mp3", "/", "/Music/../A/x.mp3", "/Music/./A", "/Music//A", "/<HDD1>/Music/x.mp3", "/Music/A\\x", "/C:x", "/a\0b"] {
        assert_eq!(stat_on(&root, bad), Found::Unknown, "{bad}");
    }
    let _ = std::fs::remove_dir_all(&root);
}

/// Review of damaged-list, option A: a check whose fingerprint was in doubt
/// begins `library check: no fingerprint (` and writes no end line, so
/// health.log's last count is an older check's. With no damaged.txt from a
/// firmware that writes it, that last check found nothing to list; a failed
/// write since it began keeps health.log.
#[test]
fn no_list_from_a_firmware_that_writes_it_is_nothing_to_list() {
    const V: &str = "73831a8bd9M-261208";
    let older = format!(
        "--- 2026-12-01 10:00:00, 90 s after start, {V}\n\
        1 library check: changed (songs outside Finder's folder), 9 files, 4 ms\n\
        2 library check: an unreadable song of 100 bytes, 100 read, remembered: /<HDD0>/Music/A/One.mp3\n\
        3 library check: unreadable songs left out 1, remembered 1 with 100 bytes, not named 0, not parsed again 0\n\
        4 library check: fingerprint not saved (unreadable songs)\n"
    );
    let doubt = format!("{older}--- 2026-12-05 10:00:00, 90 s after start, {V}\n1 library check: no fingerprint (a folder couldn't be read), 40 ms\n");
    let v = volume(&[("/Music/A/One.mp3", 100)]);
    let kept = || vec![Kept { path: "/Music/A/One.mp3".into(), bytes: Some(100), mtime: None, how: None, seen: Some("2026-12-01".into()) }];
    let knows = || Memory { lists_on: Some(V.into()), left_out: kept(), ..Memory::default() };
    let run = |text: &str, mem: &mut Memory, version: Option<&str>| {
        let l = log(text);
        let src = Sources { log: &l, list: Err(Fallback::Missing), version, named: None, covers: None };
        build(&src, mem, &mut stat_in(&v))
    };
    let left_out = |r: &Report| r.group("left_out").map(|g| g.total);

    // not known to write the list: health.log, the older check's song with it
    let mut mem = Memory { left_out: kept(), ..Memory::default() };
    let r = run(&doubt, &mut mem, Some(V));
    assert_eq!((left_out(&r), r.listed), (Some(1), false));
    // its list read at an earlier connect: none now is nothing to list; what
    // was kept stays, as "nothing" can be a full disk's or a list deleted
    let mut mem = knows();
    let r = run(&doubt, &mut mem, Some(V));
    assert_eq!((left_out(&r), r.listed, r.fallback), (None, true, None));
    assert_eq!(mem.left_out, kept());
    assert_eq!(mem.lists_on.as_deref(), Some(V));
    // lines lost since the last check began, the failure's among them
    // maybe: health.log
    let lost = format!("{doubt}12 more lines found no room\n");
    let r = run(&lost, &mut knows(), Some(V));
    assert_eq!((left_out(&r), r.listed), (Some(1), false));
    // a later list replaces what was kept
    let mut mem = knows();
    let one = List { version: V.into(), at: None, entries: Vec::new(), more: 0, unreadable: 0, froze: 0 };
    let l = log(&doubt);
    build(&Sources { log: &l, list: Ok(&one), version: Some(V), named: None, covers: None }, &mut mem, &mut stat_in(&v));
    assert!(mem.left_out.is_empty());
    // another firmware installed since, or its version unread: health.log
    assert_eq!(left_out(&run(&doubt, &mut knows(), Some("2.3.1"))), Some(1));
    assert_eq!(left_out(&run(&doubt, &mut knows(), None)), Some(1));
    // the last check's write failed: health.log
    let failed = format!(
        "{doubt}2 library check: unreadable songs left out 1, remembered 1 with 100 bytes, not named 1, not parsed again 0\n\
        3 library check: the damaged files' list not written (a write failed)\n"
    );
    let r = run(&failed, &mut knows(), Some(V));
    assert_eq!((left_out(&r), r.listed), (Some(1), false));
    // that failure shows this firmware writes the list: after a later
    // check began, no list is nothing to list, with nothing remembered
    let later = format!("{failed}--- 2026-12-06 10:00:00, 90 s after start, {V}\n1 library check: no fingerprint (a folder couldn't be read), 40 ms\n");
    let mut mem = Memory::default();
    let r = run(&later, &mut mem, Some(V));
    assert_eq!((left_out(&r), r.listed), (None, true));
    assert_eq!(mem.lists_on.as_deref(), Some(V));
    // a skipped check begins nothing: the failure stays the last check's
    let skipped = format!("{failed}--- 2026-12-06 10:00:00, 90 s after start, {V}\n1 library check skipped: unchanged, 9 files, 4 ms\n");
    assert_eq!(left_out(&run(&skipped, &mut knows(), Some(V))), Some(1));
    // a whole list read is remembered for the next connect
    let list = List {
        version: V.into(),
        at: Some("2026-12-05 10:00:00".into()),
        entries: vec![Entry { kind: Kind::Unreadable, bytes: 100, path: b"/Music/A/One.mp3".to_vec() }],
        more: 0,
        unreadable: 1,
        froze: 0,
    };
    let l = log(&older);
    let mut mem = Memory::default();
    let r = build(&Sources { log: &l, list: Ok(&list), version: Some(V), named: None, covers: None }, &mut mem, &mut stat_in(&v));
    assert_eq!((left_out(&r), r.listed), (Some(1), true));
    assert_eq!(mem.lists_on.as_deref(), Some(V));
}

#[test]
fn names_in_the_finder_s_order() {
    let mut names = ["Night Drive 10", "night drive 2", "Night Drive 1", "10 Song.mp3", "2 Song.mp3", "02 Song.mp3", "Bonus", "a", "A"];
    names.sort_by(|a, b| finder_order(a, b));
    assert_eq!(names, ["02 Song.mp3", "2 Song.mp3", "10 Song.mp3", "A", "a", "Bonus", "Night Drive 1", "night drive 2", "Night Drive 10"]);
}

/// Review 1, finding 2: RockWheel 2.2.1 names most unreadable songs in lines
/// the report doesn't read, so its check would read as none found
#[test]
fn the_firmware_that_writes_what_the_report_reads() {
    const DEV: &str = "73831a8bd9M-261208";
    let none = Memory::default();
    let j70 = |v: &str| log(&format!("--- 2026-12-08 09:00:00, 40 s after start, {v}\n2 library check: an unreadable song of 12 bytes, 12 read, remembered: /<HDD0>/Music/A/x.mp3\n"));
    let old = |v: &str| log(&format!("--- 2026-12-01 20:00:00, 4100 s after start, {v}\n4101 library check: no fingerprint (none saved), 812 files, 40 ms\n4102 library check: an unreadable song's size not read: /Music/A/x.mp3\n4103 library check: fingerprint not saved (unreadable songs over the limit in all)\n"));
    // releases by their number
    for (v, yes) in [("2.2.1", false), ("2.2.0", false), ("1.4.0", false), ("2.3.0", true), ("2.3", true), ("2.10.1", true)] {
        assert_eq!(firmware_reports(&old(v), Some(v), false, &none), yes, "{v}");
    }
    // a release before 2.3 writes no list, whatever a line seems
    assert!(!firmware_reports(&j70("2.2.1"), Some("2.2.1"), true, &none));
    // a development build once seen to: its list, a connect's, or a J70 line
    // in a flush of its own
    assert!(!firmware_reports(&old(DEV), Some(DEV), false, &none));
    assert!(firmware_reports(&old(DEV), Some(DEV), true, &none));
    assert!(firmware_reports(&old(DEV), Some(DEV), false, &Memory { lists_on: Some(DEV.into()), ..Memory::default() }));
    assert!(firmware_reports(&j70(DEV), Some(DEV), false, &none));
    assert!(!firmware_reports(&j70("0c02f94422M-261115"), Some(DEV), false, &none));
    // the version unread
    assert!(!firmware_reports(&j70("2.3.0"), None, false, &none));
    // none for another, and what was kept as it was
    let l = old("2.2.1");
    let mut mem = Memory { left_out: vec![Kept { path: "/Music/A/x.mp3".into(), bytes: Some(12), mtime: None, how: None, seen: None }], ..Memory::default() };
    let before = mem.clone();
    let v = volume(&[("/Music/A/x.mp3", 12)]);
    let src = Sources { log: &l, list: Err(Fallback::Missing), version: Some("2.2.1"), named: None, covers: None };
    assert!(for_firmware(&src, &mut mem, &mut stat_in(&v)).is_none());
    assert_eq!(mem, before);
}

/// Review 1, findings 2 and 4: the count is the latest check's, and only
/// of the firmware installed
#[test]
fn the_latest_check_of_the_firmware_installed_counts() {
    const V: &str = "2.3.0";
    let v = volume(&[("/Music/A/One.mp3", 100), ("/Music/A/Two.mp3", 200)]);
    let kept = || vec![Kept { path: "/Music/A/One.mp3".into(), bytes: Some(100), mtime: None, how: None, seen: None }];
    let run = |text: &str, mem: &mut Memory| {
        let l = log(text);
        build(&Sources { log: &l, list: Err(Fallback::Missing), version: Some(V), named: None, covers: None }, mem, &mut stat_in(&v))
    };
    let left_out = |r: &Report| r.group("left_out").map(|g| (g.total, g.named));
    let clean = format!("--- 2026-12-06 10:00:00, 90 s after start, {V}\n1 library check: changed (Finder's folder), 9 files, 4 ms\n2 library check: fingerprint saved, 9 files\n");
    // a check that ended with none left out forgets those kept
    let mut mem = Memory { left_out: kept(), ..Memory::default() };
    assert_eq!(left_out(&run(&clean, &mut mem)), None);
    assert!(mem.left_out.is_empty());
    // a later check in doubt, with no end line, names one: shown, and the
    // clean one before it no longer counts
    let doubt = format!("{clean}--- 2026-12-07 10:00:00, 90 s after start, {V}\n1 library check: no fingerprint (a path too long), 40 ms\n2 library check: an unreadable song of 200 bytes, 200 read, remembered: /<HDD0>/Music/A/Two.mp3\n");
    let mut mem = Memory { left_out: kept(), ..Memory::default() };
    assert_eq!(left_out(&run(&doubt, &mut mem)), Some((2, 2)));
    assert_eq!(mem.left_out.len(), 2);
    // its count line, when written, counts
    let counted = format!("{doubt}3 library check: unreadable songs left out 7, remembered 1 with 200 bytes, not named 6, not parsed again 0\n");
    assert_eq!(left_out(&run(&counted, &mut Memory::default())), Some((7, 1)));
    // an older firmware's latest check, which ended without a count it
    // never writes: no count, and nothing forgotten
    let older = format!("{clean}--- 2026-12-07 10:00:00, 90 s after start, 2.2.1\n1 library check: no fingerprint (none saved), 9 files, 40 ms\n2 library check: fingerprint not saved (unreadable songs over the limit in all)\n");
    let mut mem = Memory { left_out: kept(), ..Memory::default() };
    assert_eq!(left_out(&run(&older, &mut mem)), Some((1, 1)));
    assert_eq!(mem.left_out, kept());
    // lines lost since the latest check began: no count either
    let lost = format!("{clean}--- 2026-12-07 10:00:00, 90 s after start, {V}\n1 library check: changed (Finder's folder), 9 files, 4 ms\n2 library check: fingerprint saved, 9 files\n3 more lines found no room\n");
    let mut mem = Memory { left_out: kept(), ..Memory::default() };
    assert_eq!(left_out(&run(&lost, &mut mem)), Some((1, 1)));
    assert_eq!(mem.left_out, kept());
}

/// Review 1, the nits: counts of 19 digits add up without a panic
#[test]
fn counts_past_u64_saturate() {
    let l = log("--- 2026-12-08 09:00:00, 40 s after start, 2.3.0\n9999999999999999999 more failed plays of songs not named\n9999999999999999999 more failed plays of songs not named\n1 codec: WMA ended on an error on the COP after sound began or a seek\n");
    let r = build(&Sources { log: &l, list: Err(Fallback::Missing), version: Some("2.3.0"), named: None, covers: None }, &mut Memory::default(), &mut |_| Found::Unknown);
    let g = r.group("not_played").unwrap();
    assert_eq!((g.total, g.unnamed_plays), (u64::MAX, u64::MAX));
}
