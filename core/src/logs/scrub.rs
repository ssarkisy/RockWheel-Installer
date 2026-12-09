//! "Leave out song names and paths": the logs' text with each name it holds
//! replaced, and the replacements marked for the preview.
//!
//! - A path on one of the firmware's volumes (`/<HDD0>/…`, apps/health_log.c
//!   and tagcache.c name songs so) runs to the line's end, as every line
//!   naming a song has it last; `Music/` or `iPod_Control/Music/` and the
//!   extension stay, the rest becomes `<song N>` (`<file N>` for other than
//!   audio). The same path has the same number in every file.
//! - A path cut to its end (`: .../Album/03 Song.mp3`) takes the number of
//!   the whole path it ends, when one was met.
//! - An album list of a covers line (itunesdb.c noise_albums_text(): "A; B",
//!   "the first 4: A; B; C; D", "?" unknown) becomes `<album N>`, and so
//!   does 2.2.1's one album after "the first " (covers_album()).
//! - Any other path-like run (a `/` beginning a word, with another `/` or a
//!   dot after it, to the next ": " or the line's end; right after ": ", any
//!   run, to the line's end) becomes `<song N>` or `<file N>` with its
//!   extension, as above, but without a `Music/` folder: only a volume's
//!   path keeps that. Development builds' lines name playlists so, and 2.1
//!   to 2.2.1 songs.
//!   The firmware's own folder (`/.rockbox` and what is in it) stays.
//! - In accessory.log, a packet's bytes that read as text (4 or more
//!   printable or UTF-8 bytes in a row, or 2 or more ended by a NUL, as
//!   iAP's strings are) become `xx`: titles, the iPod's and a car's names.
//! - The iPod's name and mount point become `<iPod>`, the home folder `~`,
//!   another user's folder name `<user>` (rw_core::report::scrub's rules).

use std::collections::HashMap;
use std::path::Path;

/// A piece of the text: as written, or a stand-in for what was left out
#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize)]
pub struct Part {
    pub t: String,
    #[serde(skip_serializing_if = "std::ops::Not::not")]
    pub m: bool,
}

/// One file with names left out
#[derive(Debug, Clone, serde::Serialize)]
pub struct Scrubbed {
    pub name: &'static str,
    pub parts: Vec<Part>,
    /// lines where a name was left out
    pub named_lines: usize,
    /// accessory.log's lines where a packet's text was left out
    pub car_lines: usize,
}

impl Scrubbed {
    pub fn text(&self) -> String {
        self.parts.iter().map(|p| p.t.as_str()).collect()
    }
}

/// The pieces, the same kind joined
#[derive(Default)]
struct Out {
    parts: Vec<Part>,
    marked: bool,
}

impl Out {
    fn push(&mut self, t: &str, m: bool) {
        if t.is_empty() {
            return;
        }
        self.marked |= m;
        match self.parts.last_mut() {
            Some(last) if last.m == m => last.t.push_str(t),
            _ => self.parts.push(Part { t: t.to_string(), m }),
        }
    }
}

/// Audio files' extensions: such a file is a `<song N>`
const AUDIO: [&str; 24] = [
    "mp3", "mp2", "mpa", "m4a", "m4b", "mp4", "aac", "alac", "flac", "fla", "ogg", "oga", "opus", "wma", "wav", "aif", "aiff",
    "ape", "mpc", "wv", "spx", "tta", "shn", "mka",
];

/// Numbers the stand-ins, the same for the same name across the files
pub struct Scrubber {
    /// the volume paths met, lower case, from their volume's root
    /// ("/music/a/b.mp3"): a cut path's whole one
    full: Vec<String>,
    songs: HashMap<String, usize>,
    files: HashMap<String, usize>,
    albums: HashMap<String, usize>,
    /// longest first, ASCII letters in lower case: found in any case
    private: Vec<String>,
    home: Option<String>,
}

impl Scrubber {
    /// `private`: the iPod's name and its mount point; `home`: this
    /// computer's home folder. A name of 1 character, or just "iPod" (the
    /// firmware's lines say iPod), isn't looked for.
    pub fn new(private: &[String], home: Option<&Path>) -> Scrubber {
        let mut private: Vec<String> =
            private.iter().filter(|p| p.chars().count() >= 2 && !p.eq_ignore_ascii_case("ipod")).map(|p| p.to_ascii_lowercase()).collect();
        private.sort_by_key(|p| std::cmp::Reverse(p.len()));
        private.dedup();
        let home = home.map(|h| h.to_string_lossy().into_owned()).filter(|h| h.len() > 1);
        Scrubber { full: Vec::new(), songs: HashMap::new(), files: HashMap::new(), albums: HashMap::new(), private, home }
    }

    /// The whole paths of a text, before any file is scrubbed: a cut path
    /// in an earlier file then takes the number of one met later
    pub fn learn(&mut self, text: &str) {
        for line in text.lines() {
            if let Some((_, after)) = volume_path(line) {
                let p = format!("/{}", line[after..].trim_end_matches('\r')).to_lowercase();
                if !self.full.contains(&p) {
                    self.full.push(p);
                }
            }
        }
    }

    /// One file's text with names left out
    pub fn file(&mut self, name: &'static str, text: &str) -> Scrubbed {
        let accessory = name.starts_with("accessory");
        let mut out = Out::default();
        let (mut named_lines, mut car_lines) = (0, 0);
        for line in text.split_inclusive('\n') {
            let body = line.strip_suffix('\n').unwrap_or(line);
            let end = &line[body.len()..];
            let (body, cr) = match body.strip_suffix('\r') {
                Some(b) => (b, "\r"),
                None => (body, ""),
            };
            let (named, car) = self.line(body, accessory, &mut out);
            named_lines += named as usize;
            car_lines += car as usize;
            out.push(cr, false);
            out.push(end, false);
        }
        Scrubbed { name, parts: out.parts, named_lines, car_lines }
    }

    /// (a name left out, a packet's text left out)
    fn line(&mut self, line: &str, accessory: bool, out: &mut Out) -> (bool, bool) {
        if !accessory {
            return (self.text(line, out), false);
        }
        let mut named = false;
        let mut at = 0;
        let marks = hex_text(line);
        for &(a, b) in &marks {
            named |= self.text(&line[at..a], out);
            let xx: Vec<&str> = line[a..b].split(' ').map(|t| if t.is_empty() { "" } else { "xx" }).collect();
            out.push(&xx.join(" "), true);
            at = b;
        }
        named |= self.text(&line[at..], out);
        (named, !marks.is_empty())
    }

    /// Text without packets: albums, paths, then the iPod's and the person's
    /// names; true if anything was left out
    fn text(&mut self, s: &str, out: &mut Out) -> bool {
        let before = out.marked;
        out.marked = false;
        self.paths(s, out);
        let marked = out.marked;
        out.marked |= before;
        marked
    }

    fn paths(&mut self, s: &str, out: &mut Out) {
        match covers_album(s) {
            Some(Albums::List(at)) => {
                self.plain(&s[..at], out);
                self.albums(&s[at..], out);
                return;
            }
            Some(Albums::One(at, end)) => {
                self.plain(&s[..at], out);
                self.album(&s[at..end], out);
                self.plain(&s[end..], out);
                return;
            }
            None => {}
        }
        let vol = volume_path(s).map(|(a, b)| (a, Some(b)));
        let cut = s.find(": ...").map(|i| i + 2);
        let generic = generic_path(s);
        let first = [vol.map(|v| v.0), cut, generic.map(|g| g.0)].into_iter().flatten().min();
        let Some(start) = first else {
            self.plain(s, out);
            return;
        };
        self.plain(&s[..start], out);
        if let Some((_, Some(after))) = vol.filter(|v| v.0 == start) {
            self.volume(&s[start..after], &s[after..], out);
        } else if cut == Some(start) {
            self.cut(&s[start..], out);
        } else if let Some((_, end)) = generic {
            self.generic(&s[start..end], out);
            self.paths(&s[end..], out);
        }
    }

    /// `/<HDD0>/` and the path after it
    fn volume(&mut self, marker: &str, rest: &str, out: &mut Out) {
        out.push(marker, false);
        let lower = rest.to_lowercase();
        if lower.starts_with(".rockbox/") || lower == ".rockbox" {
            out.push(rest, false);
            return;
        }
        let keep = ["ipod_control/music/", "music/"].iter().find(|k| lower.starts_with(*k)).map_or(0, |k| k.len());
        out.push(&rest[..keep], false);
        let key = format!("/{lower}");
        self.name(&rest[keep..], key, out);
    }

    /// `...` and the path's last bytes after it: from a `/` among them, or
    /// with none, from a character's first byte (health_note_song(),
    /// tagcache.c unreadable_name())
    fn cut(&mut self, s: &str, out: &mut Out) {
        out.push("...", false);
        let tail = &s[3..];
        let lower = tail.to_lowercase();
        let key = self.full.iter().find(|f| f.ends_with(&lower)).cloned().unwrap_or_else(|| format!("...{lower}"));
        let name = match tail.strip_prefix('/') {
            Some(t) => {
                out.push("/", false);
                t
            }
            None => tail,
        };
        self.name(name, key, out);
    }

    fn generic(&mut self, s: &str, out: &mut Out) {
        out.push("/", false);
        let key = format!("?{}", s.to_lowercase());
        self.name(&s[1..], key, out);
    }

    /// The name part of a path, its extension kept: `<song N>.mp3`
    fn name(&mut self, s: &str, key: String, out: &mut Out) {
        if s.is_empty() {
            return;
        }
        let last = s.rfind('/').map_or(s, |i| &s[i + 1..]);
        let ext = last.rfind('.').map(|i| &last[i + 1..]).filter(|e| (1..=5).contains(&e.len()) && e.bytes().all(|c| c.is_ascii_alphanumeric()));
        let (stem, ext) = match ext {
            Some(e) => (&s[..s.len() - e.len() - 1], Some(e)),
            None => (s, None),
        };
        let song = ext.is_some_and(|e| AUDIO.contains(&e.to_ascii_lowercase().as_str()));
        let (table, word) = if song { (&mut self.songs, "song") } else { (&mut self.files, "file") };
        let n = table.len() + 1;
        let n = *table.entry(key).or_insert(n);
        if !stem.is_empty() {
            out.push(&format!("<{word} {n}>"), true);
        }
        if let Some(e) = ext {
            out.push(".", false);
            out.push(e, false);
        }
    }

    /// "A; B" or "the first 4: A; B; C; D"
    fn albums(&mut self, s: &str, out: &mut Out) {
        let mut rest = s;
        if let Some(r) = rest.strip_prefix("the first ") {
            let digits = r.bytes().take_while(u8::is_ascii_digit).count();
            if digits > 0 && r[digits..].starts_with(": ") {
                let n = "the first ".len() + digits + 2;
                out.push(&s[..n], false);
                rest = &s[n..];
            }
        }
        for (i, name) in rest.split("; ").enumerate() {
            if i > 0 {
                out.push("; ", false);
            }
            self.album(name, out);
        }
    }

    /// One album's name; "?", the firmware's unknown album, stays
    fn album(&mut self, name: &str, out: &mut Out) {
        if name == "?" || name.is_empty() {
            out.push(name, false);
            return;
        }
        let n = self.albums.len() + 1;
        let n = *self.albums.entry(name.to_lowercase()).or_insert(n);
        out.push(&format!("<album {n}>"), true);
    }

    /// The iPod's name and mount point, the home folder, other users'
    /// folders' names
    fn plain(&self, s: &str, out: &mut Out) {
        let mut rest = s;
        while !rest.is_empty() {
            // the earliest of the names, the longest first at one place
            let mut best: Option<(usize, usize, &str)> = None;
            let mut take = |at: Option<usize>, len: usize, with: &'static str| {
                if let Some(at) = at {
                    if best.is_none_or(|(b, l, _)| at < b || (at == b && len > l)) {
                        best = Some((at, len, with));
                    }
                }
            };
            let lower = rest.to_ascii_lowercase();
            for p in &self.private {
                take(lower.find(p.as_str()), p.len(), "<iPod>");
            }
            if let Some(h) = &self.home {
                take(rest.find(h.as_str()), h.len(), "~");
            }
            for root in ["/Users/", "\\Users\\", "/home/", "/run/media/", "/media/"] {
                let mut from = 0;
                while let Some(i) = rest[from..].find(root) {
                    let at = from + i + root.len();
                    let end = rest[at..].find(['/', '\\', ' ', '"', '\'', '\n', ')', ':']).map_or(rest.len(), |e| at + e);
                    let user = &rest[at..end];
                    if !user.is_empty() && user != "Shared" {
                        take(Some(at), end - at, "<user>");
                        break;
                    }
                    from = end.max(at);
                }
            }
            let Some((at, len, with)) = best else {
                out.push(rest, false);
                return;
            };
            out.push(&rest[..at], false);
            out.push(with, true);
            rest = &rest[at + len..];
        }
    }
}

/// Where a volume's path begins (`/<HDD0>/`), and where its path from the
/// volume's root begins after it
fn volume_path(s: &str) -> Option<(usize, usize)> {
    let b = s.as_bytes();
    let mut from = 0;
    while let Some(k) = s[from..].find("/<") {
        let i = from + k;
        let rest = &b[i + 2..];
        let letters = rest.iter().take_while(|c| c.is_ascii_alphabetic()).count();
        let digits = rest[letters..].iter().take_while(|c| c.is_ascii_digit()).count();
        if letters > 0 && digits > 0 && rest.get(letters + digits) == Some(&b'>') && rest.get(letters + digits + 1) == Some(&b'/') {
            return Some((i, i + 2 + letters + digits + 2));
        }
        from = i + 2;
    }
    None
}

/// A path-like run without a volume: from a `/` that begins a word, with
/// another `/` or a dot in it, to the next ": " or the end. One right after
/// ": " needs neither and runs to the line's end: that is how the firmware
/// names a file last, as 2.1 to 2.2.1 do songs without a volume ("its file
/// gone: /Music/…"); a song's name can hold a ": " of its own, and 2.2.1's
/// line, cut at 255 bytes, can end inside a top-level folder's name. The
/// firmware's own folder stays: `/.rockbox` and what is in it, not a folder
/// whose name only begins so (`/.rockbox_old/…`).
///
/// A name may begin with a digit (`/2Pac/…`, `/2024 Mix.m3u8`) or, after
/// ": ", a space (`/ Leading Space/…`). Elsewhere "/ " is text ("5 used / 9
/// avail"); `<` and a second `/` begin no FAT name (`/<HDD0>/` is
/// volume_path()'s).
fn generic_path(s: &str) -> Option<(usize, usize)> {
    let b = s.as_bytes();
    for i in 0..b.len() {
        if b[i] != b'/' || !(i == 0 || matches!(b[i - 1], b' ' | b'(' | b'"' | b'\'' | b'=' | b'[')) {
            continue;
        }
        let last = s[..i].ends_with(": ");
        match b.get(i + 1) {
            None | Some(b'/' | b'<') => continue,
            Some(b' ') if !last => continue,
            _ => {}
        }
        let end = if last { s.len() } else { s[i..].find(": ").map_or(s.len(), |e| i + e) };
        let run = &s[i..end];
        let lower = run.to_ascii_lowercase();
        let own = lower == "/.rockbox" || lower.starts_with("/.rockbox/");
        if own || !(last || run[1..].contains('/') || run.contains('.')) {
            continue;
        }
        return Some((i, end));
    }
    None
}

/// The albums a covers line names
enum Albums {
    /// J70's list, from here to the line's end: "A; B", "the first 4: A; B"
    List(usize),
    /// one album, from the first place to the second
    One(usize, usize),
}

/// Where a covers line names albums of noise (itunesdb.c):
/// - J70's two lines end in a list, after " albums: ";
/// - 2.2.1's name one after "the first ": "covers: 3 frames looked like
///   noise, the first <album>" to the line's end, and "covers: the check
///   for noise of the slides made before done, 40 looked at, 2 made again,
///   the first <album>, the check 812 ms" up to that last ", the check N ms".
///
/// So in any other covers line too, what follows "the first " is taken for
/// an album, up to a last ", the check N ms" or the line's end: a line cut
/// short at the firmware's limit has no end of its own, and the first of
/// 2.2.1's lines none at all, whatever the album's name holds.
fn covers_album(s: &str) -> Option<Albums> {
    let i = s.find("covers: ")?;
    let rest = &s[i..];
    if rest.contains(" frames looked like noise, of ") || rest.contains("covers: the slides the check found made of noise were of ") {
        if let Some(j) = rest.find(" albums: ") {
            return Some(Albums::List(i + j + " albums: ".len()));
        }
    }
    let first = rest.find("the first ")?;
    let at = i + first + "the first ".len();
    const CHECK: &str = ", the check ";
    let to_end = rest[..first].ends_with(" frames looked like noise, ");
    let end = match s[at..].rfind(CHECK) {
        Some(e) if !to_end && is_ms(&s[at + e + CHECK.len()..]) => at + e,
        _ => s.len(),
    };
    Some(Albums::One(at, end))
}

/// "812 ms" and nothing after it
fn is_ms(s: &str) -> bool {
    s.strip_suffix(" ms").is_some_and(|n| !n.is_empty() && n.bytes().all(|c| c.is_ascii_digit()))
}

/// A byte that can be text: printable ASCII, or part of UTF-8 (never 0xc0,
/// 0xc1 or 0xf5 on, so not iAP's 0xff 0x55 start)
fn texty(b: u8) -> bool {
    (0x20..=0x7e).contains(&b) || (0x80..=0xbf).contains(&b) || (0xc2..=0xf4).contains(&b)
}

/// The places in an accessory.log line of a packet's bytes that read as
/// text, each from a byte's first digit to its last's end
fn hex_text(line: &str) -> Vec<(usize, usize)> {
    let mut toks: Vec<(usize, &str)> = Vec::new();
    let mut pos = 0;
    for t in line.split(' ') {
        toks.push((pos, t));
        pos += t.len() + 1;
    }
    let is_hex = |t: &str| t.len() == 2 && t.bytes().all(|c| c.is_ascii_hexdigit());
    let mut out = Vec::new();
    let mut i = 0;
    while i < toks.len() {
        if !is_hex(toks[i].1) {
            i += 1;
            continue;
        }
        let start = i;
        while i < toks.len() && is_hex(toks[i].1) {
            i += 1;
        }
        // a few hex-like words aren't a packet
        if i - start < 4 {
            continue;
        }
        let run = &toks[start..i];
        let bytes: Vec<u8> = run.iter().map(|(_, t)| u8::from_str_radix(t, 16).unwrap_or(0)).collect();
        let mut k = 0;
        while k < bytes.len() {
            let j = k + bytes[k..].iter().take_while(|&&c| texty(c)).count();
            let len = j - k;
            if len >= 4 || (len >= 2 && bytes.get(j) == Some(&0)) {
                out.push((run[k].0, run[j - 1].0 + 2));
            }
            k = j.max(k + 1);
        }
    }
    out
}
