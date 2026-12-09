//! Options › Covers: what the card says of the iPod (rw_core::covers::
//! state), and Make Covers for its sideloaded songs, rw_core::covers run on
//! the one iPod connected, as a run of its own. No install and no bringing
//! of playlist folders meanwhile (the Running mutex), the Last.fm helper
//! held off its log as during an install, and Stop, which ends it with
//! nothing written. It tells the window by "covers" events.

use crate::{flow, BringingFolders, Done, Last, Running, VOLUME_READ};
use rw_core::covers::state::{self as covers_state_of, CoversState, Stamps};
use rw_core::covers::{self, Progress};
use rw_core::state::{Installed, IpodState};
use serde::Serialize;
use std::path::PathBuf;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};
use tauri::{AppHandle, Emitter, Manager, State};

/// The card's last reading of that disk's volume, with its watched files'
/// sizes and times then; and the Stop of a reading under way
#[derive(Default)]
pub(crate) struct CoversSeen {
    known: Mutex<Option<Known>>,
    reading: Reading,
}

/// The Stop of the reading under way, if one is
#[derive(Default)]
struct Reading(Mutex<Option<Arc<AtomicBool>>>);

impl Reading {
    fn slot(&self) -> std::sync::MutexGuard<'_, Option<Arc<AtomicBool>>> {
        self.0.lock().unwrap_or_else(|p| p.into_inner())
    }

    /// A reading's Stop, put in place before `busy` is asked: a run takes
    /// its slot first and then stops the reading (stop_reading()), so one
    /// that starts meanwhile is either seen here or stops this one. None,
    /// and nothing in place, while busy.
    fn begin(&self, busy: impl FnOnce() -> bool) -> Option<Arc<AtomicBool>> {
        let stop = Arc::new(AtomicBool::new(false));
        *self.slot() = Some(stop.clone());
        if busy() {
            self.end();
            return None;
        }
        Some(stop)
    }

    fn stop(&self) {
        if let Some(stop) = &*self.slot() {
            stop.store(true, Ordering::SeqCst);
        }
    }

    fn end(&self) {
        *self.slot() = None;
    }
}

/// The reading's Stop taken away however the reading ends
struct Ended<'a>(&'a Reading);

impl Drop for Ended<'_> {
    fn drop(&mut self) {
        self.0.end();
    }
}

#[derive(Clone)]
struct Known {
    disk: String,
    mount: PathBuf,
    stamps: Stamps,
    /// None: that reading failed, and isn't tried again while the files
    /// stay as they were
    state: Option<CoversState>,
    /// the files as the last poll found them, changed since the reading: it
    /// is read again once they stay so for a poll, as a sync writes them for
    /// minutes
    settling: Option<Stamps>,
}

/// The card's last reading of that disk's volume, if it was read whole: the
/// damaged files' report takes its pictures and its walk's songs (logs.rs)
pub(crate) fn last_reading(app: &AppHandle, disk: &str, mount: &std::path::Path) -> Option<CoversState> {
    let seen = app.try_state::<CoversSeen>()?;
    let known = seen.known.lock().unwrap_or_else(|p| p.into_inner());
    known.as_ref().filter(|k| k.disk == disk && k.mount == mount).and_then(|k| k.state.clone())
}

/// A reading under way stops at its next file or folder: an install, Make
/// Covers, Bring Over or an eject is starting. Its last reading stays.
pub(crate) fn stop_reading(app: &AppHandle) {
    if let Some(seen) = app.try_state::<CoversSeen>() {
        seen.reading.stop();
    }
}

/// What Options' Covers card says of the one iPod with RockWheel the main
/// screen shows, None for none or for a volume that couldn't be read whole.
/// The last reading while the watched files stay as they were, a failed one
/// too; read again once they have changed and then stayed so for a poll (a
/// sync), or at once when `fresh` (another iPod, after Make Covers, the
/// window come to the front: songs copied meanwhile). None is started during
/// an install, Make Covers, Bring Over or an eject, which stop one under way
/// (stop_reading()): the last reading of that disk then. One read of the
/// volume at a time, the window's (VOLUME_READ), which an eject waits for.
#[tauri::command]
pub(crate) async fn covers_state(app: AppHandle, fresh: bool) -> Result<Option<CoversState>, String> {
    let target = {
        let last = app.state::<Last>();
        let seen = last.0.lock().unwrap_or_else(|p| p.into_inner());
        match seen.as_ref().map(|s| &s.state) {
            Some(IpodState::One { ipod, installed: Installed::RockWheel { .. } | Installed::Unfinished { .. } }) => {
                ipod.mount_point.clone().map(|m| (ipod.disk.clone(), m))
            }
            _ => None,
        }
    };
    let Some((disk, mount)) = target else { return Ok(None) };
    tauri::async_runtime::spawn_blocking(move || {
        let _one = VOLUME_READ.lock().unwrap_or_else(|p| p.into_inner());
        let seen = app.state::<CoversSeen>();
        let lock = || seen.known.lock().unwrap_or_else(|p| p.into_inner());
        let cached = lock().clone().filter(|k| k.disk == disk && k.mount == mount);
        let busy = || {
            app.state::<Running>().0.lock().unwrap_or_else(|p| p.into_inner()).is_some()
                || app.state::<BringingFolders>().0.load(Ordering::SeqCst)
        };
        let Some(stop) = seen.reading.begin(busy) else {
            return cached.and_then(|k| k.state);
        };
        let _ended = Ended(&seen.reading);
        let Ok(stamps) = covers_state_of::stamps(&mount) else {
            *lock() = None;
            return None;
        };
        if let Some(k) = cached.as_ref().filter(|_| !fresh) {
            if k.stamps == stamps {
                return k.state.clone();
            }
            if k.settling.as_ref() != Some(&stamps) {
                *lock() = Some(Known { settling: Some(stamps), ..k.clone() });
                return k.state.clone();
            }
        }
        let read = covers_state_of::read(&mount, &stop);
        // stopped for a run: the last reading stays, and the next poll after
        // it reads again if the files changed
        if stop.load(Ordering::SeqCst) {
            return cached.and_then(|k| k.state);
        }
        let state = read.ok();
        *lock() = Some(Known { disk, mount, stamps, state: state.clone(), settling: None });
        state
    })
    .await
    .map_err(|e| e.to_string())
}

/// The covers run's own Stop flag while it runs: Stop stops it and nothing
/// else (an install keeps Running's)
#[derive(Default)]
pub(crate) struct CoversStop(Mutex<Option<Arc<AtomicBool>>>);

/// What the window is told
#[derive(Debug, Clone, Serialize, PartialEq, Eq)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub(crate) enum CoversEvent {
    Progress(Progress),
    /// written: `made` pictures; `left_out` didn't fit, `clashing` were left
    /// out as another has their size and ends, `undecodable` couldn't be
    /// read here
    Done { made: usize, left_out: usize, clashing: usize, undecodable: usize },
    /// nothing to make: no sideloaded song (`songs` 0), none with
    /// a picture, or the iPod has them all already, the rest left out or
    /// unreadable
    Nothing { songs: usize, with_picture: usize, known: usize, clashing: usize, undecodable: usize },
    /// no room on the iPod for any: nothing written
    NoRoom,
    Stopped,
    Failed { code: String, detail: String },
}

fn failed(code: &str, detail: impl Into<String>) -> CoversEvent {
    CoversEvent::Failed { code: code.into(), detail: detail.into() }
}

#[tauri::command]
pub(crate) fn start_covers(
    app: AppHandle,
    running: State<'_, Running>,
    bringing: State<'_, BringingFolders>,
    mine: State<'_, CoversStop>,
) -> Result<(), String> {
    let stop = Arc::new(AtomicBool::new(false));
    {
        let mut r = running.0.lock().unwrap();
        if r.is_some() {
            return Err("already running".into());
        }
        if bringing.0.load(Ordering::SeqCst) {
            return Err("playlist folders are being brought over".into());
        }
        *r = Some(stop.clone());
        *mine.0.lock().unwrap() = Some(stop.clone());
    }
    stop_reading(&app);
    std::thread::spawn(move || {
        let end = {
            // the run's end however it ends: no run, the volume read again
            let _done = Done(app.clone());
            let _mine = Forget(app.clone());
            // the Last.fm helper doesn't send while the iPod is being written
            let _lastfm = rw_agent::files::data_dir().map(|d| rw_agent::files::hold_runs(&d));
            make(&stop, &mut |p| {
                let _ = app.emit("covers", CoversEvent::Progress(p));
            })
        };
        // told once the run's slot is free, so that the window's reading of
        // what the iPod has now isn't refused as during the run
        let _ = app.emit("covers", end);
    });
    Ok(())
}

/// At the run's end: its Stop flag gone
struct Forget(AppHandle);

impl Drop for Forget {
    fn drop(&mut self) {
        if let Some(m) = self.0.try_state::<CoversStop>() {
            *m.0.lock().unwrap_or_else(|p| p.into_inner()) = None;
        }
    }
}

/// Stop, of the covers run only: nothing is written then
#[tauri::command]
pub(crate) fn stop_covers(mine: State<'_, CoversStop>) {
    if let Some(stop) = &*mine.0.lock().unwrap() {
        stop.store(true, Ordering::SeqCst);
    }
}

/// The run, its progress to `tell` a few times a second at most
fn make(stop: &AtomicBool, tell: &mut dyn FnMut(Progress)) -> CoversEvent {
    let ipod = match flow::one_ipod() {
        Ok(i) => i,
        Err(flow::Stop::Failed { code, detail, .. }) => return failed(&code, detail),
        Err(_) => return failed("generic", "the iPod couldn't be found"),
    };
    let Some(mount) = ipod.mount_point.clone() else {
        return failed("no_volume", "the iPod's music volume isn't mounted");
    };
    let opts = covers::Options { dry_run: false, maker: format!("RockWheel {}", env!("CARGO_PKG_VERSION")), free_bytes: None };
    let mut last: Option<(Instant, std::mem::Discriminant<Progress>)> = None;
    let res = covers::run_with(&mount, &opts, stop, &mut |p| {
        let now = Instant::now();
        let kind = std::mem::discriminant(&p);
        // a new phase, and a phase's last count, always
        let complete = matches!(p, Progress::Reading { done, total } | Progress::Making { done, total } if done == total);
        if complete || last.is_none_or(|(t, k)| k != kind || now.duration_since(t) >= Duration::from_millis(100)) {
            last = Some((now, kind));
            tell(p);
        }
    });
    end_of(res, &mount.to_string_lossy())
}

/// The run's result as the window is told it, `mount` kept out of details
fn end_of(res: Result<covers::Report, covers::Error>, mount: &str) -> CoversEvent {
    match res {
        Ok(r) if r.written => CoversEvent::Done { made: r.made, left_out: r.left_out, clashing: r.clashing, undecodable: r.undecodable },
        Ok(r) if r.none_because.as_deref() == Some(covers::NO_ROOM) => CoversEvent::NoRoom,
        Ok(r) => CoversEvent::Nothing {
            songs: r.songs,
            with_picture: r.with_picture,
            known: r.known,
            clashing: r.clashing,
            undecodable: r.undecodable,
        },
        Err(covers::Error::Stopped) => CoversEvent::Stopped,
        Err(covers::Error::NoRockWheel) => failed("no_rockwheel", "no RockWheel firmware on the iPod"),
        Err(covers::Error::Older) => failed("older", "this RockWheel doesn't take covers from the computer"),
        Err(e @ covers::Error::OtherModel(_)) => failed("other_model", e.to_string()),
        Err(covers::Error::Read(e)) => failed(io_code("read", &e, rw_core::report::macos_major()), scrubbed(&e, mount)),
        Err(covers::Error::Write(e)) => failed(io_code("write", &e, rw_core::report::macos_major()), scrubbed(&e, mount)),
    }
}

/// A failed read's or write's code: on a Mac, a refusal is macOS's privacy
/// settings not letting RockWheel at removable volumes, whose pane is
/// named as the system (`major`) names it
fn io_code(code: &'static str, e: &std::io::Error, major: Option<u32>) -> &'static str {
    if cfg!(target_os = "macos") && e.kind() == std::io::ErrorKind::PermissionDenied {
        if major.is_some_and(|m| m < 13) { "not_allowed_old" } else { "not_allowed" }
    } else {
        code
    }
}

fn scrubbed(e: &std::io::Error, mount: &str) -> String {
    rw_core::report::scrub(&e.to_string(), None, &[mount.to_string()])
}

#[cfg(test)]
mod tests {
    use super::*;

    fn report(f: impl FnOnce(&mut covers::Report)) -> covers::Report {
        let mut r = covers::Report::default();
        f(&mut r);
        r
    }

    #[test]
    fn each_end_as_the_window_is_told_it() {
        let done = report(|r| {
            r.written = true;
            r.made = 9;
            r.left_out = 2;
            r.clashing = 1;
        });
        assert_eq!(end_of(Ok(done), "/Volumes/IPOD"), CoversEvent::Done { made: 9, left_out: 2, clashing: 1, undecodable: 0 });
        let room = report(|r| r.none_because = Some(covers::NO_ROOM.into()));
        assert_eq!(end_of(Ok(room), "/Volumes/IPOD"), CoversEvent::NoRoom);
        let nothing = report(|r| {
            r.none_because = Some(covers::NOTHING.into());
            r.songs = 3;
            r.with_picture = 2;
            r.known = 1;
            r.undecodable = 1;
        });
        assert_eq!(
            end_of(Ok(nothing), "/Volumes/IPOD"),
            CoversEvent::Nothing { songs: 3, with_picture: 2, known: 1, clashing: 0, undecodable: 1 }
        );
        assert_eq!(end_of(Err(covers::Error::Stopped), "/Volumes/IPOD"), CoversEvent::Stopped);
        assert_eq!(end_of(Err(covers::Error::Older), "/Volumes/IPOD"), failed("older", "this RockWheel doesn't take covers from the computer"));
        // the mount point isn't in a detail that goes into a report
        let io = std::io::Error::other("writing /Volumes/IPOD/.rockbox/covers_inbox.tmp failed");
        let CoversEvent::Failed { code, detail } = end_of(Err(covers::Error::Write(io)), "/Volumes/IPOD") else { panic!() };
        assert_eq!(code, "write");
        assert!(!detail.contains("/Volumes/IPOD"), "{detail}");
        let io = std::io::Error::new(std::io::ErrorKind::UnexpectedEof, "gone");
        assert!(matches!(end_of(Err(covers::Error::Read(io)), "/Volumes/IPOD"), CoversEvent::Failed { code, .. } if code == "read"));
    }

    /// Review of part B, X3: a refusal on a Mac is its privacy settings,
    /// with the pane as that macOS names it; elsewhere a read or write error
    #[test]
    fn a_refusal_is_the_privacy_settings_on_a_mac() {
        let denied = std::io::Error::from(std::io::ErrorKind::PermissionDenied);
        let other = std::io::Error::other("i/o");
        let (now, old) = if cfg!(target_os = "macos") { ("not_allowed", "not_allowed_old") } else { ("read", "read") };
        assert_eq!(io_code("read", &denied, Some(15)), now);
        assert_eq!(io_code("read", &denied, None), now);
        assert_eq!(io_code("read", &denied, Some(12)), old);
        assert_eq!(io_code("read", &other, Some(12)), "read");
        assert_eq!(io_code("write", &other, Some(15)), "write");
    }

    /// Review 1, R1: a run that starts while a reading begins either is
    /// seen by it or stops it; a reading doesn't start while one runs
    #[test]
    fn a_run_starting_as_a_reading_begins_stops_it() {
        let r = Reading::default();
        // busy: no reading, and no Stop left in place
        assert!(r.begin(|| true).is_none());
        assert!(r.slot().is_none());
        // a run taking its slot right after the busy check stops the reading
        let stop = r.begin(|| false).unwrap();
        assert!(!stop.load(Ordering::SeqCst));
        r.stop();
        assert!(stop.load(Ordering::SeqCst));
        r.end();
        // a run taking its slot while busy is being asked: its stop_reading()
        // comes after, and finds this reading's Stop in place
        let stop = r.begin(|| {
            r.stop();
            false
        });
        assert!(stop.is_some_and(|s| s.load(Ordering::SeqCst)));
        r.end();
        // ended: a later run's stop touches nothing
        let stop = r.begin(|| false).unwrap();
        drop(Ended(&r));
        r.stop();
        assert!(!stop.load(Ordering::SeqCst));
    }

    #[test]
    fn progress_as_the_window_reads_it() {
        let p = serde_json::to_value(CoversEvent::Progress(Progress::Making { done: 3, total: 10 })).unwrap();
        assert_eq!(p, serde_json::json!({ "kind": "progress", "phase": "making", "done": 3, "total": 10 }));
        let w = serde_json::to_value(CoversEvent::Progress(Progress::Writing)).unwrap();
        assert_eq!(w, serde_json::json!({ "kind": "progress", "phase": "writing" }));
        let d = serde_json::to_value(CoversEvent::Done { made: 1, left_out: 0, clashing: 0, undecodable: 2 }).unwrap();
        assert_eq!(d, serde_json::json!({ "kind": "done", "made": 1, "left_out": 0, "clashing": 0, "undecodable": 2 }));
    }
}
