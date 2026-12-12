//! What Options' Covers card says of the iPod connected: one line, from its
//! volume, read when it's connected and again when its files change. No
//! song's file is read: iPod_Control's iTunesDB and ArtworkDB, the folder
//! Rebuild Synced Covers sets aside, the frames' files by their sizes, the
//! firmware's record of the covers it made (.rockbox/covers_songs.dat), the
//! app's own covers waiting for the iPod (covers_inbox.dat), the list of the
//! songs outside Finder's folder that Make Covers walks, and on the Video
//! its description (SysInfoExtended).
//!
//! The count of covers that haven't synced is the firmware's (RockWheel
//! 2.2.0, apps/itunesdb.c art_waiting()), so the card and the iPod give the
//! same number: a synced song (a track with a path) whose iTunesDB record
//! links a cover, by the image's id at 352 or, in older records, by its own
//! dbid where the artwork count at 0x7c isn't 0, and whose image ArtworkDB
//! hasn't, or has without a frame read_image() takes: a small RGB565 frame
//! of a shape a cover has, all of it in its F<format>_<file>.ithmb. The
//! walks are the firmware's (apps/mh_walk.h), over the whole file in memory.
//!
//! An iTunesDB not read whole (cut short, a count or a path that doesn't
//! hold) gives no line rather than a guessed count; so does a read that
//! fails, or files that change under it (a sync going on, the iPod gone).
//! An ArtworkDB is read as the firmware reads it, to the cut: the images
//! after it are to come.

use crate::model::Model;
use std::collections::{HashMap, HashSet};
use std::io::{self, Read};
use std::path::Path;
use std::sync::atomic::AtomicBool;
use std::time::SystemTime;

pub const ITUNESDB: &str = "iPod_Control/iTunes/iTunesDB";
pub const ARTWORKDB: &str = "iPod_Control/Artwork/ArtworkDB";
const ARTWORK_DIR: &str = "iPod_Control/Artwork";
/// synced_covers.c ASIDE_DB: Rebuild Synced Covers' folder, until a sync
/// brings a cover
pub const ASIDE_DB: &str = "iPod_Control/Artwork.set-aside/ArtworkDB";
pub const COVERS_SONGS: &str = ".rockbox/covers_songs.dat";
pub const COVERS_INDEX: &str = ".rockbox/covers.dat";
pub const SYSINFO_EXTENDED: &str = crate::sysinfo::SYSINFO_EXTENDED;
/// The files whose change asks for another reading, besides the frames'
/// files (stamps()) and the songs outside Finder's folder: the window
/// compares their sizes and times
pub const WATCHED: [&str; 7] = [
    ITUNESDB,
    ARTWORKDB,
    ASIDE_DB,
    COVERS_SONGS,
    COVERS_INDEX,
    ".rockbox/covers_inbox.dat",
    SYSINFO_EXTENDED,
];
/// Larger than any real one (iTunesDB is about 2 KB a song, ArtworkDB less)
const MAX_FILE: u64 = 256 << 20;

/// The card's line: the first of these that holds, in this order
#[derive(Debug, Clone, Copy, PartialEq, Eq, serde::Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Status {
    /// Rebuild Synced Covers set the artwork aside, and no sync has brought
    /// a cover since
    AwaitingSync,
    /// synced songs whose covers the computer hasn't written yet
    Waiting { n: usize },
    /// pictures of songs outside Finder's folder the iPod can't show itself
    /// (PNG, progressive JPEG), which the app's covers don't have yet
    CantShow { n: usize },
    /// synced songs of music the computer has no artwork for
    NoArtwork { n: usize },
    /// the Video: synced covers without the main menu's frame, which the
    /// computer writes once its description lists it
    Blurry,
    AllFine,
    /// no song at all
    Empty,
}

/// What the card is told, and the damaged files' report (logs/report.rs)
#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize)]
pub struct CoversState {
    /// None: the library couldn't be read as a whole
    pub status: Option<Status>,
    /// the songs outside Finder's folder, which Make Covers makes covers of
    pub sideloaded: usize,
    /// their pictures the iPod can't show for their format, as
    /// Status::CantShow counts them, whichever line the card shows
    pub cant_show: usize,
    /// their pictures the iPod couldn't read at all (damaged, or a kind it
    /// doesn't decode), each once, by a song it was found for
    pub unreadable: Vec<Picture>,
    /// those songs' paths from the volume's root ("/Music/A/b.mp3"), as
    /// this reading's walk found them
    #[serde(skip)]
    pub songs: std::sync::Arc<Vec<String>>,
}

/// A picture the iPod couldn't read
#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize)]
pub struct Picture {
    /// the song's path from the volume's root
    pub song: String,
    /// its folder's image (cover.jpg and the like), not the song's own
    pub folder: bool,
}

/// The synced songs, as the firmware counts them
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub struct Synced {
    /// tracks with a path
    pub songs: usize,
    /// of them, linking a cover ArtworkDB hasn't (art_waiting())
    pub waiting: usize,
    /// linking one it has
    pub with_cover: usize,
    /// music linking none
    pub no_artwork: usize,
    /// with a cover without the main menu's frame (counted on the Video)
    pub soft: usize,
}

// ---------------------------------------------------------------- the walks

/// The firmware's reads (itunesdb.c db_get()): `len` bytes at `pos`, all in
/// the file, at most a cache's worth; none at a negative place
struct Bytes<'a>(&'a [u8]);

/// db_fill()'s most: CACHE_SIZE - READ_ALIGN
const GET_MAX: usize = 65536 - 2048;
/// mh_walk.h MH_FILE_END: the first record's parent
const FILE_END: i64 = 0x7fff_ffff;
/// itunesdb.c COUNT_MAX
const COUNT_MAX: u32 = 1 << 20;

impl Bytes<'_> {
    fn get(&self, pos: i64, len: usize) -> Option<&[u8]> {
        if pos < 0 || len > GET_MAX || pos > FILE_END - len as i64 {
            return None;
        }
        let pos = pos as usize;
        self.0.get(pos..pos + len)
    }

    fn record(&self, pos: i64, tag: &[u8; 4], len: usize) -> Option<&[u8]> {
        self.get(pos, len).filter(|p| &p[..4] == tag)
    }
}

fn le16(p: &[u8], at: usize) -> u32 {
    u16::from_le_bytes([p[at], p[at + 1]]) as u32
}

fn le32(p: &[u8], at: usize) -> u32 {
    u32::from_le_bytes([p[at], p[at + 1], p[at + 2], p[at + 3]])
}

/// mh_walk.h next_record(): -1 unless `len` on from `pos` is further on and
/// no further than `end`
fn next_record(pos: i64, len: u32, end: i64) -> i64 {
    if pos < 0 || end < 0 || pos > end {
        return -1;
    }
    if len.wrapping_sub(1) < (end - pos) as u32 {
        pos + len as i64
    } else {
        -1
    }
}

/// mh_walk.h record_end(): by its total length within `end`, its header
/// within that
fn record_end(pos: i64, p: &[u8], end: i64) -> i64 {
    let next = next_record(pos, le32(p, 8), end);
    if next_record(pos, le32(p, 4), next) < 0 {
        -1
    } else {
        next
    }
}

// ---------------------------------------------------------------- iTunesDB

/// A track's cover, as its record links it
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Link {
    None,
    /// the image's id (mhit+352)
    Image(u32),
    /// an older record's: the image names the track by its dbid
    Song(u64),
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Track {
    /// itunesdb_path_hash() of its path, None without one
    pub path: Option<u64>,
    pub link: Link,
    /// not a video, podcast or audiobook: the music the computer's library
    /// holds
    pub music: bool,
}

/// itunesdb.c media types
const MEDIA_SPOKEN: u32 = 0x04 | 0x08;
const MEDIA_VIDEO: u32 = 0x02 | 0x20 | 0x40;
/// the path's room (MAX_PATH), less its nil
const PATH_MAX: usize = 259;

/// The tracks of an iTunesDB as the firmware's import reads them
/// (itunesdb_load_tracks(), read_tracks(), read_track()); None unless its
/// list of tracks is read whole: every track listed, the list ending where
/// its section does, every path whole (db.complete)
pub fn tracks(data: &[u8]) -> Option<Vec<Track>> {
    walk(data, track)
}

/// The list of tracks walked as tracks() walks it, `each` taking a track's
/// record at a place, to its end; None as for tracks(), or where `each`
/// gives None
fn walk<T>(data: &[u8], mut each: impl FnMut(&Bytes, i64, i64) -> Option<T>) -> Option<Vec<T>> {
    let b = Bytes(data);
    let p = b.record(0, b"mhbd", 24)?;
    // all of it in the file: one cut short, as a sync writes it or a copy
    // left it, isn't taken, where the firmware would read on to the cut
    let end = record_end(0, p, FILE_END);
    if end < 0 || end > data.len() as i64 {
        return None;
    }
    let mut pos = next_record(0, le32(p, 4), end);
    let sections = le32(p, 20) as i32;
    let (mut list, mut list_end) = (-1i64, -1i64);
    for _ in 0..sections.max(0) {
        let Some(p) = b.record(pos, b"mhsd", 16) else { break };
        let next = record_end(pos, p, end);
        if next < 0 {
            break;
        }
        if le32(p, 12) == 1 {
            list = next_record(pos, le32(p, 4), next);
            list_end = next;
        }
        pos = next;
    }
    let p = b.record(list, b"mhlt", 12)?;
    let listed = le32(p, 8);
    if listed > COUNT_MAX {
        return None;
    }
    let mut pos = next_record(list, le32(p, 4), list_end);
    // a damaged count reserves no more than the file could hold
    let mut out = Vec::with_capacity((listed as usize).min(data.len() / 12));
    for _ in 0..listed {
        let Some(p) = b.record(pos, b"mhit", 12) else { break };
        let next = record_end(pos, p, list_end);
        if next < 0 {
            break;
        }
        out.push(each(&b, pos, next)?);
        pos = next;
    }
    (out.len() == listed as usize && pos == list_end).then_some(out)
}

/// A synced song as the damaged files' report names it
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Named {
    /// path_hash() of its path
    pub path: u64,
    pub title: String,
    pub artist: String,
    pub album: String,
    /// its file's size, as the record has it
    pub bytes: u64,
}

/// The tracks with a path, with their titles, artists and albums (mhod 1,
/// 4, 3); None as for tracks()
pub fn named(data: &[u8]) -> Option<Vec<Named>> {
    let all = walk(data, |b, pos, end| {
        let Some(p) = b.record(pos, b"mhit", 12) else { return Some(None) };
        let header = le32(p, 4);
        let Some(p) = b.get(pos, header.min(356) as usize).filter(|_| header >= 0x9c) else { return Some(None) };
        let mut n = Named { path: 0, title: String::new(), artist: String::new(), album: String::new(), bytes: le32(p, 36) as u64 };
        let mut path = None;
        let mut child = next_record(pos, header, end);
        for _ in 0..(le32(p, 12) as i32).max(0) {
            let Some(m) = b.record(child, b"mhod", 16) else { break };
            let next = record_end(child, m, end);
            if next < 0 {
                break;
            }
            match le32(m, 12) {
                1 => n.title = mhod_text(b, child).unwrap_or_default(),
                2 if path.is_none() => path = Some(path_hash(&mhod_path(b, child)?)),
                3 => n.album = mhod_text(b, child).unwrap_or_default(),
                4 => n.artist = mhod_text(b, child).unwrap_or_default(),
                _ => {}
            }
            child = next;
        }
        Some(path.map(|h| Named { path: h, ..n }))
    })?;
    Some(all.into_iter().flatten().collect())
}

/// A string mhod's text (a title's, an artist's), at most 1024 UTF-16
/// units of it
fn mhod_text(b: &Bytes, pos: i64) -> Option<String> {
    let p = b.record(pos, b"mhod", 40)?;
    let total = le32(p, 8);
    let all = if total > 40 { le32(p, 28).min(total - 40) } else { 0 } as usize / 2;
    let raw = b.get(pos + 40, all.min(1024) * 2)?;
    let units: Vec<u16> = raw.as_chunks::<2>().0.iter().map(|c| u16::from_le_bytes(*c)).collect();
    Some(char::decode_utf16(units).map(|c| c.unwrap_or('\u{fffd}')).filter(|c| *c != '\0').collect())
}

/// One track's record; None for a path that isn't whole (db.paths_lost)
fn track(b: &Bytes, pos: i64, end: i64) -> Option<Track> {
    let none = Track { path: None, link: Link::None, music: true };
    let Some(p) = b.record(pos, b"mhit", 12) else { return Some(none) };
    let header = le32(p, 4);
    let Some(p) = b.get(pos, header.min(356) as usize).filter(|_| header >= 0x9c) else { return Some(none) };
    let mhods = le32(p, 12) as i32;
    let media = if header >= 212 { le32(p, 208) & 0xff } else { 0 };
    let link = if header >= 356 && le32(p, 352) != 0 {
        Link::Image(le32(p, 352))
    } else if le16(p, 0x7c) != 0 {
        Link::Song(le32(p, 0x70) as u64 | (le32(p, 0x74) as u64) << 32)
    } else {
        Link::None
    };
    let mut t = Track { path: None, link, music: media & (MEDIA_SPOKEN | MEDIA_VIDEO) == 0 };
    let mut child = next_record(pos, header, end);
    for _ in 0..mhods.max(0) {
        let Some(p) = b.record(child, b"mhod", 16) else { break };
        let next = record_end(child, p, end);
        if next < 0 {
            break;
        }
        if le32(p, 12) == 2 && t.path.is_none() {
            t.path = Some(path_hash(&mhod_path(b, child)?));
        }
        child = next;
    }
    Some(t)
}

/// mhod_text(): the path in the mhod at `pos`, ':' as '/'; None unless all
/// of it fits the firmware's buffer
fn mhod_path(b: &Bytes, pos: i64) -> Option<String> {
    let p = b.record(pos, b"mhod", 40)?;
    let total = le32(p, 8);
    let all = if total > 40 { le32(p, 28).min(total - 40) } else { 0 } as usize / 2;
    if all > PATH_MAX {
        return None;
    }
    let raw = b.get(pos + 40, all * 2)?;
    let units = raw.as_chunks::<2>().0.iter().map(|c| u16::from_le_bytes(*c));
    // a half of a pair alone as the firmware's decoder takes it; a last
    // first half is left out, and the path isn't whole
    let mut s = String::new();
    let units: Vec<u16> = units.collect();
    if units.last().is_some_and(|u| (0xd800..0xdc00).contains(u)) {
        return None;
    }
    for c in char::decode_utf16(units) {
        s.push(c.unwrap_or('\u{fffd}'));
    }
    (!s.contains('\0') && s.len() <= PATH_MAX).then(|| s.replace(':', "/"))
}

/// itunesdb.c itunesdb_path_hash(): FNV-1a of the path, ASCII letters in
/// lower case as FAT takes them, a separator doubled taken once; the volume
/// isn't part of it ("/iPod_Control/Music/F07/CWZV.m4a")
pub fn path_hash(path: &str) -> u64 {
    let mut h: u64 = 0xcbf2_9ce4_8422_2325;
    let mut last = 0u8;
    for &c in path.as_bytes() {
        let doubled = c == b'/' && last == b'/';
        last = c;
        if doubled {
            continue;
        }
        h = (h ^ c.to_ascii_lowercase() as u64).wrapping_mul(0x0000_0100_0000_01b3);
    }
    h
}

// ---------------------------------------------------------------- ArtworkDB

/// The images ArtworkDB has, as read_images() takes them: each one a frame
/// of which read_image() takes, and whether it has the main menu's frame
#[derive(Debug, Default)]
pub struct Images {
    /// by id: with the menu's frame
    pub by_id: HashMap<u32, bool>,
    /// by the dbid of the track they name, for older records' links
    pub by_song: HashMap<u64, bool>,
}

/// The screen's sizes read_image() takes the large frames by
#[derive(Debug, Clone, Copy)]
pub struct Screen {
    lcd_width: u32,
    lcd_height: u32,
    /// the photo's turned frame, 1013, told by its format
    turned: Option<u32>,
    /// ITUNESDB_LARGE_REDUCED, the classic's: its 1060 frames of 320x320
    reduced: bool,
}

impl Screen {
    pub fn of(model: Option<Model>) -> Screen {
        match model {
            Some(Model::Photo) => Screen { lcd_width: 220, lcd_height: 176, turned: Some(1013), reduced: false },
            Some(Model::Classic) => Screen { lcd_width: 320, lcd_height: 240, turned: None, reduced: true },
            _ => Screen { lcd_width: 320, lcd_height: 240, turned: None, reduced: false },
        }
    }

    /// LARGE_TAKEN(): at most LARGE_PIXELS, or on the classic large_reduced():
    /// sides up to four thirds of ITUNESDB_LARGE_SIDE, each a multiple of 4
    fn large_taken(self, width: u32, height: u32) -> bool {
        let pixels = self.lcd_height * self.lcd_height;
        let side = self.lcd_height * 4 / 3;
        width.wrapping_mul(height) <= pixels
            || (self.reduced && width <= side && height <= side && width.is_multiple_of(4) && height.is_multiple_of(4))
    }
}

/// itunesdb.c FRAME_MAX: the largest covers' pixels
const FRAME_MAX: u32 = 200 * 200;
/// ART_FORMATS: the formats of frames an index takes
const ART_FORMATS: usize = 4;

/// What one reading of ArtworkDB keeps from image to image, as
/// write_art_index() clears it: the formats taken (art_hdr) and the large
/// frames' format and row (large_hdr)
#[derive(Default)]
struct Kept {
    formats: Vec<(u32, u32, u32)>,
    large: Option<(u32, u32)>,
}

impl Kept {
    /// art_format_of(): the format's slot, taken if new and there's room
    fn format_of(&mut self, format: u32, w: u32, h: u32) -> bool {
        if let Some(&(_, fw, fh)) = self.formats.iter().find(|f| f.0 == format) {
            return fw == w && fh == h;
        }
        if self.formats.len() == ART_FORMATS {
            return false;
        }
        self.formats.push((format, w, h));
        true
    }
}

/// The images of an ArtworkDB; `ithmb(format, file)` is the size of
/// F<format>_<file>.ithmb beside it, 0 for none. None where read_images()
/// fails (no image list, a count over COUNT_MAX): then no image is had.
pub fn images(data: &[u8], screen: Screen, ithmb: &mut dyn FnMut(u32, u32) -> u64) -> Option<Images> {
    let b = Bytes(data);
    let p = b.record(0, b"mhfd", 24)?;
    let end = record_end(0, p, FILE_END);
    let mut pos = next_record(0, le32(p, 4), end);
    let sections = le32(p, 20) as i32;
    for _ in 0..sections.max(0) {
        let p = b.record(pos, b"mhsd", 14)?;
        let next = record_end(pos, p, end);
        if next < 0 {
            return None;
        }
        let list = next_record(pos, le32(p, 4), next);
        if le16(p, 12) == 1 {
            if let Some(p) = b.record(list, b"mhli", 12) {
                let n = le32(p, 8);
                if n > COUNT_MAX {
                    return None;
                }
                let mut item = next_record(list, le32(p, 4), next);
                let mut kept = Kept::default();
                let mut out = Images::default();
                for _ in 0..n {
                    let Some(p) = b.record(item, b"mhii", 28) else { break };
                    let item_end = record_end(item, p, next);
                    if item_end < 0 {
                        break;
                    }
                    let song = le32(p, 20) as u64 | (le32(p, 24) as u64) << 32;
                    if let Some((id, large)) = image(&b, item, item_end, screen, &mut kept, ithmb) {
                        *out.by_id.entry(id).or_default() |= large;
                        if song != 0 {
                            *out.by_song.entry(song).or_default() |= large;
                        }
                    }
                    item = item_end;
                }
                return Some(out);
            }
        }
        pos = next;
    }
    None
}

#[derive(Clone, Copy, Default)]
struct Frame {
    format: u32,
    offset: u32,
    size: u32,
    width: u32,
    height: u32,
    file: u32,
    vpad: u32,
    hpad: u32,
}

/// read_image(): the image's id if a frame of it is taken, with whether it
/// has a large frame (the menu's)
fn image(b: &Bytes, pos: i64, end: i64, screen: Screen, kept: &mut Kept, ithmb: &mut dyn FnMut(u32, u32) -> u64) -> Option<(u32, bool)> {
    let p = b.record(pos, b"mhii", 52)?;
    let header = le32(p, 4);
    let children = le32(p, 12) as i32;
    let id = le32(p, 16);
    let mut frames: Vec<Frame> = Vec::with_capacity(8);
    let mut child = next_record(pos, header, end);
    let mut i = 0;
    while i < children && frames.len() < 8 {
        i += 1;
        let Some(p) = b.record(child, b"mhod", 14) else { break };
        let next = record_end(child, p, end);
        if next < 0 {
            break;
        }
        let mhni = if le16(p, 12) == 2 { next_record(child, le32(p, 4), next) } else { -1 };
        if let Some(p) = (mhni >= 0).then(|| b.record(mhni, b"mhni", 36)).flatten() {
            let mhni_end = record_end(mhni, p, next);
            let name_at = next_record(mhni, le32(p, 4), mhni_end);
            let f = Frame {
                format: le32(p, 16),
                offset: le32(p, 20),
                size: le32(p, 24),
                vpad: le16(p, 28),
                hpad: le16(p, 30),
                height: le16(p, 32),
                width: le16(p, 34),
                file: file_number(&artwork_name(b, name_at, mhni_end)),
            };
            if f.file > 0 {
                frames.push(f);
            }
        }
        child = next;
    }
    let in_file = |ithmb: &mut dyn FnMut(u32, u32) -> u64, f: &Frame| f.offset & 1 == 0 && f.offset as u64 + f.size as u64 <= ithmb(f.format, f.file);
    let (mut best, mut large) = (false, false);
    for f in &mut frames {
        let pitch = f.width.wrapping_add(f.hpad);
        let rows = f.height.wrapping_add(f.vpad);
        let turned = screen.turned == Some(f.format);
        if f.size > FRAME_MAX * 2 || turned {
            let width = f.width.wrapping_sub(f.hpad);
            let height = f.height.wrapping_sub(f.vpad);
            if !large
                && f.file <= 255
                && f.hpad < f.width
                && f.hpad <= 255
                && f.vpad < f.height
                && f.vpad <= 255
                && width >= 2
                && height >= 2
                && (!turned || width == height)
                && screen.large_taken(width, height)
                && pitch <= 2 * screen.lcd_width
                && f.size == pitch.wrapping_mul(rows).wrapping_mul(2)
                && kept.large.is_none_or(|(format, p)| format == f.format && p == pitch)
                && in_file(ithmb, f)
            {
                kept.large = Some((f.format, pitch));
                large = true;
                // the classic's whole frame that halves into the frame's
                // room is a format of the index, for its slides
                if screen.reduced && f.hpad == 0 && f.vpad == 0 && width % 2 == 0 && height % 2 == 0 && (width / 2) * (height / 2) <= FRAME_MAX {
                    kept.format_of(f.format, width, height);
                }
            }
            continue;
        }
        // a cover that isn't square, padded to the square frame
        if f.size != f.width.wrapping_mul(f.height).wrapping_mul(2) {
            let mut side = f.width.max(f.height);
            let bytes = |side: u32| side.wrapping_mul(side).wrapping_mul(2);
            while bytes(side) < f.size && side < 1024 {
                side += 1;
            }
            if bytes(side) == f.size {
                f.width = side;
                f.height = side;
            }
        }
        let pixels = f.width.wrapping_mul(f.height);
        if f.width < 2 || f.height < 2 || f.width > 2 * f.height || f.height > 2 * f.width {
            continue;
        }
        if f.size != pixels.wrapping_mul(2) || pixels > FRAME_MAX || !in_file(ithmb, f) || !kept.format_of(f.format, f.width, f.height) {
            continue;
        }
        best = true;
    }
    best.then_some((id, large))
}

/// read_artwork_name(): the name of an ithmb file in the mhod at `pos`,
/// within `end`, as the firmware's 48 bytes hold it; empty if it can't be
/// read
fn artwork_name(b: &Bytes, pos: i64, end: i64) -> Vec<u8> {
    let Some(p) = b.record(pos, b"mhod", 36) else { return Vec::new() };
    if record_end(pos, p, end) < 0 {
        return Vec::new();
    }
    let total = le32(p, 8);
    let len = if total > 36 { le32(p, 24).min(total - 36) } else { 0 } as usize;
    let mut name = if p[28] == 2 {
        let units = (len / 2).min(15);
        let Some(raw) = b.get(pos + 36, units * 2) else { return Vec::new() };
        let units = raw.as_chunks::<2>().0.iter().map(|c| u16::from_le_bytes(*c));
        char::decode_utf16(units).map(|c| c.unwrap_or('\u{fffd}')).collect::<String>().into_bytes()
    } else {
        let Some(raw) = b.get(pos + 36, len.min(47)) else { return Vec::new() };
        raw.to_vec()
    };
    // a C string
    if let Some(nil) = name.iter().position(|&c| c == 0) {
        name.truncate(nil);
    }
    name
}

/// The file's number after the name's last '_', as atoi() reads it
/// ("F1029_1.ithmb"); 0 for none
fn file_number(name: &[u8]) -> u32 {
    let Some(at) = name.iter().rposition(|&c| c == b'_') else { return 0 };
    let mut s = &name[at + 1..];
    while let [c, rest @ ..] = s {
        if !c.is_ascii_whitespace() && *c != 0x0b {
            break;
        }
        s = rest;
    }
    let negative = s.first() == Some(&b'-');
    if matches!(s.first(), Some(b'-' | b'+')) {
        s = &s[1..];
    }
    let mut n: i32 = 0;
    for &c in s.iter().take_while(|c| c.is_ascii_digit()) {
        n = n.wrapping_mul(10).wrapping_add((c - b'0') as i32);
    }
    (if negative { n.wrapping_neg() } else { n }) as u32
}

// ---------------------------------------------------------------- counting

/// The synced songs of `tracks`, against `images` (None: no image had)
pub fn synced(tracks: &[Track], images: Option<&Images>) -> Synced {
    let mut s = Synced::default();
    for t in tracks.iter().filter(|t| t.path.is_some()) {
        s.songs += 1;
        let found = match (t.link, images) {
            (Link::None, _) => {
                s.no_artwork += t.music as usize;
                continue;
            }
            (_, None) => None,
            // itunesdb.c ART_MISSING, which find_image() never finds
            (Link::Image(0xffff_fffe), _) => None,
            (Link::Image(id), Some(i)) => i.by_id.get(&id),
            (Link::Song(dbid), Some(i)) => i.by_song.get(&dbid),
        };
        match found {
            None => s.waiting += 1,
            Some(&large) => {
                s.with_cover += 1;
                s.soft += !large as usize;
            }
        }
    }
    s
}

/// The card's line, the first that holds: the artwork set aside and no
/// cover since, covers to come, pictures only the app can make, songs the
/// computer has no artwork for, the Video's soft menu covers (`menu_frame`:
/// its description lists the frame, so a sync after Rebuild writes it)
pub fn status(aside: bool, s: &Synced, cant_show: usize, sideloaded: usize, menu_frame: bool) -> Status {
    if aside && s.with_cover == 0 {
        Status::AwaitingSync
    } else if s.waiting > 0 {
        Status::Waiting { n: s.waiting }
    } else if cant_show > 0 {
        Status::CantShow { n: cant_show }
    } else if s.no_artwork > 0 {
        Status::NoArtwork { n: s.no_artwork }
    } else if menu_frame && s.soft > 0 {
        Status::Blurry
    } else if s.songs == 0 && sideloaded == 0 {
        Status::Empty
    } else {
        Status::AllFine
    }
}

// ---------------------------------------------------------------- the songs'
// record

/// itunesdb.h's enum itunesdb_cover_reason, a song's picture not shown
/// that the app's covers mend: a PNG, a progressive JPEG
const COVER_PNG: u32 = 1;
const COVER_PROGRESSIVE: u32 = 2;
/// another kind, damaged, or one that crashed or hung the decoder
const COVER_UNREADABLE: u32 = 3;
/// itunesdb.c SONG_STALE: its file changed since
const SONG_STALE: u32 = 0x40;

/// The pictures of songs outside Finder's folder the iPod didn't show for
/// their format at its last making (covers_songs.dat, as itunesdb.c
/// songs_load() takes it with covers.dat): not of a synced path (`synced`),
/// nor one the app's covers waiting for the iPod have, which it takes then
/// (the firmware looks again at one of no sums, a PNG, in any). Each picture
/// once: by its sums, else its folder's image, else its song.
pub fn cant_show(songs: &[u8], index: Option<&[u8]>, synced: &HashSet<u64>, inbox: Option<&HashSet<(u32, u32, u32)>>) -> usize {
    not_shown(songs, index, synced, inbox, &[COVER_PNG, COVER_PROGRESSIVE]).len()
}

/// The pictures of those songs the iPod couldn't read at all (damaged, a
/// kind its decoders don't take, or one that crashed or hung them), each
/// once as cant_show() takes them: a song of each by its path's hash, and
/// its folder image's stamp (0 for the song's own picture)
pub fn unreadable(songs: &[u8], index: Option<&[u8]>, synced: &HashSet<u64>, inbox: Option<&HashSet<(u32, u32, u32)>>) -> Vec<(u64, u32)> {
    not_shown(songs, index, synced, inbox, &[COVER_UNREADABLE])
}

/// cant_show()'s pictures for those reasons, a song of each
fn not_shown(songs: &[u8], index: Option<&[u8]>, synced: &HashSet<u64>, inbox: Option<&HashSet<(u32, u32, u32)>>, reasons: &[u32]) -> Vec<(u64, u32)> {
    let d = songs;
    let mut out = Vec::new();
    if d.len() < 56 {
        return out;
    }
    let u32at = |o: usize| le32(d, o);
    let (count, shown, pics) = (u32at(8) as usize, u32at(12) as usize, u32at(16) as usize);
    let covers = index.map_or(0, super::covers_sum_of);
    if u32at(0) != 0x5343_4252
        || u32at(4) != 2
        || count > COUNT_MAX as usize
        || shown > count
        || pics > shown
        || d.len() != 56 + count * 48 + shown * 16 + pics * 16
        || u32at(20) != covers
        || count == 0
        || super::index_hash(&d[56..56 + count * 48], super::FNV_SEED) != u32at(24)
    {
        return out;
    }
    let mut seen: HashSet<(u8, u64, u32, u32)> = HashSet::new();
    for k in 0..count {
        let r = 56 + 48 * k;
        let path = u32at(r) as u64 | (u32at(r + 4) as u64) << 32;
        let (pic_size, source, crc, adler, word) = (u32at(r + 20), u32at(r + 24), u32at(r + 28), u32at(r + 32), u32at(r + 36));
        let (slot, reason, flags) = (word & 0xf_ffff, word >> 20 & 0xf, word >> 24);
        if slot != 0 || !reasons.contains(&reason) || flags & SONG_STALE != 0 || synced.contains(&path) {
            continue;
        }
        if inbox.is_some_and(|i| pic_size == 0 || i.contains(&(pic_size, crc, adler))) {
            continue;
        }
        let key = if pic_size != 0 {
            (0, pic_size as u64, crc, adler)
        } else if source != 0 {
            (1, source as u64, 0, 0)
        } else {
            (2, path, 0, 0)
        };
        if seen.insert(key) {
            out.push((path, source));
        }
    }
    out
}

/// The pictures of the app's covers file waiting for the iPod
/// (covers_inbox.dat): None for none, or one the firmware refuses by its
/// header or index
pub fn inbox_sums(d: &[u8]) -> Option<HashSet<(u32, u32, u32)>> {
    if d.len() < 64 {
        return None;
    }
    let (count, total) = (le32(d, 20) as usize, le32(d, 24) as usize);
    let index = d.get(64..64 + 32 * count)?;
    let ok = le32(d, 0) == 0x4943_5752
        && le32(d, 4) == 1
        && le32(d, 8) == 64
        && count > 0
        && count <= super::inbox::MAX_ENTRIES
        && total == d.len()
        && le32(d, 28) == super::inbox::crc32(index)
        && le32(d, 60) == super::inbox::crc32(&d[..60]);
    ok.then(|| index.as_chunks::<32>().0.iter().map(|e| (le32(e, 0), le32(e, 8), le32(e, 12))).collect())
}

/// The Video's description lists the main menu's frame (1024) among its
/// covers' formats (synced_covers.c adds it to the file on the disk), or
/// there's no file and the iPod gives the firmware's built-in one, which
/// lists it (usbstack/ipod_sysinfo_5g.h): then a sync after Rebuild writes
/// it
pub fn lists_menu_frame(description: Option<&[u8]>) -> bool {
    let Some(d) = description else { return true };
    let Ok(text) = std::str::from_utf8(d) else { return false };
    let Some(at) = text.find("<key>AlbumArt</key>") else { return false };
    let rest = &text[at..];
    let Some(close) = rest.find("</array>") else { return false };
    rest[..close].contains("<key>1024</key>")
}

// ---------------------------------------------------------------- the volume

/// A file of the volume whole, as the user (not through a link on Unix,
/// O_NOFOLLOW; FAT on Windows has none): None if there's none (or it's a
/// folder, or larger than any real one), an error if it can't be read
fn read_file(path: &Path) -> io::Result<Option<Vec<u8>>> {
    let mut o = std::fs::OpenOptions::new();
    o.read(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        o.custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK);
    }
    let mut f = match o.open(path) {
        Ok(f) => f,
        Err(e) if e.kind() == io::ErrorKind::NotFound => return Ok(None),
        // ELOOP: a link where the firmware has a file
        #[cfg(unix)]
        Err(e) if e.raw_os_error() == Some(libc::ELOOP) => return Ok(None),
        Err(e) => return Err(e),
    };
    let m = f.metadata()?;
    if !m.is_file() || m.len() > MAX_FILE {
        return Ok(None);
    }
    let mut out = Vec::with_capacity(m.len() as usize);
    // not past the most, should it grow as it's read
    (&mut f).take(MAX_FILE + 1).read_to_end(&mut out)?;
    Ok((out.len() as u64 <= MAX_FILE).then_some(out))
}

/// The watched files there are, each with its size and time
pub type Stamps = Vec<(String, u64, SystemTime)>;

/// The watched files' sizes and times, and the frames' files' in
/// iPod_Control/Artwork, for the window to tell a change by: a sync lists
/// the frames in ArtworkDB before it writes them, and a count of covers to
/// come changes as those files grow
pub fn stamps(root: &Path) -> io::Result<Stamps> {
    let mut out = Stamps::new();
    let mut add = |name: String, path: &Path| -> io::Result<()> {
        match std::fs::symlink_metadata(path) {
            Ok(m) => out.push((name, m.len(), m.modified()?)),
            Err(e) if e.kind() == io::ErrorKind::NotFound => {}
            Err(e) => return Err(e),
        }
        Ok(())
    };
    for f in WATCHED {
        add(f.to_string(), &root.join(f))?;
    }
    let dir = root.join(ARTWORK_DIR);
    let rd = match std::fs::read_dir(&dir) {
        Ok(rd) => rd,
        Err(e) if e.kind() == io::ErrorKind::NotFound => return Ok(out),
        Err(e) => return Err(e),
    };
    let mut frames: Vec<String> = Vec::new();
    for e in rd {
        let name = e?.file_name().to_string_lossy().into_owned();
        let lower = name.to_ascii_lowercase();
        if lower.starts_with('f') && lower.ends_with(".ithmb") {
            frames.push(name);
        }
    }
    frames.sort();
    for name in frames {
        add(format!("{ARTWORK_DIR}/{name}"), &dir.join(&name))?;
    }
    Ok(out)
}

/// Stopped: a run or an eject asked it to end
fn stopped(stop: &AtomicBool) -> io::Result<()> {
    if stop.load(std::sync::atomic::Ordering::Relaxed) {
        Err(io::Error::new(io::ErrorKind::Interrupted, "stopped"))
    } else {
        Ok(())
    }
}

/// The covers' state of the iPod mounted at `root` (or a folder standing
/// for it), its model from its volume
pub fn read(root: &Path, stop: &AtomicBool) -> io::Result<CoversState> {
    read_as(root, crate::model::model_of(root), stop)
}

/// `read()` for that model
pub fn read_as(root: &Path, model: Option<Model>, stop: &AtomicBool) -> io::Result<CoversState> {
    let before = stamps(root)?;
    stopped(stop)?;
    let tracks = match read_file(&root.join(ITUNESDB))? {
        Some(d) => tracks(&d),
        // never synced: no synced song
        None => Some(Vec::new()),
    };
    // synced_covers.c synced_covers_waiting(): its ArtworkDB is there
    let aside = match std::fs::metadata(root.join(ASIDE_DB)) {
        Ok(m) => m.is_file(),
        Err(e) if e.kind() == io::ErrorKind::NotFound => false,
        Err(e) => return Err(e),
    };
    let screen = Screen::of(model);
    let mut failed: Option<io::Error> = None;
    let mut sizes: HashMap<(u32, u32), u64> = HashMap::new();
    let mut ithmb = |format: u32, file: u32| -> u64 {
        *sizes.entry((format, file)).or_insert_with(|| {
            match std::fs::metadata(root.join(ARTWORK_DIR).join(format!("F{format}_{file}.ithmb"))) {
                Ok(m) if m.is_file() => m.len(),
                Ok(_) => 0,
                Err(e) if e.kind() == io::ErrorKind::NotFound => 0,
                Err(e) => {
                    failed.get_or_insert(e);
                    0
                }
            }
        })
    };
    stopped(stop)?;
    let images = match read_file(&root.join(ARTWORKDB))? {
        Some(d) => images(&d, screen, &mut ithmb),
        None => None,
    };
    if let Some(e) = failed {
        return Err(e);
    }
    stopped(stop)?;
    let synced_paths: HashSet<u64> = tracks.iter().flatten().filter_map(|t| t.path).collect();
    let inbox = read_file(&root.join(".rockbox").join(super::inbox::INBOX))?.and_then(|d| inbox_sums(&d));
    let (cant, unreadable_of) = match read_file(&root.join(COVERS_SONGS))? {
        Some(d) => {
            let index = read_file(&root.join(COVERS_INDEX))?;
            (cant_show(&d, index.as_deref(), &synced_paths, inbox.as_ref()), unreadable(&d, index.as_deref(), &synced_paths, inbox.as_ref()))
        }
        None => (0, Vec::new()),
    };
    let songs: Vec<String> = match super::songs(root, stop) {
        Ok(list) => list.iter().filter_map(|p| from_root(root, p)).collect(),
        Err(super::Error::Read(e)) => return Err(e),
        Err(super::Error::Stopped) => return Err(io::Error::new(io::ErrorKind::Interrupted, "stopped")),
        Err(e) => return Err(io::Error::other(e.to_string())),
    };
    let sideloaded = songs.len();
    // a song of each picture, among those the walk found
    let by_hash: HashMap<u64, &String> = songs.iter().map(|s| (path_hash(s), s)).collect();
    let pictures: Vec<Picture> =
        unreadable_of.iter().filter_map(|(h, source)| by_hash.get(h).map(|s| Picture { song: s.to_string(), folder: *source != 0 })).collect();
    let menu_frame = model == Some(Model::Video) && lists_menu_frame(read_file(&root.join(SYSINFO_EXTENDED))?.as_deref());
    // files that changed while they were read: a sync going on, or the
    // iPod gone; read again later
    if stamps(root)? != before || !root.join(".rockbox").is_dir() {
        return Err(io::Error::new(io::ErrorKind::Interrupted, "the iPod's files changed while they were read"));
    }
    let status = tracks.map(|t| status(aside, &synced(&t, images.as_ref()), cant, sideloaded, menu_frame));
    Ok(CoversState { status, sideloaded, cant_show: cant, unreadable: pictures, songs: std::sync::Arc::new(songs) })
}

/// A path under `root` as the firmware has it from the volume's root,
/// `/Music/A/b.mp3`; None for one that isn't text
fn from_root(root: &Path, p: &Path) -> Option<String> {
    let rel = p.strip_prefix(root).ok()?;
    let mut s = String::new();
    for c in rel.components() {
        s.push('/');
        s.push_str(c.as_os_str().to_str()?);
    }
    Some(s)
}

#[cfg(test)]
mod tests;
