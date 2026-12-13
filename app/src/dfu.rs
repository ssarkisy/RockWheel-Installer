//! The classic's bootloader through the ROM's update mode (SPEC §3): its
//! image from the release's (or the folder's) files, on Linux the udev rule
//! asked for first, then one session (rw_core::classic::dfu), told to the
//! window as "dfu" events. The window shows the steps, counts the attempts
//! (at most three) and starts each. A classic still connected is ejected
//! first; a session takes a 1223 only once a classic was seen in this
//! window and has left (the nano 3G shows 1223 too).

use crate::flow::Src;
use rw_core::bootloaders::{classic_dfu, DfuKind};
use rw_core::classic::dfu::{self, Image, Kind, Progress, RealClock, SystemUsb, Timers};
use rw_core::classic::{describe, report, Gated, View};
use rw_core::eject::EjectOutcome;
use rw_core::model::Model;
use rw_core::source;
use rw_core::volume::DirVolume;
use serde::Serialize;
use std::sync::atomic::AtomicBool;
use std::sync::Mutex;
use std::time::{Duration, Instant};
use tauri::{AppHandle, Emitter};

/// The classic this window saw last (main.rs's state, a run, an attempt):
/// when, in which view, and what the version gate knows of it there
struct Sighting {
    at: Instant,
    view: View,
    /// Kept in memory only, to tell one iPod from another
    serial: Option<String>,
    /// Apple's version from its description, read in this window
    gate: Option<describe::Gate>,
    /// What the person read in Settings › About for the gate
    confirmed: Option<String>,
}

static SEEN: Mutex<Option<Sighting>> = Mutex::new(None);

/// A classic seen this long ago still counts for a session's start
const SEEN_FOR: Duration = Duration::from_secs(30 * 60);

fn seen() -> std::sync::MutexGuard<'static, Option<Sighting>> {
    SEEN.lock().unwrap_or_else(|p| p.into_inner())
}

/// A classic is connected in `view`; what the gate knew stays for the
/// same iPod
pub(crate) fn saw_classic(view: View, serial: Option<&str>) {
    let mut s = seen();
    let same = s.as_ref().is_some_and(|x| x.serial.as_deref() == serial);
    let (gate, confirmed) = match s.take() {
        Some(x) if same => (x.gate, x.confirmed),
        _ => (None, None),
    };
    *s = Some(Sighting { at: Instant::now(), view, serial: serial.map(str::to_string), gate, confirmed });
}

/// Apple's version, read from this iPod's description in Apple's disk mode
/// (gate(None) when the run read none), and what the person read for it
pub(crate) fn saw_gate(serial: Option<&str>, gate: describe::Gate, confirmed: Option<&str>) {
    if let Some(x) = seen().as_mut().filter(|x| x.serial.as_deref() == serial) {
        x.gate = Some(gate);
        x.confirmed = confirmed.map(str::to_string).or(x.confirmed.take());
    }
}

/// C7 amendment 16: before RockWheel's bootloader goes in, the version
/// gate where the classic is in Apple's disk mode, or was when last seen
/// (the done screen's button comes after the run's eject). A connected one
/// without a description read in this window is described now; one not
/// connected is asked about.
fn gate(app: &AppHandle, kind: Kind, confirmed: Option<&str>, hwnd: isize) -> Result<(), Gated> {
    if kind == Kind::Uninstall {
        return Ok(());
    }
    let now = crate::flow::classic::candidate().and_then(|i| Some((i.classic.clone()?, i)));
    if let Some((f, ipod)) = &now {
        let view = rw_core::classic::classify(f).view;
        saw_classic(view, f.serial.as_deref());
        let known = seen().as_ref().is_some_and(|x| x.gate.is_some());
        if view != View::Physical && !known {
            let g = crate::flow::classic::gate_now(app, ipod, hwnd);
            saw_gate(f.serial.as_deref(), g, None);
        }
    }
    let mut s = seen();
    let Some(x) = s.as_mut() else { return Ok(()) };
    let g = x.gate.clone().unwrap_or_else(|| describe::gate(None));
    let confirmed = confirmed.or(x.confirmed.as_deref()).map(str::to_string);
    rw_core::classic::dfu_gate(kind, x.view, &g, confirmed.as_deref())?;
    x.confirmed = confirmed;
    Ok(())
}

#[derive(Debug, Clone, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
enum Event {
    /// Linux: the system asks for the password for the rule now
    #[cfg_attr(not(target_os = "linux"), allow(dead_code))]
    Asking,
    /// The classic didn't eject: what holds it
    NotEjected { ejected: EjectOutcome },
    /// The version gate stopped it before anything was sent
    Gate(Gated),
    /// Watching: the steps can be followed
    Waiting,
    /// 1223 is there: let go
    Seen,
    Sending,
    /// Listen for the tones
    Sent,
    /// The iPod is restarting
    Left,
    Ended {
        outcome: &'static str,
        returned: Option<&'static str>,
        seconds: u64,
        /// Another attempt makes sense: the steps again
        retry: bool,
        /// For Copy Report, already scrubbed
        report: String,
    },
}

fn emit(app: &AppHandle, e: Event) {
    let _ = app.emit("dfu", e);
}

/// The image of `kind` from the run's files, checked: IM3, its size, one
/// the app's table pins
fn image(app: &AppHandle, src: &Src, kind: Kind, stop: &AtomicBool) -> Result<(Vec<u8>, String), String> {
    let cache = crate::cache_dir(app)?;
    let files = match src {
        Src::Release(tag) => source::fetch_release(&source::Http, &crate::origin(), tag, Model::Classic, &cache, stop, &mut |_| {}),
        Src::Folder(p) => source::from_folder(p, Model::Classic),
    }
    .map_err(|e| e.to_string())?;
    let path = match kind {
        Kind::Install => files.bootloader,
        Kind::Uninstall => files.uninstall,
    }
    .ok_or("the files have no image for this")?;
    let bytes = std::fs::read(&path).map_err(|e| e.to_string())?;
    let sha = rw_core::archive::sha256_bytes(&bytes);
    dfu::check_image(&bytes, &sha)?;
    let dk = match kind {
        Kind::Install => DfuKind::Install,
        Kind::Uninstall => DfuKind::Uninstall,
    };
    classic_dfu(dk, &sha).ok_or("the image isn't one this RockWheel sends")?;
    Ok((bytes, sha))
}

/// The report of an attempt: its marks, never the serial or a mount
fn report_of(outcome: &str, detail: Option<&str>, log: &[dfu::Mark]) -> String {
    rw_core::report::Report {
        installer: env!("CARGO_PKG_VERSION").into(),
        system: rw_core::report::system(),
        step: "dfu".into(),
        code: outcome.into(),
        error: detail.unwrap_or_default().into(),
        details: log.iter().map(|m| (format!("{} ms", m.ms), m.what.clone())).collect(),
    }
    .render(crate::flow::home().as_deref(), &[])
}

fn ended(app: &AppHandle, outcome: dfu::Outcome, detail: Option<&str>, log: &[dfu::Mark]) {
    let report = report_of(outcome.code(), detail, log);
    emit(app, Event::Ended { outcome: outcome.code(), returned: None, seconds: 0, retry: outcome.retry(), report });
}

/// One attempt, on its own thread; `stop` cancels it until the send.
/// `confirmed`: the Apple version the person read for the gate.
pub fn run(app: &AppHandle, src: Src, kind: Kind, confirmed: Option<&str>, hwnd: isize, stop: &AtomicBool) {
    if let Err(g) = gate(app, kind, confirmed, hwnd) {
        return emit(app, Event::Gate(g));
    }
    let (bytes, sha) = match image(app, &src, kind, stop) {
        Ok(x) => x,
        Err(e) => return ended(app, dfu::Outcome::WrongImage, Some(&e), &[]),
    };
    // the classic still connected: ejected first, as the steps need
    if let Some(ipod) = crate::flow::classic::candidate() {
        if let Some(f) = &ipod.classic {
            saw_classic(rw_core::classic::classify(f).view, f.serial.as_deref());
        }
        let ej = rw_core::eject::eject(&ipod.disk);
        if ej != EjectOutcome::Ejected {
            return emit(app, Event::NotEjected { ejected: ej });
        }
    }
    let recent = seen().as_ref().is_some_and(|x| x.at.elapsed() < SEEN_FOR);
    if !recent {
        return ended(app, dfu::Outcome::NoDevice, Some("no classic was seen in this window"), &[]);
    }
    #[cfg(target_os = "linux")]
    if !dfu::linux::rule_in_place() {
        emit(app, Event::Asking);
        if let Err(e) = dfu::linux::ensure_rule() {
            return ended(app, dfu::Outcome::Permission, Some(&format!("{e:?}")), &[]);
        }
    }
    let dk = match kind {
        Kind::Install => DfuKind::Install,
        Kind::Uninstall => DfuKind::Uninstall,
    };
    let mut names = report::Names(classic_dfu(dk, &sha));
    let data = dfu::with_trailer(&bytes);
    let mut usb = SystemUsb::new(Box::new(rw_core::classic::now));
    let mut clock = RealClock::new();
    let e = dfu::session(&mut usb, &mut clock, Timers::default(), Image { kind, data: &data }, true, &mut names, stop, &mut |p| {
        emit(
            app,
            match p {
                Progress::Waiting => Event::Waiting,
                Progress::Seen => Event::Seen,
                Progress::Sending => Event::Sending,
                Progress::Sent => Event::Sent,
                Progress::Left => Event::Left,
                Progress::DiskLeft => return,
            },
        )
    });
    // installed: the install's mark goes, the next connection is an update
    if let (dfu::Outcome::Installed, Some(m)) = (e.outcome, &e.mount) {
        let _ = rw_core::install::finish(&DirVolume::new(m));
    }
    let report = report_of(e.outcome.code(), e.detail.as_deref(), &e.log);
    emit(app, Event::Ended { outcome: e.outcome.code(), returned: e.returned.map(|v| v.name()), seconds: e.seconds, retry: e.outcome.retry(), report });
}

#[cfg(test)]
mod tests {
    use super::*;

    /// The window reads the gate's event as a run's failure: its code and
    /// versions beside the event's kind
    #[test]
    fn the_gate_s_event() {
        let old = Event::Gate(Gated::OldFirmware { has: "2.0".into(), needs: "2.0.1".into() });
        assert_eq!(serde_json::to_value(&old).unwrap(), serde_json::json!({ "kind": "gate", "code": "old_firmware", "has": "2.0", "needs": "2.0.1" }));
        let unknown = Event::Gate(Gated::VersionUnknown { needs: "2.0.1".into() });
        assert_eq!(serde_json::to_value(&unknown).unwrap(), serde_json::json!({ "kind": "gate", "code": "version_unknown", "needs": "2.0.1" }));
    }
}
