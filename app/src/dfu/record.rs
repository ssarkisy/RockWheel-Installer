//! What the window knows of the classic it saw last (main.rs's state, a
//! run, an attempt), for the version gate before a DFU (C7 amendment 16).
//! It is held to that one iPod: what was learnt of one never gates another,
//! and an answer the person gave applies only to the iPod it was asked
//! about. A verdict that passes stands, since Apple's software only moves
//! forward through Finder or iTunes; any other is read again whenever the
//! iPod is connected. An Old one stands only until the window sees the
//! iPod again (main.rs, a run), since Finder may have updated it meanwhile:
//! then its version is forgotten, and the gate asks unless it reads.

use rw_core::classic::dfu::Kind;
use rw_core::classic::{classify, describe, dfu_gate, gate_passes, Gated, View};
use describe::Verdict;
use rw_core::state::IpodDisk;
use std::collections::hash_map::RandomState;
use std::hash::BuildHasher;
use std::sync::{Mutex, MutexGuard, OnceLock};
use std::time::Instant;

/// Which iPod: its USB serial (Apple's FireWire GUID), or without one its
/// disk's name, which holds only while it stays connected. In memory only.
#[derive(Debug, Clone, PartialEq, Eq, Hash)]
pub(crate) enum Id {
    Serial(String),
    Disk(String),
}

impl Id {
    pub(crate) fn of(ipod: &IpodDisk) -> Id {
        match ipod.classic.as_ref().and_then(|f| f.serial.as_deref()) {
            Some(s) => Id::Serial(s.to_ascii_uppercase()),
            None => Id::Disk(ipod.disk.clone()),
        }
    }

    /// Any iPod's: a classic's as of() has it; another's by its USB serial
    /// where this system lists it without opening anything (the Mac's I/O
    /// Registry), else its disk's name
    pub(crate) fn of_any(ipod: &IpodDisk) -> Id {
        if ipod.classic.is_some() {
            return Id::of(ipod);
        }
        #[cfg(target_os = "macos")]
        if let Some(s) = rw_core::discover::mac::iokit::usb(&ipod.disk).and_then(|u| u.serial) {
            return Id::Serial(s.to_ascii_uppercase());
        }
        Id::Disk(ipod.disk.clone())
    }

    pub(crate) fn serial(&self) -> Option<&str> {
        match self {
            Id::Serial(s) => Some(s),
            Id::Disk(_) => None,
        }
    }

    /// A name the window can hold for it: the same for the same iPod in
    /// this process, and nothing of the serial
    pub(crate) fn token(&self) -> String {
        static KEYS: OnceLock<RandomState> = OnceLock::new();
        format!("{:016x}", KEYS.get_or_init(RandomState::new).hash_one(self))
    }
}

struct Sighting {
    at: Instant,
    view: View,
    id: Id,
    /// Apple's version from this iPod's description, read in this window
    gate: Option<describe::Gate>,
    /// The person was asked for the version this iPod's gate needs
    asked: bool,
    /// What they read in Settings › About, answering that
    confirmed: Option<String>,
}

impl Sighting {
    /// A description's verdict, read now: an Old one refutes what the
    /// person said before, and the question it answered (their word never
    /// passes an Old version; a later question asks again)
    fn store(&mut self, g: describe::Gate) {
        if g.ok == Verdict::Old {
            (self.confirmed, self.asked) = (None, false);
        }
        self.gate = Some(g);
    }
}

#[derive(Default)]
pub(crate) struct Record(Option<Sighting>);

pub(crate) static RECORD: Mutex<Record> = Mutex::new(Record(None));

pub(crate) fn record() -> MutexGuard<'static, Record> {
    lock(&RECORD)
}

fn lock(r: &Mutex<Record>) -> MutexGuard<'_, Record> {
    r.lock().unwrap_or_else(|p| p.into_inner())
}

/// A classic connected in `view`, as main.rs's state or a run sees it
pub(crate) fn saw(view: View, ipod: &IpodDisk) {
    record().saw(Instant::now(), view, Id::of(ipod));
}

impl Record {
    /// The window sees the classic (main.rs's state, a run's start): what
    /// was known stays for the same iPod only, and an Old version is
    /// forgotten, its generation kept, since Finder may have updated it
    pub(crate) fn saw(&mut self, at: Instant, view: View, id: Id) {
        self.register(at, view, id);
        if let Some(g) = self.0.as_mut().and_then(|x| x.gate.as_mut()).filter(|g| g.ok == Verdict::Old) {
            (g.version, g.ok) = (None, Verdict::Unknown);
        }
    }

    /// An attempt's own sighting, between its question and the answer:
    /// nothing forgotten, so that the answer meets the gate it was asked by
    fn register(&mut self, at: Instant, view: View, id: Id) {
        match &mut self.0 {
            Some(x) if x.id == id => {
                x.at = at;
                x.view = view;
            }
            s => *s = Some(Sighting { at, view, id, gate: None, asked: false, confirmed: None }),
        }
    }

    /// When a classic was last seen
    pub(crate) fn last_seen(&self) -> Option<Instant> {
        self.0.as_ref().map(|x| x.at)
    }

    /// The version the person gave for `id`: `answer`, if they were asked
    /// about this iPod, else what they gave it before
    pub(crate) fn answer(&self, id: &Id, answer: Option<&str>) -> Option<String> {
        let x = self.0.as_ref().filter(|x| &x.id == id)?;
        answer.filter(|_| x.asked).map(str::to_string).or_else(|| x.confirmed.clone())
    }

    /// What a run learnt of `id`'s gate: the description's verdict, that
    /// the person was asked, and the answer it passed with
    pub(crate) fn learned(&mut self, id: &Id, gate: describe::Gate, asked: bool, confirmed: Option<&str>) {
        if let Some(x) = self.0.as_mut().filter(|x| &x.id == id) {
            x.store(gate);
            x.asked |= asked;
            if let Some(c) = confirmed {
                x.confirmed = Some(c.to_string());
            }
        }
    }

    /// A run's gate in Apple's disk mode (flow::classic), after its saw:
    /// `g` is its description's verdict (gate(None) when `read` is false);
    /// a first install is stopped by it. What the run read is learnt, for
    /// the DFU after Done; a run that read nothing leaves the record as its
    /// sighting left it.
    pub(crate) fn run_gate(&mut self, id: &Id, g: describe::Gate, read: bool, first: bool, answer: Option<&str>) -> Result<(), Gated> {
        let answer = self.answer(id, answer);
        let verdict = if first { gate_passes(&g, answer.as_deref()) } else { Ok(()) };
        if read || first {
            let asked = matches!(verdict, Err(Gated::VersionUnknown { .. }));
            // the answer is recorded only where this gate took it
            self.learned(id, g, asked, answer.as_deref().filter(|_| first && verdict.is_ok()));
        }
        verdict
    }

    /// Before an install DFU on the classic connected `now`: whether its
    /// description is to be read again
    fn wants_read(&mut self, at: Instant, kind: Kind, now: Option<&(View, Id)>, answer: Option<&str>) -> bool {
        let Some((view, id)) = now else { return false };
        self.register(at, *view, id.clone());
        if kind == Kind::Uninstall || *view == View::Physical {
            return false;
        }
        let answer = self.answer(id, answer);
        !self.0.as_ref().and_then(|x| x.gate.as_ref()).is_some_and(|g| gate_passes(g, answer.as_deref()).is_ok())
    }

    /// The gate's verdict for an attempt, and the iPod the attempt is held
    /// to. `read`: the connected classic's description, as wants_read asked.
    fn decide(&mut self, at: Instant, kind: Kind, now: Option<(View, Id)>, read: Option<describe::Gate>, answer: Option<&str>) -> Result<Option<Id>, Gated> {
        // again: the window may have seen another iPod while this one was read
        if let Some((view, id)) = now {
            self.register(at, view, id);
        }
        let Some(x) = self.0.as_mut() else { return Ok(None) };
        if let Some(g) = read {
            x.store(g);
        }
        if kind == Kind::Uninstall {
            return Ok(Some(x.id.clone()));
        }
        let answer = answer.filter(|_| x.asked).map(str::to_string).or_else(|| x.confirmed.clone());
        let g = x.gate.clone().unwrap_or_else(|| describe::gate(None));
        match dfu_gate(kind, x.view, &g, answer.as_deref()) {
            Ok(()) => {
                x.confirmed = answer;
                Ok(Some(x.id.clone()))
            }
            Err(e) => {
                x.asked |= matches!(e, Gated::VersionUnknown { .. });
                Err(e)
            }
        }
    }
}

/// The version gate for an attempt (C7 amendment 16) on the classic
/// connected `now`, if any; `read` reads its description, between the
/// record's two steps, so that no prompt holds the record
pub(crate) fn gate_with(
    record: &Mutex<Record>,
    kind: Kind,
    now: Option<&IpodDisk>,
    answer: Option<&str>,
    read: impl FnOnce(&IpodDisk) -> describe::Gate,
) -> Result<Option<Id>, Gated> {
    let seen = now.and_then(|i| Some((classify(i.classic.as_ref()?).view, Id::of(i))));
    gate_on(record, Instant::now(), kind, seen, answer, || now.map_or_else(|| describe::gate(None), read))
}

/// gate_with, on the connected classic's view and Id
fn gate_on(record: &Mutex<Record>, at: Instant, kind: Kind, now: Option<(View, Id)>, answer: Option<&str>, read: impl FnOnce() -> describe::Gate) -> Result<Option<Id>, Gated> {
    let wants = lock(record).wants_read(at, kind, now.as_ref(), answer);
    let read = wants.then(read);
    lock(record).decide(at, kind, now, read, answer)
}

#[cfg(test)]
mod tests;
