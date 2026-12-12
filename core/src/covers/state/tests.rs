//! The covers' state against files built as Finder and the firmware lay
//! them out, damaged and cut short, and (ignored) against the owner's copies
//! of his iPod photo's iTunesDB and ArtworkDB after Rebuild Synced Covers
//! and one sync (5,677 covers to come) and after the second (none).

use super::*;
use std::fs;
use std::path::PathBuf;

/// A record: `tag`, its header `hlen` long with the given fields, its total
/// length at 8, then `body`
fn rec(tag: &[u8; 4], hlen: usize, fields: &[(usize, u32)], body: &[u8]) -> Vec<u8> {
    let mut v = vec![0u8; hlen];
    v[..4].copy_from_slice(tag);
    v[4..8].copy_from_slice(&(hlen as u32).to_le_bytes());
    v[8..12].copy_from_slice(&((hlen + body.len()) as u32).to_le_bytes());
    for &(at, x) in fields {
        v[at..at + 4].copy_from_slice(&x.to_le_bytes());
    }
    v.extend_from_slice(body);
    v
}

/// iTunesDB's string mhod
fn string_mhod(kind: u32, text: &str) -> Vec<u8> {
    let s: Vec<u8> = text.encode_utf16().flat_map(u16::to_le_bytes).collect();
    let mut tail = vec![0u8; 16];
    tail[0..4].copy_from_slice(&1u32.to_le_bytes());
    tail[4..8].copy_from_slice(&(s.len() as u32).to_le_bytes());
    tail.extend_from_slice(&s);
    rec(b"mhod", 24, &[(12, kind)], &tail)
}

#[derive(Clone)]
struct T {
    path: Option<String>,
    /// mhit+352
    image: u32,
    /// the older records' artwork count at 0x7c, and the dbid
    count: u16,
    dbid: u64,
    media: u32,
    /// the record's header: 0x184 as Finder writes it; shorter ones have no
    /// image id
    hlen: usize,
}

fn t(path: &str, image: u32) -> T {
    T { path: Some(path.into()), image, count: (image != 0) as u16, dbid: 0, media: 1, hlen: 0x184 }
}

fn mhit(x: &T) -> Vec<u8> {
    let mut fields = vec![(0x70, x.dbid as u32), (0x74, (x.dbid >> 32) as u32)];
    if x.hlen >= 212 {
        fields.push((208, x.media));
    }
    if x.hlen >= 356 {
        fields.push((352, x.image));
    }
    let mut mhods = vec![string_mhod(1, "Title"), string_mhod(3, "Album")];
    if let Some(p) = &x.path {
        mhods.push(string_mhod(2, p));
    }
    let mut v = rec(b"mhit", x.hlen, &fields, &mhods.concat());
    v[12..16].copy_from_slice(&(mhods.len() as u32).to_le_bytes());
    v[0x7c..0x7e].copy_from_slice(&x.count.to_le_bytes());
    v
}

/// An iTunesDB as Finder lays it out: the tracks' section, then a
/// playlists' one
fn itunesdb(tracks: &[T]) -> Vec<u8> {
    let body: Vec<u8> = tracks.iter().flat_map(mhit).collect();
    let list = rec(b"mhlt", 92, &[(8, tracks.len() as u32)], &body);
    let list = {
        // mhlt's 8 is its count, not a length: its header alone, the tracks after it
        let mut l = list;
        l[8..12].copy_from_slice(&(tracks.len() as u32).to_le_bytes());
        l
    };
    let section = rec(b"mhsd", 96, &[(12, 1)], &list);
    let playlists = rec(b"mhsd", 96, &[(12, 2)], &rec(b"mhlp", 92, &[(8, 0)], &[]));
    let mut playlists = playlists;
    // mhlp's 8 is a count too
    playlists[96 + 8..96 + 12].copy_from_slice(&0u32.to_le_bytes());
    rec(b"mhbd", 104, &[(20, 2)], &[section, playlists].concat())
}

/// A frame of an image: format, ithmb file, offset, bytes, width, height,
/// paddings
#[derive(Clone, Copy)]
struct F {
    format: u32,
    file: u32,
    offset: u32,
    size: u32,
    w: u16,
    h: u16,
    vpad: u16,
    hpad: u16,
}

fn small(format: u32, side: u16, offset: u32) -> F {
    F { format, file: 1, offset, size: side as u32 * side as u32 * 2, w: side, h: side, vpad: 0, hpad: 0 }
}

/// The Video's 320x240 frame of a square cover: paddings 0 and 40, height
/// 240, width field 280
fn menu(offset: u32) -> F {
    F { format: 1024, file: 1, offset, size: 320 * 240 * 2, w: 280, h: 240, vpad: 0, hpad: 40 }
}

fn name_mhod(name: &str) -> Vec<u8> {
    let s: Vec<u8> = name.encode_utf16().flat_map(u16::to_le_bytes).collect();
    let mut tail = vec![0u8; 12];
    tail[0..4].copy_from_slice(&(s.len() as u32).to_le_bytes());
    tail[4] = 2;
    tail.extend_from_slice(&s);
    rec(b"mhod", 24, &[(12, 3)], &tail)
}

fn frame(f: &F) -> Vec<u8> {
    let name = name_mhod(&format!(":F{}_{}.ithmb", f.format, f.file));
    let mut mhni = rec(b"mhni", 76, &[(12, 1), (16, f.format), (20, f.offset), (24, f.size)], &name);
    mhni[28..30].copy_from_slice(&f.vpad.to_le_bytes());
    mhni[30..32].copy_from_slice(&f.hpad.to_le_bytes());
    mhni[32..34].copy_from_slice(&f.h.to_le_bytes());
    mhni[34..36].copy_from_slice(&f.w.to_le_bytes());
    rec(b"mhod", 24, &[(12, 2)], &mhni)
}

/// An image: its id, the dbid of the song it names, its frames
fn mhii(id: u32, song: u64, frames: &[F]) -> Vec<u8> {
    let body: Vec<u8> = frames.iter().flat_map(frame).collect();
    rec(b"mhii", 152, &[(12, frames.len() as u32), (16, id), (20, song as u32), (24, (song >> 32) as u32), (48, 12345)], &body)
}

fn artworkdb(images: &[Vec<u8>]) -> Vec<u8> {
    let mut list = rec(b"mhli", 92, &[], &images.concat());
    list[8..12].copy_from_slice(&(images.len() as u32).to_le_bytes());
    let section = rec(b"mhsd", 96, &[(12, 1)], &list);
    let mut albums = rec(b"mhsd", 96, &[(12, 2)], &rec(b"mhla", 92, &[], &[]));
    albums[96 + 8..96 + 12].copy_from_slice(&0u32.to_le_bytes());
    rec(b"mhfd", 132, &[(20, 2)], &[section, albums].concat())
}

/// ithmb files large enough for every frame
fn big(_: u32, _: u32) -> u64 {
    1 << 30
}

fn count(db: &[u8], adb: Option<&[u8]>, screen: Screen, ithmb: &mut dyn FnMut(u32, u32) -> u64) -> Synced {
    let tracks = tracks(db).expect("read whole");
    let images = adb.and_then(|a| images(a, screen, ithmb));
    synced(&tracks, images.as_ref())
}

const VIDEO: Screen = Screen { lcd_width: 320, lcd_height: 240, turned: None, reduced: false };
const PHOTO: Screen = Screen { lcd_width: 220, lcd_height: 176, turned: Some(1013), reduced: false };
const CLASSIC: Screen = Screen { lcd_width: 320, lcd_height: 240, turned: None, reduced: true };

#[test]
fn a_link_without_its_image_waits() {
    let db = itunesdb(&[t(":iPod_Control:Music:F00:A.m4a", 100), t(":iPod_Control:Music:F00:B.m4a", 101), t(":iPod_Control:Music:F01:C.mp3", 102)]);
    let adb = artworkdb(&[mhii(100, 0, &[small(1028, 100, 0), small(1029, 200, 20000)]), mhii(102, 0, &[small(1029, 200, 100000)])]);
    let s = count(&db, Some(&adb), VIDEO, &mut big);
    assert_eq!((s.songs, s.waiting, s.with_cover, s.no_artwork), (3, 1, 2, 0));
    // no ArtworkDB: every link waits
    let s = count(&db, None, VIDEO, &mut big);
    assert_eq!((s.waiting, s.with_cover), (3, 0));
}

#[test]
fn a_frame_not_yet_in_its_file_doesnt_count() {
    let db = itunesdb(&[t(":iPod_Control:Music:F00:A.m4a", 100), t(":iPod_Control:Music:F00:B.m4a", 101)]);
    let adb = artworkdb(&[mhii(100, 0, &[small(1029, 200, 0)]), mhii(101, 0, &[small(1029, 200, 80000)])]);
    // Finder listed the second before it wrote it: the file ends at the first
    let s = count(&db, Some(&adb), VIDEO, &mut |f, n| if (f, n) == (1029, 1) { 80000 } else { 0 });
    assert_eq!((s.waiting, s.with_cover), (1, 1));
    // one byte short
    let s = count(&db, Some(&adb), VIDEO, &mut |_, _| 159_999);
    assert_eq!((s.waiting, s.with_cover), (1, 1));
    // no file at all
    let s = count(&db, Some(&adb), VIDEO, &mut |_, _| 0);
    assert_eq!((s.waiting, s.with_cover), (2, 0));
    // an odd offset isn't read
    let adb = artworkdb(&[mhii(100, 0, &[small(1029, 200, 1)]), mhii(101, 0, &[small(1029, 200, 80000)])]);
    let s = count(&db, Some(&adb), VIDEO, &mut big);
    assert_eq!((s.waiting, s.with_cover), (1, 1));
}

#[test]
fn frames_read_image_refuses() {
    let db = itunesdb(&[t(":iPod_Control:Music:F00:A.m4a", 1)]);
    let one = |f: F| count(&db, Some(&artworkdb(&[mhii(1, 0, &[f])])), VIDEO, &mut big).waiting;
    assert_eq!(one(small(1029, 200, 0)), 0);
    // no file number in its name
    assert_eq!(one(F { file: 0, ..small(1029, 200, 0) }), 1);
    // a shape no cover has
    assert_eq!(one(F { w: 300, h: 100, size: 300 * 100 * 2, ..small(1029, 200, 0) }), 1);
    // over FRAME_MAX: a large frame, not a cover's
    assert_eq!(one(menu(0)), 1);
    // a size its fields don't give, nor a square's
    assert_eq!(one(F { size: 1234, ..small(1029, 200, 0) }), 1);
    // a cover padded to the square frame: taken by its size
    assert_eq!(one(F { w: 200, h: 189, ..small(1029, 200, 0) }), 0);
    // of the photo: its turned 1013 frame alone isn't a cover's
    let turned = F { format: 1013, file: 1, offset: 0, size: 176 * 220 * 2, w: 176, h: 198, vpad: 22, hpad: 0 };
    assert_eq!(count(&db, Some(&artworkdb(&[mhii(1, 0, &[turned])])), PHOTO, &mut big).waiting, 1);
    assert_eq!(count(&db, Some(&artworkdb(&[mhii(1, 0, &[turned, small(1016, 140, 0)])])), PHOTO, &mut big).waiting, 0);
}

#[test]
fn four_formats_at_most_and_each_of_one_size() {
    let tracks: Vec<T> = (1..=6).map(|i| t(&format!(":iPod_Control:Music:F00:{i}.m4a"), i)).collect();
    let db = itunesdb(&tracks);
    let imgs: Vec<Vec<u8>> = (1..=5).map(|i| mhii(i, 0, &[small(2000 + i, 50, 0)])).collect();
    let mut all = imgs.clone();
    // the first format again, at another size
    all.push(mhii(6, 0, &[small(2001, 60, 0)]));
    let s = count(&db, Some(&artworkdb(&all)), VIDEO, &mut big);
    // images 5 (a fifth format) and 6 (another size) refused
    assert_eq!((s.with_cover, s.waiting), (4, 2));
}

#[test]
fn older_records_link_by_their_dbid() {
    let mut a = t(":iPod_Control:Music:F00:A.m4a", 0);
    a.hlen = 0xf4; // before iTunes 7: no image id
    a.count = 1;
    a.dbid = 0x1122_3344_5566_7788;
    let mut b = a.clone();
    b.path = Some(":iPod_Control:Music:F00:B.m4a".into());
    b.dbid = 0x99;
    // the photo's long records with the id left 0
    let mut c = t(":iPod_Control:Music:F00:C.m4a", 0);
    c.count = 2;
    c.dbid = 0x77;
    let db = itunesdb(&[a, b, c]);
    let adb = artworkdb(&[mhii(500, 0x1122_3344_5566_7788, &[small(1029, 200, 0)]), mhii(501, 0x77, &[small(1029, 200, 0)])]);
    let s = count(&db, Some(&adb), VIDEO, &mut big);
    assert_eq!((s.with_cover, s.waiting), (2, 1));
    // an image whose frames aren't in their file names its song in vain
    let s = count(&db, Some(&adb), VIDEO, &mut |_, _| 0);
    assert_eq!((s.with_cover, s.waiting), (0, 3));
}

#[test]
fn songs_without_artwork_and_what_isnt_counted() {
    let mut video = t(":iPod_Control:Music:F00:V.m4v", 0);
    video.media = 2;
    let mut podcast = t(":iPod_Control:Music:F00:P.mp3", 0);
    podcast.media = 4;
    let mut no_path = t("", 5);
    no_path.path = None;
    let mut short = t(":iPod_Control:Music:F00:S.mp3", 9);
    short.hlen = 0x90; // under 0x9c: nothing of it is read
    let db = itunesdb(&[t(":iPod_Control:Music:F00:A.mp3", 0), t(":iPod_Control:Music:F00:B.mp3", 0), video, podcast, no_path, short]);
    let s = count(&db, Some(&artworkdb(&[])), VIDEO, &mut big);
    assert_eq!((s.songs, s.no_artwork, s.waiting), (4, 2, 0));
    // ART_MISSING itself is never found
    let db = itunesdb(&[t(":iPod_Control:Music:F00:A.mp3", 0xffff_fffe)]);
    let adb = artworkdb(&[mhii(0xffff_fffe, 0, &[small(1029, 200, 0)])]);
    assert_eq!(count(&db, Some(&adb), VIDEO, &mut big).waiting, 1);
}

#[test]
fn the_videos_menu_frame() {
    let db = itunesdb(&[t(":iPod_Control:Music:F00:A.m4a", 1), t(":iPod_Control:Music:F00:B.m4a", 2)]);
    let both = artworkdb(&[mhii(1, 0, &[small(1028, 100, 0), small(1029, 200, 0), menu(0)]), mhii(2, 0, &[small(1028, 100, 0), small(1029, 200, 0), menu(153600)])]);
    assert_eq!(count(&db, Some(&both), VIDEO, &mut big).soft, 0);
    let old = artworkdb(&[mhii(1, 0, &[small(1028, 100, 0), small(1029, 200, 0), menu(0)]), mhii(2, 0, &[small(1028, 100, 0), small(1029, 200, 0)])]);
    assert_eq!(count(&db, Some(&old), VIDEO, &mut big).soft, 1);
    // its frame past its file's end
    let s = count(&db, Some(&both), VIDEO, &mut |f, _| if f == 1024 { 153600 } else { 1 << 30 });
    assert_eq!((s.soft, s.waiting), (1, 0));
    // the large frames of one reading are of one format and row
    let other = artworkdb(&[mhii(1, 0, &[small(1029, 200, 0), menu(0)]), mhii(2, 0, &[small(1029, 200, 0), F { format: 1025, ..menu(0) }])]);
    assert_eq!(count(&db, Some(&other), VIDEO, &mut big).soft, 1);
}

/// The classic's formats as its description lists them (1055 128x128, 1068
/// 128x128, 1060 320x320, 1061 56x56): Finder's 1060 frame is its large
/// one, taken reduced, where the Video's rule refuses its 102,400 pixels
#[test]
fn the_classics_large_frame() {
    let classic = Screen::of(Some(Model::Classic));
    assert!(classic.reduced && classic.lcd_height == 240 && classic.lcd_width == 320);
    let large = |offset: u32| F { format: 1060, file: 1, offset, size: 320 * 320 * 2, w: 320, h: 320, vpad: 0, hpad: 0 };
    let image = |id: u32, offset: u32| mhii(id, 0, &[small(1055, 128, offset), small(1068, 128, offset), large(offset * 6), small(1061, 56, offset)]);
    let db = itunesdb(&[t(":iPod_Control:Music:F00:A.m4a", 1), t(":iPod_Control:Music:F00:B.m4a", 2)]);
    let adb = artworkdb(&[image(1, 0), image(2, 32768)]);
    let s = count(&db, Some(&adb), CLASSIC, &mut big);
    assert_eq!((s.with_cover, s.waiting, s.soft), (2, 0, 0));
    let imgs = images(&adb, CLASSIC, &mut big).unwrap();
    assert!(imgs.by_id.values().all(|&large| large));
    // the Video's rule: covers, but no large frame
    let imgs = images(&adb, VIDEO, &mut big).unwrap();
    assert!(imgs.by_id.len() == 2 && imgs.by_id.values().all(|&large| !large));
    // a side past 320, or not a multiple of 4: not taken
    for (w, h) in [(324, 324), (318, 318)] {
        let odd = artworkdb(&[mhii(1, 0, &[small(1055, 128, 0), F { w, h, size: w as u32 * h as u32 * 2, ..large(0) }])]);
        let imgs = images(&odd, CLASSIC, &mut big).unwrap();
        assert!(!imgs.by_id[&1], "{w}x{h}");
    }
    // the whole 1060 frame is a format of the index too: after three small
    // ones it takes the fourth slot, and a fifth format finds no room
    let crowded = artworkdb(&[mhii(1, 0, &[small(1055, 128, 0), small(1068, 128, 0), small(1061, 56, 0), large(0)]), mhii(2, 0, &[small(1062, 64, 0)])]);
    let imgs = images(&crowded, CLASSIC, &mut big).unwrap();
    assert!(imgs.by_id[&1] && !imgs.by_id.contains_key(&2));
    assert!(images(&crowded, VIDEO, &mut big).unwrap().by_id.contains_key(&2));
}

#[test]
fn the_line_is_the_first_that_holds() {
    let s = |waiting, with_cover, no_artwork, soft, songs| Synced { songs, waiting, with_cover, no_artwork, soft };
    assert_eq!(status(true, &s(10, 0, 0, 0, 10), 0, 0, false), Status::AwaitingSync);
    // a sync brought some: their count, though the folder is still aside
    assert_eq!(status(true, &s(4, 6, 0, 0, 10), 0, 0, false), Status::Waiting { n: 4 });
    assert_eq!(status(false, &s(4, 6, 3, 2, 10), 2, 1, true), Status::Waiting { n: 4 });
    assert_eq!(status(false, &s(0, 6, 3, 2, 10), 2, 1, true), Status::CantShow { n: 2 });
    assert_eq!(status(false, &s(0, 6, 3, 2, 10), 0, 1, true), Status::NoArtwork { n: 3 });
    assert_eq!(status(false, &s(0, 6, 0, 2, 10), 0, 1, true), Status::Blurry);
    // the description doesn't list the frame: a sync wouldn't write it
    assert_eq!(status(false, &s(0, 6, 0, 2, 10), 0, 1, false), Status::AllFine);
    assert_eq!(status(false, &s(0, 0, 0, 0, 0), 0, 3, false), Status::AllFine);
    assert_eq!(status(false, &s(0, 0, 0, 0, 0), 0, 0, false), Status::Empty);
    // a library without any artwork, aside: still waiting for the sync
    assert_eq!(status(true, &s(0, 0, 5, 0, 5), 0, 0, false), Status::AwaitingSync);
}

#[test]
fn an_itunesdb_not_read_whole_gives_no_count() {
    let good = itunesdb(&[t(":iPod_Control:Music:F00:A.m4a", 1), t(":iPod_Control:Music:F00:B.m4a", 2)]);
    assert_eq!(tracks(&good).unwrap().len(), 2);
    // an empty library is read whole
    assert_eq!(tracks(&itunesdb(&[])), Some(Vec::new()));
    // cut short anywhere, the playlists too: none
    for cut in 0..good.len() {
        assert_eq!(tracks(&good[..cut]), None, "cut at {cut}");
    }
    // a count damaged up or down
    for n in [1u32, 3, 0x7fff_ffff, u32::MAX] {
        let mut d = good.clone();
        let at = d.windows(4).position(|w| w == b"mhlt").unwrap();
        d[at + 8..at + 12].copy_from_slice(&n.to_le_bytes());
        assert_eq!(tracks(&d), None, "count {n}");
    }
    // a path longer than the firmware's buffer
    let long = format!(":iPod_Control:Music:F00:{}.m4a", "x".repeat(300));
    assert_eq!(tracks(&itunesdb(&[t(&long, 1)])), None);
    // not an iTunesDB
    assert_eq!(tracks(b""), None);
    assert_eq!(tracks(b"mhbd"), None);
}

/// Every record's lengths and counts damaged, one at a time: no panic, no
/// endless walk, in either file
#[test]
fn damaged_fields_anywhere() {
    let db = itunesdb(&[t(":iPod_Control:Music:F00:A.m4a", 1), t(":iPod_Control:Music:F00:B.m4a", 2)]);
    let adb = artworkdb(&[mhii(1, 7, &[small(1028, 100, 0), small(1029, 200, 0), menu(0)]), mhii(2, 0, &[small(1029, 200, 0)])]);
    for good in [&db, &adb] {
        let starts: Vec<usize> = (0..good.len() - 4).filter(|&i| good[i..i + 2] == *b"mh").collect();
        assert!(starts.len() > 8);
        for &s in &starts {
            for off in [4usize, 8, 12, 16, 20, 24, 28, 32, 34] {
                for bad in [0u32, 1, 3, 35, 0x7fff_ffff, 0xffff_ffff] {
                    let mut d = good.clone();
                    if s + off + 4 > d.len() {
                        continue;
                    }
                    d[s + off..s + off + 4].copy_from_slice(&bad.to_le_bytes());
                    let _ = tracks(&d);
                    let _ = images(&d, VIDEO, &mut big);
                    let _ = images(&d, PHOTO, &mut big);
                }
            }
        }
    }
    // ArtworkDB cut short: the images after the cut wait, those before don't
    let whole = count(&db, Some(&adb), VIDEO, &mut big);
    assert_eq!(whole.waiting, 0);
    for cut in 0..adb.len() {
        let s = count(&db, Some(&adb[..cut]), VIDEO, &mut big);
        assert!(s.waiting >= whole.waiting && s.waiting + s.with_cover == 2, "cut at {cut}");
    }
}

#[test]
fn the_firmwares_path_hash() {
    // FNV-1a 64 of the lower-case path, a doubled separator once
    let fnv = |s: &str| s.bytes().fold(0xcbf2_9ce4_8422_2325u64, |h, c| (h ^ c as u64).wrapping_mul(0x100_0000_01b3));
    assert_eq!(path_hash("/iPod_Control/Music/F07/CWZV.m4a"), fnv("/ipod_control/music/f07/cwzv.m4a"));
    assert_eq!(path_hash("/Music//Sub/A.MP3"), fnv("/music/sub/a.mp3"));
    assert_eq!(path_hash(""), 0xcbf2_9ce4_8422_2325);
    let db = itunesdb(&[t(":iPod_Control:Music:F07:CWZV.m4a", 1)]);
    assert_eq!(tracks(&db).unwrap()[0].path, Some(fnv("/ipod_control/music/f07/cwzv.m4a")));
}

// ---------------------------------------------------------------- the songs'
// record and the app's covers

/// covers.dat (version 3) of `n` albums
fn covers_dat(n: u32) -> Vec<u8> {
    let mut d = vec![0u8; 32 + 32 * n as usize];
    d[0..4].copy_from_slice(&0x5643_4252u32.to_le_bytes());
    d[4..8].copy_from_slice(&3u32.to_le_bytes());
    d[8..12].copy_from_slice(&n.to_le_bytes());
    for (i, b) in d[32..].iter_mut().enumerate() {
        *b = i as u8;
    }
    d
}

/// A song's record: path hash, its picture's size and sums, its folder
/// image's stamp, its word
struct R {
    path: u64,
    pic_size: u32,
    source: u32,
    crc: u32,
    adler: u32,
    word: u32,
}

const PNG: u32 = 1 << 20;
const PROGRESSIVE: u32 = 2 << 20;
const UNREADABLE: u32 = 3 << 20;

/// covers_songs.dat (version 2) bound to `covers`
fn songs_dat(records: &[R], covers: &[u8]) -> Vec<u8> {
    let mut body = Vec::new();
    for r in records {
        for v in [r.path as u32, (r.path >> 32) as u32, 1000, 0, 10, r.pic_size, r.source, r.crc, r.adler, r.word, 0, 0] {
            body.extend_from_slice(&v.to_le_bytes());
        }
    }
    let mut d = Vec::new();
    let sum = crate::covers::index_hash(&body, crate::covers::FNV_SEED);
    for v in [0x5343_4252, 2, records.len() as u32, 0, 0, crate::covers::covers_sum_of(covers), sum, 0, 1, 0, 0, 0, 0, 0] {
        d.extend_from_slice(&v.to_le_bytes());
    }
    d.extend_from_slice(&body);
    d
}

#[test]
fn pictures_only_the_apps_covers_mend() {
    let covers = covers_dat(3);
    let r = |path, pic_size, crc, word| R { path, pic_size, source: 0, crc, adler: 7, word };
    let records = [
        r(1, 5000, 11, PROGRESSIVE),
        // the same picture in another song of the album
        r(2, 5000, 11, PROGRESSIVE),
        // a PNG in a song: never summed
        r(3, 0, 0, PNG),
        r(4, 0, 0, PNG),
        // a PNG beside its songs, by its stamp
        R { path: 5, pic_size: 0, source: 99, crc: 0, adler: 0, word: PNG },
        R { path: 6, pic_size: 0, source: 99, crc: 0, adler: 0, word: PNG },
        // not for its format
        r(7, 4000, 12, UNREADABLE),
        // shown
        r(8, 4000, 13, 5),
        // changed since
        r(9, 4000, 14, PROGRESSIVE | 0x40 << 24),
        // a synced song's
        r(10, 4000, 15, PROGRESSIVE),
    ];
    let synced: HashSet<u64> = [10].into();
    let d = songs_dat(&records, &covers);
    assert_eq!(cant_show(&d, Some(&covers), &synced, None), 4);
    // the app's covers have the progressive one; and with them waiting, the
    // firmware looks again at every PNG
    let inbox: HashSet<(u32, u32, u32)> = [(5000, 11, 7)].into();
    assert_eq!(cant_show(&d, Some(&covers), &synced, Some(&inbox)), 0);
    let inbox: HashSet<(u32, u32, u32)> = [(1, 2, 3)].into();
    assert_eq!(cant_show(&d, Some(&covers), &synced, Some(&inbox)), 1);
    // a record that doesn't go with covers.dat isn't taken
    assert_eq!(cant_show(&d, Some(&covers_dat(4)), &synced, None), 0);
    assert_eq!(cant_show(&d, None, &synced, None), 0);
    // damaged or cut short
    for cut in 0..d.len() {
        assert_eq!(cant_show(&d[..cut], Some(&covers), &synced, None), 0);
    }
    let mut bad = d.clone();
    bad[56] ^= 1;
    assert_eq!(cant_show(&bad, Some(&covers), &synced, None), 0);
}

#[test]
fn pictures_the_ipod_cant_read_each_once() {
    let covers = covers_dat(3);
    let r = |path, pic_size, source, crc, word| R { path, pic_size, source, crc, adler: 7, word };
    let records = [
        r(1, 4000, 0, 12, UNREADABLE),
        // the same picture in another song: once
        r(2, 4000, 0, 12, UNREADABLE),
        // a folder's image, of two songs
        r(3, 0, 77, 0, UNREADABLE),
        r(4, 0, 77, 0, UNREADABLE),
        // a song's own, never summed
        r(5, 0, 0, 0, UNREADABLE),
        // not shown for its format: the other count's
        r(6, 5000, 0, 11, PROGRESSIVE),
        // changed since, or a synced song's
        r(9, 4000, 0, 14, UNREADABLE | 0x40 << 24),
        r(10, 4000, 0, 15, UNREADABLE),
    ];
    let synced: HashSet<u64> = [10].into();
    let d = songs_dat(&records, &covers);
    assert_eq!(unreadable(&d, Some(&covers), &synced, None), [(1, 0), (3, 77), (5, 0)]);
    assert_eq!(cant_show(&d, Some(&covers), &synced, None), 1);
    // a record that doesn't go with covers.dat: none
    assert_eq!(unreadable(&d, Some(&covers_dat(4)), &synced, None), []);

    // on a volume: each by a song the walk found, a song gone left out
    let stop = AtomicBool::new(false);
    let root = scratch("unreadable");
    put(&root, "Music/A/01.mp3", b"ID3");
    put(&root, "Music/A/02.mp3", b"ID3");
    let h = |p: &str| path_hash(p);
    let records = [r(h("/Music/A/01.mp3"), 0, 77, 0, UNREADABLE), r(h("/Music/A/02.mp3"), 0, 0, 0, UNREADABLE), r(h("/Music/Gone.mp3"), 0, 0, 0, UNREADABLE)];
    put(&root, COVERS_INDEX, &covers);
    put(&root, COVERS_SONGS, &songs_dat(&records, &covers));
    let st = read_as(&root, Some(Model::Video), &stop).unwrap();
    assert_eq!(
        st.unreadable,
        [Picture { song: "/Music/A/01.mp3".into(), folder: true }, Picture { song: "/Music/A/02.mp3".into(), folder: false }]
    );
    fs::remove_dir_all(&root).unwrap();
}

#[test]
fn synced_songs_titles() {
    let db = itunesdb(&[t(":iPod_Control:Music:F00:X.mp3", 0), T { path: None, ..t("", 0) }]);
    let n = named(&db).unwrap();
    assert_eq!(
        n,
        [Named { path: path_hash("/iPod_Control/Music/F00/X.mp3"), title: "Title".into(), artist: String::new(), album: "Album".into(), bytes: 0 }]
    );
    // not read whole: none
    assert_eq!(named(&db[..db.len() - 10]), None);
}

#[test]
fn covers_dat_of_either_version_of_its_layout() {
    // version 4, which firmware with slides of 128 and 88 writes at its first
    // making, has version 3's header and entries: the songs' record bound
    // to them is taken alike; one of another version isn't
    let covers = covers_dat(3);
    let records = [R { path: 1, pic_size: 5000, source: 0, crc: 11, adler: 7, word: PROGRESSIVE }];
    let d = songs_dat(&records, &covers);
    for (version, n) in [(3u32, 1), (4, 1), (2, 0), (5, 0)] {
        let mut c = covers.clone();
        c[4..8].copy_from_slice(&version.to_le_bytes());
        assert_eq!(cant_show(&d, Some(&c), &HashSet::new(), None), n, "version {version}");
    }
}

#[test]
fn the_apps_covers_file_as_the_firmware_takes_it() {
    let e = |size, quick, crc| crate::covers::inbox::Entry { size, quick, crc, adler: 9, blocks: vec![1; 64], colour: 0 };
    let built = crate::covers::inbox::build(vec![e(100, 1, 2), e(200, 3, 4)], 240, "test");
    let sums = inbox_sums(&built.bytes).unwrap();
    assert_eq!(sums, [(100, 2, 9), (200, 4, 9)].into());
    for at in [0usize, 4, 20, 24, 40, 64, 70] {
        let mut d = built.bytes.clone();
        d[at] ^= 0x10;
        assert_eq!(inbox_sums(&d), None, "byte {at}");
    }
    for cut in 0..built.bytes.len() {
        assert_eq!(inbox_sums(&built.bytes[..cut]), None);
    }
}

#[test]
fn the_description_lists_the_menu_frame() {
    let list = |inner: &str| format!("<?xml version=\"1.0\"?><plist><dict><key>ImageSpecifications</key><array><dict><key>1024</key></dict></array><key>AlbumArt</key><array>{inner}</array></dict></plist>");
    assert!(lists_menu_frame(None));
    assert!(lists_menu_frame(Some(list("<key>1028</key><dict/><key>1024</key><dict/>").as_bytes())));
    assert!(!lists_menu_frame(Some(list("<key>1028</key><dict/><key>1029</key><dict/>").as_bytes())));
    assert!(!lists_menu_frame(Some(b"bplist00")));
}

// ---------------------------------------------------------------- volumes

/// a folder of its own for a test, empty
fn scratch(name: &str) -> PathBuf {
    let d = std::env::temp_dir().join(format!("rw-core-covers-state-{}-{name}", std::process::id()));
    let _ = fs::remove_dir_all(&d);
    fs::create_dir_all(d.join(".rockbox")).unwrap();
    fs::create_dir_all(d.join("iPod_Control/iTunes")).unwrap();
    d
}

fn put(root: &Path, rel: &str, bytes: &[u8]) {
    let p = root.join(rel);
    fs::create_dir_all(p.parent().unwrap()).unwrap();
    fs::write(p, bytes).unwrap();
}

#[test]
fn a_volume_read_whole() {
    let stop = AtomicBool::new(false);
    let root = scratch("volume");
    // never synced, nothing beside: no song at all
    let st = read_as(&root, Some(Model::Video), &stop).unwrap();
    assert_eq!((st.status, st.sideloaded), (Some(Status::Empty), 0));
    put(&root, "Music/Album/01.mp3", b"ID3");
    put(&root, "iPod_Control/Music/F00/X.mp3", b"ID3");
    let st = read_as(&root, Some(Model::Video), &stop).unwrap();
    assert_eq!((st.status, st.sideloaded, st.songs.as_slice()), (Some(Status::AllFine), 1, &["/Music/Album/01.mp3".to_string()][..]));
    put(&root, ITUNESDB, &itunesdb(&[t(":iPod_Control:Music:F00:X.mp3", 1), t(":iPod_Control:Music:F00:Y.mp3", 2)]));
    put(&root, ARTWORKDB, &artworkdb(&[mhii(1, 0, &[small(1029, 200, 0), menu(0)]), mhii(2, 0, &[small(1029, 200, 80000), menu(153600)])]));
    // the frames' files: the second image's not written yet
    let f = fs::File::create(root.join("iPod_Control/Artwork/F1029_1.ithmb")).unwrap();
    f.set_len(80000).unwrap();
    let f = fs::File::create(root.join("iPod_Control/Artwork/F1024_1.ithmb")).unwrap();
    f.set_len(2 * 153600).unwrap();
    assert_eq!(read_as(&root, Some(Model::Video), &stop).unwrap().status, Some(Status::Waiting { n: 1 }));
    // the frames' files are watched: one that grows is a change
    let was = stamps(&root).unwrap();
    assert!(was.iter().any(|(n, _, _)| n == "iPod_Control/Artwork/F1029_1.ithmb"), "{was:?}");
    fs::File::options().write(true).open(root.join("iPod_Control/Artwork/F1029_1.ithmb")).unwrap().set_len(160000).unwrap();
    assert_ne!(stamps(&root).unwrap(), was);
    assert_eq!(read_as(&root, Some(Model::Video), &stop).unwrap().status, Some(Status::AllFine));
    // a reading asked to stop ends with nothing
    assert_eq!(read_as(&root, Some(Model::Video), &AtomicBool::new(true)).unwrap_err().kind(), std::io::ErrorKind::Interrupted);
    // Rebuild: the artwork aside, none since
    fs::rename(root.join("iPod_Control/Artwork"), root.join("iPod_Control/Artwork.set-aside")).unwrap();
    assert_eq!(read_as(&root, Some(Model::Video), &stop).unwrap().status, Some(Status::AwaitingSync));
    // a sync brought the first one only, its menu frame too
    put(&root, ARTWORKDB, &artworkdb(&[mhii(1, 0, &[small(1029, 200, 0), menu(0)])]));
    fs::File::create(root.join("iPod_Control/Artwork/F1029_1.ithmb")).unwrap().set_len(80000).unwrap();
    fs::File::create(root.join("iPod_Control/Artwork/F1024_1.ithmb")).unwrap().set_len(153600).unwrap();
    assert_eq!(read_as(&root, Some(Model::Video), &stop).unwrap().status, Some(Status::Waiting { n: 1 }));
    // the second sync wrote the other without the menu's frame
    put(&root, ARTWORKDB, &artworkdb(&[mhii(1, 0, &[small(1029, 200, 0), menu(0)]), mhii(2, 0, &[small(1029, 200, 80000)])]));
    fs::File::options().write(true).open(root.join("iPod_Control/Artwork/F1029_1.ithmb")).unwrap().set_len(160000).unwrap();
    assert_eq!(read_as(&root, Some(Model::Video), &stop).unwrap().status, Some(Status::Blurry));
    // the photo has no such frame; nor a Video whose description doesn't list it
    assert_eq!(read_as(&root, Some(Model::Photo), &stop).unwrap().status, Some(Status::AllFine));
    put(&root, SYSINFO_EXTENDED, b"<?xml version=\"1.0\"?><plist><dict><key>AlbumArt</key><array><key>1028</key></array></dict></plist>");
    assert_eq!(read_as(&root, Some(Model::Video), &stop).unwrap().status, Some(Status::AllFine));
    // an iTunesDB cut short: no line, the songs beside still counted
    let db = fs::read(root.join(ITUNESDB)).unwrap();
    put(&root, ITUNESDB, &db[..db.len() - 10]);
    let st = read_as(&root, Some(Model::Video), &stop).unwrap();
    assert_eq!((st.status, st.sideloaded), (None, 1));
    fs::remove_dir_all(&root).unwrap();
}

#[test]
fn a_volume_that_cant_be_read() {
    let stop = AtomicBool::new(false);
    // gone
    let root = std::env::temp_dir().join(format!("rw-core-covers-state-{}-gone", std::process::id()));
    let _ = fs::remove_dir_all(&root);
    assert!(read_as(&root, Some(Model::Video), &stop).is_err());
    // a folder where ArtworkDB is: none
    let root = scratch("odd");
    put(&root, ITUNESDB, &itunesdb(&[t(":iPod_Control:Music:F00:X.mp3", 1)]));
    fs::create_dir_all(root.join(ARTWORKDB)).unwrap();
    assert_eq!(read_as(&root, Some(Model::Video), &stop).unwrap().status, Some(Status::Waiting { n: 1 }));
    #[cfg(unix)]
    {
        // a link where iTunesDB is: none, as the firmware has no links
        let real = root.join("real");
        fs::rename(root.join(ITUNESDB), &real).unwrap();
        std::os::unix::fs::symlink(&real, root.join(ITUNESDB)).unwrap();
        assert_eq!(read_as(&root, Some(Model::Video), &stop).unwrap().status, Some(Status::Empty));
        fs::remove_file(root.join(ITUNESDB)).unwrap();
        fs::rename(&real, root.join(ITUNESDB)).unwrap();
        // refused: an error, not a count (root reads anything)
        use std::os::unix::fs::PermissionsExt;
        fs::set_permissions(root.join(ITUNESDB), fs::Permissions::from_mode(0o000)).unwrap();
        if fs::read(root.join(ITUNESDB)).is_err() {
            assert!(read_as(&root, Some(Model::Video), &stop).is_err());
        }
        fs::set_permissions(root.join(ITUNESDB), fs::Permissions::from_mode(0o644)).unwrap();
    }
    fs::remove_dir_all(&root).unwrap();
}

/// The owner's copies (rebuild-long/): `RW_COVERS_COPIES=<that folder>
/// cargo test -p rw-core -- --ignored owners_copies`. Each copy's iTunesDB
/// and ArtworkDB in a folder standing for the iPod photo, its ithmb files
/// made at the sizes its artwork-listing.txt gives (sparse, no frames)
#[test]
#[ignore]
fn owners_copies() {
    let Some(dir) = std::env::var_os("RW_COVERS_COPIES").map(PathBuf::from) else {
        panic!("RW_COVERS_COPIES isn't set");
    };
    let stop = AtomicBool::new(false);
    for (copy, waiting) in [("ipod-copy", 5677), ("ipod-copy-sync2", 0)] {
        let src = dir.join(copy);
        let root = scratch(copy);
        fs::copy(src.join("iTunesDB"), root.join(ITUNESDB)).unwrap();
        fs::create_dir_all(root.join("iPod_Control/Artwork")).unwrap();
        fs::copy(src.join("ArtworkDB"), root.join(ARTWORKDB)).unwrap();
        let listing = fs::read_to_string(src.join("artwork-listing.txt")).unwrap();
        for line in listing.lines() {
            let f: Vec<&str> = line.split_whitespace().collect();
            if let Some(name) = f.last().filter(|n| n.ends_with(".ithmb")) {
                let size: u64 = f[4].parse().unwrap();
                fs::File::create(root.join("iPod_Control/Artwork").join(name)).unwrap().set_len(size).unwrap();
            }
        }
        for extra in ["covers_songs.dat", "covers.dat"] {
            if src.join(extra).exists() {
                fs::copy(src.join(extra), root.join(".rockbox").join(extra)).unwrap();
            }
        }
        let db = fs::read(root.join(ITUNESDB)).unwrap();
        let t = tracks(&db).expect("read whole");
        let adb = fs::read(root.join(ARTWORKDB)).unwrap();
        let mut ithmb = |f: u32, n: u32| fs::metadata(root.join(format!("iPod_Control/Artwork/F{f}_{n}.ithmb"))).map_or(0, |m| m.len());
        let imgs = images(&adb, Screen::of(Some(Model::Photo)), &mut ithmb).unwrap();
        let s = synced(&t, Some(&imgs));
        eprintln!("{copy}: {} tracks, {:?}, {} images", t.len(), s, imgs.by_id.len());
        assert_eq!(s.waiting, waiting, "{copy}");
        let st = read_as(&root, Some(Model::Photo), &stop).unwrap();
        eprintln!("{copy}: {st:?}");
        if waiting > 0 {
            assert_eq!(st.status, Some(Status::Waiting { n: waiting }));
        }
        // the firmware's own record names the synced songs it made by the
        // same hashes as the paths of iTunesDB
        if let Ok(d) = fs::read(root.join(COVERS_SONGS)) {
            let paths: HashSet<u64> = t.iter().filter_map(|t| t.path).collect();
            let count = le32(&d, 8) as usize;
            assert!(count > 0);
            let named = (0..count).filter(|k| paths.contains(&(le32(&d, 56 + 48 * k) as u64 | (le32(&d, 60 + 48 * k) as u64) << 32))).count();
            eprintln!("{copy}: covers_songs.dat {count} songs, {named} of them synced paths");
            assert_eq!(named, count);
        }
        fs::remove_dir_all(&root).unwrap();
    }
}
