//! The sender against the mock ROM, and the session's outcomes on scripted
//! buses. Nothing here touches USB.

use super::mock::*;
use super::*;
use std::sync::atomic::AtomicBool;

const SHORT: Timers = Timers { wait_ms: 180_000, leave_ms: 20_000, return_ms: 90_000, poll_ms: 50, driver_ms: 8_000, settle_ms: 3_000, gone_ms: 500, ready_ms: 1_500 };

/// The requests ipoddfu.c makes for `data`, in its framing, with the
/// mock's answers: GETSTATE, then per block DNLOAD and GETSTATUS (twice
/// when busy), the zero-length DNLOAD, GETSTATUS, and the last GETSTATUS
fn expected_stream(data: &[u8], busy: Option<u16>) -> Vec<u8> {
    let setup = |t: u8, r: u8, v: u16, l: u16| Setup { request_type: t, request: r, value: v, index: 0, length: l }.bytes();
    let mut s = setup(0xa1, 5, 0, 1).to_vec();
    let mut n = 0u16;
    for c in data.chunks(2048) {
        s.extend_from_slice(&setup(0x21, 1, n, c.len() as u16));
        s.extend_from_slice(c);
        s.extend_from_slice(&setup(0xa1, 3, 0, 6));
        if busy == Some(n) {
            s.extend_from_slice(&setup(0xa1, 3, 0, 6));
        }
        n += 1;
    }
    s.extend_from_slice(&setup(0x21, 1, n, 0));
    s.extend_from_slice(&setup(0xa1, 3, 0, 6));
    s.extend_from_slice(&setup(0xa1, 3, 0, 6));
    s
}

#[test]
fn the_sender_is_ipoddfus() {
    let img = image(108_496, 1);
    let data = with_trailer(&img);
    assert_eq!(data.len(), img.len() + 4);
    assert_eq!(u32::from_le_bytes(data[img.len()..].try_into().unwrap()), !crc32fast::hash(&img));
    for (quirk, busy) in [(Quirk::None, None), (Quirk::Busy(3, 7), Some(3)), (Quirk::Busy(0, 0), Some(0))] {
        let mut d = Device::new(quirk);
        let mut slept = vec![];
        send(&mut d, &data, &mut |ms| slept.push(ms)).unwrap();
        assert_eq!(d.received, data, "{quirk:?}");
        assert_eq!(d.stream, expected_stream(&data, busy), "{quirk:?}");
        // the manifest's poll timeout, and a busy block's
        let want: Vec<u32> = match quirk {
            Quirk::Busy(_, p) if p > 0 => vec![p, 1000],
            _ => vec![1000],
        };
        assert_eq!(slept, want, "{quirk:?}");
    }
    // an image of whole packets: the zero-length packet still goes
    let whole = vec![b'8'; 4096];
    let mut d = Device::new(Quirk::None);
    send(&mut d, &whole, &mut |_| {}).unwrap();
    assert_eq!(d.stream, expected_stream(&whole, None));
}

#[test]
fn the_sender_s_failures() {
    let data = with_trailer(&image(10_000, 2));
    let mut d = Device::new(Quirk::NotIdle);
    assert!(send(&mut d, &data, &mut |_| {}).unwrap_err().0.contains("not idle"));
    assert!(d.received.is_empty());
    let mut d = Device::new(Quirk::Error(2));
    assert!(send(&mut d, &data, &mut |_| {}).unwrap_err().0.contains("block 2"));
    for n in [0, 1, 5, 12] {
        let mut d = Device::new(Quirk::Unplugged(n));
        assert!(send(&mut d, &data, &mut |_| {}).is_err(), "unplugged after {n}");
    }
    // a pwnage image's MANIFEST_SYNC counts as sent; so does a reset
    let mut d = Device::new(Quirk::PwnageSync);
    send(&mut d, &data, &mut |_| {}).unwrap();
    let mut d = Device::new(Quirk::WaitReset);
    send(&mut d, &data, &mut |_| {}).unwrap();
    assert_eq!(d.resets, 1);
}

#[test]
fn the_image_s_checks() {
    let img = image(108_496, 1);
    let sha = sha256_bytes(&img);
    assert!(check_image(&img, &sha).is_ok());
    assert!(check_image(&img, &sha.to_ascii_uppercase()).is_ok());
    assert!(check_image(&img, &"0".repeat(64)).is_err());
    let mut not_im3 = img.clone();
    not_im3[0] = b'9';
    assert!(check_image(&not_im3, &sha256_bytes(&not_im3)).is_err());
    let big = image(MAX_IMAGE + 1, 3);
    assert!(check_image(&big, &sha256_bytes(&big)).is_err());
    assert!(check_image(b"87", &sha256_bytes(b"87")).is_err());
}

struct Report(Option<bool>);

impl Returned for Report {
    fn names_sent(&mut self, _: &std::path::Path) -> Option<bool> {
        self.0
    }
}

fn run(start: Bus, timeline: Vec<(u64, Bus)>, quirk: Quirk, kind: Kind, report: Option<bool>) -> (Ended, Vec<Progress>, usize) {
    let mut clock = TestClock::default();
    let mut usb = Script::new(&clock, start, timeline, Device::new(quirk));
    let data = with_trailer(&image(20_000, 4));
    let mut seen = vec![];
    let e = session(&mut usb, &mut clock, SHORT, Image { kind, data: &data }, Target::default(), &mut Report(report), &AtomicBool::new(false), &mut |p| seen.push(p));
    let sent = usb.device.borrow().received.len();
    (e, seen, sent)
}

fn p() -> Bus {
    disk(View::Physical, Some("/Volumes/IPOD"))
}

fn w() -> Bus {
    disk(View::Window, Some("/Volumes/IPOD"))
}

/// The classic connected, then the steps: its disk leaves, 1223 at 8 s, the
/// iPod restarting 9 s after the send, its disk back 4 s later
fn steps(back: Bus) -> Vec<(u64, Bus)> {
    vec![(2_000, Bus::default()), (8_000, dfu()), (19_000, Bus::default()), (23_000, back)]
}

#[test]
fn every_outcome() {
    // installed: the P view, its report names the image or there is none
    for r in [Some(true), None] {
        let (e, seen, sent) = run(w(), steps(p()), Quirk::None, Kind::Install, r);
        assert_eq!(e.outcome, Outcome::Installed, "{r:?}");
        assert_eq!(e.returned, Some(View::Physical));
        assert_eq!(sent, 20_004);
        assert_eq!(seen, vec![Progress::Waiting, Progress::DiskLeft, Progress::Seen, Progress::Sending, Progress::Sent, Progress::Left]);
        assert!(e.seconds <= 15);
    }
    // the send ready_ms after the 1223 came, at most one poll later
    let (e, ..) = run(w(), steps(p()), Quirk::None, Kind::Install, None);
    let arrived = e.log.iter().find(|m| m.what.contains("arrived")).unwrap().ms;
    let began = e.log.iter().find(|m| m.what.contains("send begins")).unwrap().ms;
    assert!((8_000..8_000 + 100).contains(&arrived), "{arrived}");
    assert!((arrived + SHORT.ready_ms..arrived + SHORT.ready_ms + 100).contains(&began), "{began}");
    // refused: the old report, or a W view on an install
    assert_eq!(run(w(), steps(p()), Quirk::None, Kind::Install, Some(false)).0.outcome, Outcome::Refused);
    assert_eq!(run(w(), steps(w()), Quirk::None, Kind::Install, None).0.outcome, Outcome::Refused);
    // removed: the W view after the uninstaller; the P view is refused
    assert_eq!(run(p(), steps(w()), Quirk::None, Kind::Uninstall, None).0.outcome, Outcome::Removed);
    assert_eq!(run(p(), steps(p()), Quirk::None, Kind::Uninstall, None).0.outcome, Outcome::Refused);
    // taken over: recovery while waiting, or during the send
    let rec = Bus { recovery: Some(0x1245), ..Bus::default() };
    let (e, _, sent) = run(w(), vec![(2_000, Bus::default()), (8_000, rec.clone())], Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, sent), (Outcome::TakenOver, 0));
    // send failed
    let (e, ..) = run(w(), steps(p()), Quirk::Error(1), Kind::Install, None);
    assert_eq!(e.outcome, Outcome::SendFailed);
    // not run: 1223 still there 20 s after the send
    let (e, ..) = run(w(), vec![(2_000, Bus::default()), (8_000, dfu())], Quirk::None, Kind::Install, None);
    assert_eq!(e.outcome, Outcome::NotRun);
    // damaged: 1223 back by itself within 20 s
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (17_000, Bus::default()), (21_000, dfu())];
    assert_eq!(run(w(), tl, Quirk::None, Kind::Install, None).0.outcome, Outcome::Damaged);
    // no return: nothing within 90 s
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (17_000, Bus::default())];
    let (e, ..) = run(w(), tl, Quirk::None, Kind::Install, None);
    assert_eq!(e.outcome, Outcome::NoReturn);
    assert!(e.seconds >= 90);
    // no device in 180 s; several, for settle_ms
    let (e, _, sent) = run(w(), vec![(2_000, Bus::default())], Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, sent), (Outcome::NoDevice, 0));
    let two = Bus { dfu: 2, ..Bus::default() };
    let (e, _, sent) = run(w(), vec![(2_000, Bus::default()), (8_000, two)], Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, sent), (Outcome::SeveralDevices, 0));
    assert!(e.log.last().unwrap().ms >= 8_000 + SHORT.settle_ms - 100);
    // Windows without Apple's driver, for driver_ms
    let (e, seen, sent) = run(w(), vec![(2_000, Bus::default()), (8_000, bare())], Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, sent), (Outcome::DriverMissing, 0));
    let at = e.log.iter().find(|m| m.what.contains("without a driver")).unwrap().ms;
    assert!((8_000 + SHORT.driver_ms..8_000 + SHORT.driver_ms + 100).contains(&at), "{at}");
    assert!(seen.contains(&Progress::Seen) && !seen.contains(&Progress::Sending));
}

fn ms(e: &Ended, what: &str) -> u64 {
    e.log.iter().find(|m| m.what.contains(what)).unwrap_or_else(|| panic!("{what}: {:?}", e.log)).ms
}

/// Windows lists a 1223 before its driver's interface: ready_ms counts from
/// the device, so the send begins once both it has passed and the interface
/// is there, and driver_missing waits for driver_ms or the wait's end
#[test]
fn the_driver_after_the_device() {
    for late in [300, 2_000, 7_900] {
        let tl = vec![(2_000, Bus::default()), (8_000, bare()), (8_000 + late, dfu()), (19_000, Bus::default()), (23_000, p())];
        let (e, seen, sent) = run(w(), tl, Quirk::None, Kind::Install, None);
        assert_eq!((e.outcome, sent), (Outcome::Installed, 20_004), "{late}");
        assert_eq!(seen, vec![Progress::Waiting, Progress::DiskLeft, Progress::Seen, Progress::Sending, Progress::Sent, Progress::Left]);
        let began = ms(&e, "send begins");
        let from = 8_000 + late.max(SHORT.ready_ms);
        assert!((from..from + 100).contains(&began), "{late}: {began}");
        assert!(ms(&e, "arrived") < 8_100, "let go is said when the 1223 comes");
    }
    // the 1223 comes without its driver near the wait's end: decided at the end
    let tl = vec![(2_000, Bus::default()), (178_000, bare())];
    let (e, _, sent) = run(w(), tl, Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, sent), (Outcome::DriverMissing, 0));
    // the interface listed, the open still refused for lack of it
    let mut clock = TestClock::default();
    let mut usb = Script::new(&clock, w(), steps(p()), Device::new(Quirk::None));
    usb.open_errors.extend([OpenError::DriverMissing, OpenError::DriverMissing]);
    let data = with_trailer(&image(20_000, 4));
    let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: &data }, Target::default(), &mut Report(None), &AtomicBool::new(false), &mut |_| {});
    assert_eq!((e.outcome, usb.opened), (Outcome::Installed, 3));
}

/// A state of the bus that can pass decides nothing until it has lasted
#[test]
fn passing_states_decide_nothing() {
    // two 1223s for a moment, as a re-enumeration lists them
    let two = Bus { dfu: 2, ..Bus::default() };
    let tl = vec![(2_000, Bus::default()), (8_000, two), (8_400, dfu()), (19_000, Bus::default()), (23_000, p())];
    let (e, _, sent) = run(w(), tl, Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, sent), (Outcome::Installed, 20_004));
    // the bus unread for a moment while waiting; for settle_ms it ends the wait
    let data = with_trailer(&image(20_000, 4));
    let go = |unread: Vec<(u64, u64)>, timeline: Vec<(u64, Bus)>, errors: Vec<OpenError>| {
        let mut clock = TestClock::default();
        let mut usb = Script::new(&clock, w(), timeline, Device::new(Quirk::None));
        usb.unread = unread;
        usb.open_errors.extend(errors);
        let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: &data }, Target::default(), &mut Report(None), &AtomicBool::new(false), &mut |_| {});
        let sent = usb.device.borrow().received.len();
        (e, sent, usb.opened)
    };
    let (e, sent, _) = go(vec![(5_000, 7_000)], steps(p()), vec![]);
    assert_eq!((e.outcome, sent), (Outcome::Installed, 20_004));
    let (e, sent, _) = go(vec![(5_000, 60_000)], steps(p()), vec![]);
    assert_eq!((e.outcome, sent), (Outcome::SendFailed, 0));
    assert!(ms(&e, "waiting") == 0 && e.detail.as_deref().unwrap().contains("USB devices"));
    // an open refused while udev applies its access rule: tried again
    let perm = || OpenError::Permission("/dev/bus/usb/001/009: EACCES".into());
    let (e, sent, opened) = go(vec![], steps(p()), vec![perm(), perm(), perm()]);
    assert_eq!((e.outcome, sent, opened), (Outcome::Installed, 20_004, 4));
    assert!(ms(&e, "send begins") < 8_000 + SHORT.ready_ms + 1_000);
    // refused for settle_ms: permission, with nothing sent
    let (e, sent, _) = go(vec![], steps(p()), std::iter::repeat_with(perm).take(1_000).collect());
    assert_eq!((e.outcome, sent), (Outcome::Permission, 0));
    // the 1223 gone while the open is refused: waiting again, the refusal
    // logged once
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (9_000, Bus::default())];
    let (e, sent, opened) = go(vec![], tl, std::iter::repeat_with(perm).take(1_000).collect());
    assert_eq!((e.outcome, sent, opened), (Outcome::NoDevice, 0, 20));
    assert!((8_000..8_100).contains(&ms(&e, "not opened: /dev/bus/usb/001/009: EACCES")));
    assert_eq!(e.log.iter().filter(|m| m.what.contains("not opened")).count(), 1);
}

/// The 1223 is opened as soon as it is seen, held, and sent to once it has
/// been alone on the bus for ready_ms: no request reaches it before. It is
/// let go once the send has ended. While it settles the session watches as
/// it waits: Apple's recovery, a stop, the 1223 gone or another one beside it
/// decide as they did before it came, and let go of it.
#[test]
fn the_1223_is_held_while_it_settles() {
    let data = with_trailer(&image(20_000, 4));
    let rec = || Bus { recovery: Some(0x1245), ..Bus::default() };
    let two = || Bus { dfu: 2, ..Bus::default() };
    let go = |timeline: Vec<(u64, Bus)>, stop_on_seen: bool| {
        let mut clock = TestClock::default();
        let mut usb = Script::new(&clock, w(), timeline, Device::new(Quirk::None));
        let stop = AtomicBool::new(false);
        let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: &data }, Target::default(), &mut Report(None), &stop, &mut |p| {
            if stop_on_seen && p == Progress::Seen {
                stop.store(true, std::sync::atomic::Ordering::SeqCst);
            }
        });
        let d = usb.device.borrow();
        let closed = usb.closed_at.borrow().clone();
        (e, d.received.len(), d.at.clone(), usb.opened_at.clone(), closed)
    };
    // opened at its arrival, no request (so no DNLOAD) before ready_ms, let
    // go when the send has ended
    let (e, sent, at, opened, closed) = go(steps(p()), false);
    assert_eq!((e.outcome, sent), (Outcome::Installed, data.len()));
    let arrived = ms(&e, "arrived");
    assert_eq!((opened, ms(&e, "1223 opened")), (vec![arrived], arrived));
    let ready = arrived + SHORT.ready_ms;
    assert!(at.iter().all(|&t| t >= ready) && at[0] < ready + 100, "{at:?}");
    assert_eq!(closed, vec![ms(&e, "send ended")]);
    // not configured yet: opened once it is, or at ready_ms if it never shows
    let unconfigured = || Bus { dfu: 1, dfu_unconfigured: true, ..Bus::default() };
    let tl = vec![(2_000, Bus::default()), (8_000, unconfigured()), (8_300, dfu()), (19_000, Bus::default()), (23_000, p())];
    let (e, sent, at, opened, _) = go(tl, false);
    assert_eq!((e.outcome, sent), (Outcome::Installed, data.len()));
    assert!((8_300..8_400).contains(&opened[0]) && opened.len() == 1, "{opened:?}");
    assert!(at.iter().all(|&t| t >= ms(&e, "arrived") + SHORT.ready_ms), "{at:?}");
    let tl = vec![(2_000, Bus::default()), (8_000, unconfigured()), (19_000, Bus::default()), (23_000, p())];
    let (e, sent, at, opened, _) = go(tl, false);
    assert_eq!((e.outcome, sent), (Outcome::Installed, data.len()));
    assert_eq!(opened, vec![ms(&e, "arrived") + SHORT.ready_ms]);
    assert_eq!(at[0], opened[0]);
    // Apple's recovery while it settles: taken over, nothing sent, let go then
    let (e, sent, _, opened, closed) = go(vec![(2_000, Bus::default()), (8_000, dfu()), (8_700, rec())], false);
    assert_eq!((e.outcome, sent, opened.len()), (Outcome::TakenOver, 0, 1));
    let at = ms(&e, "recovery 05ac:1245");
    assert!((8_700..8_800).contains(&at) && closed == vec![at], "{closed:?}");
    // stopped while it settles (at "let go"): cancelled, nothing sent, let go
    let (e, sent, _, opened, closed) = go(steps(p()), true);
    assert_eq!((e.outcome, sent, opened.len(), closed.len()), (Outcome::Cancelled, 0, 1, 1));
    // gone before the send: let go, waiting again, opened and ready_ms again
    // from its return
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (8_800, Bus::default()), (12_000, dfu()), (25_000, Bus::default()), (29_000, p())];
    let (e, sent, at, opened, closed) = go(tl, false);
    assert_eq!((e.outcome, sent), (Outcome::Installed, data.len()));
    let left = ms(&e, "left before the send");
    assert!((8_800..8_900).contains(&left));
    let back = ms(&e, "alone again");
    assert!((12_000..12_100).contains(&back), "{back}");
    assert_eq!((opened[1], closed[0]), (back, left), "{opened:?} {closed:?}");
    assert!(at.iter().all(|&t| t >= back + SHORT.ready_ms), "{at:?}");
    // gone and not back: no device, nothing sent
    let (e, sent, _, opened, closed) = go(vec![(2_000, Bus::default()), (8_000, dfu()), (8_800, Bus::default())], false);
    assert_eq!((e.outcome, sent, opened.len(), closed.len()), (Outcome::NoDevice, 0, 1, 1));
    // another one beside it: let go; several devices once that has lasted settle_ms
    let (e, sent, _, opened, closed) = go(vec![(2_000, Bus::default()), (8_000, dfu()), (8_500, two())], false);
    assert_eq!((e.outcome, sent, opened.len()), (Outcome::SeveralDevices, 0, 1));
    assert_eq!(closed, vec![ms(&e, "2 of 05ac:1223 before the send")]);
    assert!((8_500..8_600).contains(&closed[0]));
    // only for a moment: opened and ready_ms again from when it is alone
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (8_500, two()), (8_700, dfu()), (19_000, Bus::default()), (23_000, p())];
    let (e, sent, at, opened, _) = go(tl, false);
    assert_eq!((e.outcome, sent), (Outcome::Installed, data.len()));
    assert!(opened.len() == 2 && (8_700..8_800).contains(&opened[1]), "{opened:?}");
    assert!(at.iter().all(|&t| t >= 8_700 + SHORT.ready_ms), "{at:?}");
    // a 1223 just before the wait's end: it settles, and is sent to
    let end = SHORT.wait_ms;
    let tl = vec![(2_000, Bus::default()), (end - 200, dfu()), (end + 15_000, Bus::default()), (end + 19_000, p())];
    let (e, sent, at, _, _) = go(tl, false);
    assert_eq!((e.outcome, sent), (Outcome::Installed, data.len()));
    assert!(at[0] >= end - 200 + SHORT.ready_ms, "{at:?}");
}

/// An image that didn't run leaves the ROM answering. Idle again: it is sent
/// once more, the 1223 still held, and never a third time; asked again while
/// in its manifest, for settle_ms; any other state, or no answer (the image
/// running), sends nothing more. The 1223 is let go after the last send.
#[test]
fn an_image_that_did_not_run_is_sent_once_more() {
    let data = with_trailer(&image(20_000, 4));
    let stays = || vec![(2_000, Bus::default()), (8_000, dfu())];
    let go = |timeline: Vec<(u64, Bus)>, quirk: Quirk| {
        let mut clock = TestClock::default();
        let mut usb = Script::new(&clock, w(), timeline, Device::new(quirk));
        let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: &data }, Target::default(), &mut Report(None), &AtomicBool::new(false), &mut |_| {});
        let sent = usb.device.borrow().received.len();
        let closed = usb.closed_at.borrow().clone();
        (e, sent / data.len(), usb.opened, closed)
    };
    let sends = |e: &Ended| e.log.iter().filter(|m| m.what == "send begins").count();
    // idle at once, or after three MANIFEST answers: sent again, and it runs
    for m in [0, 3] {
        let (e, sent, opened, closed) = go(steps(p()), Quirk::Idle(1, m));
        assert_eq!((e.outcome, sent, sends(&e), opened), (Outcome::Installed, 2, 2, 1), "{m}");
        assert!(ms(&e, "idle after the send") < ms(&e, "send ended"));
        assert_eq!(closed, vec![ms(&e, "send ended")]);
    }
    // idle after the second send too: no third
    let (e, sent, opened, _) = go(stays(), Quirk::Idle(2, 0));
    assert_eq!((e.outcome, sent, sends(&e), opened), (Outcome::NotRun, 2, 2, 1));
    // dfuERROR: nothing more, at once
    let (e, sent, _, closed) = go(stays(), Quirk::Stuck(state::ERROR));
    assert_eq!((e.outcome, sent, sends(&e)), (Outcome::NotRun, 1, 1));
    assert_eq!(closed, vec![ms(&e, "after the send: state 10")]);
    // in its manifest throughout: asked for settle_ms, then let go
    let (e, sent, _, closed) = go(stays(), Quirk::Stuck(state::MANIFEST));
    assert_eq!((e.outcome, sent, sends(&e)), (Outcome::NotRun, 1, 1));
    let asked = ms(&e, "after the send: state 7");
    assert_eq!(closed, vec![asked]);
    assert!(e.log.iter().any(|m| m.what == "send ended" && m.ms == asked));
    // the image runs: one GETSTATE more, unanswered, and nothing sent again
    let (e, sent, _, closed) = go(steps(p()), Quirk::None);
    assert_eq!((e.outcome, sent, sends(&e)), (Outcome::Installed, 1, 1));
    assert_eq!(closed, vec![ms(&e, "send ended")]);
}

/// Apple's recovery after the send, within leave_ms: the image didn't run
/// and the system's agent had the 1223 once it was let go
#[test]
fn recovery_after_the_send_is_not_run() {
    let rec = || Bus { recovery: Some(0x1245), ..Bus::default() };
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (11_500, Bus::default()), (11_800, rec())];
    let (e, _, sent) = run(w(), tl, Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, sent), (Outcome::NotRun, 20_004));
    assert!((11_800..11_900).contains(&ms(&e, "recovery 05ac:1245")));
    assert!(ms(&e, "send ended") < 11_500);
    // later than that it decides nothing
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (17_000, Bus::default()), (40_000, rec())];
    let (e, ..) = run(w(), tl, Quirk::None, Kind::Install, None);
    assert_eq!(e.outcome, Outcome::NoReturn);
}

/// After the send: the sample before stands while the bus can't be read,
/// so a failed listing is never the 1223 gone (and back: "damaged")
#[test]
fn after_the_send_an_unread_bus_is_no_answer() {
    let data = with_trailer(&image(20_000, 4));
    let mut clock = TestClock::default();
    // the 1223 still there until 19 s, the bus unread from 11 s to 14 s (the
    // send ends at about 10.5 s)
    let mut usb = Script::new(&clock, w(), steps(p()), Device::new(Quirk::None));
    usb.unread = vec![(11_000, 14_000)];
    let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: &data }, Target::default(), &mut Report(None), &AtomicBool::new(false), &mut |_| {});
    assert_eq!(e.outcome, Outcome::Installed);
    assert!(ms(&e, "send ended") < 11_000 && ms(&e, "USB devices unread") >= 11_000);
    assert!(ms(&e, "1223 left") >= 19_000);
    // gone for less than gone_ms, then there again: it never left
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (12_000, Bus::default()), (12_200, dfu()), (19_000, Bus::default()), (23_000, p())];
    let (e, ..) = run(w(), tl, Quirk::None, Kind::Install, None);
    assert_eq!(e.outcome, Outcome::Installed);
    // a failed send, Apple's recovery a moment later: taken over
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (11_000, Bus { recovery: Some(0x1245), ..Bus::default() })];
    let (e, ..) = run(w(), tl, Quirk::Error(1), Kind::Install, None);
    assert_eq!(e.outcome, Outcome::TakenOver);
    assert!(ms(&e, "send begins") < 11_000 && ms(&e, "send failed, recovery") >= 11_000);
    // the disk back in an unusual view first (its table not read yet): no
    // decision until it reads
    let unusual = disk(View::Unusual, None);
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (19_000, Bus::default()), (23_000, unusual.clone()), (25_000, w())];
    assert_eq!(run(p(), tl, Quirk::None, Kind::Uninstall, None).0.outcome, Outcome::Removed);
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (19_000, Bus::default()), (23_000, unusual.clone()), (25_000, p())];
    assert_eq!(run(w(), tl, Quirk::None, Kind::Install, None).0.outcome, Outcome::Installed);
    let tl = vec![(2_000, Bus::default()), (8_000, dfu()), (19_000, Bus::default()), (23_000, unusual)];
    let (e, ..) = run(w(), tl, Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, e.returned), (Outcome::NoReturn, None));
}

/// The disk is asked about (a process on the Mac) only until it has left,
/// and again once the 1223 has left: never around the 1223's arrival
#[test]
fn no_disk_ask_around_the_send() {
    let data = with_trailer(&image(20_000, 4));
    for left in [false, true] {
        let mut clock = TestClock::default();
        let start = if left { Bus::default() } else { w() };
        let mut usb = Script::new(&clock, start, steps(p()), Device::new(Quirk::None));
        let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: &data }, Target { left, serial: None }, &mut Report(None), &AtomicBool::new(false), &mut |_| {});
        assert_eq!(e.outcome, Outcome::Installed, "left {left}");
        let gone = ms(&e, "the disk left");
        let back = ms(&e, "1223 left");
        assert!(usb.disk_asks.iter().all(|&t| t <= gone || t >= back), "left {left}: {:?}", usb.disk_asks);
        if left {
            assert_eq!(gone, 0);
        }
    }
}

/// The attempt is held to the classic whose gate passed (Target::serial):
/// another classic's disk before the send ends it with nothing sent; its
/// own disk back goes on; a 1223 carries no serial, so the send is to the
/// lone 1223 after the disk left (C7 item 4). The disk is asked about after
/// it left only while a classic's USB is on the bus and no 1223.
#[test]
fn the_attempt_is_held_to_its_classic() {
    const A: &str = "000A27001C2D3E4F";
    const B: &str = "000A270099887766";
    let data = with_trailer(&image(20_000, 4));
    let go = |start: Bus, timeline: Vec<(u64, Bus)>, serial: Option<&str>| {
        let mut clock = TestClock::default();
        let mut usb = Script::new(&clock, start, timeline, Device::new(Quirk::None));
        let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: &data }, Target { left: true, serial }, &mut Report(None), &AtomicBool::new(false), &mut |_| {});
        let sent = usb.device.borrow().received.len();
        (e, sent, usb.disk_asks.clone())
    };
    // another classic's disk after this one's left, in either view: nothing sent
    for view in [View::Window, View::Physical] {
        let (e, sent, asks) = go(disk_of(A, View::Window), vec![(2_000, Bus::default()), (4_000, disk_of(B, view)), (8_000, dfu())], Some(A));
        assert_eq!((e.outcome, sent), (Outcome::OtherIpod, 0), "{view:?}");
        assert!(e.outcome.retry());
        assert!(asks.iter().all(|&t| t <= 2_000 || (4_000..8_000).contains(&t)), "{asks:?}");
    }
    // another one there from the start
    let (e, sent, _) = go(disk_of(B, View::Window), vec![(2_000, Bus::default()), (8_000, dfu())], Some(A));
    assert_eq!((e.outcome, sent), (Outcome::OtherIpod, 0));
    // its own disk back (any case), then the 1223: sent, no ask around it
    let back = vec![(2_000, Bus::default()), (4_000, disk_of(&A.to_ascii_lowercase(), View::Window)), (6_000, Bus::default()), (8_000, dfu()), (19_000, Bus::default()), (23_000, p())];
    let (e, sent, asks) = go(disk_of(A, View::Window), back.clone(), Some(A));
    assert_eq!((e.outcome, sent), (Outcome::Installed, data.len()));
    let (arrived, left) = (ms(&e, "1223 arrived"), ms(&e, "1223 left"));
    assert!(asks.iter().all(|&t| t < arrived || t >= left), "{asks:?}");
    // seen to leave again before the 1223
    assert!((4_000..6_000).contains(&ms(&e, "the disk came back")));
    assert!(asks.iter().any(|&t| t >= 6_000 && t < arrived), "{asks:?}");
    // without a serial to hold to (rwclassic), or one the disk doesn't give
    let other = vec![(2_000, Bus::default()), (4_000, disk_of(B, View::Window)), (6_000, Bus::default()), (8_000, dfu()), (19_000, Bus::default()), (23_000, p())];
    assert_eq!(go(disk_of(A, View::Window), other, None).0.outcome, Outcome::Installed);
    let unnamed = vec![(2_000, Bus::default()), (4_000, w()), (6_000, Bus::default()), (8_000, dfu()), (19_000, Bus::default()), (23_000, p())];
    assert_eq!(go(disk_of(A, View::Window), unnamed, Some(A)).0.outcome, Outcome::Installed);
}

#[test]
fn nothing_goes_to_a_1223_while_the_disk_is_there() {
    // a nano 3G's 1223 beside the classic's disk: never sent to
    let both = Bus { dfu: 1, ..w() };
    let (e, _, sent) = run(both, vec![], Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, sent), (Outcome::NoDevice, 0));
}

#[test]
fn open_failures_and_cancel() {
    for (err, want) in [
        (OpenError::Permission("EACCES".into()), Outcome::Permission),
        (OpenError::DriverMissing, Outcome::DriverMissing),
        (OpenError::Other("busy".into()), Outcome::SendFailed),
    ] {
        let mut clock = TestClock::default();
        let mut usb = Script::new(&clock, w(), vec![(2_000, Bus::default()), (8_000, dfu())], Device::new(Quirk::None));
        usb.open_errors = std::iter::repeat_n(err, 1_000).collect();
        let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: b"8702" }, Target::default(), &mut Report(None), &AtomicBool::new(false), &mut |_| {});
        assert_eq!(e.outcome, want);
        assert!(usb.device.borrow().received.is_empty());
    }
    // cancelled while an open is refused: nothing sent
    let mut clock = TestClock::default();
    let mut usb = Script::new(&clock, w(), vec![(2_000, Bus::default()), (8_000, dfu())], Device::new(Quirk::None));
    usb.open_errors = std::iter::repeat_n(OpenError::Other("busy".into()), 1_000).collect();
    let stop = AtomicBool::new(false);
    let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: b"8702" }, Target::default(), &mut Report(None), &stop, &mut |p| {
        if p == Progress::Seen {
            stop.store(true, std::sync::atomic::Ordering::SeqCst);
        }
    });
    assert_eq!((e.outcome, usb.opened), (Outcome::Cancelled, 1));
    // cancelled while waiting: nothing opened
    let mut clock = TestClock::default();
    let mut usb = Script::new(&clock, w(), vec![], Device::new(Quirk::None));
    let stop = AtomicBool::new(true);
    let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: b"8702" }, Target::default(), &mut Report(None), &stop, &mut |_| {});
    assert_eq!((e.outcome, usb.opened), (Outcome::Cancelled, 0));
}

/// The nano 3G shows 1223 too: one counts only after a classic's disk was
/// seen in this run and left, by the session or, `left`, by its caller
#[test]
fn a_1223_without_a_classic_seen_first() {
    let dfu = || Bus { dfu: 1, ..Bus::default() };
    let data = with_trailer(&image(20_000, 4));
    for (left, want, sent) in [(false, Outcome::NoDevice, 0), (true, Outcome::Installed, 1)] {
        let mut clock = TestClock::default();
        let mut usb = Script::new(&clock, dfu(), steps(p()).into_iter().skip_while(|(_, b)| b.dfu == 0).collect(), Device::new(Quirk::None));
        let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: &data }, Target { left, serial: None }, &mut Report(None), &AtomicBool::new(false), &mut |_| {});
        assert_eq!(e.outcome, want, "left {left}");
        assert_eq!(usb.opened.min(1), sent, "left {left}");
    }
}

#[test]
fn the_log_has_no_serial() {
    let (e, ..) = run(w(), steps(p()), Quirk::None, Kind::Install, None);
    let text = serde_json::to_string(&e).unwrap();
    assert!(!text.contains("000A27"), "{text}");
    assert!(!text.contains("/Volumes"), "the mount isn't logged");
    for c in [Outcome::Installed, Outcome::SeveralDevices, Outcome::WrongImage] {
        assert!(!c.code().is_empty());
    }
    assert!(Outcome::TakenOver.retry() && Outcome::NoDevice.retry() && !Outcome::Damaged.retry() && !Outcome::Installed.retry());
}
