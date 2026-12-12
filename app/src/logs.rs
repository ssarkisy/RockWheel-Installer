//! Send Logs (the link beside Check iPod, and on a Mac Help › Send iPod
//! Logs…) and Options › Damaged files, on the one iPod with RockWheel the
//! main screen shows (rw_core::logs). The iPod's files are read one by one
//! by their names, under the window's one read of the volume (VOLUME_READ);
//! nothing is written to it. The zip goes to Downloads, and the email or the
//! GitHub issue is handed to the system ([`Hands`]): the person sends it.

use crate::{covers, BringingFolders, Last, Running, VOLUME_READ};
use rw_core::covers::state::{named, CoversState, Named, ITUNESDB};
use rw_core::logs::health::Log;
use rw_core::logs::memory::{self, Memory};
use rw_core::logs::report::{self, Report};
use rw_core::logs::scrub::Scrubbed;
use rw_core::logs::{self, damaged, send, Got};
use rw_core::model::Model;
use rw_core::state::{Installed, IpodState};
use serde::Serialize;
use std::path::{Path, PathBuf};
use std::sync::atomic::Ordering;
use std::sync::{Arc, Mutex, MutexGuard};
use std::time::{Duration, Instant, SystemTime};
use tauri::{AppHandle, Manager};

/// An iTunesDB larger than this isn't read for titles
const ITUNESDB_MAX: u64 = 256 << 20;
/// The person's note, at most
const NOTE_MAX: usize = 4000;

/// The send sheet's files, the report's last making, the zip last saved
#[derive(Default)]
pub(crate) struct LogsSeen {
    ready: Mutex<Option<Ready>>,
    made: Mutex<Option<Made>>,
    zip: Mutex<Option<PathBuf>>,
}

fn lock<T>(m: &Mutex<T>) -> MutexGuard<'_, T> {
    m.lock().unwrap_or_else(|p| p.into_inner())
}

/// The files the send sheet shows, for that iPod
struct Ready {
    disk: String,
    prepared: logs::Prepared,
    facts: send::Facts,
}

/// The report's files' sizes and times
type Stamps = Vec<Option<(u64, Option<SystemTime>)>>;
/// The Covers card's reading a report took: its walk, and its counts
type CoversKey = Option<(usize, usize, usize)>;

/// The iPod's files the report is made of, as read
struct Inputs {
    log: Log,
    version: Option<String>,
    list: Result<damaged::List, damaged::Fallback>,
    /// None too for a firmware the report isn't made for: not read
    titles: Option<Vec<Named>>,
    /// the memory's, of the serial number in SysInfoExtended
    key: Option<String>,
}

#[derive(Clone)]
struct Made {
    disk: String,
    mount: PathBuf,
    stamps: Stamps,
    covers: CoversKey,
    inputs: Arc<Inputs>,
    /// None for a firmware without J70's lines (report::firmware_reports)
    report: Option<Report>,
    at: Instant,
}

/// The one iPod with RockWheel the main screen shows
#[derive(Clone)]
struct Target {
    disk: String,
    mount: PathBuf,
    /// its name, its volume's and its mount point: left out with the names
    private: Vec<String>,
    model: Option<Model>,
}

fn target(app: &AppHandle) -> Option<Target> {
    let last = app.state::<Last>();
    let seen = lock(&last.0);
    let s = seen.as_ref()?;
    match &s.state {
        IpodState::One { ipod, installed: Installed::RockWheel { .. } | Installed::Unfinished { .. } } => {
            let mount = ipod.mount_point.clone()?;
            let mut private: Vec<String> = s.name.iter().cloned().chain(ipod.volume_name.clone()).collect();
            private.push(mount.to_string_lossy().into_owned());
            Some(Target { disk: ipod.disk.clone(), mount, private, model: s.model })
        }
        _ => None,
    }
}

/// An install, Make Covers or Bring Over is writing to the iPod
fn busy(app: &AppHandle) -> bool {
    lock(&app.state::<Running>().0).is_some() || app.state::<BringingFolders>().0.load(Ordering::SeqCst)
}

fn home() -> Option<PathBuf> {
    std::env::var_os(if cfg!(windows) { "USERPROFILE" } else { "HOME" }).map(PathBuf::from).filter(|h| h.as_os_str().len() > 1)
}

/// The send sheet: each file, its text with names left out and as it is,
/// and the zip's size either way
#[derive(Serialize)]
pub(crate) struct Preview {
    files: Vec<logs::LogFile>,
    /// of the files read, in their order
    hidden: Vec<Scrubbed>,
    raw: Vec<String>,
    named_lines: usize,
    car_lines: usize,
    zip_hidden: usize,
    zip_raw: usize,
    zip_name: String,
}

fn model_name(m: Option<Model>) -> Option<String> {
    m.map(|m| match m {
        Model::Video => "iPod Video".to_string(),
        Model::Photo => "iPod photo".to_string(),
        Model::Classic => "iPod classic".to_string(),
    })
}

/// Reads the logs for the send sheet: "no_ipod", "busy" or "read" when it
/// can't
#[tauri::command]
pub(crate) async fn logs_preview(app: AppHandle) -> Result<Preview, String> {
    let Some(t) = target(&app) else { return Err("no_ipod".into()) };
    if busy(&app) {
        return Err("busy".into());
    }
    let downloads = app.path().download_dir().ok();
    tauri::async_runtime::spawn_blocking(move || {
        let _one = lock(&VOLUME_READ);
        let files = logs::read_logs(&t.mount).map_err(|_| "read".to_string())?;
        let firmware = damaged::installed_version(&t.mount).ok().flatten();
        let prepared = logs::prepare(files, &t.private, home().as_deref());
        let when = logs::now();
        let size = |hide| prepared.zip(hide, when).map(|z| z.len()).map_err(|_| "read".to_string());
        let (zip_hidden, zip_raw) = (size(true)?, size(false)?);
        let zip_name = logs::zip_name((when.0, when.1, when.2), |n| downloads.as_ref().is_some_and(|d| d.join(n).symlink_metadata().is_ok()));
        let preview = Preview {
            files: prepared.files.clone(),
            hidden: prepared.hidden.clone(),
            raw: prepared.files.iter().filter(|f| !f.too_big).map(|f| String::from_utf8_lossy(&f.data).into_owned()).collect(),
            named_lines: prepared.named_lines,
            car_lines: prepared.car_lines,
            zip_hidden,
            zip_raw,
            zip_name,
        };
        let facts = send::Facts { model: model_name(t.model), firmware, app: env!("CARGO_PKG_VERSION").into(), system: rw_core::report::system() };
        *lock(&app.state::<LogsSeen>().ready) = Some(Ready { disk: t.disk, prepared, facts });
        Ok(preview)
    })
    .await
    .map_err(|e| e.to_string())?
}

/// How the message went to the system
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub(crate) enum Way {
    /// a new message with the zip (Mail, or the Windows mail program)
    Attached,
    /// a new message, the zip given as an attachment the program may take
    /// (xdg-email)
    Maybe,
    /// a mailto: address, which can't carry the zip
    Mailto,
    /// no mail program took it
    NoMail,
    /// the issue opened in the browser
    Issue,
    NoBrowser,
    /// the mail program's message closed unsent (Windows): the send sheet
    /// again, the zip left in Downloads
    Cancelled,
}

/// What the mail program did with the message
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) enum Composed {
    /// a new message, the zip attached
    Attached,
    /// a new message, the zip given as an attachment it may take
    /// (xdg-email)
    #[cfg_attr(not(target_os = "linux"), allow(dead_code))]
    Given,
    /// its message window closed without sending (MAPI)
    #[cfg_attr(not(windows), allow(dead_code))]
    Cancelled,
}

#[derive(Serialize)]
pub(crate) struct Sent {
    zip: String,
    hidden: bool,
    way: Way,
}

/// What the system is asked to do: the window's calls, stubbed in the tests
pub(crate) trait Hands {
    /// a new message in the mail program, the zip attached; None: none
    /// took it
    fn compose(&self, e: &send::Email) -> Option<Composed>;
    fn open(&self, url: &str) -> bool;
    fn reveal(&self, path: &Path) -> bool;
}

/// The email by the system's way, else as a mailto: address; then the zip
/// shown in its folder, unless the person closed the message
fn email(h: &dyn Hands, e: &send::Email) -> Way {
    let way = match h.compose(e) {
        Some(Composed::Attached) => Way::Attached,
        Some(Composed::Given) => Way::Maybe,
        Some(Composed::Cancelled) => return Way::Cancelled,
        None if h.open(&send::mailto(e)) => Way::Mailto,
        None => Way::NoMail,
    };
    h.reveal(&e.attachment);
    way
}

fn issue(h: &dyn Hands, url: &str, zip: &Path) -> Way {
    let way = if h.open(url) { Way::Issue } else { Way::NoBrowser };
    h.reveal(zip);
    way
}

/// Saves the zip in Downloads and hands it over: `how` "email" or "github"
/// (whose zip always has names left out). Errors: "not_ready", "save".
#[tauri::command]
pub(crate) async fn logs_send(app: AppHandle, how: String, hide: bool, note: String) -> Result<Sent, String> {
    let github = match how.as_str() {
        "email" => false,
        "github" => true,
        other => return Err(format!("unknown way {other}")),
    };
    let hide = hide || github;
    let note: String = note.chars().take(NOTE_MAX).collect();
    let dir = app.path().download_dir().map_err(|_| "save".to_string())?;
    let (bytes, facts) = {
        let seen = app.state::<LogsSeen>();
        let ready = lock(&seen.ready);
        let r = ready.as_ref().filter(|r| target(&app).is_some_and(|t| t.disk == r.disk)).ok_or("not_ready")?;
        (r.prepared.zip(hide, logs::now()).map_err(|_| "save".to_string())?, r.facts.clone())
    };
    tauri::async_runtime::spawn_blocking(move || {
        let when = logs::now();
        let path = logs::save(&dir, (when.0, when.1, when.2), &bytes).map_err(|_| "save".to_string())?;
        *lock(&app.state::<LogsSeen>().zip) = Some(path.clone());
        let os = Os { app: app.clone() };
        let way = if github { issue(&os, &send::issue_url(&note, &facts), &path) } else { email(&os, &send::email(&note, &facts, &path, hide)) };
        let zip = path.file_name().map(|n| n.to_string_lossy().into_owned()).unwrap_or_default();
        Ok(Sent { zip, hidden: hide, way })
    })
    .await
    .map_err(|e| e.to_string())?
}

/// Show in Finder: "zip", the zip last saved; else a file or folder of the
/// iPod by its path from the volume's root, if it is there
#[tauri::command]
pub(crate) async fn logs_reveal(app: AppHandle, what: String) -> Result<(), String> {
    let path = if what == "zip" {
        lock(&app.state::<LogsSeen>().zip).clone().ok_or("none")?
    } else {
        let t = target(&app).ok_or("no_ipod")?;
        report::on_volume(&t.mount, &what).ok_or("none")?
    };
    tauri::async_runtime::spawn_blocking(move || {
        let there = path.symlink_metadata().is_ok_and(|m| m.is_file() || m.is_dir());
        if there && reveal(&path) { Ok(()) } else { Err("none".to_string()) }
    })
    .await
    .map_err(|e| e.to_string())?
}

/// The damaged files' report of the one iPod with RockWheel, None for a
/// firmware without J70's lines (report::firmware_reports). While something
/// writes to the iPod, the last one. Else [`report_now`]: `fresh` is the
/// window come to the front, files fixed meanwhile.
#[tauri::command]
pub(crate) async fn damaged_state(app: AppHandle, fresh: bool) -> Result<Option<Report>, String> {
    let Some(t) = target(&app) else { return Ok(None) };
    let data = app.path().app_data_dir().map_err(|e| e.to_string())?;
    tauri::async_runtime::spawn_blocking(move || {
        let _one = lock(&VOLUME_READ);
        let seen = app.state::<LogsSeen>();
        let mut made = lock(&seen.made).clone().filter(|m| m.disk == t.disk && m.mount == t.mount);
        if busy(&app) {
            return made.and_then(|m| m.report);
        }
        let covers = covers::last_reading(&app, &t.disk, &t.mount);
        let r = report_now(&t, &mut made, fresh, Instant::now(), covers.as_ref(), &data, &mut |t| read_inputs(t, &data));
        if made.is_some() {
            *lock(&seen.made) = made;
        }
        r
    })
    .await
    .map_err(|e| e.to_string())
}

/// A window come to the front makes the report again at most this often,
/// each time looking at every file it names
const FRESH_EVERY: Duration = Duration::from_secs(30);

/// The files the report reads: their sizes and times
const READ: [&str; 6] = [".rockbox/health.log", ".rockbox/health.old.log", damaged::FILE, rw_core::state::ROCKBOX_INFO, ITUNESDB, rw_core::sysinfo::SYSINFO_EXTENDED];

fn stamps(mount: &Path) -> Stamps {
    READ.iter().map(|f| mount.join(f).symlink_metadata().ok().map(|m| (m.len(), m.modified().ok()))).collect()
}

/// What a call does with the report made last
enum Plan {
    Last,
    /// made again from the files read then, each file it names looked at
    Again(Arc<Inputs>),
    /// the files read again
    Read,
}

/// The files are read again only when their stamps changed. The report is
/// made again from those read when the Covers card's reading changed, or
/// for the window come to the front, at most every FRESH_EVERY: each time
/// a look at every file it names, which bulk reads of the mounted iPod
/// mustn't become.
fn plan(made: Option<&Made>, stamps: &Stamps, covers: CoversKey, fresh: bool, now: Instant) -> Plan {
    let Some(m) = made.filter(|m| m.stamps == *stamps) else { return Plan::Read };
    let soon = now.saturating_duration_since(m.at) < FRESH_EVERY;
    if m.covers == covers && (!fresh || soon) {
        Plan::Last
    } else {
        Plan::Again(m.inputs.clone())
    }
}

/// The report by [`plan`], `made` brought up to date; the iPod's files read
/// through `read`. None: no report, for a firmware without J70's lines, the
/// files not read, or the iPod gone while they were looked at.
fn report_now(
    t: &Target,
    made: &mut Option<Made>,
    fresh: bool,
    now: Instant,
    covers: Option<&CoversState>,
    data: &Path,
    read: &mut dyn FnMut(&Target) -> std::io::Result<Inputs>,
) -> Option<Report> {
    let key = covers.map(|c| (Arc::as_ptr(&c.songs) as usize, c.cant_show, c.unreadable.len()));
    let stamps = stamps(&t.mount);
    let inputs = match plan(made.as_ref(), &stamps, key, fresh, now) {
        Plan::Last => return made.as_ref().and_then(|m| m.report.clone()),
        Plan::Again(i) => i,
        Plan::Read => Arc::new(read(t).ok()?),
    };
    let report = report_from(t, &inputs, covers, data).ok()?;
    *made = Some(Made { disk: t.disk.clone(), mount: t.mount.clone(), stamps, covers: key, inputs, report: report.clone(), at: now });
    report
}

/// The memory of the iPod whose serial number is `key`; an empty one, never
/// saved, without one
fn memory_of(key: Option<&str>, data: &Path) -> (Memory, Option<PathBuf>) {
    let file = key.map(|k| memory::path_for(data, k));
    (file.as_deref().map(Memory::load).unwrap_or_default(), file)
}

/// The report's files, each read by its name; the iTunesDB only for a
/// firmware the report is made for
fn read_inputs(t: &Target, data: &Path) -> std::io::Result<Inputs> {
    let mut log = Log::default();
    for name in ["health.old.log", "health.log"] {
        if let Got::Data(d) = logs::read_capped(&t.mount.join(logs::FOLDER).join(name), logs::MAX_FILE)? {
            log.read(&String::from_utf8_lossy(&d));
        }
    }
    let version = damaged::installed_version(&t.mount)?;
    let list = damaged::read_damaged_list(&t.mount, version.as_deref())?;
    let key = memory::ipod_key(rw_core::sysinfo::read_serial(&t.mount).as_deref());
    let (mem, _) = memory_of(key.as_deref(), data);
    let titles = if report::firmware_reports(&log, version.as_deref(), list.is_ok(), &mem) {
        match logs::read_capped(&t.mount.join(ITUNESDB), ITUNESDB_MAX)? {
            Got::Data(d) => named(&d),
            _ => None,
        }
    } else {
        None
    };
    Ok(Inputs { log, version, list, titles, key })
}

/// The iPod went while its files were looked at
#[derive(Debug, PartialEq, Eq)]
struct Gone;

/// The report of the files read, each file it names looked at, and the
/// memory saved with it. For a firmware without J70's lines none, and the
/// memory left as it is; so too when the iPod went meanwhile, when every
/// look said "gone".
fn report_from(t: &Target, i: &Inputs, covers: Option<&CoversState>, data: &Path) -> Result<Option<Report>, Gone> {
    let (mut mem, file) = memory_of(i.key.as_deref(), data);
    let src = report::Sources { log: &i.log, list: i.list.as_ref().map_err(|f| *f), version: i.version.as_deref(), named: i.titles.as_deref(), covers };
    let r = report::for_firmware(&src, &mut mem, &mut |p| report::stat_on(&t.mount, p));
    // the firmware's own folder, on every RockWheel iPod: iPod_Control isn't
    // on one never synced
    if !t.mount.join(".rockbox").symlink_metadata().is_ok_and(|m| m.is_dir()) {
        return Err(Gone);
    }
    if let (Some(_), Some(file)) = (&r, &file) {
        // not kept: the next connect knows less, nothing else
        if let Err(e) = mem.save(file) {
            eprintln!("the damaged files' memory couldn't be saved: {e}");
        }
    }
    Ok(r)
}

/// The system's hands
struct Os {
    #[cfg_attr(not(any(target_os = "macos", windows)), allow(dead_code))]
    app: AppHandle,
}

/// How long xdg-email and xdg-open are waited for (Linux)
#[cfg(target_os = "linux")]
const HAND_WAIT: Duration = Duration::from_secs(3);

impl Hands for Os {
    fn compose(&self, e: &send::Email) -> Option<Composed> {
        #[cfg(target_os = "macos")]
        {
            mac::compose(&self.app, e)
        }
        #[cfg(windows)]
        {
            mapi::compose(crate::window_handle(&self.app), e)
        }
        // xdg-email's exit, or the mail program still starting: one it
        // started itself (Thunderbird not open yet) it waits for
        #[cfg(target_os = "linux")]
        {
            match crate::linux::run_for("xdg-email", send::xdg_email_args(e), HAND_WAIT) {
                Ok(Some(true) | None) => Some(Composed::Given),
                _ => None,
            }
        }
        #[cfg(not(any(target_os = "macos", windows, target_os = "linux")))]
        {
            let _ = e;
            None
        }
    }

    fn open(&self, url: &str) -> bool {
        // a Mac's open(1) says when no program takes the address
        #[cfg(target_os = "macos")]
        {
            std::process::Command::new("/usr/bin/open").arg(url).status().is_ok_and(|s| s.success())
        }
        // ShellExecuteExW does too
        #[cfg(windows)]
        {
            shell::open(url)
        }
        // xdg-open's exit, non-zero when no program takes it; still running,
        // it waits for a browser it started itself, which took it
        #[cfg(target_os = "linux")]
        {
            matches!(crate::linux::run_for("xdg-open", [url], HAND_WAIT), Ok(Some(true) | None))
        }
        #[cfg(not(any(target_os = "macos", windows, target_os = "linux")))]
        {
            crate::open_url(url).is_ok()
        }
    }

    fn reveal(&self, path: &Path) -> bool {
        reveal(path)
    }
}

/// The file or folder selected in a window of its folder (Linux: its folder,
/// or the folder itself, opened)
fn reveal(path: &Path) -> bool {
    #[cfg(target_os = "macos")]
    {
        std::process::Command::new("/usr/bin/open").arg("-R").arg(path).status().is_ok_and(|s| s.success())
    }
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        // explorer takes /select, and the path in quotes as one piece
        std::process::Command::new("explorer").raw_arg(format!("/select,\"{}\"", path.display())).spawn().is_ok()
    }
    #[cfg(target_os = "linux")]
    {
        let dir = if path.is_dir() { Some(path) } else { path.parent() };
        dir.is_some_and(|d| crate::linux::open_url(&d.to_string_lossy()).is_ok())
    }
    #[cfg(not(any(target_os = "macos", windows, target_os = "linux")))]
    {
        let _ = path;
        false
    }
}

#[cfg(target_os = "macos")]
mod mac {
    use rw_core::logs::send::Email;
    use tauri::AppHandle;

    /// Mail's new message (NSSharingService's compose email), the body and
    /// the zip as its items, on the main thread as AppKit wants
    pub(super) fn compose(app: &AppHandle, e: &Email) -> Option<super::Composed> {
        let (tx, rx) = std::sync::mpsc::channel();
        let e = e.clone();
        app.run_on_main_thread(move || {
            let _ = tx.send(share(&e));
        })
        .ok()?;
        rx.recv_timeout(std::time::Duration::from_secs(60)).ok().flatten()
    }

    fn share(e: &Email) -> Option<super::Composed> {
        use objc2::rc::Retained;
        use objc2::runtime::AnyObject;
        use objc2_app_kit::{NSSharingService, NSSharingServiceNameComposeEmail};
        use objc2_foundation::{NSArray, NSString, NSURL};
        let path = e.attachment.to_str()?;
        // SAFETY: one of AppKit's constant names
        let service = NSSharingService::sharingServiceNamed(unsafe { NSSharingServiceNameComposeEmail })?;
        service.setRecipients(Some(&NSArray::from_retained_slice(&[NSString::from_str(&e.to)])));
        service.setSubject(Some(&NSString::from_str(&e.subject)));
        let body: Retained<AnyObject> = Retained::into_super(Retained::into_super(NSString::from_str(&e.body)));
        let file: Retained<AnyObject> = Retained::into_super(Retained::into_super(NSURL::fileURLWithPath(&NSString::from_str(path))));
        let items = NSArray::from_retained_slice(&[body, file]);
        // SAFETY: an NSString and a file's NSURL, both pasteboard writers,
        // as the service takes its items
        if !unsafe { service.canPerformWithItems(Some(&items)) } {
            return None;
        }
        // SAFETY: as above
        unsafe { service.performWithItems(&items) };
        Some(super::Composed::Attached)
    }
}

#[cfg(windows)]
mod shell {
    use windows_sys::Win32::System::Com::{CoInitializeEx, COINIT_APARTMENTTHREADED, COINIT_DISABLE_OLE1DDE};
    use windows_sys::Win32::UI::Shell::{ShellExecuteExW, SEE_MASK_FLAG_NO_UI, SEE_MASK_NOASYNC, SHELLEXECUTEINFOW};
    use windows_sys::Win32::UI::WindowsAndMessaging::SW_SHOWNORMAL;

    /// The address opened by the program the system has for it: false when
    /// none takes it (ERROR_NO_ASSOCIATION and the like), without Windows'
    /// own message about it
    pub(super) fn open(url: &str) -> bool {
        if url.contains('\0') {
            return false;
        }
        let wide = |s: &str| s.encode_utf16().chain(std::iter::once(0)).collect::<Vec<u16>>();
        let (verb, file) = (wide("open"), wide(url));
        // ShellExecuteEx may hand the address to COM; this thread is a pool
        // thread of its own, so it is initialised here, as elevate.rs does
        // (a repeat call is harmless)
        // SAFETY: no reserved pointer; flags as documented
        unsafe { CoInitializeEx(std::ptr::null(), (COINIT_APARTMENTTHREADED | COINIT_DISABLE_OLE1DDE) as u32) };
        // SAFETY: a zeroed SHELLEXECUTEINFOW is its documented empty state
        let mut info: SHELLEXECUTEINFOW = unsafe { std::mem::zeroed() };
        info.cbSize = std::mem::size_of::<SHELLEXECUTEINFOW>() as u32;
        // the call's own result before it returns, and no dialog
        info.fMask = SEE_MASK_NOASYNC | SEE_MASK_FLAG_NO_UI;
        info.lpVerb = verb.as_ptr();
        info.lpFile = file.as_ptr();
        info.nShow = SW_SHOWNORMAL;
        // SAFETY: every pointer in `info` lives until the call returns
        unsafe { ShellExecuteExW(&mut info) != 0 }
    }
}

#[cfg(windows)]
mod mapi {
    use rw_core::logs::send::{self, Email};
    use windows_sys::Win32::System::LibraryLoader::{GetProcAddress, LoadLibraryW};
    use windows_sys::Win32::System::Mapi::{MapiFileDescW, MapiMessageW, MapiRecipDescW, MAPI_DIALOG, MAPI_LOGON_UI, MAPI_TO, MAPI_USER_ABORT};

    type SendMail = unsafe extern "system" fn(usize, usize, *const MapiMessageW, u32, u32) -> u32;

    /// The default mail program's new message (Simple MAPI's
    /// MAPISendMailW, MAPI32.DLL's stub passing it on), the zip attached;
    /// None where there is none, or it refused
    pub(super) fn compose(hwnd: isize, e: &Email) -> Option<super::Composed> {
        let mut m = send::mapi(e)?;
        let dll: Vec<u16> = "MAPI32.DLL\0".encode_utf16().collect();
        // SAFETY: a name ending in a NUL
        let lib = unsafe { LoadLibraryW(dll.as_ptr()) };
        if lib.is_null() {
            return None;
        }
        // SAFETY: the library just loaded; a name ending in a NUL
        let f = unsafe { GetProcAddress(lib, c"MAPISendMailW".as_ptr().cast()) }?;
        // SAFETY: MAPISendMailW's signature, as mapi.h declares it
        let send_mail: SendMail = unsafe { std::mem::transmute::<unsafe extern "system" fn() -> isize, SendMail>(f) };
        let mut to = MapiRecipDescW { ulRecipClass: MAPI_TO, lpszName: m.recipient.as_mut_ptr(), lpszAddress: m.address.as_mut_ptr(), ..Default::default() };
        let mut file = MapiFileDescW { nPosition: u32::MAX, lpszPathName: m.path.as_mut_ptr(), lpszFileName: m.file_name.as_mut_ptr(), ..Default::default() };
        let msg = MapiMessageW {
            lpszSubject: m.subject.as_mut_ptr(),
            lpszNoteText: m.body.as_mut_ptr(),
            nRecipCount: 1,
            lpRecips: &mut to,
            nFileCount: 1,
            lpFiles: &mut file,
            ..Default::default()
        };
        // SAFETY: the message's records and strings live through the call;
        // the library stays loaded, as the mail program may keep its window
        let r = unsafe { send_mail(0, hwnd as usize, &msg, MAPI_DIALOG | MAPI_LOGON_UI, 0) };
        // MAPI_DIALOG's message is modal: the call returns as it is sent, or
        // closed unsent (MAPI_USER_ABORT); some programs return as it opens
        match r {
            0 => Some(super::Composed::Attached),
            MAPI_USER_ABORT => Some(super::Composed::Cancelled),
            _ => None,
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::cell::RefCell;

    /// The system stubbed: what it would take, and what it was asked
    struct Stub {
        compose: Option<Composed>,
        open: bool,
        asked: RefCell<Vec<String>>,
    }

    impl Hands for Stub {
        fn compose(&self, e: &send::Email) -> Option<Composed> {
            self.asked.borrow_mut().push(format!("compose {} {}", e.to, e.attachment.display()));
            self.compose
        }
        fn open(&self, url: &str) -> bool {
            self.asked.borrow_mut().push(format!("open {url}"));
            self.open
        }
        fn reveal(&self, path: &Path) -> bool {
            self.asked.borrow_mut().push(format!("reveal {}", path.display()));
            true
        }
    }

    fn stub(compose: Option<Composed>, open: bool) -> Stub {
        Stub { compose, open, asked: RefCell::new(Vec::new()) }
    }

    #[test]
    fn each_hand_off_and_its_fall_back() {
        let facts = send::Facts { model: Some("iPod Video".into()), firmware: Some("2.3.0".into()), app: "1.4.0".into(), system: "macOS 15.1".into() };
        let zip = Path::new("/Users/someone/Downloads/RockWheel-logs-2026-12-08.zip");
        let e = send::email("It froze", &facts, zip, true);
        let s = stub(Some(Composed::Attached), true);
        assert_eq!(email(&s, &e), Way::Attached);
        assert_eq!(*s.asked.borrow(), [format!("compose s.sarkisian@mail.com {}", zip.display()), format!("reveal {}", zip.display())]);
        let s = stub(Some(Composed::Given), true);
        assert_eq!(email(&s, &e), Way::Maybe);
        // the message closed unsent: the sheet again, nothing else asked
        let s = stub(Some(Composed::Cancelled), true);
        assert_eq!(email(&s, &e), Way::Cancelled);
        assert_eq!(s.asked.borrow().len(), 1);
        assert_eq!(serde_json::to_value(Way::Cancelled).unwrap(), "cancelled");
        // none takes it: the mailto: address, without the zip
        let s = stub(None, true);
        assert_eq!(email(&s, &e), Way::Mailto);
        let asked = s.asked.borrow();
        assert!(asked[1].starts_with("open mailto:s.sarkisian@mail.com?subject=RockWheel%20logs%3A%20It%20froze&body="), "{}", asked[1]);
        assert_eq!(asked[2], format!("reveal {}", zip.display()));
        let s = stub(None, false);
        assert_eq!(email(&s, &e), Way::NoMail);
        assert_eq!(s.asked.borrow().len(), 3);
        // the issue: its address, and the zip shown however the browser does
        let url = send::issue_url("It froze", &facts);
        let s = stub(None, true);
        assert_eq!(issue(&s, &url, zip), Way::Issue);
        assert_eq!(*s.asked.borrow(), [format!("open {url}"), format!("reveal {}", zip.display())]);
        let s = stub(None, false);
        assert_eq!(issue(&s, &url, zip), Way::NoBrowser);
        assert_eq!(serde_json::to_value(Way::NoBrowser).unwrap(), "no_browser");
    }

    /// A made-up iPod in a folder of its own: its firmware's version, its
    /// health.log, a serial number, and the song the log names; and a data
    /// folder for the memory, apart from it
    fn fake_ipod(name: &str, version: &str, health: &str) -> (Target, PathBuf) {
        let root = std::env::temp_dir().join(format!("rw-app-logs-{name}-{}", std::process::id()));
        let data = std::env::temp_dir().join(format!("rw-app-logs-{name}-{}-data", std::process::id()));
        for d in [&root, &data] {
            let _ = std::fs::remove_dir_all(d);
        }
        for d in [".rockbox", "iPod_Control/Device", "Music/Demo Artist"] {
            std::fs::create_dir_all(root.join(d)).unwrap();
        }
        std::fs::write(root.join(rw_core::state::ROCKBOX_INFO), format!("Target: ipodvideo\nVersion: {version}\n")).unwrap();
        std::fs::write(root.join(".rockbox/health.log"), health).unwrap();
        let plist = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<plist version=\"1.0\">\n<dict>\n\
            <key>SerialNumber</key><string>8K6290TEST1</string>\n</dict>\n</plist>\n";
        std::fs::write(root.join(rw_core::sysinfo::SYSINFO_EXTENDED), plist).unwrap();
        std::fs::write(root.join("Music/Demo Artist/03 Broken Song.mp3"), [0u8; 12]).unwrap();
        (Target { disk: "disk9s2".into(), mount: root, private: Vec::new(), model: None }, data)
    }

    const J70_HEALTH: &str = "--- 2026-12-08 09:00:00, 40 s after start, 2.3.0\n\
        12 library check: an unreadable song of 12 bytes, 12 read, remembered: /<HDD0>/Music/Demo Artist/03 Broken Song.mp3\n";

    fn left_out(r: &Option<Report>) -> u64 {
        r.as_ref().and_then(|r| r.group("left_out")).map_or(0, |g| g.total)
    }

    #[test]
    fn a_window_come_to_the_front_reads_no_file_unchanged() {
        let (t, data) = fake_ipod("fresh", "2.3.0", J70_HEALTH);
        let reads = std::cell::Cell::new(0);
        let mut read = |t: &Target| {
            reads.set(reads.get() + 1);
            read_inputs(t, &data)
        };
        let mut made = None;
        let t0 = Instant::now();
        let r = report_now(&t, &mut made, false, t0, None, &data, &mut read);
        assert_eq!((reads.get(), left_out(&r)), (1, 1));
        // the window to the front soon after: the report as it was
        let r = report_now(&t, &mut made, true, t0 + Duration::from_secs(5), None, &data, &mut read);
        assert_eq!((reads.get(), left_out(&r)), (1, 1));
        assert_eq!(made.as_ref().unwrap().at, t0);
        // later: no file read, the song it names looked at again, gone now
        std::fs::remove_file(t.mount.join("Music/Demo Artist/03 Broken Song.mp3")).unwrap();
        let at = t0 + FRESH_EVERY + Duration::from_secs(1);
        let r = report_now(&t, &mut made, true, at, None, &data, &mut read);
        assert_eq!((reads.get(), left_out(&r)), (1, 0));
        assert_eq!(made.as_ref().unwrap().at, at);
        // not fresh, the files as they were: the report as it was, at once
        report_now(&t, &mut made, false, at + Duration::from_secs(60), None, &data, &mut read);
        assert_eq!((reads.get(), made.as_ref().unwrap().at), (1, at));
        // a file it reads changed: read again
        std::fs::write(t.mount.join(".rockbox/health.log"), format!("{J70_HEALTH}13 battery: 3890 mV\n")).unwrap();
        report_now(&t, &mut made, false, at + Duration::from_secs(61), None, &data, &mut read);
        assert_eq!(reads.get(), 2);
        for d in [&t.mount, &data] {
            let _ = std::fs::remove_dir_all(d);
        }
    }

    #[test]
    fn an_ipod_gone_meanwhile_keeps_the_memory() {
        let (t, data) = fake_ipod("gone", "2.3.0", J70_HEALTH);
        let mut made = None;
        let r = report_now(&t, &mut made, false, Instant::now(), None, &data, &mut |t| read_inputs(t, &data));
        assert_eq!(left_out(&r), 1);
        let file = memory::path_for(&data, "serial:8K6290TEST1");
        let kept = std::fs::read(&file).unwrap();
        assert!(Memory::load(&file).left_out.iter().any(|k| k.path.ends_with("03 Broken Song.mp3")));
        // read, then the iPod gone before its files were looked at: every
        // look says "gone", yet nothing of it is kept or shown
        let inputs = read_inputs(&t, &data).unwrap();
        std::fs::remove_dir_all(&t.mount).unwrap();
        assert_eq!(report_from(&t, &inputs, None, &data), Err(Gone));
        assert_eq!(std::fs::read(&file).unwrap(), kept);
        let _ = std::fs::remove_dir_all(&data);
    }

    #[test]
    fn older_firmware_gets_no_report_and_keeps_the_memory() {
        // 2.2.1: a check that left out unreadable songs, in lines the report
        // doesn't read; its release number says it writes no J70 line
        let old = "--- 2026-12-01 20:00:00, 4100 s after start, 2.2.1\n\
            4101 library check: no fingerprint (none saved), 812 files, 40 ms\n\
            4102 library check: unreadable songs over 64 MB in all, with 5242880 bytes more: /Music/Demo Artist/03 Broken Song.mp3\n\
            4103 library check: fingerprint not saved (unreadable songs over the limit in all)\n";
        let (old_t, old_data) = fake_ipod("old", "2.2.1", old);
        // what a 2.3 connect remembered before a downgrade
        let file = memory::path_for(&old_data, "serial:8K6290TEST1");
        let mut mem = Memory::default();
        mem.left_out.push(memory::Kept { path: "/Music/Demo Artist/03 Broken Song.mp3".into(), bytes: Some(12), mtime: None, how: None, seen: None });
        mem.save(&file).unwrap();
        let kept = std::fs::read(&file).unwrap();
        // an iTunesDB no one may open: a read of it would fail the report
        let db = old_t.mount.join(ITUNESDB);
        std::fs::create_dir_all(db.parent().unwrap()).unwrap();
        std::fs::write(&db, b"mhbd").unwrap();
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            std::fs::set_permissions(&db, std::fs::Permissions::from_mode(0o000)).unwrap();
        }
        let mut made = None;
        let r = report_now(&old_t, &mut made, false, Instant::now(), None, &old_data, &mut |t| read_inputs(t, &old_data));
        // no report, made without the iTunesDB, and the memory as it was
        assert!(r.is_none() && made.as_ref().is_some_and(|m| m.report.is_none()));
        assert_eq!(std::fs::read(&file).unwrap(), kept);
        // a development build: only once it is seen to write J70's lines
        let dev = "73831a8bd9M-261208";
        let (dev_t, dev_data) = fake_ipod("dev", dev, &old.replace("2.2.1", dev));
        let mut made = None;
        assert!(report_now(&dev_t, &mut made, false, Instant::now(), None, &dev_data, &mut |t| read_inputs(t, &dev_data)).is_none());
        std::fs::write(dev_t.mount.join(".rockbox/health.log"), J70_HEALTH.replace("2.3.0", dev)).unwrap();
        let r = report_now(&dev_t, &mut made, false, Instant::now(), None, &dev_data, &mut |t| read_inputs(t, &dev_data));
        assert_eq!(left_out(&r), 1);
        // without a serial number: a report, and no file for its memory
        let (t, data) = fake_ipod("noserial", "2.3.0", J70_HEALTH);
        std::fs::remove_file(t.mount.join(rw_core::sysinfo::SYSINFO_EXTENDED)).unwrap();
        let r = report_now(&t, &mut None, false, Instant::now(), None, &data, &mut |t| read_inputs(t, &data));
        assert_eq!(left_out(&r), 1);
        assert!(!data.exists());
        for d in [&old_t.mount, &old_data, &dev_t.mount, &dev_data, &t.mount, &data] {
            let _ = std::fs::remove_dir_all(d);
        }
    }
}
