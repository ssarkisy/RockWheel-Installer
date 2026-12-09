//! Send Logs: which files go, their limit, the zip, and what the scrubber
//! leaves of names. Every name here is made up.

use super::*;
use std::path::PathBuf;

fn ipod(name: &str) -> PathBuf {
    let d = std::env::temp_dir().join(format!("rw-logs-{name}-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&d);
    std::fs::create_dir_all(d.join(FOLDER)).unwrap();
    d
}

/// "Night Drive" and "Test Pod" as an iAP packet's strings
fn packet_line() -> String {
    let mut bytes = vec![0xff, 0x55, 0x10, 0x04, 0x00, 0x0c];
    bytes.extend(b"Night Drive\0");
    bytes.extend([0x01, 0x02, 0x00, 0x05]);
    bytes.extend(b"Test Pod\0");
    let hex: Vec<String> = bytes.iter().map(|b| format!("{b:02x}")).collect();
    format!("12.34 serial in  {}\n", hex.join(" "))
}

const HEALTH: &str = "--- 2026-12-07 21:10:00, 5321 s after start, 2.3.0\n\
    5290 library check: an unreadable song of 4194304 bytes, 1048576 read, remembered: /<HDD0>/Music/Demo Artist/Demo Album/03 Broken Song.mp3\n\
    5291 library check: an unreadable song of 12 bytes, 12 read, remembered: .../Demo Album/03 Broken Song.mp3\n\
    5292 codec: WMA ended on an error on the CPU after sound began or a seek: /<HDD0>/Music/Old Rips/Track Three.wma\n\
    5293 covers: 6 frames looked like noise, of 2 albums: Sample Sessions; ?\n\
    5294 playlist: saved /Playlists/Road Trip Mix.m3u8: 31 songs\n\
    5295 sync: Test Pod named in TEST POD\n\
    5296 battery: 3890 mV\n";

#[test]
fn only_the_listed_files_each_within_its_limit() {
    let root = ipod("allow");
    let dir = root.join(FOLDER);
    std::fs::write(dir.join("health.log"), HEALTH).unwrap();
    std::fs::write(dir.join("accessory.log"), packet_line()).unwrap();
    // too big: left out, its size said
    std::fs::write(dir.join("crash.log"), vec![b'x'; MAX_FILE as usize + 1]).unwrap();
    // exactly the limit: taken
    std::fs::write(dir.join("drive.txt"), vec![b'd'; MAX_FILE as usize]).unwrap();
    // never taken: the listening history, the settings, the damaged list
    for other in ["playback.log", "config.cfg", "damaged.txt", "health.log.bak"] {
        std::fs::write(dir.join(other), "Demo Artist").unwrap();
    }
    std::fs::write(root.join(".scrobbler.log"), "Demo Artist").unwrap();
    // a folder where a file should be, and a link: neither read
    std::fs::create_dir(dir.join("crash.old.log")).unwrap();
    #[cfg(unix)]
    std::os::unix::fs::symlink(root.join(".scrobbler.log"), dir.join("health.old.log")).unwrap();
    let files = read_logs(&root).unwrap();
    let names: Vec<&str> = files.iter().map(|f| f.name).collect();
    assert_eq!(names, ["health.log", "crash.log", "accessory.log", "drive.txt"]);
    let crash = &files[1];
    assert!(crash.too_big && crash.data.is_empty());
    assert_eq!(crash.size, MAX_FILE + 1);
    assert!(!files[3].too_big && files[3].data.len() as u64 == MAX_FILE);
    let p = prepare(files, &[], None);
    let entries = p.entries(false);
    assert_eq!(entries.iter().map(|e| e.0).collect::<Vec<_>>(), ["health.log", "accessory.log", "drive.txt"]);
    assert_eq!(p.entries(true).len(), 3);
    let _ = std::fs::remove_dir_all(&root);
}

#[test]
fn the_zip_holds_the_files_as_shown() {
    let files = vec![
        LogFile { name: "health.log", size: HEALTH.len() as u64, too_big: false, data: HEALTH.as_bytes().to_vec() },
        LogFile { name: "accessory.log", size: 0, too_big: false, data: packet_line().into_bytes() },
    ];
    let p = prepare(files, &["Test Pod".to_string(), "/Volumes/TEST POD".to_string()], Some(Path::new("/Users/someone")));
    let when = (2026, 12, 8, 14, 3, 12);
    for hide in [false, true] {
        let bytes = p.zip(hide, when).unwrap();
        let mut z = zip::ZipArchive::new(io::Cursor::new(bytes)).unwrap();
        assert_eq!(z.len(), 2);
        for (i, (name, data)) in p.entries(hide).iter().enumerate() {
            let mut f = z.by_index(i).unwrap();
            assert_eq!(&*f.name().unwrap(), *name);
            assert_eq!(f.compression(), zip::CompressionMethod::Deflated);
            assert_eq!(f.unix_mode().map(|m| m & 0o777), Some(0o644));
            let t = f.last_modified().unwrap();
            assert_eq!((t.year(), t.month(), t.day(), t.hour(), t.minute()), (2026, 12, 8, 14, 3));
            let mut back = Vec::new();
            f.read_to_end(&mut back).unwrap();
            assert_eq!(&back, data);
        }
    }
}

/// The made-up names of the fixtures, none of which may be left
const NAMES: [&str; 12] = [
    "Demo Artist",
    "Demo Album",
    "Broken Song",
    "Old Rips",
    "Track Three",
    "Sample Sessions",
    "Road Trip",
    "Night Drive",
    "Test Pod",
    "TEST POD",
    "someone",
    "Night",
];

#[test]
fn no_name_or_path_is_left() {
    let files = vec![
        LogFile { name: "health.log", size: 0, too_big: false, data: HEALTH.as_bytes().to_vec() },
        LogFile { name: "accessory.log", size: 0, too_big: false, data: packet_line().into_bytes() },
    ];
    let private = ["Test Pod".to_string(), "/Volumes/TEST POD".to_string()];
    let p = prepare(files, &private, Some(Path::new("/Users/someone")));
    let zipped = p.zip(true, (2026, 12, 8, 0, 0, 0)).unwrap();
    let mut z = zip::ZipArchive::new(io::Cursor::new(zipped)).unwrap();
    let mut all = String::new();
    for i in 0..z.len() {
        z.by_index(i).unwrap().read_to_string(&mut all).unwrap();
    }
    for n in NAMES {
        assert!(!all.contains(n), "{n} left in:\n{all}");
    }
    let health = p.hidden[0].text();
    let lines: Vec<&str> = health.lines().collect();
    // the volume, Music/ and the extension stay; the same song is one number,
    // its cut path too
    assert_eq!(lines[1], "5290 library check: an unreadable song of 4194304 bytes, 1048576 read, remembered: /<HDD0>/Music/<song 1>.mp3");
    assert_eq!(lines[2], "5291 library check: an unreadable song of 12 bytes, 12 read, remembered: .../<song 1>.mp3");
    assert_eq!(lines[3], "5292 codec: WMA ended on an error on the CPU after sound began or a seek: /<HDD0>/Music/<song 2>.wma");
    assert_eq!(lines[4], "5293 covers: 6 frames looked like noise, of 2 albums: <album 1>; ?");
    assert_eq!(lines[5], "5294 playlist: saved /<file 1>.m3u8: 31 songs");
    assert_eq!(lines[6], "5295 sync: <iPod> named in <iPod>");
    // lines without a name, as they were
    assert_eq!(lines[0], "--- 2026-12-07 21:10:00, 5321 s after start, 2.3.0");
    assert_eq!(lines[7], "5296 battery: 3890 mV");
    // the packet's header and lengths stay, its text is xx
    let acc = p.hidden[1].text();
    assert!(acc.starts_with("12.34 serial in  ff 55 10 04 00 0c xx xx"), "{acc}");
    assert!(acc.contains(" 00 01 02 00 05 xx"), "{acc}");
    assert_eq!((p.named_lines, p.car_lines), (6, 1));
    // the marks the preview shows are the stand-ins only
    let marked: Vec<&str> = p.hidden[0].parts.iter().filter(|x| x.m).map(|x| x.t.as_str()).collect();
    assert_eq!(marked, ["<song 1>", "<song 1>", "<song 2>", "<album 1>", "<file 1>", "<iPod>", "<iPod>"]);
    // the raw zip is the files as they are
    assert_eq!(p.entries(false)[0].1, HEALTH.as_bytes());
}

/// Lines in the forms of the public firmware before J70, each with its
/// format string's exact words: v2.2.1's covers lines (itunesdb.c) and
/// library check lines (tagcache.c), and the delete line of v2.1.0 to
/// v2.2.1. Such lines stay in health.log and health.old.log after an
/// update until they rotate out.
const OLD_HEALTH: &str = "--- 2026-12-01 20:00:00, 4100 s after start, 2.2.1\n\
    4101 covers: 3 frames looked like noise, the first Harbour Lights\n\
    4102 covers: the check for noise of the slides made before done, 40 looked at, 2 made again, the first Quiet Valley, the check 812 ms\n\
    4103 covers: the check for noise of the slides made before given up: a slide found not made again, 40 looked at, 0 made again, the first ?, the check 9 ms\n\
    4104 covers: the check for noise of the slides made before cut short, to go on at the next Updating Library, 12 looked at, 0 made again, the check 40 ms\n\
    4105 covers: the check for noise of the slides made before done, 40 looked at, 2 made again, the first Long Album Na\n\
    4106 covers: the check for noise of the slides made before done, 1 looked at, 1 made again, the first Live, the check Tapes, the check 5 ms\n\
    4107 covers: 2 frames looked like noise, the first Field Notes, the check 7 ms\n\
    4108 library check: an unreadable song's size not read: /Music/Sample Artist/Act I: Overture.mp3\n\
    4109 library check: an unreadable song too big to remember, 734003200 bytes: /iPod_Control/Music/F12/ABCD.m4a\n\
    4110 library check: unreadable songs over 64 MB in all, with 5242880 bytes more: /Music/Sample Artist/Second Album/02 Song.flac\n\
    4111 library check: 3 files unreadable, left out: /Music/Sample Artist/Second Album/02 Song.flac\n\
    4112 delete: entry 12 not written, its file gone: /Music/Gone Artist/Gone Song.mp3\n\
    4113 library check: no fingerprint (a path too long), 120 ms\n\
    4114 library check: fingerprint not saved (an unreadable song too big to remember)\n\
    4115 covers: the computer's 1200 pictures, by RockWheel 2.1.0\n\
    4116 delete: entry 13 not written, its file gone: /2Pac/Greatest Hits/01 Changes.mp3\n\
    4117 library check: 1 files unreadable, left out: /1990s Mix/Secret Song.mp3\n\
    4118 library check: an unreadable song's size not read: / Leading Space/Song.mp3\n\
    4119 library check: an unreadable song too big to remember, 734003200 bytes: /7 Rings.mp3\n";

#[test]
fn the_names_of_older_firmware_s_lines() {
    let files = vec![LogFile { name: "health.log", size: 0, too_big: false, data: OLD_HEALTH.as_bytes().to_vec() }];
    let p = prepare(files, &[], None);
    // what GitHub always gets
    let zipped = p.zip(true, (2026, 12, 8, 0, 0, 0)).unwrap();
    let mut z = zip::ZipArchive::new(io::Cursor::new(zipped)).unwrap();
    let mut all = String::new();
    z.by_index(0).unwrap().read_to_string(&mut all).unwrap();
    for n in [
        "Harbour", "Quiet Valley", "Long Album", "Live", "Tapes", "Field Notes", "7 ms", "Sample Artist", "Overture", "Act I", "ABCD", "Second Album", "Gone Artist", "Gone Song", "2Pac",
        "Greatest", "Changes", "1990s", "Secret", "Leading", "Rings",
    ] {
        assert!(!all.contains(n), "{n} left in:\n{all}");
    }
    let health = p.hidden[0].text();
    let lines: Vec<&str> = health.lines().collect();
    assert_eq!(lines[1], "4101 covers: 3 frames looked like noise, the first <album 1>");
    assert_eq!(lines[2], "4102 covers: the check for noise of the slides made before done, 40 looked at, 2 made again, the first <album 2>, the check 812 ms");
    // the unknown album, and a check that named none, as they were
    assert_eq!(lines[3], OLD_HEALTH.lines().nth(3).unwrap());
    assert_eq!(lines[4], OLD_HEALTH.lines().nth(4).unwrap());
    // cut short at the firmware's limit: to the end; a name holding the
    // line's own words: up to the last of them, the "frames" line's to the
    // end whatever it holds
    assert_eq!(lines[5], "4105 covers: the check for noise of the slides made before done, 40 looked at, 2 made again, the first <album 3>");
    assert_eq!(lines[6], "4106 covers: the check for noise of the slides made before done, 1 looked at, 1 made again, the first <album 4>, the check 5 ms");
    assert_eq!(lines[7], "4107 covers: 2 frames looked like noise, the first <album 5>");
    // a path without a volume after ": " runs to the end, a ": " in the
    // song's name and all
    assert_eq!(lines[8], "4108 library check: an unreadable song's size not read: /<song 1>.mp3");
    assert_eq!(lines[9], "4109 library check: an unreadable song too big to remember, 734003200 bytes: /<song 2>.m4a");
    assert_eq!(lines[10], "4110 library check: unreadable songs over 64 MB in all, with 5242880 bytes more: /<song 3>.flac");
    assert_eq!(lines[11], "4111 library check: 3 files unreadable, left out: /<song 3>.flac");
    assert_eq!(lines[12], "4112 delete: entry 12 not written, its file gone: /<song 4>.mp3");
    for i in [0, 13, 14, 15] {
        assert_eq!(lines[i], OLD_HEALTH.lines().nth(i).unwrap());
    }
    // a name beginning with a digit or a space, a song at the top too
    assert_eq!(lines[16], "4116 delete: entry 13 not written, its file gone: /<song 5>.mp3");
    assert_eq!(lines[17], "4117 library check: 1 files unreadable, left out: /<song 6>.mp3");
    assert_eq!(lines[18], "4118 library check: an unreadable song's size not read: /<song 7>.mp3");
    assert_eq!(lines[19], "4119 library check: an unreadable song too big to remember, 734003200 bytes: /<song 8>.mp3");
    // counted for the switch, and each marked in the preview
    assert_eq!(p.named_lines, 14);
    let marked: Vec<&str> = p.hidden[0].parts.iter().filter(|x| x.m).map(|x| x.t.as_str()).collect();
    assert_eq!(
        marked,
        ["<album 1>", "<album 2>", "<album 3>", "<album 4>", "<album 5>", "<song 1>", "<song 2>", "<song 3>", "<song 3>", "<song 4>", "<song 5>", "<song 6>", "<song 7>", "<song 8>"]
    );
}

/// A path's first character: a digit or (after ": ") a space begins a name
/// too; numbers, times and fractions, in the firmware's lines and others,
/// stay
#[test]
fn a_path_whatever_its_first_character() {
    let mut s = scrub::Scrubber::new(&[], None);
    // a development build's playlist, its name beginning with a digit
    assert_eq!(s.file("health.log", "1 playlist: saved /2024 Mix.m3u8: 31 songs\n").text(), "1 playlist: saved /<file 1>.m3u8: 31 songs\n");
    let kept = [
        // ": " then a digit (health_log.c, tagcache.c, pictureflow.c)
        "2 fat: 812 clusters free of 1024, 32 KB each",
        "3 library scan: folders passed over: 3 at depth 8, 0 looping back",
        "4 cover flow: 12 s, 80 MHz its own 1.5 s; opened 4, 2 made ahead, 2 at Select (most 90 ms, all 300 ms); made ahead 6 steps (most 40 ms); longest frame opening 120 ms at key 3, closing 80 ms",
        // "/ " between numbers (tagcache.c's logf)
        "5 uniqbuf: 5 used / 9 avail",
        // made up: a time and fractions; mid-line, a "/" and a number
        // alone, with neither another "/" nor a dot
        "6 sleep: at 12:30, 3/4 of the battery, 1 / 2 of the songs",
        "7 rate /2",
    ];
    for l in kept {
        let text = format!("{l}\n");
        let f = s.file("health.log", &text);
        assert_eq!(f.text(), text);
        assert!(f.parts.iter().all(|p| !p.m), "{l}");
    }
    // right after ": ", any run: 2.2.1's line cut at 255 bytes inside a
    // top-level folder's name, with neither another "/" nor a dot; and so a
    // made-up "rate: /2" too
    let cut = format!("4120 delete: entry 14 not written, its file gone: /{}", "Very Long Folder Name ".repeat(12));
    let cut = format!("{}\n", &cut[..255]);
    let f = s.file("health.log", &cut);
    assert_eq!(f.text(), "4120 delete: entry 14 not written, its file gone: /<file 2>\n");
    assert_eq!(f.parts.iter().filter(|p| p.m).count(), 1);
    assert_eq!(s.file("health.log", "8 rate: /2\n").text(), "8 rate: /<file 3>\n");
    // the firmware's own folder stays, not a folder whose name begins so
    let backup = "4121 delete: entry 15 not written, its file gone: /.rockbox_old/Secret Song.mp3\n";
    assert_eq!(s.file("health.log", backup).text(), "4121 delete: entry 15 not written, its file gone: /<song 1>.mp3\n");
    let own = "9 read /.rockbox/rocks/x.rock\n10 settings: /.rockbox/config.cfg\n11 folder: /.rockbox\n12 folder: /.ROCKBOX/Themes\n";
    let f = s.file("health.log", own);
    assert_eq!(f.text(), own);
    assert!(f.parts.iter().all(|p| !p.m));
}

#[test]
fn other_users_and_systems() {
    let mut s = scrub::Scrubber::new(&[], None);
    let t = s.file("health.log", "1 a: C:\\Users\\someone\\x, dir:/home/someone/y, dir:/Users/Shared/z\n").text();
    assert_eq!(t, "1 a: C:\\Users\\<user>\\x, dir:/home/<user>/y, dir:/Users/Shared/z\n");
    // a path at a word's start is a file's, whoever's
    assert_eq!(s.file("health.log", "1 a /home/someone/y\n").text(), "1 a /<file 1>\n");
    let mut s = scrub::Scrubber::new(&[], Some(Path::new("/Users/someone")));
    assert_eq!(s.file("health.log", "1 dir:/Users/someone/x\n").text(), "1 dir:~/x\n");
    // one letter, and "iPod", aren't looked for
    let mut s = scrub::Scrubber::new(&["X".into(), "iPod".into()], None);
    assert_eq!(s.file("health.log", "1 iPod X\n").text(), "1 iPod X\n");
    // .rockbox paths are the firmware's own
    let mut s = scrub::Scrubber::new(&[], None);
    assert_eq!(s.file("health.log", "1 wrote /<HDD0>/.rockbox/config.cfg\n2 read /.rockbox/rocks/x.rock\n").text(), "1 wrote /<HDD0>/.rockbox/config.cfg\n2 read /.rockbox/rocks/x.rock\n");
    // CRLF line ends kept
    assert_eq!(s.file("crash.log", "a\r\nb /<HDD0>/Music/x.flac\r\n").text(), "a\r\nb /<HDD0>/Music/<song 1>.flac\r\n");
    // a cut path with no folder in it, from a character's first byte
    let mut s = scrub::Scrubber::new(&[], None);
    assert_eq!(s.file("health.log", "1 codec: a song not played, its tags not made out: ...ng Name.ogg\n").text(), "1 codec: a song not played, its tags not made out: ...<song 1>.ogg\n");
}

#[test]
fn the_zip_s_name_and_place() {
    assert_eq!(zip_name((2026, 12, 8), |_| false), "RockWheel-logs-2026-12-08.zip");
    assert_eq!(zip_name((2026, 1, 2), |n| n == "RockWheel-logs-2026-01-02.zip"), "RockWheel-logs-2026-01-02-2.zip");
    let dir = ipod("save");
    let a = save(&dir, (2026, 12, 8), b"one").unwrap();
    let b = save(&dir, (2026, 12, 8), b"two").unwrap();
    assert_eq!(a.file_name().unwrap(), "RockWheel-logs-2026-12-08.zip");
    assert_eq!(b.file_name().unwrap(), "RockWheel-logs-2026-12-08-2.zip");
    // never over another file
    assert_eq!(std::fs::read(&a).unwrap(), b"one");
    assert_eq!(std::fs::read(&b).unwrap(), b"two");
    let _ = std::fs::remove_dir_all(&dir);
}
