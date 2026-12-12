//! Covers for the songs outside Finder, prepared on the computer for the
//! iPod's next Updating Library (RockWheel 1.5, the firmware's
//! apps/covers_table.h): each song's own picture, or its folder's, decoded
//! here whatever its format (JPEG baseline or progressive, PNG, BMP), made
//! into every part the firmware makes for that iPod's screen, and written
//! as .rockbox/covers_inbox.dat. The music files are only read. The iPod
//! takes a picture by its size and the CRC of its ends (its quick key) from a
//! file no later than this one, and by all its sums, which it reads, from a
//! later one or one of no known time: a picture changed since this run isn't
//! taken for the old one.
//!
//! Its parsers, search, sizes, rounding and colour follow the firmware's
//! code (Rockbox, GPL-2.0-or-later, as this crate is).

pub mod folder;
pub mod inbox;
pub mod pictures;
pub mod state;
pub mod tags;

use pictures::Screen;
use std::collections::{HashMap, HashSet};
use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::{Duration, SystemTime};

/// What a run found and did, for the window and the CLI
#[derive(Debug, Clone, Default, serde::Serialize)]
pub struct Report {
    /// "ipodvideo" or "ipodcolor"
    pub model: String,
    /// songs outside Finder's folder that were read
    pub songs: usize,
    /// of them with a picture, their own or their folder's
    pub with_picture: usize,
    /// distinct pictures
    pub pictures: usize,
    /// of them made for the iPod
    pub made: usize,
    /// of them the iPod has already, found by their sums only
    pub known: usize,
    /// pictures that couldn't be decoded here either
    pub undecodable: usize,
    /// pictures the iPod's own decoder can't read (PNG, progressive JPEG, BMP
    /// in a song, …), made first when room is short
    pub ipod_unreadable: usize,
    /// left out for want of room on the iPod
    pub left_out: usize,
    /// left out as another picture has their size and quick key, which the
    /// iPod couldn't tell apart
    pub clashing: usize,
    /// the file's size, 0 for none written
    pub inbox_bytes: u64,
    pub written: bool,
    /// why none was written, if none
    pub none_because: Option<String>,
}

/// Report::none_because's reasons
pub const NO_ROOM: &str = "no room on the iPod";
pub const NOTHING: &str = "no picture to make";

#[derive(Debug)]
pub enum Error {
    /// no RockWheel firmware on the disk
    NoRockWheel,
    /// a RockWheel that doesn't take covers from the computer: an older one
    Older,
    /// a target covers aren't made for
    OtherModel(String),
    Stopped,
    /// the iPod couldn't be read: its folders, every song, or its volume gone
    Read(io::Error),
    /// the file couldn't be written
    Write(io::Error),
}

impl std::fmt::Display for Error {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Error::NoRockWheel => write!(f, "no RockWheel firmware on this disk"),
            Error::Older => write!(f, "this firmware doesn't take covers from the computer"),
            Error::OtherModel(t) => write!(f, "covers aren't made for this iPod ({t})"),
            Error::Stopped => write!(f, "stopped"),
            Error::Read(e) => write!(f, "reading the iPod: {e}"),
            Error::Write(e) => write!(f, "writing the covers: {e}"),
        }
    }
}

/// How far a run is, for the window
#[derive(Debug, Clone, Copy, PartialEq, Eq, serde::Serialize)]
#[serde(tag = "phase", rename_all = "snake_case")]
pub enum Progress {
    /// the songs' tags read, of all found
    Reading { done: usize, total: usize },
    /// the pictures made, of all found
    Making { done: usize, total: usize },
    /// the file being written
    Writing,
}

pub struct Options {
    /// make and report, write nothing
    pub dry_run: bool,
    /// the program, as the file's header names it (16 bytes at most)
    pub maker: String,
    /// the free space taken for the volume's, for tests; None to ask it
    pub free_bytes: Option<u64>,
}

/// The screen of the iPod at `root`, from its firmware's
/// .rockbox/rockbox-info.txt: a RockWheel build that lists covers_inbox
pub fn screen_of(root: &Path) -> Result<(String, Screen), Error> {
    // none there: no RockWheel; refused (macOS's privacy settings) or lost:
    // the iPod can't be read
    let info = std::fs::read_to_string(root.join(".rockbox").join("rockbox-info.txt")).map_err(|e| match e.kind() {
        io::ErrorKind::NotFound => Error::NoRockWheel,
        _ => Error::Read(e),
    })?;
    let field = |name: &str| {
        info.lines().find_map(|l| l.strip_prefix(name).map(|v| v.trim().to_string()))
    };
    let target = field("Target:").unwrap_or_default();
    let features = field("Features:").unwrap_or_default();
    if !features.split(':').any(|f| f == "covers_inbox") {
        return Err(Error::Older);
    }
    match target.as_str() {
        // the classic's screen is the Video's: the same inbox (§5.1)
        "ipodvideo" | "ipod6g" => Ok((target, pictures::VIDEO)),
        "ipodcolor" => Ok((target, pictures::PHOTO)),
        other => Err(Error::OtherModel(other.to_string())),
    }
}

/// A picture as the iPod would take it: from a song's tags or a folder's
/// image file
#[derive(Clone)]
struct Source {
    path: PathBuf,
    pos: u64,
    size: u64,
    unsync: bool,
    base64: bool,
    /// in a song, as its parser reported it
    kind: Option<tags::Kind>,
}

impl Source {
    /// the bytes the iPod sums, raw as stored, and those decoded: an
    /// unsynchronised one read on until it has its size once decoded, as the
    /// iPod's decoder reads it; one in base64 (an Ogg's or a FLAC's comment)
    /// from its whole comment
    fn read(&self) -> io::Result<(Vec<u8>, Vec<u8>)> {
        let mut f = File::open(&self.path)?;
        f.seek(SeekFrom::Start(self.pos))?;
        let mut raw = vec![0u8; self.size as usize];
        f.read_exact(&mut raw)?;
        let decodable = if self.base64 {
            tags::base64_picture_bytes(&self.path)?.unwrap_or_default()
        } else if self.unsync {
            unsync_read(&mut f, self.pos, self.size as usize)?
        } else {
            raw.clone()
        };
        Ok((raw, decodable))
    }
}

/// jpeg_load.c's read_buf_id3_unsync() with id3_unsynchronize(): from `pos`,
/// a 0 after each 0xff dropped, until `size` bytes are had or the file ends
fn unsync_read(f: &mut File, pos: u64, size: usize) -> io::Result<Vec<u8>> {
    f.seek(SeekFrom::Start(pos))?;
    let mut out = Vec::with_capacity(size);
    let mut ff = false;
    let mut buf = vec![0u8; 64 * 1024];
    while out.len() < size {
        // no more raw bytes asked for than are still wanted, as fill_buf()
        let want = (size - out.len()).min(buf.len());
        let n = f.read(&mut buf[..want])?;
        let had = out.len();
        for &c in &buf[..n] {
            if ff {
                ff = false;
                if c == 0 {
                    continue;
                }
            } else if c == 0xff {
                ff = true;
            }
            out.push(c);
        }
        // nothing got is the data's end to the decoder, even a stuffed 0
        if out.len() == had {
            break;
        }
    }
    Ok(out)
}

/// Whether the iPod can't make this picture itself: a song's own unless a
/// JPEG it reads (pictureflow.c decodes only those), a folder's image by its
/// name as read_image_file() takes it: a .bmp by the BMP reader, any other
/// by the JPEG one
fn ipod_cant_make(src: &Source, data: &[u8]) -> bool {
    match src.kind {
        Some(k) => k != tags::Kind::Jpg || ipod_unreadable(data),
        None if src.path.to_string_lossy().ends_with(".bmp") => !bmp_readable(data),
        None => ipod_unreadable(data),
    }
}

/// bmp.c read_bmp_fd(): an uncompressed BMP of 1, 4, 8, 16, 24 or 32 bits,
/// or one of 16 or 32 with bit fields (their masks not checked: this only
/// orders the room)
fn bmp_readable(data: &[u8]) -> bool {
    if data.len() < 54 || &data[..2] != b"BM" {
        return false;
    }
    let depth = u16::from_le_bytes([data[28], data[29]]);
    let compression = u32::from_le_bytes([data[30], data[31], data[32], data[33]]);
    match compression {
        0 => matches!(depth, 1 | 4 | 8 | 16 | 24 | 32),
        3 => matches!(depth, 16 | 32),
        _ => false,
    }
}

/// Whether the iPod's own JPEG decoder can't read these bytes: not a JPEG,
/// or a JPEG frame other than baseline or extended-sequential Huffman
/// (SOF0/1), or one of more than 3 components
fn ipod_unreadable(data: &[u8]) -> bool {
    if data.len() < 4 || data[0] != 0xff || data[1] != 0xd8 {
        return true;
    }
    let mut at = 2;
    while at + 4 <= data.len() {
        if data[at] != 0xff {
            return true;
        }
        let m = data[at + 1];
        if m == 0xff {
            at += 1;
            continue;
        }
        let len = (data[at + 2] as usize) << 8 | data[at + 3] as usize;
        match m {
            0xc0 | 0xc1 => {
                let comps = data.get(at + 9).copied().unwrap_or(0);
                return comps != 1 && comps != 3;
            }
            0xc2..=0xcf if m != 0xc4 && m != 0xc8 && m != 0xcc => return true,
            0xda => return true,
            _ => {}
        }
        if len < 2 {
            return true;
        }
        at += 2 + len;
    }
    true
}

/// pathfuncs.c macos_dot_name(): the names of macOS's own (AppleDouble
/// files, its folders) and the Trash's, which the scan passes over; other
/// names with a dot first are songs and folders like any
fn macos_name(name: &str) -> bool {
    const OWN: [&str; 7] = [".DS_Store", ".Trashes", ".Spotlight-V100", ".fseventsd", ".TemporaryItems", ".DocumentRevisions-V100", ".Trash"];
    let b = name.as_bytes();
    if b.first() != Some(&b'.') {
        return false;
    }
    if b.get(1) == Some(&b'_') || name.starts_with(".Trash-") {
        return true;
    }
    OWN.iter().any(|o| name.eq_ignore_ascii_case(o))
}

/// The songs the database would take outside Finder's folder (tagcache.c
/// check_dir()): every audio file but those in iPod_Control and .rockbox,
/// under names of macOS's own, and in folders a database.ignore leaves out
/// (unless a database.unignore takes them back)
fn songs(root: &Path, stop: &AtomicBool) -> Result<Vec<PathBuf>, Error> {
    let mut out = Vec::new();
    let mut dirs = vec![(root.to_path_buf(), true)];
    while let Some((dir, mut add)) = dirs.pop() {
        if stop.load(Ordering::Relaxed) {
            return Err(Error::Stopped);
        }
        let ignore = dir.join("database.ignore").is_file();
        let unignore = dir.join("database.unignore").is_file();
        if ignore != unignore {
            add = unignore;
        }
        // the volume's own folder unreadable is the iPod unreadable; a
        // folder in it, only that folder's songs
        let rd = match std::fs::read_dir(&dir) {
            Ok(rd) => rd,
            Err(e) if dir == root => return Err(Error::Read(e)),
            Err(_) => continue,
        };
        let mut entries: Vec<_> = rd.filter_map(|e| e.ok()).collect();
        entries.sort_by_key(|e| e.file_name());
        for e in entries {
            let name = e.file_name();
            let name = name.to_string_lossy();
            if macos_name(&name) {
                continue;
            }
            let Ok(ft) = e.file_type() else { continue };
            let path = e.path();
            if ft.is_dir() {
                if dir == root && (name.eq_ignore_ascii_case("iPod_Control") || name.eq_ignore_ascii_case(".rockbox")) {
                    continue;
                }
                dirs.push((path, add));
            } else if ft.is_file() && add && tags::format_of(&path).is_some() {
                out.push(path);
            }
        }
    }
    out.sort();
    Ok(out)
}

/// itunesdb.c index_hash(): FNV-1a over 32-bit words, then bytes
fn index_hash(d: &[u8], mut h: u32) -> u32 {
    let (words, rest) = d.as_chunks::<4>();
    for &w in words {
        h = (h ^ u32::from_le_bytes(w)).wrapping_mul(16_777_619);
    }
    for &b in rest {
        h = (h ^ b as u32).wrapping_mul(16_777_619);
    }
    h
}

const FNV_SEED: u32 = 2_166_136_261;
/// itunesdb.c COUNT_MAX
const COUNT_MAX: usize = 1 << 20;

/// covers_load()'s covers_sum: the sum of covers.dat's entries (32 bytes
/// each after a header of 32), 0 for none or a file not taken
fn covers_sum(root: &Path) -> u32 {
    std::fs::read(root.join(".rockbox").join("covers.dat")).map_or(0, |d| covers_sum_of(&d))
}

/// covers.dat's versions (COVERS_VERSION), of one layout: 3 up to firmware
/// 2.2, 4 since its slides of 128 and 88, whose first making writes it
const COVERS_VERSIONS: [u32; 2] = [3, 4];

/// covers_sum() of the file's bytes
fn covers_sum_of(d: &[u8]) -> u32 {
    if d.len() < 32 {
        return 0;
    }
    let u32at = |o: usize| u32::from_le_bytes([d[o], d[o + 1], d[o + 2], d[o + 3]]);
    let count = u32at(8) as usize;
    if u32at(0) != 0x5643_4252
        || !COVERS_VERSIONS.contains(&u32at(4))
        || count == 0
        || count > COUNT_MAX
        || d.len() < 32 + 32 * count
    {
        return 0;
    }
    index_hash(&d[32..32 + 32 * count], FNV_SEED)
}

/// The sums of the pictures the iPod has made already, as its next making
/// will know them (itunesdb.c songs_work_load()): from .rockbox/
/// covers_songs.dat (version 2) when it goes with covers.dat as it is and
/// its songs' part checks, each song's picture whose slot the pictures' part
/// has. Those aren't sent again, only named; none from a file the iPod
/// wouldn't take, whose pictures it makes again.
fn ipod_has(root: &Path) -> HashSet<(u32, u32, u32)> {
    let mut has = HashSet::new();
    let Ok(d) = std::fs::read(root.join(".rockbox").join("covers_songs.dat")) else { return has };
    if d.len() < 56 {
        return has;
    }
    let u32at = |o: usize| u32::from_le_bytes([d[o], d[o + 1], d[o + 2], d[o + 3]]);
    let (count, shown, pics) = (u32at(8) as usize, u32at(12) as usize, u32at(16) as usize);
    // songs_header_read(), then the binding to covers.dat and the songs' sum
    if u32at(0) != 0x5343_4252
        || u32at(4) != 2
        || count > COUNT_MAX
        || shown > count
        || pics > shown
        || d.len() != 56 + count * 48 + shown * 16 + pics * 16
        || u32at(20) != covers_sum(root)
        || count == 0
        || pics == 0
        || index_hash(&d[56..56 + count * 48], FNV_SEED) != u32at(24)
    {
        return has;
    }
    let part = 56 + count * 48 + shown * 16;
    let slot_at = |i: usize| u16::from_le_bytes([d[part + 16 * i], d[part + 16 * i + 1]]) as u32;
    for k in 0..count {
        let r = 56 + 48 * k;
        let (pic_size, crc, adler, word) = (u32at(r + 20), u32at(r + 28), u32at(r + 32), u32at(r + 36));
        let slot = word & 0xf_ffff;
        // its slot in the pictures' part, sorted by slot, found as the
        // firmware's search finds it
        let (mut lo, mut hi, mut found) = (0i64, pics as i64 - 1, false);
        while slot != 0 && lo <= hi && !found {
            let mid = (lo + hi) / 2;
            let at = slot_at(mid as usize);
            if at == slot {
                found = true;
            } else if at < slot {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        if found && pic_size != 0 {
            has.insert((pic_size, crc, adler));
        }
    }
    has
}

/// The free space the iPod keeps for itself beside the covers: its database's
/// next import and its caches (tagcache_caches_floor_kb(), estimated from the
/// number of songs), and a margin
fn floor_bytes(songs: usize) -> u64 {
    let s = songs as u64;
    (s / 2 + s / 4 + 4096 + s / 4 + 1024) * 1024 + 64 * 1024 * 1024
}

/// What the iPod writes of each picture it takes: a frame's, a slide's and a
/// large picture's places
fn ipod_bytes(screen: Screen) -> u64 {
    let slot = |n: u64| n.div_ceil(2048) * 2048;
    slot(200 * 200 * 2) + slot(16 + (screen.slide * screen.slide * 2) as u64) + slot(16 + (screen.side * screen.side * 2) as u64)
}

/// The covers for the iPod mounted at `root` (or a folder standing for it):
/// read, made and written as its .rockbox/covers_inbox.dat
pub fn run(root: &Path, opts: &Options, stop: &AtomicBool) -> Result<Report, Error> {
    run_with(root, opts, stop, &mut |_| {})
}

/// `run()`, telling `progress` how far it is. Stopped, nothing is written.
pub fn run_with(root: &Path, opts: &Options, stop: &AtomicBool, progress: &mut dyn FnMut(Progress)) -> Result<Report, Error> {
    let (model, screen) = screen_of(root)?;
    // the time the reading begins, less FAT's 2 s: a picture changed since
    // is later than the file, and the iPod reads it itself
    let began = SystemTime::now() - Duration::from_secs(2);
    let mut report = Report { model, ..Report::default() };
    // the folders walked first, their songs not yet counted
    progress(Progress::Reading { done: 0, total: 0 });
    let list = songs(root, stop)?;
    report.songs = list.len();
    let has = ipod_has(root);
    // each distinct picture by its sums, with where it's read
    let mut by_sums: HashMap<(u32, u32, u32), (Source, u32)> = HashMap::new();
    let mut order: Vec<(u32, u32, u32)> = Vec::new();
    // songs whose own picture, if it can't be decoded, gives way to their
    // folder's image
    let mut fallback: Vec<(PathBuf, (u32, u32, u32))> = Vec::new();
    let add = |src: Source, by_sums: &mut HashMap<(u32, u32, u32), (Source, u32)>, order: &mut Vec<(u32, u32, u32)>| -> io::Result<(u32, u32, u32)> {
        let (raw, _) = src.read()?;
        let key = (raw.len() as u32, inbox::crc32(&raw), inbox::adler32(&raw));
        if let std::collections::hash_map::Entry::Vacant(v) = by_sums.entry(key) {
            v.insert((src, inbox::quick_key(&raw)));
            order.push(key);
        }
        Ok(key)
    };
    let mut failed_reads: Option<(usize, io::Error)> = None;
    for (n, song) in list.iter().enumerate() {
        if stop.load(Ordering::Relaxed) {
            return Err(Error::Stopped);
        }
        if n % 50 == 0 {
            progress(Progress::Reading { done: n, total: list.len() });
        }
        let t = match tags::read(song) {
            Ok(t) => t,
            Err(e) => {
                let count = failed_reads.take().map_or(0, |(c, _)| c) + 1;
                failed_reads = Some((count, e));
                continue;
            }
        };
        let artist = t.albumartist.as_deref().or(t.artist.as_deref());
        let image = || folder::image_for(root, song, t.album.as_deref(), artist);
        let own = t.picture.filter(|p| p.size > 0 && p.size < 64 * 1024 * 1024);
        let key = if let Some(p) = own {
            let src = Source { path: song.clone(), pos: p.pos, size: p.size, unsync: p.unsync, base64: p.base64, kind: Some(p.kind) };
            match add(src, &mut by_sums, &mut order) {
                Ok(k) => {
                    if let Some(img) = image() {
                        fallback.push((img, k));
                    }
                    Some(k)
                }
                Err(_) => None,
            }
        } else if let Some(img) = image() {
            let size = std::fs::metadata(&img).map(|m| m.len()).unwrap_or(0);
            if size > 0 && size < 64 * 1024 * 1024 {
                add(Source { path: img, pos: 0, size, unsync: false, base64: false, kind: None }, &mut by_sums, &mut order).ok()
            } else {
                None
            }
        } else {
            None
        };
        if key.is_some() {
            report.with_picture += 1;
        }
    }
    progress(Progress::Reading { done: list.len(), total: list.len() });
    // not one song read, or the volume gone since it was walked: the iPod
    // unplugged or refused, not songs without pictures
    if let Some((count, e)) = failed_reads {
        if count == list.len() {
            return Err(Error::Read(e));
        }
    }
    if !root.join(".rockbox").is_dir() {
        return Err(Error::Read(io::Error::new(io::ErrorKind::NotFound, "the iPod's volume is gone")));
    }
    // decoded, each picture once; one that can't be gives way to its song's
    // folder image, which the iPod looks for next. Each with whether the
    // iPod can't make it itself and its size, for the room's order
    let mut made: Vec<(inbox::Entry, bool, u64)> = Vec::new();
    let mut failed: HashSet<(u32, u32, u32)> = HashSet::new();
    let mut i = 0;
    while i < order.len() {
        if stop.load(Ordering::Relaxed) {
            return Err(Error::Stopped);
        }
        // how many are made, of all: from 0 of n, to n of n below
        progress(Progress::Making { done: i, total: order.len() });
        let key = order[i];
        i += 1;
        let (src, quick) = by_sums[&key].clone();
        if has.contains(&key) {
            made.push((inbox::Entry { size: key.0, quick, crc: key.1, adler: key.2, blocks: Vec::new(), colour: 0xffff_ffff }, false, 0));
            continue;
        }
        let Ok((_, data)) = src.read() else { continue };
        let unreadable = ipod_cant_make(&src, &data);
        let Some(picture) = pictures::decode(&data) else {
            report.undecodable += 1;
            failed.insert(key);
            for (img, k) in &fallback {
                if *k == key {
                    let size = std::fs::metadata(img).map(|m| m.len()).unwrap_or(0);
                    if size > 0 && size < 64 * 1024 * 1024 {
                        let src = Source { path: img.clone(), pos: 0, size, unsync: false, base64: false, kind: None };
                        // read in its turn below, unless already
                        let _ = add(src, &mut by_sums, &mut order);
                    }
                }
            }
            continue;
        };
        let p = pictures::parts(&picture, screen);
        let mut blocks = inbox::block(inbox::LARGE, p.large.0, p.large.1, &p.large.2, key.1);
        blocks.extend(inbox::block(inbox::FRAME, p.frame.0, p.frame.1, &p.frame.2, key.1));
        if let Some((sw, sh, slide)) = &p.slide {
            blocks.extend(inbox::block(inbox::SLIDE, *sw, *sh, slide, key.1));
        }
        blocks.extend(inbox::block(inbox::ROW, p.row.0, p.row.0, &p.row.1, key.1));
        made.push((inbox::Entry { size: key.0, quick, crc: key.1, adler: key.2, blocks, colour: p.colour }, unreadable, data.len() as u64));
    }
    report.pictures = order.len();
    progress(Progress::Making { done: order.len(), total: order.len() });
    // Two pictures of one size and quick key can't be told apart by the
    // iPod, which would take the one for the other: every picture found
    // counts, made or not, and none that shares its key goes in the file,
    // before the room is shared out among the others
    let mut keys: HashMap<(u32, u32), usize> = HashMap::new();
    for ((size, _, _), (_, quick)) in &by_sums {
        *keys.entry((*size, *quick)).or_default() += 1;
    }
    made.retain(|(e, _, _)| {
        let clash = keys[&(e.size, e.quick)] > 1;
        report.clashing += clash as usize;
        !clash
    });
    report.known = made.iter().filter(|(e, _, _)| e.blocks.is_empty()).count();
    report.ipod_unreadable = made.iter().filter(|(_, u, _)| *u).count();
    // When room is short, first the pictures the iPod can't read, then the
    // largest, which take it longest; with none, no file
    made.sort_by(|a, b| b.1.cmp(&a.1).then(b.2.cmp(&a.2)));
    let free = match opts.free_bytes {
        Some(f) => f,
        None => crate::discover::free_bytes(root).unwrap_or(0),
    };
    // the inbox in its place of an older one: that one's room comes back
    let old = std::fs::metadata(root.join(".rockbox").join(inbox::INBOX)).map(|m| m.len()).unwrap_or(0);
    let room = (free + old).saturating_sub(floor_bytes(report.songs));
    let mut kept = Vec::new();
    let (mut blocks, mut ipod) = (0u64, 0u64);
    for (e, _, _) in made {
        let b = inbox::aligned(e.blocks.len()) as u64;
        let w = if e.blocks.is_empty() { 0 } else { ipod_bytes(screen) };
        let need = inbox::size_of((blocks + b) as usize, kept.len() + 1) + ipod + w;
        if need > room || kept.len() >= inbox::MAX_ENTRIES || inbox::size_of((blocks + b) as usize, kept.len() + 1) > 0x7fff_0000 {
            if !e.blocks.is_empty() {
                report.left_out += 1;
            }
            continue;
        }
        blocks += b;
        ipod += w;
        kept.push(e);
    }
    // made: the entries with blocks the file has, as built
    let built = inbox::build(kept, screen.side, &opts.maker);
    report.made = built.made;
    if built.made == 0 {
        report.none_because = Some(if report.left_out > 0 { NO_ROOM.into() } else { NOTHING.into() });
        return Ok(report);
    }
    report.inbox_bytes = built.bytes.len() as u64;
    if opts.dry_run {
        return Ok(report);
    }
    // the last moment a stop leaves nothing written
    if stop.load(Ordering::Relaxed) {
        return Err(Error::Stopped);
    }
    progress(Progress::Writing);
    inbox::write(root, &built.bytes, began).map_err(Error::Write)?;
    report.written = true;
    Ok(report)
}

#[cfg(test)]
mod tests;
