//! The iPod's music volume, as the engine writes and reads it.
//!
//! Paths are relative to the volume's root and `/`-separated, as in the zip.
//! [`DirVolume`] is a mounted volume (or, in tests and the test CLI, a folder
//! standing for one). The tests also run the engine on FAT32 image files and
//! through a wrapper that injects faults.

use std::fs::{self, File, OpenOptions};
use std::io::{self, Read, Write};
use std::path::{Path, PathBuf};
use std::sync::atomic::AtomicBool;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Meta {
    pub is_dir: bool,
    pub len: u64,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct DirEntry {
    pub name: String,
    pub is_dir: bool,
}

/// A file being written. `finish` flushes it to the disk and closes it; a
/// writer dropped without `finish` leaves a partial file behind, as a cut
/// cable would.
pub trait FileWriter: Write {
    fn finish(self: Box<Self>) -> io::Result<()>;
}

pub trait Volume {
    /// None when nothing is there
    fn stat(&self, path: &str) -> io::Result<Option<Meta>>;
    fn create_dir_all(&self, path: &str) -> io::Result<()>;
    /// Creates or truncates a file
    fn create(&self, path: &str) -> io::Result<Box<dyn FileWriter + '_>>;
    /// Renames a file or folder; a file at `to` is replaced
    fn rename(&self, from: &str, to: &str) -> io::Result<()>;
    fn remove_file(&self, path: &str) -> io::Result<()>;
    fn list_dir(&self, path: &str) -> io::Result<Vec<DirEntry>>;
    fn open_read(&self, path: &str) -> io::Result<Box<dyn Read + '_>>;
    /// Reads past the computer's cache: what is on the iPod. Valid after
    /// [`Volume::reload`].
    fn open_read_uncached(&self, path: &str) -> io::Result<Box<dyn Read + '_>>;
    fn free_bytes(&self) -> io::Result<u64>;
    /// Everything written so far reaches the disk
    fn sync(&self) -> io::Result<()>;
    /// Drops what the computer keeps of the volume, so that the next reads
    /// come from the iPod: a remount on a Mac. Nothing for a folder. A Mac's
    /// failure carries a [`ReloadError`]; `stop` ends its waits.
    fn reload(&mut self, stop: &AtomicBool) -> io::Result<()>;
    /// The whole disk the volume is on since a [`Volume::reload`] found it
    /// under another disk number than it had; None when it hasn't moved
    fn moved_to(&self) -> Option<&str> {
        None
    }
}

/// Why a Mac's remount for the check failed, inside [`Volume::reload`]'s
/// error ([`ReloadError::of`])
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ReloadError {
    /// The unmount was refused, and diskutil named the process holding the
    /// volume (its name, then diskutil's words)
    Dissenter { by: String, detail: String },
    /// The unmount was refused with no process named
    Busy(String),
    /// Unmounted, the volume didn't mount again in time, on its disk or
    /// under the disk number it came back with
    NotMounted(String),
    /// A volume with the iPod's UUID on a disk not shown to be the iPod's
    OtherDisk(String),
    /// The run's Stop ended the wait
    Stopped,
}

impl ReloadError {
    pub fn of(e: &io::Error) -> Option<&ReloadError> {
        e.get_ref().and_then(|x| x.downcast_ref::<ReloadError>())
    }
}

impl std::fmt::Display for ReloadError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            ReloadError::Dissenter { by, detail } => write!(f, "{by} is using the iPod ({detail})"),
            ReloadError::Busy(d) => write!(f, "the volume stayed in use: {d}"),
            ReloadError::NotMounted(d) => write!(f, "the volume didn't mount again: {d}"),
            ReloadError::OtherDisk(d) => write!(f, "another disk answered for the iPod: {d}"),
            ReloadError::Stopped => f.write_str("stopped"),
        }
    }
}

impl std::error::Error for ReloadError {}

impl From<ReloadError> for io::Error {
    fn from(e: ReloadError) -> io::Error {
        io::Error::other(e)
    }
}

/// A volume mounted at a folder (or a folder standing for one)
#[derive(Debug, Clone)]
pub struct DirVolume {
    root: PathBuf,
}

impl DirVolume {
    pub fn new(root: impl Into<PathBuf>) -> DirVolume {
        DirVolume { root: root.into() }
    }

    pub fn root(&self) -> &Path {
        &self.root
    }

    pub fn set_root(&mut self, root: PathBuf) {
        self.root = root;
    }

    /// A relative `/` path inside the root; the engine only makes these from
    /// checked zip names and its own constants
    pub fn full(&self, path: &str) -> PathBuf {
        let mut p = self.root.clone();
        for part in path.split('/').filter(|s| !s.is_empty()) {
            debug_assert!(part != ".." && part != ".");
            p.push(part);
        }
        p
    }
}

struct StdWriter(File);

impl Write for StdWriter {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        self.0.write(buf)
    }
    fn flush(&mut self) -> io::Result<()> {
        self.0.flush()
    }
}

impl FileWriter for StdWriter {
    fn finish(self: Box<Self>) -> io::Result<()> {
        sync_file(&self.0)
    }
}

/// F_FULLFSYNC on a Mac (std's sync_all), plain fsync where a file system
/// refuses it; FlushFileBuffers on Windows. The same rule as rw-lastfm's.
pub fn sync_file(f: &File) -> io::Result<()> {
    match f.sync_all() {
        Ok(()) => Ok(()),
        #[cfg(target_os = "macos")]
        Err(e) if matches!(e.raw_os_error(), Some(libc::ENOTSUP | libc::EOPNOTSUPP | libc::ENOTTY | libc::EINVAL)) => {
            use std::os::unix::io::AsRawFd;
            // SAFETY: a valid descriptor; fsync has no memory effects
            if unsafe { libc::fsync(f.as_raw_fd()) } == 0 {
                Ok(())
            } else {
                Err(io::Error::last_os_error())
            }
        }
        Err(e) => Err(e),
    }
}

impl Volume for DirVolume {
    fn stat(&self, path: &str) -> io::Result<Option<Meta>> {
        match fs::symlink_metadata(self.full(path)) {
            Ok(m) => Ok(Some(Meta { is_dir: m.is_dir(), len: m.len() })),
            Err(e) if e.kind() == io::ErrorKind::NotFound => Ok(None),
            Err(e) => Err(e),
        }
    }

    fn create_dir_all(&self, path: &str) -> io::Result<()> {
        fs::create_dir_all(self.full(path))
    }

    fn create(&self, path: &str) -> io::Result<Box<dyn FileWriter + '_>> {
        let f = OpenOptions::new().write(true).create(true).truncate(true).open(self.full(path))?;
        Ok(Box::new(StdWriter(f)))
    }

    fn rename(&self, from: &str, to: &str) -> io::Result<()> {
        // POSIX rename and Windows' MoveFileEx with REPLACE_EXISTING (std's)
        passing(|| fs::rename(self.full(from), self.full(to)))
    }

    fn remove_file(&self, path: &str) -> io::Result<()> {
        passing(|| fs::remove_file(self.full(path)))
    }

    fn list_dir(&self, path: &str) -> io::Result<Vec<DirEntry>> {
        let mut out = Vec::new();
        for e in fs::read_dir(self.full(path))? {
            let e = e?;
            let Ok(name) = e.file_name().into_string() else { continue };
            out.push(DirEntry { name, is_dir: e.file_type()?.is_dir() });
        }
        Ok(out)
    }

    fn open_read(&self, path: &str) -> io::Result<Box<dyn Read + '_>> {
        Ok(Box::new(File::open(self.full(path))?))
    }

    fn open_read_uncached(&self, path: &str) -> io::Result<Box<dyn Read + '_>> {
        uncached::open(&self.full(path))
    }

    fn free_bytes(&self) -> io::Result<u64> {
        crate::discover::free_bytes(&self.root).ok_or_else(|| io::Error::other("couldn't read the free space"))
    }

    fn sync(&self) -> io::Result<()> {
        #[cfg(unix)]
        // SAFETY: no arguments
        unsafe {
            libc::sync()
        };
        Ok(())
    }

    fn reload(&mut self, _stop: &AtomicBool) -> io::Result<()> {
        Ok(())
    }
}

/// Windows: a file just written may be held for a moment by Defender or the
/// indexer (a sharing violation, a lock violation or access denied); the
/// rename or removal is tried again a few times. Elsewhere once.
fn passing<T>(f: impl FnMut() -> io::Result<T>) -> io::Result<T> {
    #[cfg(windows)]
    {
        // ERROR_ACCESS_DENIED, ERROR_SHARING_VIOLATION, ERROR_LOCK_VIOLATION
        let held = |e: &io::Error| matches!(e.raw_os_error(), Some(5 | 32 | 33));
        retry(5, std::time::Duration::from_millis(200), held, f)
    }
    #[cfg(not(windows))]
    {
        let mut f = f;
        f()
    }
}

/// `f`, tried up to `tries` times while its error is `transient`
pub fn retry<T>(
    tries: u32,
    pause: std::time::Duration,
    transient: impl Fn(&io::Error) -> bool,
    mut f: impl FnMut() -> io::Result<T>,
) -> io::Result<T> {
    let mut left = tries.max(1);
    loop {
        match f() {
            Err(e) if left > 1 && transient(&e) => {
                left -= 1;
                std::thread::sleep(pause);
            }
            r => return r,
        }
    }
}

/// Reading a file without the computer's cache
pub mod uncached {
    use super::*;

    /// A Mac: F_NOCACHE, so the read doesn't fill the cache. Pages already
    /// cached may still be served from it, so the engine remounts the volume
    /// before (see `mac_volume`); F_NOCACHE keeps the check from re-filling it.
    #[cfg(target_os = "macos")]
    pub fn open(path: &Path) -> io::Result<Box<dyn Read>> {
        use std::os::unix::io::AsRawFd;
        let f = File::open(path)?;
        // SAFETY: a valid descriptor; F_NOCACHE takes an int
        unsafe { libc::fcntl(f.as_raw_fd(), libc::F_NOCACHE, 1) };
        Ok(Box::new(f))
    }

    /// Windows: FILE_FLAG_NO_BUFFERING, which reads from the device (the FAT
    /// driver writes cached data back before a non-cached read). Reads must
    /// be whole sectors into sector-aligned memory: 1 MiB at a 4 KiB boundary
    /// satisfies 512-, 2048- and 4096-byte sectors. The file's last read
    /// returns what is left.
    #[cfg(windows)]
    pub fn open(path: &Path) -> io::Result<Box<dyn Read>> {
        use std::os::windows::fs::OpenOptionsExt;
        const FILE_FLAG_NO_BUFFERING: u32 = 0x2000_0000;
        const FILE_FLAG_SEQUENTIAL_SCAN: u32 = 0x0800_0000;
        let f = OpenOptions::new()
            .read(true)
            .custom_flags(FILE_FLAG_NO_BUFFERING | FILE_FLAG_SEQUENTIAL_SCAN)
            .open(path)?;
        Ok(Box::new(Aligned::new(f)))
    }

    /// Linux: O_DIRECT, which writes back the file's dirty pages and then
    /// reads from the device, past the page cache (vfat has direct I/O);
    /// whole sectors into aligned memory, as on Windows. A file system that
    /// refuses O_DIRECT (EINVAL) is read through the cache once its pages
    /// are written back and dropped.
    #[cfg(target_os = "linux")]
    pub fn open(path: &Path) -> io::Result<Box<dyn Read>> {
        use std::os::unix::fs::OpenOptionsExt;
        use std::os::unix::io::AsRawFd;
        match OpenOptions::new().read(true).custom_flags(libc::O_DIRECT).open(path) {
            Ok(f) => Ok(Box::new(Aligned::new(f))),
            Err(e) if e.raw_os_error() == Some(libc::EINVAL) => {
                let f = File::open(path)?;
                // SAFETY: a valid descriptor; fsync and advice have no memory effects
                unsafe {
                    libc::fsync(f.as_raw_fd());
                    libc::posix_fadvise(f.as_raw_fd(), 0, 0, libc::POSIX_FADV_DONTNEED);
                }
                Ok(Box::new(f))
            }
            Err(e) => Err(e),
        }
    }

    #[cfg(not(any(target_os = "macos", target_os = "linux", windows)))]
    pub fn open(path: &Path) -> io::Result<Box<dyn Read>> {
        Ok(Box::new(File::open(path)?))
    }

    /// Whole aligned blocks from `inner`, handed out in any sizes
    #[cfg_attr(not(any(windows, target_os = "linux")), allow(dead_code))]
    pub struct Aligned<R: Read> {
        inner: R,
        store: Vec<u8>,
        start: usize,
        pos: usize,
        len: usize,
        eof: bool,
    }

    const BLOCK: usize = 1 << 20;
    const ALIGN: usize = 4096;

    #[cfg_attr(not(any(windows, target_os = "linux")), allow(dead_code))]
    impl<R: Read> Aligned<R> {
        pub fn new(inner: R) -> Self {
            let store = vec![0u8; BLOCK + ALIGN];
            let start = store.as_ptr().align_offset(ALIGN);
            Aligned { inner, store, start, pos: 0, len: 0, eof: false }
        }
    }

    impl<R: Read> Read for Aligned<R> {
        fn read(&mut self, out: &mut [u8]) -> io::Result<usize> {
            if self.pos == self.len {
                if self.eof {
                    return Ok(0);
                }
                let buf = &mut self.store[self.start..self.start + BLOCK];
                // The file's end gives a short block, then 0. A short block
                // anywhere else leaves the offset unaligned, so the next read
                // fails rather than skipping anything.
                let n = self.inner.read(buf)?;
                self.pos = 0;
                self.len = n;
                if n == 0 {
                    self.eof = true;
                    return Ok(0);
                }
            }
            let n = out.len().min(self.len - self.pos);
            out[..n].copy_from_slice(&self.store[self.start + self.pos..self.start + self.pos + n]);
            self.pos += n;
            Ok(n)
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn aligned_reader_hands_out_everything() {
        let data: Vec<u8> = (0..(3 * (1 << 20) + 123)).map(|i: u32| (i % 251) as u8).collect();
        let mut r = uncached::Aligned::new(&data[..]);
        let mut out = Vec::new();
        let mut buf = [0u8; 7777];
        loop {
            let n = r.read(&mut buf).unwrap();
            if n == 0 {
                break;
            }
            out.extend_from_slice(&buf[..n]);
        }
        assert_eq!(out, data);
    }

    #[test]
    fn a_passing_lock_is_waited_out() {
        let held = |e: &io::Error| e.raw_os_error() == Some(32);
        let mut calls = 0;
        let r = retry(5, std::time::Duration::ZERO, held, || {
            calls += 1;
            if calls < 3 {
                Err(io::Error::from_raw_os_error(32))
            } else {
                Ok(calls)
            }
        });
        assert_eq!(r.unwrap(), 3);
        // another error, or one that lasts: given up
        let mut calls = 0;
        let r: io::Result<()> = retry(5, std::time::Duration::ZERO, held, || {
            calls += 1;
            Err(io::Error::from_raw_os_error(2))
        });
        assert!(r.is_err());
        assert_eq!(calls, 1);
        let mut calls = 0;
        let r: io::Result<()> = retry(5, std::time::Duration::ZERO, held, || {
            calls += 1;
            Err(io::Error::from_raw_os_error(32))
        });
        assert!(r.is_err());
        assert_eq!(calls, 5);
    }

    #[test]
    fn dir_volume_basics() {
        let root = std::env::temp_dir().join(format!("rw-core-vol-{}", std::process::id()));
        let _ = fs::remove_dir_all(&root);
        fs::create_dir_all(&root).unwrap();
        let v = DirVolume::new(&root);
        assert_eq!(v.stat(".rockbox").unwrap(), None);
        v.create_dir_all(".rockbox/a").unwrap();
        let mut w = v.create(".rockbox/a/f.rw-new").unwrap();
        w.write_all(b"hello").unwrap();
        w.finish().unwrap();
        v.rename(".rockbox/a/f.rw-new", ".rockbox/a/f").unwrap();
        assert_eq!(v.stat(".rockbox/a/f").unwrap(), Some(Meta { is_dir: false, len: 5 }));
        let mut s = String::new();
        v.open_read_uncached(".rockbox/a/f").unwrap().read_to_string(&mut s).unwrap();
        assert_eq!(s, "hello");
        assert_eq!(v.list_dir(".rockbox").unwrap(), vec![DirEntry { name: "a".into(), is_dir: true }]);
        assert!(v.free_bytes().unwrap() > 0);
        fs::remove_dir_all(&root).unwrap();
    }
}
