//! The classic's bootloader through the ROM's update mode (SPEC §3): its
//! image from the release's (or the folder's) files, on Linux the udev rule
//! asked for first, then one session (rw_core::classic::dfu), told to the
//! window as "dfu" events. The window shows the steps, counts the attempts
//! (at most three) and starts each. A classic still connected is ejected
//! first; a session takes a 1223 only once a classic was seen in this
//! window and has left (the nano 3G shows 1223 too).

use crate::flow::Src;
use rw_core::bootloaders::{classic_dfu, DfuKind};
use rw_core::classic::dfu::{self, Image, Kind, Progress, RealClock, SystemUsb, Target, Timers};
use rw_core::classic::{report, Gated};
use rw_core::state::IpodDisk;
use rw_core::eject::EjectOutcome;
use rw_core::model::Model;
use rw_core::source;
use rw_core::volume::DirVolume;
use serde::Serialize;
use std::sync::atomic::AtomicBool;
use std::time::Duration;
use tauri::{AppHandle, Emitter};

pub(crate) mod record;

/// A classic seen this long ago still counts for a session's start
const SEEN_FOR: Duration = Duration::from_secs(30 * 60);

/// C7 amendment 16: before RockWheel's bootloader goes in, the version
/// gate where the classic is in Apple's disk mode, or was when last seen
/// (the done screen's button comes after the run's eject); `now`: the
/// classic connected. The iPod the attempt is held to, or none seen.
fn gate(app: &AppHandle, kind: Kind, answer: Option<&str>, hwnd: isize, now: Option<&IpodDisk>) -> Result<Option<record::Id>, Gated> {
    record::gate_with(&record::RECORD, kind, now, answer, |i| crate::flow::classic::gate_now(app, i, hwnd))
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
    let mut ours = match gate(app, kind, confirmed, hwnd, crate::flow::classic::candidate().as_ref()) {
        Ok(id) => id,
        Err(g) => return emit(app, Event::Gate(g)),
    };
    let (bytes, sha) = match image(app, &src, kind, stop) {
        Ok(x) => x,
        Err(e) => return ended(app, dfu::Outcome::WrongImage, Some(&e), &[]),
    };
    // the classic still connected: ejected first, as the steps need; one
    // the gate didn't pass (connected since) passes it first
    if let Some(ipod) = crate::flow::classic::candidate() {
        if ours.as_ref() != Some(&record::Id::of(&ipod)) {
            ours = match gate(app, kind, confirmed, hwnd, Some(&ipod)) {
                Ok(id) => id,
                Err(g) => return emit(app, Event::Gate(g)),
            };
        }
        let ej = rw_core::eject::eject(&ipod.disk);
        if ej != EjectOutcome::Ejected {
            return emit(app, Event::NotEjected { ejected: ej });
        }
    }
    let recent = record::record().last_seen().is_some_and(|at| at.elapsed() < SEEN_FOR);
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
    // held to the classic the gate passed, where it has a serial
    let target = Target { left: true, serial: ours.as_ref().and_then(record::Id::serial) };
    let e = dfu::session(&mut usb, &mut clock, Timers::default(), Image { kind, data: &data }, target, &mut names, stop, &mut |p| {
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
