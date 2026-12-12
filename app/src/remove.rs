//! "Remove RockWheel…" on an iPod Video or photo: the bootloader comes out
//! of the firmware partition (rw_core::bootwrite::remove: one sector, read
//! back, the old bytes put back on a difference), and Apple's firmware alone
//! starts again. The volume's files stay. Mac: authopen's password, the
//! volumes unmounted for the write; where macOS refuses authopen the disk,
//! the helper as root. Windows: the helper with UAC. Linux: udisks2. Then
//! the iPod is ejected. The classic's removal is the DFU's uninstall
//! (crate::dfu).

use rw_core::eject::EjectOutcome;
use rw_core::state::IpodDisk;
use serde::Serialize;
use std::path::Path;
use tauri::{AppHandle, Emitter};

#[cfg(target_os = "macos")]
const PROMPT_REMOVE: &str = "RockWheel wants to remove its bootloader from your iPod’s disk.";

/// How a removal ended, for the window
#[derive(Debug, Clone, Serialize)]
struct Ended {
    /// removed; cancelled; nothing (no bootloader to remove, nothing
    /// written); unchanged (the write failed, the disk as it was); damaged;
    /// unmount (in use: `by`); not_allowed; no_password; failed
    outcome: &'static str,
    detail: String,
    by: Option<String>,
    ejected: Option<EjectOutcome>,
    report: String,
}

struct End {
    outcome: &'static str,
    detail: String,
    by: Option<String>,
}

impl End {
    fn of(outcome: &'static str, detail: impl Into<String>) -> End {
        End { outcome, detail: detail.into(), by: None }
    }
}

#[cfg(any(target_os = "macos", target_os = "linux"))]
fn of_error(e: rw_core::bootwrite::remove::RemoveError) -> End {
    use rw_core::bootwrite::remove::RemoveError;
    match &e {
        RemoveError::Refused(_) => End::of("nothing", e.to_string()),
        RemoveError::Unchanged(_) => End::of("unchanged", e.to_string()),
        RemoveError::Damaged(_) => End::of("damaged", e.to_string()),
    }
}

/// The removal on the one iPod, on its own thread
pub fn run(app: &AppHandle, cache: &Path, hwnd: isize) {
    let _ = (cache, hwnd);
    let mut details = Vec::new();
    // RW_DEV_VOLUME's folder has no disk
    let found = if crate::dev_volume().is_some() { Err("RW_DEV_VOLUME is set: there is no disk".to_string()) } else { crate::find_ipods() };
    let end = match found.as_deref() {
        Err(e) => End::of("failed", e.clone()),
        Ok([ipod]) if ipod.classic.is_some() => End::of("failed", "a classic's bootloader comes out through its update mode"),
        Ok([ipod]) => {
            #[cfg(target_os = "macos")]
            let end = mac::remove(ipod, cache, &mut details);
            #[cfg(windows)]
            let end = by_helper(ipod, cache, hwnd, &mut details);
            #[cfg(target_os = "linux")]
            let end = linux::remove(ipod, &mut details);
            let ejected = (end.outcome == "removed").then(|| rw_core::eject::eject(&ipod.disk));
            return told(app, end, ejected, &details, ipod);
        }
        Ok([]) => End::of("failed", "no iPod connected"),
        Ok(_) => End::of("failed", "more than one iPod is connected"),
    };
    let _ = app.emit("remove", Ended { outcome: end.outcome, detail: end.detail.clone(), by: None, ejected: None, report: report_of(&end, &details, &[]) });
}

fn told(app: &AppHandle, end: End, ejected: Option<EjectOutcome>, details: &[(String, String)], ipod: &IpodDisk) {
    let private: Vec<String> = ipod.mount_point.iter().map(|m| m.display().to_string()).collect();
    let report = report_of(&end, details, &private);
    let detail = rw_core::report::scrub(&end.detail, crate::flow::home().as_deref(), &private);
    let _ = app.emit("remove", Ended { outcome: end.outcome, detail, by: end.by, ejected, report });
}

fn report_of(end: &End, details: &[(String, String)], private: &[String]) -> String {
    rw_core::report::Report {
        installer: env!("CARGO_PKG_VERSION").into(),
        system: rw_core::report::system(),
        step: "remove".into(),
        code: end.outcome.into(),
        error: end.detail.clone(),
        details: details.to_vec(),
    }
    .render(crate::flow::home().as_deref(), private)
}

/// The helper's remove-bootloader, elevated: its outcome from its report
#[cfg(not(target_os = "linux"))]
fn by_helper(ipod: &IpodDisk, cache: &Path, hwnd: isize, details: &mut Vec<(String, String)>) -> End {
    use rw_core::inspect::{Report, RESULT_FILE};
    let helper = match crate::elevate::helper_path() {
        Ok(h) => h,
        Err(e) => return End::of("failed", e),
    };
    let run = match crate::elevate::RunDir::create(cache) {
        Ok(r) => r,
        Err(e) => return End::of("failed", e.to_string()),
    };
    let outcome = crate::elevate::run_elevated(&helper, run.path(), &["remove-bootloader", &ipod.disk], hwnd);
    if matches!(outcome, crate::elevate::Outcome::Cancelled) {
        return End::of("cancelled", "");
    }
    let report: Option<Report> = std::fs::read_to_string(run.path().join(RESULT_FILE)).ok().and_then(|j| serde_json::from_str(&j).ok());
    let Some(r) = report else {
        return End::of("failed", format!("the helper ended without a report ({})", crate::prepare::describe(&outcome)));
    };
    if let Some(why) = r.refused {
        return End::of("failed", why);
    }
    let w = r.removed.unwrap_or_default();
    details.push(("Helper".into(), format!("{} {:?}", w.outcome, w.detail)));
    let detail = w.detail.unwrap_or_default();
    match w.outcome.as_str() {
        "removed" => End::of("removed", ""),
        "refused" => End::of("nothing", detail),
        "unchanged" => End::of("unchanged", detail),
        "damaged" => End::of("damaged", detail),
        "busy" => End::of("unmount", detail),
        _ => End::of("failed", detail),
    }
}

#[cfg(target_os = "macos")]
mod mac {
    use super::*;
    use rw_core::authopen::{inspect_with, OpenError, Session};
    use rw_core::bootwrite::remove;
    use rw_core::mac_volume::{mount_disk, unmount_disk};

    fn open_end(e: OpenError) -> End {
        match e {
            OpenError::Cancelled => End::of("cancelled", ""),
            OpenError::NotAllowed => End::of("not_allowed", "the password wasn't accepted"),
            e => End::of("failed", e.to_string()),
        }
    }

    fn unmounted(disk: &str) -> Result<(), End> {
        unmount_disk(disk).map_err(|e| {
            let msg = e.to_string();
            End { outcome: "unmount", by: msg.strip_suffix(" is using the iPod").map(str::to_string), detail: msg }
        })
    }

    pub(super) fn remove(ipod: &IpodDisk, cache: &Path, details: &mut Vec<(String, String)>) -> End {
        let prompt = crate::texts::text("prompt_remove", PROMPT_REMOVE);
        let mut s = match Session::begin(&ipod.disk, true, &prompt) {
            Ok(s) => s,
            Err(OpenError::Denied { detail }) => return by_root(ipod, cache, details, detail),
            Err(e) => return open_end(e),
        };
        let (info, mut rd) = match inspect_with(&mut s, ipod.disk_bytes) {
            Ok(x) => x,
            Err(e) => return End::of("failed", e.to_string()),
        };
        details.push(("Disk check".into(), format!("via {:?}: {:?} {:?} {:?}", rd.via, info.scheme, info.model, info.bootloader)));
        let sector = rd.sector;
        let plan = match remove::plan(&mut rd, sector) {
            Ok(p) => p,
            Err(e) => return of_error(remove::RemoveError::Refused(e)),
        };
        drop(rd);
        details.push(("Removal".into(), format!("{:?}, {} bytes, known {:?}", plan.model, plan.bootloader_bytes, plan.known)));
        if let Err(e) = unmounted(&ipod.disk) {
            return e;
        }
        let r = s.open(true).map(|mut w| remove::write(&mut w, &plan));
        let _ = mount_disk(&ipod.disk);
        match r {
            Ok(Ok(())) => End::of("removed", ""),
            Ok(Err(e)) => of_error(e),
            Err(OpenError::Denied { detail }) => by_root(ipod, cache, details, detail),
            Err(e) => open_end(e),
        }
    }

    /// macOS refused authopen the disk: the helper, as root, plans and
    /// writes on its own descriptor
    fn by_root(ipod: &IpodDisk, cache: &Path, details: &mut Vec<(String, String)>, why: String) -> End {
        details.push(("Remove".into(), format!("authopen couldn't write ({why}): the helper removes")));
        if let Err(e) = unmounted(&ipod.disk) {
            return e;
        }
        let end = by_helper(ipod, cache, 0, details);
        let _ = mount_disk(&ipod.disk);
        end
    }
}

#[cfg(target_os = "linux")]
mod linux {
    use super::*;
    use rw_core::bootwrite::remove;
    use rw_core::linux_disk::{inspect_with, mount_music, unmount_disk, OpenError, Session};
    use std::time::Duration;

    fn open_end(e: OpenError) -> End {
        match e {
            OpenError::Cancelled => End::of("cancelled", ""),
            OpenError::NotAllowed => End::of("not_allowed", "the password wasn't accepted"),
            OpenError::NoAgent { detail } => End::of("no_password", detail),
            OpenError::Busy { detail } => End::of("unmount", detail),
            e => End::of("failed", e.to_string()),
        }
    }

    pub(super) fn remove(ipod: &IpodDisk, details: &mut Vec<(String, String)>) -> End {
        let mut s = match Session::begin(&ipod.disk) {
            Ok(s) => s,
            Err(e) => return open_end(e),
        };
        let (info, mut rd) = match inspect_with(&mut s, ipod.disk_bytes) {
            Ok(x) => x,
            Err(rw_core::linux_disk::CheckError::Open(e)) => return open_end(e),
            Err(e) => return End::of("failed", e.to_string()),
        };
        details.push(("Disk check".into(), format!("via {}: {:?} {:?} {:?}", rd.via, info.scheme, info.model, info.bootloader)));
        let sector = rd.sector;
        let plan = match remove::plan(&mut rd, sector) {
            Ok(p) => p,
            Err(e) => return of_error(remove::RemoveError::Refused(e)),
        };
        drop(rd);
        details.push(("Removal".into(), format!("{:?}, {} bytes, known {:?}", plan.model, plan.bootloader_bytes, plan.known)));
        if let Err(e) = unmount_disk(&ipod.disk) {
            return End { outcome: "unmount", detail: e.detail.clone(), by: e.by.clone() };
        }
        let r = s.open(true).map(|mut w| remove::write(&mut w, &plan));
        let _ = mount_music(&ipod.disk, Duration::from_secs(15));
        match r {
            Ok(Ok(())) => End::of("removed", ""),
            Ok(Err(e)) => of_error(e),
            Err(e) => open_end(e),
        }
    }
}
