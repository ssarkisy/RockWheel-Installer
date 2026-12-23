//! The iPod's music volume on a Mac, with the remount the check needs (plan
//! §3.3 step 6): `diskutil unmount` then `diskutil mount` of its partition,
//! so that what is read next comes from the iPod, not from the Mac's memory.
//! After the remount the partition must still belong to the same disk and
//! have the same volume UUID, or nothing more is read or written. A disk
//! that came back under another number (the USB device reset or attached
//! again) is taken only when it is the same USB device of the same size,
//! with the volume at the same place and the same UUID.
//!
//! The remount's rules run in the tests on a stand-in for diskutil
//! ([`Disks`]) that answers with its words; the real diskutil only on disk
//! images, in an ignored test.

use crate::discover::mac::Usb;
use crate::volume::{DirEntry, DirVolume, FileWriter, Meta, ReloadError, Volume};
use std::io::{self, Read};
use std::path::PathBuf;
use std::process::Command;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::{Duration, Instant};

/// A refused unmount is tried again until this long after the remount
/// began: Spotlight and Finder let go of new files within seconds
const UNMOUNT_WAIT: Duration = Duration::from_secs(6);
/// The remount's limit, from its start: a USB reset and the disk's return
/// take seconds. A diskutil call already running then (a repair at the
/// mount, or the 244 MB table a mount of 1 TB reads) is waited for. None
/// starts after it but the look at what such a mount mounted.
const DEADLINE: Duration = Duration::from_secs(40);
/// `diskutil mount` is sent at most this many times: each send to a volume
/// marked dirty runs a full repair. The system may still mount it after.
const MOUNT_SENDS: u32 = 2;
const PAUSE: Duration = Duration::from_secs(1);

pub struct MacVolume {
    dir: DirVolume,
    at: At,
    /// The disk the volume was on when it was opened
    first_disk: String,
    id: Ident,
}

/// A volume's place: `disk4` and `disk4s2`
#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct At {
    pub(crate) disk: String,
    pub(crate) partition: String,
}

/// What tells the iPod's volume from another one across the remount
#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct Ident {
    pub(crate) uuid: Option<String>,
    /// The partition's byte offset and size on its disk
    pub(crate) offset: Option<u64>,
    pub(crate) size: Option<u64>,
    pub(crate) whole: Option<Whole>,
}

impl Ident {
    /// Everything that tells the iPod's volume on another disk
    fn complete(&self) -> bool {
        self.uuid.is_some() && self.offset.is_some() && self.size.is_some() && self.whole.as_ref().is_some_and(|w| w.bytes.is_some() && w.usb.is_some())
    }
}

/// A whole disk's size and the USB device it is on
#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct Whole {
    pub(crate) bytes: Option<u64>,
    pub(crate) usb: Option<Usb>,
}

#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub struct PartInfo {
    /// `disk4s2`
    pub device: Option<String>,
    pub mount: Option<PathBuf>,
    pub uuid: Option<String>,
    pub parent: Option<String>,
    pub offset: Option<u64>,
    /// The partition's size (diskutil's TotalSize is the file system's)
    pub size: Option<u64>,
}

/// `diskNsM` of `diskN`
pub fn is_partition_of(partition: &str, disk: &str) -> bool {
    partition
        .strip_prefix(disk)
        .and_then(|r| r.strip_prefix('s'))
        .is_some_and(|n| !n.is_empty() && n.len() <= 3 && n.bytes().all(|b| b.is_ascii_digit()))
        && crate::discover::mac::is_whole_disk_id(disk)
}

pub fn parse_info(plist: &[u8]) -> Option<PartInfo> {
    let v = plist::Value::from_reader(std::io::Cursor::new(plist)).ok()?;
    let d = v.as_dictionary()?;
    let s = |k: &str| d.get(k).and_then(|x| x.as_string()).map(str::to_string).filter(|x| !x.is_empty());
    let n = |k: &str| d.get(k).and_then(|x| x.as_unsigned_integer());
    Some(PartInfo {
        device: s("DeviceIdentifier"),
        mount: s("MountPoint").map(PathBuf::from),
        uuid: s("VolumeUUID"),
        parent: s("ParentWholeDisk"),
        offset: n("PartitionMapPartitionOffset"),
        size: n("Size"),
    })
}

/// diskutil's words for a disk or volume it doesn't know (`info`, `mount`):
/// "Could not find disk: disk4s2", "Failed to find disk disk4s2"
fn not_found(text: &str) -> bool {
    text.contains("find disk")
}

/// diskutil's output when it fails, stdout and stderr
fn run(args: &[&str]) -> Result<Vec<u8>, String> {
    let out = Command::new("/usr/sbin/diskutil").args(args).output().map_err(|e| format!("diskutil: {e}"))?;
    if out.status.success() {
        Ok(out.stdout)
    } else {
        Err(format!("{}{}", String::from_utf8_lossy(&out.stdout), String::from_utf8_lossy(&out.stderr)).trim().to_string())
    }
}

fn diskutil(args: &[&str]) -> io::Result<Vec<u8>> {
    run(args).map_err(|text| {
        io::Error::other(match crate::eject::dissenter(&text) {
            Some((app, _)) => format!("{app} is using the iPod"),
            None => text,
        })
    })
}

/// `diskutil unmountDisk diskN`: every volume of the disk, as ipodpatcher
/// does before it writes. A refusal names the app holding it.
pub fn unmount_disk(disk: &str) -> io::Result<()> {
    if !crate::discover::mac::is_whole_disk_id(disk) {
        return Err(io::Error::other(format!("not a disk: {disk}")));
    }
    diskutil(&["unmountDisk", disk]).map(|_| ())
}

/// `diskutil mountDisk diskN`, after the write
pub fn mount_disk(disk: &str) -> io::Result<()> {
    if !crate::discover::mac::is_whole_disk_id(disk) {
        return Err(io::Error::other(format!("not a disk: {disk}")));
    }
    diskutil(&["mountDisk", disk]).map(|_| ())
}

/// What the remount asks the system, so that its rules run on a stand-in
/// in the tests
pub(crate) trait Disks {
    /// diskutil's words when it refuses
    fn unmount(&mut self, partition: &str) -> Result<(), String>;
    fn mount(&mut self, partition: &str) -> Result<(), String>;
    /// `diskutil info` of a partition or of a volume UUID: None when there
    /// is no such disk or volume now
    fn info(&mut self, spec: &str) -> Result<Option<PartInfo>, String>;
    /// None when the disk isn't there or can't be read
    fn whole(&mut self, disk: &str) -> Option<Whole>;
    /// Monotonic time from any start
    fn now(&mut self) -> Duration;
    /// The pause between tries, cut short once `stop` is set
    fn pause(&mut self, stop: &AtomicBool);
}

/// The system's diskutil and I/O Registry
pub(crate) struct Diskutil {
    origin: Instant,
}

impl Diskutil {
    pub(crate) fn new() -> Diskutil {
        Diskutil { origin: Instant::now() }
    }
}

impl Disks for Diskutil {
    fn unmount(&mut self, partition: &str) -> Result<(), String> {
        run(&["unmount", partition]).map(|_| ())
    }
    fn mount(&mut self, partition: &str) -> Result<(), String> {
        run(&["mount", partition]).map(|_| ())
    }
    fn info(&mut self, spec: &str) -> Result<Option<PartInfo>, String> {
        match run(&["info", "-plist", spec]) {
            Ok(out) => parse_info(&out).map(Some).ok_or_else(|| "diskutil info: no answer".to_string()),
            Err(t) if not_found(&t) => Ok(None),
            Err(t) => Err(t),
        }
    }
    fn whole(&mut self, disk: &str) -> Option<Whole> {
        let i = self.info(disk).ok()??;
        Some(Whole { bytes: i.size, usb: crate::discover::mac::iokit::usb(disk) })
    }
    fn now(&mut self) -> Duration {
        self.origin.elapsed()
    }
    fn pause(&mut self, stop: &AtomicBool) {
        let end = Instant::now() + PAUSE;
        while !stop.load(Ordering::SeqCst) {
            let left = end.saturating_duration_since(Instant::now());
            if left.is_zero() {
                break;
            }
            std::thread::sleep(left.min(Duration::from_millis(100)));
        }
    }
}

/// One remount's clock and the run's Stop: no diskutil call starts past a
/// limit, or once the run is stopped
struct Pace<'a> {
    sys: &'a mut dyn Disks,
    stop: &'a AtomicBool,
    start: Duration,
}

impl<'a> Pace<'a> {
    fn new(sys: &'a mut dyn Disks, stop: &'a AtomicBool) -> Pace<'a> {
        let start = sys.now();
        Pace { sys, stop, start }
    }

    fn elapsed(&mut self) -> Duration {
        self.sys.now().saturating_sub(self.start)
    }

    /// Whether a call may still start before `limit`
    fn may(&mut self, limit: Duration) -> Result<bool, ReloadError> {
        if self.stop.load(Ordering::SeqCst) {
            return Err(ReloadError::Stopped);
        }
        Ok(self.elapsed() < limit)
    }

    fn pause(&mut self) {
        self.sys.pause(self.stop);
    }
}

/// Where the volume is after the unmount, as one look finds it
enum Seen {
    /// The iPod's volume, mounted there or not
    Here(At, Option<PathBuf>),
    /// Not found this time, and why
    Away(String),
    /// The deadline came before the look ended
    Late,
}

/// What diskutil says of the iPod's volume at its partition
enum Held {
    Mounted,
    /// Unmounted, gone, or another volume there
    Gone,
    Unknown,
}

fn held(sys: &mut dyn Disks, at: &At, id: &Ident) -> Held {
    match sys.info(&at.partition) {
        Ok(Some(i)) if i.parent.as_deref() == Some(at.disk.as_str()) && i.uuid == id.uuid && i.mount.is_some() => Held::Mounted,
        Ok(_) => Held::Gone,
        Err(_) => Held::Unknown,
    }
}

/// The unmount, tried again while the volume stays mounted and in use. A
/// volume no longer mounted, or whose disk is gone, has nothing left to
/// unmount; a partition not confirmed to hold the iPod's volume is never
/// unmounted again.
fn unmount(p: &mut Pace, at: &At, id: &Ident) -> Result<(), ReloadError> {
    let refused = loop {
        let refused = match p.sys.unmount(&at.partition) {
            Ok(()) => return Ok(()),
            Err(t) => t,
        };
        let again = p.may(UNMOUNT_WAIT)?;
        if again {
            p.pause();
        }
        if !p.may(DEADLINE)? {
            break refused;
        }
        match held(p.sys, at, id) {
            Held::Gone => return Ok(()),
            Held::Mounted if again && p.may(UNMOUNT_WAIT)? => {}
            Held::Mounted | Held::Unknown => break refused,
        }
    };
    Err(match crate::eject::dissenter(&refused) {
        Some((by, _)) => ReloadError::Dissenter { by, detail: refused },
        None => ReloadError::Busy(refused),
    })
}

/// Its UUID, place and size the same as the iPod's volume had
fn same_volume(i: &PartInfo, id: &Ident) -> bool {
    i.uuid.is_some() && i.uuid == id.uuid && i.offset.is_some() && i.offset == id.offset && i.size.is_some() && i.size == id.size
}

/// One look for the iPod's volume: at its partition, else by its UUID on a
/// disk that is the iPod's by its size and USB device
fn locate(p: &mut Pace, at: &At, id: &Ident, limit: Duration) -> Result<Seen, ReloadError> {
    if !p.may(limit)? {
        return Ok(Seen::Late);
    }
    let why = match p.sys.info(&at.partition) {
        Ok(Some(i)) if i.parent.as_deref() == Some(at.disk.as_str()) && i.uuid == id.uuid => return Ok(Seen::Here(at.clone(), i.mount)),
        Ok(Some(_)) => format!("{} is another volume now", at.partition),
        Ok(None) => format!("{} isn't there", at.partition),
        Err(t) => t,
    };
    let Some(uuid) = id.uuid.as_deref() else { return Ok(Seen::Away(why)) };
    if !p.may(limit)? {
        return Ok(Seen::Late);
    }
    let i = match p.sys.info(uuid) {
        Ok(Some(i)) => i,
        Ok(None) => return Ok(Seen::Away(why)),
        Err(t) => return Ok(Seen::Away(format!("{why}; {t}"))),
    };
    let (Some(partition), Some(disk)) = (i.device.clone(), i.parent.clone()) else { return Ok(Seen::Away(why)) };
    if i.uuid != id.uuid {
        return Ok(Seen::Away(why));
    }
    if partition == at.partition && disk == at.disk {
        return Ok(Seen::Here(at.clone(), i.mount));
    }
    if !id.complete() {
        // the iPod's own place and device weren't all known: likely the
        // iPod, never confirmed, so never mounted
        return Ok(Seen::Away(format!("{partition} has the volume's UUID, and the iPod's disk wasn't fully identified when it was opened")));
    }
    if !is_partition_of(&partition, &disk) || !same_volume(&i, id) {
        return Err(ReloadError::OtherDisk(format!("{partition} has the volume's UUID, at another place or size")));
    }
    if !p.may(limit)? {
        return Ok(Seen::Late);
    }
    match (p.sys.whole(&disk), &id.whole) {
        (None, _) => Ok(Seen::Away(format!("{why}; {disk} can't be read yet"))),
        (Some(w), Some(was)) if w == *was => Ok(Seen::Here(At { disk, partition }, i.mount)),
        _ => Err(ReloadError::OtherDisk(format!("{partition} has the volume's UUID on a disk not shown to be the iPod's"))),
    }
}

/// The remount: unmounted, mounted again and found; where it is now and its
/// mount point. A volume is mounted only once it is found to be the iPod's.
fn remount(p: &mut Pace, at: &At, id: &Ident) -> Result<(At, PathBuf), ReloadError> {
    // nothing is unmounted once the run is stopped
    p.may(DEADLINE)?;
    unmount(p, at, id)?;
    let mut last = "not looked for again".to_string();
    let mut sends = 0;
    let mut look_now = true;
    let mut limit = DEADLINE;
    loop {
        if !look_now {
            if !p.may(DEADLINE)? {
                break;
            }
            p.pause();
        }
        look_now = false;
        match locate(p, at, id, std::mem::replace(&mut limit, DEADLINE))? {
            Seen::Here(place, Some(m)) => return Ok((place, m)),
            Seen::Here(place, None) if sends < MOUNT_SENDS && p.may(DEADLINE)? => {
                sends += 1;
                match p.sys.mount(&place.partition) {
                    Ok(()) => {
                        last = format!("{} wasn't mounted after diskutil mounted it", place.partition);
                        look_now = true;
                        limit = Duration::MAX;
                    }
                    Err(t) => last = t,
                }
            }
            // after a refusal, it stays the reason; the system may mount it yet
            Seen::Here(place, None) => {
                if sends == 0 {
                    last = format!("{} stayed unmounted", place.partition);
                }
            }
            Seen::Away(t) => last = t,
            Seen::Late => break,
        }
    }
    Err(ReloadError::NotMounted(format!("{last} (after {} s)", p.elapsed().as_secs())))
}

impl MacVolume {
    pub fn new(disk: &str, partition: &str) -> io::Result<MacVolume> {
        MacVolume::with(&mut Diskutil::new(), disk, partition)
    }

    pub(crate) fn with(sys: &mut dyn Disks, disk: &str, partition: &str) -> io::Result<MacVolume> {
        if !is_partition_of(partition, disk) {
            return Err(io::Error::other(format!("{partition} isn't a partition of {disk}")));
        }
        let i = sys.info(partition).map_err(io::Error::other)?.ok_or_else(|| io::Error::other(format!("{partition} isn't there")))?;
        if i.parent.as_deref() != Some(disk) {
            return Err(io::Error::other(format!("{partition} isn't on {disk}")));
        }
        let mount = i.mount.ok_or_else(|| io::Error::other("the iPod's volume isn't mounted"))?;
        let id = Ident { uuid: i.uuid, offset: i.offset, size: i.size, whole: sys.whole(disk) };
        let at = At { disk: disk.into(), partition: partition.into() };
        Ok(MacVolume { dir: DirVolume::new(mount), first_disk: disk.into(), at, id })
    }

    pub fn mount_point(&self) -> &std::path::Path {
        self.dir.root()
    }

    /// diskutil's VolumeUUID of the partition, kept across the remount
    pub fn uuid(&self) -> Option<&str> {
        self.id.uuid.as_deref()
    }

    pub(crate) fn reload_with(&mut self, sys: &mut dyn Disks, stop: &AtomicBool) -> io::Result<()> {
        self.dir.sync()?;
        let (at, mount) = remount(&mut Pace::new(sys, stop), &self.at, &self.id)?;
        self.at = at;
        self.dir.set_root(mount);
        Ok(())
    }
}

impl Volume for MacVolume {
    fn stat(&self, path: &str) -> io::Result<Option<Meta>> {
        self.dir.stat(path)
    }
    fn create_dir_all(&self, path: &str) -> io::Result<()> {
        self.dir.create_dir_all(path)
    }
    fn create(&self, path: &str) -> io::Result<Box<dyn FileWriter + '_>> {
        self.dir.create(path)
    }
    fn rename(&self, from: &str, to: &str) -> io::Result<()> {
        self.dir.rename(from, to)
    }
    fn remove_file(&self, path: &str) -> io::Result<()> {
        self.dir.remove_file(path)
    }
    fn list_dir(&self, path: &str) -> io::Result<Vec<DirEntry>> {
        self.dir.list_dir(path)
    }
    fn open_read(&self, path: &str) -> io::Result<Box<dyn Read + '_>> {
        self.dir.open_read(path)
    }
    fn open_read_uncached(&self, path: &str) -> io::Result<Box<dyn Read + '_>> {
        self.dir.open_read_uncached(path)
    }
    fn free_bytes(&self) -> io::Result<u64> {
        self.dir.free_bytes()
    }
    fn sync(&self) -> io::Result<()> {
        self.dir.sync()
    }

    fn reload(&mut self, stop: &AtomicBool) -> io::Result<()> {
        self.reload_with(&mut Diskutil::new(), stop)
    }

    fn moved_to(&self) -> Option<&str> {
        (self.at.disk != self.first_disk).then_some(self.at.disk.as_str())
    }
}

#[cfg(test)]
mod tests;
