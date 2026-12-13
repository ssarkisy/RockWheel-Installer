//! The record's gate, with a description read the test gives

use super::*;
use describe::{Gate, Verdict};

const A: &str = "000A27001C2D3E4F";
const B: &str = "000A270099887766";

fn g(ok: Verdict, version: &str) -> Gate {
    Gate { family: Some(33), version: Some(version.into()), latest: Some("2.0.1"), ok }
}

fn yes() -> Gate {
    g(Verdict::Yes, "2.0.1")
}

fn old() -> Gate {
    g(Verdict::Old, "2.0")
}

fn id(s: &str) -> Id {
    Id::Serial(s.into())
}

fn w(s: &str) -> Option<(View, Id)> {
    Some((View::Window, id(s)))
}

/// One attempt's gate; `read`: what the description says if it is read
/// (None: the test fails if it is)
fn attempt(r: &Mutex<Record>, kind: Kind, now: Option<(View, Id)>, answer: Option<&str>, read: Option<Gate>) -> Result<Option<Id>, Gated> {
    gate_on(r, Instant::now(), kind, now, answer, || read.expect("no read expected"))
}

#[test]
fn an_old_verdict_is_read_again_once_the_ipod_is_back() {
    let r = Mutex::new(Record::default());
    let refused = Err(Gated::OldFirmware { has: "2.0".into(), needs: "2.0.1".into() });
    assert_eq!(attempt(&r, Kind::Install, w(A), None, Some(old())), refused);
    // ejected or away: the verdict stands
    assert_eq!(attempt(&r, Kind::Install, None, None, None), refused);
    // updated in Finder and connected again, the window seeing it: read again
    lock(&r).saw(Instant::now(), View::Window, id(A));
    assert_eq!(attempt(&r, Kind::Install, w(A), None, Some(yes())), Ok(Some(id(A))));
    // a verdict that passes stands, connected or not
    assert_eq!(attempt(&r, Kind::Install, w(A), None, None), Ok(Some(id(A))));
    assert_eq!(attempt(&r, Kind::Install, None, None, None), Ok(Some(id(A))));
}

#[test]
fn an_update_that_read_nothing_asks_once() {
    // a W update on Linux or Windows whose description was served: the
    // run saw the classic, read nothing, ejected it
    let r = Mutex::new(Record::default());
    lock(&r).saw(Instant::now(), View::Window, id(A));
    let needs = describe::gate(None).needs().to_string();
    assert_eq!(attempt(&r, Kind::Install, None, None, None), Err(Gated::VersionUnknown { needs: needs.clone() }));
    // a wrong answer passes nothing; the asked one does, and stays
    assert!(attempt(&r, Kind::Install, None, Some("2.0"), None).is_err());
    assert_eq!(attempt(&r, Kind::Install, None, Some(&needs), None), Ok(Some(id(A))));
    assert_eq!(attempt(&r, Kind::Install, None, None, None), Ok(Some(id(A))));
}

#[test]
fn one_ipod_s_verdict_or_answer_never_gates_another() {
    let r = Mutex::new(Record::default());
    assert_eq!(attempt(&r, Kind::Install, w(A), None, Some(yes())), Ok(Some(id(A))));
    // another serial: A's yes isn't used, B's own description decides
    assert!(attempt(&r, Kind::Install, w(B), None, Some(old())).is_err());
    // an answer given for A's question isn't B's
    let r = Mutex::new(Record::default());
    let unknown = describe::gate(None);
    let needs = unknown.needs().to_string();
    assert!(attempt(&r, Kind::Install, w(A), None, Some(unknown.clone())).is_err());
    assert_eq!(attempt(&r, Kind::Install, w(B), Some(&needs), Some(unknown.clone())), Err(Gated::VersionUnknown { needs: needs.clone() }));
    // asked about B now, the answer is B's
    assert_eq!(attempt(&r, Kind::Install, w(B), Some(&needs), Some(unknown)), Ok(Some(id(B))));
    // A again: nothing of B's
    assert!(attempt(&r, Kind::Install, w(A), None, Some(old())).is_err());
}

#[test]
fn an_answer_is_taken_only_once_asked() {
    let r = Mutex::new(Record::default());
    let unknown = describe::gate(None);
    let needs = unknown.needs().to_string();
    // a window's answer with no question about this iPod
    lock(&r).saw(Instant::now(), View::Window, id(A));
    assert_eq!(lock(&r).answer(&id(A), Some(&needs)), None);
    assert!(attempt(&r, Kind::Install, w(A), Some(&needs), Some(unknown.clone())).is_err());
    // asked now
    assert_eq!(lock(&r).answer(&id(A), Some(&needs)), Some(needs.clone()));
    assert_eq!(attempt(&r, Kind::Install, w(A), Some(&needs), Some(unknown)), Ok(Some(id(A))));
    // a run's: as the record has it
    assert_eq!(lock(&r).answer(&id(A), None), Some(needs.clone()));
    assert_eq!(lock(&r).answer(&id(B), Some(&needs)), None);
}

#[test]
fn what_isn_t_gated() {
    let r = Mutex::new(Record::default());
    // the P view: nothing read, nothing asked
    assert_eq!(attempt(&r, Kind::Install, Some((View::Physical, id(A))), None, None), Ok(Some(id(A))));
    // Remove's uninstaller: held to its iPod, never gated
    let r = Mutex::new(Record::default());
    assert_eq!(attempt(&r, Kind::Uninstall, w(A), None, None), Ok(Some(id(A))));
    lock(&r).learned(&id(A), old(), false, None);
    assert_eq!(attempt(&r, Kind::Uninstall, None, None, None), Ok(Some(id(A))));
    // nothing seen: nothing to hold to
    let r = Mutex::new(Record::default());
    assert_eq!(attempt(&r, Kind::Install, None, None, None), Ok(None));
}

#[test]
fn which_ipod_a_sighting_is() {
    let r = Mutex::new(Record::default());
    lock(&r).saw(Instant::now(), View::Window, id(A));
    lock(&r).learned(&id(A), yes(), false, None);
    assert_eq!(attempt(&r, Kind::Install, None, None, None), Ok(Some(id(A))));
    // no serial: its disk's name, while it stays connected
    let disk = |d: &str| Some((View::Window, Id::Disk(d.into())));
    assert_eq!(attempt(&r, Kind::Install, disk("disk4"), None, Some(yes())), Ok(Some(Id::Disk("disk4".into()))));
    assert_eq!(attempt(&r, Kind::Install, disk("disk4"), None, None), Ok(Some(Id::Disk("disk4".into()))));
    assert!(attempt(&r, Kind::Install, disk("disk5"), None, Some(old())).is_err());
    assert_eq!(Id::Disk("disk4".into()).serial(), None);
    // the window's name for it: stable, and not the serial
    assert_eq!(id(A).token(), id(A).token());
    assert_ne!(id(A).token(), id(B).token());
    assert!(!id(A).token().contains(A));
    // a learnt verdict goes to its own iPod only
    lock(&r).learned(&id(B), old(), false, None);
    assert!(attempt(&r, Kind::Install, disk("disk5"), None, Some(old())).is_err());
    assert!(lock(&r).last_seen().is_some());
}

/// The window, as its three callers drive the record: main.rs's state (the
/// poll, on any screen while nothing runs), a run (flow::classic: its
/// sighting, then in Apple's disk mode run_gate on what it read) and an
/// attempt (dfu::run: gate_with on the classic connected, if any)
struct Window(Mutex<Record>);

impl Window {
    fn new() -> Window {
        Window(Mutex::new(Record::default()))
    }

    fn poll(&self, s: &str) {
        lock(&self.0).saw(Instant::now(), View::Window, id(s));
    }

    /// `read`: the description's verdict, if the run read one
    fn run(&self, view: View, s: &str, read: Option<Gate>, first: bool, answer: Option<&str>) -> Result<(), Gated> {
        lock(&self.0).saw(Instant::now(), view, id(s));
        if view != View::Window {
            return Ok(());
        }
        let g = read.clone().unwrap_or_else(|| describe::gate(None));
        lock(&self.0).run_gate(&id(s), g, read.is_some(), first, answer)
    }

    /// `connected`: the classic in Apple's disk mode now; the done screen's
    /// attempt comes after the run's eject, with none
    fn attempt(&self, connected: Option<&str>, answer: Option<&str>, read: Option<Gate>) -> Result<Option<Id>, Gated> {
        attempt(&self.0, Kind::Install, connected.and_then(w), answer, read)
    }
}

fn refused_old() -> Result<Option<Id>, Gated> {
    Err(Gated::OldFirmware { has: "2.0".into(), needs: "2.0.1".into() })
}

fn asks() -> Result<Option<Id>, Gated> {
    Err(Gated::VersionUnknown { needs: "2.0.1".into() })
}

#[test]
fn review_r3_old_then_an_update_run_then_the_done_screen() {
    let win = Window::new();
    // the main screen's Reinstall Bootloader…, connected: read, Old
    assert_eq!(win.attempt(Some(A), None, Some(old())), refused_old());
    // updated in Finder or iTunes and connected again: the poll; the main
    // button's update run reads nothing (Linux, Windows: served already)
    win.poll(A);
    assert_eq!(win.run(View::Window, A, None, false, None), Ok(()));
    // the done screen's Reinstall Bootloader…, unplugged as told: it asks,
    // and the person's answer passes
    assert_eq!(win.attempt(None, None, None), asks());
    assert_eq!(win.attempt(None, Some("2.0.1"), None), Ok(Some(id(A))));
}

#[test]
fn review_r3_a_run_reads_old_then_the_next_update_run() {
    let win = Window::new();
    // an update whose volume had no served description: read, Old; the
    // done screen refuses it, rightly
    assert_eq!(win.run(View::Window, A, Some(old()), false, None), Ok(()));
    assert_eq!(win.attempt(None, None, None), refused_old());
    // iTunes Update, connected again, the main button's run reads nothing
    win.poll(A);
    assert_eq!(win.run(View::Window, A, None, false, None), Ok(()));
    assert_eq!(win.attempt(None, None, None), asks());
    assert_eq!(win.attempt(None, Some("2.0.1"), None), Ok(Some(id(A))));
}

#[test]
fn a_run_that_read_old_refuses_until_the_ipod_is_seen_again() {
    let win = Window::new();
    // an update that read Old, nothing seen after it
    assert_eq!(win.run(View::Window, A, Some(old()), false, None), Ok(()));
    assert_eq!(win.attempt(None, None, None), refused_old());
    assert_eq!(win.attempt(None, Some("2.0.1"), None), refused_old());
    // a first install stopped by Old: the same
    let win = Window::new();
    assert_eq!(win.run(View::Window, A, Some(old()), true, None), Err(Gated::OldFirmware { has: "2.0".into(), needs: "2.0.1".into() }));
    assert_eq!(win.attempt(None, None, None), refused_old());
    // still connected when the attempt starts: read again
    assert_eq!(win.attempt(Some(A), None, Some(old())), refused_old());
    assert_eq!(win.attempt(Some(A), None, Some(yes())), Ok(Some(id(A))));
}

#[test]
fn r2_1_old_then_an_update_then_the_main_screen() {
    let win = Window::new();
    assert_eq!(win.attempt(Some(A), None, Some(old())), refused_old());
    win.poll(A);
    assert_eq!(win.attempt(Some(A), None, Some(yes())), Ok(Some(id(A))));
    // a pass stands through later sightings and runs that read nothing
    win.poll(A);
    assert_eq!(win.run(View::Window, A, None, false, None), Ok(()));
    assert_eq!(win.attempt(None, None, None), Ok(Some(id(A))));
    assert_eq!(win.attempt(Some(A), None, None), Ok(Some(id(A))));
}

#[test]
fn an_answer_meets_the_question_it_answers() {
    // asked with the iPod connected; the poll runs while the question is
    // shown; the answer then passes with no second read (no second prompt)
    let win = Window::new();
    let unknown = g(Verdict::Unknown, "");
    let unknown = Gate { version: None, ..unknown };
    assert_eq!(win.attempt(Some(A), None, Some(unknown.clone())), asks());
    win.poll(A);
    assert_eq!(win.attempt(Some(A), Some("2.0.1"), None), Ok(Some(id(A))));
    assert_eq!(win.attempt(None, None, None), Ok(Some(id(A))));
    // a first install asked, then run again with the answer: Done's DFU
    // passes without asking
    let win = Window::new();
    assert_eq!(win.run(View::Window, A, Some(unknown.clone()), true, None), Err(Gated::VersionUnknown { needs: "2.0.1".into() }));
    win.poll(A);
    assert_eq!(win.run(View::Window, A, Some(unknown), true, Some("2.0.1")), Ok(()));
    assert_eq!(win.attempt(None, None, None), Ok(Some(id(A))));
}

#[test]
fn an_old_read_outweighs_an_earlier_answer() {
    let win = Window::new();
    let unknown = Gate { version: None, ..g(Verdict::Unknown, "") };
    assert_eq!(win.attempt(Some(A), None, Some(unknown)), asks());
    assert_eq!(win.attempt(Some(A), Some("2.0.1"), None), Ok(Some(id(A))));
    // a Mac update reads Old later: the earlier word doesn't pass it, nor
    // the question after a sighting
    assert_eq!(win.run(View::Window, A, Some(old()), false, None), Ok(()));
    assert_eq!(win.attempt(None, None, None), refused_old());
    win.poll(A);
    assert_eq!(win.attempt(None, None, None), asks());
}

#[test]
fn the_p_view_and_other_ipods_through_the_window() {
    let win = Window::new();
    // a run in the P view: Done's DFU isn't gated
    assert_eq!(win.run(View::Physical, A, None, false, None), Ok(()));
    assert_eq!(win.attempt(None, None, None), Ok(Some(id(A))));
    // A's Old, then B seen: B's own record, which asks
    let win = Window::new();
    assert_eq!(win.run(View::Window, A, Some(old()), false, None), Ok(()));
    win.poll(B);
    assert_eq!(win.attempt(None, Some("2.0.1"), None), Err(Gated::VersionUnknown { needs: describe::gate(None).needs().into() }));
}

#[test]
fn a_video_s_id_for_its_erase() {
    // no classic facts: on a Mac the I/O Registry's USB serial, looked up
    // only for a whole disk's name; a name that isn't one is its own id
    let video = IpodDisk {
        disk: "image0".into(),
        format: rw_core::state::DiskFormat::MacHfs,
        volume_name: None,
        mount_point: None,
        partition: None,
        volume_serial: None,
        disk_bytes: Some(80_000_000_000),
        free_bytes: None,
        usb_product: Some(0x1209),
        classic: None,
    };
    assert_eq!(Id::of_any(&video), Id::Disk("image0".into()));
    assert_eq!(Id::of_any(&video).token(), Id::of_any(&video).token());
}

mod review_r4 {
    //! Review r4: the record driven as its callers drive it at c4eb563
    //! (main.rs:243 saw; flow/classic.rs:103 saw, :170 run_gate; dfu.rs:32
    //! gate_with -> gate_on), counting the description reads an attempt makes.
    //! review/tools/review_r4_record_probe.rs, its last case given its
    //! assertions (N-R4-2).

    use super::super::*;
    use describe::{Gate, Verdict};
    use std::cell::Cell;

    const A: &str = "000A27001C2D3E4F";

    fn gate(ok: Verdict, version: Option<&str>) -> Gate {
        Gate { family: Some(33), version: version.map(str::to_string), latest: Some("2.0.1"), ok }
    }
    fn old() -> Gate { gate(Verdict::Old, Some("2.0")) }
    fn yes() -> Gate { gate(Verdict::Yes, Some("2.0.1")) }
    fn unknown() -> Gate { gate(Verdict::Unknown, None) }
    fn a() -> Id { Id::Serial(A.into()) }

    /// S1, main.rs's poll
    fn poll(r: &Mutex<Record>) { lock(r).saw(Instant::now(), View::Window, a()); }

    /// S2 then L1, as flow::classic
    fn run(r: &Mutex<Record>, read: Option<Gate>, first: bool, answer: Option<&str>) -> Result<(), Gated> {
        lock(r).saw(Instant::now(), View::Window, a());
        let g = read.clone().unwrap_or_else(|| describe::gate(None));
        lock(r).run_gate(&a(), g, read.is_some(), first, answer)
    }

    /// D1, as dfu::gate; `reads` counts the description reads it makes
    fn attempt(r: &Mutex<Record>, connected: bool, answer: Option<&str>, read: Gate, reads: &Cell<u32>) -> Result<Option<Id>, Gated> {
        let now = connected.then(|| (View::Window, a()));
        gate_on(r, Instant::now(), Kind::Install, now, answer, || { reads.set(reads.get() + 1); read })
    }

    #[test]
    fn probe_1_then_the_answer_passes() {
        let r = Mutex::new(Record::default());
        let n = Cell::new(0);
        assert!(matches!(attempt(&r, true, None, old(), &n), Err(Gated::OldFirmware { .. })));
        poll(&r);
        assert_eq!(run(&r, None, false, None), Ok(()));
        let asked = attempt(&r, false, None, old(), &n);
        println!("probe 1, done screen: {asked:?}");
        assert_eq!(asked, Err(Gated::VersionUnknown { needs: "2.0.1".into() }));
        assert_eq!(attempt(&r, false, Some("2.0.1"), old(), &n), Ok(Some(a())));
        assert_eq!(n.get(), 1, "only the first attempt reads");
    }

    #[test]
    fn probe_2_through_run_gate_then_the_answer_passes() {
        let r = Mutex::new(Record::default());
        let n = Cell::new(0);
        assert_eq!(run(&r, Some(old()), false, None), Ok(()));
        assert!(matches!(attempt(&r, false, None, old(), &n), Err(Gated::OldFirmware { .. })));
        poll(&r);
        assert_eq!(run(&r, None, false, None), Ok(()));
        let asked = attempt(&r, false, None, old(), &n);
        println!("probe 2, done screen: {asked:?}");
        assert_eq!(asked, Err(Gated::VersionUnknown { needs: "2.0.1".into() }));
        assert_eq!(attempt(&r, false, Some("2.0.1"), old(), &n), Ok(Some(a())));
        assert_eq!(n.get(), 0);
    }

    #[test]
    fn a_run_that_read_old_with_nothing_seen_after_refuses() {
        let r = Mutex::new(Record::default());
        let n = Cell::new(0);
        assert_eq!(run(&r, Some(old()), false, None), Ok(()));
        for answer in [None, Some("2.0.1")] {
            assert!(matches!(attempt(&r, false, answer, old(), &n), Err(Gated::OldFirmware { .. })), "{answer:?}");
        }
        assert_eq!(n.get(), 0);
    }

    /// The residual of forgetting at every poll: a run read Old, its eject
    /// didn't take, so the done screen's polls list the disk; the person
    /// ejects and unplugs, then Reinstall: asked rather than told Old
    #[test]
    fn an_old_read_seconds_ago_becomes_a_question_after_a_poll() {
        let r = Mutex::new(Record::default());
        let n = Cell::new(0);
        assert_eq!(run(&r, Some(old()), false, None), Ok(()));
        poll(&r);
        let got = attempt(&r, false, None, old(), &n);
        println!("Old, one poll, unplugged: {got:?}");
        assert!(matches!(got, Err(Gated::VersionUnknown { .. })));
    }

    /// Connected after a forgotten Old: always read again (no answer in hand)
    #[test]
    fn connected_after_a_forgotten_old_reads_again() {
        let r = Mutex::new(Record::default());
        let n = Cell::new(0);
        assert_eq!(run(&r, Some(old()), false, None), Ok(()));
        poll(&r);
        assert_eq!(attempt(&r, true, None, yes(), &n), Ok(Some(a())));
        assert_eq!(n.get(), 1);
    }

    /// The one way a forgotten Old passes on a word: an answer the window
    /// holds with `asked` set. The window only holds one right after a
    /// version_unknown question (err-continue's f.e.needs, dfu.confirmed in
    /// that same DFU screen), so this documents the record, not a path.
    #[test]
    fn a_held_answer_after_a_forgotten_old() {
        let r = Mutex::new(Record::default());
        let n = Cell::new(0);
        // asked once (Unknown), answered, passed
        assert!(matches!(attempt(&r, true, None, unknown(), &n), Err(Gated::VersionUnknown { .. })));
        assert_eq!(attempt(&r, true, Some("2.0.1"), unknown(), &n), Ok(Some(a())));
        // later a run reads Old: the earlier word is dropped
        assert_eq!(run(&r, Some(old()), false, None), Ok(()));
        poll(&r);
        let before = n.get();
        let got = attempt(&r, true, Some("2.0.1"), old(), &n);
        println!("held answer, connected, after a forgotten Old: {got:?}, reads {}", n.get() - before);
        // N-R4-2: the Old read cleared the question too, so the held answer
        // passes nothing; the attempt reads, and the iPod's own Old decides
        assert!(matches!(got, Err(Gated::OldFirmware { .. })), "{got:?}");
        assert_eq!(n.get() - before, 1);
    }
}
