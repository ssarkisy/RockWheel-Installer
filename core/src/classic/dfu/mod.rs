//! The classic's bootloader through the ROM's DFU mode (SPEC C3): the
//! sender, ported from mks5lboot's ipoddfu.c (ipoddfu_send and
//! ipoddfu_download_file), the watch for the device and the outcome (C8).
//!
//! Only Apple's 05ac:1223 is ever sent to, and only when exactly one is
//! there, after the classic's disk was seen to leave in this session. The
//! image must start with the IM3 ident and have a SHA-256 pinned for the
//! run. Apple's recovery (05ac:1245 on the 6.5G) appearing means the
//! computer took the iPod over first: nothing is sent to it.

#[cfg(target_os = "linux")]
pub mod linux;
#[cfg(target_os = "macos")]
pub mod mac;
#[cfg(test)]
pub(crate) mod mock;
#[cfg(all(test, target_os = "macos"))]
mod oracle;
#[cfg(windows)]
pub mod windows;

use super::View;
use crate::archive::sha256_bytes;
use serde::Serialize;
use std::fmt;
use std::io;
use std::path::PathBuf;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::Duration;

pub const APPLE_VID: u16 = 0x05ac;
/// The ROM's DFU on the classic (and on the nano 3G)
pub const DFU_PID: u16 = 0x1223;
/// Apple's recovery loaded into DFU ("iPod Recovery", ipoddfu.c's WTF
/// mode): the 6G's, the 6.5G's and the 7G's
pub const RECOVERY_PIDS: &[u16] = &[0x1241, 0x1245, 0x1247, 0x1250];
/// mks5lboot.h's IM3_IDENT
pub const IM3_IDENT: &[u8; 4] = b"8702";
/// mks5lboot.h's DFU_MAXSIZE
pub const MAX_IMAGE: usize = 0x20000;
/// ipoddfu.c's DFU_PKT_SZ
pub const PACKET: usize = 2048;

/// DFU 1.1's states (ipoddfu.c's DFUState)
pub mod state {
    pub const IDLE: u8 = 2;
    pub const DNBUSY: u8 = 4;
    pub const DNLOAD_IDLE: u8 = 5;
    pub const MANIFEST_SYNC: u8 = 6;
    pub const MANIFEST: u8 = 7;
    pub const MANIFEST_WAIT_RESET: u8 = 8;
    pub const ERROR: u8 = 10;
}

const DNLOAD: u8 = 1;
const GETSTATUS: u8 = 3;
const GETSTATE: u8 = 5;

/// A USB control request's setup packet
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Setup {
    pub request_type: u8,
    pub request: u8,
    pub value: u16,
    pub index: u16,
    pub length: u16,
}

impl Setup {
    /// As Apple's DFU driver on Windows takes it before the data (ipoddfu.c's
    /// packed usbControlSetup)
    pub fn bytes(&self) -> [u8; 8] {
        let v = self.value.to_le_bytes();
        let i = self.index.to_le_bytes();
        let l = self.length.to_le_bytes();
        [self.request_type, self.request, v[0], v[1], i[0], i[1], l[0], l[1]]
    }

    pub fn is_in(&self) -> bool {
        self.request_type & 0x80 != 0
    }
}

/// An open DFU device: control requests on endpoint 0, and a bus reset
pub trait Control {
    /// `data` is `setup.length` bytes: sent for an OUT request, filled for an IN one
    fn request(&mut self, setup: Setup, data: &mut [u8]) -> io::Result<()>;
    fn reset(&mut self) -> io::Result<()>;
}

/// Why a send failed: nothing was written (the installer runs only after
/// the manifest)
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SendFailed(pub String);

impl fmt::Display for SendFailed {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(&self.0)
    }
}

fn get_state(c: &mut dyn Control) -> io::Result<u8> {
    let mut b = [0u8; 1];
    c.request(Setup { request_type: 0xa1, request: GETSTATE, value: 0, index: 0, length: 1 }, &mut b)?;
    Ok(b[0])
}

/// GETSTATUS: (bStatus, bwPollTimeout in ms, bState)
fn get_status(c: &mut dyn Control) -> io::Result<(u8, u32, u8)> {
    let mut b = [0u8; 6];
    c.request(Setup { request_type: 0xa1, request: GETSTATUS, value: 0, index: 0, length: 6 }, &mut b)?;
    Ok((b[0], u32::from_le_bytes([b[1], b[2], b[3], 0]), b[4]))
}

/// ipoddfu.c's dfuapi_send_packet: DNLOAD, GETSTATUS, and once more after
/// the poll timeout when busy (GETSTATE in between for the last packet)
fn send_packet(
    c: &mut dyn Control,
    block: u16,
    data: &[u8],
    sleep: &mut dyn FnMut(u32),
    pre_state: Option<&mut u8>,
) -> io::Result<(u8, u32, u8)> {
    let mut buf = data.to_vec();
    c.request(Setup { request_type: 0x21, request: DNLOAD, value: block, index: 0, length: data.len() as u16 }, &mut buf)?;
    let mut st = get_status(c)?;
    if st.2 == state::DNBUSY {
        if st.1 != 0 {
            sleep(st.1);
        }
        if let Some(p) = pre_state {
            *p = get_state(c)?;
        }
        st = get_status(c)?;
    }
    Ok(st)
}

/// The image as it goes: the file, then the trailer ipoddfu_send appends
/// (the bitwise NOT of its standard CRC-32, little-endian)
pub fn with_trailer(image: &[u8]) -> Vec<u8> {
    let mut v = image.to_vec();
    v.extend_from_slice(&(!crc32fast::hash(image)).to_le_bytes());
    v
}

/// ipoddfu.c's ipoddfu_download_file, request for request. `data` has the
/// trailer. `sleep` waits the device's poll timeouts (ms).
pub fn send(c: &mut dyn Control, data: &[u8], sleep: &mut dyn FnMut(u32)) -> Result<(), SendFailed> {
    fn e(what: &'static str) -> impl Fn(io::Error) -> SendFailed {
        move |err| SendFailed(format!("{what}: {err}"))
    }
    let s = get_state(c).map_err(e("GETSTATE"))?;
    if s != state::IDLE {
        return Err(SendFailed(format!("not idle (state {s})")));
    }
    let mut block: u16 = 0;
    for chunk in data.chunks(PACKET) {
        let (_, _, st) = send_packet(c, block, chunk, sleep, None).map_err(e("DNLOAD"))?;
        if st != state::DNLOAD_IDLE {
            return Err(SendFailed(format!("block {block}: state {st}")));
        }
        block = block.wrapping_add(1);
    }
    // the zero-length packet; a pwnage image answers from MANIFEST_SYNC
    let mut pre = 0u8;
    let (status, poll, st) = match send_packet(c, block, &[], sleep, Some(&mut pre)) {
        Ok(s) => s,
        Err(_) if pre == state::MANIFEST_SYNC => return Ok(()),
        Err(err) => return Err(SendFailed(format!("the last packet: {err}"))),
    };
    if st != state::MANIFEST {
        return Err(SendFailed(format!("after the last packet: state {st}, status {status}")));
    }
    if poll != 0 {
        sleep(poll);
    }
    // the classic's ROM runs the image: the request fails, as ipoddfu.c expects
    match get_status(c) {
        Err(_) => Ok(()),
        Ok((_, _, state::MANIFEST_WAIT_RESET)) => c.reset().map_err(e("reset")),
        Ok((status, _, st)) => Err(SendFailed(format!("manifest: state {st}, status {status}"))),
    }
}

/// Which image a session sends
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Kind {
    Install,
    Uninstall,
}

/// C8: one code for each outcome the user sees
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Outcome {
    Installed,
    Removed,
    TakenOver,
    SendFailed,
    NotRun,
    Refused,
    Damaged,
    NoReturn,
    NoDevice,
    DriverMissing,
    Permission,
    WrongImage,
    SeveralDevices,
    /// The person cancelled before the send (not a C8 code: nothing to say)
    Cancelled,
}

impl Outcome {
    pub fn code(self) -> &'static str {
        match self {
            Outcome::Installed => "installed",
            Outcome::Removed => "removed",
            Outcome::TakenOver => "taken_over",
            Outcome::SendFailed => "send_failed",
            Outcome::NotRun => "not_run",
            Outcome::Refused => "refused",
            Outcome::Damaged => "damaged",
            Outcome::NoReturn => "no_return",
            Outcome::NoDevice => "no_device",
            Outcome::DriverMissing => "driver_missing",
            Outcome::Permission => "permission",
            Outcome::WrongImage => "wrong_image",
            Outcome::SeveralDevices => "several_devices",
            Outcome::Cancelled => "cancelled",
        }
    }

    pub fn success(self) -> bool {
        matches!(self, Outcome::Installed | Outcome::Removed)
    }

    /// Another attempt in the same run makes sense: the steps again
    pub fn retry(self) -> bool {
        matches!(self, Outcome::TakenOver | Outcome::SendFailed | Outcome::NotRun | Outcome::NoDevice)
    }
}

/// The image's checks before anything is watched: IM3, its size, its pinned
/// SHA-256
pub fn check_image(image: &[u8], sha256: &str) -> Result<(), String> {
    if image.len() < 4 || &image[..4] != IM3_IDENT {
        return Err("not an IM3 image".into());
    }
    if image.len() > MAX_IMAGE {
        return Err(format!("{} bytes, more than a DFU image holds", image.len()));
    }
    if sha256_bytes(image) != sha256.to_ascii_lowercase() {
        return Err("its SHA-256 isn't the one pinned".into());
    }
    Ok(())
}

/// What is on the bus now, as far as the session cares
#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub struct Bus {
    /// 05ac:1223 devices
    pub dfu: usize,
    /// 05ac:1223 there but without the driver that can talk to it (Windows)
    pub dfu_without_driver: bool,
    /// Apple's recovery
    pub recovery: Option<u16>,
    /// The classic's disk, by its view, and its FAT32's mount when mounted
    pub classic: Option<(View, Option<PathBuf>)>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum OpenError {
    /// The system wouldn't let this process use it
    Permission(String),
    /// No driver to talk to it (Windows: Apple's, from iTunes)
    DriverMissing,
    Other(String),
}

/// The system's side of a session
pub trait Usb {
    fn bus(&mut self) -> io::Result<Bus>;
    fn open(&mut self) -> Result<Box<dyn Control>, OpenError>;
}

/// What the classic's disk shows now, if it is there: its view and its
/// FAT32's mount
pub type DiskNow = Box<dyn FnMut() -> Option<(View, Option<PathBuf>)> + Send>;

/// This computer's bus. The disk is asked about at most once a second (a
/// process per ask on the Mac), and at once when a 1223 first appears, so
/// a disk that already left is never taken for one still there.
pub struct SystemUsb {
    disk: DiskNow,
    last: Option<(View, Option<PathBuf>)>,
    asked: Option<std::time::Instant>,
    had_dfu: bool,
}

impl SystemUsb {
    pub fn new(disk: DiskNow) -> SystemUsb {
        SystemUsb { disk, last: None, asked: None, had_dfu: false }
    }

    fn disk(&mut self, dfu_now: bool) -> Option<(View, Option<PathBuf>)> {
        let due = self.asked.is_none_or(|t| t.elapsed() >= Duration::from_secs(1));
        if due || (dfu_now && !self.had_dfu) {
            self.last = (self.disk)();
            self.asked = Some(std::time::Instant::now());
        }
        self.had_dfu = dfu_now;
        self.last.clone()
    }
}

#[cfg(any(target_os = "macos", target_os = "linux", windows))]
impl Usb for SystemUsb {
    fn bus(&mut self) -> io::Result<Bus> {
        #[cfg(target_os = "macos")]
        let (dfu, dfu_without_driver, recovery) = mac::scan().map(|(d, r)| (d, false, r))?;
        #[cfg(target_os = "linux")]
        let (dfu, dfu_without_driver, recovery) = linux::scan().map(|(d, r)| (d, false, r))?;
        #[cfg(windows)]
        let (dfu, dfu_without_driver, recovery) = windows::scan()?;
        let classic = self.disk(dfu > 0);
        Ok(Bus { dfu, dfu_without_driver, recovery, classic })
    }

    fn open(&mut self) -> Result<Box<dyn Control>, OpenError> {
        #[cfg(target_os = "macos")]
        return mac::open();
        #[cfg(target_os = "linux")]
        return linux::open();
        #[cfg(windows)]
        return windows::open();
    }
}

/// Time and waiting, real or a test's
pub trait Clock {
    /// Milliseconds since the session began
    fn now(&mut self) -> u64;
    fn sleep(&mut self, ms: u32);
}

pub struct RealClock(std::time::Instant);

impl RealClock {
    pub fn new() -> RealClock {
        RealClock(std::time::Instant::now())
    }
}

impl Default for RealClock {
    fn default() -> Self {
        RealClock::new()
    }
}

impl Clock for RealClock {
    fn now(&mut self) -> u64 {
        self.0.elapsed().as_millis() as u64
    }
    fn sleep(&mut self, ms: u32) {
        std::thread::sleep(Duration::from_millis(ms as u64));
    }
}

/// §3.6's timers, from the send's end; the wait for DFU from the start
#[derive(Debug, Clone, Copy)]
pub struct Timers {
    pub wait_ms: u64,
    pub leave_ms: u64,
    pub return_ms: u64,
    pub poll_ms: u32,
}

impl Default for Timers {
    fn default() -> Self {
        Timers { wait_ms: 180_000, leave_ms: 20_000, return_ms: 90_000, poll_ms: 50 }
    }
}

/// What the session tells as it goes (C7's progress lines)
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Progress {
    /// Watching for the device; the steps can be shown
    Waiting,
    /// The classic's disk left
    DiskLeft,
    /// 1223 appeared: "Let go of the buttons"
    Seen,
    Sending,
    Sent,
    /// 1223 left: the iPod is restarting
    Left,
}

/// A log line: what happened when, with USB product IDs only (never a serial)
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Mark {
    pub ms: u64,
    pub what: String,
}

/// How a session ended
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Ended {
    pub outcome: Outcome,
    /// What came back: the view, and the mount where the FAT32 was mounted
    pub returned: Option<View>,
    #[serde(skip)]
    pub mount: Option<PathBuf>,
    /// From the send's end to the return, or to the end
    pub seconds: u64,
    pub detail: Option<String>,
    pub log: Vec<Mark>,
}

/// What decides `installed` from `refused` when a P view returns: the
/// firmware's report on its volume (C4), read once it is mounted
pub trait Returned {
    /// None: no report there (yet). Some(true): it names the image sent.
    fn names_sent(&mut self, mount: &std::path::Path) -> Option<bool>;
}

/// What a session sends: the image with its trailer ([`with_trailer`])
#[derive(Debug, Clone, Copy)]
pub struct Image<'a> {
    pub kind: Kind,
    pub data: &'a [u8],
}

/// One attempt: wait for the classic's disk to leave and the DFU device to
/// come, send at once, watch it leave and the disk come back. `left`: the
/// caller saw the classic's disk in this run and ejected it; otherwise the
/// session must see it and see it leave before a 1223 counts (the nano 3G
/// shows 1223 too). `stop` cancels until the send begins.
#[allow(clippy::too_many_arguments)]
pub fn session(
    usb: &mut dyn Usb,
    clock: &mut dyn Clock,
    t: Timers,
    image: Image,
    left: bool,
    report: &mut dyn Returned,
    stop: &AtomicBool,
    progress: &mut dyn FnMut(Progress),
) -> Ended {
    let mut log = Vec::new();
    let mark = |clock: &mut dyn Clock, log: &mut Vec<Mark>, what: String| log.push(Mark { ms: clock.now(), what });
    let end = |outcome, log, detail: Option<String>| Ended { outcome, returned: None, mount: None, seconds: 0, detail, log };
    progress(Progress::Waiting);
    mark(clock, &mut log, "waiting".into());
    let mut disk_gone = false;
    let mut seen = left;
    // 1. the wait for exactly one 1223, after the disk was seen and left
    loop {
        if stop.load(Ordering::SeqCst) {
            return end(Outcome::Cancelled, log, None);
        }
        let bus = match usb.bus() {
            Ok(b) => b,
            Err(e) => return end(Outcome::SendFailed, log, Some(format!("the USB devices: {e}"))),
        };
        if let Some(p) = bus.recovery {
            mark(clock, &mut log, format!("recovery 05ac:{p:04x}"));
            return end(Outcome::TakenOver, log, None);
        }
        seen |= bus.classic.is_some();
        if seen && !disk_gone && bus.classic.is_none() {
            disk_gone = true;
            progress(Progress::DiskLeft);
            mark(clock, &mut log, "the disk left".into());
        }
        if disk_gone && bus.dfu_without_driver {
            mark(clock, &mut log, "05ac:1223 without a driver".into());
            return end(Outcome::DriverMissing, log, None);
        }
        if disk_gone && bus.dfu > 1 {
            return end(Outcome::SeveralDevices, log, Some(format!("{} DFU devices", bus.dfu)));
        }
        if disk_gone && bus.dfu == 1 {
            break;
        }
        if clock.now() >= t.wait_ms {
            return end(Outcome::NoDevice, log, None);
        }
        clock.sleep(t.poll_ms);
    }
    progress(Progress::Seen);
    mark(clock, &mut log, "05ac:1223 arrived".into());

    // 2. the send, at once
    progress(Progress::Sending);
    mark(clock, &mut log, "send begins".into());
    let sent = match usb.open() {
        Ok(mut c) => send(&mut *c, image.data, &mut |ms| clock.sleep(ms)).map_err(|e| e.0),
        Err(OpenError::Permission(e)) => return end(Outcome::Permission, log, Some(e)),
        Err(OpenError::DriverMissing) => return end(Outcome::DriverMissing, log, None),
        Err(OpenError::Other(e)) => Err(e),
    };
    if let Err(e) = sent {
        let taken = usb.bus().ok().and_then(|b| b.recovery);
        mark(clock, &mut log, format!("send failed{}", taken.map(|p| format!(", recovery 05ac:{p:04x}")).unwrap_or_default()));
        return end(if taken.is_some() { Outcome::TakenOver } else { Outcome::SendFailed }, log, Some(e));
    }
    let sent_at = clock.now();
    progress(Progress::Sent);
    mark(clock, &mut log, "send ended".into());

    // 3. its departure, its return
    let mut left = false;
    loop {
        let since = clock.now().saturating_sub(sent_at);
        let bus = usb.bus().unwrap_or_default();
        if !left && bus.dfu == 0 {
            left = true;
            progress(Progress::Left);
            mark(clock, &mut log, "05ac:1223 left".into());
        } else if left && bus.dfu > 0 && since < t.leave_ms {
            mark(clock, &mut log, "05ac:1223 came back".into());
            return Ended { seconds: since / 1000, ..end(Outcome::Damaged, log, None) };
        }
        if !left && since >= t.leave_ms {
            mark(clock, &mut log, "05ac:1223 still there".into());
            return Ended { seconds: since / 1000, ..end(Outcome::NotRun, log, None) };
        }
        if let (true, Some((view, mount))) = (left, bus.classic.clone()) {
            let outcome = match (image.kind, view) {
                (Kind::Uninstall, View::Window) => Some(Outcome::Removed),
                (Kind::Uninstall, _) => Some(Outcome::Refused),
                (Kind::Install, View::Window) => Some(Outcome::Refused),
                // the P view: its report decides once the volume is mounted
                (Kind::Install, _) => match mount.as_deref().map(|m| report.names_sent(m)) {
                    Some(Some(true)) | Some(None) => Some(Outcome::Installed),
                    Some(Some(false)) => Some(Outcome::Refused),
                    None if since >= t.return_ms => Some(Outcome::Installed),
                    None => None,
                },
            };
            if let Some(outcome) = outcome {
                mark(clock, &mut log, format!("returned: {}", view.name()));
                return Ended { outcome, returned: Some(view), mount, seconds: since / 1000, detail: None, log };
            }
        }
        if since >= t.return_ms {
            mark(clock, &mut log, "nothing came back".into());
            return Ended { seconds: since / 1000, ..end(Outcome::NoReturn, log, None) };
        }
        clock.sleep(t.poll_ms);
    }
}

#[cfg(test)]
mod tests;
