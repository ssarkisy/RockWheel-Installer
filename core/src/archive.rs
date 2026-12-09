//! rockbox.zip and rockbox-games.zip: what they hold, read from the zip's
//! central directory, and each file's bytes.
//!
//! Every entry must be a plain file or folder under `.rockbox/`, with a name
//! that is safe on FAT32 and on both systems. Anything else (a path with `..`,
//! an absolute path, a link, an encrypted entry, two names that differ only in
//! case) refuses the whole archive: nothing is written from it.

use crate::version::RockboxInfo;
use sha2::{Digest, Sha256};
use std::collections::HashSet;
use std::fmt;
use std::fs::File;
use std::io::{self, BufReader, Read, Write};
use std::path::{Path, PathBuf};

/// Every entry lives in this folder
pub const ROOT: &str = ".rockbox/";
pub const FIRMWARE_FILE: &str = ".rockbox/rockbox.ipod";
pub const INFO_FILE: &str = ".rockbox/rockbox-info.txt";

/// Limits well above a release (365 files, 114 MB) that keep a damaged or
/// hostile archive from filling the iPod
const MAX_ENTRIES: usize = 20_000;
const MAX_TOTAL: u64 = 1 << 30;
const MAX_NAME: usize = 240;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Entry {
    /// `/`-separated, starting with `.rockbox/`
    pub name: String,
    pub size: u64,
    /// From the central directory
    pub crc32: u32,
    index: usize,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ArchiveError {
    Open(String),
    /// The zip itself is damaged
    Damaged(String),
    /// An entry that mustn't be written: its name and why
    BadEntry { name: String, why: &'static str },
    TooBig,
    /// No `.rockbox/rockbox.ipod` in a firmware archive
    NoFirmware,
    /// rockbox-info.txt names another player
    WrongTarget(String),
}

impl fmt::Display for ArchiveError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ArchiveError::Open(e) => write!(f, "couldn't open the archive: {e}"),
            ArchiveError::Damaged(e) => write!(f, "the archive is damaged: {e}"),
            ArchiveError::BadEntry { name, why } => write!(f, "the archive has an entry {name:?} that {why}"),
            ArchiveError::TooBig => f.write_str("the archive is far bigger than a RockWheel release"),
            ArchiveError::NoFirmware => f.write_str("the archive has no .rockbox/rockbox.ipod"),
            ArchiveError::WrongTarget(t) => write!(f, "the archive is for another player ({t})"),
        }
    }
}

impl std::error::Error for ArchiveError {}

/// Characters FAT and Windows don't allow in a name
fn fat_unsafe(c: char) -> bool {
    matches!(c, '<' | '>' | ':' | '"' | '\\' | '|' | '?' | '*') || c.is_control()
}

/// Names Windows reserves for devices, with or without an extension
fn windows_device(part: &str) -> bool {
    let stem = part.split('.').next().unwrap_or("").to_ascii_lowercase();
    matches!(stem.as_str(), "con" | "prn" | "aux" | "nul")
        || ((stem.starts_with("com") || stem.starts_with("lpt"))
            && stem.len() == 4
            && matches!(stem.as_bytes()[3], b'1'..=b'9'))
}

/// Whether a name from the zip may be written: `.rockbox/` and then plain
/// components. Returns why not.
pub fn check_name(name: &str) -> Result<(), &'static str> {
    if name.len() > MAX_NAME {
        return Err("is too long");
    }
    // FAT folds case, so these compare without it
    if name.trim_end_matches('/').eq_ignore_ascii_case(crate::install::MARK) {
        return Err("is the installer's own mark");
    }
    let Some(rest) = name.strip_prefix(ROOT) else {
        return Err("is outside .rockbox");
    };
    let rest = rest.strip_suffix('/').unwrap_or(rest);
    if rest.is_empty() {
        return Ok(()); // .rockbox/ itself
    }
    for part in rest.split('/') {
        if part.is_empty() || part == "." || part == ".." {
            return Err("has an empty, . or .. part");
        }
        if part.chars().any(fat_unsafe) {
            return Err("has a character FAT can't hold");
        }
        if part.ends_with(' ') || part.ends_with('.') {
            return Err("has a part ending in a space or a dot");
        }
        // what the copy itself makes and sweeps
        if part.starts_with("._") || part.to_ascii_lowercase().ends_with(crate::install::TEMP_SUFFIX) {
            return Err("has a name the installer keeps for itself");
        }
        if windows_device(part) {
            return Err("has a name Windows keeps for a device");
        }
    }
    Ok(())
}

/// One zip, opened and checked
pub struct Archive {
    path: PathBuf,
    zip: zip::ZipArchive<BufReader<File>>,
    files: Vec<Entry>,
    dirs: Vec<String>,
    total: u64,
}

impl fmt::Debug for Archive {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.debug_struct("Archive").field("path", &self.path).field("files", &self.files.len()).finish()
    }
}

impl Archive {
    pub fn open(path: &Path) -> Result<Archive, ArchiveError> {
        let file = File::open(path).map_err(|e| ArchiveError::Open(e.to_string()))?;
        let zip = zip::ZipArchive::new(BufReader::new(file)).map_err(|e| ArchiveError::Damaged(e.to_string()))?;
        if zip.len() > MAX_ENTRIES {
            return Err(ArchiveError::TooBig);
        }
        let mut files = Vec::new();
        let mut dirs = Vec::new();
        let mut seen = HashSet::new();
        let mut total = 0u64;
        for i in 0..zip.len() {
            let e = zip.by_index_data(i).map_err(|e| ArchiveError::Damaged(e.to_string()))?;
            let name = std::str::from_utf8(e.name_raw())
                .map_err(|_| ArchiveError::BadEntry { name: String::from_utf8_lossy(e.name_raw()).into(), why: "isn't UTF-8" })?
                .to_string();
            let bad = |why| ArchiveError::BadEntry { name: name.clone(), why };
            check_name(&name).map_err(bad)?;
            if e.encrypted() {
                return Err(bad("is encrypted"));
            }
            if e.is_symlink() {
                return Err(bad("is a link"));
            }
            // FAT folds case: two names that differ only in it are one file
            if !seen.insert(name.trim_end_matches('/').to_lowercase()) {
                return Err(bad("appears twice"));
            }
            if e.is_dir() {
                dirs.push(name.trim_end_matches('/').to_string());
                continue;
            }
            total = total.checked_add(e.size()).ok_or(ArchiveError::TooBig)?;
            if total > MAX_TOTAL {
                return Err(ArchiveError::TooBig);
            }
            files.push(Entry { name, size: e.size(), crc32: e.crc32(), index: i });
        }
        // A file and a folder of one name can't both be made
        for f in &files {
            if dirs.iter().any(|d| d.eq_ignore_ascii_case(&f.name)) {
                return Err(ArchiveError::BadEntry { name: f.name.clone(), why: "is both a file and a folder" });
            }
        }
        Ok(Archive { path: path.to_path_buf(), zip, files, dirs, total })
    }

    /// A firmware archive: as [`Archive::open`], and it must hold
    /// `.rockbox/rockbox.ipod` for `model`. Its rockbox-info.txt names the
    /// target; one that names none (releases before 1.0 had it, always) is
    /// taken for the Video only, the one model those had.
    pub fn open_firmware(path: &Path, model: crate::model::Model) -> Result<Archive, ArchiveError> {
        let mut a = Archive::open(path)?;
        if a.entry(FIRMWARE_FILE).is_none() {
            return Err(ArchiveError::NoFirmware);
        }
        match a.info()?.and_then(|i| i.target) {
            Some(target) if target != model.target() => return Err(ArchiveError::WrongTarget(target)),
            None if model != crate::model::Model::Video => return Err(ArchiveError::WrongTarget(String::new())),
            _ => {}
        }
        Ok(a)
    }

    /// The model a firmware archive is for, by its rockbox-info.txt (none:
    /// the Video's, as [`Archive::open_firmware`] takes it); `None` for
    /// another player's
    pub fn firmware_model(path: &Path) -> Result<Option<crate::model::Model>, ArchiveError> {
        let mut a = Archive::open(path)?;
        Ok(match a.info()?.and_then(|i| i.target) {
            Some(t) => crate::model::Model::from_target(&t),
            None => Some(crate::model::Model::Video),
        })
    }

    pub fn path(&self) -> &Path {
        &self.path
    }

    /// The files, in the zip's order
    pub fn files(&self) -> &[Entry] {
        &self.files
    }

    /// The folders the zip lists, without the trailing `/`
    pub fn dirs(&self) -> &[String] {
        &self.dirs
    }

    /// The bytes of all files together, uncompressed
    pub fn total_bytes(&self) -> u64 {
        self.total
    }

    pub fn entry(&self, name: &str) -> Option<&Entry> {
        self.files.iter().find(|e| e.name == name)
    }

    /// Writes one file's bytes into `out`, `chunk` at a time, calling `each`
    /// with the bytes written so far. The zip reader checks the CRC32 at the
    /// end, so a damaged archive fails here, not on the iPod.
    pub fn extract(
        &mut self,
        entry: &Entry,
        out: &mut dyn Write,
        each: &mut dyn FnMut(u64) -> io::Result<()>,
    ) -> io::Result<u64> {
        let mut f = self.zip.by_index(entry.index).map_err(io::Error::other)?;
        let mut buf = vec![0u8; 256 * 1024];
        let mut done = 0u64;
        loop {
            let n = f.read(&mut buf)?;
            if n == 0 {
                break;
            }
            // an entry that inflates past its stated size stops before the
            // iPod gets the excess
            if done + n as u64 > entry.size {
                return Err(io::Error::other(format!("{} is longer than its {} bytes", entry.name, entry.size)));
            }
            out.write_all(&buf[..n])?;
            done += n as u64;
            each(done)?;
        }
        if done != entry.size {
            return Err(io::Error::other(format!("{}: {done} bytes instead of {}", entry.name, entry.size)));
        }
        Ok(done)
    }

    /// A small file's bytes, at most 64 KB
    pub fn read_small(&mut self, name: &str) -> Result<Option<Vec<u8>>, ArchiveError> {
        let Some(e) = self.entry(name).cloned() else { return Ok(None) };
        if e.size > 64 * 1024 {
            return Ok(None);
        }
        let mut v = Vec::new();
        self.extract(&e, &mut v, &mut |_| Ok(())).map_err(|e| ArchiveError::Damaged(e.to_string()))?;
        Ok(Some(v))
    }

    /// `.rockbox/rockbox-info.txt`, when the archive has it
    pub fn info(&mut self) -> Result<Option<RockboxInfo>, ArchiveError> {
        Ok(self.read_small(INFO_FILE)?.map(|b| RockboxInfo::parse(&String::from_utf8_lossy(&b))))
    }
}

/// The SHA-256 of a file, as lowercase hex
pub fn sha256_file(path: &Path) -> io::Result<String> {
    let mut f = File::open(path)?;
    let mut h = Sha256::new();
    let mut buf = vec![0u8; 256 * 1024];
    loop {
        let n = f.read(&mut buf)?;
        if n == 0 {
            break;
        }
        h.update(&buf[..n]);
    }
    Ok(hex(&h.finalize()))
}

pub fn sha256_bytes(bytes: &[u8]) -> String {
    hex(&Sha256::digest(bytes))
}

pub fn hex(bytes: &[u8]) -> String {
    bytes.iter().map(|b| format!("{b:02x}")).collect()
}

#[cfg(test)]
pub(crate) mod testzip {
    //! Zips made by hand in the tests, independently of the reader: stored
    //! entries, a central directory and its end record.

    use std::io::Write;

    pub struct Item<'a> {
        pub name: &'a str,
        pub data: &'a [u8],
    }

    fn crc(data: &[u8]) -> u32 {
        let mut h = crc32fast::Hasher::new();
        h.update(data);
        h.finalize()
    }

    /// A zip of stored entries; a name ending in `/` is a folder
    pub fn make(items: &[Item]) -> Vec<u8> {
        let mut out = Vec::new();
        let mut central = Vec::new();
        for it in items {
            let offset = out.len() as u32;
            let c = crc(it.data);
            let n = it.name.as_bytes();
            let dir = it.name.ends_with('/');
            // local header
            out.write_all(&0x0403_4b50u32.to_le_bytes()).unwrap();
            out.write_all(&20u16.to_le_bytes()).unwrap();
            out.write_all(&0x0800u16.to_le_bytes()).unwrap(); // UTF-8 names
            out.write_all(&0u16.to_le_bytes()).unwrap(); // stored
            out.write_all(&[0, 0, 0x21, 0]).unwrap(); // time, date
            out.write_all(&c.to_le_bytes()).unwrap();
            out.write_all(&(it.data.len() as u32).to_le_bytes()).unwrap();
            out.write_all(&(it.data.len() as u32).to_le_bytes()).unwrap();
            out.write_all(&(n.len() as u16).to_le_bytes()).unwrap();
            out.write_all(&0u16.to_le_bytes()).unwrap();
            out.write_all(n).unwrap();
            out.write_all(it.data).unwrap();
            // central directory entry
            central.write_all(&0x0201_4b50u32.to_le_bytes()).unwrap();
            central.write_all(&(3u16 << 8 | 20).to_le_bytes()).unwrap(); // made by Unix
            central.write_all(&20u16.to_le_bytes()).unwrap();
            central.write_all(&0x0800u16.to_le_bytes()).unwrap();
            central.write_all(&0u16.to_le_bytes()).unwrap();
            central.write_all(&[0, 0, 0x21, 0]).unwrap();
            central.write_all(&c.to_le_bytes()).unwrap();
            central.write_all(&(it.data.len() as u32).to_le_bytes()).unwrap();
            central.write_all(&(it.data.len() as u32).to_le_bytes()).unwrap();
            central.write_all(&(n.len() as u16).to_le_bytes()).unwrap();
            central.write_all(&[0; 8]).unwrap(); // extra, comment, disk, internal attrs
            let mode: u32 = if dir { 0o040755 } else { 0o100644 };
            central.write_all(&(mode << 16).to_le_bytes()).unwrap();
            central.write_all(&offset.to_le_bytes()).unwrap();
            central.write_all(n).unwrap();
        }
        let cd_start = out.len() as u32;
        out.extend_from_slice(&central);
        out.write_all(&0x0605_4b50u32.to_le_bytes()).unwrap();
        out.write_all(&[0; 4]).unwrap();
        out.write_all(&(items.len() as u16).to_le_bytes()).unwrap();
        out.write_all(&(items.len() as u16).to_le_bytes()).unwrap();
        out.write_all(&(central.len() as u32).to_le_bytes()).unwrap();
        out.write_all(&cd_start.to_le_bytes()).unwrap();
        out.write_all(&0u16.to_le_bytes()).unwrap();
        out
    }

    /// A firmware zip like a release's, in a small size: folders, files in
    /// them, rockbox-info.txt and rockbox.ipod, and the RockWheel marker
    pub fn firmware(version: &str, seed: u8) -> Vec<u8> {
        firmware_of(version, seed, false, true, &[])
    }

    /// The same, with rockbox-info.txt's `Distribution: RockWheel` line as
    /// 3.0's firmware writes it, and the marker or not
    pub fn firmware_signed(version: &str, seed: u8, line: bool, marker: bool) -> Vec<u8> {
        firmware_of(version, seed, line, marker, &[])
    }

    /// The same, with more files before rockbox.ipod (a game moved over to
    /// the firmware's archive)
    pub fn firmware_with(version: &str, seed: u8, more: &[Item]) -> Vec<u8> {
        firmware_of(version, seed, false, true, more)
    }

    fn firmware_of(version: &str, seed: u8, line: bool, marker: bool, more: &[Item]) -> Vec<u8> {
        let info = format!(
            "Target: ipodvideo\nVersion: {version}\n{}Binary: rockbox.ipod\n",
            if line { "Distribution: RockWheel\n" } else { "" }
        );
        let big: Vec<u8> = (0..700_000u32).map(|i| (i as u8).wrapping_mul(31).wrapping_add(seed)).collect();
        let codec: Vec<u8> = (0..40_000u32).map(|i| (i >> 3) as u8 ^ seed).collect();
        let ipod: Vec<u8> = (0..90_000u32).map(|i| (i as u8) ^ seed.wrapping_add(7)).collect();
        let theme = format!("theme {seed}\n");
        let bmp = [b'B', b'M', seed, 1, 2, 3];
        let mut items = vec![
            Item { name: ".rockbox/", data: b"" },
            Item { name: ".rockbox/database.ignore", data: b"" },
            Item { name: ".rockbox/codecs/", data: b"" },
            Item { name: ".rockbox/codecs/mpa.codec", data: &codec },
            Item { name: ".rockbox/rockbox-info.txt", data: info.as_bytes() },
            Item { name: ".rockbox/fonts/", data: b"" },
            Item { name: ".rockbox/fonts/24-Inter-Bold.fnt", data: &big },
            Item { name: ".rockbox/wps/", data: b"" },
        ];
        if marker {
            items.push(Item { name: ".rockbox/wps/iClassic-Square/", data: b"" });
            items.push(Item { name: ".rockbox/wps/iClassic-Square/About Backdrop.bmp", data: &bmp });
        }
        items.extend(more.iter().map(|i| Item { name: i.name, data: i.data }));
        items.extend([
            Item { name: ".rockbox/rockbox.ipod", data: &ipod },
            Item { name: ".rockbox/themes/", data: b"" },
            Item { name: ".rockbox/themes/cabbiev2.cfg", data: theme.as_bytes() },
        ]);
        make(&items)
    }

    pub fn games(seed: u8) -> Vec<u8> {
        make(&[
            Item { name: ".rockbox/", data: b"" },
            Item { name: ".rockbox/rocks/", data: b"" },
            Item { name: ".rockbox/rocks/games/", data: b"" },
            Item { name: ".rockbox/rocks/games/2048.rock", data: &[seed; 3000] },
            Item { name: ".rockbox/rocks/games/sokoban.rock", data: &[seed ^ 1; 5000] },
            Item { name: ".rockbox/rocks/games/sokoban.levels", data: b"levels\n" },
        ])
    }

    /// A games zip of these games, as buildzip.pl lays it out: each one's
    /// `.rock`, of its own size and bytes, and Sokoban's levels after
    /// Sokoban; `more` after them
    pub fn games_of(seed: u8, names: &[&str], more: &[Item]) -> Vec<u8> {
        let rocks: Vec<(String, Vec<u8>)> = names
            .iter()
            .enumerate()
            .map(|(i, n)| (format!(".rockbox/rocks/games/{n}.rock"), vec![seed.wrapping_add(i as u8 * 17); 2000 + 700 * i]))
            .collect();
        let mut items = vec![
            Item { name: ".rockbox/", data: b"" },
            Item { name: ".rockbox/rocks/", data: b"" },
            Item { name: ".rockbox/rocks/games/", data: b"" },
        ];
        for (name, data) in &rocks {
            items.push(Item { name, data });
            if name.ends_with("/sokoban.rock") {
                items.push(Item { name: ".rockbox/rocks/games/sokoban.levels", data: b"levels\n" });
            }
        }
        items.extend(more.iter().map(|i| Item { name: i.name, data: i.data }));
        make(&items)
    }
}

#[cfg(test)]
mod tests {
    use super::testzip::*;
    use super::*;

    fn scratch(name: &str) -> PathBuf {
        let d = std::env::temp_dir().join(format!("rw-core-archive-{}-{name}", std::process::id()));
        let _ = std::fs::remove_dir_all(&d);
        std::fs::create_dir_all(&d).unwrap();
        d
    }

    #[test]
    fn names() {
        for ok in [
            ".rockbox/",
            ".rockbox/a",
            ".rockbox/codecs/",
            ".rockbox/wps/iClassic-Square/About Backdrop.bmp",
            ".rockbox/com10",
            ".rockbox/console.cfg",
            ".rockbox/auxiliary",
            ".rockbox/.install-incomplete-not",
        ] {
            assert_eq!(check_name(ok), Ok(()), "{ok}");
        }
        for bad in [
            "rockbox.ipod",
            "/.rockbox/a",
            ".rockbox/../x",
            ".rockbox/a/../../x",
            ".rockbox//a",
            ".rockbox/./a",
            ".rockbox/a\\b",
            ".rockbox/C:x",
            ".rockbox/a\u{0}",
            ".rockbox/a.",
            ".rockbox/a ",
            ".Rockbox/a",
            "x/.rockbox/a",
            ".rockbox/._x",
            ".rockbox/a/._b/c",
            ".rockbox/rockbox.ipod.rw-new",
            ".rockbox/.install-incomplete",
            ".rockbox/.INSTALL-INCOMPLETE",
            ".rockbox/x.RW-NEW",
            ".rockbox/aux",
            ".rockbox/codecs/NUL.codec",
            ".rockbox/com1",
            ".rockbox/LPT9.txt",
        ] {
            assert!(check_name(bad).is_err(), "{bad:?}");
        }
    }

    #[test]
    fn reads_a_firmware_zip() {
        let dir = scratch("fw");
        let p = dir.join("rockbox.zip");
        std::fs::write(&p, firmware("1.4.1", 3)).unwrap();
        let mut a = Archive::open_firmware(&p, crate::model::Model::Video).unwrap();
        assert_eq!(a.files().len(), 7);
        assert!(a.dirs().contains(&".rockbox/codecs".to_string()));
        assert_eq!(a.info().unwrap().unwrap().version.as_deref(), Some("1.4.1"));
        let e = a.entry(FIRMWARE_FILE).unwrap().clone();
        let mut out = Vec::new();
        let mut calls = 0;
        a.extract(&e, &mut out, &mut |_| {
            calls += 1;
            Ok(())
        })
        .unwrap();
        assert_eq!(out.len(), 90_000);
        assert_eq!(crc32fast::hash(&out), e.crc32);
        assert!(calls >= 1);
        std::fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn refuses_bad_archives() {
        let dir = scratch("bad");
        let cases: Vec<(&str, Vec<u8>)> = vec![
            ("outside", make(&[Item { name: "evil.txt", data: b"x" }])),
            ("dotdot", make(&[Item { name: ".rockbox/../evil", data: b"x" }])),
            ("case", make(&[Item { name: ".rockbox/A", data: b"x" }, Item { name: ".rockbox/a", data: b"y" }])),
            ("filedir", make(&[Item { name: ".rockbox/a/", data: b"" }, Item { name: ".rockbox/a", data: b"y" }])),
        ];
        for (name, bytes) in cases {
            let p = dir.join(format!("{name}.zip"));
            std::fs::write(&p, bytes).unwrap();
            assert!(matches!(Archive::open(&p), Err(ArchiveError::BadEntry { .. })), "{name}");
        }
        let p = dir.join("nofw.zip");
        std::fs::write(&p, make(&[Item { name: ".rockbox/a", data: b"x" }])).unwrap();
        assert_eq!(Archive::open_firmware(&p, crate::model::Model::Video).unwrap_err(), ArchiveError::NoFirmware);
        let p = dir.join("nano.zip");
        std::fs::write(
            &p,
            make(&[
                Item { name: ".rockbox/rockbox.ipod", data: b"x" },
                Item { name: ".rockbox/rockbox-info.txt", data: b"Target: ipodnano2g\n" },
            ]),
        )
        .unwrap();
        assert_eq!(Archive::open_firmware(&p, crate::model::Model::Video).unwrap_err(), ArchiveError::WrongTarget("ipodnano2g".into()));
        let p = dir.join("junk.zip");
        std::fs::write(&p, b"not a zip at all").unwrap();
        assert!(matches!(Archive::open(&p), Err(ArchiveError::Damaged(_))));
        std::fs::remove_dir_all(&dir).unwrap();
    }

    /// L8: an entry that inflates past the size its central directory states
    /// stops at that size; nothing past it reaches the writer
    #[test]
    fn an_entry_longer_than_stated_stops() {
        let dir = scratch("longer");
        let mut bytes = firmware("1.4.1", 6);
        let name = FIRMWARE_FILE.as_bytes();
        let first = bytes.windows(name.len()).position(|w| w == name).unwrap();
        let second = first + 1 + bytes[first + 1..].windows(name.len()).position(|w| w == name).unwrap();
        // the central directory's uncompressed size, 46 bytes before the name
        let at = second - 46 + 24;
        bytes[at..at + 4].copy_from_slice(&1000u32.to_le_bytes());
        let p = dir.join("rockbox.zip");
        std::fs::write(&p, bytes).unwrap();
        let mut a = Archive::open(&p).unwrap();
        let e = a.entry(FIRMWARE_FILE).unwrap().clone();
        assert_eq!(e.size, 1000);
        let mut out = Vec::new();
        assert!(a.extract(&e, &mut out, &mut |_| Ok(())).is_err());
        assert!(out.len() as u64 <= e.size, "{}", out.len());
        std::fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn a_damaged_entry_fails_its_crc() {
        let dir = scratch("crc");
        let mut bytes = firmware("1.4.1", 5);
        // flip a byte inside rockbox.ipod's data: the central directory keeps the old CRC
        let pos = bytes.windows(21).position(|w| w == b".rockbox/rockbox.ipod").unwrap();
        let data_at = pos + 21 + 100;
        bytes[data_at] ^= 0xff;
        let p = dir.join("rockbox.zip");
        std::fs::write(&p, bytes).unwrap();
        let mut a = Archive::open(&p).unwrap();
        let e = a.entry(FIRMWARE_FILE).unwrap().clone();
        assert!(a.extract(&e, &mut Vec::new(), &mut |_| Ok(())).is_err());
        std::fs::remove_dir_all(&dir).unwrap();
    }
}
