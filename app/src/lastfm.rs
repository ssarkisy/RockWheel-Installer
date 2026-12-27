//! Options › Last.fm: the window's side of the Last.fm helper (agent/).
//! The window never touches the session: it runs the helper's commands
//! (sign-in, sign-out, login-item, send-now, info) and reads the files they
//! share (rw_agent::files). The helper itself, with its icon, runs while
//! "Send my plays to Last.fm" is on.

use rw_agent::files::{self, LastSend, LbAccount, Settings};
use serde::Serialize;
use serde_json::{json, Value};
use std::collections::BTreeMap;
use std::io::{BufRead, BufReader, Write};
use std::path::PathBuf;
use std::process::{Child, Command, Stdio};
use std::sync::Mutex;
use tauri::{AppHandle, Emitter, State};

/// The running sign-in, so that Cancel can end it
#[derive(Default)]
pub struct SigningIn(pub Mutex<Option<Child>>);

/// The helper's program: inside its own app on a Mac
/// (Contents/Library/LoginItems), beside RockWheel.exe on Windows, and
/// beside the window's program in a development build
pub fn agent_exe() -> Option<PathBuf> {
    // the Linux helper comes later (plan stage 4): none is used meanwhile,
    // not even one a workspace build left beside the window
    if cfg!(target_os = "linux") {
        return None;
    }
    let exe = std::env::current_exe().ok()?;
    let dir = exe.parent()?;
    #[cfg(target_os = "macos")]
    {
        let p = dir.parent()?.join("Library/LoginItems/RockWheel Last.fm.app/Contents/MacOS/rw-lastfm-agent");
        if p.is_file() {
            return Some(p);
        }
    }
    let p = dir.join(if cfg!(windows) { "rw-lastfm-agent.exe" } else { "rw-lastfm-agent" });
    p.is_file().then_some(p)
}

fn command(exe: &PathBuf) -> Command {
    #[allow(unused_mut)]
    let mut c = Command::new(exe);
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        c.creation_flags(0x0800_0000); // CREATE_NO_WINDOW
    }
    c
}

/// One of the helper's commands: its last line of output, as JSON
fn agent(args: &[&str]) -> Result<Value, String> {
    let exe = agent_exe().ok_or("the Last.fm helper isn't in this build")?;
    let out = command(&exe).args(args).stdin(Stdio::null()).output().map_err(|e| e.to_string())?;
    let text = String::from_utf8_lossy(&out.stdout);
    let last = text.lines().rev().find(|l| !l.trim().is_empty()).ok_or("the Last.fm helper said nothing")?;
    let v: Value = serde_json::from_str(last).map_err(|e| format!("{e}: {last}"))?;
    match v.get("error").and_then(Value::as_str) {
        Some(e) => Err(e.to_string()),
        None => Ok(v),
    }
}

fn data() -> Result<PathBuf, String> {
    files::data_dir().ok_or_else(|| "no data folder for this user".into())
}

/// Where this RockWheel runs from, when the helper can't be started from
/// there at login: a disk image, a translocated copy or, while the switch
/// below is on (the owner's decision on review 1, M1), anywhere outside an
/// Applications folder
const ONLY_FROM_APPLICATIONS: bool = true;

pub fn misplaced() -> bool {
    if cfg!(debug_assertions) || !cfg!(target_os = "macos") {
        return false;
    }
    let Ok(exe) = std::env::current_exe() else { return false };
    let path = exe.display().to_string();
    if path.starts_with("/Volumes/") || path.contains("/AppTranslocation/") {
        return true;
    }
    let home_apps = std::env::var("HOME").map(|h| format!("{h}/Applications/")).unwrap_or_default();
    ONLY_FROM_APPLICATIONS && !(path.starts_with("/Applications/") || (!home_apps.is_empty() && path.starts_with(&home_apps)))
}

/// This RockWheel.app, when it is one (not a development build)
#[cfg(target_os = "macos")]
fn this_app() -> Option<PathBuf> {
    let exe = std::env::current_exe().ok()?;
    exe.ancestors().nth(3).filter(|p| p.extension().is_some_and(|e| e == "app")).map(PathBuf::from)
}

/// "Move to Applications": a copy of this app in /Applications (or
/// ~/Applications where that can't be written), an older one there put in
/// the Trash first; then this copy quits and the moved one opens. The usual
/// pattern of Mac apps that need a fixed place.
#[tauri::command]
pub async fn lastfm_move_to_applications(app: AppHandle) -> Result<(), String> {
    #[cfg(not(target_os = "macos"))]
    {
        let _ = app;
        Err("only on a Mac".into())
    }
    #[cfg(target_os = "macos")]
    {
        let from = this_app().ok_or("this isn't an app bundle")?;
        let home = PathBuf::from(std::env::var("HOME").map_err(|e| e.to_string())?);
        let dest = tauri::async_runtime::spawn_blocking(move || move_app(&from, std::path::Path::new("/Applications"), &home, &trash))
            .await
            .map_err(|e| e.to_string())??;
        // the moved copy opens once this one has gone
        let pid = std::process::id();
        let script = format!("while /bin/kill -0 {pid} 2>/dev/null; do /bin/sleep 0.2; done; /usr/bin/open \"$0\"");
        Command::new("/bin/sh")
            .args(["-c", &script])
            .arg(&dest)
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .spawn()
            .map_err(|e| e.to_string())?;
        app.exit(0);
        Ok(())
    }
}

/// Why a copy couldn't go to the Trash
#[cfg(target_os = "macos")]
#[derive(Debug)]
pub enum TrashError {
    /// macOS's App Management (one developer's app may not change another's)
    Denied,
    Other(String),
}

/// `path` to the Trash as Finder puts it there: Put Back is offered, the
/// name is the system's, and the Trash is that volume's. Where it went.
#[cfg(target_os = "macos")]
fn trash(path: &std::path::Path) -> Result<PathBuf, TrashError> {
    use objc2_foundation::{NSFileManager, NSString, NSURL};
    let url = NSURL::fileURLWithPath(&NSString::from_str(&path.display().to_string()));
    let mut to = None;
    match NSFileManager::defaultManager().trashItemAtURL_resultingItemURL_error(&url, Some(&mut to)) {
        Ok(()) => Ok(to.and_then(|u| u.path()).map(|p| PathBuf::from(p.to_string())).unwrap_or_default()),
        Err(e) => {
            // NSFileWriteNoPermissionError, or a POSIX EPERM
            let (code, domain) = (e.code(), e.domain().to_string());
            if code == 513 || (domain == "NSPOSIXErrorDomain" && code == 1) {
                Err(TrashError::Denied)
            } else {
                Err(TrashError::Other(e.localizedDescription().to_string()))
            }
        }
    }
}

/// `from` moved into `system` (an Applications folder), or into
/// `home`/Applications where that can't be written:
/// 1. copied (ditto keeps the signature, the links and the attributes) to
///    a hidden name beside the destination;
/// 2. an older copy there put in the Trash (`trash`);
/// 3. the new copy renamed into place, or else the older one back;
/// 4. the original put in the Trash too, unless it is on a disk image or a
///    translocated copy, which can't change.
///
/// A failure before step 3 leaves the Applications folder as it was. A
/// refusal by macOS's App Management is `Err("app_management")`; an older
/// copy that isn't the person's to move (another user's, or the system's
/// from an installer package), which App Management's switch wouldn't
/// help with, is `Err("not_yours")`.
#[cfg(target_os = "macos")]
fn move_app(
    from: &std::path::Path,
    system: &std::path::Path,
    home: &std::path::Path,
    trash: &dyn Fn(&std::path::Path) -> Result<PathBuf, TrashError>,
) -> Result<PathBuf, String> {
    let name = from.file_name().ok_or("no name")?.to_owned();
    let system = system.to_path_buf();
    let writable = |d: &std::path::Path| {
        let probe = d.join(format!(".rockwheel-move-{}", std::process::id()));
        let ok = std::fs::write(&probe, b"").is_ok();
        let _ = std::fs::remove_file(&probe);
        ok
    };
    let dir = if writable(&system) {
        system
    } else {
        let mine = home.join("Applications");
        std::fs::create_dir_all(&mine).map_err(|e| e.to_string())?;
        mine
    };
    let dest = dir.join(&name);
    if dest == from {
        return Ok(dest);
    }
    let stem = name.to_string_lossy().trim_end_matches(".app").to_string();
    // the person's own: of the owner of their home folder
    let theirs = |p: &std::path::Path| {
        use std::os::unix::fs::MetadataExt;
        match (std::fs::symlink_metadata(p), std::fs::metadata(home)) {
            (Ok(a), Ok(b)) => a.uid() == b.uid(),
            _ => true,
        }
    };
    let refused = |e: TrashError, what: &std::path::Path| match e {
        TrashError::Denied if !theirs(what) => "not_yours".to_string(),
        TrashError::Denied => "app_management".to_string(),
        TrashError::Other(m) => format!("{}: {m}", what.display()),
    };

    // 1. the copy, beside the destination
    let tmp = dir.join(format!(".{stem}.moving-{}.app", std::process::id()));
    let _ = std::fs::remove_dir_all(&tmp);
    let out = Command::new("/usr/bin/ditto").arg(from).arg(&tmp).output().map_err(|e| e.to_string())?;
    if !out.status.success() {
        let _ = std::fs::remove_dir_all(&tmp);
        let why = String::from_utf8_lossy(&out.stderr).trim().to_string();
        return Err(if why.contains("Operation not permitted") { "app_management".into() } else { format!("copying to {} failed: {why}", dir.display()) });
    }
    // 2. the older copy to the Trash
    let mut trashed = None;
    if dest.exists() {
        match trash(&dest) {
            Ok(to) => trashed = Some(to),
            Err(e) => {
                let _ = std::fs::remove_dir_all(&tmp);
                return Err(refused(e, &dest));
            }
        }
    }
    // 3. into place
    if let Err(e) = std::fs::rename(&tmp, &dest) {
        // the older copy back where it was
        if let Some(t) = trashed.as_ref().filter(|t| !t.as_os_str().is_empty()) {
            let _ = std::fs::rename(t, &dest);
        }
        let _ = std::fs::remove_dir_all(&tmp);
        // EPERM
        return Err(if e.raw_os_error() == Some(1) { "app_management".into() } else { format!("{}: {e}", dest.display()) });
    }
    // 4. the original, when it can go (a move, not a copy)
    let path = from.display().to_string();
    if !path.starts_with("/Volumes/") && !path.contains("/AppTranslocation/") {
        let _ = trash(from);
    }
    Ok(dest)
}

/// The helper with its icon, unless this build's own already runs. Another
/// build's helper (two RockWheels on one computer) is asked to make way.
pub fn start_agent() -> Result<(), String> {
    let dir = data()?;
    let exe = agent_exe().ok_or("the Last.fm helper isn't in this build")?;
    // an install or update going on (Last.fm turned on meanwhile): its hold
    // takes the folder's lock first, and the helper sends after the run
    files::ensure_holds();
    // this build's helper: path, version and the program itself, so an
    // older build at the same path (an update in place, a copy replaced by
    // the Move and still running from the Trash) counts as another
    let mine = files::Helper::of(&exe, false);
    if files::running(&dir) {
        match files::helper(&dir) {
            Some(h) if !h.same(&mine) => {
                files::request_quit(&dir, &h).map_err(|e| e.to_string())?;
                // it looks every 2 s
                for _ in 0..30 {
                    std::thread::sleep(std::time::Duration::from_millis(200));
                    if !files::running(&dir) {
                        break;
                    }
                }
                let _ = files::clear_quit_request(&dir);
                if files::running(&dir) {
                    return Err(format!("another RockWheel's Last.fm helper is running ({}) and didn't end", h.exe));
                }
            }
            _ => return Ok(()),
        }
    }
    #[cfg(target_os = "macos")]
    {
        // as an app of its own, through Launch Services, when it is one
        if let Some(app) = exe.ancestors().nth(3).filter(|p| p.extension().is_some_and(|e| e == "app")) {
            return Command::new("/usr/bin/open").arg("-g").arg(app).status().map(|_| ()).map_err(|e| e.to_string());
        }
    }
    let mut c = command(&exe);
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        // its own: it stays when the window closes
        c.creation_flags(0x0800_0000 | 0x0000_0008 | 0x0000_0200); // NO_WINDOW, DETACHED, NEW_PROCESS_GROUP
    }
    c.stdin(Stdio::null()).stdout(Stdio::null()).stderr(Stdio::null()).spawn().map(|_| ()).map_err(|e| e.to_string())
}

/// When the window opens: the helper again if sending is on and it isn't
/// running though nobody quit it (an update replaced it, it crashed)
pub fn start_if_due() {
    let Ok(dir) = data() else { return };
    if files::settings(&dir).any_enabled() && !files::stopped(&dir) && !misplaced() {
        let _ = start_agent();
    }
}

#[derive(Serialize)]
pub struct LastfmView {
    /// The helper is in this build
    available: bool,
    /// It has a Last.fm API account
    api: bool,
    enabled: bool,
    notify: bool,
    at_login: bool,
    account: Option<String>,
    running: bool,
    /// Quit from its menu
    stopped: bool,
    /// Sending or, after Send Now, looking
    sending: bool,
    /// RockWheel runs from a disk image or outside Applications: Last.fm
    /// can't be turned on from here
    misplaced: bool,
    last: Option<LastSend>,
    /// The computer's time, UTC seconds
    now: i64,
    /// A Mac's: the helper's notifications are on in Options and off in the
    /// system (refused, or the alert style None), as the helper last wrote:
    /// "settings" (System Settings, macOS 13 and later) or "preferences"
    /// (System Preferences, 11 and 12)
    notifications_off: Option<&'static str>,
}

static API: Mutex<Option<bool>> = Mutex::new(None);

fn notifications_off(dir: &std::path::Path, s: &Settings) -> Option<&'static str> {
    if !cfg!(target_os = "macos") || !s.notify || !files::notifications(dir).is_some_and(|n| n.off()) {
        return None;
    }
    Some(if rw_core::report::macos_major().is_some_and(|m| m < 13) { "preferences" } else { "settings" })
}

/// A bundle identifier as macOS writes one: letters, digits, dots and hyphens
fn bundle_id_ok(id: &str) -> bool {
    !id.is_empty() && id.len() <= 255 && id.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'.' || b == b'-')
}

/// The helper's notifications in the system's settings, by a fixed name (the
/// window passes no URL): on macOS 13 and later its own page, by the bundle
/// identifier the helper wrote (the Notifications pane without one); on 11
/// and 12 the Notifications pane of System Preferences
#[tauri::command]
pub fn open_notification_settings() -> Result<(), String> {
    if !cfg!(target_os = "macos") {
        return Err("a Mac's only".into());
    }
    let url = if rw_core::report::macos_major().is_some_and(|m| m < 13) {
        "x-apple.systempreferences:com.apple.preference.notifications".to_string()
    } else {
        let id = data().ok().and_then(|d| files::notifications(&d)).map(|n| n.bundle).filter(|b| bundle_id_ok(b));
        match id {
            Some(id) => format!("x-apple.systempreferences:com.apple.Notifications-Settings.extension?id={id}"),
            None => "x-apple.systempreferences:com.apple.Notifications-Settings.extension".to_string(),
        }
    };
    crate::open_url(&url)
}

#[cfg(test)]
mod notification_tests {
    use super::*;

    #[test]
    fn only_a_bundle_identifier_goes_into_the_url() {
        assert!(bundle_id_ok("io.github.ssarkisy.rockwheel-installer.lastfm"));
        for bad in ["", "io.x?y=1", "io x", "io.x&a", "io.x/../y", "io.x#y", "é.x"] {
            assert!(!bundle_id_ok(bad), "{bad}");
        }
    }
}

#[tauri::command]
pub async fn lastfm_state() -> Result<LastfmView, String> {
    tauri::async_runtime::spawn_blocking(|| {
        let dir = data()?;
        let s = files::settings(&dir);
        let available = agent_exe().is_some();
        let api = {
            let mut cached = API.lock().unwrap();
            if cached.is_none() && available {
                *cached = Some(agent(&["info"]).ok().and_then(|v| v.get("api").and_then(Value::as_bool)).unwrap_or(false));
            }
            cached.unwrap_or(false)
        };
        let at_login = available
            && agent(&["login-item", "status"]).ok().and_then(|v| v.get("on").and_then(Value::as_bool)).unwrap_or(false);
        Ok(LastfmView {
            available,
            api,
            enabled: s.enabled,
            notify: s.notify,
            at_login,
            account: files::account(&dir).map(|a| a.name),
            running: files::running(&dir),
            stopped: files::stopped(&dir),
            sending: files::running(&dir) && files::sending(&dir),
            misplaced: misplaced(),
            last: files::last_send(&dir),
            now: std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_secs() as i64).unwrap_or(0),
            notifications_off: notifications_off(&dir, &s),
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

/// One change to agent.json at a time (the language's texts come on the
/// main thread, the switches on others)
static SETTINGS: Mutex<()> = Mutex::new(());

/// The window's language and its texts for the helper, kept here until
/// Last.fm is first used: a window that never turns it on makes no folder
/// (review r3, R3-E1)
static TEXTS: Mutex<Option<(String, BTreeMap<String, String>)>> = Mutex::new(None);

fn update(f: impl FnOnce(&mut Settings)) -> Result<(), String> {
    let _one = SETTINGS.lock().unwrap_or_else(|e| e.into_inner());
    let dir = data()?;
    let mut s = files::settings(&dir);
    // the texts the window gave before there was a folder
    if let Some((language, texts)) = TEXTS.lock().unwrap_or_else(|e| e.into_inner()).take() {
        s.language = language;
        s.texts = texts;
    }
    f(&mut s);
    files::save_settings(&dir, &s).map_err(|e| e.to_string())
}

/// The switches. Sending on starts the helper and, the first time and
/// whenever it is turned on, its start at login; off ends both (the
/// helper sees the setting and quits).
#[tauri::command]
pub async fn lastfm_set(enabled: Option<bool>, notify: Option<bool>, at_login: Option<bool>) -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(move || {
        if let Some(n) = notify {
            update(|s| s.notify = n)?;
        }
        if let Some(on) = enabled {
            if on && misplaced() {
                return Err("misplaced".into());
            }
            update(|s| s.enabled = on)?;
            let any_on = data().map(|d| files::settings(&d).any_enabled()).unwrap_or(on);
            // turned on with sending; quietly: no System Settings opening
            // unasked where the person turned it off there
            if on {
                let _ = agent(&["login-item", "on", "--quiet"]);
            } else if !any_on {
                let _ = agent(&["login-item", "off"]);
            }
            if on {
                let dir = data()?;
                let _ = files::set_stopped(&dir, false);
                start_agent()?;
                // off and on again quickly: the helper that saw "off" may
                // still have been ending just now
                std::thread::spawn(|| {
                    std::thread::sleep(std::time::Duration::from_secs(3));
                    start_if_due();
                });
            }
        }
        if let Some(on) = at_login {
            agent(&["login-item", if on { "on" } else { "off" }]).map_err(|e| format!("login: {e}"))?;
        }
        Ok(())
    })
    .await
    .map_err(|e| e.to_string())?
}

/// The menu's Quit undone: the helper again
#[tauri::command]
pub async fn lastfm_start() -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(|| {
        if misplaced() {
            return Err("misplaced".into());
        }
        let dir = data()?;
        let _ = files::set_stopped(&dir, false);
        start_agent()
    })
    .await
    .map_err(|e| e.to_string())?
}

/// The helper's texts in the window's language, for its menu and
/// notifications
#[tauri::command]
pub fn lastfm_texts(language: String, texts: BTreeMap<String, String>) -> Result<(), String> {
    let dir = data()?;
    if !dir.is_dir() {
        // nobody has used Last.fm here yet: written with the first change
        *TEXTS.lock().unwrap_or_else(|e| e.into_inner()) = Some((language, texts));
        return Ok(());
    }
    let s = files::settings(&dir);
    if s.language == language && s.texts == texts {
        return Ok(());
    }
    update(|s| {
        s.language = language;
        s.texts = texts;
    })
}

/// Last.fm's page in the browser, until the person allows RockWheel there
/// (or ten minutes pass, or Cancel). The page's address comes as the
/// "lastfm-page" event, for a link in case no browser opened.
#[tauri::command]
pub async fn lastfm_sign_in(app: AppHandle, state: State<'_, SigningIn>) -> Result<String, String> {
    let exe = agent_exe().ok_or("the Last.fm helper isn't in this build")?;
    let mut child = command(&exe)
        .arg("sign-in")
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .spawn()
        .map_err(|e| e.to_string())?;
    let out = child.stdout.take().ok_or("no output")?;
    *state.0.lock().unwrap() = Some(child);
    let last = tauri::async_runtime::spawn_blocking(move || {
        let mut last = None;
        for line in BufReader::new(out).lines().map_while(Result::ok) {
            if let Ok(v) = serde_json::from_str::<Value>(&line) {
                if let Some(url) = v.get("open").and_then(Value::as_str) {
                    let _ = app.emit("lastfm-page", url.to_string());
                }
                last = Some(v);
            }
        }
        last
    })
    .await
    .map_err(|e| e.to_string())?;
    if let Some(mut c) = state.0.lock().unwrap().take() {
        let _ = c.wait();
    }
    match last {
        Some(v) => match (v.get("name").and_then(Value::as_str), v.get("error").and_then(Value::as_str)) {
            (Some(name), _) => Ok(name.to_string()),
            (_, Some(e)) => Err(e.to_string()),
            _ => Err("cancelled".into()),
        },
        None => Err("cancelled".into()),
    }
}

#[tauri::command]
pub fn lastfm_cancel_sign_in(state: State<'_, SigningIn>) {
    if let Some(c) = state.0.lock().unwrap().as_mut() {
        let _ = c.kill();
    }
}

/// Signed out: the session removed from this computer, and sending off
#[tauri::command]
pub async fn lastfm_sign_out() -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(|| {
        agent(&["sign-out"])?;
        update(|s| s.enabled = false)?;
        let still_on = data().map(|d| files::settings(&d).any_enabled()).unwrap_or(false);
        if !still_on {
            let _ = agent(&["login-item", "off"]);
        }
        Ok(())
    })
    .await
    .map_err(|e| e.to_string())?
}

/// "Set Them Aside": a send now of the iPod whose far-ahead plays the sheet
/// showed, settling them without sending
#[tauri::command]
pub async fn lastfm_set_aside(ipod: String) -> Result<Value, String> {
    tauri::async_runtime::spawn_blocking(move || agent(&["send-now", "--discard-ahead", "--ipod", &ipod]))
        .await
        .map_err(|e| e.to_string())?
}

#[tauri::command]
pub fn lastfm_open_page(url: String) -> Result<(), String> {
    if !url.starts_with("https://www.last.fm/") {
        return Err("not Last.fm's page".into());
    }
    crate::open_url(&url)
}

// ------------------------------------------------------------ ListenBrainz

#[derive(Serialize)]
pub struct ListenbrainzView {
    /// ListenBrainz is supported on macOS, Windows (helper) and Linux (in-window)
    available: bool,
    /// Background auto-send helper is available (macOS & Windows)
    auto_send: bool,
    enabled: bool,
    notify: bool,
    at_login: bool,
    account: Option<String>,
    api_url: String,
    running: bool,
    stopped: bool,
    sending: bool,
    misplaced: bool,
    last: Option<LastSend>,
    now: i64,
}

#[tauri::command]
pub async fn listenbrainz_state() -> Result<ListenbrainzView, String> {
    tauri::async_runtime::spawn_blocking(|| {
        let dir = data()?;
        let s = files::settings(&dir);
        let auto_send = agent_exe().is_some();
        let available = auto_send || cfg!(target_os = "linux");
        let at_login = auto_send
            && agent(&["login-item", "status"]).ok().and_then(|v| v.get("on").and_then(Value::as_bool)).unwrap_or(false);
        let acc = files::lb_account(&dir);
        let api_url = acc
            .as_ref()
            .map(|a| a.api_url.as_str())
            .filter(|u| !u.is_empty())
            .or_else(|| (!s.listenbrainz_url.is_empty()).then_some(s.listenbrainz_url.as_str()))
            .unwrap_or(rw_lastfm::listenbrainz::DEFAULT_API_URL)
            .to_string();
        Ok(ListenbrainzView {
            available,
            auto_send,
            enabled: s.listenbrainz_enabled,
            notify: s.notify,
            at_login,
            account: acc.map(|a| a.name),
            api_url,
            running: auto_send && files::running(&dir),
            stopped: auto_send && files::stopped(&dir),
            sending: auto_send && files::running(&dir) && files::sending(&dir),
            misplaced: misplaced(),
            last: files::lb_last_send(&dir),
            now: std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_secs() as i64).unwrap_or(0),
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn listenbrainz_set(
    enabled: Option<bool>,
    api_url: Option<String>,
    notify: Option<bool>,
    at_login: Option<bool>,
) -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(move || {
        if let Some(raw) = api_url {
            let norm = rw_lastfm::listenbrainz::normalize_api_url(&raw)?;
            update(|s| {
                s.listenbrainz_url = if rw_lastfm::listenbrainz::is_official_server(&norm) {
                    String::new()
                } else {
                    norm
                };
            })?;
        }
        if let Some(n) = notify {
            update(|s| s.notify = n)?;
        }
        if let Some(on) = enabled {
            if on && misplaced() {
                return Err("misplaced".into());
            }
            update(|s| s.listenbrainz_enabled = on)?;
            if agent_exe().is_some() {
                let any_on = data().map(|d| files::settings(&d).any_enabled()).unwrap_or(on);
                if on {
                    let _ = agent(&["login-item", "on", "--quiet"]);
                } else if !any_on {
                    let _ = agent(&["login-item", "off"]);
                }
                if on {
                    let dir = data()?;
                    let _ = files::set_stopped(&dir, false);
                    start_agent()?;
                    std::thread::spawn(|| {
                        std::thread::sleep(std::time::Duration::from_secs(3));
                        start_if_due();
                    });
                }
            }
        }
        if let Some(on) = at_login {
            if agent_exe().is_some() {
                agent(&["login-item", if on { "on" } else { "off" }]).map_err(|e| format!("login: {e}"))?;
            }
        }
        Ok(())
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn listenbrainz_sign_in(token: String, api_url: Option<String>) -> Result<LbAccount, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let token = token.trim().to_string();
        if token.is_empty() {
            return Err("enter your ListenBrainz user token".into());
        }
        let norm_url = rw_lastfm::listenbrainz::normalize_api_url(api_url.as_deref().unwrap_or(""))?;
        if let Some(exe) = agent_exe() {
            let mut child = command(&exe)
                .args(["lb-sign-in", "--url", &norm_url])
                .stdin(Stdio::piped())
                .stdout(Stdio::piped())
                .stderr(Stdio::null())
                .spawn()
                .map_err(|e| e.to_string())?;
            if let Some(mut stdin) = child.stdin.take() {
                stdin.write_all(token.as_bytes()).map_err(|e| e.to_string())?;
            }
            let out = child.wait_with_output().map_err(|e| e.to_string())?;
            let text = String::from_utf8_lossy(&out.stdout);
            let last = text.lines().rev().find(|l| !l.trim().is_empty()).ok_or("the helper said nothing")?;
            let v: Value = serde_json::from_str(last).map_err(|e| format!("{e}: {last}"))?;
            if let Some(e) = v.get("error").and_then(Value::as_str) {
                return Err(e.to_string());
            }
            let name = v.get("name").and_then(Value::as_str).ok_or("no account name")?.to_string();
            update(|s| {
                s.listenbrainz_url = if rw_lastfm::listenbrainz::is_official_server(&norm_url) {
                    String::new()
                } else {
                    norm_url.clone()
                };
            })?;
            Ok(LbAccount { name, api_url: norm_url })
        } else {
            let dir = data()?;
            let transport = rw_lastfm::api::UreqTransport::new();
            let client = rw_lastfm::listenbrainz::LbClient::new(&norm_url, &transport)?;
            let name = client.validate_token(&token).map_err(|e| e.to_string())?;
            let session = rw_lastfm::listenbrainz::LbSession {
                name: name.clone(),
                token,
                api_url: norm_url.clone(),
            };
            rw_lastfm::store::lb_system_store().save(&session)?;
            let acc = LbAccount { name, api_url: norm_url.clone() };
            files::save_lb_account(&dir, Some(&acc)).map_err(|e| e.to_string())?;
            update(|s| {
                s.listenbrainz_url = if rw_lastfm::listenbrainz::is_official_server(&norm_url) {
                    String::new()
                } else {
                    norm_url
                };
            })?;
            Ok(acc)
        }
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn listenbrainz_sign_out() -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(|| {
        if agent_exe().is_some() {
            agent(&["lb-sign-out"])?;
        } else {
            let dir = data()?;
            rw_lastfm::store::lb_system_store().clear()?;
            files::save_lb_account(&dir, None).map_err(|e| e.to_string())?;
        }
        update(|s| s.listenbrainz_enabled = false)?;
        if agent_exe().is_some() {
            let still_on = data().map(|d| files::settings(&d).any_enabled()).unwrap_or(false);
            if !still_on {
                let _ = agent(&["login-item", "off"]);
            }
        }
        Ok(())
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn listenbrainz_send_now(discard_ahead: Option<bool>, ipod: Option<String>) -> Result<Value, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let discard = discard_ahead.unwrap_or(false);
        if agent_exe().is_some() {
            match (discard, ipod.as_deref()) {
                (true, Some(name)) => agent(&["lb-send-now", "--discard-ahead", "--ipod", name]),
                _ => agent(&["lb-send-now"]),
            }
        } else {
            let dir = data()?;
            let ipods: Vec<_> = rw_agent::work::connected()
                .into_iter()
                .filter(|i| ipod.as_deref().is_none_or(|n| i.name == n))
                .collect();
            if ipods.is_empty() {
                return Ok(json!({ "ipod": false }));
            }
            let mut out = Vec::new();
            for target in &ipods {
                match rw_agent::work::send_listenbrainz_one(target, &dir, discard) {
                    rw_agent::work::Sent::Busy => return Ok(json!({ "busy": true })),
                    rw_agent::work::Sent::Done(l) => {
                        files::save_lb_last_send(&dir, &l).map_err(|e| e.to_string())?;
                        out.push(l);
                    }
                }
            }
            Ok(json!({ "ipod": true, "sent": out }))
        }
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn listenbrainz_import_history(app: AppHandle) -> Result<Value, String> {
    tauri::async_runtime::spawn_blocking(move || {
        if let Some(exe) = agent_exe() {
            let mut child = command(&exe)
                .arg("lb-import")
                .stdin(Stdio::null())
                .stdout(Stdio::piped())
                .stderr(Stdio::null())
                .spawn()
                .map_err(|e| e.to_string())?;
            let out = child.stdout.take().ok_or("no output")?;
            let mut last = None;
            for line in BufReader::new(out).lines().map_while(Result::ok) {
                if let Ok(v) = serde_json::from_str::<Value>(&line) {
                    if let Some(n) = v.get("fetched").and_then(Value::as_u64) {
                        let _ = app.emit("listenbrainz-import", n);
                    } else {
                        last = Some(v);
                    }
                }
            }
            let _ = child.wait();
            let v = last.ok_or("the helper said nothing")?;
            if let Some(e) = v.get("error").and_then(Value::as_str) {
                return Err(e.to_string());
            }
            Ok(v)
        } else {
            let dir = data()?;
            let _lock = match rw_lastfm::fsutil::RunLock::acquire(&dir) {
                Ok(l) => l,
                Err(e) if e.kind() == std::io::ErrorKind::WouldBlock => return Ok(json!({ "busy": true })),
                Err(e) => return Err(format!("{}: {e}", dir.display())),
            };
            let ipods = rw_agent::work::connected();
            let Some(ipod) = ipods.first() else {
                return Ok(json!({ "ipod": false }));
            };
            let session = rw_lastfm::store::lb_system_store().load()?.ok_or("not signed in to ListenBrainz")?;
            let transport = rw_lastfm::api::UreqTransport::new();
            let client = rw_lastfm::listenbrainz::LbClient::new(&session.api_url, &transport)?;
            let zone = rw_lastfm::time::system_zone();
            let r = rw_lastfm::listenbrainz::import_history_to_ipod(
                &client,
                &session,
                &ipod.volume,
                zone.as_ref().ok(),
                rw_lastfm::send::Retry::default(),
                &std::thread::sleep,
                &|n| {
                    let _ = app.emit("listenbrainz-import", n as u64);
                },
            )?;
            Ok(json!({
                "ipod": true,
                "name": ipod.name,
                "imported": r.imported,
                "tracks": r.tracks,
                "before_2000": r.before_2000,
            }))
        }
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub fn listenbrainz_open_settings(api_url: Option<String>) -> Result<(), String> {
    let url = rw_lastfm::listenbrainz::settings_page_url(api_url.as_deref().unwrap_or(""));
    crate::open_url(&url)
}

#[cfg(all(test, target_os = "macos"))]
mod tests {
    use super::*;

    fn scratch(name: &str) -> PathBuf {
        let d = std::env::temp_dir().join(format!("rw-move-test-{}-{name}", std::process::id()));
        let _ = std::fs::remove_dir_all(&d);
        std::fs::create_dir_all(&d).unwrap();
        d
    }

    fn app_at(dir: &std::path::Path, marker: &str) -> PathBuf {
        let a = dir.join("RockWheel.app");
        std::fs::create_dir_all(a.join("Contents/MacOS")).unwrap();
        std::fs::write(a.join("Contents/MacOS/RockWheel"), marker).unwrap();
        a
    }

    /// The tests' Trash: a folder in the scratch space, never the person's
    fn fake_trash(dir: PathBuf) -> impl Fn(&std::path::Path) -> Result<PathBuf, TrashError> {
        move |p: &std::path::Path| {
            std::fs::create_dir_all(&dir).unwrap();
            let n = std::fs::read_dir(&dir).unwrap().count();
            let to = dir.join(format!("{n} {}", p.file_name().unwrap().to_string_lossy()));
            std::fs::rename(p, &to).map_err(|e| TrashError::Other(e.to_string()))?;
            Ok(to)
        }
    }

    #[test]
    fn moves_into_applications_and_trashes_an_older_copy() {
        let d = scratch("move");
        let from = app_at(&d.join("dmg"), "new");
        let apps = d.join("Applications");
        let older = app_at(&apps, "old");
        let home = d.join("home");
        let dest = move_app(&from, &apps, &home, &fake_trash(home.join(".Trash"))).unwrap();
        assert_eq!(dest, older);
        assert_eq!(std::fs::read_to_string(dest.join("Contents/MacOS/RockWheel")).unwrap(), "new");
        let trashed: Vec<_> = std::fs::read_dir(home.join(".Trash")).unwrap().collect();
        assert_eq!(trashed.len(), 2, "the older copy and the original are in the Trash");
        assert!(!from.exists(), "moved, not copied: the original doesn't offer the Move again");
        let left: Vec<String> =
            std::fs::read_dir(&apps).unwrap().map(|e| e.unwrap().file_name().to_string_lossy().into_owned()).collect();
        assert_eq!(left, ["RockWheel.app"], "no temporary copy left behind");
    }

    /// Review r2, R2-2: a copy that fails leaves the Applications folder as
    /// it was, the older copy in place
    #[test]
    fn a_failed_copy_leaves_the_older_one() {
        let d = scratch("move-fail");
        let apps = d.join("Applications");
        let older = app_at(&apps, "old");
        let home = d.join("home");
        let missing = d.join("gone/RockWheel.app");
        assert!(move_app(&missing, &apps, &home, &fake_trash(home.join(".Trash"))).is_err());
        assert_eq!(std::fs::read_to_string(older.join("Contents/MacOS/RockWheel")).unwrap(), "old");
        let left: Vec<String> =
            std::fs::read_dir(&apps).unwrap().map(|e| e.unwrap().file_name().to_string_lossy().into_owned()).collect();
        assert_eq!(left, ["RockWheel.app"]);
        assert!(!home.join(".Trash").exists() || std::fs::read_dir(home.join(".Trash")).unwrap().next().is_none());
    }

    /// Review r3, R3-1: App Management refusing the older copy's trashing
    /// leaves the Applications folder as it was, and says so
    #[test]
    fn an_app_management_refusal_changes_nothing() {
        let d = scratch("move-denied");
        let from = app_at(&d.join("dmg"), "new");
        let apps = d.join("Applications");
        let older = app_at(&apps, "old");
        let home = d.join("home");
        let denied = |_: &std::path::Path| -> Result<PathBuf, TrashError> { Err(TrashError::Denied) };
        assert_eq!(move_app(&from, &apps, &home, &denied).unwrap_err(), "app_management");
        assert_eq!(std::fs::read_to_string(older.join("Contents/MacOS/RockWheel")).unwrap(), "old");
        let left: Vec<String> =
            std::fs::read_dir(&apps).unwrap().map(|e| e.unwrap().file_name().to_string_lossy().into_owned()).collect();
        assert_eq!(left, ["RockWheel.app"], "no hidden copy left behind");
    }

    /// Review r4, R4-1: an older copy of another owner (here: of the "home"
    /// given, root's) refused is told apart from App Management's refusal
    #[test]
    fn a_refused_copy_of_another_owner_is_not_app_management() {
        let d = scratch("move-not-yours");
        let from = app_at(&d.join("dmg"), "new");
        let apps = d.join("Applications");
        let older = app_at(&apps, "old");
        let denied = |_: &std::path::Path| -> Result<PathBuf, TrashError> { Err(TrashError::Denied) };
        assert_eq!(move_app(&from, &apps, std::path::Path::new("/"), &denied).unwrap_err(), "not_yours");
        assert_eq!(std::fs::read_to_string(older.join("Contents/MacOS/RockWheel")).unwrap(), "old");
    }

    #[test]
    fn moves_into_the_home_applications_when_the_system_one_is_read_only() {
        let d = scratch("move-home");
        let from = app_at(&d.join("dl"), "new");
        let home = d.join("home");
        let dest = move_app(&from, &d.join("no-such/Applications"), &home, &fake_trash(home.join(".Trash"))).unwrap();
        assert_eq!(dest, home.join("Applications/RockWheel.app"));
        assert!(dest.join("Contents/MacOS/RockWheel").is_file());
    }
}
