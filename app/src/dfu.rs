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
use rw_core::classic::report;
use rw_core::eject::EjectOutcome;
use rw_core::model::Model;
use rw_core::source;
use rw_core::volume::DirVolume;
use serde::Serialize;
use std::sync::atomic::AtomicBool;
use std::sync::Mutex;
use std::time::{Duration, Instant};
use tauri::{AppHandle, Emitter};

/// When this window last saw a classic (main.rs's state)
pub(crate) static SEEN: Mutex<Option<Instant>> = Mutex::new(None);

/// A classic seen this long ago still counts for a session's start
const SEEN_FOR: Duration = Duration::from_secs(30 * 60);

pub(crate) fn saw_classic() {
    *SEEN.lock().unwrap_or_else(|p| p.into_inner()) = Some(Instant::now());
}

#[derive(Debug, Clone, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
enum Event {
    /// Linux: the system asks for the password for the rule now
    #[cfg_attr(not(target_os = "linux"), allow(dead_code))]
    Asking,
    /// The classic didn't eject: what holds it
    NotEjected { ejected: EjectOutcome },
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

/// One attempt, on its own thread; `stop` cancels it until the send
pub fn run(app: &AppHandle, src: Src, kind: Kind, stop: &AtomicBool) {
    let (bytes, sha) = match image(app, &src, kind, stop) {
        Ok(x) => x,
        Err(e) => return ended(app, dfu::Outcome::WrongImage, Some(&e), &[]),
    };
    // the classic still connected: ejected first, as the steps need
    if let Some(ipod) = crate::flow::classic::candidate() {
        saw_classic();
        let ej = rw_core::eject::eject(&ipod.disk);
        if ej != EjectOutcome::Ejected {
            return emit(app, Event::NotEjected { ejected: ej });
        }
    }
    let seen = SEEN.lock().unwrap_or_else(|p| p.into_inner()).is_some_and(|t| t.elapsed() < SEEN_FOR);
    if !seen {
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
