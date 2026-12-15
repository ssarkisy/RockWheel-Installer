//! A mock of the classic ROM's DFU state machine, as ipoddfu.c talks to it,
//! with every request kept in the framing Apple's Windows driver takes
//! (setup, then the data), and a scripted bus for the session

use super::*;
use std::cell::{Cell, RefCell};
use std::collections::VecDeque;
use std::rc::Rc;

/// A test image: the IM3 ident, then bytes of `seed`
pub(crate) fn image(len: usize, seed: u32) -> Vec<u8> {
    let mut v = IM3_IDENT.to_vec();
    let mut x = seed.wrapping_mul(2_654_435_761).wrapping_add(1);
    while v.len() < len {
        x ^= x << 13;
        x ^= x >> 17;
        x ^= x << 5;
        v.push(x as u8);
    }
    v
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) enum Quirk {
    None,
    /// This block's GETSTATUS says DNBUSY first, with this poll timeout
    Busy(u16, u32),
    /// The device isn't idle when asked first
    NotIdle,
    /// This block ends in dfuERROR
    Error(u16),
    /// The last GETSTATUS answers instead of failing (state 8: a reset)
    WaitReset,
    /// The zero-length packet's GETSTATUS says DNBUSY, GETSTATE then
    /// MANIFEST_SYNC, and the next GETSTATUS fails (a pwnage image)
    PwnageSync,
    /// A request fails: the cable is out
    Unplugged(usize),
    /// (n, m): the first n images don't run: the last GETSTATUS fails, then
    /// GETSTATE says MANIFEST m times, and the ROM is idle again
    Idle(usize, usize),
    /// The image doesn't run: the last GETSTATUS fails, and GETSTATE says
    /// this state from then on
    Stuck(u8),
}

pub(crate) struct Device {
    pub state: u8,
    pub quirk: Quirk,
    /// Every request: setup then the data out, or the setup alone for IN
    pub stream: Vec<u8>,
    pub received: Vec<u8>,
    pub requests: usize,
    /// When each request came, by the session's clock (through [`Shared`])
    pub at: Vec<u64>,
    pub resets: usize,
    busy_pending: bool,
    zlp: bool,
    manifested: bool,
    /// The ROM runs the image: no request is answered
    gone: bool,
    /// Images that didn't run, and MANIFEST answers left before idle
    not_run: usize,
    manifest_left: usize,
}

impl Device {
    pub fn new(quirk: Quirk) -> Device {
        let state = if quirk == Quirk::NotIdle { state::ERROR } else { state::IDLE };
        Device {
            state,
            quirk,
            stream: vec![],
            received: vec![],
            requests: 0,
            at: vec![],
            resets: 0,
            busy_pending: false,
            zlp: false,
            manifested: false,
            gone: false,
            not_run: 0,
            manifest_left: 0,
        }
    }

    /// The ROM back in its DFU after an image that didn't run
    fn again(&mut self, s: u8) {
        self.state = s;
        self.zlp = false;
        self.manifested = false;
    }
}

impl Control for Device {
    fn request(&mut self, s: Setup, data: &mut [u8]) -> io::Result<()> {
        self.requests += 1;
        if self.gone {
            return Err(io::Error::other("no such device"));
        }
        if let Quirk::Unplugged(n) = self.quirk {
            if self.requests > n {
                return Err(io::Error::other("no such device"));
            }
        }
        assert_eq!(data.len(), s.length as usize, "the data is the setup's length");
        self.stream.extend_from_slice(&s.bytes());
        if !s.is_in() {
            self.stream.extend_from_slice(data);
        }
        match (s.request_type, s.request) {
            (0xa1, GETSTATE) => {
                if self.manifest_left > 0 {
                    self.manifest_left -= 1;
                    data[0] = state::MANIFEST;
                    return Ok(());
                }
                data[0] = self.state;
                if self.zlp && self.quirk == Quirk::PwnageSync {
                    data[0] = state::MANIFEST_SYNC;
                }
            }
            (0x21, DNLOAD) => {
                if s.length == 0 {
                    self.zlp = true;
                    self.state = state::MANIFEST_SYNC;
                } else {
                    self.received.extend_from_slice(data);
                    self.state = 3; // DNLOAD_SYNC
                    self.busy_pending = matches!(self.quirk, Quirk::Busy(b, _) if b == s.value);
                    if self.quirk == Quirk::Error(s.value) {
                        self.state = state::ERROR;
                    }
                }
            }
            (0xa1, GETSTATUS) => {
                if self.manifested {
                    if self.quirk == Quirk::WaitReset {
                        data.copy_from_slice(&[0, 0, 0, 0, state::MANIFEST_WAIT_RESET, 0]);
                        return Ok(());
                    }
                    match self.quirk {
                        Quirk::Idle(n, m) if self.not_run < n => {
                            self.not_run += 1;
                            self.manifest_left = m;
                            self.again(state::IDLE);
                        }
                        Quirk::Stuck(s) => self.again(s),
                        // the ROM jumps into the image: the bus is gone
                        _ => self.gone = true,
                    }
                    return Err(io::Error::other("the device went away"));
                }
                if self.zlp && self.quirk == Quirk::PwnageSync {
                    if !self.busy_pending {
                        self.busy_pending = true;
                        data.copy_from_slice(&[0, 0, 0, 0, state::DNBUSY, 0]);
                        return Ok(());
                    }
                    return Err(io::Error::other("stalled"));
                }
                let (st, poll) = if self.busy_pending {
                    self.busy_pending = false;
                    let Quirk::Busy(_, p) = self.quirk else { unreachable!() };
                    (state::DNBUSY, p)
                } else {
                    match self.state {
                        3 => (state::DNLOAD_IDLE, 0),
                        state::MANIFEST_SYNC => {
                            self.manifested = true;
                            (state::MANIFEST, 1000)
                        }
                        s => (s, 0),
                    }
                };
                if st != state::DNBUSY {
                    self.state = st;
                }
                let p = poll.to_le_bytes();
                data.copy_from_slice(&[0, p[0], p[1], p[2], st, 0]);
            }
            other => panic!("a request the ROM's DFU isn't sent: {other:?}"),
        }
        Ok(())
    }

    fn reset(&mut self) -> io::Result<()> {
        self.resets += 1;
        Ok(())
    }
}

/// A test clock: sleeping moves it on; the script reads the same time
#[derive(Default)]
pub(crate) struct TestClock {
    pub ms: Rc<Cell<u64>>,
    pub slept: Vec<u32>,
}

impl Clock for TestClock {
    fn now(&mut self) -> u64 {
        self.ms.get()
    }
    fn sleep(&mut self, ms: u32) {
        self.slept.push(ms);
        self.ms.set(self.ms.get() + ms as u64);
    }
}

/// The bus over time: each entry holds from its time on. Like the system,
/// open() fails while the bus shows no 1223 its driver can reach, and the
/// classic's disk is the last answer unless the session asks for it.
pub(crate) struct Script {
    pub timeline: VecDeque<(u64, Bus)>,
    pub now: Bus,
    pub device: Rc<RefCell<Device>>,
    /// Refusals the next opens meet first, one each
    pub open_errors: VecDeque<OpenError>,
    /// Times from..to when the bus can't be read
    pub unread: Vec<(u64, u64)>,
    pub time: Rc<Cell<u64>>,
    pub opened: usize,
    /// When the session opened, or tried to
    pub opened_at: Vec<u64>,
    /// When the session let go of what it opened
    pub closed_at: Rc<RefCell<Vec<u64>>>,
    /// When the session asked for the disk
    pub disk_asks: Vec<u64>,
    disk: Option<Disk>,
}

impl Script {
    pub fn new(clock: &TestClock, start: Bus, timeline: Vec<(u64, Bus)>, device: Device) -> Script {
        Script {
            timeline: timeline.into(),
            now: start,
            device: Rc::new(RefCell::new(device)),
            open_errors: VecDeque::new(),
            unread: Vec::new(),
            time: clock.ms.clone(),
            opened: 0,
            opened_at: Vec::new(),
            closed_at: Rc::default(),
            disk_asks: Vec::new(),
            disk: None,
        }
    }

    fn advance(&mut self) {
        let now = self.time.get();
        while self.timeline.front().is_some_and(|(t, _)| *t <= now) {
            self.now = self.timeline.pop_front().unwrap().1;
        }
    }
}

impl Usb for Script {
    fn bus(&mut self, disk: bool) -> io::Result<Bus> {
        self.advance();
        let t = self.time.get();
        if self.unread.iter().any(|&(from, to)| (from..to).contains(&t)) {
            return Err(io::Error::other("the bus didn't list"));
        }
        if disk {
            self.disk_asks.push(t);
            self.disk = self.now.classic.clone();
        }
        Ok(Bus { classic: self.disk.clone(), ..self.now.clone() })
    }
    fn open(&mut self) -> Result<Box<dyn Control>, OpenError> {
        self.opened += 1;
        self.opened_at.push(self.time.get());
        self.advance();
        if let Some(e) = self.open_errors.pop_front() {
            return Err(e);
        }
        if self.now.dfu > 0 && self.now.dfu_without_driver {
            return Err(OpenError::DriverMissing);
        }
        match self.now.dfu {
            1 => Ok(Box::new(Shared(self.device.clone(), self.time.clone(), self.closed_at.clone()))),
            n => Err(OpenError::Other(format!("{n} DFU devices"))),
        }
    }
}

/// The script's device, as the session holds it, the clock's time, and when
/// it is let go
pub(crate) struct Shared(pub Rc<RefCell<Device>>, pub Rc<Cell<u64>>, pub Rc<RefCell<Vec<u64>>>);

impl Control for Shared {
    fn request(&mut self, s: Setup, data: &mut [u8]) -> io::Result<()> {
        let mut d = self.0.borrow_mut();
        d.at.push(self.1.get());
        d.request(s, data)
    }
    fn reset(&mut self) -> io::Result<()> {
        self.0.borrow_mut().reset()
    }
}

impl Drop for Shared {
    fn drop(&mut self) {
        self.2.borrow_mut().push(self.1.get());
    }
}

pub(crate) fn dfu() -> Bus {
    Bus { dfu: 1, ..Bus::default() }
}

/// A 1223 Windows lists before Apple's driver has given it its interface
pub(crate) fn bare() -> Bus {
    Bus { dfu: 1, dfu_without_driver: true, ..Bus::default() }
}

/// The classic's disk under Apple's IDs, with no serial
pub(crate) fn disk(view: View, mount: Option<&str>) -> Bus {
    Bus { classic_usb: true, classic: Some(Disk { view, mount: mount.map(PathBuf::from), serial: None }), ..Bus::default() }
}

/// The classic's disk with its serial
pub(crate) fn disk_of(serial: &str, view: View) -> Bus {
    Bus { classic_usb: true, classic: Some(Disk { view, mount: None, serial: Some(serial.into()) }), ..Bus::default() }
}
