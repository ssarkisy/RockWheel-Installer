//! The damaged files' report: what the iPod found wrong with its files, by
//! group, from the firmware's list (damaged.rs) when it is there and of the
//! firmware installed, else from health.log's lines and what earlier
//! connects named (memory.rs).
//!
//! - Songs left out of the library, and files the iPod froze on: the list's
//!   entries and counts; without it health.log's lines, which name only a
//!   few at a time, with those earlier connects named. No list where the
//!   firmware installed writes one is its last check's "nothing to list"
//!   ([`nothing_listed`]).
//! - Songs that didn't play: health.log's lines, kept across connects; a
//!   synced song by its title from the iTunesDB, sideloaded ones by their
//!   files.
//! - Albums whose synced covers had noise: health.log's lines only. No file
//!   tells when they are mended, so nothing of them is kept.
//! - Covers the iPod can't show, and pictures it can't read: the Covers
//!   card's reading of covers_songs.dat.
//! - Times the iPod was unplugged without Eject after the computer wrote.
//!
//! Only files a list or a line names are looked at, each on its own
//! ([`stat_on`]); no folder is listed. The Covers card's walk of the songs
//! outside Finder's folder, when it was already made, gives a path cut short
//! its whole and a folder its count of songs; without it the report goes
//! without those.

use super::damaged::{Fallback, Kind, List};
use super::health::{Event, How, Log, Shown};
use super::memory::{Kept, Memory, MAX_KEPT};
use crate::covers::state::{path_hash, CoversState, Named};
use std::collections::{HashMap, HashSet};
use std::path::Path;

/// A named file as the volume has it now
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Found {
    Gone,
    File { bytes: u64, mtime: Option<i64> },
    /// not looked at (not a path to look at), or the look failed
    Unknown,
}

/// The file at `path` (from the volume's root, "/Music/A/b.mp3") on the
/// volume mounted at `root`, not through a link. A path with an empty, "."
/// or ".." part, a NUL, a backslash, a colon or another volume's marker
/// isn't looked at: FAT names have none of those.
pub fn stat_on(root: &Path, path: &str) -> Found {
    let Some(p) = on_volume(root, path) else { return Found::Unknown };
    match std::fs::symlink_metadata(&p) {
        Ok(m) if m.is_file() => Found::File {
            bytes: m.len(),
            mtime: m.modified().ok().and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok()).map(|d| d.as_secs() as i64),
        },
        Ok(_) => Found::Gone,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Found::Gone,
        Err(_) => Found::Unknown,
    }
}

/// `path` (from the volume's root) under `root`, part by part; None for a
/// path stat_on() doesn't look at
pub fn on_volume(root: &Path, path: &str) -> Option<std::path::PathBuf> {
    let rel = path.strip_prefix('/')?;
    if rel.is_empty() || path.contains(['\0', '\\', ':']) || path.starts_with("/<") {
        return None;
    }
    let mut p = root.to_path_buf();
    for part in rel.split('/') {
        if part.is_empty() || part == "." || part == ".." {
            return None;
        }
        p.push(part);
    }
    Some(p)
}

/// One file (an album, a picture) of a group
#[derive(Debug, Clone, Default, PartialEq, Eq, serde::Serialize)]
pub struct Item {
    /// the file's name, a synced song's title, an album's name
    pub name: String,
    /// the folders it is in, from the volume's root ("Music", "Artist");
    /// a path cut short begins with "…"
    #[serde(skip_serializing_if = "Vec::is_empty")]
    pub parent: Vec<String>,
    /// a synced song: from the computer's library
    #[serde(skip_serializing_if = "std::ops::Not::not")]
    pub synced: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub artist: Option<String>,
    /// the path Show in Finder shows; None where it can't
    #[serde(skip_serializing_if = "Option::is_none")]
    pub reveal: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub bytes: Option<u64>,
    /// a song that didn't play: how, and the day
    #[serde(skip_serializing_if = "Option::is_none")]
    pub how: Option<How>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub date: Option<String>,
    /// "changed" (another size now) or "gone", since the iPod named it
    #[serde(skip_serializing_if = "Option::is_none")]
    pub now: Option<&'static str>,
    /// a file the iPod froze on, named only by its format
    #[serde(skip_serializing_if = "Option::is_none")]
    pub format: Option<String>,
    /// a picture: "own" (the song's) or "folder" (its folder's image)
    #[serde(skip_serializing_if = "Option::is_none")]
    pub picture: Option<&'static str>,
}

#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize)]
#[serde(tag = "t", rename_all = "snake_case")]
pub enum Row {
    File {
        item: Item,
    },
    /// files of one folder
    Folder {
        name: String,
        parent: Vec<String>,
        reveal: String,
        /// the songs the walk found in it, when it was made
        #[serde(skip_serializing_if = "Option::is_none")]
        of: Option<usize>,
        items: Vec<Item>,
    },
    /// synced songs of one album
    Album {
        album: String,
        artist: String,
        items: Vec<Item>,
    },
}

#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize)]
pub struct Group {
    /// "left_out", "not_played", "froze", "noise", "cant_show", "pictures"
    pub kind: &'static str,
    /// the iPod's count, named or not
    pub total: u64,
    /// those the rows name; for noise, as many as a line listed, those of
    /// no known name too
    pub named: u64,
    /// songs that didn't play: failed plays of songs the iPod didn't name
    pub unnamed_plays: u64,
    pub rows: Vec<Row>,
    /// rows of more than one file
    pub clusters: usize,
}

#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize)]
pub struct Report {
    /// the earliest day it has, "YYYY-MM-DD"
    pub since: Option<String>,
    /// from the firmware's list
    pub listed: bool,
    /// the list there but not taken: "not_ours", "partial", "other_firmware"
    #[serde(skip_serializing_if = "Option::is_none")]
    pub fallback: Option<&'static str>,
    /// in this order: left_out, not_played, froze, noise, cant_show, pictures
    pub groups: Vec<Group>,
    /// times unplugged without Eject after the computer wrote to it
    pub unplugged: u64,
}

impl Report {
    pub fn group(&self, kind: &str) -> Option<&Group> {
        self.groups.iter().find(|g| g.kind == kind)
    }
}

/// What the report is made of
pub struct Sources<'a> {
    pub log: &'a Log,
    pub list: Result<&'a List, Fallback>,
    /// rockbox-info.txt's Version, None when it couldn't be read
    pub version: Option<&'a str>,
    /// the synced songs, None when the iTunesDB couldn't be read
    pub named: Option<&'a [Named]>,
    /// the Covers card's reading, None when there is none yet
    pub covers: Option<&'a CoversState>,
}

/// The walk's songs, by their paths in lower case, and their folders' counts
struct Walk<'a> {
    songs: &'a [String],
    lower: Vec<String>,
    folders: HashMap<String, usize>,
}

impl<'a> Walk<'a> {
    fn new(songs: &'a [String]) -> Walk<'a> {
        let lower: Vec<String> = songs.iter().map(|s| s.to_lowercase()).collect();
        let mut folders = HashMap::new();
        for l in &lower {
            *folders.entry(folder_of(l).to_string()).or_insert(0) += 1;
        }
        Walk { songs, lower, folders }
    }

    /// The one song whose path ends so
    fn ending(&self, tail: &str) -> Option<String> {
        let t = tail.to_lowercase();
        let mut found = self.lower.iter().enumerate().filter(|(_, l)| l.ends_with(&t));
        match (found.next(), found.next()) {
            (Some((i, _)), None) => Some(self.songs[i].clone()),
            _ => None,
        }
    }
}

fn folder_of(path: &str) -> &str {
    path.rfind('/').map_or("", |i| &path[..i])
}

/// Names in the Finder's order: case aside, and a run of digits by its
/// number, so "2 Song" comes before "10 Song"
fn finder_order(first: &str, second: &str) -> std::cmp::Ordering {
    let (a, b) = (first.to_lowercase(), second.to_lowercase());
    let (mut x, mut y) = (a.as_str(), b.as_str());
    loop {
        // the same apart from case or leading zeros: one order still
        let (Some(cx), Some(cy)) = (x.chars().next(), y.chars().next()) else {
            return x.len().cmp(&y.len()).then_with(|| a.cmp(&b)).then_with(|| first.cmp(second));
        };
        let ord = if cx.is_ascii_digit() && cy.is_ascii_digit() {
            let run = |s: &str| s.find(|c: char| !c.is_ascii_digit()).unwrap_or(s.len());
            let (nx, ny) = (run(x), run(y));
            let (dx, dy) = (x[..nx].trim_start_matches('0'), y[..ny].trim_start_matches('0'));
            let o = dx.len().cmp(&dy.len()).then_with(|| dx.cmp(dy));
            (x, y) = (&x[nx..], &y[ny..]);
            o
        } else {
            (x, y) = (&x[cx.len_utf8()..], &y[cy.len_utf8()..]);
            cx.cmp(&cy)
        };
        if ord != std::cmp::Ordering::Equal {
            return ord;
        }
    }
}

fn synced_path(path: &str) -> bool {
    path.to_ascii_lowercase().starts_with("/ipod_control/")
}

/// A line's path whole: as it is, or one cut short that a song of the walk
/// ends with
fn whole(s: &Shown, walk: Option<&Walk>) -> Option<String> {
    if s.findable() {
        return Some(s.path.clone());
    }
    if s.cut {
        return walk.and_then(|w| w.ending(&s.path));
    }
    None
}

/// An item of a file by its path; `found` says whether Show in Finder can
/// show it
fn file_item(path: &str, cut: bool, found: bool, by_hash: &HashMap<u64, &Named>) -> Item {
    let mut parts: Vec<String> = path.split('/').filter(|p| !p.is_empty()).map(str::to_string).collect();
    let name = parts.pop().unwrap_or_default();
    if cut {
        parts.insert(0, "…".to_string());
    }
    let synced = !cut && synced_path(path);
    if synced {
        if let Some(n) = by_hash.get(&path_hash(path)) {
            let title = if n.title.is_empty() { name } else { n.title.clone() };
            let artist = (!n.artist.is_empty()).then(|| n.artist.clone());
            return Item { name: title, synced, artist, bytes: Some(n.bytes), ..Item::default() };
        }
        return Item { name, synced, ..Item::default() };
    }
    Item { name, parent: parts, reveal: found.then(|| path.to_string()), ..Item::default() }
}

/// The items as rows: files of one folder, synced songs of one album, as one
/// row each, the largest first; then the others, as they came
fn rows(items: Vec<(Item, Option<String>)>, albums: &HashMap<u64, &Named>, walk: Option<&Walk>) -> (Vec<Row>, usize) {
    let mut folders: Vec<(String, Vec<Item>)> = Vec::new();
    let mut by_album: Vec<((String, String), Vec<Item>)> = Vec::new();
    let mut single: Vec<Item> = Vec::new();
    for (item, path) in items {
        if let (Some(path), false) = (&path, item.synced) {
            let key = folder_of(path).to_string();
            match folders.iter_mut().find(|(k, _)| k.eq_ignore_ascii_case(&key)) {
                Some((_, v)) => v.push(item),
                None => folders.push((key, vec![item])),
            }
            continue;
        }
        if let (Some(path), true) = (&path, item.synced) {
            if let Some(n) = albums.get(&path_hash(path)).filter(|n| !n.album.is_empty()) {
                let key = (n.album.clone(), n.artist.clone());
                match by_album.iter_mut().find(|(k, _)| k.0.to_lowercase() == key.0.to_lowercase() && k.1.to_lowercase() == key.1.to_lowercase()) {
                    Some((_, v)) => v.push(item),
                    None => by_album.push((key, vec![item])),
                }
                continue;
            }
        }
        single.push(item);
    }
    let mut big: Vec<Row> = Vec::new();
    for (key, mut items) in folders {
        if items.len() == 1 {
            single.extend(items);
            continue;
        }
        items.sort_by(|a, b| finder_order(&a.name, &b.name));
        let mut parent: Vec<String> = key.split('/').filter(|p| !p.is_empty()).map(str::to_string).collect();
        let name = parent.pop().unwrap_or_default();
        let of = walk.and_then(|w| w.folders.get(&key.to_lowercase()).copied());
        big.push(Row::Folder { name, parent, reveal: key, of, items });
    }
    for ((album, artist), mut items) in by_album {
        if items.len() == 1 {
            single.extend(items);
            continue;
        }
        items.sort_by(|a, b| finder_order(&a.name, &b.name));
        big.push(Row::Album { album, artist, items });
    }
    let count = |r: &Row| match r {
        Row::Folder { items, .. } | Row::Album { items, .. } => items.len(),
        Row::File { .. } => 1,
    };
    big.sort_by_key(|r| std::cmp::Reverse(count(r)));
    let clusters = big.len();
    big.extend(single.into_iter().map(|item| Row::File { item }));
    (big, clusters)
}

/// Whether the firmware installed (`version`, rockbox-info.txt's) writes
/// the lines and the list the report reads, J70's of RockWheel 2.3: a
/// release by its number, 2.3.0 on; another version (a development build)
/// once it is seen to: its own damaged.txt (`listed`), a connect that read
/// one (Memory::lists_on), or a line only J70 writes ([`Event::j70`]) in a
/// flush of its own. 2.2.1 and before name most unreadable songs in no line
/// the report reads, so for them it would say none were found where their
/// check found some.
pub fn firmware_reports(log: &Log, version: Option<&str>, listed: bool, mem: &Memory) -> bool {
    let Some(v) = version.map(str::trim).filter(|v| !v.is_empty()) else { return false };
    if let Some(release) = crate::version::Version::parse(v) {
        return release >= crate::version::Version::new(2, 3, 0);
    }
    listed || mem.lists_on.as_deref() == Some(v) || log.events.iter().any(|(at, e)| e.j70() && log.flush(*at).is_some_and(|f| f.version.trim() == v))
}

/// The report, `mem` brought up to date with it (the caller saves it), for
/// a firmware that writes what it reads ([`firmware_reports`]); None for
/// another, `mem` as it was. `stat` looks at one file, as [`stat_on`].
pub fn for_firmware(src: &Sources, mem: &mut Memory, stat: &mut dyn FnMut(&str) -> Found) -> Option<Report> {
    firmware_reports(src.log, src.version, src.list.is_ok(), mem).then(|| build(src, mem, stat))
}

/// The report, `mem` brought up to date with it (the caller saves it);
/// `stat` looks at one file, as [`stat_on`]
pub fn build(src: &Sources, mem: &mut Memory, stat: &mut dyn FnMut(&str) -> Found) -> Report {
    let walk = src.covers.map(|c| Walk::new(&c.songs));
    let walk = walk.as_ref();
    let by_hash: HashMap<u64, &Named> = src.named.unwrap_or(&[]).iter().map(|n| (n.path, n)).collect();
    let mut groups = Vec::new();
    let mut since: Vec<String> = src.log.flushes.iter().filter_map(|f| f.date()).map(str::to_string).collect();
    let none;
    let nothing = matches!(src.list, Err(Fallback::Missing)) && nothing_listed(src.log, src.version, mem);
    let list = match src.list {
        _ if nothing => {
            none = List { version: src.version.unwrap_or_default().trim().to_string(), at: None, entries: Vec::new(), more: 0, unreadable: 0, froze: 0 };
            Ok(&none)
        }
        l => l,
    };
    match list {
        Ok(list) => {
            groups.extend(listed(list, Kind::Unreadable, &by_hash, walk, stat));
            // "nothing to list" alone forgets none ([`nothing_listed`]'s
            // limits): a later list or check does
            if !nothing {
                remember_list(list, mem);
            }
            mem.lists_on = Some(list.version.clone());
            if let Some(d) = list.at.as_deref().and_then(|a| a.get(..10)) {
                since.push(d.to_string());
            }
        }
        Err(_) => groups.extend(left_out(src.log, src.version, mem, &by_hash, walk, stat)),
    }
    groups.extend(not_played(src.log, mem, src.named.map(|_| &by_hash), walk, stat));
    match list {
        Ok(list) => groups.extend(listed(list, Kind::Froze, &by_hash, walk, stat)),
        Err(_) => groups.extend(froze(src.log)),
    }
    groups.extend(noise(src.log, src.named));
    if let Some(c) = src.covers {
        groups.extend(pictures(c));
    }
    let unplugged = src.log.events.iter().filter(|(_, e)| matches!(e, Event::Unplugged)).count() as u64;
    // the earliest day: of the logs, the list, and what is kept
    since.extend(mem.since.clone());
    since.extend(mem.left_out.iter().chain(&mem.not_played).filter_map(|k| k.seen.clone()));
    let since = since.into_iter().min();
    mem.since = if mem.left_out.is_empty() && mem.not_played.is_empty() { None } else { since.clone() };
    let fallback = match list {
        Err(Fallback::NotOurs) => Some("not_ours"),
        Err(Fallback::Partial) => Some("partial"),
        Err(Fallback::OtherFirmware) => Some("other_firmware"),
        _ => None,
    };
    Report { since, listed: list.is_ok(), fallback, groups, unplugged }
}

/// No damaged.txt, from a firmware that writes it, is its last check's
/// "nothing to list" (the firmware review's option A): a check that found
/// none removes the list, as does one whose write failed, which says so in
/// health.log. A check whose fingerprint was in doubt (`no fingerprint (…`
/// without a count of files) writes no end line, so health.log's last
/// count may be an older check's.
/// - The firmware writes the list when a connect has read its whole list
///   before (Memory::lists_on), or when a flush of its own says a list
///   wasn't written. Otherwise this is a firmware without it, or one whose
///   list hasn't been seen yet: health.log then.
/// - A failure after the last check began keeps health.log: that check
///   removed the list. So do lines lost after it began (`N more lines found
///   no room`), as the failure's line may be among them. A skipped check,
///   or one not run, leaves the file as it was, and begins nothing; a check
///   cut short after a failure leaves the list removed and is taken for
///   "nothing" until a whole one.
/// - Still taken for "nothing", wrongly: a full disk, where the failure's
///   line can't be written either; the failure's line rotated out of both
///   logs while no check began since (skipped ones, unchanged files); and
///   the list deleted by hand. So "nothing" forgets none of the songs
///   earlier connects named ([`build`]): a later list or a check in
///   health.log does.
pub fn nothing_listed(log: &Log, version: Option<&str>, mem: &Memory) -> bool {
    let Some(v) = version.map(str::trim).filter(|v| !v.is_empty()) else { return false };
    let own = |at: &Option<usize>| at.and_then(|i| log.flushes.get(i)).is_some_and(|f| f.version.trim() == v);
    let writes = mem.lists_on.as_deref() == Some(v) || log.events.iter().any(|(at, e)| *e == Event::ListNotWritten && own(at));
    if !writes {
        return false;
    }
    let from = log.events.iter().rposition(|(_, e)| *e == Event::CheckBegan).map_or(0, |i| i + 1);
    !log.events[from..].iter().any(|(_, e)| matches!(e, Event::ListNotWritten | Event::NoRoom))
}

/// The list's entries of one kind
fn listed(list: &List, kind: Kind, by_hash: &HashMap<u64, &Named>, walk: Option<&Walk>, stat: &mut dyn FnMut(&str) -> Found) -> Option<Group> {
    let total = if kind == Kind::Unreadable { list.unreadable } else { list.froze };
    let entries: Vec<_> = list.entries.iter().filter(|e| e.kind == kind).collect();
    if total == 0 && entries.is_empty() {
        return None;
    }
    let mut items = Vec::new();
    for e in &entries {
        let text = std::str::from_utf8(&e.path).ok().filter(|_| e.findable());
        let Some(path) = text else {
            let mut item = file_item(&e.path_text(), false, false, by_hash);
            item.bytes = Some(e.bytes);
            items.push((item, None));
            continue;
        };
        let now = match stat(path) {
            Found::Gone => Some("gone"),
            Found::File { bytes, .. } if bytes != e.bytes => Some("changed"),
            _ => None,
        };
        let mut item = file_item(path, false, now != Some("gone"), by_hash);
        item.bytes.get_or_insert(e.bytes);
        item.now = now;
        items.push((item, Some(path.to_string())));
    }
    let named = items.len() as u64;
    let (rows, clusters) = rows(items, by_hash, walk);
    Some(Group {
        kind: if kind == Kind::Unreadable { "left_out" } else { "froze" },
        total: total.max(named),
        named,
        unnamed_plays: 0,
        rows,
        clusters,
    })
}

/// The list's songs left out, kept for a connect without a list (a new
/// firmware's first boot)
fn remember_list(list: &List, mem: &mut Memory) {
    let seen = list.at.as_deref().and_then(|a| a.get(..10)).map(str::to_string);
    mem.left_out = list
        .entries
        .iter()
        .filter(|e| e.kind == Kind::Unreadable && e.findable())
        .filter_map(|e| {
            let path = std::str::from_utf8(&e.path).ok()?.to_string();
            Some(Kept { path, bytes: Some(e.bytes), mtime: None, how: None, seen: seen.clone() })
        })
        .take(MAX_KEPT)
        .collect();
}

/// The latest check health.log has
#[derive(Default)]
struct Check {
    /// by the firmware installed: a flush of its version
    own: bool,
    /// its count line
    count: Option<u64>,
    /// the songs lines named since it began
    named: u64,
    ended: bool,
    /// lines lost since it began
    lost: bool,
}

/// Songs left out, by health.log's lines and those earlier connects named.
/// The count is the latest check's, when the firmware installed
/// (`version`) wrote it and no lines were lost since it began: its count
/// line, or, once it ended, those named (J70 writes the line only for some
/// left out); one not ended (a doubt, or cut short) gives its count line
/// only. Another firmware's check, lines lost, or none: no count, the songs
/// named shown. Only a count of none forgets them all.
fn left_out(log: &Log, version: Option<&str>, mem: &mut Memory, by_hash: &HashMap<u64, &Named>, walk: Option<&Walk>, stat: &mut dyn FnMut(&str) -> Found) -> Option<Group> {
    let v = version.map(str::trim).filter(|v| !v.is_empty());
    let own = |at: &Option<usize>| v.is_some_and(|v| log.flush(*at).is_some_and(|f| f.version.trim() == v));
    let mut check: Option<Check> = None;
    // a count line of the firmware installed, with no check before it
    let mut alone = None;
    for (at, e) in &log.events {
        match (e, check.as_mut()) {
            (Event::CheckBegan, _) => check = Some(Check { own: own(at), ..Check::default() }),
            (Event::Unreadable { .. }, Some(c)) => c.named = c.named.saturating_add(1),
            (Event::UnreadableCount { left_out, .. }, Some(c)) => c.count = Some(*left_out),
            (Event::UnreadableCount { left_out, .. }, None) if own(at) => alone = Some(*left_out),
            (Event::CheckEnded, Some(c)) => c.ended = true,
            (Event::NoRoom, Some(c)) => c.lost = true,
            _ => {}
        }
    }
    let count = match check {
        Some(c) if !c.own || c.lost => None,
        Some(c) if c.ended => Some(c.count.unwrap_or(c.named)),
        Some(c) => c.count,
        None => alone,
    };
    if count == Some(0) {
        mem.left_out.clear();
        return None;
    }
    // the lines' songs, the latest naming each
    let mut lines: Vec<(Shown, Option<u64>, Option<String>)> = Vec::new();
    for (at, e) in &log.events {
        if let Event::Unreadable { path, bytes } = e {
            let date = log.flush(*at).and_then(|f| f.date()).map(str::to_string);
            lines.retain(|(p, _, _)| !p.path.eq_ignore_ascii_case(&path.path));
            lines.push((path.clone(), *bytes, date));
        }
    }
    let mut items = Vec::new();
    let mut kept: Vec<Kept> = Vec::new();
    let mut shown: HashSet<String> = HashSet::new();
    for (s, bytes, date) in lines {
        let Some(path) = whole(&s, walk) else {
            let mut item = file_item(&s.path, s.cut, false, by_hash);
            item.bytes = bytes;
            items.push((item, None));
            continue;
        };
        let key = path.to_lowercase();
        if !shown.insert(key.clone()) {
            continue;
        }
        let before = mem.left_out.iter().find(|k| k.path.to_lowercase() == key);
        let size = bytes.or(before.and_then(|k| k.bytes));
        let now = match stat(&path) {
            Found::Gone => continue,
            Found::File { bytes: b, .. } => match size {
                Some(s) if s != b => Some("changed"),
                Some(_) => None,
                None => {
                    kept.push(Kept { path: path.clone(), bytes: Some(b), mtime: None, how: None, seen: date.clone() });
                    let mut item = file_item(&path, false, true, by_hash);
                    item.bytes = Some(b);
                    items.push((item, Some(path)));
                    continue;
                }
            },
            Found::Unknown => None,
        };
        if now.is_none() {
            kept.push(Kept { path: path.clone(), bytes: size, mtime: None, how: None, seen: date.clone() });
        }
        let mut item = file_item(&path, false, true, by_hash);
        item.bytes = size;
        item.now = now;
        items.push((item, Some(path)));
    }
    // those earlier connects named that are as they were
    for k in std::mem::take(&mut mem.left_out) {
        if !shown.insert(k.path.to_lowercase()) {
            continue;
        }
        match stat(&k.path) {
            Found::Gone => continue,
            Found::File { bytes, .. } if k.bytes.is_some_and(|b| b != bytes) => continue,
            _ => {}
        }
        let mut item = file_item(&k.path, false, true, by_hash);
        item.bytes = k.bytes;
        items.push((item, Some(k.path.clone())));
        kept.push(k);
    }
    kept.truncate(MAX_KEPT);
    mem.left_out = kept;
    let named = items.len() as u64;
    if named == 0 && count.is_none_or(|c| c == 0) {
        return None;
    }
    let (rows, clusters) = rows(items, by_hash, walk);
    Some(Group { kind: "left_out", total: count.unwrap_or(0).max(named), named, unnamed_plays: 0, rows, clusters })
}

/// Songs that didn't play: the lines' and those kept. A synced song goes
/// when the iTunesDB (`synced`, None unread) no longer has it or has it at
/// another size, a sideloaded one when its file goes or changes.
fn not_played(
    log: &Log,
    mem: &mut Memory,
    synced: Option<&HashMap<u64, &Named>>,
    walk: Option<&Walk>,
    stat: &mut dyn FnMut(&str) -> Found,
) -> Option<Group> {
    let none = HashMap::new();
    let by_hash = synced.unwrap_or(&none);
    let mut unnamed = 0u64;
    let mut items = Vec::new();
    // the lines' songs, the latest naming each
    let mut kept: Vec<Kept> = std::mem::take(&mut mem.not_played);
    for (at, e) in &log.events {
        match e {
            Event::NotNamed(n) => unnamed = unnamed.saturating_add(*n),
            Event::NotPlayed { path: None, .. } => unnamed = unnamed.saturating_add(1),
            Event::NotPlayed { path: Some(s), how } => {
                let date = log.flush(*at).and_then(|f| f.date()).map(str::to_string);
                let Some(path) = whole(s, walk) else {
                    let mut item = file_item(&s.path, s.cut, false, by_hash);
                    item.how = Some(*how);
                    item.date = date;
                    items.push((item, None));
                    continue;
                };
                match kept.iter_mut().find(|k| k.path.eq_ignore_ascii_case(&path)) {
                    Some(k) => {
                        k.how = Some(*how);
                        if date.is_some() {
                            k.seen = date;
                        }
                    }
                    None => kept.push(Kept { path, bytes: None, mtime: None, how: Some(*how), seen: date }),
                }
            }
            _ => {}
        }
    }
    let mut still = Vec::new();
    for mut k in kept {
        if synced_path(&k.path) {
            if let Some(db) = synced {
                let Some(n) = db.get(&path_hash(&k.path)) else { continue };
                if k.bytes.is_some_and(|b| b != n.bytes) {
                    continue;
                }
                k.bytes = Some(n.bytes);
            }
        } else {
            match stat(&k.path) {
                Found::Gone => continue,
                Found::File { bytes, mtime } => {
                    if k.bytes.is_some_and(|b| b != bytes) || (k.mtime.is_some() && k.mtime != mtime) {
                        continue;
                    }
                    k.bytes = Some(bytes);
                    k.mtime = mtime;
                }
                Found::Unknown => {}
            }
        }
        let mut item = file_item(&k.path, false, true, by_hash);
        item.how = k.how;
        item.date = k.seen.clone();
        if !item.synced {
            item.bytes = k.bytes;
        }
        items.push((item, Some(k.path.clone())));
        still.push(k);
    }
    still.truncate(MAX_KEPT);
    mem.not_played = still;
    let named = items.len() as u64;
    if named == 0 && unnamed == 0 {
        return None;
    }
    let (rows, clusters) = rows(items, by_hash, walk);
    Some(Group { kind: "not_played", total: named.saturating_add(unnamed), named, unnamed_plays: unnamed, rows, clusters })
}

/// Files the iPod froze on, by health.log, which names them only by format
/// and size
fn froze(log: &Log) -> Option<Group> {
    let mut seen: Vec<(String, u64)> = Vec::new();
    for (_, e) in &log.events {
        if let Event::Froze { format, bytes } = e {
            if !seen.iter().any(|(f, b)| f == format && b == bytes) {
                seen.push((format.clone(), *bytes));
            }
        }
    }
    if seen.is_empty() {
        return None;
    }
    let n = seen.len() as u64;
    let rows = seen.into_iter().map(|(format, bytes)| Row::File { item: Item { format: Some(format), bytes: Some(bytes), ..Item::default() } }).collect();
    Some(Group { kind: "froze", total: n, named: n, unnamed_plays: 0, rows, clusters: 0 })
}

/// Albums whose synced covers had noise: the names the lines gave, a name
/// cut short ("…...") made whole by the one album of the iTunesDB it begins.
/// The group's `named` is as many as a line listed, "?" (no known name)
/// too, so that "the iPod named the first 4" is so when one is a "?": the
/// rows are the names.
fn noise(log: &Log, named: Option<&[Named]>) -> Option<Group> {
    let mut total = 0u64;
    let mut names: Vec<String> = Vec::new();
    let mut listed = 0u64;
    let mut any = false;
    let albums: Vec<&str> = {
        let mut a: Vec<&str> = named.unwrap_or(&[]).iter().map(|n| n.album.as_str()).filter(|a| !a.is_empty()).collect();
        a.sort_unstable();
        a.dedup();
        a
    };
    for (_, e) in &log.events {
        if let Event::Noise { albums: n, names: list, unknown } = e {
            any = true;
            total = total.max(*n);
            listed = listed.max((list.len() as u64).saturating_add(*unknown));
            for name in list {
                let name = match name.strip_suffix("...") {
                    Some(prefix) => {
                        let mut m = albums.iter().filter(|a| a.starts_with(prefix));
                        match (m.next(), m.next()) {
                            (Some(a), None) => a.to_string(),
                            _ => format!("{prefix}…"),
                        }
                    }
                    None => name.clone(),
                };
                if !names.iter().any(|n| n.to_lowercase() == name.to_lowercase()) {
                    names.push(name);
                }
            }
        }
    }
    if !any {
        return None;
    }
    let named = (names.len() as u64).max(listed);
    let rows = names.into_iter().map(|name| Row::File { item: Item { name, ..Item::default() } }).collect();
    Some(Group { kind: "noise", total: total.max(named), named, unnamed_plays: 0, rows, clusters: 0 })
}

/// The Covers card's pictures: those it can't show, counted, and those it
/// can't read, each by its song or folder
fn pictures(c: &CoversState) -> Vec<Group> {
    let mut out = Vec::new();
    if c.cant_show > 0 {
        let n = c.cant_show as u64;
        out.push(Group { kind: "cant_show", total: n, named: 0, unnamed_plays: 0, rows: Vec::new(), clusters: 0 });
    }
    if !c.unreadable.is_empty() {
        let rows: Vec<Row> = c
            .unreadable
            .iter()
            .map(|p| {
                let path = if p.folder { folder_of(&p.song) } else { p.song.as_str() };
                let mut parts: Vec<String> = path.split('/').filter(|x| !x.is_empty()).map(str::to_string).collect();
                let name = parts.pop().unwrap_or_default();
                let picture = Some(if p.folder { "folder" } else { "own" });
                Row::File { item: Item { name, parent: parts, reveal: Some(path.to_string()), picture, ..Item::default() } }
            })
            .collect();
        let n = rows.len() as u64;
        out.push(Group { kind: "pictures", total: n, named: n, unnamed_plays: 0, rows, clusters: 0 });
    }
    out
}

#[cfg(test)]
#[path = "report_tests.rs"]
mod tests;
