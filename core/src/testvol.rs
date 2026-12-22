//! Volumes for the tests: a FAT32 image file read and written in this
//! process through the `fatfs` crate (nothing is mounted), and a wrapper that
//! injects faults into any volume.

use crate::volume::{DirEntry, FileWriter, Meta, Volume};
use std::cell::{Cell, RefCell};
use std::fs::{File, OpenOptions};
use std::io::{self, Read, Write};
use std::path::{Path, PathBuf};
use std::rc::Rc;
use std::sync::atomic::AtomicBool;

type Fs = fatfs::FileSystem<File>;

/// A FAT32 file system in an image file
pub struct FatVolume {
    path: PathBuf,
    fs: Option<Fs>,
    pub reloads: u32,
    /// A cut inside the rename over this file: the old one removed, the new
    /// one not yet renamed (FAT takes two directory writes for it)
    pub cut_inside_rename_of: RefCell<Option<String>>,
    /// After that cut everything fails until the test clears it
    pub gone: Cell<bool>,
}

impl FatVolume {
    /// A new image of `bytes`, formatted FAT32 with 512-byte clusters (the
    /// smallest size FAT32 allows is then about 33 MB)
    pub fn format(path: &Path, bytes: u64) -> FatVolume {
        let f = OpenOptions::new().read(true).write(true).create(true).truncate(true).open(path).unwrap();
        f.set_len(bytes).unwrap();
        fatfs::format_volume(
            &f,
            fatfs::FormatVolumeOptions::new()
                .fat_type(fatfs::FatType::Fat32)
                .bytes_per_cluster(512)
                .volume_label(*b"IPOD       "),
        )
        .unwrap();
        drop(f);
        FatVolume::open(path)
    }

    pub fn open(path: &Path) -> FatVolume {
        let f = OpenOptions::new().read(true).write(true).open(path).unwrap();
        let fs = Fs::new(f, fatfs::FsOptions::new()).unwrap();
        assert_eq!(fs.fat_type(), fatfs::FatType::Fat32);
        FatVolume { path: path.to_path_buf(), fs: Some(fs), reloads: 0, cut_inside_rename_of: RefCell::new(None), gone: Cell::new(false) }
    }

    fn fs(&self) -> &Fs {
        self.fs.as_ref().expect("mounted")
    }

    /// Unmounts: everything is in the image file
    pub fn close(mut self) {
        self.fs.take().unwrap().unmount().unwrap();
    }

    /// Where `path`'s entry is: its folder, and its own name
    fn split(path: &str) -> (&str, &str) {
        match path.rsplit_once('/') {
            Some((d, n)) => (d, n),
            None => ("", path),
        }
    }

    fn alive(&self) -> io::Result<()> {
        if self.gone.get() {
            Err(io::Error::other("the iPod went away"))
        } else {
            Ok(())
        }
    }

    fn dir(&self, path: &str) -> io::Result<fatfs::Dir<'_, File>> {
        let root = self.fs().root_dir();
        if path.is_empty() {
            Ok(root)
        } else {
            root.open_dir(path)
        }
    }
}

fn not_found() -> io::Error {
    io::Error::new(io::ErrorKind::NotFound, "not found")
}

/// fatfs says "No space left on device" as ErrorKind::Other
fn fat_err(e: io::Error) -> io::Error {
    if e.to_string().contains("No space") {
        io::Error::new(io::ErrorKind::StorageFull, e.to_string())
    } else {
        e
    }
}

struct FatWriter<'a>(fatfs::File<'a, File>);

impl Write for FatWriter<'_> {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        self.0.write(buf).map_err(fat_err)
    }
    fn flush(&mut self) -> io::Result<()> {
        self.0.flush().map_err(fat_err)
    }
}

impl FileWriter for FatWriter<'_> {
    fn finish(mut self: Box<Self>) -> io::Result<()> {
        self.0.flush().map_err(fat_err)
    }
}

impl Volume for FatVolume {
    fn stat(&self, path: &str) -> io::Result<Option<Meta>> {
        self.alive()?;
        let (d, n) = Self::split(path);
        let dir = match self.dir(d) {
            Ok(dir) => dir,
            Err(_) => return Ok(None),
        };
        for e in dir.iter() {
            let e = e?;
            if e.file_name().eq_ignore_ascii_case(n) {
                return Ok(Some(Meta { is_dir: e.is_dir(), len: e.len() }));
            }
        }
        Ok(None)
    }

    fn create_dir_all(&self, path: &str) -> io::Result<()> {
        let mut dir = self.fs().root_dir();
        for part in path.split('/').filter(|p| !p.is_empty()) {
            dir = match dir.open_dir(part) {
                Ok(d) => d,
                Err(_) => dir.create_dir(part).map_err(fat_err)?,
            };
        }
        Ok(())
    }

    fn create(&self, path: &str) -> io::Result<Box<dyn FileWriter + '_>> {
        self.alive()?;
        let mut f = self.fs().root_dir().create_file(path).map_err(fat_err)?;
        f.truncate()?;
        Ok(Box::new(FatWriter(f)))
    }

    /// fatfs doesn't rename over an existing file, so the old one is removed
    /// first, as a real FAT driver also does in more than one directory
    /// write. `cut_inside_rename_of` cuts between the two.
    fn rename(&self, from: &str, to: &str) -> io::Result<()> {
        self.alive()?;
        let root = self.fs().root_dir();
        if let Some(Meta { is_dir: false, .. }) = self.stat(to)? {
            root.remove(to)?;
        }
        if self.cut_inside_rename_of.borrow().as_deref() == Some(to) {
            self.cut_inside_rename_of.replace(None);
            self.gone.set(true);
            return Err(io::Error::other("the iPod went away inside a rename"));
        }
        root.rename(from, &root, to).map_err(fat_err)
    }

    fn remove_file(&self, path: &str) -> io::Result<()> {
        match self.stat(path)? {
            Some(Meta { is_dir: false, .. }) => self.fs().root_dir().remove(path),
            Some(_) => Err(io::Error::other("a folder")),
            None => Err(not_found()),
        }
    }

    fn list_dir(&self, path: &str) -> io::Result<Vec<DirEntry>> {
        let mut out = Vec::new();
        for e in self.dir(path)?.iter() {
            let e = e?;
            let name = e.file_name();
            if name != "." && name != ".." {
                out.push(DirEntry { name, is_dir: e.is_dir() });
            }
        }
        Ok(out)
    }

    fn open_read(&self, path: &str) -> io::Result<Box<dyn Read + '_>> {
        match self.stat(path)? {
            Some(Meta { is_dir: false, .. }) => Ok(Box::new(self.fs().root_dir().open_file(path)?)),
            _ => Err(not_found()),
        }
    }

    fn open_read_uncached(&self, path: &str) -> io::Result<Box<dyn Read + '_>> {
        self.open_read(path)
    }

    fn free_bytes(&self) -> io::Result<u64> {
        let s = self.fs().stats()?;
        Ok(s.free_clusters() as u64 * s.cluster_size() as u64)
    }

    fn sync(&self) -> io::Result<()> {
        Ok(())
    }

    /// Unmount and mount again: what is read next comes from the image
    fn reload(&mut self, _stop: &AtomicBool) -> io::Result<()> {
        self.fs.take().unwrap().unmount()?;
        let f = OpenOptions::new().read(true).write(true).open(&self.path)?;
        self.fs = Some(Fs::new(f, fatfs::FsOptions::new())?);
        self.reloads += 1;
        Ok(())
    }
}

/// What the fault wrapper does; shared with the test, which changes it
/// between runs (a reconnect clears `cut`)
#[derive(Default)]
pub struct Faults {
    /// After this many bytes written, the cable is cut: the write fails, and
    /// so does everything after it until `cut` is cleared
    pub cut_after: Option<u64>,
    pub cut: bool,
    /// Bytes written through the wrapper
    pub written: u64,
    /// Each write takes at most this many bytes
    pub short_writes: Option<usize>,
    /// The disk is full after this many bytes
    pub full_after: Option<u64>,
    /// Uncached reads of this file fail this many times
    pub read_error: Option<(String, u32)>,
    /// Writes of this file get a flipped byte this many times
    pub corrupt: Option<(String, u32)>,
    /// What free_bytes says, instead of the real figure
    pub free: Option<u64>,
    /// Every rename's target, in order
    pub renames: Vec<String>,
    pub reloads: u32,
}

pub struct Faulty<V: Volume> {
    pub inner: V,
    pub f: Rc<RefCell<Faults>>,
}

impl<V: Volume> Faulty<V> {
    pub fn new(inner: V) -> (Faulty<V>, Rc<RefCell<Faults>>) {
        let f = Rc::new(RefCell::new(Faults::default()));
        (Faulty { inner, f: f.clone() }, f)
    }

    fn alive(&self) -> io::Result<()> {
        if self.f.borrow().cut {
            Err(eio("the iPod went away"))
        } else {
            Ok(())
        }
    }
}

fn eio(msg: &str) -> io::Error {
    #[cfg(unix)]
    {
        let _ = msg;
        io::Error::from_raw_os_error(libc::EIO)
    }
    #[cfg(not(unix))]
    io::Error::other(msg)
}

struct FaultyWriter<'a> {
    inner: Box<dyn FileWriter + 'a>,
    f: Rc<RefCell<Faults>>,
    corrupt_next: bool,
}

impl Write for FaultyWriter<'_> {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        let mut f = self.f.borrow_mut();
        if f.cut {
            return Err(eio("cut"));
        }
        let mut n = buf.len();
        if let Some(max) = f.short_writes {
            n = n.min(max);
        }
        if let Some(limit) = f.cut_after {
            if f.written + n as u64 > limit {
                // part of it goes, then the cable comes out
                let part = (limit - f.written.min(limit)) as usize;
                if part > 0 {
                    let _ = self.inner.write(&buf[..part]);
                }
                f.written += part as u64;
                f.cut = true;
                return Err(eio("cut"));
            }
        }
        if let Some(limit) = f.full_after {
            if f.written + n as u64 > limit {
                #[cfg(unix)]
                return Err(io::Error::from_raw_os_error(libc::ENOSPC));
                #[cfg(not(unix))]
                return Err(io::Error::new(io::ErrorKind::StorageFull, "full"));
            }
        }
        drop(f);
        let n = if self.corrupt_next && n > 0 {
            self.corrupt_next = false;
            let mut copy = buf[..n].to_vec();
            copy[0] ^= 0x5a;
            self.inner.write(&copy)?
        } else {
            self.inner.write(&buf[..n])?
        };
        self.f.borrow_mut().written += n as u64;
        Ok(n)
    }
    fn flush(&mut self) -> io::Result<()> {
        self.inner.flush()
    }
}

impl FileWriter for FaultyWriter<'_> {
    fn finish(self: Box<Self>) -> io::Result<()> {
        if self.f.borrow().cut {
            return Err(eio("cut"));
        }
        self.inner.finish()
    }
}

/// Fails after `ok` bytes
struct BrokenReader<'a> {
    inner: Box<dyn Read + 'a>,
    left: usize,
}

impl Read for BrokenReader<'_> {
    fn read(&mut self, buf: &mut [u8]) -> io::Result<usize> {
        if self.left == 0 {
            return Err(eio("read error"));
        }
        let n = buf.len().min(self.left);
        let n = self.inner.read(&mut buf[..n])?;
        self.left -= n;
        if n == 0 {
            return Err(eio("read error"));
        }
        Ok(n)
    }
}

impl<V: Volume> Volume for Faulty<V> {
    fn stat(&self, path: &str) -> io::Result<Option<Meta>> {
        self.alive()?;
        self.inner.stat(path)
    }
    fn create_dir_all(&self, path: &str) -> io::Result<()> {
        self.alive()?;
        self.inner.create_dir_all(path)
    }
    fn create(&self, path: &str) -> io::Result<Box<dyn FileWriter + '_>> {
        self.alive()?;
        let target = path.strip_suffix(crate::install::TEMP_SUFFIX).unwrap_or(path);
        let corrupt_next = {
            let mut f = self.f.borrow_mut();
            match &mut f.corrupt {
                Some((p, n)) if p == target && *n > 0 => {
                    *n -= 1;
                    true
                }
                _ => false,
            }
        };
        Ok(Box::new(FaultyWriter { inner: self.inner.create(path)?, f: self.f.clone(), corrupt_next }))
    }
    fn rename(&self, from: &str, to: &str) -> io::Result<()> {
        self.alive()?;
        self.inner.rename(from, to)?;
        self.f.borrow_mut().renames.push(to.to_string());
        Ok(())
    }
    fn remove_file(&self, path: &str) -> io::Result<()> {
        self.alive()?;
        self.inner.remove_file(path)
    }
    fn list_dir(&self, path: &str) -> io::Result<Vec<DirEntry>> {
        self.alive()?;
        self.inner.list_dir(path)
    }
    fn open_read(&self, path: &str) -> io::Result<Box<dyn Read + '_>> {
        self.alive()?;
        self.inner.open_read(path)
    }
    fn open_read_uncached(&self, path: &str) -> io::Result<Box<dyn Read + '_>> {
        self.alive()?;
        let fail = {
            let mut f = self.f.borrow_mut();
            match &mut f.read_error {
                Some((p, n)) if p == path && *n > 0 => {
                    *n -= 1;
                    true
                }
                _ => false,
            }
        };
        let r = self.inner.open_read_uncached(path)?;
        if fail {
            Ok(Box::new(BrokenReader { inner: r, left: 1000 }))
        } else {
            Ok(r)
        }
    }
    fn free_bytes(&self) -> io::Result<u64> {
        self.alive()?;
        match self.f.borrow().free {
            Some(n) => Ok(n),
            None => self.inner.free_bytes(),
        }
    }
    fn sync(&self) -> io::Result<()> {
        self.alive()?;
        self.inner.sync()
    }
    fn reload(&mut self, stop: &AtomicBool) -> io::Result<()> {
        self.alive()?;
        self.f.borrow_mut().reloads += 1;
        self.inner.reload(stop)
    }
}

/// Every file under `dir` of a volume, with its bytes
pub fn snapshot(vol: &dyn Volume, dir: &str) -> std::collections::BTreeMap<String, Vec<u8>> {
    let mut out = std::collections::BTreeMap::new();
    let mut stack = vec![dir.to_string()];
    while let Some(d) = stack.pop() {
        for e in vol.list_dir(&d).unwrap() {
            let p = format!("{d}/{}", e.name);
            if e.is_dir {
                stack.push(p);
            } else {
                let mut v = Vec::new();
                vol.open_read(&p).unwrap().read_to_end(&mut v).unwrap();
                out.insert(p, v);
            }
        }
    }
    out
}

/// A scratch folder for one test
pub fn scratch(name: &str) -> PathBuf {
    let d = std::env::temp_dir().join(format!("rw-core-{}-{name}", std::process::id()));
    let _ = std::fs::remove_dir_all(&d);
    std::fs::create_dir_all(&d).unwrap();
    d
}
