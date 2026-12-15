//! The classic's bootloader through the ROM's DFU mode (SPEC C3): the
//! sender, ported from mks5lboot's ipoddfu.c (ipoddfu_send and
//! ipoddfu_download_file), the watch for the device and the outcome (C8).
//!
//! Only Apple's 05ac:1223 is ever sent to, and only when exactly one is
//! there and its driver can reach it, after the classic's disk was seen to
//! leave in this session, once that one has been there for
//! [`Timers::ready_ms`]. It is opened as soon as it is seen and held until
//! the send has ended: on the Mac the open is exclusive, and the system's
//! agent, whose own open waits for ours to close, can't load Apple's
//! recovery into it meanwhile. The image must start with the IM3 ident and
//! have a SHA-256 pinned for the run. Apple's recovery (05ac:1245 on the
//! 6.5G) appearing means the computer took the iPod over first: nothing is
//! sent to it.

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
    /// Another classic's disk came before the send: nothing was sent, and
    /// that iPod passes the gate first (only with Target::serial)
    OtherIpod,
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
            Outcome::OtherIpod => "other_ipod",
            Outcome::Cancelled => "cancelled",
        }
    }

    pub fn success(self) -> bool {
        matches!(self, Outcome::Installed | Outcome::Removed)
    }

    /// Another attempt in the same run makes sense: the steps again
    pub fn retry(self) -> bool {
        matches!(self, Outcome::TakenOver | Outcome::SendFailed | Outcome::NotRun | Outcome::NoDevice | Outcome::OtherIpod)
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

/// The classic's disk, as an ask finds it
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Disk {
    pub view: View,
    /// Its FAT32's mount, when mounted
    pub mount: Option<PathBuf>,
    /// Its USB serial, Apple's FireWire GUID; never logged
    pub serial: Option<String>,
}

/// What is on the bus now, as far as the session cares
#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub struct Bus {
    /// 05ac:1223 devices
    pub dfu: usize,
    /// 05ac:1223 there but without the driver that can talk to it (Windows)
    pub dfu_without_driver: bool,
    /// 05ac:1223 there but not yet configured by the system (the Mac: no
    /// kUSBCurrentConfiguration yet). Its driver opens it to set the
    /// configuration, and the session's open is exclusive: it waits for
    /// that, until ready_ms at most.
    pub dfu_unconfigured: bool,
    /// Apple's recovery
    pub recovery: Option<u16>,
    /// 05ac:1261 there: a classic's disk, seen by the scan without asking
    pub classic_usb: bool,
    /// The classic's disk, as the last ask found it
    pub classic: Option<Disk>,
}

impl Bus {
    /// The bus as a scan of Apple's product IDs finds it, no disk asked
    pub fn of_apple(products: &[u16], dfu_without_driver: bool) -> Bus {
        Bus {
            dfu: products.iter().filter(|&&p| p == DFU_PID).count(),
            dfu_without_driver,
            dfu_unconfigured: false,
            recovery: products.iter().copied().find(|p| RECOVERY_PIDS.contains(p)),
            classic_usb: products.contains(&super::CLASSIC_PID),
            classic: None,
        }
    }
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
    /// What is on the bus. `disk`: the classic's disk is wanted now; else
    /// its last answer stands, and nothing slow is asked.
    fn bus(&mut self, disk: bool) -> io::Result<Bus>;
    fn open(&mut self) -> Result<Box<dyn Control>, OpenError>;
}

/// The classic's disk now, if it is there; an error when the system's
/// disks couldn't be listed
pub type DiskNow = Box<dyn FnMut() -> Result<Option<Disk>, String> + Send>;

/// This computer's bus. The classic's disk is asked about only when the
/// session wants it (a process per ask on the Mac), at most once a second.
/// Once the disk has left, it wants it only while the scan shows a classic's
/// 05ac:1261 and no 1223, and after the send only once the 1223 has left:
/// so never while a 1223 is there, nor around the send. An ask that fails
/// keeps the answer before it.
pub struct SystemUsb {
    disk: DiskNow,
    last: Option<Disk>,
    asked: Option<std::time::Instant>,
}

impl SystemUsb {
    pub fn new(disk: DiskNow) -> SystemUsb {
        SystemUsb { disk, last: None, asked: None }
    }

    fn disk(&mut self, wanted: bool) -> Option<Disk> {
        if wanted && self.asked.is_none_or(|t| t.elapsed() >= Duration::from_secs(1)) {
            if let Ok(d) = (self.disk)() {
                self.last = d;
            }
            self.asked = Some(std::time::Instant::now());
        }
        self.last.clone()
    }
}

#[cfg(any(target_os = "macos", target_os = "linux", windows))]
impl Usb for SystemUsb {
    fn bus(&mut self, disk: bool) -> io::Result<Bus> {
        #[cfg(target_os = "macos")]
        let mut bus = mac::scan()?;
        #[cfg(target_os = "linux")]
        let mut bus = linux::scan()?;
        #[cfg(windows)]
        let mut bus = windows::scan()?;
        bus.classic = self.disk(disk);
        Ok(bus)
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
    /// How long a 1223 may lack Apple's driver interface before
    /// driver_missing: Windows lists the device before its driver has
    /// started, seconds before when it first installs that driver
    pub driver_ms: u64,
    /// How long a state that can pass lasts before it decides: two 1223s,
    /// the bus unread, an open the system refuses (udev's access rule,
    /// IOKit's user client and Windows' interface can follow the device),
    /// the ROM still in its manifest after a send, and the wait for
    /// recovery after a failed send
    pub settle_ms: u64,
    /// How long the 1223 is gone after the send before it has left
    pub gone_ms: u64,
    /// How long a lone 1223 has been on the bus before the send begins: a
    /// send begun the moment it appears is answered, and the image doesn't
    /// run. It is held open meanwhile, with nothing sent to it.
    pub ready_ms: u64,
}

impl Default for Timers {
    fn default() -> Self {
        Timers { wait_ms: 180_000, leave_ms: 20_000, return_ms: 90_000, poll_ms: 50, driver_ms: 8_000, settle_ms: 3_000, gone_ms: 500, ready_ms: 1_500 }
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

/// The classic an attempt is for
#[derive(Debug, Clone, Copy, Default)]
pub struct Target<'a> {
    /// The caller saw its disk in this run and ejected it; otherwise the
    /// session must see it and see it leave before a 1223 counts (the nano
    /// 3G shows 1223 too)
    pub left: bool,
    /// Its USB serial, which the caller's version gate passed: another
    /// classic's disk seen before the send ends the attempt. A 1223 carries
    /// no serial (C7 item 4).
    pub serial: Option<&'a str>,
}

/// What a session sends: the image with its trailer ([`with_trailer`])
#[derive(Debug, Clone, Copy)]
pub struct Image<'a> {
    pub kind: Kind,
    pub data: &'a [u8],
}

/// A session's log, each mark timed by the session's clock
struct Log(Vec<Mark>);

impl Log {
    fn mark(&mut self, clock: &mut dyn Clock, what: impl Into<String>) {
        self.0.push(Mark { ms: clock.now(), what: what.into() });
    }
}

/// An outcome before anything came back, and its detail
type Early = (Outcome, Option<String>);

/// Since when a state of the bus has held
#[derive(Default)]
struct Since(Option<u64>);

impl Since {
    /// Whether `on`, seen now, has held for `ms`; off forgets it
    fn held(&mut self, on: bool, now: u64, ms: u64) -> bool {
        if !on {
            self.0 = None;
            return false;
        }
        now.saturating_sub(*self.0.get_or_insert(now)) >= ms
    }
}

/// One attempt: wait for the classic's disk to leave and the DFU device to
/// come, hold it for ready_ms, send, watch it leave and the disk come back.
/// `stop` cancels until the send begins.
#[allow(clippy::too_many_arguments)]
pub fn session(
    usb: &mut dyn Usb,
    clock: &mut dyn Clock,
    t: Timers,
    image: Image,
    target: Target,
    report: &mut dyn Returned,
    stop: &AtomicBool,
    progress: &mut dyn FnMut(Progress),
) -> Ended {
    let mut log = Log(Vec::new());
    progress(Progress::Waiting);
    log.mark(clock, "waiting");
    let early = wait_for_dfu(usb, clock, t, target, stop, progress, &mut log)
        .and_then(|c| send_held(usb, c, clock, t, image, progress, &mut log));
    if let Err((outcome, detail)) = early {
        return Ended { outcome, returned: None, mount: None, seconds: 0, detail, log: log.0 };
    }
    let sent_at = clock.now();
    progress(Progress::Sent);
    log.mark(clock, "send ended");
    watch_return(usb, clock, t, image.kind, report, sent_at, progress, log)
}

/// Step 1, the wait for exactly one 1223 that its driver can reach, after
/// the classic's disk was seen and left, and alone on the bus for ready_ms
/// (its driver's interface may come during that time or after it). It is
/// opened as soon as the system has configured it (by ready_ms at the
/// latest) and held; an open the system refuses is tried again while it is
/// there, for settle_ms (driver_ms without Apple's driver). A state
/// that can pass decides only once it has lasted, or at the wait's end: a
/// 1223 without Apple's driver yet, two of them, the bus unread. Apple's
/// recovery decides at once: the computer has the iPod. So does another
/// classic's disk: after the disk left, a classic's USB back with no 1223
/// there is asked about. A 1223 that goes, or has company, is let go, and
/// ready_ms starts again when it is alone once more; the wait's end doesn't
/// cut it short.
fn wait_for_dfu(
    usb: &mut dyn Usb,
    clock: &mut dyn Clock,
    t: Timers,
    target: Target,
    stop: &AtomicBool,
    progress: &mut dyn FnMut(Progress),
    log: &mut Log,
) -> Result<Box<dyn Control>, Early> {
    let (mut seen, mut disk_gone, mut arrived) = (target.left, false, false);
    let (mut unread, mut bare, mut several, mut alone, mut refused) = (Since::default(), Since::default(), Since::default(), Since::default(), Since::default());
    let mut held: Option<Box<dyn Control>> = None;
    loop {
        if stop.load(Ordering::SeqCst) {
            return Err((Outcome::Cancelled, None));
        }
        let now = clock.now();
        let last = now >= t.wait_ms;
        let mut bus = match usb.bus(!disk_gone) {
            Ok(b) => {
                unread.held(false, now, 0);
                b
            }
            Err(e) if unread.held(true, now, t.settle_ms) || last => {
                return Err((Outcome::SendFailed, Some(format!("the USB devices: {e}"))));
            }
            Err(_) => {
                clock.sleep(t.poll_ms);
                continue;
            }
        };
        if let Some(p) = bus.recovery {
            log.mark(clock, format!("recovery 05ac:{p:04x}"));
            return Err((Outcome::TakenOver, None));
        }
        if disk_gone && target.serial.is_some() && bus.classic_usb && bus.dfu == 0 {
            if let Ok(b) = usb.bus(true) {
                bus = b;
            }
        }
        if another(&bus, target.serial) {
            log.mark(clock, "another classic's disk");
            return Err((Outcome::OtherIpod, None));
        }
        // its own disk back: it leaves again before a 1223 counts, so that
        // no answer of it outlasts it
        if disk_gone && bus.classic.is_some() {
            disk_gone = false;
            log.mark(clock, "the disk came back");
        }
        seen |= bus.classic.is_some();
        if seen && !disk_gone && bus.classic.is_none() {
            disk_gone = true;
            progress(Progress::DiskLeft);
            log.mark(clock, "the disk left");
        }
        let was_alone = alone.0.is_some();
        let lone = disk_gone && bus.dfu == 1;
        let ready = alone.held(lone, now, t.ready_ms);
        if !lone {
            held = None;
            refused.held(false, now, 0);
        }
        if disk_gone {
            if bus.dfu == 1 && !was_alone {
                if arrived {
                    log.mark(clock, "05ac:1223 alone again");
                } else {
                    arrived = true;
                    progress(Progress::Seen);
                    log.mark(clock, "05ac:1223 arrived");
                }
            } else if was_alone && bus.dfu == 0 {
                log.mark(clock, "05ac:1223 left before the send");
            } else if was_alone && bus.dfu > 1 {
                log.mark(clock, format!("{} of 05ac:1223 before the send", bus.dfu));
            }
            let without = bus.dfu > 0 && bus.dfu_without_driver;
            if bare.held(without, now, t.driver_ms) || (without && last) {
                log.mark(clock, "05ac:1223 without a driver");
                return Err((Outcome::DriverMissing, None));
            }
            if several.held(bus.dfu > 1, now, t.settle_ms) || (bus.dfu > 1 && last) {
                log.mark(clock, format!("{} of 05ac:1223", bus.dfu));
                return Err((Outcome::SeveralDevices, Some(format!("{} DFU devices", bus.dfu))));
            }
            if bus.dfu == 1 && !without {
                if held.is_none() && (ready || !bus.dfu_unconfigured) {
                    held = open_lone(usb, clock, t, now, &mut refused, log)?;
                }
                if ready {
                    if let Some(c) = held.take() {
                        return Ok(c);
                    }
                }
                clock.sleep(t.poll_ms);
                continue;
            }
        }
        if last {
            return Err((Outcome::NoDevice, None));
        }
        clock.sleep(t.poll_ms);
    }
}

/// An open of the lone 1223: None while the system refuses it, the first
/// refusal logged; a refusal that has lasted settle_ms (driver_ms without
/// Apple's driver) ends the attempt
fn open_lone(usb: &mut dyn Usb, clock: &mut dyn Clock, t: Timers, now: u64, refused: &mut Since, log: &mut Log) -> Result<Option<Box<dyn Control>>, Early> {
    let e = match usb.open() {
        Ok(c) => {
            refused.held(false, now, 0);
            log.mark(clock, "05ac:1223 opened");
            return Ok(Some(c));
        }
        Err(e) => e,
    };
    if refused.0.is_none() {
        let why = match &e {
            OpenError::Permission(d) | OpenError::Other(d) => d.as_str(),
            OpenError::DriverMissing => "no driver",
        };
        log.mark(clock, format!("05ac:1223 not opened: {why}"));
    }
    let limit = if e == OpenError::DriverMissing { t.driver_ms } else { t.settle_ms };
    if !refused.held(true, now, limit) {
        return Ok(None);
    }
    log.mark(clock, "the 1223 couldn't be opened");
    Err(match e {
        OpenError::Permission(d) => (Outcome::Permission, Some(d)),
        OpenError::DriverMissing => (Outcome::DriverMissing, None),
        OpenError::Other(d) => (Outcome::SendFailed, Some(d)),
    })
}

/// Whether the bus shows a classic's disk whose serial isn't `ours`
fn another(bus: &Bus, ours: Option<&str>) -> bool {
    match (ours, bus.classic.as_ref().and_then(|d| d.serial.as_deref())) {
        (Some(a), Some(b)) => !a.eq_ignore_ascii_case(b),
        _ => false,
    }
}

/// Step 2, the send to the 1223 step 1 holds. Once more, and only once, if
/// after a send that ended as one that runs the ROM answers that it is idle:
/// the image didn't run, and the 1223 is still held. It is let go once the
/// send has ended, not held while it leaves: IOKit doesn't tell the system's
/// agent, waiting to open it, of a close after the device has gone. After a
/// failed send, Apple's recovery taking the iPod shows a moment later.
fn send_held(
    usb: &mut dyn Usb,
    mut c: Box<dyn Control>,
    clock: &mut dyn Clock,
    t: Timers,
    image: Image,
    progress: &mut dyn FnMut(Progress),
    log: &mut Log,
) -> Result<(), Early> {
    progress(Progress::Sending);
    let mut again = true;
    let e = loop {
        log.mark(clock, "send begins");
        match send(&mut *c, image.data, &mut |ms| clock.sleep(ms)) {
            Err(e) => break e,
            Ok(()) if again && idle_again(&mut *c, clock, t, log) => {
                again = false;
                log.mark(clock, "05ac:1223 idle after the send");
            }
            Ok(()) => return Ok(()),
        }
    };
    drop(c);
    let failed_at = clock.now();
    let taken = loop {
        if let Some(p) = usb.bus(false).ok().and_then(|b| b.recovery) {
            break Some(p);
        }
        if clock.now().saturating_sub(failed_at) >= t.settle_ms {
            break None;
        }
        clock.sleep(t.poll_ms);
    };
    log.mark(clock, format!("send failed{}", taken.map(|p| format!(", recovery 05ac:{p:04x}")).unwrap_or_default()));
    Err((if taken.is_some() { Outcome::TakenOver } else { Outcome::SendFailed }, Some(e.0)))
}

/// Whether the ROM, asked after a send, says it is idle. No answer is the
/// image running; a manifest state is asked again for settle_ms; any other
/// state is logged.
fn idle_again(c: &mut dyn Control, clock: &mut dyn Clock, t: Timers, log: &mut Log) -> bool {
    let from = clock.now();
    loop {
        let Ok(s) = get_state(c) else { return false };
        if s == state::IDLE {
            return true;
        }
        let manifest = matches!(s, state::MANIFEST_SYNC | state::MANIFEST | state::MANIFEST_WAIT_RESET);
        if !manifest || clock.now().saturating_sub(from) >= t.settle_ms {
            log.mark(clock, format!("after the send: state {s}"));
            return false;
        }
        clock.sleep(t.poll_ms);
    }
}

/// Step 3, its departure, then what comes back. While the bus can't be read the
/// sample before stands; the 1223 has left once gone for gone_ms; the disk
/// is asked about only after that; an unusual view decides nothing. Apple's
/// recovery within leave_ms is an image that didn't run.
#[allow(clippy::too_many_arguments)]
fn watch_return(
    usb: &mut dyn Usb,
    clock: &mut dyn Clock,
    t: Timers,
    kind: Kind,
    report: &mut dyn Returned,
    sent_at: u64,
    progress: &mut dyn FnMut(Progress),
    mut log: Log,
) -> Ended {
    let mut bus = Bus { dfu: 1, ..Bus::default() };
    // whether `bus` holds a disk asked for after the 1223 left: an earlier
    // answer may be of a disk that has gone since
    let mut asked = false;
    let (mut left, mut gone, mut unread, mut unusual) = (false, Since::default(), None::<String>, false);
    loop {
        let now = clock.now();
        let since = now.saturating_sub(sent_at);
        let ended = |outcome, log: Log, detail| Ended { outcome, returned: None, mount: None, seconds: since / 1000, detail, log: log.0 };
        match usb.bus(left) {
            Ok(b) => {
                bus = b;
                asked = left;
                unread = None;
            }
            Err(e) => {
                if unread.is_none() {
                    log.mark(clock, format!("the USB devices unread: {e}"));
                }
                unread = Some(format!("the USB devices: {e}"));
            }
        }
        if !left && gone.held(bus.dfu == 0, now, t.gone_ms) {
            left = true;
            progress(Progress::Left);
            log.mark(clock, "05ac:1223 left");
        } else if left && bus.dfu > 0 && since < t.leave_ms {
            log.mark(clock, "05ac:1223 came back");
            return ended(Outcome::Damaged, log, None);
        }
        // the image didn't run, and the system's agent had the 1223 once it
        // was let go
        if let Some(p) = bus.recovery.filter(|_| since < t.leave_ms) {
            log.mark(clock, format!("recovery 05ac:{p:04x}"));
            return ended(Outcome::NotRun, log, None);
        }
        if !left && since >= t.leave_ms {
            log.mark(clock, "05ac:1223 still there");
            return ended(Outcome::NotRun, log, unread);
        }
        if let (true, Some(Disk { view, mount, .. })) = (asked, bus.classic.clone()) {
            let outcome = match (kind, view) {
                (_, View::Unusual) => {
                    if !unusual {
                        unusual = true;
                        log.mark(clock, "returned: unusual, not yet read");
                    }
                    None
                }
                (Kind::Uninstall, View::Window) => Some(Outcome::Removed),
                (Kind::Uninstall, View::Physical) => Some(Outcome::Refused),
                (Kind::Install, View::Window) => Some(Outcome::Refused),
                // the P view: its report decides once the volume is mounted
                (Kind::Install, View::Physical) => match mount.as_deref().map(|m| report.names_sent(m)) {
                    Some(Some(true)) | Some(None) => Some(Outcome::Installed),
                    Some(Some(false)) => Some(Outcome::Refused),
                    None if since >= t.return_ms => Some(Outcome::Installed),
                    None => None,
                },
            };
            if let Some(outcome) = outcome {
                log.mark(clock, format!("returned: {}", view.name()));
                return Ended { outcome, returned: Some(view), mount, seconds: since / 1000, detail: None, log: log.0 };
            }
        }
        if since >= t.return_ms {
            log.mark(clock, "nothing came back");
            return ended(Outcome::NoReturn, log, unread);
        }
        clock.sleep(t.poll_ms);
    }
}

#[cfg(test)]
mod tests;
