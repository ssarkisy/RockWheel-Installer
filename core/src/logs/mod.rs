//! Send Logs and the damaged files' report: the iPod's own logs, read by
//! their exact names in its .rockbox folder.
//!
//! - Send Logs: the files of [`FILES`], each read on its own and at most
//!   [`MAX_FILE`], put into one zip as they are or with song names and paths
//!   left out ([`scrub`]); the zip goes to the computer's Downloads, and the
//!   person sends it by email or on GitHub ([`send`] builds those, the app
//!   hands them to the system). Nothing is sent from here.
//! - The report: health.log's lines ([`health`]), the firmware's list of
//!   damaged files when it is there and current ([`damaged`]), the iTunesDB
//!   for synced songs' titles, and the covers' reading the Covers card
//!   already made; what earlier connects named is kept on this computer,
//!   per iPod ([`memory`]), and [`report`] puts it together.

pub mod damaged;
pub mod health;
pub mod memory;
pub mod report;
pub mod scrub;
pub mod send;

use std::io::{self, Read, Write};
use std::path::{Path, PathBuf};

/// The iPod's folder the logs are in
pub const FOLDER: &str = ".rockbox";
/// The files Send Logs takes, in this order, each by this exact name and
/// read on its own: never a listing of the folder, so the listening history
/// (playback.log, /.scrobbler.log), the settings and any other file there
/// never go
pub const FILES: [&str; 7] = [
    "health.log",
    "health.old.log",
    "crash.log",
    "crash.old.log",
    "accessory.log",
    "accessory.old.log",
    "drive.txt",
];
/// A file larger than this is left out, its size said: the firmware's are
/// 64 KB at most (health_log.c, acclog.c), crash.log 16 KB
pub const MAX_FILE: u64 = 1 << 20;

/// One of [`FILES`] as the iPod has it
#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize)]
pub struct LogFile {
    pub name: &'static str,
    pub size: u64,
    /// larger than [`MAX_FILE`]: not read, and not in the zip
    pub too_big: bool,
    #[serde(skip)]
    pub data: Vec<u8>,
}

/// A file read as the user reads it
#[derive(Debug, PartialEq, Eq)]
pub enum Got {
    /// none there, a folder, or a link where a file should be
    None,
    /// larger than the limit asked: its size, nothing read
    TooBig(u64),
    Data(Vec<u8>),
}

/// The file at `path`, not through a link (O_NOFOLLOW; FAT has none), at
/// most `cap` bytes: one that grows past it while it is read is too big
pub fn read_capped(path: &Path, cap: u64) -> io::Result<Got> {
    let mut o = std::fs::OpenOptions::new();
    o.read(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        o.custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK);
    }
    let mut f = match o.open(path) {
        Ok(f) => f,
        Err(e) if e.kind() == io::ErrorKind::NotFound => return Ok(Got::None),
        #[cfg(unix)]
        Err(e) if e.raw_os_error() == Some(libc::ELOOP) => return Ok(Got::None),
        Err(e) => return Err(e),
    };
    let m = f.metadata()?;
    if !m.is_file() {
        return Ok(Got::None);
    }
    if m.len() > cap {
        return Ok(Got::TooBig(m.len()));
    }
    let mut out = Vec::with_capacity(m.len() as usize);
    (&mut f).take(cap + 1).read_to_end(&mut out)?;
    if out.len() as u64 > cap {
        return Ok(Got::TooBig(out.len() as u64));
    }
    Ok(Got::Data(out))
}

/// The files of [`FILES`] the iPod mounted at `root` has, in that order
pub fn read_logs(root: &Path) -> io::Result<Vec<LogFile>> {
    let dir = root.join(FOLDER);
    let mut out = Vec::new();
    for name in FILES {
        match read_capped(&dir.join(name), MAX_FILE)? {
            Got::None => {}
            Got::TooBig(size) => out.push(LogFile { name, size, too_big: true, data: Vec::new() }),
            Got::Data(data) => out.push(LogFile { name, size: data.len() as u64, too_big: false, data }),
        }
    }
    Ok(out)
}

/// The files as Send Logs shows and zips them: each as the iPod wrote it,
/// and each with names and paths left out
#[derive(Debug, Clone)]
pub struct Prepared {
    pub files: Vec<LogFile>,
    /// of the files read, in their order: the text with names left out
    pub hidden: Vec<scrub::Scrubbed>,
    /// lines that named a song, an album, a file or the iPod
    pub named_lines: usize,
    /// accessory.log's lines with text in their bytes
    pub car_lines: usize,
}

/// The files read, made ready: `private` are the iPod's name and mount
/// point, `home` this computer's home folder
pub fn prepare(files: Vec<LogFile>, private: &[String], home: Option<&Path>) -> Prepared {
    let mut s = scrub::Scrubber::new(private, home);
    let texts: Vec<(&'static str, String)> =
        files.iter().filter(|f| !f.too_big).map(|f| (f.name, String::from_utf8_lossy(&f.data).into_owned())).collect();
    for (_, t) in &texts {
        s.learn(t);
    }
    let mut hidden = Vec::new();
    let (mut named_lines, mut car_lines) = (0, 0);
    for (name, t) in &texts {
        let out = s.file(name, t);
        named_lines += out.named_lines;
        car_lines += out.car_lines;
        hidden.push(out);
    }
    Prepared { files, hidden, named_lines, car_lines }
}

impl Prepared {
    /// What goes into the zip: the files read, raw or with names left out
    pub fn entries(&self, hide: bool) -> Vec<(&'static str, Vec<u8>)> {
        if hide {
            self.hidden.iter().map(|h| (h.name, h.text().into_bytes())).collect()
        } else {
            self.files.iter().filter(|f| !f.too_big).map(|f| (f.name, f.data.clone())).collect()
        }
    }

    pub fn zip(&self, hide: bool, when: (i32, u32, u32, u32, u32, u32)) -> io::Result<Vec<u8>> {
        let entries = self.entries(hide);
        let refs: Vec<(&str, &[u8])> = entries.iter().map(|(n, d)| (*n, d.as_slice())).collect();
        zip(&refs, when)
    }
}

/// A zip of these files, deflated, dated `when` (local time)
pub fn zip(entries: &[(&str, &[u8])], when: (i32, u32, u32, u32, u32, u32)) -> io::Result<Vec<u8>> {
    use zip::write::SimpleFileOptions;
    let (y, mo, d, h, mi, s) = when;
    let time = zip::DateTime::from_date_and_time(y.clamp(1980, 2107) as u16, mo as u8, d as u8, h as u8, mi as u8, s as u8)
        .unwrap_or_default();
    let options = SimpleFileOptions::default()
        .compression_method(zip::CompressionMethod::Deflated)
        .last_modified_time(time)
        .unix_permissions(0o644);
    let mut w = zip::ZipWriter::new(io::Cursor::new(Vec::new()));
    for (name, data) in entries {
        w.start_file(*name, options).map_err(io::Error::other)?;
        w.write_all(data)?;
    }
    Ok(w.finish().map_err(io::Error::other)?.into_inner())
}

/// The zip's name for that day: `RockWheel-logs-2026-12-08.zip`, then
/// `-2`, `-3`… while `taken` says the name is used
pub fn zip_name(date: (i32, u32, u32), taken: impl Fn(&str) -> bool) -> String {
    let base = format!("RockWheel-logs-{:04}-{:02}-{:02}", date.0, date.1, date.2);
    let first = format!("{base}.zip");
    if !taken(&first) {
        return first;
    }
    (2..1000).map(|i| format!("{base}-{i}.zip")).find(|n| !taken(n)).unwrap_or_else(|| format!("{base}-{}.zip", std::process::id()))
}

/// The zip written into `dir` (Downloads) under a name of its own, never
/// over another file: its path
pub fn save(dir: &Path, date: (i32, u32, u32), bytes: &[u8]) -> io::Result<PathBuf> {
    for _ in 0..3 {
        let name = zip_name(date, |n| dir.join(n).symlink_metadata().is_ok());
        let path = dir.join(&name);
        match std::fs::OpenOptions::new().write(true).create_new(true).open(&path) {
            Ok(mut f) => {
                if let Err(e) = f.write_all(bytes).and_then(|_| f.sync_all()) {
                    drop(f);
                    let _ = std::fs::remove_file(&path);
                    return Err(e);
                }
                return Ok(path);
            }
            // taken between the look and the open: the next name
            Err(e) if e.kind() == io::ErrorKind::AlreadyExists => continue,
            Err(e) => return Err(e),
        }
    }
    Err(io::Error::new(io::ErrorKind::AlreadyExists, "no free name for the zip"))
}

/// Today's date and the time now, local
pub fn now() -> (i32, u32, u32, u32, u32, u32) {
    crate::install::local_now()
}

#[cfg(test)]
mod tests;
