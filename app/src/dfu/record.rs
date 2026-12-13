//! What the window knows of the classic it saw last (main.rs's state, a
//! run, an attempt), for the version gate before a DFU (C7 amendment 16).
//! It is held to that one iPod: what was learnt of one never gates another,
//! and an answer the person gave applies only to the iPod it was asked
//! about. A verdict that passes stands, since Apple's software only moves
//! forward through Finder or iTunes; any other is read again whenever the
//! iPod is connected, and stands only while it isn't (the done screen,
//! after the run's eject).

use rw_core::classic::dfu::Kind;
use rw_core::classic::{classify, describe, dfu_gate, gate_passes, Gated, View};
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

#[derive(Default)]
pub(crate) struct Record(Option<Sighting>);

pub(crate) static RECORD: Mutex<Record> = Mutex::new(Record(None));

pub(crate) fn record() -> MutexGuard<'static, Record> {
    lock(&RECORD)
}

fn lock(r: &Mutex<Record>) -> MutexGuard<'_, Record> {
    r.lock().unwrap_or_else(|p| p.into_inner())
}

/// A classic connected in `view`
pub(crate) fn saw(view: View, ipod: &IpodDisk) {
    record().saw(Instant::now(), view, Id::of(ipod));
}

impl Record {
    /// What was known stays for the same iPod only
    pub(crate) fn saw(&mut self, at: Instant, view: View, id: Id) {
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
            x.gate = Some(gate);
            x.asked |= asked;
            if let Some(c) = confirmed {
                x.confirmed = Some(c.to_string());
            }
        }
    }

    /// Before an install DFU on the classic connected `now`: whether its
    /// description is to be read again
    fn wants_read(&mut self, at: Instant, kind: Kind, now: Option<&(View, Id)>, answer: Option<&str>) -> bool {
        let Some((view, id)) = now else { return false };
        self.saw(at, *view, id.clone());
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
            self.saw(at, view, id);
        }
        let Some(x) = self.0.as_mut() else { return Ok(None) };
        if let Some(g) = read {
            x.gate = Some(g);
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
