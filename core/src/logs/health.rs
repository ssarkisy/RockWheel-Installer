//! health.log's lines the damaged files' report reads, by the RockWheel
//! firmware's format strings:
//!
//! - a flush's header, `--- %04d-%02d-%02d %02d:%02d:%02d, %ld s after
//!   start, %s` or `--- %ld s after start, %s` (health_log.c), then its
//!   notes, each `<seconds> <text>`;
//! - K1, songs the library check leaves out (tagcache.c unreadable_add(),
//!   unreadable_as_before(), check_outside()): `library check: an
//!   unreadable song of %ld bytes, %lu read, %s: %s%s`, `library check: an
//!   unreadable song's size not read: %s%s`, `library check: unreadable as
//!   before, not parsed: %ld bytes, %s: %s%s`, `library scan: unreadable as
//!   before, not parsed: %ld bytes: %s%s`, and the check's count `library
//!   check: unreadable songs left out %u, remembered %u with %lu bytes, not
//!   named %u, not parsed again %u`; a check begins with `library check:
//!   changed (…`, `library check: no fingerprint (…` or `library check
//!   after the import, …` and ends with `library check: fingerprint
//!   saved|not saved|not written`, but for a `no fingerprint (…)` whose
//!   doubt left nothing to save: that check writes no end line; and
//!   `library check: the damaged files' list not written (%s)`, the
//!   firmware's damaged.txt removed for a failed write (damaged_end());
//! - K2, songs that didn't play (playback.c, codec_thread.c, codec_cop.c,
//!   each through health_note_song(), which adds `: <path>`): `codec: a
//!   song not played, its tags not made out`, `codec: %s ended on an error
//!   before any sound, from its start or a seek`, `… on the CPU after sound
//!   began or a seek`, `… on the COP after sound began or a seek` (that one
//!   also without a path), and the flush's `%u more failed plays of songs
//!   not named`;
//! - K3 (itunesdb.c): `covers: %lu frames looked like noise, of %lu
//!   albums: %s` and `covers: the slides the check found made of noise were
//!   of %lu albums: %s`;
//! - K5 (tagcache.c scan_guard_*()): `scan: %s file of %lu bytes left out
//!   until it changes: reading its tags %s` and `scan: %s file of %lu bytes
//!   left out, as reading its tags didn't end at an earlier boot`, which
//!   name no path;
//! - K6 (health_log.c): `usb: the disk given back %s an eject, after %lu
//!   writes by the computer; its marks: %s`;
//! - the flush's `%d more lines found no room`, lines lost (health_log.c).
//!
//! Paths are the firmware's, `/<HDD0>/Music/…`, or their last bytes after
//! `...` when they are long. RockWheel 2.2.1 and before write the check's
//! begin and end lines and `size not read:` as J70 does, with paths
//! without a volume; their other lines of unreadable songs, in other forms,
//! aren't read ([`Event::j70`]).

/// A path as a line names it
#[derive(Debug, Clone, PartialEq, Eq, Hash)]
pub struct Shown {
    /// from the volume's root, `/Music/A/b.mp3`; or the end of one after
    /// `...`, from a `/` or a character's first byte
    pub path: String,
    pub cut: bool,
    /// the firmware's volume, "HDD0"; None for a path without one
    pub volume: Option<String>,
}

impl Shown {
    fn parse(s: &str) -> Option<Shown> {
        let s = s.trim_end_matches('\r');
        if s.is_empty() || s == "?" {
            return None;
        }
        if let Some(tail) = s.strip_prefix("...") {
            return Some(Shown { path: tail.to_string(), cut: true, volume: None });
        }
        if let Some(rest) = s.strip_prefix("/<") {
            let close = rest.find(">/")?;
            let vol = &rest[..close];
            if vol.is_empty() || !vol.bytes().all(|c| c.is_ascii_alphanumeric()) {
                return None;
            }
            return Some(Shown { path: rest[close + 1..].to_string(), cut: false, volume: Some(vol.to_string()) });
        }
        s.starts_with('/').then(|| Shown { path: s.to_string(), cut: false, volume: None })
    }

    /// On the first volume, the one the computer mounts, and whole
    pub fn findable(&self) -> bool {
        !self.cut && self.volume.as_deref().is_none_or(|v| v == "HDD0")
    }

    /// In Finder's (iTunes') folder: a synced song
    pub fn synced(&self) -> bool {
        self.path.to_ascii_lowercase().starts_with("/ipod_control/")
    }
}

/// How a song didn't play
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, serde::Serialize, serde::Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum How {
    /// its tags couldn't be made out
    Tags,
    /// an error before any sound
    Before,
    /// an error after the sound began
    After,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Event {
    /// K1: a song left out, its tags unreadable; `bytes` None where its
    /// size wasn't read
    Unreadable { path: Shown, bytes: Option<u64> },
    /// K1: the check's count of them, and of those it didn't name
    UnreadableCount { left_out: u64, not_named: u64 },
    /// a library check began; and ended
    CheckBegan,
    CheckEnded,
    /// that check's damaged.txt removed for a failed write
    ListNotWritten,
    /// K2; `path` None for one not named
    NotPlayed { path: Option<Shown>, how: How },
    /// K2: plays that failed and weren't named, at a flush
    NotNamed(u64),
    /// K3: albums whose covers had noise, `names` those named, of `albums`
    /// in all; `unknown` those the list has as "?", of no known name
    Noise { albums: u64, names: Vec<String>, unknown: u64 },
    /// K5: a file left out for freezing the iPod, by its format and size
    Froze { format: String, bytes: u64 },
    /// K6: given back without an eject after the computer wrote to it
    Unplugged,
    /// the flush's `%d more lines found no room`: lines since the last
    /// flush lost, of any kind
    NoRoom,
}

impl Event {
    /// A line only J70's firmware (RockWheel 2.3) writes: 2.2.1 and before
    /// write the check's begin and end lines, `size not read:`, the scan's
    /// K5 lines, the COP's failed play without a path and the flush's lost
    /// lines too, but none of these
    pub fn j70(&self) -> bool {
        match self {
            Event::Unreadable { bytes, .. } => bytes.is_some(),
            Event::NotPlayed { path, how } => path.is_some() || *how != How::After,
            Event::UnreadableCount { .. } | Event::ListNotWritten | Event::NotNamed(_) | Event::Noise { .. } | Event::Unplugged => true,
            Event::CheckBegan | Event::CheckEnded | Event::Froze { .. } | Event::NoRoom => false,
        }
    }
}

/// A flush: when, as the iPod's clock had it (None unset), and the version
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Flush {
    /// "YYYY-MM-DD HH:MM:SS"
    pub at: Option<String>,
    pub version: String,
}

impl Flush {
    pub fn date(&self) -> Option<&str> {
        self.at.as_deref().map(|a| &a[..10])
    }
}

/// The lines read, oldest first: each event with its flush's index (None:
/// before any header)
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct Log {
    pub flushes: Vec<Flush>,
    pub events: Vec<(Option<usize>, Event)>,
}

impl Log {
    /// A file's lines after those already read: health.old.log first, then
    /// health.log
    pub fn read(&mut self, text: &str) {
        for line in text.lines() {
            let line = line.trim_end_matches('\r');
            if let Some(h) = line.strip_prefix("--- ") {
                if let Some(f) = header(h) {
                    self.flushes.push(f);
                }
                continue;
            }
            let at = self.flushes.len().checked_sub(1);
            if let Some(e) = event(line) {
                self.events.push((at, e));
            }
        }
    }

    pub fn flush(&self, at: Option<usize>) -> Option<&Flush> {
        at.and_then(|i| self.flushes.get(i))
    }
}

fn number(s: &str) -> Option<(u64, &str)> {
    let n = s.bytes().take_while(u8::is_ascii_digit).count();
    if n == 0 || n > 19 {
        return None;
    }
    Some((s[..n].parse().ok()?, &s[n..]))
}

/// After `--- `
fn header(h: &str) -> Option<Flush> {
    let date_ok = |d: &[u8]| {
        d.len() == 19
            && d.iter().enumerate().all(|(i, c)| match i {
                4 | 7 => *c == b'-',
                10 => *c == b' ',
                13 | 16 => *c == b':',
                _ => c.is_ascii_digit(),
            })
    };
    let (at, rest) = match h.get(..21) {
        Some(d) if date_ok(&d.as_bytes()[..19]) && d.ends_with(", ") => (Some(d[..19].to_string()), &h[21..]),
        _ => (None, h),
    };
    let (_, rest) = number(rest)?;
    let version = rest.strip_prefix(" s after start, ")?;
    Some(Flush { at, version: version.to_string() })
}

/// A note's text, without its seconds: what the report reads, or None
fn event(line: &str) -> Option<Event> {
    // the flush's own line, after its notes (health_log.c flush())
    if let Some(r) = line.strip_suffix(" more failed plays of songs not named") {
        let (n, rest) = number(r)?;
        return rest.is_empty().then_some(Event::NotNamed(n));
    }
    if let Some(r) = line.strip_suffix(" more lines found no room") {
        let (_, rest) = number(r)?;
        return rest.is_empty().then_some(Event::NoRoom);
    }
    // `<seconds> `, which the flush's own lines have not
    let text = match number(line) {
        Some((_, rest)) if rest.starts_with(' ') => &rest[1..],
        _ => line,
    };
    if let Some(r) = text.strip_prefix("library check: an unreadable song of ") {
        let (bytes, r) = number(r)?;
        let r = r.strip_prefix(" bytes, ")?;
        let (_, r) = number(r)?;
        let r = r.strip_prefix(" read, ")?;
        let (_, path) = r.split_once(": ")?;
        return Some(Event::Unreadable { path: Shown::parse(path)?, bytes: Some(bytes) });
    }
    if let Some(path) = text.strip_prefix("library check: an unreadable song's size not read: ") {
        return Some(Event::Unreadable { path: Shown::parse(path)?, bytes: None });
    }
    if let Some(r) = text.strip_prefix("library check: unreadable as before, not parsed: ") {
        let (bytes, r) = number(r)?;
        let r = r.strip_prefix(" bytes, ")?;
        let (_, path) = r.split_once(": ")?;
        return Some(Event::Unreadable { path: Shown::parse(path)?, bytes: Some(bytes) });
    }
    if let Some(r) = text.strip_prefix("library scan: unreadable as before, not parsed: ") {
        let (bytes, r) = number(r)?;
        let path = r.strip_prefix(" bytes: ")?;
        return Some(Event::Unreadable { path: Shown::parse(path)?, bytes: Some(bytes) });
    }
    if let Some(r) = text.strip_prefix("library check: unreadable songs left out ") {
        let (left_out, r) = number(r)?;
        let (_, r) = number(r.strip_prefix(", remembered ")?)?;
        let (_, r) = number(r.strip_prefix(" with ")?)?;
        let (not_named, _) = number(r.strip_prefix(" bytes, not named ")?)?;
        return Some(Event::UnreadableCount { left_out, not_named });
    }
    if ["library check: changed (", "library check: no fingerprint (", "library check after the import, "].iter().any(|p| text.starts_with(p)) {
        return Some(Event::CheckBegan);
    }
    if text.starts_with("library check: the damaged files' list not written") {
        return Some(Event::ListNotWritten);
    }
    if ["library check: fingerprint saved", "library check: fingerprint not saved", "library check: fingerprint not written"]
        .iter()
        .any(|p| text.starts_with(p))
    {
        return Some(Event::CheckEnded);
    }
    if let Some(r) = text.strip_prefix("codec: ") {
        if let Some(path) = r.strip_prefix("a song not played, its tags not made out: ") {
            return Some(Event::NotPlayed { path: Shown::parse(path), how: How::Tags });
        }
        let (_, r) = r.split_once(" ended on an error ")?;
        let (how, rest) = if let Some(rest) = r.strip_prefix("before any sound, from its start or a seek") {
            (How::Before, rest)
        } else {
            let rest = r
                .strip_prefix("on the CPU after sound began or a seek")
                .or_else(|| r.strip_prefix("on the COP after sound began or a seek"))?;
            (How::After, rest)
        };
        let path = match rest.strip_prefix(": ") {
            Some(p) => Shown::parse(p),
            None if rest.is_empty() => None,
            None => return None,
        };
        return Some(Event::NotPlayed { path, how });
    }
    if let Some(r) = text.strip_prefix("covers: ") {
        let r = if let Some(r) = r.strip_prefix("the slides the check found made of noise were of ") {
            r
        } else {
            let (frames, r) = number(r)?;
            let _ = frames;
            r.strip_prefix(" frames looked like noise, of ")?
        };
        let (albums, r) = number(r)?;
        let mut list = r.strip_prefix(" albums: ")?;
        if let Some(rest) = list.strip_prefix("the first ") {
            if let Some((_, after)) = number(rest).filter(|(_, a)| a.starts_with(": ")) {
                list = &after[2..];
            }
        }
        let names = list.split("; ").filter(|n| !n.is_empty() && *n != "?").map(str::to_string).collect();
        let unknown = list.split("; ").filter(|n| *n == "?").count() as u64;
        return Some(Event::Noise { albums, names, unknown });
    }
    if let Some(r) = text.strip_prefix("scan: ") {
        let (format, r) = r.split_once(" file of ")?;
        let (bytes, r) = number(r)?;
        let left = r.starts_with(" bytes left out until it changes: reading its tags ")
            || r == " bytes left out, as reading its tags didn't end at an earlier boot";
        return left.then(|| Event::Froze { format: format.to_string(), bytes });
    }
    if let Some(r) = text.strip_prefix("usb: the disk given back without an eject, after ") {
        let (writes, r) = number(r)?;
        return (writes > 0 && r.starts_with(" writes by the computer")).then_some(Event::Unplugged);
    }
    None
}

#[cfg(test)]
mod tests {
    use super::*;

    /// The firmware's format strings with their arguments, as it writes
    /// them: each a line the parser takes
    fn note(secs: u32, text: &str) -> String {
        format!("{secs} {text}\n")
    }

    fn one(line: &str) -> Option<Event> {
        let mut log = Log::default();
        log.read(line);
        log.events.pop().map(|(_, e)| e)
    }

    fn vol(p: &str) -> Shown {
        Shown { path: p.into(), cut: false, volume: Some("HDD0".into()) }
    }

    #[test]
    fn headers_with_and_without_a_clock() {
        let mut log = Log::default();
        log.read("--- 2026-12-08 09:14:02, 5321 s after start, 2.3.0\n5290 battery: 3890 mV\n--- 85 s after start, 73831a8bd9M-261208\n");
        assert_eq!(log.flushes[0], Flush { at: Some("2026-12-08 09:14:02".into()), version: "2.3.0".into() });
        assert_eq!(log.flushes[0].date(), Some("2026-12-08"));
        assert_eq!(log.flushes[1], Flush { at: None, version: "73831a8bd9M-261208".into() });
        assert!(log.events.is_empty());
    }

    #[test]
    fn k1_lines() {
        // "library check: an unreadable song of %ld bytes, %lu read, %s: %s%s"
        for what in ["remembered", "past those remembered", "too big to remember", "over 16 MB in all"] {
            let l = note(5290, &format!("library check: an unreadable song of 4194304 bytes, 1048576 read, {what}: /<HDD0>/Music/Demo Artist/03 Broken.mp3"));
            assert_eq!(one(&l), Some(Event::Unreadable { path: vol("/Music/Demo Artist/03 Broken.mp3"), bytes: Some(4194304) }), "{what}");
        }
        // cut: "..." and the last 128 bytes from a '/'
        let l = note(5290, "library check: an unreadable song of 12 bytes, 12 read, remembered: .../Long Album Name/01 Song.mp3");
        assert_eq!(one(&l), Some(Event::Unreadable { path: Shown { path: "/Long Album Name/01 Song.mp3".into(), cut: true, volume: None }, bytes: Some(12) }));
        // "library check: an unreadable song's size not read: %s%s"
        let l = note(7, "library check: an unreadable song's size not read: /<HDD0>/Music/x.mp3");
        assert_eq!(one(&l), Some(Event::Unreadable { path: vol("/Music/x.mp3"), bytes: None }));
        // "library check: unreadable as before, not parsed: %ld bytes, %s: %s%s"
        let l = note(7, "library check: unreadable as before, not parsed: 2097152 bytes, remembered: /<HDD0>/Music/A: B/x.mp3");
        assert_eq!(one(&l), Some(Event::Unreadable { path: vol("/Music/A: B/x.mp3"), bytes: Some(2097152) }));
        // "library scan: unreadable as before, not parsed: %ld bytes: %s%s"
        let l = note(7, "library scan: unreadable as before, not parsed: 2097152 bytes: /<HDD0>/Music/x.mp3");
        assert_eq!(one(&l), Some(Event::Unreadable { path: vol("/Music/x.mp3"), bytes: Some(2097152) }));
        let l = note(7, "library check: unreadable songs left out 312, remembered 8 with 9437184 bytes, not named 306, not parsed again 2");
        assert_eq!(one(&l), Some(Event::UnreadableCount { left_out: 312, not_named: 306 }));
        assert_eq!(one(&note(1, "library check: changed (songs outside Finder's folder), 812 files, 40 ms")), Some(Event::CheckBegan));
        assert_eq!(one(&note(1, "library check: no fingerprint (none saved), 812 files, 40 ms")), Some(Event::CheckBegan));
        assert_eq!(one(&note(1, "library check: fingerprint saved, 812 files")), Some(Event::CheckEnded));
        assert_eq!(one(&note(1, "library check: fingerprint not saved (9 unreadable songs)")), Some(Event::CheckEnded));
        assert_eq!(one(&note(1, "library check skipped: unchanged, 812 files, 40 ms")), None);
        // "library check: the damaged files' list not written (%s)"
        assert_eq!(one(&note(1, "library check: the damaged files' list not written (a write failed)")), Some(Event::ListNotWritten));
    }

    #[test]
    fn k2_lines() {
        let l = note(5301, "codec: AAC ended on an error before any sound, from its start or a seek: /<HDD0>/iPod_Control/Music/F07/CWZV.m4a");
        assert_eq!(one(&l), Some(Event::NotPlayed { path: Some(vol("/iPod_Control/Music/F07/CWZV.m4a")), how: How::Before }));
        let l = note(5301, "codec: WMA ended on an error on the CPU after sound began or a seek: /<HDD0>/Music/Old Rips/Track 3.wma");
        assert_eq!(one(&l), Some(Event::NotPlayed { path: Some(vol("/Music/Old Rips/Track 3.wma")), how: How::After }));
        let l = note(5301, "codec: WMA ended on an error on the COP after sound began or a seek: .../Rips/Track 3.wma");
        assert!(matches!(one(&l), Some(Event::NotPlayed { path: Some(Shown { cut: true, .. }), how: How::After })));
        // the once-a-format line past those named
        let l = note(5301, "codec: WMA ended on an error on the COP after sound began or a seek");
        assert_eq!(one(&l), Some(Event::NotPlayed { path: None, how: How::After }));
        let l = note(12, "codec: a song not played, its tags not made out: /<HDD0>/Music/x.flac");
        assert_eq!(one(&l), Some(Event::NotPlayed { path: Some(vol("/Music/x.flac")), how: How::Tags }));
        // health_note_song() without a path writes "?"
        assert_eq!(one(&note(12, "codec: a song not played, its tags not made out: ?")), Some(Event::NotPlayed { path: None, how: How::Tags }));
        // a fall-back to the CPU is no failure
        assert_eq!(one(&note(12, "codec: WMA on the CPU: no room on the COP")), None);
        assert_eq!(one("23 more failed plays of songs not named\n"), Some(Event::NotNamed(23)));
        assert_eq!(one("4 more lines found no room\n"), Some(Event::NoRoom));
        assert_eq!(one("5290 codec: 4 more lines found no room\n"), None);
    }

    #[test]
    fn k3_k5_k6_lines() {
        let l = note(5302, "covers: 6 frames looked like noise, of 2 albums: Demo Album; Sample Sessions");
        assert_eq!(one(&l), Some(Event::Noise { albums: 2, names: vec!["Demo Album".into(), "Sample Sessions".into()], unknown: 0 }));
        let l = note(5302, "covers: the slides the check found made of noise were of 37 albums: the first 4: Demo Album; ?; Night Drive; Live at the Hall");
        assert_eq!(one(&l), Some(Event::Noise { albums: 37, names: vec!["Demo Album".into(), "Night Drive".into(), "Live at the Hall".into()], unknown: 1 }));
        let l = note(40, "scan: AAC file of 9800000 bytes left out until it changes: reading its tags crashed the database's thread");
        assert_eq!(one(&l), Some(Event::Froze { format: "AAC".into(), bytes: 9800000 }));
        let l = note(40, "scan: AAC file of 9800000 bytes left out until it changes: reading its tags didn't end at the last two boots");
        assert_eq!(one(&l), Some(Event::Froze { format: "AAC".into(), bytes: 9800000 }));
        let l = note(40, "scan: MP3 file of 512 bytes left out, as reading its tags didn't end at an earlier boot");
        assert_eq!(one(&l), Some(Event::Froze { format: "MP3".into(), bytes: 512 }));
        // a first time is no file left out yet
        let l = note(40, "scan: MP3 file of 512 bytes: reading its tags didn't end at the last boot (a reset); left out if it happens again");
        assert_eq!(one(&l), None);
        let l = note(9, "usb: the disk given back without an eject, after 120 writes by the computer; its marks: boot sector 0x00, FAT[1] in use");
        assert_eq!(one(&l), Some(Event::Unplugged));
        assert_eq!(one(&note(9, "usb: the disk given back with an eject, after 120 writes by the computer; its marks: boot sector 0x00, FAT[1] clean")), None);
        assert_eq!(one(&note(9, "usb: the disk given back without an eject, after 0 writes by the computer; its marks: not read, the volume not mounted")), None);
    }

    /// RockWheel 2.2.1's lines, each with its format string's words
    /// (tagcache.c, codec_cop.c, itunesdb.c): those the parser takes are
    /// none of J70's own, and the others aren't read
    #[test]
    fn lines_of_2_2_1() {
        for l in [
            "library check: no fingerprint (a path too long), 120 ms",
            "library check: no fingerprint (none saved), 812 files, 40 ms",
            "library check: changed (songs outside Finder's folder, the database), 812 files, 40 ms",
            "library check: changed (an unreadable song's content), 812 files, 40 ms; read again in 9 ms",
            "library check: fingerprint not saved (an unreadable song too big to remember)",
            "library check: fingerprint saved, 812 files",
            "library check: fingerprint not written",
            "library check: an unreadable song's size not read: /Music/Demo Artist/x.mp3",
            "codec: WMA ended on an error on the COP after sound began or a seek",
            "scan: MP3 file of 512 bytes left out, as reading its tags didn't end at an earlier boot",
        ] {
            let e = one(&note(1, l)).unwrap_or_else(|| panic!("{l}"));
            assert!(!e.j70(), "{l}");
        }
        assert!(!one("3 more lines found no room\n").unwrap().j70());
        for l in [
            "library check: an unreadable song too big to remember, 734003200 bytes: /Music/Demo Artist/x.mp3",
            "library check: unreadable songs over 64 MB in all, with 5242880 bytes more: /Music/Demo Artist/x.mp3",
            "library check: 3 files unreadable, left out: /Music/Demo Artist/x.mp3",
            "covers: 3 frames looked like noise, the first Demo Album",
            "covers: the check for noise of the slides made before done, 40 looked at, 2 made again, the first Demo Album, the check 812 ms",
            "delete: entry 12 not written, its file gone: /Music/Demo Artist/x.mp3",
            "codec: WMA on the CPU: no room",
        ] {
            assert_eq!(one(&note(1, l)), None, "{l}");
        }
        // J70's
        for l in [
            "library check: an unreadable song of 12 bytes, 12 read, remembered: /<HDD0>/Music/x.mp3",
            "library check: unreadable songs left out 3, remembered 3 with 36 bytes, not named 0, not parsed again 0",
            "library check: the damaged files' list not written (a write failed)",
            "codec: a song not played, its tags not made out: ?",
            "codec: AAC ended on an error before any sound, from its start or a seek: /<HDD0>/Music/x.m4a",
            "codec: WMA ended on an error on the COP after sound began or a seek: /<HDD0>/Music/x.wma",
            "covers: 6 frames looked like noise, of 2 albums: Demo Album; ?",
            "usb: the disk given back without an eject, after 9 writes by the computer; its marks: boot sector 0x00, FAT[1] in use",
        ] {
            assert!(one(&note(1, l)).is_some_and(|e| e.j70()), "{l}");
        }
        assert!(one("4 more failed plays of songs not named\n").unwrap().j70());
    }

    #[test]
    fn events_keep_their_flush() {
        let mut log = Log::default();
        log.read("1 codec: a song not played, its tags not made out: /<HDD0>/Music/a.mp3\n");
        log.read("--- 2026-11-24 10:00:00, 9 s after start, 2.3.0\n2 codec: a song not played, its tags not made out: /<HDD0>/Music/b.mp3\n");
        assert_eq!(log.events[0].0, None);
        assert_eq!(log.events[1].0, Some(0));
        assert_eq!(log.flush(log.events[1].0).and_then(Flush::date), Some("2026-11-24"));
    }
}
