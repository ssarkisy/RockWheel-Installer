//! The disk check and, for a first install, the bootloader (plan §3.3 step
//! 4), within a run.
//!
//! Mac: one authopen session. When the iPod looks like a first install (no
//! RockWheel on its volume), the one password asks for both rights, to read
//! and to write `/dev/rdiskN`, so the check and the bootloader take one
//! dialog. The bootloader is written by rw_core::bootwrite: plan, backup on
//! this computer, `diskutil unmountDisk`, the read-write descriptor, the
//! identity check, the write with read-back, `diskutil mountDisk`. If macOS
//! refuses the read-write descriptor, the Full Disk Access screen; after it,
//! the fallback: the root helper's `add-bootloader`, which runs the same
//! writer on its own descriptor (osascript, a checked private copy of the
//! helper). A refusal after Full Disk Access is otherwise reported, not
//! asked about again.
//!
//! Windows: the helper's `inspect` with UAC, then for a first install its
//! `add-bootloader`, a second UAC, as install.ps1 asks twice (three times
//! when the disk turns out the other model than the files: flow.rs). A backup of
//! this volume's whose write didn't finish (a cut cable) goes into that
//! launch folder, and the helper settles it first, as a Mac's run does: a
//! write that moved images (the photo's) can't simply be planned afresh,
//! since the move overwrote the old images' bytes before the directory.
//!
//! The disk check reads the iPod's model from its firmware partition; when
//! it isn't the model the files are for, nothing is written, and the run
//! takes that model's files (flow.rs, Stop::WrongModel).
//!
//! The helper ties its write to the music volume the app checked by that
//! volume's serial number, and returns its plan; the app keeps it with its
//! own backups.
//!
//! On a Mac, a backup whose write didn't finish (a cut cable) is found here
//! on the next run and settled by rw_core::bootwrite::recovery's decision,
//! before anything else.
//!
//! Linux: one udisks2 session (rw_core::linux_disk), as a Mac's authopen
//! session: the disk check through `Block.OpenDevice("r")`, polkit's
//! password dialog, read in the app's process; for a first install, the
//! bootloader by rw_core::bootwrite as on a Mac: plan, backup on this
//! computer, the volumes unmounted through udisks2, `OpenDevice("rw")` with
//! O_EXCL (polkit keeps the password for the app's process a few minutes,
//! so it is usually not asked again), the identity check, the write with
//! read-back, the volume mounted
//! again. A cut write's backup is settled first, as on a Mac. A
//! Mac-formatted iPod isn't converted on Linux: the window refuses it with
//! what to do.
//!
//! A Mac-formatted iPod, on a Mac, after the person typed ERASE (`convert`):
//! the same session asks for both rights from the start; the disk check,
//! then rw_core::convert's plan and its check that the bootloader would
//! follow, all before anything is written; then the conversion on the
//! read-write descriptor (the identity check, the table, the format, each
//! read back), the volumes unmounted meanwhile and the disk mounted again
//! after, the FAT32 volume waited for, the disk checked again, and the
//! bootloader as for any first install. Where authopen can't write even
//! after Full Disk Access, the helper's `convert`, tied to the plan's
//! identity, then its `add-bootloader`.

#[cfg(any(target_os = "macos", target_os = "linux"))]
use crate::flow::one_ipod;
use crate::flow::{fail, fail_continue, Ctx, Stop};
use rw_core::bootwrite;
#[cfg(not(target_os = "linux"))]
use rw_core::bootwrite::{HelperOutcome, Plan};
#[cfg(any(target_os = "macos", target_os = "linux"))]
use rw_core::bootwrite::BootFile;
use rw_core::diskinfo::Readiness;
#[cfg(not(target_os = "linux"))]
use rw_core::inspect::{Report, PENDING_DIR, RESULT_FILE};
use rw_core::model::PatcherModel;
use rw_core::source::Files;
use rw_core::state::IpodDisk;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
#[cfg(any(target_os = "macos", target_os = "linux"))]
use std::time::{Duration, Instant};

/// The backups' folder in the app's data folder (Application Support,
/// AppData): never the cache, which the system may empty
pub const BACKUPS: &str = "bootloader-backups";

pub(crate) fn backups(data: &Path) -> PathBuf {
    data.join(BACKUPS)
}

/// The bootloader for the files' model (the disk's: the check compared
/// them): the one built into the app, or else the release's file; either
/// must be in the app's table for that model. Read once, into memory.
/// (Windows: the helper writes the one built into it.)
#[cfg(any(target_os = "macos", target_os = "linux"))]
fn boot_file(files: &Files, model: PatcherModel) -> Result<BootFile, Stop> {
    if let Some(b) = rw_core::bootloaders::embedded(model) {
        return bootwrite::known_file(b).map_err(|e| fail("prepare", "unknown_bootloader", e.to_string()));
    }
    let path = files.bootloader.clone().ok_or_else(|| {
        fail("prepare", "no_bootloader_file", format!("the files have no {}", model.bootloader_file()))
    })?;
    let bytes = std::fs::read(&path).map_err(|e| fail("prepare", "no_bootloader_file", e.to_string()))?;
    bootwrite::known_file(&bytes).map_err(|e| fail("prepare", "unknown_bootloader", e.to_string()))
}

/// Why the bootloader's plan refused, before anything was written. A
/// firmware partition without room, or laid out otherwise than ipodpatcher
/// expects (another tool's, often), is told to be restored with Apple's
/// software, which lays it out afresh.
#[cfg(any(target_os = "macos", target_os = "linux"))]
fn plan_stop(e: bootwrite::BootError) -> Stop {
    use bootwrite::BootError as B;
    match e {
        B::NoRoom { .. } | B::TooBig | B::Unusual(_) => fail("prepare", "restore_ipod", e.to_string()),
        B::NotSupported => fail("prepare", "not_supported", e.to_string()),
        B::Read(_) => fail_continue("prepare", "check_failed", e.to_string(), false),
        B::OldFirmware { has, needs } => Stop::OldFirmware { has, needs },
        _ => fail("prepare", "prepare_refused", e.to_string()),
    }
}

/// The computer hasn't room for the backup: Continue once some is freed
pub(crate) fn backup_room(need: u64, detail: String) -> Stop {
    let mut st = fail_continue("prepare", "backup_room", detail, false);
    if let Stop::Failed { short_mb, .. } = &mut st {
        *short_mb = Some(bootwrite::mb(need));
    }
    st
}

/// Keeping the backup failed: for want of room on the computer, or else
fn keep_stop(e: std::io::Error, need: u64) -> Stop {
    if e.kind() == std::io::ErrorKind::StorageFull {
        backup_room(need, e.to_string())
    } else {
        fail("prepare", "backup", e.to_string())
    }
}

/// A backup of this disk's whose moved images can't be read as kept: an
/// earlier write was cut, the iPod may be half changed, and only Apple's
/// restore lays it out again
fn damaged_stop(dir: &Path, why: &str) -> Stop {
    fail("prepare", "cut_short", format!("the backup in {} can't be used: {why}", dir.display()))
}

/// Waits for the iPod's music volume to be mounted again
#[cfg(target_os = "macos")]
fn wait_for_volume(disk: &str) -> Result<IpodDisk, Stop> {
    let start = Instant::now();
    loop {
        if let Ok(i) = one_ipod() {
            if i.disk == disk {
                return Ok(i);
            }
        }
        if start.elapsed() > Duration::from_secs(30) {
            return Err(fail_continue("prepare", "no_volume", "the iPod's volume didn't come back", false));
        }
        std::thread::sleep(Duration::from_millis(500));
    }
}

/// A helper's plan, kept with the app's backups, a version-3 one's
/// moved.bin copied from the helper's folder `from` when its write may not
/// have finished (only the record otherwise): `keep` reads it back, so a
/// copy that didn't take is an error
#[cfg(not(target_os = "linux"))]
fn store(plan: &Plan, data: &Path, status: &str, from: &Path) -> Result<PathBuf, String> {
    let root = backups(data);
    let stamp = rw_core::install::stamp();
    let dir = (0..100)
        .map(|i| root.join(if i == 0 { format!("{stamp}-helper") } else { format!("{stamp}-helper-{i}") }))
        .find(|d| !d.exists())
        .ok_or("no free folder name")?;
    if status == "writing" {
        bootwrite::keep_copy(plan, &dir, from).map_err(|e| e.to_string())?;
    } else {
        bootwrite::keep_record(plan, &dir, status).map_err(|e| e.to_string())?;
    }
    Ok(dir)
}

/// The newest backup of this volume's whose write may not have finished
#[cfg(not(target_os = "linux"))]
#[cfg_attr(target_os = "macos", allow(dead_code))]
fn pending_for(data: &Path, serial: Option<u32>) -> Option<PathBuf> {
    let serial = serial?;
    bootwrite::pending(&backups(data))
        .into_iter()
        .find(|d| bootwrite::load(d).is_ok_and(|p| p.volume_serial() == Some(serial)))
}

/// The helper's `add-bootloader`, elevated: Windows, and a Mac where authopen
/// can't write even after Full Disk Access. On a Mac the disk must be
/// unmounted already. `pending`: a backup of this volume's whose write
/// didn't finish, for the helper to settle first. True when the helper
/// wrote a bootloader; false when the disk had one it keeps.
#[cfg(not(target_os = "linux"))]
fn by_helper(cx: &mut Ctx, ipod: &IpodDisk, serial: u32, data: &Path, cache: &Path, hwnd: isize, pending: Option<&Path>) -> Result<bool, Stop> {
    let helper = crate::elevate::helper_path().map_err(|e| fail("prepare", "prepare_failed", e))?;
    let run = crate::elevate::RunDir::create(cache).map_err(|e| fail("prepare", "prepare_failed", e.to_string()))?;
    if let Some(dir) = pending {
        let plan = bootwrite::load(dir).map_err(|e| fail("prepare", "backup", e.to_string()))?;
        // a version-3 backup whose moved images aren't as kept goes over
        // without them: the helper can still tell a write that had
        // finished, and else says it is damaged
        let to = run.path().join(PENDING_DIR);
        match bootwrite::check_moved(&plan) {
            Ok(()) => {
                bootwrite::keep(&plan, &to).map_err(|e| keep_stop(e, bootwrite::room_needed(&plan)))?;
            }
            Err(why) => {
                cx.details.push(("Recovery".into(), format!("{}: handed over without its moved images ({why})", dir.display())));
                bootwrite::keep_without_moved(&plan, &to).map_err(|e| fail("prepare", "backup", e.to_string()))?;
            }
        }
    }
    let serial = format!("{serial:08x}");
    let outcome = crate::elevate::run_elevated(&helper, run.path(), &["add-bootloader", &ipod.disk, &serial], hwnd);
    if matches!(outcome, crate::elevate::Outcome::Cancelled) {
        return Err(Stop::Cancelled);
    }
    let report: Option<Report> = std::fs::read_to_string(run.path().join(RESULT_FILE))
        .ok()
        .and_then(|j| serde_json::from_str(&j).ok());
    // The helper's own result. Without one: if it kept a backup in the launch
    // folder, its write may have been cut; without a backup it never got as
    // far as writing (keep comes before any write), whatever stopped it.
    let w: HelperOutcome = match (&report, bootwrite::load(run.path()).ok()) {
        (Some(r), _) => r.write.clone().unwrap_or_default(),
        (None, Some(plan)) => HelperOutcome {
            outcome: "restore_failed".into(),
            detail: Some(format!("the helper ended without a report ({})", describe(&outcome))),
            plan: Some(plan),
            needed_mb: None,
        },
        (None, None) => {
            return Err(fail_continue(
                "prepare",
                "prepare_failed",
                format!("nothing was written: {}", describe(&outcome)),
                false,
            ))
        }
    };
    cx.details.push(("Helper".into(), format!("{} {:?} {:?}", w.outcome, w.detail, report.as_ref().and_then(|r| r.refused.clone()))));
    // the pending backup first: its new status, kept with the app's backups
    let mut settled_stop = None;
    if let (Some(dir), Some(s)) = (pending, report.as_ref().and_then(|r| r.settled.clone())) {
        cx.details.push(("Recovery".into(), format!("{}: {} {:?}", dir.display(), s.outcome, s.detail)));
        if let Some(status) = &s.status {
            bootwrite::set_status(dir, status)
                .map_err(|e| fail("prepare", "backup", format!("couldn't set {}'s status to {status}: {e}", dir.display())))?;
        }
        if s.outcome == "put_back_failed" {
            settled_stop = Some(fail_continue("prepare", "restore_failed", s.detail.unwrap_or_default(), false));
        } else if s.outcome == "damaged" {
            settled_stop = Some(damaged_stop(dir, s.detail.as_deref().unwrap_or_default()));
        } else if s.outcome == "retry" {
            settled_stop = Some(fail_continue("prepare", "check_failed", s.detail.unwrap_or_default(), false));
        }
    }
    // then any plan the helper kept (it writes none after a pending backup
    // that stops the run, but a backup in the launch folder is never left
    // behind)
    if let Some(plan) = &w.plan {
        let status = match w.outcome.as_str() {
            "written" => "done",
            "rolled_back" => "restored",
            "restore_failed" => "writing",
            _ => "unused",
        };
        match store(plan, data, status, run.path()) {
            Ok(dir) => cx.details.push(("Backup".into(), dir.display().to_string())),
            Err(e) => {
                // the launch folder holds the only copy: it stays
                let kept = run.keep();
                return Err(fail_continue(
                    "prepare",
                    "backup_copy",
                    format!("couldn't copy the backup out ({e}); it stays in {}", kept.display()),
                    false,
                ));
            }
        }
    }
    if let Some(st) = settled_stop {
        return Err(st);
    }
    if let Some(r) = report.as_ref().and_then(|r| r.refused.clone()) {
        return Err(fail("prepare", "prepare_refused", r));
    }
    let detail = w.detail.clone().unwrap_or_default();
    match w.outcome.as_str() {
        "written" => Ok(true),
        "kept" => Ok(false),
        "rolled_back" => Err(fail_continue("prepare", "rolled_back", detail, false)),
        "backup_room" => Err(backup_room(w.needed_mb.unwrap_or(0) * 1_000_000, detail)),
        "restore_ipod" => Err(fail("prepare", "restore_ipod", detail)),
        "not_supported" => Err(fail("prepare", "not_supported", detail)),
        "restore_failed" => Err(fail_continue("prepare", "restore_failed", detail, false)),
        "refused" => Err(fail("prepare", "prepare_refused", detail)),
        _ => Err(fail_continue("prepare", "prepare_failed", describe(&outcome), false)),
    }
}

#[cfg(not(target_os = "linux"))]
pub(crate) fn describe(o: &crate::elevate::Outcome) -> String {
    match o {
        crate::elevate::Outcome::Exited(c) => match crate::elevate::exit_words(*c) {
            Some(w) => format!("{w} (exit {c})"),
            None if *c == 3 => "the helper refused its launch folder (exit 3)".into(),
            None => format!("the helper ended with exit {c}"),
        },
        crate::elevate::Outcome::Cancelled => "cancelled".into(),
        crate::elevate::Outcome::Failed(e) => e.clone(),
    }
}

/// Checks the disk, settles an earlier cut write, converts a Mac-formatted
/// iPod when `convert` (the person typed ERASE; a Mac only), and writes the
/// bootloader for a first install. True when the bootloader was written now.
/// Stop pressed before a conversion's erase ends the run before it, and
/// after it, before the bootloader's write ([`not_stopped`]).
#[allow(clippy::too_many_arguments)]
pub(crate) fn check_and_prepare(
    cx: &mut Ctx,
    ipod: &IpodDisk,
    model: PatcherModel,
    want_write: bool,
    after_fda: bool,
    convert: bool,
    files: &Files,
    data: &Path,
    cache: &Path,
    stop: &AtomicBool,
    hwnd: isize,
) -> Result<bool, Stop> {
    #[cfg(target_os = "macos")]
    {
        let _ = hwnd;
        mac::run(cx, ipod, model, want_write, after_fda, convert, files, data, cache, stop)
    }
    #[cfg(target_os = "linux")]
    {
        let _ = (want_write, after_fda, cache, hwnd);
        // Linux converts nothing: the window refuses a Mac-formatted iPod
        if convert {
            return Err(fail("ipod", "mac_formatted", "a conversion asked for on Linux"));
        }
        linux::run(cx, ipod, model, files, data, stop)
    }
    #[cfg(not(any(target_os = "macos", target_os = "linux")))]
    {
        let _ = (want_write, stop);
        // Windows converts nothing: the window offers it on a Mac only
        if convert {
            return Err(fail("ipod", "mac_formatted", "a conversion asked for on Windows"));
        }
        use crate::CheckResult;
        let summary = match crate::check_disk(cache, hwnd, ipod, after_fda) {
            CheckResult::Done { summary, .. } => summary,
            CheckResult::Cancelled => return Err(Stop::Cancelled),
            CheckResult::NeedsFullDiskAccess { detail } => return Err(Stop::NeedsFda(detail)),
            CheckResult::Failed { error } => return Err(fail_continue("ipod", "check_failed", error, false)),
            // check_disk itself never refuses, nor tells a classic
            // unreadable; check_ipod does, before it
            CheckResult::Refused { code } => return Err(fail_continue("ipod", code, code, false)),
            CheckResult::Unreadable { .. } => return Err(fail_continue("ipod", "unreadable", "this user can't read the iPod's volume", false)),
        };
        cx.details.push(("Disk check".into(), format!("{summary:?}")));
        if let Some(images) = &summary.images {
            cx.details.push(("Firmware images".into(), images.clone()));
        }
        // read, and not laid out as an iPod Video's or photo's
        if summary.not_an_ipods {
            let said = rw_core::model::said(ipod.usb_product, ipod.mount_point.as_deref());
            let detail = format!("{} (partition table: {}; {said:?})", summary.direct_error.unwrap_or_default(), summary.table.unwrap_or_default());
            return Err(fail("ipod", said.odd_layout_code(), detail));
        }
        let unusual = summary.direct_error.is_some();
        // the files must be for the disk's model before anything is written
        if let Some(m) = summary.model_number.and_then(|n| PatcherModel::from_fw_model(n as u32)) {
            if m != model {
                return Err(Stop::WrongModel(m.model()));
            }
        }
        let pending = pending_for(data, ipod.volume_serial);
        match summary.readiness() {
            Some(Readiness::Ready) if !unusual && pending.is_none() => {
                cx.step("ipod", "done", None);
                Ok(false)
            }
            Some(Readiness::Ready | Readiness::NeedsBootloader) if !unusual => {
                cx.step("ipod", "done", None);
                cx.step("prepare", "now", None);
                // the helper settles a cut write first, then writes the
                // bootloader built into it for the disk's model, if needed
                let serial = ipod
                    .volume_serial
                    .ok_or_else(|| fail("prepare", "prepare_refused", "Windows gave no serial number for the iPod's volume"))?;
                let written = by_helper(cx, ipod, serial, data, cache, hwnd, pending.as_deref())?;
                cx.step("prepare", "done", None);
                Ok(written)
            }
            other => Err(readiness_stop(other, summary.direct_error.or(summary.patcher_error))),
        }
    }
}

/// Stop was pressed: the run ends here, before the next write, with nothing
/// of it done (an erase already done says so: flow.rs)
#[cfg_attr(not(target_os = "macos"), allow(dead_code))]
pub(crate) fn not_stopped(stop: &AtomicBool, step: &'static str) -> Result<(), Stop> {
    if stop.load(Ordering::SeqCst) {
        return Err(Stop::Stopped { step, unfinished: false });
    }
    Ok(())
}

fn readiness_stop(r: Option<Readiness>, why: Option<String>) -> Stop {
    match r {
        Some(Readiness::NotSupported) => fail("ipod", "not_supported", "neither an iPod Video nor an iPod photo"),
        Some(Readiness::OldFirmware { has, needs }) => Stop::OldFirmware { has, needs },
        Some(Readiness::MacFormatted) => fail("ipod", "mac_formatted", "macpod"),
        Some(Readiness::Unusual) => fail("ipod", "restore_ipod", "the firmware directory isn't laid out as ipodpatcher expects"),
        _ => fail_continue("ipod", "check_unknown", why.unwrap_or_default(), false),
    }
}

#[cfg(target_os = "macos")]
mod mac {
    use super::*;
    use rw_core::authopen::{inspect_with, CheckError, OpenError, Opened, Session};
    use rw_core::bootwrite::{Recovery, WriteError};
    use rw_core::convert::{self, ConvertError, ConvertPlan};
    use rw_core::fwpart::Scheme;
    use rw_core::mac_volume::{mount_disk, unmount_disk};

    const PROMPT_CHECK: &str = "RockWheel wants to read your iPod’s disk, to see which firmware it starts.";
    const PROMPT_INSTALL: &str = "RockWheel wants to check your iPod’s disk and prepare it to start RockWheel.";
    const PROMPT_PREPARE: &str = "RockWheel wants to prepare your iPod’s disk to start RockWheel.";
    const PROMPT_CONVERT: &str = "RockWheel wants to erase your iPod’s disk, format it for Windows and prepare it to start RockWheel.";

    /// macOS's refusal asks for Full Disk Access once; after it, it's an error
    fn open_stop(step: &'static str, after_fda: bool) -> impl Fn(OpenError) -> Stop {
        move |e| match e {
            OpenError::Cancelled => Stop::Cancelled,
            OpenError::Denied { detail } if after_fda => fail(step, "fda_refused", detail),
            OpenError::Denied { detail } => Stop::NeedsFda(detail),
            OpenError::NotAllowed => fail(step, "not_allowed", "the password wasn't accepted"),
            e => fail_continue(step, "check_failed", e.to_string(), false),
        }
    }

    /// `said`: what the system and the volume say the iPod is, for a disk
    /// read and not laid out as an iPod Video's or photo's
    fn check_stop(after_fda: bool, said: &rw_core::model::Said) -> impl Fn(CheckError) -> Stop + '_ {
        move |e| match e {
            CheckError::Open(o) => open_stop("ipod", after_fda)(o),
            e @ CheckError::NotAnIpods { .. } => fail("ipod", said.odd_layout_code(), format!("{e} ({said:?})")),
            e => fail_continue("ipod", "check_failed", e.to_string(), false),
        }
    }

    /// The session can write, asking again if it couldn't
    fn writable(s: &mut Session, disk: &str, after_fda: bool) -> Result<(), Stop> {
        if !s.can_write() {
            *s = Session::begin(disk, true, &crate::texts::text("prompt_prepare", PROMPT_PREPARE)).map_err(open_stop("prepare", after_fda))?;
        }
        Ok(())
    }

    fn unmount(disk: &str) -> Result<(), Stop> {
        unmount_disk(disk).map_err(|e| {
            let msg = e.to_string();
            let mut st = fail_continue("prepare", "unmount", msg.clone(), false);
            if let Stop::Failed { by, .. } = &mut st {
                *by = msg.strip_suffix(" is using the iPod").map(str::to_string);
            }
            st
        })
    }

    /// Unmounts the disk, runs `f` with a read-write descriptor, and mounts
    /// it again whatever happened
    fn with_writer<T>(
        s: &mut Session,
        disk: &str,
        f: impl FnOnce(&mut Opened) -> T,
    ) -> Result<Result<T, OpenError>, Stop> {
        unmount(disk)?;
        let r = s.open(true).map(|mut w| f(&mut w));
        let _ = mount_disk(disk);
        Ok(r)
    }

    /// A backup's new status; a status that can't be set would keep the
    /// backup pending, and every run would read the iPod for it again
    fn settle(dir: &Path, status: &str) -> Result<(), Stop> {
        bootwrite::set_status(dir, status).map_err(|e| {
            fail("prepare", "backup", format!("couldn't set {}'s status to {status}: {e}", dir.display()))
        })
    }

    /// Backups of this disk whose write may not have finished, settled as
    /// rw_core::bootwrite::recovery decides. True if the disk changed.
    fn recover(cx: &mut Ctx, s: &mut Session, rd: &mut Opened, disk: &str, data: &Path, after_fda: bool) -> Result<bool, Stop> {
        let mut changed = false;
        for dir in bootwrite::pending(&backups(data)) {
            let Ok(plan) = bootwrite::load(&dir) else {
                settle(&dir, "stale")?;
                continue;
            };
            let bytes = rd.bytes;
            match bootwrite::recovery(rd, &plan, bytes) {
                Recovery::NotThisDisk => {}
                Recovery::Stale { why } => {
                    cx.details.push(("Recovery".into(), format!("{}: no longer applies ({why})", dir.display())));
                    settle(&dir, "stale")?;
                }
                Recovery::Settle { status } => settle(&dir, &status)?,
                Recovery::Damaged { why } => return Err(damaged_stop(&dir, &why)),
                // a read error: nothing decided, the backup stays pending
                Recovery::Retry { why } => return Err(fail_continue("prepare", "check_failed", why, false)),
                Recovery::PutBack => {
                    cx.details.push(("Recovery".into(), format!("{} put back", dir.display())));
                    cx.step("prepare", "now", None);
                    writable(s, disk, after_fda)?;
                    let r = with_writer(s, disk, |w| {
                        let bytes = w.bytes;
                        bootwrite::restore(w, &plan, bytes)
                    })?;
                    match r {
                        Ok(Ok(_)) => {
                            settle(&dir, "restored")?;
                            changed = true;
                        }
                        Ok(Err(e)) => return Err(fail_continue("prepare", "restore_failed", e, false)),
                        Err(e) => return Err(open_stop("prepare", after_fda)(e)),
                    }
                    wait_for_volume(disk)?;
                }
            }
        }
        Ok(changed)
    }

    /// Why a conversion is refused before anything is written
    fn convert_stop(e: ConvertError) -> Stop {
        match e {
            ConvertError::OldFirmware { has, needs } => Stop::OldFirmware { has, needs },
            ConvertError::NotSupported => fail("ipod", "not_supported", e.to_string()),
            ConvertError::Bootloader(b) => plan_stop(b),
            ConvertError::Unusual(_) => fail("ipod", "prepare_refused", e.to_string()),
            ConvertError::Read(_) => fail_continue("ipod", "check_failed", e.to_string(), false),
            ConvertError::Layout(_) | ConvertError::NotMacFormatted => fail("ipod", "convert_refused", e.to_string()),
        }
    }

    /// What a conversion's write left, and whether the iPod is erased.
    /// Another disk, nothing written, offers Continue: for a conversion the
    /// window's Continue reads the iPod again and shows its card, where
    /// ERASE is typed again (app.js), never the run sent again.
    pub(super) fn write_stop(e: &convert::WriteError) -> (Stop, bool) {
        use convert::WriteError as W;
        let detail = e.to_string();
        let st = match e {
            W::NotTheSameDisk(_) => fail_continue("erase", "ipod_changed", detail, false),
            W::TableRestored(_) => fail("erase", "erase_failed", detail),
            W::TableHalf(_) => fail("erase", "erase_half", detail),
            W::Format(_) => fail("erase", "format_failed", detail),
        };
        (st, e.erased())
    }

    fn convert_failed(cx: &mut Ctx, e: convert::WriteError) -> Stop {
        let (st, erased) = write_stop(&e);
        cx.erased = erased;
        st
    }

    /// The helper's conversion, by its outcome: Ok when it converted, else
    /// the stop and whether the iPod is erased. Couldn't open the disk (busy:
    /// a volume mounted again; or refused) and the refusals before writing
    /// leave the iPod as it was.
    pub(super) fn helper_stop(outcome: &str, detail: String) -> Result<(), (Stop, bool)> {
        use convert::WriteError as W;
        let none = |st: Stop| Err((st, false));
        match outcome {
            "converted" => Ok(()),
            "busy" => none(fail_continue("erase", "unmount", detail, false)),
            "not_opened" => none(fail_continue("erase", "check_failed", detail, false)),
            "refused_layout" => none(fail("erase", "convert_refused", detail)),
            "refused_bootloader" => none(fail("erase", "prepare_refused", detail)),
            "not_the_same_disk" => Err(write_stop(&W::NotTheSameDisk(detail))),
            "table_restored" => Err(write_stop(&W::TableRestored(detail))),
            "table_half" => Err(write_stop(&W::TableHalf(detail))),
            "format_failed" => Err(write_stop(&W::Format(detail))),
            // an answer this app doesn't know: told as erased, to be safe
            other => Err((fail("erase", "erase_half", format!("the helper's answer: {other} {detail}")), true)),
        }
    }

    /// The Mac's FAT32 volume after the conversion, on the same disk: the
    /// Mac rereads the table when the descriptor closes; mounted again
    /// every few seconds meanwhile, for half a minute
    fn wait_for_fat(disk: &str) -> Result<IpodDisk, Stop> {
        let start = Instant::now();
        let mut mounted = Instant::now() - Duration::from_secs(10);
        loop {
            if let Ok(i) = one_ipod() {
                if i.disk == disk {
                    return Ok(i);
                }
            }
            if start.elapsed() > Duration::from_secs(30) {
                return Err(fail("erase", "erase_not_seen", "the Mac hasn't mounted the new FAT32 volume"));
            }
            if mounted.elapsed() >= Duration::from_secs(3) {
                let _ = mount_disk(disk);
                mounted = Instant::now();
            }
            std::thread::sleep(Duration::from_millis(500));
        }
    }

    /// The helper's `convert`, elevated, on the unmounted disk
    fn convert_by_helper(cx: &mut Ctx, ipod: &IpodDisk, plan: &ConvertPlan, cache: &Path) -> Result<(), Stop> {
        let helper = crate::elevate::helper_path().map_err(|e| fail("erase", "prepare_failed", e))?;
        let run = crate::elevate::RunDir::create(cache).map_err(|e| fail("erase", "prepare_failed", e.to_string()))?;
        let identity = plan.identity();
        let outcome = crate::elevate::run_elevated(&helper, run.path(), &["convert", &ipod.disk, &identity], 0);
        if matches!(outcome, crate::elevate::Outcome::Cancelled) {
            return Err(Stop::Cancelled);
        }
        let report: Option<Report> = std::fs::read_to_string(run.path().join(RESULT_FILE)).ok().and_then(|j| serde_json::from_str(&j).ok());
        let Some(report) = report else {
            // no report: the root command's own exits, osascript failing and
            // the helper's refusals of its arguments (2) or its folder (3)
            // come before the helper opens the disk; anything else may have
            // stopped anywhere, so the disk is told as erased
            let before = match &outcome {
                crate::elevate::Outcome::Failed(_) => true,
                crate::elevate::Outcome::Exited(c) => crate::elevate::exit_words(*c).is_some() || matches!(*c, 2 | 3),
                crate::elevate::Outcome::Cancelled => true,
            };
            if before {
                return Err(fail_continue("erase", "prepare_failed", format!("nothing was written: {}", describe(&outcome)), false));
            }
            cx.erased = true;
            return Err(fail("erase", "erase_half", format!("the helper ended without a report ({})", describe(&outcome))));
        };
        cx.details.push(("Helper".into(), format!("{:?} {:?}", report.convert, report.refused)));
        // the disk isn't one discovery calls an iPod now: another, or gone
        if let Some(r) = report.refused {
            return Err(fail_continue("erase", "ipod_changed", r, false));
        }
        let c = report.convert.unwrap_or_default();
        match helper_stop(&c.outcome, c.detail.unwrap_or_default()) {
            Ok(()) => {
                cx.erased = true;
                Ok(())
            }
            Err((st, erased)) => {
                cx.erased = erased;
                Err(st)
            }
        }
    }

    /// The conversion of a Mac-formatted iPod, once the person typed ERASE:
    /// its plan and the bootloader's check through the read-only
    /// descriptor, then the write (authopen's read-write descriptor, or the
    /// helper), then the FAT32 volume waited for. Nothing is written when
    /// the plan or the check refuses.
    #[allow(clippy::too_many_arguments)]
    fn convert_disk(
        cx: &mut Ctx,
        s: &mut Session,
        mut rd: Opened,
        ipod: &IpodDisk,
        model: PatcherModel,
        files: &Files,
        cache: &Path,
        after_fda: bool,
        stop: &AtomicBool,
    ) -> Result<(), Stop> {
        let (sector, bytes) = (rd.sector, rd.bytes);
        let plan = convert::plan(&mut rd, sector, bytes).map_err(convert_stop)?;
        cx.details.push((
            "Convert".into(),
            format!(
                "{} sectors of {sector}; map {:?}; firmware {}+{}, FAT32 {}+{}: {} ({} clusters)",
                bytes.map_or(0, |b| b / sector as u64),
                plan.map,
                plan.fw_start,
                plan.fw_sectors,
                plan.data_start,
                plan.data_sectors,
                plan.fat.newfs_args(),
                plan.fat.clusters
            ),
        ));
        let boot = boot_file(files, model)?;
        convert::follows(&mut rd, &plan, Some(&boot)).map_err(convert_stop)?;
        drop(rd);
        // Stop pressed meanwhile (during the password, the check): nothing
        // is erased
        not_stopped(stop, "ipod")?;
        cx.step("ipod", "done", None);
        cx.step("erase", "now", None);
        writable(s, &ipod.disk, after_fda)?;
        let clock = convert::Clock::now();
        let r = with_writer(s, &ipod.disk, |w| {
            let bytes = w.bytes;
            convert::write(w, &plan, bytes, &clock, &mut |done, total| cx.progress("erase", done, total, (0, 0)))
        })?;
        match r {
            Ok(Ok(())) => cx.erased = true,
            Ok(Err(e)) => return Err(convert_failed(cx, e)),
            Err(OpenError::Denied { detail }) if !after_fda => return Err(Stop::NeedsFda(detail)),
            Err(OpenError::Denied { .. }) => {
                // Full Disk Access was given and authopen still can't write:
                // the root helper, with the same conversion, on this plan
                unmount(&ipod.disk)?;
                let r = convert_by_helper(cx, ipod, &plan, cache);
                if r.is_err() {
                    let _ = mount_disk(&ipod.disk);
                }
                r?;
            }
            Err(e) => return Err(open_stop("erase", after_fda)(e)),
        }
        wait_for_fat(&ipod.disk)?;
        cx.step("erase", "done", None);
        Ok(())
    }

    #[allow(clippy::too_many_arguments)]
    pub(super) fn run(
        cx: &mut Ctx,
        ipod: &IpodDisk,
        model: PatcherModel,
        want_write: bool,
        after_fda: bool,
        convert: bool,
        files: &Files,
        data: &Path,
        cache: &Path,
        stop: &AtomicBool,
    ) -> Result<bool, Stop> {
        let prompt = if convert {
            crate::texts::text("prompt_convert", PROMPT_CONVERT)
        } else if want_write {
            crate::texts::text("prompt_install", PROMPT_INSTALL)
        } else {
            crate::texts::text("prompt_check", PROMPT_CHECK)
        };
        let said = rw_core::model::said(ipod.usb_product, ipod.mount_point.as_deref());
        let mut s = Session::begin(&ipod.disk, want_write || convert, &prompt).map_err(open_stop("ipod", after_fda))?;
        let (mut info, mut rd) = inspect_with(&mut s, ipod.disk_bytes).map_err(check_stop(after_fda, &said))?;
        if recover(cx, &mut s, &mut rd, &ipod.disk, data, after_fda)? {
            (info, rd) = inspect_with(&mut s, ipod.disk_bytes).map_err(check_stop(after_fda, &said))?;
        }
        cx.details.push(("Disk check".into(), format!("via {:?}: {:?} {:?} {:?}", rd.via, info.scheme, info.model, info.bootloader)));
        cx.details.push(("Firmware images".into(), rw_core::fwpart::images_text(&info.images)));
        // the files must be for the disk's model before anything is written
        if let Some(m) = info.model {
            if m != model {
                return Err(Stop::WrongModel(m.model()));
            }
        }
        let mut readiness = rw_core::diskinfo::readiness(&info);
        if readiness == Readiness::MacFormatted && convert {
            convert_disk(cx, &mut s, rd, ipod, model, files, cache, after_fda, stop)?;
            // the disk as it is now: a winpod, the same iPod
            let disk_bytes = ipod.disk_bytes;
            (info, rd) = inspect_with(&mut s, disk_bytes).map_err(check_stop(after_fda, &said))?;
            cx.details.push(("Disk check".into(), format!("after the conversion: {:?} {:?} {:?}", info.scheme, info.model, info.bootloader)));
            if info.scheme != Scheme::Dos || info.model != Some(model) {
                return Err(fail("ipod", "check_unknown", "the converted disk reads otherwise"));
            }
            readiness = rw_core::diskinfo::readiness(&info);
            if readiness == Readiness::Ready {
                return Ok(false);
            }
        }
        match readiness {
            Readiness::Ready => {
                cx.step("ipod", "done", None);
                return Ok(false);
            }
            Readiness::NeedsBootloader => {}
            other => return Err(readiness_stop(Some(other), None)),
        }
        // Stop pressed after the conversion: nothing more is written (the
        // run says the iPod is erased: flow.rs)
        if cx.erased {
            not_stopped(stop, "prepare")?;
        }
        cx.step("ipod", "done", None);
        cx.step("prepare", "now", None);

        // the right to write first: a second dialog when the iPod didn't look
        // like a first install, where Cancel leaves nothing behind
        writable(&mut s, &ipod.disk, after_fda)?;

        // plan and backup, through the read-only descriptor
        let boot = boot_file(files, model)?;
        let (sector, bytes) = (rd.sector, rd.bytes);
        let plan = bootwrite::plan(&mut rd, sector, bytes, &boot, bootwrite::Policy::Replaceable).map_err(plan_stop)?;
        let dir = backups(data).join(rw_core::install::stamp());
        let kept = bootwrite::keep_from_disk(&plan, &dir, &mut rd).map_err(|e| keep_stop(e, bootwrite::room_needed(&plan)))?;
        drop(rd);
        cx.details.push(("Backup".into(), format!("{} ({})", kept.dir().display(), kept.sha256())));

        let r = match with_writer(&mut s, &ipod.disk, |w| {
            let bytes = w.bytes;
            let r = bootwrite::write(w, &plan, bytes, &kept);
            (r, w.flush_note.take())
        }) {
            Ok(Ok((r, note))) => {
                if let Some(n) = note {
                    cx.details.push(("Cache flush".into(), n));
                }
                Ok(r)
            }
            Ok(Err(e)) => Err(e),
            Err(stop) => {
                // the disk couldn't be unmounted: nothing was written
                let _ = bootwrite::set_status(&dir, "unused");
                return Err(stop);
            }
        };
        match r {
            Ok(Ok(())) => {
                let _ = bootwrite::set_status(&dir, "done");
            }
            Ok(Err(e)) => {
                let detail = e.to_string();
                return Err(match e {
                    WriteError::NotTheSameDisk(_) | WriteError::Backup(_) => {
                        let _ = bootwrite::set_status(&dir, "unused");
                        let code = if matches!(e, WriteError::Backup(_)) { "backup" } else { "ipod_changed" };
                        fail_continue("prepare", code, detail, false)
                    }
                    WriteError::RolledBack(_) => {
                        let _ = bootwrite::set_status(&dir, "restored");
                        fail_continue("prepare", "rolled_back", detail, false)
                    }
                    // the backup stays pending: the next run settles it
                    WriteError::RestoreFailed { .. } => fail_continue("prepare", "restore_failed", detail, false),
                });
            }
            Err(OpenError::Denied { detail }) => {
                let _ = bootwrite::set_status(&dir, "unused");
                if !after_fda {
                    return Err(Stop::NeedsFda(detail));
                }
                // Full Disk Access was given and authopen still can't write:
                // the root helper, with the same writer, on this volume
                let serial = plan
                    .volume_serial()
                    .ok_or_else(|| fail("prepare", "prepare_refused", "no volume serial in the plan"))?;
                wait_for_volume(&ipod.disk)?;
                unmount(&ipod.disk)?;
                let r = by_helper(cx, ipod, serial, data, cache, 0, None);
                let _ = mount_disk(&ipod.disk);
                r?;
            }
            Err(e) => {
                let _ = bootwrite::set_status(&dir, "unused");
                return Err(open_stop("prepare", after_fda)(e));
            }
        }
        wait_for_volume(&ipod.disk)?;
        cx.step("prepare", "done", None);
        Ok(true)
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        fn of(s: &Stop) -> (&str, bool) {
            match s {
                Stop::Failed { code, can_continue, .. } => (code.as_str(), *can_continue),
                _ => panic!("not a failure"),
            }
        }

        /// Another disk at the write: nothing erased, and Continue (which
        /// for a conversion goes back to the iPod's card: app.js)
        #[test]
        fn another_disk_is_not_erased() {
            let (st, erased) = write_stop(&convert::WriteError::NotTheSameDisk("its partition map changed".into()));
            assert_eq!((of(&st), erased), (("ipod_changed", true), false));
            let (st, erased) = helper_stop("not_the_same_disk", "x".into()).unwrap_err();
            assert_eq!((of(&st), erased), (("ipod_changed", true), false));
        }

        /// A firmware partition without room or laid out otherwise is to be
        /// restored with Apple's software; a computer without room for a
        /// big backup says how much it needs, with Continue
        #[test]
        fn what_a_refused_plan_says() {
            use bootwrite::BootError as B;
            for e in [B::NoRoom { end: 2, next: 1 }, B::TooBig, B::Unusual("images would move, and the images aren't in order".into())] {
                assert_eq!(of(&plan_stop(e)), ("restore_ipod", false));
            }
            assert_eq!(of(&plan_stop(B::NotSupported)), ("not_supported", false));
            assert_eq!(of(&plan_stop(B::Read("x".into()))), ("check_failed", true));
            let st = keep_stop(std::io::Error::new(std::io::ErrorKind::StorageFull, "full"), 140_000_001);
            match st {
                Stop::Failed { code, can_continue, short_mb, .. } => assert_eq!((code.as_str(), can_continue, short_mb), ("backup_room", true, Some(141))),
                _ => panic!("not a failure"),
            }
            assert_eq!(of(&keep_stop(std::io::Error::other("x"), 0)), ("backup", false));
            // a backup of a cut write that can't be used: its own words, not "nothing was changed"
            assert_eq!(of(&damaged_stop(Path::new("/b"), "moved.bin isn't there")), ("cut_short", false));
        }

        /// The helper's outcomes: a disk it couldn't open is told as busy or
        /// unreadable, nothing written; only its writes' failures are erased
        #[test]
        fn the_helper_s_answers() {
            assert!(helper_stop("converted", String::new()).is_ok());
            for (outcome, code, cont, erased) in [
                ("busy", "unmount", true, false),
                ("not_opened", "check_failed", true, false),
                ("refused_layout", "convert_refused", false, false),
                ("refused_bootloader", "prepare_refused", false, false),
                ("table_restored", "erase_failed", false, false),
                ("table_half", "erase_half", false, true),
                ("format_failed", "format_failed", false, true),
                ("something new", "erase_half", false, true),
            ] {
                let (st, e) = helper_stop(outcome, "d".into()).unwrap_err();
                assert_eq!((of(&st), e), ((code, cont), erased), "{outcome}");
            }
        }
    }
}

#[cfg(target_os = "linux")]
pub(crate) use linux::open_stop as linux_open_stop;

#[cfg(target_os = "linux")]
mod linux {
    use super::*;
    use rw_core::bootwrite::{Recovery, WriteError};
    use rw_core::linux_disk::{inspect_with, mount_music, unmount_disk, CheckError, OpenError, Opened, Session};

    /// udisks2's or polkit's refusal, as the run tells it
    pub(crate) fn open_stop(step: &'static str) -> impl Fn(OpenError) -> Stop {
        move |e| match e {
            OpenError::Cancelled => Stop::Cancelled,
            OpenError::NotAllowed => fail(step, "not_allowed", "the password wasn't accepted"),
            OpenError::NoAgent { detail } => fail(step, "no_password", detail),
            OpenError::NoUdisks => fail(step, "no_udisks", "udisks2 isn't running"),
            OpenError::Busy { detail } => fail_continue(step, "unmount", detail, false),
            e => fail_continue(step, "check_failed", e.to_string(), false),
        }
    }

    fn check_stop(said: &rw_core::model::Said) -> impl Fn(CheckError) -> Stop + '_ {
        move |e| match e {
            CheckError::Open(o) => open_stop("ipod")(o),
            e @ CheckError::NotAnIpods { .. } => fail("ipod", said.odd_layout_code(), format!("{e} ({said:?})")),
            e => fail_continue("ipod", "check_failed", e.to_string(), false),
        }
    }

    fn unmount(disk: &str) -> Result<(), Stop> {
        unmount_disk(disk).map_err(|e| {
            let mut st = fail_continue("prepare", "unmount", e.to_string(), false);
            if let Stop::Failed { by, .. } = &mut st {
                *by = e.by.clone();
            }
            st
        })
    }

    /// Unmounts the disk's volumes, runs `f` with a read-write descriptor,
    /// closes it (the kernel reads the partitions again) and mounts the
    /// music volume again, whatever happened
    fn with_writer<T>(s: &mut Session, disk: &str, f: impl FnOnce(&mut Opened) -> T) -> Result<Result<T, OpenError>, Stop> {
        unmount(disk)?;
        let r = s.open(true).map(|mut w| f(&mut w));
        let _ = mount_music(disk, Duration::from_secs(15));
        Ok(r)
    }

    /// Waits for the iPod's music volume to be mounted again, mounting it
    /// through udisks2 where nothing else does
    fn wait_for_volume(disk: &str) -> Result<IpodDisk, Stop> {
        let start = Instant::now();
        let mut mounted = Instant::now() - Duration::from_secs(10);
        loop {
            if let Ok(i) = one_ipod() {
                if i.disk == disk {
                    return Ok(i);
                }
            }
            if start.elapsed() > Duration::from_secs(30) {
                return Err(fail_continue("prepare", "no_volume", "the iPod's volume didn't come back", false));
            }
            if mounted.elapsed() >= Duration::from_secs(3) {
                let _ = mount_music(disk, Duration::ZERO);
                mounted = Instant::now();
            }
            std::thread::sleep(Duration::from_millis(500));
        }
    }

    fn settle(dir: &Path, status: &str) -> Result<(), Stop> {
        bootwrite::set_status(dir, status).map_err(|e| fail("prepare", "backup", format!("couldn't set {}'s status to {status}: {e}", dir.display())))
    }

    /// Backups of this disk whose write may not have finished, settled as
    /// rw_core::bootwrite::recovery decides (as on a Mac). True if the disk
    /// changed.
    fn recover(cx: &mut Ctx, s: &mut Session, rd: &mut Opened, disk: &str, data: &Path) -> Result<bool, Stop> {
        let mut changed = false;
        for dir in bootwrite::pending(&backups(data)) {
            let Ok(plan) = bootwrite::load(&dir) else {
                settle(&dir, "stale")?;
                continue;
            };
            let bytes = rd.bytes;
            match bootwrite::recovery(rd, &plan, bytes) {
                Recovery::NotThisDisk => {}
                Recovery::Stale { why } => {
                    cx.details.push(("Recovery".into(), format!("{}: no longer applies ({why})", dir.display())));
                    settle(&dir, "stale")?;
                }
                Recovery::Settle { status } => settle(&dir, &status)?,
                Recovery::Damaged { why } => return Err(damaged_stop(&dir, &why)),
                Recovery::Retry { why } => return Err(fail_continue("prepare", "check_failed", why, false)),
                Recovery::PutBack => {
                    cx.details.push(("Recovery".into(), format!("{} put back", dir.display())));
                    cx.step("prepare", "now", None);
                    let r = with_writer(s, disk, |w| {
                        let bytes = w.bytes;
                        bootwrite::restore(w, &plan, bytes)
                    })?;
                    match r {
                        Ok(Ok(_)) => {
                            settle(&dir, "restored")?;
                            changed = true;
                        }
                        Ok(Err(e)) => return Err(fail_continue("prepare", "restore_failed", e, false)),
                        Err(e) => return Err(open_stop("prepare")(e)),
                    }
                    wait_for_volume(disk)?;
                }
            }
        }
        Ok(changed)
    }

    pub(super) fn run(cx: &mut Ctx, ipod: &IpodDisk, model: PatcherModel, files: &Files, data: &Path, stop: &AtomicBool) -> Result<bool, Stop> {
        let _ = stop;
        let said = rw_core::model::said(ipod.usb_product, ipod.mount_point.as_deref());
        let mut s = Session::begin(&ipod.disk).map_err(open_stop("ipod"))?;
        let (mut info, mut rd) = inspect_with(&mut s, ipod.disk_bytes).map_err(check_stop(&said))?;
        if recover(cx, &mut s, &mut rd, &ipod.disk, data)? {
            (info, rd) = inspect_with(&mut s, ipod.disk_bytes).map_err(check_stop(&said))?;
        }
        cx.details.push((
            "Disk check".into(),
            format!("via {}{}: {:?} {:?} {:?}", rd.via, if rd.direct { " (O_DIRECT)" } else { "" }, info.scheme, info.model, info.bootloader),
        ));
        cx.details.push(("Firmware images".into(), rw_core::fwpart::images_text(&info.images)));
        // the files must be for the disk's model before anything is written
        if let Some(m) = info.model {
            if m != model {
                return Err(Stop::WrongModel(m.model()));
            }
        }
        match rw_core::diskinfo::readiness(&info) {
            Readiness::Ready => {
                cx.step("ipod", "done", None);
                return Ok(false);
            }
            Readiness::NeedsBootloader => {}
            other => return Err(readiness_stop(Some(other), None)),
        }
        cx.step("ipod", "done", None);
        cx.step("prepare", "now", None);

        // plan and backup, through the read-only descriptor
        let boot = boot_file(files, model)?;
        let (sector, bytes) = (rd.sector, rd.bytes);
        let plan = bootwrite::plan(&mut rd, sector, bytes, &boot, bootwrite::Policy::Replaceable).map_err(plan_stop)?;
        let dir = backups(data).join(rw_core::install::stamp());
        let kept = bootwrite::keep_from_disk(&plan, &dir, &mut rd).map_err(|e| keep_stop(e, bootwrite::room_needed(&plan)))?;
        drop(rd);
        cx.details.push(("Backup".into(), format!("{} ({})", kept.dir().display(), kept.sha256())));

        let r = match with_writer(&mut s, &ipod.disk, |w| {
            let bytes = w.bytes;
            let r = bootwrite::write(w, &plan, bytes, &kept);
            (r, w.flush_note.take(), w.direct)
        }) {
            Ok(Ok((r, note, direct))) => {
                if let Some(n) = note {
                    cx.details.push(("Cache flush".into(), n));
                }
                if !direct {
                    cx.details.push(("Write".into(), "without O_DIRECT: cached pages dropped before each read".into()));
                }
                Ok(r)
            }
            Ok(Err(e)) => Err(e),
            Err(stop) => {
                // the disk couldn't be unmounted: nothing was written
                let _ = bootwrite::set_status(&dir, "unused");
                return Err(stop);
            }
        };
        match r {
            Ok(Ok(())) => {
                let _ = bootwrite::set_status(&dir, "done");
            }
            Ok(Err(e)) => {
                let detail = e.to_string();
                return Err(match e {
                    WriteError::NotTheSameDisk(_) | WriteError::Backup(_) => {
                        let _ = bootwrite::set_status(&dir, "unused");
                        let code = if matches!(e, WriteError::Backup(_)) { "backup" } else { "ipod_changed" };
                        fail_continue("prepare", code, detail, false)
                    }
                    WriteError::RolledBack(_) => {
                        let _ = bootwrite::set_status(&dir, "restored");
                        fail_continue("prepare", "rolled_back", detail, false)
                    }
                    // the backup stays pending: the next run settles it
                    WriteError::RestoreFailed { .. } => fail_continue("prepare", "restore_failed", detail, false),
                });
            }
            Err(e) => {
                // the read-write descriptor wasn't given: nothing was written
                let _ = bootwrite::set_status(&dir, "unused");
                return Err(open_stop("prepare")(e));
            }
        }
        wait_for_volume(&ipod.disk)?;
        cx.step("prepare", "done", None);
        Ok(true)
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        fn of(s: &Stop) -> Option<(&str, bool)> {
            match s {
                Stop::Failed { code, can_continue, .. } => Some((code.as_str(), *can_continue)),
                _ => None,
            }
        }

        /// polkit's answers: Cancel changes nothing; no agent and a refused
        /// password are told apart; a busy disk offers Continue
        #[test]
        fn what_the_run_says_for_udisks_refusals() {
            assert!(matches!(open_stop("ipod")(OpenError::Cancelled), Stop::Cancelled));
            assert_eq!(of(&open_stop("ipod")(OpenError::NotAllowed)), Some(("not_allowed", false)));
            assert_eq!(of(&open_stop("ipod")(OpenError::NoAgent { detail: "x".into() })), Some(("no_password", false)));
            assert_eq!(of(&open_stop("prepare")(OpenError::Busy { detail: "x".into() })), Some(("unmount", true)));
            assert_eq!(of(&open_stop("ipod")(OpenError::NoUdisks)), Some(("no_udisks", false)));
            assert_eq!(of(&open_stop("ipod")(OpenError::Failed { detail: "x".into() })), Some(("check_failed", true)));
        }
    }
}
