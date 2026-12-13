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
