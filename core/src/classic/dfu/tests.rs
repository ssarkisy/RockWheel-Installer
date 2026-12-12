//! The sender against the mock ROM, and the session's outcomes on scripted
//! buses. Nothing here touches USB.

use super::mock::*;
use super::*;
use std::sync::atomic::AtomicBool;

const SHORT: Timers = Timers { wait_ms: 180_000, leave_ms: 20_000, return_ms: 90_000, poll_ms: 50 };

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
    let e = session(&mut usb, &mut clock, SHORT, Image { kind, data: &data }, false, &mut Report(report), &AtomicBool::new(false), &mut |p| seen.push(p));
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
    // the send within 1 s of 1223: the first request at most one poll after it
    let (e, ..) = run(w(), steps(p()), Quirk::None, Kind::Install, None);
    let arrived = e.log.iter().find(|m| m.what.contains("arrived")).unwrap().ms;
    let began = e.log.iter().find(|m| m.what.contains("send begins")).unwrap().ms;
    assert!((8_000..8_000 + 100).contains(&arrived) && began - arrived < 1_000);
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
    // no device in 180 s; several
    let (e, _, sent) = run(w(), vec![(2_000, Bus::default())], Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, sent), (Outcome::NoDevice, 0));
    let two = Bus { dfu: 2, ..Bus::default() };
    let (e, _, sent) = run(w(), vec![(2_000, Bus::default()), (8_000, two)], Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, sent), (Outcome::SeveralDevices, 0));
    // Windows without Apple's driver
    let bare = Bus { dfu_without_driver: true, ..Bus::default() };
    let (e, _, sent) = run(w(), vec![(2_000, Bus::default()), (8_000, bare)], Quirk::None, Kind::Install, None);
    assert_eq!((e.outcome, sent), (Outcome::DriverMissing, 0));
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
        let mut usb = Script::new(&clock, w(), steps(p()), Device::new(Quirk::None));
        usb.open_error = Some(err);
        let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: b"8702" }, false, &mut Report(None), &AtomicBool::new(false), &mut |_| {});
        assert_eq!(e.outcome, want);
    }
    // cancelled while waiting: nothing opened
    let mut clock = TestClock::default();
    let mut usb = Script::new(&clock, w(), vec![], Device::new(Quirk::None));
    let stop = AtomicBool::new(true);
    let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: b"8702" }, false, &mut Report(None), &stop, &mut |_| {});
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
        let e = session(&mut usb, &mut clock, SHORT, Image { kind: Kind::Install, data: &data }, left, &mut Report(None), &AtomicBool::new(false), &mut |_| {});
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
