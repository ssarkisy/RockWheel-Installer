//! A whole disk's device, read-only or read-write, for the privileged
//! helper and rwclassic: `/dev/diskN` and `/dev/rdiskN` (past the system's
//! cache, in whole sectors) on a Mac, `/dev/sdX` on Linux,
//! `\\.\PhysicalDriveN` on Windows. The caller names the device; nothing
//! here chooses one.

use crate::bootwrite::SectorWrite;
use crate::fwpart::SectorRead;
use std::fs::{File, OpenOptions};
use std::io::{self, Read, Seek, SeekFrom, Write};

pub struct RawDisk {
    file: File,
    sector: u32,
    bytes: Option<u64>,
    /// Windows' FILE_FLAG_NO_BUFFERING: every transfer through a buffer
    /// aligned to the sector
    aligned: bool,
}

impl RawDisk {
    pub fn open(path: &str) -> io::Result<RawDisk> {
        RawDisk::from(File::open(path)?, false)
    }

    /// For writing too. A Mac's and Linux's volumes on it must be unmounted
    /// first.
    pub fn open_rw(path: &str) -> io::Result<RawDisk> {
        RawDisk::from(OpenOptions::new().read(true).write(true).open(path)?, false)
    }

    /// For writing with nothing held back by the system: Linux's O_EXCL and
    /// O_SYNC, Windows' FILE_FLAG_NO_BUFFERING and FILE_FLAG_WRITE_THROUGH
    /// (the classic's conversion, SPEC §2.6)
    pub fn open_rw_through(path: &str) -> io::Result<RawDisk> {
        let mut o = OpenOptions::new();
        o.read(true).write(true);
        #[cfg(target_os = "linux")]
        {
            use std::os::unix::fs::OpenOptionsExt;
            o.custom_flags(libc::O_EXCL | libc::O_SYNC);
        }
        #[cfg(windows)]
        {
            use std::os::windows::fs::OpenOptionsExt;
            // FILE_FLAG_NO_BUFFERING | FILE_FLAG_WRITE_THROUGH
            o.custom_flags(0x2000_0000 | 0x8000_0000);
        }
        RawDisk::from(o.open(path)?, cfg!(windows))
    }

    fn from(file: File, aligned: bool) -> io::Result<RawDisk> {
        let (sector, bytes) = geometry(&file);
        Ok(RawDisk { file, sector: sector.unwrap_or(512), bytes, aligned })
    }

    pub fn sector_size(&self) -> u32 {
        self.sector
    }

    /// The whole disk's size, when the device says
    pub fn bytes(&self) -> Option<u64> {
        self.bytes
    }

    #[cfg(windows)]
    pub fn handle(&self) -> windows_sys::Win32::Foundation::HANDLE {
        use std::os::windows::io::AsRawHandle;
        self.file.as_raw_handle() as _
    }

    #[cfg(unix)]
    pub fn fd(&self) -> std::os::fd::RawFd {
        use std::os::unix::io::AsRawFd;
        self.file.as_raw_fd()
    }

    /// A buffer of `len` bytes whose start is aligned to the sector
    fn bounce(&self, len: usize) -> (Vec<u8>, usize) {
        let a = self.sector.max(512) as usize;
        let v = vec![0u8; len + a];
        let at = v.as_ptr().align_offset(a);
        (v, at)
    }

    /// Linux answers a read of a block device from its cached pages, which a
    /// failed write leaves holding what was to be written: those of the
    /// range are dropped first, in whole pages (a partial one is kept)
    #[cfg(target_os = "linux")]
    fn drop_cached(&self, offset: u64, len: usize) {
        // SAFETY: no arguments
        let page = unsafe { libc::sysconf(libc::_SC_PAGESIZE) }.max(4096) as u64;
        let start = offset / page * page;
        let end = (offset + len as u64).div_ceil(page) * page;
        // SAFETY: a valid descriptor; advice only
        unsafe { libc::posix_fadvise(self.fd(), start as libc::off_t, (end - start) as libc::off_t, libc::POSIX_FADV_DONTNEED) };
    }
}

impl SectorRead for RawDisk {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> io::Result<()> {
        #[cfg(target_os = "linux")]
        self.drop_cached(offset, buf.len());
        self.file.seek(SeekFrom::Start(offset))?;
        if !self.aligned {
            return self.file.read_exact(buf);
        }
        let (mut v, at) = self.bounce(buf.len());
        self.file.read_exact(&mut v[at..at + buf.len()])?;
        buf.copy_from_slice(&v[at..at + buf.len()]);
        Ok(())
    }
}

impl SectorWrite for RawDisk {
    fn write_at(&mut self, offset: u64, buf: &[u8]) -> io::Result<usize> {
        self.file.seek(SeekFrom::Start(offset))?;
        if !self.aligned {
            return self.file.write(buf);
        }
        let (mut v, at) = self.bounce(buf.len());
        v[at..at + buf.len()].copy_from_slice(buf);
        self.file.write_all(&v[at..at + buf.len()])?;
        Ok(buf.len())
    }

    fn sync(&mut self) -> io::Result<()> {
        crate::volume::sync_file(&self.file)
    }
}

/// DKIOCGETBLOCKSIZE, `_IOR('d', 24, uint32_t)`, as ipodpatcher asks it, and
/// DKIOCGETBLOCKCOUNT, `_IOR('d', 25, uint64_t)`
#[cfg(target_os = "macos")]
fn geometry(file: &File) -> (Option<u32>, Option<u64>) {
    use std::os::unix::io::AsRawFd;
    const DKIOCGETBLOCKSIZE: libc::c_ulong = 0x4004_6418;
    const DKIOCGETBLOCKCOUNT: libc::c_ulong = 0x4008_6419;
    let mut size: u32 = 0;
    let mut count: u64 = 0;
    // SAFETY: each ioctl writes one integer of the type given
    let r = unsafe { libc::ioctl(file.as_raw_fd(), DKIOCGETBLOCKSIZE, &mut size as *mut u32) };
    let size = (r == 0 && size > 0).then_some(size);
    // SAFETY: as above
    let r = unsafe { libc::ioctl(file.as_raw_fd(), DKIOCGETBLOCKCOUNT, &mut count as *mut u64) };
    let bytes = size.filter(|_| r == 0 && count > 0).map(|s| count * s as u64);
    (size, bytes)
}

/// BLKSSZGET (the logical block size) and BLKGETSIZE64
#[cfg(target_os = "linux")]
fn geometry(file: &File) -> (Option<u32>, Option<u64>) {
    use std::os::unix::io::AsRawFd;
    const BLKSSZGET: libc::c_ulong = 0x1268;
    const BLKGETSIZE64: libc::c_ulong = 0x8008_1272;
    let mut size: libc::c_int = 0;
    let mut bytes: u64 = 0;
    // SAFETY: each ioctl writes one integer of the type given
    let r = unsafe { libc::ioctl(file.as_raw_fd(), BLKSSZGET as _, &mut size as *mut libc::c_int) };
    let size = (r == 0 && size > 0).then_some(size as u32);
    // SAFETY: as above
    let r = unsafe { libc::ioctl(file.as_raw_fd(), BLKGETSIZE64 as _, &mut bytes as *mut u64) };
    (size, (r == 0 && bytes > 0).then_some(bytes))
}

/// IOCTL_DISK_GET_DRIVE_GEOMETRY_EX's BytesPerSector, as ipodpatcher asks
/// it, and DiskSize
#[cfg(windows)]
fn geometry(file: &File) -> (Option<u32>, Option<u64>) {
    use std::os::windows::io::AsRawHandle;
    use windows_sys::Win32::System::IO::DeviceIoControl;
    const IOCTL_DISK_GET_DRIVE_GEOMETRY_EX: u32 = 0x0007_00A0;
    let mut buf = [0u8; 256];
    let mut returned = 0u32;
    // SAFETY: an output buffer of the length given; no overlapped I/O
    let ok = unsafe {
        DeviceIoControl(
            file.as_raw_handle() as _,
            IOCTL_DISK_GET_DRIVE_GEOMETRY_EX,
            std::ptr::null(),
            0,
            buf.as_mut_ptr().cast(),
            buf.len() as u32,
            &mut returned,
            std::ptr::null_mut(),
        )
    };
    if ok == 0 {
        return (None, None);
    }
    match crate::discover::winparse::parse_geometry_ex(&buf[..returned as usize]) {
        Some((s, size)) => (Some(s), Some(size)),
        None => (None, None),
    }
}

#[cfg(not(any(target_os = "macos", target_os = "linux", windows)))]
fn geometry(_: &File) -> (Option<u32>, Option<u64>) {
    (None, None)
}

#[cfg(test)]
mod tests {
    use super::*;

    /// A plain file stands for a disk: what is written reads back, through
    /// the aligned buffer too
    #[test]
    fn a_file_for_a_disk() {
        let dir = crate::testvol::scratch("rawdisk");
        let p = dir.join("img");
        std::fs::write(&p, vec![0u8; 8192]).unwrap();
        for aligned in [false, true] {
            let mut d = RawDisk::from(OpenOptions::new().read(true).write(true).open(&p).unwrap(), aligned).unwrap();
            d.sector = 4096;
            let data: Vec<u8> = (0..4096).map(|i| (i % 251) as u8 + aligned as u8).collect();
            assert_eq!(d.write_at(4096, &data).unwrap(), 4096);
            d.sync().unwrap();
            let mut back = vec![0u8; 4096];
            d.read_at(4096, &mut back).unwrap();
            assert_eq!(back, data);
        }
        let _ = std::fs::remove_dir_all(&dir);
    }
}
