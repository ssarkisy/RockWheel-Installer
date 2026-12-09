//! .rockbox/damaged.txt, the firmware's list of every damaged file its
//! library check found (format 1, damaged-list/FORMAT.md, pinned
//! 2026-12-08): UTF-8 lines ending in LF, fields split by a TAB.
//!
//! ```text
//! RockWheel damaged files<TAB>1<TAB><firmware version><TAB><date or ->
//! unreadable|froze<TAB><bytes><TAB><path>        (any number)
//! more<TAB><N>                                     (when the cap left some out)
//! end<TAB><unreadable><TAB><froze>                 (always last)
//! ```
//!
//! The path is from the volume's root, the first volume's `/<HDD0>` taken
//! off; another volume's keeps its `/<HDDn>`, which the computer can't
//! find. Path and version fields escape `\\ \t \n \r \xHH`. Later formats
//! may add fields after these, kinds that are safe to skip, and counts
//! after the two: they are passed over. A file that isn't this format,
//! isn't whole (no `end`, or entries and `more` not adding up to the
//! counts), or is another firmware's (its version isn't rockbox-info.txt's)
//! isn't taken, and the report reads health.log instead. damaged.txt.tmp,
//! the list while it is written, is never read.

use std::io;
use std::path::Path;

/// The list's place on the iPod
pub const FILE: &str = ".rockbox/damaged.txt";
/// The firmware writes at most 65,536 bytes
const MAX: u64 = 65_536;
const HEAD: &str = "RockWheel damaged files";

#[derive(Debug, Clone, Copy, PartialEq, Eq, serde::Serialize, serde::Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Kind {
    /// its tags unreadable: left out of the library
    Unreadable,
    /// reading its tags froze or restarted the iPod: left out until it
    /// changes
    Froze,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Entry {
    pub kind: Kind,
    pub bytes: u64,
    /// the firmware's path bytes, decoded
    pub path: Vec<u8>,
}

impl Entry {
    /// The path as text (a byte that isn't UTF-8 shown as U+FFFD)
    pub fn path_text(&self) -> String {
        String::from_utf8_lossy(&self.path).into_owned()
    }

    /// On the volume the computer mounts: not another volume's `/<HDDn>/`
    pub fn findable(&self) -> bool {
        self.path.first() == Some(&b'/') && !self.path.starts_with(b"/<")
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct List {
    pub version: String,
    /// "YYYY-MM-DD HH:MM:SS", the iPod's clock at the check; None unset
    pub at: Option<String>,
    pub entries: Vec<Entry>,
    /// entries the cap left out
    pub more: u64,
    /// the check's exact counts, listed or not
    pub unreadable: u64,
    pub froze: u64,
}

/// Why the list isn't taken: health.log is read instead
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Fallback {
    /// no list: nothing to list, a firmware without it, or a failed write
    /// (report.rs's nothing_listed() tells the first)
    Missing,
    /// not this format, or format 1 broken
    NotOurs,
    /// not whole: no `end`, or entries and counts that don't add up
    Partial,
    /// another firmware's than the one installed
    OtherFirmware,
}

/// A path or version field's bytes, its escapes undone; None for a broken
/// escape
fn unescape(s: &str) -> Option<Vec<u8>> {
    let b = s.as_bytes();
    let mut out = Vec::with_capacity(b.len());
    let mut i = 0;
    while i < b.len() {
        if b[i] != b'\\' {
            out.push(b[i]);
            i += 1;
            continue;
        }
        match b.get(i + 1)? {
            b'\\' => out.push(b'\\'),
            b't' => out.push(b'\t'),
            b'n' => out.push(b'\n'),
            b'r' => out.push(b'\r'),
            b'x' => {
                let h = s.get(i + 2..i + 4)?;
                if !h.bytes().all(|c| c.is_ascii_hexdigit()) {
                    return None;
                }
                out.push(u8::from_str_radix(h, 16).ok()?);
                i += 4;
                continue;
            }
            _ => return None,
        }
        i += 2;
    }
    Some(out)
}

fn count(s: &str) -> Option<u64> {
    (!s.is_empty() && s.len() <= 19 && s.bytes().all(|c| c.is_ascii_digit())).then(|| s.parse().ok()).flatten()
}

/// The file's bytes as a list, or why not
pub fn parse(data: &[u8]) -> Result<List, Fallback> {
    let text = std::str::from_utf8(data).map_err(|_| Fallback::NotOurs)?;
    let mut lines = text.split('\n');
    let head: Vec<&str> = lines.next().ok_or(Fallback::NotOurs)?.split('\t').collect();
    if head.len() < 4 || head[0] != HEAD || head[1] != "1" {
        return Err(Fallback::NotOurs);
    }
    let version = String::from_utf8(unescape(head[2]).ok_or(Fallback::NotOurs)?).map_err(|_| Fallback::NotOurs)?;
    let at = match head[3] {
        "-" => None,
        d => Some(d.to_string()),
    };
    // every line ends in LF, the last too: the split's last piece is empty
    if !text.ends_with('\n') {
        return Err(Fallback::Partial);
    }
    let rest: Vec<&str> = lines.collect();
    let body = &rest[..rest.len().saturating_sub(1)];
    let mut list = List { version, at, entries: Vec::new(), more: 0, unreadable: 0, froze: 0 };
    let mut skipped = 0u64;
    let mut end: Option<u64> = None;
    for line in body {
        if end.is_some() {
            // nothing after `end`
            return Err(Fallback::Partial);
        }
        let f: Vec<&str> = line.split('\t').collect();
        match f[0] {
            "unreadable" | "froze" => {
                if f.len() < 3 {
                    return Err(Fallback::NotOurs);
                }
                let kind = if f[0] == "froze" { Kind::Froze } else { Kind::Unreadable };
                let bytes = count(f[1]).ok_or(Fallback::NotOurs)?;
                let path = unescape(f[2]).ok_or(Fallback::NotOurs)?;
                list.entries.push(Entry { kind, bytes, path });
            }
            "more" => list.more = f.get(1).and_then(|n| count(n)).ok_or(Fallback::NotOurs)?,
            "end" => {
                let counts: Vec<u64> = f[1..].iter().map(|n| count(n)).collect::<Option<_>>().ok_or(Fallback::NotOurs)?;
                if counts.len() < 2 {
                    return Err(Fallback::NotOurs);
                }
                list.unreadable = counts[0];
                list.froze = counts[1];
                // counts past u64 together: no count the file can add up to
                end = Some(counts.iter().try_fold(0u64, |a, &n| a.checked_add(n)).ok_or(Fallback::Partial)?);
            }
            // a kind a later firmware adds: passed over, but counted
            _ => skipped += 1,
        }
    }
    let Some(total) = end else { return Err(Fallback::Partial) };
    let listed = (list.entries.len() as u64).checked_add(skipped).and_then(|n| n.checked_add(list.more));
    if listed != Some(total) {
        return Err(Fallback::Partial);
    }
    Ok(list)
}

/// The list on the iPod mounted at `root`, if it is whole and of the
/// firmware installed there (`version`: rockbox-info.txt's Version, None
/// when it couldn't be read); else why the report reads health.log instead
pub fn read_damaged_list(root: &Path, version: Option<&str>) -> io::Result<Result<List, Fallback>> {
    let data = match super::read_capped(&root.join(FILE), MAX)? {
        super::Got::Data(d) => d,
        super::Got::None => return Ok(Err(Fallback::Missing)),
        super::Got::TooBig(_) => return Ok(Err(Fallback::NotOurs)),
    };
    Ok(parse(&data).and_then(|l| if Some(l.version.as_str()) == version.map(str::trim) { Ok(l) } else { Err(Fallback::OtherFirmware) }))
}

/// rockbox-info.txt's `Version:`, trimmed
pub fn installed_version(root: &Path) -> io::Result<Option<String>> {
    let data = match super::read_capped(&root.join(crate::state::ROCKBOX_INFO), 64 * 1024)? {
        super::Got::Data(d) => d,
        _ => return Ok(None),
    };
    Ok(crate::version::RockboxInfo::parse(&String::from_utf8_lossy(&data)).version)
}

#[cfg(test)]
mod tests {
    use super::*;

    const SMALL: &str = "RockWheel damaged files\t1\t73831a8bd9M-261208\t2026-12-08 14:03:12\n\
        unreadable\t2097152\t/Music/Demo Artist/Demo Album/03 Broken Song.mp3\n\
        froze\t8413186\t/Music/Other/Hangs Forever.m4a\n\
        unreadable\t1024\t/Music/Caf\\xe9 Tab\\tName.mp3\n\
        end\t2\t1\n";

    fn capped() -> String {
        let mut s = String::from("RockWheel damaged files\t1\t73831a8bd9M-261208\t2026-12-08 14:03:12\n");
        for i in 1..=498 {
            s += &format!("unreadable\t1024\t/Music/Fixture/Song {i:03}.mp3\n");
        }
        s + "more\t102\nend\t600\t0\n"
    }

    #[test]
    fn format_1_s_examples() {
        let l = parse(SMALL.as_bytes()).unwrap();
        assert_eq!(l.version, "73831a8bd9M-261208");
        assert_eq!(l.at.as_deref(), Some("2026-12-08 14:03:12"));
        assert_eq!((l.unreadable, l.froze, l.more), (2, 1, 0));
        assert_eq!(l.entries[0], Entry { kind: Kind::Unreadable, bytes: 2097152, path: b"/Music/Demo Artist/Demo Album/03 Broken Song.mp3".to_vec() });
        assert_eq!(l.entries[1].kind, Kind::Froze);
        // \xe9: a Latin-1 byte, not UTF-8; \t: a tab in the name
        assert_eq!(l.entries[2].path, b"/Music/Caf\xe9 Tab\tName.mp3".to_vec());
        assert_eq!(l.entries[2].path_text(), "/Music/Caf\u{fffd} Tab\tName.mp3");
        let c = parse(capped().as_bytes()).unwrap();
        assert_eq!((c.entries.len(), c.more, c.unreadable), (498, 102, 600));
    }

    #[test]
    fn escapes() {
        assert_eq!(unescape(r"a\\b\tc\nd\re\x7f\x00").unwrap(), b"a\\b\tc\nd\re\x7f\x00".to_vec());
        for bad in [r"a\", r"\q", r"\x", r"\x1", r"\xg0"] {
            assert_eq!(unescape(bad), None, "{bad}");
        }
        // a broken escape: the file isn't taken
        let bad = SMALL.replace(r"Caf\xe9", r"Caf\q");
        assert_eq!(parse(bad.as_bytes()), Err(Fallback::NotOurs));
        // UTF-8 as it is, and a version escaped as paths are
        let ok = "RockWheel damaged files\t1\tv\\t2\t-\nunreadable\t5\t/Music/Café/ü.mp3\nend\t1\t0\n";
        let l = parse(ok.as_bytes()).unwrap();
        assert_eq!((l.version.as_str(), l.at.as_deref()), ("v\t2", None));
        assert_eq!(l.entries[0].path_text(), "/Music/Café/ü.mp3");
    }

    #[test]
    fn partial_and_foreign_files_fall_back() {
        // cut short anywhere: no end, a line without its LF
        let cut = &SMALL[..SMALL.find("end").unwrap()];
        assert_eq!(parse(cut.as_bytes()), Err(Fallback::Partial));
        assert_eq!(parse(SMALL.trim_end_matches('\n').as_bytes()), Err(Fallback::Partial));
        // counts that don't add up
        assert_eq!(parse(SMALL.replace("end\t2\t1", "end\t3\t1").as_bytes()), Err(Fallback::Partial));
        assert_eq!(parse(capped().replace("more\t102", "more\t101").as_bytes()), Err(Fallback::Partial));
        // counts of 19 digits, past u64 together: no panic, not whole
        assert_eq!(parse(SMALL.replace("end\t2\t1", "end\t9999999999999999999\t9999999999999999999").as_bytes()), Err(Fallback::Partial));
        let huge = capped().replace("more\t102", "more\t9999999999999999999").replace("end\t600\t0", "end\t9999999999999999999\t0");
        assert_eq!(parse(huge.as_bytes()), Err(Fallback::Partial));
        // a line after end
        assert_eq!(parse(format!("{SMALL}froze\t1\t/x\n").as_bytes()), Err(Fallback::Partial));
        // not ours, another format
        assert_eq!(parse(SMALL.replace("damaged files\t1", "damaged files\t2").as_bytes()), Err(Fallback::NotOurs));
        assert_eq!(parse(b"hello\n"), Err(Fallback::NotOurs));
        assert_eq!(parse(b"RockWheel damaged files\t1\tv\n"), Err(Fallback::NotOurs));
        assert_eq!(parse(&[0xff, 0xfe]), Err(Fallback::NotOurs));
        assert_eq!(parse(SMALL.replace("2097152", "2O97152").as_bytes()), Err(Fallback::NotOurs));
    }

    #[test]
    fn later_fields_kinds_and_counts_are_passed_over() {
        let later = "RockWheel damaged files\t1\tv\t-\textra\n\
            unreadable\t5\t/a.mp3\tmore later\n\
            gone\t5\t/b.mp3\n\
            end\t1\t0\t1\n";
        let l = parse(later.as_bytes()).unwrap();
        assert_eq!(l.entries.len(), 1);
        assert_eq!(l.entries[0].path, b"/a.mp3".to_vec());
        assert_eq!((l.unreadable, l.froze), (1, 0));
    }

    #[test]
    fn another_volume_is_shown_not_found() {
        let e = Entry { kind: Kind::Unreadable, bytes: 1, path: b"/<HDD1>/Music/x.mp3".to_vec() };
        assert!(!e.findable());
        assert!(Entry { path: b"/Music/x.mp3".to_vec(), ..e }.findable());
    }

    fn folder(name: &str) -> std::path::PathBuf {
        let d = std::env::temp_dir().join(format!("rw-damaged-{name}-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&d);
        std::fs::create_dir_all(d.join(".rockbox")).unwrap();
        d
    }

    #[test]
    fn read_from_the_ipod_only_when_its_firmware_s() {
        let root = folder("read");
        // none: health.log instead
        assert_eq!(read_damaged_list(&root, Some("73831a8bd9M-261208")).unwrap(), Err(Fallback::Missing));
        // the list while it is written is never read
        std::fs::write(root.join(".rockbox/damaged.txt.tmp"), SMALL).unwrap();
        assert_eq!(read_damaged_list(&root, Some("73831a8bd9M-261208")).unwrap(), Err(Fallback::Missing));
        std::fs::write(root.join(FILE), SMALL).unwrap();
        std::fs::write(root.join(crate::state::ROCKBOX_INFO), "Target: ipodvideo\nVersion: 73831a8bd9M-261208 \n").unwrap();
        let v = installed_version(&root).unwrap();
        assert_eq!(v.as_deref(), Some("73831a8bd9M-261208"));
        assert!(read_damaged_list(&root, v.as_deref()).unwrap().is_ok());
        // a new firmware's first boot, or a downgrade: another firmware's list
        assert_eq!(read_damaged_list(&root, Some("2.3.0")).unwrap(), Err(Fallback::OtherFirmware));
        assert_eq!(read_damaged_list(&root, None).unwrap(), Err(Fallback::OtherFirmware));
        // larger than the firmware writes: not its
        std::fs::write(root.join(FILE), vec![b'a'; 65_537]).unwrap();
        assert_eq!(read_damaged_list(&root, v.as_deref()).unwrap(), Err(Fallback::NotOurs));
        let _ = std::fs::remove_dir_all(&root);
    }
}
