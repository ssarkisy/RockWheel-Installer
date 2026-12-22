//! One install or update, run on its own thread, told to the window as
//! "install" events (plan §3.3): the files, the iPod and its disk check, the
//! bootloader for a first install (prepare.rs), the copy, the check of the
//! copy, the eject.
//!
//! The files are the release's (or the folder's) for the model the iPod's
//! volume says (rw_core::model::model_of), the Video's when it says nothing.
//! The disk check reads the model from the firmware partition itself; when
//! it is the other one, no bootloader has been written yet (on a Mac an
//! earlier cut write may have been put back first, which is a restore): the
//! run takes that model's files, checks the room for them again, and checks
//! the disk again (a second password on a Mac; on Windows a second UAC for
//! the helper's inspect, so a first install asks three times).
//!
//! A Mac-formatted iPod is converted only in a run the window started after
//! the person typed ERASE for that iPod ([`Erase`]: its disk and size, as
//! the window showed it); the run takes no other. Once the conversion has
//! begun writing, a failure says the iPod is erased (`erased`), whatever
//! step it is in.
//!
//! Another firmware's `.rockbox` (one with none of RockWheel's signs,
//! rw_core::install::goes_aside) is renamed `.rockbox-old-<date>` only once
//! the person agrees in a system dialog ([`agree_to_aside`]), asked once:
//! before the files are downloaded, or before anything is written if it
//! couldn't be asked then; Cancel ends the run with nothing changed.

pub(crate) mod classic;

use crate::{cache_dir, dev_volume, find_ipods};
use rw_core::archive::Archive;
use rw_core::eject::EjectOutcome;
use rw_core::games::{GamesFound, InArchive};
use rw_core::install::{self, EngineError, GamesChoice, GamesPlan, Job, Progress};
use rw_core::model::{model_of, Model};
use rw_core::report::Report;
use rw_core::source::{self, Files, SourceError};
use rw_core::state::{read_installed, DiskFormat, Installed, IpodDisk};
use rw_core::volume::{DirVolume, Volume};
use serde::Serialize;
use std::path::PathBuf;
use std::sync::atomic::AtomicBool;
use std::time::{Duration, Instant};
use tauri::{AppHandle, Emitter, Manager};

pub enum Src {
    Release(String),
    Folder(PathBuf),
}

/// The Mac-formatted iPod the person typed ERASE for: its disk and size as
/// the window showed them, and its id (ClassicView::id, the state's ipod_id)
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Erase {
    pub disk: String,
    pub bytes: Option<u64>,
    pub id: Option<String>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub(crate) enum Event {
    /// The version is known (from the files), and the iPod they are for;
    /// again when the disk check takes the other model's files
    Begin { version: String, from_folder: bool, model: Model },
    Step { step: &'static str, state: &'static str, detail: Option<String> },
    Progress { step: &'static str, done: u64, total: u64, files_done: usize, files_total: usize },
    Done {
        version: String,
        /// The iPod it is on
        model: Model,
        ejected: EjectOutcome,
        moved_aside: Option<String>,
        rewritten: usize,
        first_install: bool,
        /// The iPod was converted from the Mac's format: its music comes back
        /// with a sync
        converted: bool,
        /// What the run did with the extra games: those it wrote and took
        /// off, and the choice it noted
        games: GamesPlan,
        /// The person chose in the Options column, but these files have no
        /// games: they were left as they are, as the scripts leave them
        games_missing: bool,
        /// The classic's bootloader goes in through its update mode next
        #[serde(skip_serializing_if = "Option::is_none")]
        dfu: Option<classic::Dfu>,
        /// A classic in Apple's disk mode and no DFU required: its NOR can't
        /// be seen there, so the window never says the bootloader is
        /// installed or that the iPod restarts into RockWheel (C7 amendment 9)
        #[serde(skip_serializing_if = "std::ops::Not::not")]
        bootloader_unseen: bool,
        /// A classic in Apple's disk mode over Rockbox's files: Rockbox's
        /// bootloader, if there, stays until the DFU offered replaces it
        #[serde(skip_serializing_if = "std::ops::Not::not")]
        over_rockbox: bool,
        /// A classic in Apple's disk mode whose volume's description
        /// RockWheel's firmware wouldn't serve, by its own rule: Finder is
        /// given its 6.5G template (C7 amendments 12, 18)
        #[serde(skip_serializing_if = "std::ops::Not::not")]
        description_unread: bool,
        /// With description_unread: the description was read, and refused
        /// or not written
        #[serde(skip_serializing_if = "std::ops::Not::not")]
        description_unsaved: bool,
    },
    /// The password dialog was cancelled: nothing changed
    Cancelled,
    /// macOS refused the disk: the Full Disk Access screen
    NeedsFullDiskAccess { detail: String },
    /// Stop was pressed
    Stopped { step: &'static str, unfinished: bool },
    Failed(Failure),
}

#[derive(Debug, Clone, Serialize)]
pub(crate) struct Failure {
    step: &'static str,
    /// What the window says, by this key in strings.js
    code: String,
    detail: String,
    /// Continue is offered
    can_continue: bool,
    /// Continue only checks the copy again
    check_only: bool,
    short_mb: Option<u64>,
    /// The app holding the iPod, when the system named it
    by: Option<String>,
    /// The run's conversion had begun writing: the iPod is erased
    erased: bool,
    /// Apple's firmware on the iPod, and the one RockWheel needs (old_firmware)
    #[serde(skip_serializing_if = "Option::is_none")]
    has: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    needs: Option<String>,
    /// For "Copy report", already scrubbed
    report: String,
}

pub(crate) enum Stop {
    Failed { step: &'static str, code: String, detail: String, can_continue: bool, check_only: bool, short_mb: Option<u64>, by: Option<String> },
    Cancelled,
    #[cfg_attr(target_os = "linux", allow(dead_code))]
    NeedsFda(String),
    Stopped { step: &'static str, unfinished: bool },
    /// The disk check found the other model than the files are for, before
    /// anything was written: the run takes that model's files
    WrongModel(Model),
    /// A bootloader to write, and Apple's firmware older than its last for
    /// this iPod: nothing was written
    OldFirmware { has: String, needs: String },
    /// The classic's description doesn't tell its Apple software: the person
    /// looks in Settings › About for `needs` and says so (§3.8)
    VersionUnknown { needs: String },
}

pub(crate) fn fail(step: &'static str, code: &str, detail: impl Into<String>) -> Stop {
    Stop::Failed { step, code: code.into(), detail: detail.into(), can_continue: false, check_only: false, short_mb: None, by: None }
}

pub(crate) fn fail_continue(step: &'static str, code: &str, detail: impl Into<String>, check_only: bool) -> Stop {
    Stop::Failed { step, code: code.into(), detail: detail.into(), can_continue: true, check_only, short_mb: None, by: None }
}

pub(crate) struct Ctx<'a> {
    app: &'a AppHandle,
    pub(crate) details: Vec<(String, String)>,
    private: Vec<String>,
    last_emit: Instant,
    /// The conversion began writing: the iPod's music is gone
    pub(crate) erased: bool,
}

impl Ctx<'_> {
    fn emit(&self, e: Event) {
        let _ = self.app.emit("install", e);
    }

    pub(crate) fn step(&self, step: &'static str, state: &'static str, detail: Option<String>) {
        self.emit(Event::Step { step, state, detail });
    }

    /// At most ten a second, and always the last one
    pub(crate) fn progress(&mut self, step: &'static str, done: u64, total: u64, files: (usize, usize)) {
        let end = done >= total && total > 0;
        if end || self.last_emit.elapsed() >= Duration::from_millis(100) {
            self.last_emit = Instant::now();
            self.emit(Event::Progress { step, done, total, files_done: files.0, files_total: files.1 });
        }
    }
}

/// The question before a run that renames another firmware's `.rockbox`, in
/// the window's language (texts.rs); the English defaults are the English
/// (UK) catalog's system texts
const ASIDE_TITLE: &str = "Rename the .rockbox folder?";
const ASIDE_TEXT: &str = "The .rockbox folder on this iPod isn’t RockWheel’s. It will be renamed .rockbox-old- followed by today’s date and stay on the iPod. Its settings and database won’t carry over to RockWheel.";
const ASIDE_RENAME: &str = "Rename and Install";
const ASIDE_CANCEL: &str = "Cancel";

/// Asks in a system dialog whether the iPod's `.rockbox` may be renamed:
/// true for Rename, false for Cancel or a closed dialog
fn agree_to_aside(app: &AppHandle) -> bool {
    use tauri_plugin_dialog::{DialogExt, MessageDialogButtons, MessageDialogKind};
    app.dialog()
        .message(crate::texts::text("aside_text", ASIDE_TEXT))
        .title(crate::texts::text("aside_title", ASIDE_TITLE))
        .kind(MessageDialogKind::Warning)
        .buttons(MessageDialogButtons::OkCancelCustom(
            crate::texts::text("aside_rename", ASIDE_RENAME),
            crate::texts::text("aside_cancel", ASIDE_CANCEL),
        ))
        .blocking_show()
}

/// The question, if the volume at `mount` would have its `.rockbox` renamed
/// and nobody agreed yet: Cancel stops the run as the password dialog's
/// does, nothing changed
fn ask_aside(cx: &mut Ctx, mount: &std::path::Path, agreed: &mut bool) -> Result<(), Stop> {
    if *agreed {
        return Ok(());
    }
    let aside = install::goes_aside(&DirVolume::new(mount)).map_err(|e| fail_continue("ipod", "unreadable", e.to_string(), false))?;
    if aside {
        if !agree_to_aside(cx.app) {
            return Err(Stop::Cancelled);
        }
        *agreed = true;
        cx.details.push(("Rename".into(), "the iPod's .rockbox isn't RockWheel's: renaming it was agreed to".into()));
    }
    Ok(())
}

pub(crate) fn home() -> Option<PathBuf> {
    std::env::var_os(if cfg!(windows) { "USERPROFILE" } else { "HOME" }).map(PathBuf::from)
}

/// `games` is the Options column's choice, when the person changed it; else
/// the iPod's own choice is kept
#[allow(clippy::too_many_arguments)]
pub fn run(app: &AppHandle, src: Src, games: Option<GamesChoice>, stop: &AtomicBool, check_only: bool, after_fda: bool, erase: Option<Erase>, confirmed: Option<String>, hwnd: isize) {
    let from_folder = matches!(src, Src::Folder(_));
    let mut cx = Ctx {
        app,
        details: vec![("Source".into(), if from_folder { "a folder".into() } else { "a release".into() })],
        private: Vec::new(),
        last_emit: Instant::now() - Duration::from_secs(1),
        erased: false,
    };
    // flow takes the other model's files once; a second time is a failure
    // the classic's run is its own (flow/classic.rs)
    let res = match classic::candidate() {
        Some(ipod) => classic::flow(&mut cx, &src, games, stop, check_only, erase.as_ref(), confirmed.as_deref(), hwnd, ipod),
        None => flow(&mut cx, src, games, stop, check_only, after_fda, erase.as_ref(), hwnd),
    };
    let res = res.map_err(|e| match e {
        Stop::WrongModel(m) => fail("ipod", "generic", format!("the disk is an iPod {m:?}'s, again another model than the files")),
        e => after_erase(e, cx.erased),
    });
    match res {
        Ok(done) => cx.emit(done),
        Err(Stop::Cancelled) => cx.emit(Event::Cancelled),
        Err(Stop::NeedsFda(detail)) => cx.emit(Event::NeedsFullDiskAccess { detail }),
        Err(Stop::Stopped { step, unfinished }) => cx.emit(Event::Stopped { step, unfinished }),
        Err(Stop::WrongModel(_)) => unreachable!("made a failure above"),
        Err(Stop::OldFirmware { has, needs }) => {
            let detail = format!("Apple's firmware {has} on the iPod; RockWheel needs {needs}");
            versions_failed(&cx, "old_firmware", detail, Some(has), needs);
        }
        Err(Stop::VersionUnknown { needs }) => {
            let detail = format!("the iPod's description doesn't say its Apple software; RockWheel needs {needs}");
            versions_failed(&cx, "version_unknown", detail, None, needs);
        }
        Err(Stop::Failed { step, code, detail, can_continue, check_only, short_mb, by }) => {
            if cx.erased {
                cx.details.push(("Erased".into(), "the conversion had begun: the iPod's music is gone".into()));
            }
            let report = Report {
                installer: env!("CARGO_PKG_VERSION").into(),
                system: rw_core::report::system(),
                step: step.into(),
                code: code.clone(),
                error: detail.clone(),
                details: cx.details.clone(),
            }
            .render(home().as_deref(), &cx.private);
            let detail = rw_core::report::scrub(&detail, home().as_deref(), &cx.private);
            cx.emit(Event::Failed(Failure { step, code, detail, can_continue, check_only, short_mb, by, erased: cx.erased, has: None, needs: None, report }));
        }
    }
}

/// Apple's software too old, or not told: nothing was written
fn versions_failed(cx: &Ctx, code: &str, detail: String, has: Option<String>, needs: String) {
    let report = Report {
        installer: env!("CARGO_PKG_VERSION").into(),
        system: rw_core::report::system(),
        step: "ipod".into(),
        code: code.into(),
        error: detail.clone(),
        details: cx.details.clone(),
    }
    .render(home().as_deref(), &cx.private);
    cx.emit(Event::Failed(Failure {
        step: "ipod",
        code: code.into(),
        detail,
        can_continue: false,
        check_only: false,
        short_mb: None,
        by: None,
        erased: cx.erased,
        has,
        needs: Some(needs),
        report,
    }));
}

/// Stop pressed, or a password dialog cancelled, after the conversion began
/// writing: the iPod is erased, so the run ends as a failure that says so
/// (and offers Continue, a first install), never as "nothing was changed"
fn after_erase(e: Stop, erased: bool) -> Stop {
    if !erased {
        return e;
    }
    match e {
        Stop::Stopped { step, .. } => fail_continue(step, "stopped", "Stop was pressed after the iPod was erased", false),
        Stop::Cancelled => fail_continue("prepare", "cancelled", "the password dialog was cancelled after the iPod was erased", false),
        e => e,
    }
}

fn source_stop(e: SourceError) -> Stop {
    match e {
        SourceError::Stopped => Stop::Stopped { step: "files", unfinished: false },
        SourceError::Download { .. } => fail_continue("files", "download", e.to_string(), false),
        SourceError::Damaged(_) => fail("files", "damaged", e.to_string()),
        SourceError::UnknownBootloader => fail("files", "unknown_bootloader", e.to_string()),
        SourceError::Missing(_) => fail("files", "missing", e.to_string()),
        // the release has no firmware for this model (the Video's only, 1.4)
        SourceError::NotFound(ref n) if Model::ALL.iter().any(|m| m.firmware_zip() == n) => {
            fail("files", "no_build", e.to_string())
        }
        _ => fail("files", "files", e.to_string()),
    }
}

/// The files of the run's source for `model`, with the download's progress
fn files_for(cx: &mut Ctx, src: &Src, model: Model, cache: &std::path::Path, stop: &AtomicBool) -> Result<Files, Stop> {
    match src {
        Src::Release(tag) => {
            let mut each = |p: &source::Fetching| {
                if p.file == model.firmware_zip() {
                    cx.progress("files", p.done, p.total.unwrap_or(0), (0, 0));
                }
            };
            source::fetch_release(&source::Http, &crate::origin(), tag, model, cache, stop, &mut each).map_err(source_stop)
        }
        Src::Folder(p) => source::from_folder(p, model).map_err(source_stop),
    }
}

/// The run's iPod at its start: for a conversion, the one Mac-formatted
/// iPod the person typed ERASE for (its disk, size and id), or that iPod
/// already FAT32 (a first install then); otherwise [`one_ipod`]
fn the_ipod(erase: Option<&Erase>) -> Result<IpodDisk, Stop> {
    let Some(e) = erase else { return one_ipod() };
    let found = find_ipods().map_err(|e| fail("ipod", "no_ipod", e))?;
    match found.as_slice() {
        [] => Err(fail_continue("ipod", "no_ipod", "no iPod connected", false)),
        [one] if one.format == DiskFormat::MacHfs || (one.format == DiskFormat::Fat32 && one.mount_point.is_some()) => {
            if one.disk != e.disk || one.disk_bytes != e.bytes {
                return Err(fail("ipod", "ipod_changed", format!("ERASE was typed for {} ({:?} bytes), and {} ({:?} bytes) is connected", e.disk, e.bytes, one.disk, one.disk_bytes)));
            }
            if e.id.as_deref() != Some(crate::dfu::record::Id::of_any(one).token().as_str()) {
                return Err(fail("ipod", "ipod_changed", "ERASE was typed for another iPod on the same disk"));
            }
            Ok(one.clone())
        }
        [_] => Err(fail_continue("ipod", "no_volume", "the iPod's music volume isn't mounted", false)),
        _ => Err(fail("ipod", "more_than_one", "more than one iPod is connected")),
    }
}

/// The one FAT32 iPod with a mounted volume, or why not
pub(crate) fn one_ipod() -> Result<IpodDisk, Stop> {
    let found = find_ipods().map_err(|e| fail("ipod", "no_ipod", e))?;
    match found.as_slice() {
        [] => Err(fail_continue("ipod", "no_ipod", "no iPod connected", false)),
        [one] if one.format == DiskFormat::Fat32 && one.mount_point.is_some() => Ok(one.clone()),
        [one] if one.format == DiskFormat::MacHfs => Err(fail("ipod", "mac_formatted", "the iPod is formatted for Mac")),
        [_] => Err(fail_continue("ipod", "no_volume", "the iPod's music volume isn't mounted", false)),
        _ => Err(fail("ipod", "more_than_one", "more than one iPod is connected")),
    }
}

/// What tells one music volume from another beyond discovery's disk number
/// and mount point: on a Mac its partition and VolumeUUID, which MacVolume
/// keeps across the check's remount; on Windows its FAT serial, which the
/// run compares after the helper's write. Taken before and after something
/// slow, such as reading Music, and compared whole.
#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct VolumeId {
    disk: String,
    partition: Option<String>,
    mount: Option<PathBuf>,
    uuid: Option<String>,
    serial: Option<u32>,
}

pub(crate) fn volume_id(ipod: &IpodDisk) -> Result<VolumeId, String> {
    #[allow(unused_mut)]
    let mut id = VolumeId {
        disk: ipod.disk.clone(),
        partition: ipod.partition.clone(),
        mount: ipod.mount_point.clone(),
        uuid: None,
        serial: ipod.volume_serial,
    };
    #[cfg(target_os = "macos")]
    if dev_volume().is_none() {
        let part = ipod.partition.as_deref().ok_or("the iPod's volume has no partition id")?;
        let v = rw_core::mac_volume::MacVolume::new(&ipod.disk, part).map_err(|e| e.to_string())?;
        if Some(v.mount_point()) != ipod.mount_point.as_deref() {
            return Err("the iPod's volume moved".into());
        }
        id.uuid = v.uuid().map(str::to_string);
    }
    Ok(id)
}

#[cfg(target_os = "macos")]
fn open_volume(ipod: &IpodDisk) -> Result<Box<dyn Volume>, String> {
    if let Some(dev) = dev_volume() {
        return Ok(Box::new(DirVolume::new(dev)));
    }
    let part = ipod.partition.as_deref().ok_or("the iPod's volume has no partition id")?;
    let v = rw_core::mac_volume::MacVolume::new(&ipod.disk, part).map_err(|e| e.to_string())?;
    if Some(v.mount_point()) != ipod.mount_point.as_deref() {
        return Err("the iPod's volume moved".into());
    }
    Ok(Box::new(v))
}

#[cfg(not(target_os = "macos"))]
fn open_volume(ipod: &IpodDisk) -> Result<Box<dyn Volume>, String> {
    match ipod.mount_point.clone() {
        Some(m) => Ok(Box::new(DirVolume::new(m))),
        None => Err("the iPod's volume isn't mounted".into()),
    }
}

fn engine_stop(step: &'static str, e: EngineError) -> Stop {
    let detail = e.to_string();
    match e {
        EngineError::Stopped => Stop::Stopped { step, unfinished: true },
        EngineError::NoRoom(s) => Stop::Failed {
            step,
            code: "no_room".into(),
            detail,
            can_continue: false,
            check_only: false,
            short_mb: Some(s.short_mb()),
            by: None,
        },
        EngineError::Read { .. } => fail_continue(step, "read", detail, true),
        EngineError::Reload(ref err) => {
            let (code, by) = remount_failure(err);
            Stop::Failed { step, code: code.into(), detail, can_continue: true, check_only: true, short_mb: None, by }
        }
        EngineError::Mismatch { .. } => fail_continue(step, "mismatch", detail, false),
        EngineError::Full { .. } => fail_continue(step, "full", detail, false),
        EngineError::Write { .. } => fail_continue(step, "write", detail, false),
        EngineError::Archive { .. } => fail(step, "archive", detail),
        // the volume came to want a rename after the question: asked again
        // on Continue
        EngineError::NotAgreed => fail_continue(step, "ipod_changed", detail, false),
    }
}

/// The window's code for a failed remount, and the process to name when
/// diskutil named the one holding the volume. Finder named takes the Finder
/// sentence (`by` none).
fn remount_failure(err: &std::io::Error) -> (&'static str, Option<String>) {
    use rw_core::volume::ReloadError;
    match ReloadError::of(err) {
        Some(ReloadError::Dissenter { by, .. }) if by == "Finder" => ("remount", None),
        Some(ReloadError::Dissenter { by, .. }) => ("remount", Some(by.clone())),
        Some(ReloadError::Busy(_)) => ("remount_busy", None),
        Some(ReloadError::OtherDisk(_)) => ("remount_other", None),
        Some(ReloadError::NotMounted(_) | ReloadError::Stopped) | None => ("remount_lost", None),
    }
}

/// The room on the volume for these files, before any password and before
/// a bootloader is written
fn room_for(mount: &std::path::Path, fw: &Archive, games: Option<&Archive>, choice: &GamesChoice) -> Result<(), Stop> {
    let dir = DirVolume::new(mount);
    let plan = install::plan(&dir, fw, games, choice).map_err(|e| fail_continue("ipod", "unreadable", e.to_string(), false))?;
    let room = install::space(&dir, &plan, fw, games).map_err(|e| fail_continue("ipod", "unreadable", e.to_string(), false))?;
    if room.short_by() > 0 {
        return Err(engine_stop("ipod", EngineError::NoRoom(room)));
    }
    Ok(())
}

/// The model of a run that writes its bootloader by ipodpatcher's steps:
/// the classic's run (crate::classic) never comes here
fn patcher_model(files: &Files) -> Result<rw_core::model::PatcherModel, Stop> {
    files.model.patcher().ok_or_else(|| fail("ipod", "generic", "the classic's files in the Video's run"))
}

/// The run's files, for the report
fn installing(files: &Files) -> String {
    format!("{}, {} {}", files.version_text(), files.model.firmware_zip(), files.firmware_sha256)
}

#[allow(clippy::too_many_arguments)]
fn flow(
    cx: &mut Ctx,
    src: Src,
    asked: Option<GamesChoice>,
    stop: &AtomicBool,
    check_only: bool,
    after_fda: bool,
    erase: Option<&Erase>,
    hwnd: isize,
) -> Result<Event, Stop> {
    // 1. The files
    cx.step("files", "now", None);
    let cache = cache_dir(cx.app).map_err(|e| fail("files", "files", e))?;
    let data = cx.app.path().app_data_dir().map_err(|e| fail("files", "files", e.to_string()))?;
    let from_folder = matches!(src, Src::Folder(_));
    // another iPod than a Video or a photo, by its USB product ID: refused
    // before anything is downloaded or asked
    if let Ok(i) = the_ipod(erase) {
        if let rw_core::model::Said::Other { what } = rw_core::model::usb_says(i.usb_product) {
            return Err(fail("ipod", "not_supported", what));
        }
    }
    // another firmware's .rockbox: asked before anything is downloaded (not
    // on a Mac-formatted iPod, which the conversion erases)
    let mut aside_agreed = false;
    if let Some(m) = the_ipod(erase).ok().filter(|i| i.format == DiskFormat::Fat32).and_then(|i| i.mount_point) {
        ask_aside(cx, &m, &mut aside_agreed)?;
    }
    // the model the volume says, without a password (a Mac-formatted
    // iPod's HFS+ volume too); the Video's otherwise
    let said = the_ipod(erase).ok().and_then(|i| i.mount_point).and_then(|m| model_of(&m));
    let mut files = files_for(cx, &src, said.unwrap_or(Model::Video), &cache, stop)?;
    let version = files.version_text();
    cx.details.push(("Installing".into(), installing(&files)));
    cx.emit(Event::Begin { version: version.clone(), from_folder, model: files.model });
    cx.step("files", "done", None);

    // 2. The iPod, and the room on it: before any password. A Mac-formatted
    // one is converted (the person typed ERASE for it): its volume is
    // erased, so nothing on it is read but its model, and the room is the
    // whole partition's, which the copy checks again
    let ipod = the_ipod(erase)?;
    let converting = ipod.format == DiskFormat::MacHfs;
    cx.private.extend(ipod.mount_point.as_ref().map(|m| m.to_string_lossy().into_owned()));
    cx.private.extend(ipod.volume_name.clone());
    // No RockWheel on the volume: likely a first install, so the password
    // asks to write as well as to read
    let want_write = if converting {
        cx.details.push(("On the iPod".into(), "formatted for Mac: to be converted".into()));
        true
    } else {
        let mount = ipod.mount_point.clone().expect("one_ipod");
        match read_installed(&mount) {
            Installed::Unreadable { error } => return Err(fail_continue("ipod", "unreadable", error, false)),
            // another player's firmware on the volume (rockbox-info.txt): the
            // disk check decides, and its folder goes aside as Rockbox's
            i => {
                cx.details.push(("On the iPod".into(), format!("{i:?}")));
                matches!(i, Installed::StockOnly | Installed::Rockbox { .. } | Installed::OtherModel { .. })
            }
        }
    };
    cx.details.push((
        "iPod".into(),
        format!(
            "{} GB disk, {} MB free",
            ipod.disk_bytes.unwrap_or(0) / 1_000_000_000,
            ipod.free_bytes.unwrap_or(0) / 1_000_000
        ),
    ));
    let mut fw = Archive::open_firmware(&files.firmware, files.model).map_err(|e| fail("files", "archive", e.to_string()))?;
    let mut games = files.games.as_deref().map(Archive::open).transpose().map_err(|e| fail("files", "archive", e.to_string()))?;
    // the Options column's choice, or the iPod's own: an update keeps what it
    // has. A game of the release's that the app doesn't know yet counts too;
    // one whose plugin the firmware has (moved into rockbox.zip) doesn't.
    let found = match (&ipod.mount_point, converting) {
        (Some(m), false) => {
            let release = games.as_ref().map(|g| InArchive::of(g).games).unwrap_or_default();
            rw_core::games::found(&DirVolume::new(m), &release, &rw_core::games::rocks_in(&fw)).unwrap_or(GamesFound::NotChosen)
        }
        _ => GamesFound::NotChosen,
    };
    let chosen = asked.is_some();
    let choice = found.choice(asked);
    cx.details.push(("Games".into(), format!("{choice:?}{}", if chosen { ", chosen" } else { "" })));
    let mut games_missing = chosen && games.is_none();
    if let (Some(m), false) = (&ipod.mount_point, converting) {
        room_for(m, &fw, games.as_ref(), &choice)?;
        // the question, if this volume wants a rename and nobody was asked
        ask_aside(cx, m, &mut aside_agreed)?;
    }

    // 3. The disk check: a Video or a photo, FAT32, with a bootloader,
    // written now for a first install
    cx.step("ipod", "now", None);
    let first_install = if dev_volume().is_none() {
        let pm = patcher_model(&files)?;
        match crate::prepare::check_and_prepare(cx, &ipod, pm, want_write, after_fda, converting, &files, &data, &cache, stop, hwnd) {
            // the volume said nothing, or something else than the disk:
            // nothing was written; that model's files, and the check again
            Err(Stop::WrongModel(model)) => {
                cx.details.push(("Model".into(), format!("the disk says {model:?}, the volume {said:?}")));
                cx.step("files", "now", None);
                files = files_for(cx, &src, model, &cache, stop)?;
                if files.version_text() != version {
                    return Err(fail("files", "files", "the other model's files are another version"));
                }
                cx.details.push(("Installing".into(), installing(&files)));
                cx.emit(Event::Begin { version: version.clone(), from_folder, model: files.model });
                fw = Archive::open_firmware(&files.firmware, files.model).map_err(|e| fail("files", "archive", e.to_string()))?;
                games = files.games.as_deref().map(Archive::open).transpose().map_err(|e| fail("files", "archive", e.to_string()))?;
                games_missing = chosen && games.is_none();
                cx.step("files", "done", None);
                // the room for these files, before their bootloader is written
                if let (Some(m), false) = (&ipod.mount_point, converting) {
                    room_for(m, &fw, games.as_ref(), &choice)?;
                }
                cx.step("ipod", "now", None);
                crate::prepare::check_and_prepare(cx, &ipod, patcher_model(&files)?, want_write, after_fda, converting, &files, &data, &cache, stop, hwnd)?
            }
            r => r?,
        }
    } else {
        cx.step("ipod", "done", None);
        false
    };
    // the same iPod as before the password; after the bootloader's write
    // its volume was mounted again, perhaps elsewhere. A converted iPod has
    // a new volume on the same disk, which its disk check read as such.
    let again = one_ipod()?;
    if converting {
        if again.disk != ipod.disk {
            return Err(fail_continue("ipod", "ipod_changed", "another disk after the conversion", false));
        }
    } else {
        let moved = again.mount_point != ipod.mount_point && !first_install;
        // Windows: the volume's serial number too (the helper's write was tied to it)
        let other_volume = matches!((ipod.volume_serial, again.volume_serial), (Some(a), Some(b)) if a != b);
        if again.disk != ipod.disk || again.partition != ipod.partition || moved || other_volume {
            return Err(fail_continue("ipod", "ipod_changed", "the iPod changed during the check", false));
        }
    }
    let ipod = again;
    let (outcome, games_plan, ejected) = copy_and_eject(
        cx,
        &ipod,
        Copy { fw: &mut fw, games: games.as_mut(), choice, version: &version, tag: files.tag.clone(), aside_agreed, check_only, finish: true },
        stop,
    )?;
    Ok(Event::Done {
        version,
        model: files.model,
        ejected,
        moved_aside: outcome.moved_aside,
        rewritten: outcome.rewritten.len(),
        first_install: first_install || converting,
        converted: converting,
        games: games_plan,
        games_missing,
        dfu: None,
        bootloader_unseen: false,
        over_rockbox: false,
        description_unread: false,
        description_unsaved: false,
    })
}

/// What steps 4 to 6 take
pub(crate) struct Copy<'a> {
    pub(crate) fw: &'a mut Archive,
    pub(crate) games: Option<&'a mut Archive>,
    pub(crate) choice: GamesChoice,
    pub(crate) version: &'a str,
    pub(crate) tag: Option<String>,
    pub(crate) aside_agreed: bool,
    /// Continue after a failed read of the copy
    pub(crate) check_only: bool,
    /// The mark goes: false when the classic's DFU must still follow, so
    /// that the next connection finishes the install
    pub(crate) finish: bool,
}

/// 4. The copy, 5. its check, 6. the eject
pub(crate) fn copy_and_eject(cx: &mut Ctx, ipod: &IpodDisk, c: Copy, stop: &AtomicBool) -> Result<(install::Outcome, GamesPlan, EjectOutcome), Stop> {
    cx.private.extend(ipod.mount_point.as_ref().map(|m| m.to_string_lossy().into_owned()));
    let mut vol = open_volume(ipod).map_err(|e| fail_continue("copy", "ipod_changed", e, false))?;
    let plan = install::plan(&*vol, c.fw, c.games.as_deref(), &c.choice).map_err(|e| engine_stop("copy", EngineError::Write { path: String::new(), error: e }))?;
    cx.details.push(("Plan".into(), format!("{plan:?}")));
    if plan.rockwheel == Some(rw_core::state::Sign::State) {
        // RockWheel's by its own files alone (rw_core::state::ROCKWHEEL_STATE)
        cx.details.push(("RockWheel".into(), "known by its own files, its marker missing: updated in place".into()));
    }
    // Continue after a failed read only checks, when the mark is this run's
    let resume_check = c.check_only && plan.unfinished.as_ref().is_some_and(|m| m.to == c.version);
    let games_plan = plan.games.clone();
    let mut job = Job { firmware: c.fw, games: c.games, plan, to: c.version.to_string(), tag: c.tag, aside_agreed: c.aside_agreed };
    let mut outcome = install::Outcome::default();
    let app = cx.app;
    {
        let mut each = |p: &Progress| {
            let step = match p.phase {
                install::Phase::Copy => "copy",
                install::Phase::Check => "check",
            };
            cx.progress(step, p.bytes_done, p.bytes_total, (p.files_done, p.files_total));
        };
        if !resume_check {
            app.emit("install", Event::Step { step: "copy", state: "now", detail: None }).ok();
            let room = install::space(&*vol, &job.plan, job.firmware, job.games.as_deref())
                .map_err(|e| engine_stop("copy", EngineError::Read { path: String::new(), error: e }))?;
            if room.short_by() > 0 {
                return Err(engine_stop("copy", EngineError::NoRoom(room)));
            }
            outcome = install::copy(&*vol, &mut job, stop, &mut each).map_err(|e| engine_stop("copy", e))?;
            app.emit("install", Event::Step { step: "copy", state: "done", detail: None }).ok();
        } else {
            app.emit("install", Event::Step { step: "copy", state: "done", detail: None }).ok();
        }

        // 5. The check of the copy
        app.emit("install", Event::Step { step: "check", state: "now", detail: None }).ok();
        outcome.rewritten = install::check(&mut *vol, &mut job, stop, &mut each).map_err(|e| engine_stop("check", e))?;
    }
    if c.finish {
        install::finish(&*vol).map_err(|e| engine_stop("check", e))?;
    }
    cx.step("check", "done", None);

    // 6. Eject, the disk the check found the volume on
    cx.step("eject", "now", None);
    let disk = vol.moved_to().map_or_else(|| ipod.disk.clone(), str::to_string);
    if disk != ipod.disk {
        cx.details.push(("Check".into(), format!("the iPod's disk came back as {disk} after the remount")));
    }
    drop(vol);
    let ejected = if dev_volume().is_some() {
        EjectOutcome::Ejected
    } else {
        rw_core::eject::eject(&disk)
    };
    cx.step("eject", "done", None);
    Ok((outcome, games_plan, ejected))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn code(s: &Stop) -> Option<(&str, bool)> {
        match s {
            Stop::Failed { code, can_continue, .. } => Some((code.as_str(), *can_continue)),
            _ => None,
        }
    }

    /// The reviewer's traces: Stop during the password or the check before
    /// the erase is a plain Stopped ("nothing was changed"); Stop or a
    /// cancelled password after it is an erased failure, with Continue
    #[test]
    fn a_stop_or_a_cancel_after_the_erase_says_the_ipod_is_erased() {
        // before the erase: as it was
        let before = crate::prepare::not_stopped(&AtomicBool::new(true), "ipod").unwrap_err();
        assert!(matches!(before, Stop::Stopped { step: "ipod", unfinished: false }));
        assert!(matches!(after_erase(before, false), Stop::Stopped { unfinished: false, .. }));
        assert!(crate::prepare::not_stopped(&AtomicBool::new(false), "ipod").is_ok());
        assert!(matches!(after_erase(Stop::Cancelled, false), Stop::Cancelled));
        // (a) the app's path: Stop seen before the bootloader, after the erase
        let st = after_erase(crate::prepare::not_stopped(&AtomicBool::new(true), "prepare").unwrap_err(), true);
        assert_eq!(code(&st), Some(("stopped", true)));
        // the copy's own Stop after an erase too
        assert_eq!(code(&after_erase(Stop::Stopped { step: "copy", unfinished: true }, true)), Some(("stopped", true)));
        // (b) the helper's path: add-bootloader's prompt cancelled after its convert
        assert_eq!(code(&after_erase(Stop::Cancelled, true)), Some(("cancelled", true)));
        // other failures keep their codes (the window adds the erased sentence)
        assert_eq!(code(&after_erase(fail("prepare", "unmount", "Finder"), true)), Some(("unmount", false)));
    }

    /// Each failed remount says what failed, and only checks again on
    /// Continue
    #[test]
    fn a_failed_remount_says_what_failed() {
        use rw_core::volume::ReloadError;
        let stop = |e: ReloadError| match engine_stop("check", EngineError::Reload(e.into())) {
            Stop::Failed { code, by, can_continue: true, check_only: true, .. } => (code, by),
            _ => panic!("not a failure to check again"),
        };
        let held = ReloadError::Dissenter { by: "Foo".into(), detail: "dissented by PID 515".into() };
        assert_eq!(stop(held), ("remount".into(), Some("Foo".into())));
        // Finder holding it: "Close any Finder window on the iPod"
        let finder = ReloadError::Dissenter { by: "Finder".into(), detail: "dissented by PID 402".into() };
        assert_eq!(stop(finder), ("remount".into(), None));
        assert_eq!(stop(ReloadError::Busy("Resource busy".into())), ("remount_busy".into(), None));
        assert_eq!(stop(ReloadError::NotMounted("disk4s2 isn't there".into())), ("remount_lost".into(), None));
        assert_eq!(stop(ReloadError::OtherDisk("disk5s2".into())), ("remount_other".into(), None));
        let plain = engine_stop("check", EngineError::Reload(std::io::Error::other("Foo is using the iPod")));
        assert!(matches!(plain, Stop::Failed { ref code, by: None, .. } if code == "remount_lost"));
    }
}
