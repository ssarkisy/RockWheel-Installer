//! RockWheel, the app (the RockWheel-Installer repository): the window. It shows the iPod's state and the latest
//! release, checks the iPod's disk ("Check iPod"), and updates RockWheel:
//! the files by exact tag or from a folder, the room check, the disk check,
//! the bootloader for a first install, the copy, the check of the copy, and
//! the eject (plan §3.3). The Options column chooses the extra games for the
//! next run and brings playlist folders over from Music or iTunes (§6).
//! Send Logs and Options › Damaged files read the iPod's own logs (logs.rs).

#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod covers;
mod dfu;
#[cfg(not(target_os = "linux"))]
mod elevate;
mod flow;
mod lastfm;
#[cfg(any(target_os = "linux", test))]
mod linux;
mod logs;
#[cfg(target_os = "macos")]
mod menu;
mod prepare;
mod remove;
mod texts;
mod updater;

use rw_core::inspect::{Platform, Summary};
use rw_core::release::{self, Latest};
use rw_core::games::{self, read_games, GamesFound};
use rw_core::install::GamesChoice;
use rw_core::state::{decide, offer, read_installed, IpodDisk, IpodState, Offer};
use rw_core::itunesdb::read_name;
use rw_core::model::{model_of, said, usb_family, usb_says, Model, Said};
use rw_core::sysinfo::{read_family, Family};
use rw_core::version::Version;
use serde::Serialize;
use std::path::PathBuf;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
use tauri::{AppHandle, Emitter, Manager, State};

/// The last state, so that polling doesn't read the iPod's volume again
/// while the same disk stays connected; with the extra games it has
#[derive(Default)]
struct Last(Mutex<Option<Seen>>);

/// The disks discovery gave, the state they made, and what the volume says
/// of the extra games, of the iPod's family, of its name and of the model
/// RockWheel takes it for; and what its USB product ID says it is
#[derive(Clone)]
struct Seen {
    disks: Vec<IpodDisk>,
    state: IpodState,
    games: Option<GamesFound>,
    family: Option<Family>,
    name: Option<String>,
    model: Option<Model>,
    said: Said,
    classic: Option<flow::classic::ClassicView>,
}

/// The window's reads of the iPod's volume, one at a time (ipod_state)
static VOLUME_READ: Mutex<()> = Mutex::new(());

/// The Last.fm helper has been started (if due) since the window opened
pub(crate) static HELPER_STARTED: AtomicBool = AtomicBool::new(false);

/// The run in progress, if any: its Stop flag
#[derive(Default)]
pub(crate) struct Running(pub(crate) Mutex<Option<Arc<AtomicBool>>>);

/// Playlist folders are being brought over: no run starts meanwhile
#[derive(Default)]
pub(crate) struct BringingFolders(pub(crate) AtomicBool);

#[derive(Serialize)]
struct StateView {
    platform: &'static str,
    state: IpodState,
    offer: Option<Offer>,
    /// The extra games on the one iPod's volume, for the Options column
    games: Option<GamesFound>,
    /// The extra games the Options column lists, by their plugins' names
    /// (rw_core::games::EXTRA); the window orders them as the iPod does
    extra_games: Vec<&'static str>,
    /// The firmware's own games, named under the list as always there
    built_in_games: &'static [&'static str],
    /// The iPod's family from its SysInfoExtended, for the device card
    model: Option<Family>,
    /// The iPod RockWheel takes it for, from its volume (rw_core::model::
    /// model_of): its firmware's target, SysInfoExtended or SysInfo. None:
    /// the volume doesn't say, and a run takes the Video's files until the
    /// disk check says otherwise.
    ipod_model: Option<Model>,
    /// The release's firmware archive for that model, whose size the window
    /// shows, and whose absence means the release has no build for it
    firmware_zip: &'static str,
    /// The release's extra games for that model, whose absence turns the
    /// Options column's switch off
    games_zip: &'static str,
    /// The iPod's name from its iTunesDB, for the device card
    name: Option<String>,
    /// Its USB product ID names another iPod than a Video or a photo
    /// (rw_core::model::usb_says): the window says it isn't supported,
    /// whatever its state, and offers nothing
    not_supported: bool,
    /// A run is going on: the window shows its screen, not the main one
    running: bool,
    /// An iPod classic: its view, layout and what a run would do
    classic: Option<flow::classic::ClassicView>,
    /// A Mac-formatted iPod's name for the window (record::Id::token): the
    /// ERASE typed for it holds for it only
    #[serde(skip_serializing_if = "Option::is_none")]
    ipod_id: Option<String>,
}

fn same_disks(a: &[IpodDisk], b: &[IpodDisk]) -> bool {
    a.len() == b.len()
        && a.iter().zip(b).all(|(x, y)| {
            x.disk == y.disk && x.format == y.format && x.mount_point == y.mount_point
        })
}

fn platform_name() -> &'static str {
    if cfg!(target_os = "linux") {
        return "linux";
    }
    match Platform::current() {
        Platform::Mac => "mac",
        Platform::Windows => "windows",
    }
}

/// Debug builds only: RW_DEV_VOLUME=<folder> stands for one FAT32 iPod
/// mounted there, and no disk is looked at. For trying the window without an
/// iPod, or with one connected that must be left alone.
pub(crate) fn dev_volume() -> Option<PathBuf> {
    if cfg!(debug_assertions) {
        std::env::var_os("RW_DEV_VOLUME").map(PathBuf::from)
    } else {
        None
    }
}

pub(crate) fn find_ipods() -> Result<Vec<IpodDisk>, String> {
    match dev_volume() {
        Some(folder) => Ok(vec![IpodDisk {
            disk: "disk99".into(),
            format: rw_core::state::DiskFormat::Fat32,
            volume_name: Some("IPOD".into()),
            free_bytes: rw_core::discover::free_bytes(&folder),
            mount_point: Some(folder),
            partition: None,
            volume_serial: None,
            disk_bytes: Some(30_000_000_000),
            usb_product: None,
            classic: None,
        }]),
        None => rw_core::discover::find_ipods(),
    }
}

#[tauri::command]
async fn ipod_state(
    app: AppHandle,
    last: State<'_, Last>,
    running: State<'_, Running>,
    latest: Option<String>,
    reread: bool,
) -> Result<StateView, String> {
    let busy = running.0.lock().unwrap().is_some();
    let found = tauri::async_runtime::spawn_blocking(find_ipods)
        .await
        .map_err(|e| e.to_string())??;
    let kept = {
        let guard = last.0.lock().unwrap();
        match &*guard {
            Some(seen) if !reread && same_disks(&seen.disks, &found) => Some(seen.clone()),
            _ => None,
        }
    };
    let seen = match kept {
        Some(mut seen) => {
            // free space is cheap to ask again; the volume isn't read
            if let (IpodState::One { ipod, .. }, Some(new)) = (&mut seen.state, found.first()) {
                ipod.free_bytes = new.free_bytes;
            }
            seen
        }
        None => {
            let disks = found.clone();
            let reader = app.clone();
            let seen = tauri::async_runtime::spawn_blocking(move || {
                // One read of the volume at a time. The first one waits on
                // macOS's question about removable volumes: a poll meanwhile
                // would ask again, once per poll, before the first is answered.
                let _one = VOLUME_READ.lock().unwrap_or_else(|p| p.into_inner());
                // another poll may have read it while this one waited
                if !reread {
                    let done = reader.state::<Last>().0.lock().unwrap_or_else(|p| p.into_inner()).clone();
                    if let Some(seen) = done.filter(|s| same_disks(&s.disks, &disks)) {
                        return seen;
                    }
                }
                let state = decide(disks.clone(), read_installed);
                let games = match &state {
                    IpodState::One { ipod, .. } => ipod.mount_point.as_deref().map(read_games),
                    _ => None,
                };
                // any mounted volume: a Mac-formatted iPod's too
                let mount = match &state {
                    IpodState::One { ipod, .. } | IpodState::MacFormatted { ipod } | IpodState::NoMusicVolume { ipod } => {
                        ipod.mount_point.as_deref()
                    }
                    _ => None,
                };
                let usb = disks.first().and_then(|d| d.usb_product);
                let family = usb.and_then(usb_family).or_else(|| mount.and_then(read_family));
                let name = mount.and_then(read_name);
                let model = mount.and_then(model_of);
                // up front only by the USB product ID; the volume's files
                // choose a message only after the disk check (check_ipod)
                let said = usb_says(usb);
                let installed = match &state {
                    IpodState::One { installed, .. } => Some(installed),
                    _ => None,
                };
                let classic = match (&state, disks.first()) {
                    (IpodState::MoreThanOne { .. }, _) | (_, None) => None,
                    (_, Some(d)) => flow::classic::view_of(d, installed).map(|(v, _)| v),
                };
                let model = if classic.is_some() { Some(Model::Classic) } else { model };
                let seen = Seen { disks, state, games, family, name, model, said, classic };
                *reader.state::<Last>().0.lock().unwrap_or_else(|p| p.into_inner()) = Some(seen.clone());
                seen
            })
            .await
            .map_err(|e| e.to_string())?;
            seen
        }
    };
    // The Last.fm helper, if it is due, only now: after the window's own
    // first read of the iPod, so that macOS's questions about the volume
    // come one after the other, the window's first
    if !HELPER_STARTED.swap(true, Ordering::SeqCst) {
        std::thread::spawn(lastfm::start_if_due);
    }
    if let (Some(v), Some(d)) = (&seen.classic, seen.disks.first()) {
        dfu::record::saw(v.view, d);
    }
    let latest = latest.as_deref().and_then(Version::parse);
    let not_supported = matches!(seen.said, Said::Other { .. });
    let offer = match &seen.state {
        IpodState::One { .. } if not_supported => Some(Offer::NotSupported),
        IpodState::One { installed, .. } => Some(offer_for(installed, latest.as_ref())),
        _ => None,
    };
    let ipod_id = match &seen.state {
        IpodState::MacFormatted { ipod } => Some(dfu::record::Id::of_any(ipod).token()),
        _ => None,
    };
    Ok(StateView {
        platform: platform_name(),
        state: seen.state,
        offer,
        games: seen.games,
        extra_games: games::EXTRA.iter().map(|k| k.name).collect(),
        built_in_games: games::BUILT_IN,
        model: seen.family,
        ipod_model: seen.model,
        firmware_zip: seen.model.unwrap_or(Model::Video).firmware_zip(),
        games_zip: seen.model.unwrap_or(Model::Video).games_zip(),
        name: seen.name,
        not_supported,
        running: busy,
        classic: seen.classic,
        ipod_id,
    })
}

/// The downloads and the latest release's answer. A test build keeps its
/// own, so that a served test release and GitHub's never share a cache.
pub(crate) fn cache_dir(app: &AppHandle) -> Result<PathBuf, String> {
    let dir = app.path().app_cache_dir().map_err(|e| e.to_string())?;
    Ok(match cache_dir_name() {
        Some(sub) => dir.join(sub),
        None => dir,
    })
}

fn cache_dir_name() -> Option<&'static str> {
    cfg!(feature = "test-release-source").then_some("test-release-source")
}

/// Where releases come from: GitHub. A build with the test-release-source
/// feature (never a release) takes them from RW_TEST_RELEASES, an http
/// address, or http://127.0.0.1:8765 (README, "A test build with a local
/// release").
pub(crate) fn origin() -> release::Origin {
    #[cfg(feature = "test-release-source")]
    {
        release::Origin::Local(test_base(std::env::var("RW_TEST_RELEASES").ok().as_deref()))
    }
    #[cfg(not(feature = "test-release-source"))]
    {
        release::GITHUB
    }
}

#[cfg(feature = "test-release-source")]
const TEST_BASE: &str = "http://127.0.0.1:8765";

/// An http(s) address with nothing after its path, without its last `/`;
/// else the default
#[cfg(feature = "test-release-source")]
fn test_base(asked: Option<&str>) -> String {
    let ok = |a: &str| {
        (a.starts_with("http://") || a.starts_with("https://")) && a.len() < 200 && a.bytes().all(|b| b.is_ascii_graphic() && b != b'?' && b != b'#')
    };
    match asked.map(|a| a.trim().trim_end_matches('/')) {
        Some(a) if ok(a) => a.to_string(),
        _ => TEST_BASE.to_string(),
    }
}

/// A test build's release address, for the window to say so; None in a
/// real build
#[tauri::command]
fn test_source() -> Option<String> {
    match origin() {
        release::Origin::GitHub(_) => None,
        #[cfg(feature = "test-release-source")]
        release::Origin::Local(base) => Some(base),
    }
}

/// A test build offers the served release to a development build (an
/// ipod-native one, as the owner's iPods have), so that the online update
/// can be tried on such an iPod; a real build offers it nothing
fn offer_for(installed: &rw_core::state::Installed, latest: Option<&Version>) -> Offer {
    let o = offer(installed, latest);
    #[cfg(feature = "test-release-source")]
    if let (Offer::DevelopmentBuild { raw }, Some(l)) = (&o, latest) {
        return Offer::Update { from: raw.clone(), to: l.to_string() };
    }
    o
}

#[tauri::command]
async fn latest_release(app: AppHandle) -> Result<Latest, release::Failed> {
    let cache = cache_dir(&app)?.join("latest-release.json");
    tauri::async_runtime::spawn_blocking(move || {
        release::latest(&origin(), &cache, release::now(), &release::Http::default())
    })
    .await
    .map_err(|e| release::Failed::from(e.to_string()))?
}

#[derive(Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub(crate) enum CheckResult {
    /// The disk was read
    Done { summary: Box<Summary>, report: String },
    /// The password or UAC dialog was cancelled
    Cancelled,
    /// macOS's privacy control refused the disk: Full Disk Access is needed
    #[cfg_attr(not(target_os = "macos"), allow(dead_code))]
    NeedsFullDiskAccess { detail: String },
    Failed { error: String },
    /// Nothing to check, or nothing to install on: the window says why in
    /// its language, by this code (its errors' heads: no_ipod,
    /// more_than_one; not_supported, not_supported_layout and restore_ipod
    /// for a disk not laid out as an iPod Video's or photo's)
    Refused { code: &'static str },
    /// A classic whose volume this user can't read: what the main screen
    /// says of it, by whether a run's mount as this user helps (remount)
    Unreadable { remount: bool },
}

/// "Check iPod": reads the one iPod discovery finds now. The window doesn't
/// choose the disk. `after_fda` is Try Again on the Full Disk Access screen:
/// a refusal then is an error, not the same screen again.
#[tauri::command]
async fn check_ipod(app: AppHandle, after_fda: bool) -> Result<CheckResult, String> {
    let base = cache_dir(&app)?;
    let hwnd = window_handle(&app);
    tauri::async_runtime::spawn_blocking(move || {
        if dev_volume().is_some() {
            return CheckResult::Failed { error: "RW_DEV_VOLUME is set: there is no disk to check".into() };
        }
        let found = match rw_core::discover::find_ipods() {
            Ok(f) => f,
            Err(e) => return CheckResult::Failed { error: e },
        };
        match found.as_slice() {
            // the classic's facts and its volume's files: no disk read
            [one] if one.classic.is_some() => classic_check(one),
            [one] => match check_disk(&base, hwnd, one, after_fda) {
                // read, and not laid out as an iPod Video's or photo's: by
                // what the system and the volume say, another iPod or one
                // to restore
                CheckResult::Done { summary, .. } if summary.not_an_ipods => {
                    CheckResult::Refused { code: said(one.usb_product, one.mount_point.as_deref()).odd_layout_code() }
                }
                r => r,
            },
            [] => CheckResult::Refused { code: "no_ipod" },
            _ => CheckResult::Refused { code: "more_than_one" },
        }
    })
    .await
    .map_err(|e| e.to_string())
}

/// Check iPod on a classic: rwclassic's find, which reads the facts the
/// system gives and the volume's files, never the disk
fn classic_check(ipod: &IpodDisk) -> CheckResult {
    let (v, _) = flow::classic::view_of(ipod, None).expect("a classic");
    if let Some(said) = classic_unreadable(&v) {
        return said;
    }
    let r = rw_core::classic::cli::collect(&["find".to_string()]);
    if r.code != rw_core::classic::cli::exit::DONE {
        return CheckResult::Failed { error: r.lines.join("; ") };
    }
    // in Apple's disk mode the NOR can't be seen, and the report may be
    // older than an Update in Finder (C7 amendment 9)
    let seen = v.view != rw_core::classic::View::Window;
    let known = match &v.boot {
        rw_core::classic::Boot::Known { name, .. } if seen => Some(name.clone()),
        _ => None,
    };
    let summary = Summary {
        disk: ipod.disk.clone(),
        model: Some("classic".into()),
        format: classic_format(v.layout).map(str::to_string),
        supported: Some(true),
        has_bootloader: (seen && matches!(v.boot, rw_core::classic::Boot::Known { .. } | rw_core::classic::Boot::Unknown)).then_some(true),
        bootloader_bytes: known.as_deref().and_then(rw_core::bootloaders::classic_by_name).map(|k| k.size as u64),
        bootloader_known: known,
        method: Some("classic".into()),
        ..Summary::default()
    };
    // the mount point is the person's, and the serial never shows
    let lines: Vec<&str> = r.lines.iter().map(String::as_str).filter(|l| !l.starts_with("mount=")).collect();
    CheckResult::Done { summary: Box::new(summary), report: lines.join("\n") }
}

/// The check's Format row for a classic's layout: none for one that is
/// neither Apple's Mac format nor a FAT32 layout
fn classic_format(layout: rw_core::classic::Layout) -> Option<&'static str> {
    use rw_core::classic::Layout;
    match layout {
        Layout::Mac => Some("macpod"),
        Layout::AppleFat | Layout::MisplacedFat | Layout::Unfinished | Layout::Physical => Some("winpod"),
        Layout::Other => None,
    }
}

/// A classic this user can't read is told so, as the main screen tells it,
/// before find: rwclassic lists RockWheel's plain drive only where B's
/// scripts would, which such a drive isn't
fn classic_unreadable(v: &flow::classic::ClassicView) -> Option<CheckResult> {
    (v.action == rw_core::classic::Action::Unreadable).then_some(CheckResult::Unreadable { remount: v.remount })
}

#[cfg(windows)]
pub(crate) fn window_handle(app: &AppHandle) -> isize {
    app.get_webview_window("main").and_then(|w| w.hwnd().ok()).map(|h| h.0 as isize).unwrap_or(0)
}

#[cfg(not(windows))]
pub(crate) fn window_handle(_: &AppHandle) -> isize {
    0
}

/// The disk check. On a Mac: authopen, read in this process. On Linux:
/// udisks2's OpenDevice, read in this process. On Windows: the helper with
/// UAC, as in stage 0.
pub(crate) fn check_disk(base: &std::path::Path, hwnd: isize, ipod: &IpodDisk, after_fda: bool) -> CheckResult {
    #[cfg(target_os = "macos")]
    {
        let _ = (base, hwnd);
        use rw_core::authopen::{inspect, CheckError, OpenError, Via};
        let prompt = texts::text("prompt_check", "RockWheel wants to read your iPod’s disk, to see which firmware it starts.");
        match inspect(&ipod.disk, ipod.disk_bytes, &prompt) {
            Ok((info, via)) => {
                let method = if via == Via::Direct { "direct" } else { "authopen" };
                let mut summary = Summary::from_disk_info(&ipod.disk, &info, method);
                if rw_core::diskinfo::readiness(&info) == rw_core::diskinfo::Readiness::Unusual {
                    summary.direct_error = Some("the firmware directory isn't laid out as ipodpatcher expects".into());
                }
                let report = serde_json::to_string_pretty(&serde_json::json!({
                    "method": method,
                    "disk": ipod.disk,
                    "info": info,
                    "readiness": rw_core::diskinfo::readiness(&info),
                }))
                .unwrap_or_default();
                CheckResult::Done { summary: Box::new(summary), report }
            }
            Err(CheckError::Open(OpenError::Cancelled)) => CheckResult::Cancelled,
            Err(CheckError::Open(OpenError::Denied { detail })) if after_fda => {
                CheckResult::Failed { error: format!("macOS still refuses the iPod's disk with Full Disk Access on: {detail}") }
            }
            Err(CheckError::Open(OpenError::Denied { detail })) => CheckResult::NeedsFullDiskAccess { detail },
            Err(CheckError::NotAnIpods { .. }) => {
                CheckResult::Refused { code: said(ipod.usb_product, ipod.mount_point.as_deref()).odd_layout_code() }
            }
            Err(e) => CheckResult::Failed { error: e.to_string() },
        }
    }
    #[cfg(target_os = "linux")]
    {
        let _ = (base, hwnd, after_fda);
        use rw_core::linux_disk::{inspect, CheckError, OpenError};
        match inspect(&ipod.disk, ipod.disk_bytes) {
            Ok((info, via)) => {
                let mut summary = Summary::from_disk_info(&ipod.disk, &info, via);
                if rw_core::diskinfo::readiness(&info) == rw_core::diskinfo::Readiness::Unusual {
                    summary.direct_error = Some("the firmware directory isn't laid out as ipodpatcher expects".into());
                }
                let report = serde_json::to_string_pretty(&serde_json::json!({
                    "method": via,
                    "disk": ipod.disk,
                    "info": info,
                    "readiness": rw_core::diskinfo::readiness(&info),
                }))
                .unwrap_or_default();
                CheckResult::Done { summary: Box::new(summary), report }
            }
            Err(CheckError::Open(OpenError::Cancelled)) => CheckResult::Cancelled,
            // no polkit agent in the session to ask for the password
            Err(CheckError::Open(OpenError::NoAgent { .. })) => CheckResult::Refused { code: "no_password" },
            Err(CheckError::Open(OpenError::NotAllowed)) => CheckResult::Refused { code: "not_allowed" },
            Err(CheckError::Open(OpenError::NoUdisks)) => CheckResult::Refused { code: "no_udisks" },
            Err(CheckError::NotAnIpods { .. }) => {
                CheckResult::Refused { code: said(ipod.usb_product, ipod.mount_point.as_deref()).odd_layout_code() }
            }
            Err(e) => CheckResult::Failed { error: e.to_string() },
        }
    }
    #[cfg(not(any(target_os = "macos", target_os = "linux")))]
    {
        let _ = after_fda;
        use rw_core::inspect::{summarize, RESULT_FILE};
        let helper = match elevate::helper_path() {
            Ok(p) => p,
            Err(e) => return CheckResult::Failed { error: e },
        };
        let run = match elevate::RunDir::create(base) {
            Ok(r) => r,
            Err(e) => return CheckResult::Failed { error: format!("couldn't make a launch folder: {e}") },
        };
        let outcome = elevate::run_elevated(&helper, run.path(), &["inspect", &ipod.disk], hwnd);
        let report = std::fs::read_to_string(run.path().join(RESULT_FILE));
        match (outcome, report) {
            (elevate::Outcome::Cancelled, _) => CheckResult::Cancelled,
            (_, Ok(json)) => match summarize(&json) {
                Ok(summary) => CheckResult::Done { summary: Box::new(summary), report: json },
                Err(e) => CheckResult::Failed { error: e },
            },
            (elevate::Outcome::Failed(e), Err(_)) => CheckResult::Failed { error: e },
            (elevate::Outcome::Exited(code), Err(e)) => CheckResult::Failed {
                error: format!("the helper ended ({code}) without a report: {e}"),
            },
        }
    }
}

/// Starts an install or update in the background; its progress comes as
/// "install" events. `tag` is the release to install (the latest, or the
/// mark's for Finish); `folder` takes the files from a folder instead.
/// The conversion screen's answer: the iPod it showed, and the word typed
#[derive(Debug, Clone, serde::Deserialize)]
struct EraseRequest {
    disk: String,
    bytes: Option<u64>,
    word: String,
    /// A classic's ClassicView::id
    #[serde(default)]
    id: Option<String>,
}

/// The Options column's games, as the window sends them: the switch's word,
/// or the games ticked in the list
#[derive(Debug, serde::Deserialize)]
#[serde(untagged)]
enum GamesAsked {
    Word(String),
    List(Vec<String>),
}

/// A run's choice from the window's: all of the list's games ticked is all
/// of them, a game new in the release included; none ticked is none; else
/// only those. Only the list's own names are taken.
fn games_asked(asked: GamesAsked) -> Result<GamesChoice, String> {
    let list = match asked {
        GamesAsked::Word(w) if w == "add" => return Ok(GamesChoice::Add),
        GamesAsked::Word(w) if w == "remove" => return Ok(GamesChoice::Remove),
        GamesAsked::Word(w) => return Err(format!("unknown games choice {w}")),
        GamesAsked::List(list) => list,
    };
    let mut chosen = std::collections::BTreeSet::new();
    for g in list {
        if !games::EXTRA.iter().any(|k| k.name == g) {
            return Err(format!("unknown game {g}"));
        }
        chosen.insert(g);
    }
    Ok(match chosen.len() {
        0 => GamesChoice::Remove,
        n if n == games::EXTRA.len() => GamesChoice::Add,
        _ => GamesChoice::Only(chosen),
    })
}

/// `check_only` is Continue after a failed read of the copy; `after_fda` is
/// Try Again on the Full Disk Access screen. `games` is the Options column's
/// choice, when the person changed it: "add" or "remove" from the switch,
/// or the games ticked in its list (games_asked). `erase`: the
/// conversion screen's, for a Mac-formatted iPod; refused unless the word
/// typed is ERASE (rw_core::convert::confirmed), and a Mac's only.
#[tauri::command]
#[allow(clippy::too_many_arguments)]
fn start_install(
    app: AppHandle,
    running: State<'_, Running>,
    bringing: State<'_, BringingFolders>,
    tag: Option<String>,
    folder: Option<String>,
    games: Option<GamesAsked>,
    check_only: bool,
    after_fda: bool,
    erase: Option<EraseRequest>,
    confirmed: Option<String>,
) -> Result<(), String> {
    let erase = match erase {
        None => None,
        // a classic converts on every system (rwclassic's convert)
        Some(_) if cfg!(not(target_os = "macos")) && flow::classic::candidate().is_none() => return Err("converting is a Mac's only".into()),
        Some(e) if !rw_core::convert::confirmed(&e.word) => return Err("ERASE wasn't typed".into()),
        Some(e) => Some(flow::Erase { disk: e.disk, bytes: e.bytes, id: e.id }),
    };
    let src = match (tag, folder) {
        (_, Some(f)) => flow::Src::Folder(PathBuf::from(f)),
        (Some(t), None) => flow::Src::Release(t),
        (None, None) => return Err("nothing to install".into()),
    };
    let games = games.map(games_asked).transpose()?;
    let stop = take_slot(&running, &bringing)?;
    // the Covers card's reading, if one is under way, ends
    covers::stop_reading(&app);
    let hwnd = window_handle(&app);
    std::thread::spawn(move || {
        // cleared however the run ends; a panic only in a debug build, since
        // a release build aborts on one (Cargo.toml, panic = "abort")
        let _done = Done(app.clone());
        // the Last.fm helper doesn't send while the iPod is being written:
        // a send that finds this held tries again a minute later
        let _lastfm = rw_agent::files::data_dir().map(|d| rw_agent::files::hold_runs(&d));
        flow::run(&app, src, games, &stop, check_only, after_fda, erase, confirmed, hwnd);
    });
    Ok(())
}

/// The run's slot, taken: nothing else starts until its guard drops
fn take_slot(running: &Running, bringing: &BringingFolders) -> Result<Arc<AtomicBool>, String> {
    let stop = Arc::new(AtomicBool::new(false));
    let mut r = running.0.lock().unwrap();
    if r.is_some() {
        return Err("already running".into());
    }
    if bringing.0.load(Ordering::SeqCst) {
        return Err("playlist folders are being brought over".into());
    }
    *r = Some(stop.clone());
    Ok(stop)
}

/// The classic's bootloader through its update mode (crate::dfu): one
/// attempt, past the version gate in Apple's disk mode (`confirmed`: the
/// version the person read); Stop (stop_install) cancels it until the send
#[tauri::command]
fn start_dfu(
    app: AppHandle,
    running: State<'_, Running>,
    bringing: State<'_, BringingFolders>,
    tag: Option<String>,
    folder: Option<String>,
    uninstall: bool,
    confirmed: Option<String>,
) -> Result<(), String> {
    let src = match (tag, folder) {
        (_, Some(f)) => flow::Src::Folder(PathBuf::from(f)),
        (Some(t), None) => flow::Src::Release(t),
        (None, None) => return Err("no files for the bootloader".into()),
    };
    let kind = if uninstall { rw_core::classic::dfu::Kind::Uninstall } else { rw_core::classic::dfu::Kind::Install };
    let stop = take_slot(&running, &bringing)?;
    covers::stop_reading(&app);
    let hwnd = window_handle(&app);
    std::thread::spawn(move || {
        let _done = Done(app.clone());
        dfu::run(&app, src, kind, confirmed.as_deref(), hwnd, &stop);
    });
    Ok(())
}

/// "Remove RockWheel…" on an iPod Video or photo (crate::remove)
#[tauri::command]
fn start_remove(app: AppHandle, running: State<'_, Running>, bringing: State<'_, BringingFolders>) -> Result<(), String> {
    let cache = cache_dir(&app)?;
    let _stop = take_slot(&running, &bringing)?;
    covers::stop_reading(&app);
    let hwnd = window_handle(&app);
    std::thread::spawn(move || {
        let _done = Done(app.clone());
        let _lastfm = rw_agent::files::data_dir().map(|d| rw_agent::files::hold_runs(&d));
        remove::run(&app, &cache, hwnd);
    });
    Ok(())
}

/// The window's Eject: the iPod's ⏏ on its card, and the done screens'. The
/// disk must be the one discovery shows; nothing may be writing to it (an
/// install, covers, playlist folders), and nothing starts while it ejects:
/// the run's slot is taken meanwhile. What the app holds on the volume is
/// only open while it reads, and the window doesn't poll while it ejects;
/// the Last.fm helper's sends are held off (they open .scrobbler.log), a
/// send under way let finish first. Then the whole disk is ejected
/// (rw_core::eject: diskutil on a Mac, the safe-removal request on Windows).
#[tauri::command]
async fn eject_ipod(
    app: AppHandle,
    running: State<'_, Running>,
    bringing: State<'_, BringingFolders>,
    disk: String,
) -> Result<rw_core::eject::EjectOutcome, String> {
    {
        let mut r = running.0.lock().unwrap();
        if r.is_some() || bringing.0.load(Ordering::SeqCst) {
            return Err("busy".into());
        }
        *r = Some(Arc::new(AtomicBool::new(false)));
    }
    covers::stop_reading(&app);
    let res = tauri::async_runtime::spawn_blocking(move || -> Result<rw_core::eject::EjectOutcome, String> {
        if !find_ipods()?.iter().any(|d| d.disk == disk) {
            return Err("not_connected".into());
        }
        if dev_volume().is_some() {
            return Ok(rw_core::eject::EjectOutcome::Ejected);
        }
        let _lastfm = rw_agent::files::data_dir().map(|d| rw_agent::files::hold_runs(&d));
        // the Covers card's reading, if one is under way, ended first (at its
        // next file or folder): its files closed
        let _one = VOLUME_READ.lock().unwrap_or_else(|p| p.into_inner());
        Ok(rw_core::eject::eject(&disk))
    })
    .await
    .map_err(|e| e.to_string())
    .and_then(|r| r);
    *running.0.lock().unwrap() = None;
    // the next poll reads the iPod (or its absence) afresh
    if let Some(l) = app.try_state::<Last>() {
        *l.0.lock().unwrap_or_else(|p| p.into_inner()) = None;
    }
    res
}

/// At the end of a run: no run is going on, and the volume is read again
pub(crate) struct Done(pub(crate) AppHandle);

impl Drop for Done {
    fn drop(&mut self) {
        if let Some(r) = self.0.try_state::<Running>() {
            *r.0.lock().unwrap_or_else(|p| p.into_inner()) = None;
        }
        if let Some(l) = self.0.try_state::<Last>() {
            *l.0.lock().unwrap_or_else(|p| p.into_inner()) = None;
        }
        if std::thread::panicking() {
            // to whichever run it was: the window listens only to its own
            let _ = self.0.emit("install", serde_json::json!({
                "kind": "failed", "step": "files", "code": "generic", "detail": "the app stopped unexpectedly",
                "can_continue": false, "check_only": false, "report": "the run's thread panicked"
            }));
            let _ = self.0.emit("covers", serde_json::json!({
                "kind": "failed", "code": "generic", "detail": "the app stopped unexpectedly"
            }));
        }
    }
}

/// Stop: after the current file
#[tauri::command]
fn stop_install(running: State<'_, Running>) {
    if let Some(stop) = &*running.0.lock().unwrap() {
        stop.store(true, Ordering::SeqCst);
    }
}

/// "Install from a folder…": a release folder, or a build folder with
/// rockbox.zip in it
#[tauri::command]
async fn pick_folder(app: AppHandle) -> Result<Option<String>, String> {
    use tauri_plugin_dialog::DialogExt;
    tauri::async_runtime::spawn_blocking(move || {
        app.dialog()
            .file()
            .set_title(texts::text("picker_title", "Choose a RockWheel release folder, or a build folder with rockbox.zip"))
            .blocking_pick_folder()
            .and_then(|p| p.into_path().ok())
            .map(|p| p.to_string_lossy().into_owned())
    })
    .await
    .map_err(|e| e.to_string())
}

/// System Settings › Privacy & Security: Full Disk Access, or with
/// `pane: "automation"`, Automation (where Music's permission is)
#[tauri::command]
fn open_privacy_settings(pane: Option<String>) -> Result<(), String> {
    let anchor = match pane.as_deref() {
        None | Some("full_disk_access") => "Privacy_AllFiles",
        Some("automation") => "Privacy_Automation",
        Some(other) => return Err(format!("unknown pane {other}")),
    };
    open_url(&format!("x-apple.systempreferences:com.apple.preference.security?{anchor}"))
}

fn open_url(url: &str) -> Result<(), String> {
    #[cfg(target_os = "macos")]
    {
        std::process::Command::new("/usr/bin/open").arg(url).spawn().map(|_| ()).map_err(|e| e.to_string())
    }
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        // CREATE_NO_WINDOW: no console flashes up
        std::process::Command::new("rundll32")
            .args(["url.dll,FileProtocolHandler", url])
            .creation_flags(0x0800_0000)
            .spawn()
            .map(|_| ())
            .map_err(|e| e.to_string())
    }
    #[cfg(target_os = "linux")]
    {
        linux::open_url(url)
    }
    #[cfg(not(any(target_os = "macos", windows, target_os = "linux")))]
    {
        let _ = url;
        Err("not on this system".into())
    }
}

/// What bringing the playlist folders over did
#[derive(Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
enum FoldersResult {
    Done { folders: usize, playlists: usize },
    /// Music or iTunes answered with no folders: nothing was written, and
    /// the iPod keeps the folders it has
    NoFolders,
    /// By this key in strings.js; nothing was written
    Failed { code: String, detail: String },
}

fn folders_failed(code: &str, detail: impl Into<String>) -> FoldersResult {
    FoldersResult::Failed { code: code.into(), detail: detail.into() }
}

/// Playlist folders (plan §6): reads them from Music (osascript) or iTunes
/// (COM through PowerShell), then writes `.rockbox/playlist_folders.txt` on
/// the one iPod with RockWheel. Nothing is written unless all of it was read.
#[tauri::command]
async fn bring_folders(
    app: AppHandle,
    running: State<'_, Running>,
    bringing: State<'_, BringingFolders>,
) -> Result<FoldersResult, String> {
    {
        let r = running.0.lock().unwrap();
        if r.is_some() {
            return Err("an install is running".into());
        }
        if bringing.0.swap(true, Ordering::SeqCst) {
            return Err("already bringing playlist folders over".into());
        }
    }
    covers::stop_reading(&app);
    // Windows: read-folders.ps1 beside the app, in Program Files
    let resources = app.path().resource_dir().ok();
    let res = tauri::async_runtime::spawn_blocking(move || bring_folders_now(resources.as_deref())).await;
    bringing.0.store(false, Ordering::SeqCst);
    res.map_err(|e| e.to_string())
}

fn bring_folders_now(resources: Option<&std::path::Path>) -> FoldersResult {
    use rw_core::folders::{self, ReadError, WriteError};
    let ipod = match flow::one_ipod() {
        Ok(i) => i,
        Err(flow::Stop::Failed { code, detail, .. }) => return folders_failed(&code, detail),
        Err(_) => return folders_failed("generic", "the iPod couldn't be found"),
    };
    let Some(mount) = ipod.mount_point.clone() else {
        return folders_failed("no_volume", "the iPod's music volume isn't mounted");
    };
    // before Music is asked: no prompt for an iPod the file can't go on
    match std::fs::metadata(mount.join(".rockbox")) {
        Ok(m) if m.is_dir() => {}
        Err(e) if e.kind() != std::io::ErrorKind::NotFound => return folders_failed("cant_read", format!("the iPod's music volume can't be read: {e}")),
        _ => return folders_failed("no_rockwheel", "no .rockbox folder on the iPod"),
    }
    let before = match flow::volume_id(&ipod) {
        Ok(id) => id,
        Err(e) => return folders_failed("no_volume", e),
    };
    let found = match folders::read_current(resources) {
        Ok(f) => f,
        Err(ReadError::NotAllowed) => return folders_failed("not_allowed", ReadError::NotAllowed.to_string()),
        Err(e @ ReadError::NoAnswer) => return folders_failed("no_answer", e.to_string()),
        Err(e @ ReadError::NoITunes { .. }) => return folders_failed("no_itunes", e.to_string()),
        Err(e @ ReadError::Unreadable(_)) => return folders_failed("unreadable", e.to_string()),
        Err(e @ ReadError::Failed { .. }) => return folders_failed("failed", e.to_string()),
    };
    // the same volume as before Music answered, which may have taken a
    // while: disk, mount point, and the partition's UUID or the FAT serial
    let same = flow::one_ipod().ok().and_then(|again| flow::volume_id(&again).ok()).is_some_and(|after| after == before);
    if !same {
        return folders_failed("ipod_changed", "the iPod changed while the playlists were read");
    }
    match folders::bring(&rw_core::volume::DirVolume::new(&mount), folders::Source::current(), &found) {
        Ok(folders::Brought::Written { folders, playlists }) => FoldersResult::Done { folders, playlists },
        Ok(folders::Brought::NoFolders) => FoldersResult::NoFolders,
        Err(WriteError::NoRockbox) => folders_failed("no_rockwheel", "no .rockbox folder on the iPod"),
        Err(e @ WriteError::Io(_)) => {
            let detail = rw_core::report::scrub(&e.to_string(), None, &[mount.to_string_lossy().into_owned()]);
            folders_failed("write", detail)
        }
    }
}

/// The system's preferred languages, for the window's catalog
#[tauri::command]
fn system_languages() -> Vec<String> {
    texts::system_languages()
}

/// The window's language for the texts the Rust side shows (texts.rs), and
/// on a Mac the menu bar in it. A sync command: it runs on the main thread,
/// where macOS's menus are made.
#[tauri::command]
fn set_texts(app: AppHandle, texts: std::collections::HashMap<String, String>) {
    texts::set(texts);
    #[cfg(target_os = "macos")]
    if let Err(e) = menu::apply(&app) {
        eprintln!("the menu bar couldn't be built: {e}");
    }
    #[cfg(not(target_os = "macos"))]
    let _ = app;
}

#[derive(Serialize)]
struct About {
    version: &'static str,
    system: String,
    /// As StateView's: the window needs it before the first poll answers
    platform: &'static str,
}

#[tauri::command]
fn about() -> About {
    About { version: env!("CARGO_PKG_VERSION"), system: rw_core::report::system(), platform: platform_name() }
}

fn main() {
    // WebKitGTK on NVIDIA's driver, before GTK starts (linux.rs)
    #[cfg(target_os = "linux")]
    linux::graphics_quirks();
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .manage(updater::Found::default())
        .manage(Last::default())
        .manage(Running::default())
        .manage(covers::CoversStop::default())
        .manage(covers::CoversSeen::default())
        .manage(BringingFolders::default())
        .manage(lastfm::SigningIn::default())
        .manage(logs::LogsSeen::default())
        // Help › Send iPod Logs…: the window opens its sheet
        .on_menu_event(|app, event| {
            #[cfg(target_os = "macos")]
            if event.id().as_ref() == menu::SEND_LOGS {
                let _ = app.emit("send-logs", ());
            }
            #[cfg(not(target_os = "macos"))]
            let _ = (app, event);
        })
        .setup(|app| {
            #[cfg(feature = "test-release-source")]
            updater::test_auto_update(app.handle());
            #[cfg(not(feature = "test-release-source"))]
            let _ = app;
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            ipod_state,
            latest_release,
            check_ipod,
            start_install,
            start_dfu,
            start_remove,
            stop_install,
            pick_folder,
            open_privacy_settings,
            bring_folders,
            eject_ipod,
            covers::start_covers,
            covers::stop_covers,
            covers::covers_state,
            logs::logs_preview,
            logs::logs_send,
            logs::logs_reveal,
            logs::damaged_state,
            system_languages,
            set_texts,
            test_source,
            about,
            updater::app_update_check,
            updater::app_update_install,
            lastfm::lastfm_state,
            lastfm::open_notification_settings,
            lastfm::lastfm_set,
            lastfm::lastfm_start,
            lastfm::lastfm_texts,
            lastfm::lastfm_sign_in,
            lastfm::lastfm_cancel_sign_in,
            lastfm::lastfm_sign_out,
            lastfm::lastfm_set_aside,
            lastfm::lastfm_open_page,
            lastfm::lastfm_move_to_applications,
            lastfm::listenbrainz_state,
            lastfm::listenbrainz_set,
            lastfm::listenbrainz_sign_in,
            lastfm::listenbrainz_sign_out,
            lastfm::listenbrainz_send_now,
            lastfm::listenbrainz_import_history,
            lastfm::listenbrainz_open_settings
        ])
        .run(tauri::generate_context!())
        .expect("error while running the app");
}

#[cfg(test)]
mod tests {
    use super::*;
    use rw_core::state::Installed;
    use rw_core::version::VersionKind;

    fn dev() -> Installed {
        Installed::RockWheel { version: Some(VersionKind::Development { raw: "cf470a2529-261116".into() }), by: rw_core::state::Sign::Info }
    }

    /// A build without the test feature asks GitHub only, and offers a
    /// development build nothing
    #[test]
    #[cfg(not(feature = "test-release-source"))]
    fn a_real_build_asks_github_only() {
        std::env::set_var("RW_TEST_RELEASES", "http://127.0.0.1:1");
        assert_eq!(origin(), release::GITHUB);
        assert_eq!(test_source(), None);
        assert!(matches!(offer_for(&dev(), Version::parse("1.4.2").as_ref()), Offer::DevelopmentBuild { .. }));
        assert_eq!(cache_dir_name(), None);
    }

    #[test]
    #[cfg(feature = "test-release-source")]
    fn a_test_build_asks_the_served_folder() {
        assert_eq!(test_base(None), "http://127.0.0.1:8765");
        assert_eq!(test_base(Some("http://192.168.1.20:8765/")), "http://192.168.1.20:8765");
        for bad in ["ftp://x", "file:///tmp", "http://x/?a", "http://a b", ""] {
            assert_eq!(test_base(Some(bad)), "http://127.0.0.1:8765", "{bad}");
        }
        match offer_for(&dev(), Version::parse("1.4.2").as_ref()) {
            Offer::Update { from, to } => assert_eq!((from.as_str(), to.as_str()), ("cf470a2529-261116", "1.4.2")),
            o => panic!("{o:?}"),
        }
        // with no release served, still nothing
        assert!(matches!(offer_for(&dev(), None), Offer::DevelopmentBuild { .. }));
        assert_eq!(cache_dir_name(), Some("test-release-source"));
    }

    /// Check iPod on RockWheel's plain drive whose rockbox-info.txt this
    /// user can't open: what the main screen says, before any find (which
    /// would list no candidate)
    #[test]
    fn check_ipod_tells_an_unreadable_classic_as_the_main_screen_does() {
        use rw_core::classic::{Facts, Part, Scheme, BLOCK, OFF63, PLAIN_PID, PLAIN_VID};
        let dir = std::env::temp_dir().join(format!("rw-app-unreadable-{}", std::process::id()));
        std::fs::create_dir_all(dir.join(".rockbox")).unwrap();
        let file = dir.join(rw_core::state::ROCKBOX_INFO);
        std::fs::write(&file, "Target: ipod6g\n").unwrap();
        let b = BLOCK as u64;
        let (w, t) = (49_215, 30_632_385);
        let part = |offset, bytes, ty, mount: Option<&std::path::Path>| Part { offset, bytes, mbr_type: Some(ty), apm_type: None, fs: mount.is_some(), mount: mount.map(|m| m.to_path_buf()), id: None };
        let facts = Facts {
            block: BLOCK,
            bytes: (w + t) * b,
            scheme: Scheme::Mbr,
            parts: vec![part(OFF63, (w - 63) * b, 0x3f, None), part((w + 63) * b, (t - 64) * b, 0x0c, Some(&dir))],
            vid: PLAIN_VID,
            pid: PLAIN_PID,
            serial: None,
            inquiry: Some(("Rockbox".into(), "RockWheel Drive".into())),
        };
        let ipod = IpodDisk {
            disk: "image0".into(),
            format: rw_core::state::DiskFormat::Fat32,
            volume_name: None,
            mount_point: Some(dir.clone()),
            partition: None,
            volume_serial: None,
            disk_bytes: Some(facts.bytes),
            free_bytes: None,
            usb_product: None,
            classic: Some(facts),
        };
        let said = |i: &IpodDisk| classic_unreadable(&flow::classic::view_of(i, None).expect("a classic").0);
        // readable: find's report, as before
        assert!(said(&ipod).is_none());
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            std::fs::set_permissions(&file, std::fs::Permissions::from_mode(0o000)).unwrap();
            // root opens it anyway
            if std::fs::File::open(&file).is_err() {
                assert!(matches!(said(&ipod), Some(CheckResult::Unreadable { remount: false })));
            }
            std::fs::set_permissions(&file, std::fs::Permissions::from_mode(0o644)).unwrap();
        }
        std::fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn a_classics_format_row() {
        use rw_core::classic::Layout;
        assert_eq!(classic_format(Layout::Mac), Some("macpod"));
        for l in [Layout::AppleFat, Layout::MisplacedFat, Layout::Unfinished, Layout::Physical] {
            assert_eq!(classic_format(l), Some("winpod"), "{l:?}");
        }
        assert_eq!(classic_format(Layout::Other), None);
    }

    /// The window's games, as it sends them in JSON
    #[test]
    fn the_windows_games() {
        let asked = |json: &str| games_asked(serde_json::from_str::<GamesAsked>(json).unwrap());
        assert_eq!(asked(r#""add""#), Ok(GamesChoice::Add));
        assert_eq!(asked(r#""remove""#), Ok(GamesChoice::Remove));
        assert!(asked(r#""some""#).is_err());
        let two: std::collections::BTreeSet<String> = ["2048".to_string(), "sudoku".to_string()].into();
        assert_eq!(asked(r#"["sudoku", "2048", "sudoku"]"#), Ok(GamesChoice::Only(two)));
        assert_eq!(asked("[]"), Ok(GamesChoice::Remove));
        let all = serde_json::to_string(&games::EXTRA.iter().map(|k| k.name).collect::<Vec<_>>()).unwrap();
        assert_eq!(asked(&all), Ok(GamesChoice::Add));
        // only the list's names: not a built-in game's, nor a path
        for bad in [r#"["solitaire"]"#, r#"["../x"]"#, r#"["Sudoku"]"#] {
            assert!(asked(bad).is_err(), "{bad}");
        }
        assert!(serde_json::from_str::<Option<GamesAsked>>("null").unwrap().is_none());
    }
}
