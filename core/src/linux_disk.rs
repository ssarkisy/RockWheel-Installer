//! Linux: the iPod's whole disk, opened for the app's own process through
//! udisks2 (plan §3.1), as authopen does on a Mac:
//!
//! - `Block.OpenDevice("r")` for the disk check: polkit asks for an
//!   administrator's password (udisks' own words in its dialog, which the
//!   app can't set: the window says beforehand that it will ask), udisks
//!   opens the device and hands the descriptor over the bus;
//! - `Block.OpenDevice("rw")` with O_EXCL for the bootloader's write, after
//!   the disk's volumes are unmounted (O_EXCL fails while one is mounted).
//!   polkit keeps the password for the app's process for a few minutes
//!   (auth_admin_keep), so within that time it isn't asked again.
//!
//! Both ask for O_DIRECT: reads and the write's read-back come from the
//! iPod, not the computer's cache; a udisks that refuses the flag is asked
//! again without it, and then each read first drops the cached pages it
//! covers. O_DIRECT wants whole sectors at sector offsets in aligned
//! memory: [`Opened`] reads and writes through an aligned buffer.
//!
//! How the descriptor is obtained is behind [`Opener`]: udisks2 here; a
//! different route (a pkexec helper that sends a descriptor, say) can take
//! its place without the rest changing.

use crate::diskinfo::{self, DiskInfo, InfoError};
use crate::fwpart::SectorRead;
use crate::udisks::{self, Bus, CallError, Objects};
use serde::Serialize;
use std::io;
use std::os::fd::{AsRawFd, OwnedFd, RawFd};
use std::path::{Path, PathBuf};
use std::time::{Duration, Instant};

/// BLKSSZGET, `_IO(0x12, 104)`: the logical sector size
const BLKSSZGET: libc::c_ulong = 0x1268;
/// BLKGETSIZE64, `_IOR(0x12, 114, size_t)` with an 8-byte size_t (x86_64,
/// aarch64): the size in bytes
const BLKGETSIZE64: libc::c_ulong = 0x8008_1272;
const ALIGN: usize = 4096;
const CHUNK: usize = 1 << 20;

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum OpenError {
    /// Not a disk name discovery gives
    BadDisk,
    /// udisks2 isn't running or isn't installed
    NoUdisks,
    /// The disk isn't one udisks knows now
    NotThere,
    /// The password dialog was cancelled
    Cancelled,
    /// polkit couldn't ask: no authentication agent in the session. (A user
    /// without a password, as on a new Steam Deck, gets the dialog, and then
    /// NotAllowed or Cancelled: the window's Linux texts for those say how
    /// to set one.)
    NoAgent { detail: String },
    /// The password was refused, or the user may not open disks at all
    NotAllowed,
    /// Something has the disk: a volume mounted again, another program
    Busy { detail: String },
    Failed { detail: String },
}

impl std::fmt::Display for OpenError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            OpenError::BadDisk => f.write_str("not a disk name"),
            OpenError::NoUdisks => f.write_str("udisks2 isn't running"),
            OpenError::NotThere => f.write_str("the disk isn't there"),
            OpenError::Cancelled => f.write_str("cancelled"),
            OpenError::NoAgent { detail } => write!(f, "the system couldn't ask for a password: {detail}"),
            OpenError::NotAllowed => f.write_str("the password wasn't accepted"),
            OpenError::Busy { detail } => write!(f, "the disk is in use: {detail}"),
            OpenError::Failed { detail } => f.write_str(detail),
        }
    }
}

/// udisks' refusal, as the window tells it
pub fn classify(e: &CallError) -> OpenError {
    if e.dismissed() {
        OpenError::Cancelled
    } else if e.no_agent() {
        OpenError::NoAgent { detail: e.to_string() }
    } else if e.not_authorized() {
        OpenError::NotAllowed
    } else if e.no_service() {
        OpenError::NoUdisks
    } else if e.busy() {
        OpenError::Busy { detail: e.to_string() }
    } else {
        OpenError::Failed { detail: e.to_string() }
    }
}

/// How the disk's descriptor is obtained
pub trait Opener: Send {
    /// The whole disk: read-only, or (write) read-write and exclusive. The
    /// flag says whether reads and writes bypass the page cache (O_DIRECT).
    fn open(&mut self, write: bool) -> Result<(OwnedFd, bool), OpenError>;
    /// For the check's results: "udisks2"
    fn method(&self) -> &'static str;
}

/// The descriptor from udisks2's Block.OpenDevice
pub struct UdisksOpener {
    bus: Bus,
    block: String,
}

impl UdisksOpener {
    fn call(&self, write: bool, direct: bool) -> Result<OwnedFd, CallError> {
        let mut flags = libc::O_CLOEXEC;
        if direct {
            flags |= libc::O_DIRECT;
        }
        if write {
            flags |= libc::O_EXCL;
        }
        self.bus.open_device(&self.block, if write { "rw" } else { "r" }, flags)
    }
}

impl Opener for UdisksOpener {
    fn open(&mut self, write: bool) -> Result<(OwnedFd, bool), OpenError> {
        match self.call(write, true) {
            Ok(fd) => Ok((fd, true)),
            // a refused password or a busy disk is the answer; a refused
            // flag (an old udisks, a device without direct I/O) is asked
            // once more without O_DIRECT
            Err(e) if e.dismissed() || e.no_agent() || e.not_authorized() || e.no_service() || e.busy() => Err(classify(&e)),
            Err(first) => match self.call(write, false) {
                Ok(fd) => Ok((fd, false)),
                Err(e) => Err(match classify(&e) {
                    OpenError::Failed { detail } => OpenError::Failed { detail: format!("{detail} (with O_DIRECT: {first})") },
                    o => o,
                }),
            },
        }
    }

    fn method(&self) -> &'static str {
        "udisks2"
    }
}

/// One disk, by its kernel name, and the way it is opened. Opening shows
/// polkit's dialog when it asks.
pub struct Session {
    disk: String,
    /// The device number udisks gave for it, which every descriptor must have
    rdev: Option<u64>,
    opener: Box<dyn Opener>,
}

impl Session {
    /// The disk `sdb` (or a debug build's test device), through udisks2.
    /// Nothing is opened yet.
    pub fn begin(disk: &str) -> Result<Session, OpenError> {
        if !crate::discover::linux::is_whole_disk_name(disk) {
            return Err(OpenError::BadDisk);
        }
        let bus = Bus::system().map_err(|e| classify(&e))?;
        let objs = bus.objects().map_err(|e| classify(&e))?;
        // only a disk discovery offers: a USB iPod, or the named test device
        let test = crate::discover::linux::test_device();
        let block = udisks::block_of(&objs, disk).ok_or(OpenError::NotThere)?;
        if !crate::discover::linux::ipod_blocks(&objs, test.as_deref()).contains(&block) {
            return Err(OpenError::NotThere);
        }
        let rdev = udisks::iface(&objs, &block, udisks::BLOCK).and_then(|b| udisks::number(b, "DeviceNumber"));
        Ok(Session { disk: disk.to_string(), rdev, opener: Box::new(UdisksOpener { bus, block }) })
    }

    /// Another way to open the disk, for the same checks
    pub fn with_opener(disk: &str, rdev: Option<u64>, opener: Box<dyn Opener>) -> Session {
        Session { disk: disk.to_string(), rdev, opener }
    }

    pub fn disk(&self) -> &str {
        &self.disk
    }

    pub fn method(&self) -> &'static str {
        self.opener.method()
    }

    /// A descriptor: read-only, or read-write and exclusive; for read-write
    /// the disk's volumes must be unmounted first ([`unmount_disk`])
    pub fn open(&mut self, write: bool) -> Result<Opened, OpenError> {
        let (fd, direct) = self.opener.open(write)?;
        Opened::new(fd, direct, self.rdev, self.opener.method())
    }
}

/// An open whole disk
pub struct Opened {
    fd: OwnedFd,
    pub sector: u32,
    pub bytes: Option<u64>,
    /// Reads and writes bypass the page cache
    pub direct: bool,
    pub via: &'static str,
    /// The drive refused its cache flush at least once: a detail for the
    /// report, since the read-back decides
    pub flush_note: Option<String>,
    buf: Vec<u8>,
    at: usize,
}

fn ioctl_u32(fd: RawFd, req: libc::c_ulong) -> Option<u32> {
    let mut v: libc::c_int = 0;
    // SAFETY: the request writes one int
    (unsafe { libc::ioctl(fd, req as _, &mut v as *mut libc::c_int) } == 0).then_some(v as u32)
}

fn ioctl_u64(fd: RawFd, req: libc::c_ulong) -> Option<u64> {
    let mut v: u64 = 0;
    // SAFETY: the request writes one u64
    (unsafe { libc::ioctl(fd, req as _, &mut v as *mut u64) } == 0).then_some(v)
}

impl Opened {
    /// What was opened must be a block device, the one udisks named
    pub fn new(fd: OwnedFd, direct: bool, rdev: Option<u64>, via: &'static str) -> Result<Opened, OpenError> {
        // SAFETY: a zeroed stat for fstat to fill
        let mut st: libc::stat = unsafe { std::mem::zeroed() };
        // SAFETY: a valid descriptor and stat
        if unsafe { libc::fstat(fd.as_raw_fd(), &mut st) } != 0 || (st.st_mode & libc::S_IFMT) != libc::S_IFBLK {
            return Err(OpenError::Failed { detail: "what was opened isn't a block device".into() });
        }
        #[allow(clippy::unnecessary_cast)]
        if rdev.is_some_and(|r| r != st.st_rdev as u64) {
            return Err(OpenError::Failed { detail: "what was opened isn't the disk asked for".into() });
        }
        let sector = ioctl_u32(fd.as_raw_fd(), BLKSSZGET).filter(|s| s.is_power_of_two() && (512..=4096).contains(s)).unwrap_or(512);
        let bytes = ioctl_u64(fd.as_raw_fd(), BLKGETSIZE64).filter(|&b| b > 0);
        let buf = vec![0u8; CHUNK + ALIGN];
        let at = buf.as_ptr().align_offset(ALIGN);
        Ok(Opened { fd, sector, bytes, direct, via, flush_note: None, buf, at })
    }

    /// For SCSI pass-through on the same descriptor (the classic's description)
    pub fn raw_fd(&self) -> RawFd {
        self.fd.as_raw_fd()
    }

    /// Whole sectors when reads and writes bypass the cache
    fn align(&self) -> u64 {
        if self.direct {
            self.sector as u64
        } else {
            1
        }
    }

    /// `len` bytes at `offset`, an aligned span, into the aligned buffer
    fn pread_aligned(&mut self, offset: u64, len: usize) -> io::Result<()> {
        let mut done = 0usize;
        while done < len {
            let bounce = &mut self.buf[self.at + done..self.at + len];
            // SAFETY: a valid descriptor; the pointer and length are of the
            // aligned buffer's tail
            let n = unsafe { libc::pread(self.fd.as_raw_fd(), bounce.as_mut_ptr().cast(), bounce.len(), (offset + done as u64) as libc::off_t) };
            if n < 0 {
                let e = io::Error::last_os_error();
                if e.kind() == io::ErrorKind::Interrupted {
                    continue;
                }
                return Err(e);
            }
            if n == 0 {
                return Err(io::Error::new(io::ErrorKind::UnexpectedEof, "past the end of the disk"));
            }
            done += n as usize;
        }
        Ok(())
    }
}

impl SectorRead for Opened {
    fn read_at(&mut self, offset: u64, out: &mut [u8]) -> io::Result<()> {
        let a = self.align();
        let mut done = 0usize;
        while done < out.len() {
            let want = offset + done as u64;
            let start = want / a * a;
            let skip = (want - start) as usize;
            let left = out.len() - done;
            let span = ((skip + left) as u64).div_ceil(a) * a;
            let span = span.min((CHUNK as u64) / a * a) as usize;
            if !self.direct {
                // a cached copy would answer for the disk: dropped first
                // SAFETY: a valid descriptor; advice only
                unsafe { libc::posix_fadvise(self.fd.as_raw_fd(), start as libc::off_t, span as libc::off_t, libc::POSIX_FADV_DONTNEED) };
            }
            self.pread_aligned(start, span)?;
            let n = (span - skip).min(left);
            out[done..done + n].copy_from_slice(&self.buf[self.at + skip..self.at + skip + n]);
            done += n;
        }
        Ok(())
    }
}

impl crate::bootwrite::SectorWrite for Opened {
    fn write_at(&mut self, offset: u64, buf: &[u8]) -> io::Result<usize> {
        let a = self.align();
        if !offset.is_multiple_of(a) || !(buf.len() as u64).is_multiple_of(a) {
            return Err(io::Error::new(io::ErrorKind::InvalidInput, "not whole sectors"));
        }
        let n = buf.len().min((CHUNK as u64 / a * a) as usize);
        self.buf[self.at..self.at + n].copy_from_slice(&buf[..n]);
        loop {
            let src = &self.buf[self.at..self.at + n];
            // SAFETY: a valid descriptor; the pointer and length are the
            // aligned buffer's first n bytes
            let w = unsafe { libc::pwrite(self.fd.as_raw_fd(), src.as_ptr().cast(), n, offset as libc::off_t) };
            if w >= 0 {
                return Ok(w as usize);
            }
            let e = io::Error::last_os_error();
            if e.kind() != io::ErrorKind::Interrupted {
                return Err(e);
            }
        }
    }

    /// fsync, which on a block device also asks the drive to flush its
    /// cache. With O_DIRECT each write has reached the drive when pwrite
    /// returns, so a refused flush is only a detail (`flush_note`), as on a
    /// Mac: RockWheel's own USB mode refuses SYNCHRONIZE CACHE, and the
    /// read-back after each write is the real check. Through the page
    /// cache, fsync is what writes, and its failure stands.
    fn sync(&mut self) -> io::Result<()> {
        // SAFETY: a valid descriptor
        if unsafe { libc::fsync(self.fd.as_raw_fd()) } == 0 {
            return Ok(());
        }
        let e = io::Error::last_os_error();
        if self.direct {
            self.flush_note = Some(format!("the drive refused its cache flush: {e}"));
            Ok(())
        } else {
            Err(e)
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum CheckError {
    Open(OpenError),
    /// The disk isn't the size discovery saw: another disk took its name
    NotTheSameDisk { expected: u64, found: u64 },
    Read { detail: String },
    /// The disk was read and isn't laid out as an iPod Video's or photo's,
    /// with sector 0's table for the report
    NotAnIpods { detail: String, table: Option<String> },
}

impl std::fmt::Display for CheckError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            CheckError::Open(e) => write!(f, "{e}"),
            CheckError::NotTheSameDisk { expected, found } => write!(f, "the disk is {found} bytes, not the {expected} seen a moment ago"),
            CheckError::Read { detail } => f.write_str(detail),
            CheckError::NotAnIpods { detail, table } => match table {
                Some(t) => write!(f, "{detail} (partition table: {t})"),
                None => f.write_str(detail),
            },
        }
    }
}

/// Opens the disk read-only and reads what [`diskinfo`] needs; `expected`
/// is its size as discovery saw it
pub fn inspect(disk: &str, expected: Option<u64>) -> Result<(DiskInfo, &'static str), CheckError> {
    let mut s = Session::begin(disk).map_err(CheckError::Open)?;
    inspect_with(&mut s, expected).map(|(i, d)| (i, d.via))
}

/// The same with a session's read-only descriptor, handed back for what
/// comes next (the bootloader's plan reads through it)
pub fn inspect_with(s: &mut Session, expected: Option<u64>) -> Result<(DiskInfo, Opened), CheckError> {
    let mut d = s.open(false).map_err(CheckError::Open)?;
    if let (Some(e), Some(f)) = (expected, d.bytes) {
        if e != f {
            return Err(CheckError::NotTheSameDisk { expected: e, found: f });
        }
    }
    let (sector, bytes) = (d.sector, d.bytes);
    let info = match diskinfo::read(&mut d, sector, bytes) {
        Ok(i) => i,
        Err(InfoError::Layout(e)) if e.not_an_ipods() => {
            let table = crate::fwpart::table_text(&mut d, sector);
            return Err(CheckError::NotAnIpods { detail: e.to_string(), table });
        }
        Err(e) => return Err(CheckError::Read { detail: e.to_string() }),
    };
    Ok((info, d))
}

/// A volume of the disk couldn't be unmounted
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct UnmountError {
    /// Something holds it: its name and process number, when found
    pub busy: bool,
    pub by: Option<String>,
    pub pid: Option<u32>,
    pub detail: String,
}

impl std::fmt::Display for UnmountError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match &self.by {
            Some(by) => write!(f, "{by} is using the iPod"),
            None => f.write_str(&self.detail),
        }
    }
}

fn objects() -> Result<(Bus, Objects), String> {
    let bus = Bus::system().map_err(|e| e.to_string())?;
    let objs = bus.objects().map_err(|e| e.to_string())?;
    Ok((bus, objs))
}

/// Every mounted volume of the disk, unmounted through udisks2 (as
/// ipodpatcher's own unmount before it writes). A refusal names the
/// process holding the volume when this user may see it.
pub fn unmount_disk(disk: &str) -> Result<(), UnmountError> {
    let fail = |detail: String| UnmountError { busy: false, by: None, pid: None, detail };
    if !crate::discover::linux::is_whole_disk_name(disk) {
        return Err(fail(format!("not a disk: {disk}")));
    }
    let (bus, objs) = objects().map_err(fail)?;
    let block = udisks::block_of(&objs, disk).ok_or_else(|| fail(format!("{disk} isn't there")))?;
    for part in udisks::partitions(&objs, &block) {
        let mounts = udisks::mount_points(&objs, &part);
        if mounts.is_empty() {
            continue;
        }
        match bus.unmount(&part) {
            Ok(()) => {}
            Err(e) if e.not_mounted() => {}
            Err(e) if e.busy() => {
                let held = mounts.iter().find_map(|m| holder(Path::new(m)));
                return Err(UnmountError { busy: true, by: held.as_ref().map(|h| h.0.clone()), pid: held.map(|h| h.1), detail: e.to_string() });
            }
            Err(e) => return Err(fail(e.to_string())),
        }
    }
    Ok(())
}

/// The disk's FAT volume mounted again through udisks2, once its partition
/// is there (the kernel reads the table again after a write): where it is
/// mounted, or why not. Waits up to `wait` for the partition; a disk that
/// is gone itself (the iPod unplugged) isn't waited for.
pub fn mount_music(disk: &str, wait: Duration) -> Result<PathBuf, String> {
    let start = Instant::now();
    loop {
        let (bus, objs) = objects()?;
        // a table read again keeps the whole disk and its size; unplugging
        // removes it (a detached loop device stays, with no size)
        let size = |b: &String| udisks::iface(&objs, b, udisks::BLOCK).and_then(|x| udisks::number(x, "Size")).unwrap_or(0);
        let Some(whole) = udisks::block_of(&objs, disk).filter(|b| size(b) > 0) else {
            return Err(format!("{disk} isn't there"));
        };
        let fat = udisks::partitions(&objs, &whole).into_iter().find(|p| {
            udisks::iface(&objs, p, udisks::BLOCK).and_then(|x| udisks::text(x, "IdType")).as_deref() == Some("vfat")
                && udisks::iface(&objs, p, udisks::FILESYSTEM).is_some()
        });
        if let Some(part) = fat {
            if let Some(m) = udisks::mount_points(&objs, &part).into_iter().next() {
                return Ok(PathBuf::from(m));
            }
            match bus.mount(&part) {
                Ok(m) => return Ok(PathBuf::from(m)),
                // a desktop's automount came first: read where
                Err(e) if e.already_mounted() => {}
                Err(e) if start.elapsed() >= wait => return Err(e.to_string()),
                Err(_) => {}
            }
        } else if start.elapsed() >= wait {
            return Err(format!("{disk}'s music volume didn't come back"));
        }
        std::thread::sleep(Duration::from_millis(500));
    }
}

/// A process of this user's with a file or its working folder on the
/// volume mounted at `mount`: its name and number. Others' processes can't
/// be read, and aren't named.
pub fn holder(mount: &Path) -> Option<(String, u32)> {
    holder_in(Path::new("/proc"), mount, std::process::id())
}

pub fn holder_in(proc: &Path, mount: &Path, me: u32) -> Option<(String, u32)> {
    let on = |p: &Path| p == mount || p.starts_with(mount);
    let mut pids: Vec<u32> = std::fs::read_dir(proc).ok()?.filter_map(|e| e.ok()?.file_name().to_str()?.parse().ok()).collect();
    pids.sort();
    for pid in pids.into_iter().filter(|&p| p != me) {
        let dir = proc.join(pid.to_string());
        let mut hit = std::fs::read_link(dir.join("cwd")).is_ok_and(|p| on(&p));
        if !hit {
            if let Ok(fds) = std::fs::read_dir(dir.join("fd")) {
                hit = fds.filter_map(|e| e.ok()).any(|e| std::fs::read_link(e.path()).is_ok_and(|p| on(&p)));
            }
        }
        if hit {
            let name = std::fs::read_to_string(dir.join("comm")).map(|s| s.trim().to_string()).unwrap_or_default();
            if !name.is_empty() {
                return Some((name, pid));
            }
        }
    }
    None
}

#[cfg(test)]
mod tests {
    use super::*;

    fn err(name: &str, message: &str) -> CallError {
        CallError { name: format!("org.freedesktop.UDisks2.Error.{name}"), message: message.into() }
    }

    #[test]
    fn what_udisks_refusals_mean() {
        assert_eq!(classify(&err("NotAuthorizedDismissed", "")), OpenError::Cancelled);
        assert!(matches!(classify(&err("NotAuthorizedCanObtain", "x")), OpenError::NoAgent { .. }));
        assert_eq!(classify(&err("NotAuthorized", "")), OpenError::NotAllowed);
        assert!(matches!(classify(&err("Failed", "Error opening device /dev/sdb: Device or resource busy")), OpenError::Busy { .. }));
        assert!(matches!(classify(&err("Failed", "Error opening device /dev/sdb: Invalid argument")), OpenError::Failed { .. }));
        let gone = CallError { name: "org.freedesktop.DBus.Error.ServiceUnknown".into(), message: String::new() };
        assert_eq!(classify(&gone), OpenError::NoUdisks);
    }

    /// The disk read through a descriptor: whole aligned sectors, whatever
    /// span is asked for; writes only whole sectors. A regular file can't
    /// stand for the disk (it isn't a block device), so the reader's
    /// arithmetic is tried on one here, and the device itself in the VM
    /// (tests/linux_root.rs).
    #[test]
    fn a_regular_file_isnt_a_disk() {
        let p = std::env::temp_dir().join(format!("rw-linux-disk-{}", std::process::id()));
        std::fs::write(&p, vec![0u8; 8192]).unwrap();
        let f = std::fs::File::open(&p).unwrap();
        assert!(matches!(Opened::new(OwnedFd::from(f), false, None, "test"), Err(OpenError::Failed { .. })));
        std::fs::remove_file(&p).unwrap();
    }

    #[test]
    fn holders_on_a_volume() {
        let root = std::env::temp_dir().join(format!("rw-proc-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&root);
        let mount = root.join("media/IPOD");
        std::fs::create_dir_all(mount.join("Music")).unwrap();
        let p = |pid: u32, comm: &str| {
            let d = root.join("proc").join(pid.to_string());
            std::fs::create_dir_all(d.join("fd")).unwrap();
            std::fs::write(d.join("comm"), format!("{comm}\n")).unwrap();
            d
        };
        let d = p(10, "bash");
        std::os::unix::fs::symlink(&root, d.join("cwd")).unwrap();
        let d = p(20, "dolphin");
        std::os::unix::fs::symlink(mount.join("Music"), d.join("cwd")).unwrap();
        let d = p(30, "rhythmbox");
        std::os::unix::fs::symlink(mount.join("Music/a.mp3"), d.join("fd/7")).unwrap();
        assert_eq!(holder_in(&root.join("proc"), &mount, 1), Some(("dolphin".into(), 20)));
        // this process itself isn't named; the next one is
        assert_eq!(holder_in(&root.join("proc"), &mount, 20), Some(("rhythmbox".into(), 30)));
        // a folder whose name only begins like the mount point's isn't on it
        assert_eq!(holder_in(&root.join("proc"), &root.join("media/IPO"), 1), None);
        std::fs::remove_dir_all(&root).unwrap();
    }
}
