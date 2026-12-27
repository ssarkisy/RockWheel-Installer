//! rw-lastfm-agent: RockWheel's Last.fm helper.
//!
//!     rw-lastfm-agent                      the icon and its menu (started at login,
//!                                          or by the window); one per user
//!     rw-lastfm-agent sign-in              Last.fm's page in the browser, then the
//!                                          session saved; prints JSON lines
//!     rw-lastfm-agent sign-out
//!     rw-lastfm-agent login-item on [--quiet] | off | status
//!     rw-lastfm-agent send-now [--discard-ahead --ipod <name>]
//!     rw-lastfm-agent info                 {"api": <has an API account>, "version": …}
//!
//! The window runs the commands; their last stdout line is a JSON answer.
//! Everything that uses the session runs in this program, which is the one
//! the Keychain item belongs to.

// No console window when it starts at login; the window's commands get
// their output through pipes all the same
#![cfg_attr(windows, windows_subsystem = "windows")]

use rw_agent::files::{self, Account, Alive, LbAccount};
use rw_agent::texts::{Day, When};
use rw_agent::{login, work};
use rw_lastfm::api::{ApiConfig, Client, UreqTransport};
use rw_lastfm::listenbrainz::{self, LbClient, LbSession, DEFAULT_API_URL};
use rw_lastfm::send::Retry;
use rw_lastfm::store::{lb_system_store, system_store};
use rw_lastfm::time::system_zone;
use serde_json::json;
use std::io::Read;
use std::path::PathBuf;
use std::process::ExitCode;
use std::time::Duration;

#[cfg(target_os = "macos")]
#[path = "../ui_mac.rs"]
mod ui;
#[cfg(windows)]
#[path = "../ui_windows.rs"]
mod ui;

fn main() -> ExitCode {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let a: Vec<&str> = args.iter().map(String::as_str).collect();
    let res = match a.as_slice() {
        [] => return helper(),
        ["sign-in"] => sign_in(),
        ["sign-out"] => sign_out(),
        ["login-item", "status"] => login::status().map(|on| json!({ "on": on })),
        // the window's switch: where the system needs the person's approval,
        // its settings open; with --quiet (turning sending on) they don't
        ["login-item", "on"] => login::set(true, true).and_then(|()| login::status()).map(|on| json!({ "on": on })),
        ["login-item", "on", "--quiet"] => login::set(true, false).and_then(|()| login::status()).map(|on| json!({ "on": on })),
        ["login-item", "off"] => login::set(false, false).and_then(|()| login::status()).map(|on| json!({ "on": on })),
        ["send-now"] => send_now(false, None),
        ["send-now", "--discard-ahead", "--ipod", name] => send_now(true, Some(name)),
        ["lb-sign-in"] => lb_sign_in(DEFAULT_API_URL),
        ["lb-sign-in", "--url", url] => lb_sign_in(url),
        ["lb-sign-out"] => lb_sign_out(),
        ["lb-send-now"] => lb_send_now(false, None),
        ["lb-send-now", "--discard-ahead", "--ipod", name] => lb_send_now(true, Some(name)),
        ["lb-import"] => lb_import(None),
        ["lb-import", "--ipod", name] => lb_import(Some(name)),
        ["info"] => Ok(json!({ "api": ApiConfig::from_env().is_ok(), "version": env!("CARGO_PKG_VERSION") })),
        _ => {
            eprintln!(
                "usage: rw-lastfm-agent [sign-in | sign-out | lb-sign-in [--url <server>] | lb-sign-out | lb-send-now | lb-import [--ipod <name>] | login-item on [--quiet]|off|status | send-now [--discard-ahead --ipod <name>] | info]"
            );
            return ExitCode::from(2);
        }
    };
    match res {
        Ok(v) => {
            println!("{v}");
            ExitCode::SUCCESS
        }
        Err(e) => {
            println!("{}", json!({ "error": e }));
            ExitCode::from(1)
        }
    }
}

fn data() -> Result<PathBuf, String> {
    files::data_dir().ok_or_else(|| "no data folder for this user".to_string())
}

fn sign_in() -> Result<serde_json::Value, String> {
    let dir = data()?;
    let cfg = ApiConfig::from_env()?;
    let transport = UreqTransport::new();
    let client = Client::new(&cfg, &transport);
    let token = client.get_token().map_err(|e| e.to_string())?;
    let url = cfg.auth_page(&token);
    // the window shows the link too, in case no browser opens
    println!("{}", json!({ "open": url }));
    open(&url);
    let session = client.wait_for_session(&token, Duration::from_secs(3), Duration::from_secs(10 * 60), &std::thread::sleep)?;
    system_store().save(&session)?;
    files::save_account(&dir, Some(&Account { name: session.name.clone() })).map_err(|e| e.to_string())?;
    Ok(json!({ "name": session.name }))
}

fn sign_out() -> Result<serde_json::Value, String> {
    let dir = data()?;
    system_store().clear()?;
    files::save_account(&dir, None).map_err(|e| e.to_string())?;
    Ok(json!({ "signed_out": true }))
}

/// Reads the ListenBrainz user token from stdin (so it never appears in process
/// argument lists), validates it against `/1/validate-token`, and stores it in
/// Keychain / Credential Manager.
fn lb_sign_in(raw_url: &str) -> Result<serde_json::Value, String> {
    let dir = data()?;
    let mut token = String::new();
    std::io::stdin()
        .take(4096)
        .read_to_string(&mut token)
        .map_err(|e| format!("reading token: {e}"))?;
    let token = token.trim();
    if token.is_empty() {
        return Err("enter your ListenBrainz user token".into());
    }
    let api_url = listenbrainz::normalize_api_url(raw_url)?;
    let transport = UreqTransport::new();
    let client = LbClient::new(&api_url, &transport)?;
    let name = client.validate_token(token).map_err(|e| e.to_string())?;
    let session = LbSession { name: name.clone(), token: token.to_string(), api_url: api_url.clone() };
    lb_system_store().save(&session)?;
    files::save_lb_account(&dir, Some(&LbAccount { name: name.clone(), api_url: api_url.clone() }))
        .map_err(|e| e.to_string())?;
    Ok(json!({ "name": name, "api_url": api_url }))
}

fn lb_sign_out() -> Result<serde_json::Value, String> {
    let dir = data()?;
    lb_system_store().clear()?;
    files::save_lb_account(&dir, None).map_err(|e| e.to_string())?;
    Ok(json!({ "signed_out": true }))
}

fn lb_send_now(discard_ahead: bool, only: Option<&str>) -> Result<serde_json::Value, String> {
    let dir = data()?;
    let ipods: Vec<work::Ipod> = work::connected().into_iter().filter(|i| only.is_none_or(|n| i.name == n)).collect();
    if ipods.is_empty() {
        return Ok(json!({ "ipod": false }));
    }
    let mut out = Vec::new();
    for ipod in &ipods {
        match work::send_listenbrainz_one(ipod, &dir, discard_ahead) {
            work::Sent::Busy => return Ok(json!({ "busy": true })),
            work::Sent::Done(l) => {
                files::save_lb_last_send(&dir, &l).map_err(|e| e.to_string())?;
                out.push(l);
            }
        }
    }
    Ok(json!({ "ipod": true, "sent": out }))
}

fn lb_import(only: Option<&str>) -> Result<serde_json::Value, String> {
    let dir = data()?;
    let _lock = match rw_lastfm::fsutil::RunLock::acquire(&dir) {
        Ok(l) => l,
        Err(e) if e.kind() == std::io::ErrorKind::WouldBlock => return Ok(json!({ "busy": true })),
        Err(e) => return Err(format!("{}: {e}", dir.display())),
    };
    let ipods: Vec<work::Ipod> = work::connected().into_iter().filter(|i| only.is_none_or(|n| i.name == n)).collect();
    if ipods.is_empty() {
        return Ok(json!({ "ipod": false }));
    }
    let session = lb_system_store().load()?.ok_or("not signed in to ListenBrainz")?;
    let transport = UreqTransport::new();
    let client = LbClient::new(&session.api_url, &transport)?;
    let zone = system_zone();
    let ipod = &ipods[0];
    let r = listenbrainz::import_history_to_ipod(
        &client,
        &session,
        &ipod.volume,
        zone.as_ref().ok(),
        Retry::default(),
        &std::thread::sleep,
        &|fetched| {
            println!("{}", json!({ "fetched": fetched }));
        },
    )?;
    files::log(
        &dir,
        &format!(
            "listenbrainz import -> {}: {} listens, {} tracks ({} before 2000)",
            ipod.name, r.imported, r.tracks, r.before_2000
        ),
    );
    Ok(json!({
        "ipod": true,
        "name": ipod.name,
        "imported": r.imported,
        "tracks": r.tracks,
        "before_2000": r.before_2000,
    }))
}

/// The connected RockWheel iPods' logs, now. The window's "Set Them Aside"
/// names the iPod whose plays it showed: only that one is sent, so no
/// other iPod's plays are set aside unseen.
fn send_now(discard_ahead: bool, only: Option<&str>) -> Result<serde_json::Value, String> {
    let dir = data()?;
    let ipods: Vec<work::Ipod> = work::connected().into_iter().filter(|i| only.is_none_or(|n| i.name == n)).collect();
    if ipods.is_empty() {
        return Ok(json!({ "ipod": false }));
    }
    let mut out = Vec::new();
    for ipod in &ipods {
        match work::send_one(ipod, &dir, discard_ahead) {
            work::Sent::Busy => return Ok(json!({ "busy": true })),
            work::Sent::Done(l) => {
                let s = files::settings(&dir);
                if s.enabled || !s.listenbrainz_enabled {
                    files::save_last_send(&dir, &l).map_err(|e| e.to_string())?;
                }
                out.push(l);
            }
        }
    }
    Ok(json!({ "ipod": true, "sent": out }))
}

/// A link or a file in the system's own way
pub fn open(target: &str) {
    #[cfg(target_os = "macos")]
    let _ = std::process::Command::new("/usr/bin/open").arg(target).status();
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        // CREATE_NO_WINDOW: no console flashes up
        let _ = std::process::Command::new("rundll32").args(["url.dll,FileProtocolHandler", target]).creation_flags(0x0800_0000).status();
    }
    #[cfg(not(any(target_os = "macos", windows)))]
    let _ = target;
}

/// The icon: one per user, only while sending is on
fn helper() -> ExitCode {
    let Ok(dir) = data() else { return ExitCode::from(1) };
    // the window's "is it running?" holds the lock for an instant: a few
    // tries before another helper counts as running
    let mut alive = None;
    for _ in 0..5 {
        match Alive::take(&dir) {
            Ok(Some(a)) => {
                alive = Some(a);
                break;
            }
            Ok(None) => std::thread::sleep(Duration::from_millis(200)),
            Err(_) => return ExitCode::from(1),
        }
    }
    // another helper runs: nothing to do
    let Some(alive) = alive else { return ExitCode::SUCCESS };
    if !files::settings(&dir).any_enabled() {
        return ExitCode::SUCCESS;
    }
    let _ = files::set_stopped(&dir, false);
    // a helper that ended mid-send left its marker (review r2, R2-3)
    let _ = files::set_sending(&dir, false);
    let api = ApiConfig::from_env().is_ok();
    if let Ok(exe) = std::env::current_exe() {
        let me = files::Helper::of(&exe, api);
        files::log(&dir, &format!("the helper starts: {}, version {}, build {}, API account {api}", me.exe, me.version, me.build));
        let _ = files::save_helper(&dir, &me);
    }
    // a LaunchAgent left from macOS 11 or 12, now a login item
    login::migrate();
    #[cfg(any(target_os = "macos", windows))]
    {
        ui::run(dir, alive);
    }
    #[cfg(not(any(target_os = "macos", windows)))]
    drop(alive);
    ExitCode::SUCCESS
}

/// Which day `at` falls on in the computer's zone, and its local time
pub fn day_of(at: i64, now: i64) -> (Day, Option<jiff::civil::DateTime>) {
    let Ok(tz) = rw_lastfm::time::system_zone() else { return (Day::Earlier, None) };
    let local = |t: i64| jiff::Timestamp::from_second(t).ok().map(|ts| ts.to_zoned(tz.clone()).datetime());
    let (Some(a), Some(n)) = (local(at), local(now)) else { return (Day::Earlier, None) };
    let day = if a.date() == n.date() {
        Day::Today
    } else if n.date().yesterday().ok() == Some(a.date()) {
        Day::Yesterday
    } else {
        Day::Earlier
    };
    (day, Some(a))
}

/// A time without its seconds and a date, when the system can't write them
pub fn plain_when(day: Day, dt: Option<jiff::civil::DateTime>) -> When {
    match dt {
        Some(d) => When { day, time: format!("{:02}:{:02}", d.hour(), d.minute()), date: format!("{}", d.date()) },
        None => When { day, time: String::new(), date: String::new() },
    }
}

/// What a click on the menu's items does (the Mac's menu compares the
/// items themselves)
#[cfg(windows)]
pub enum Action {
    SendNow,
    Open,
    AtLogin,
    Quit,
}

/// The window, started from the helper: the app that contains it on a Mac,
/// RockWheel.exe beside it on Windows
pub fn open_window() {
    #[cfg_attr(not(any(target_os = "macos", windows)), allow(unused_variables))]
    let Ok(exe) = std::env::current_exe() else { return };
    #[cfg(target_os = "macos")]
    {
        // RockWheel.app/Contents/Library/LoginItems/RockWheel Last.fm.app/Contents/MacOS/rw-lastfm-agent
        let app = exe.ancestors().nth(7).filter(|p| p.extension().is_some_and(|e| e == "app"));
        match app {
            Some(a) => open(&a.display().to_string()),
            None => {
                let _ = std::process::Command::new("/usr/bin/open").args(["-b", rw_lastfm::APP_ID]).status();
            }
        }
    }
    #[cfg(windows)]
    {
        use windows_sys::Win32::UI::WindowsAndMessaging::{IsIconic, SetForegroundWindow, ShowWindow, SW_RESTORE};
        let Some(dir) = exe.parent() else { return };
        let main = dir.join("RockWheel.exe");
        // an open window comes to the front: a second RockWheel.exe would be
        // a second installer
        if let Some(w) = window_of(&main) {
            // SAFETY: a window handle just found
            unsafe {
                if IsIconic(w) != 0 {
                    ShowWindow(w, SW_RESTORE);
                }
                SetForegroundWindow(w);
            }
            return;
        }
        let _ = std::process::Command::new(main).spawn();
    }
}

/// A visible top-level window of the program at `exe`: RockWheel's own,
/// found by its process, not by a title a folder's window may share
#[cfg(windows)]
fn window_of(exe: &std::path::Path) -> Option<windows_sys::Win32::Foundation::HWND> {
    use windows_sys::Win32::Foundation::{CloseHandle, HWND, LPARAM};
    use windows_sys::Win32::System::Threading::{OpenProcess, QueryFullProcessImageNameW, PROCESS_QUERY_LIMITED_INFORMATION};
    use windows_sys::Win32::UI::WindowsAndMessaging::{EnumWindows, GetWindow, GetWindowThreadProcessId, IsWindowVisible, GW_OWNER};
    struct Search {
        want: String,
        found: HWND,
    }
    unsafe extern "system" fn each(w: HWND, lp: LPARAM) -> i32 {
        // SAFETY: lp is the Search below, alive for the whole enumeration
        let s = unsafe { &mut *(lp as *mut Search) };
        // SAFETY: a window handle the enumeration gives
        if unsafe { IsWindowVisible(w) } == 0 || !unsafe { GetWindow(w, GW_OWNER) }.is_null() {
            return 1;
        }
        let mut pid = 0u32;
        // SAFETY: as above, with an out-parameter
        unsafe { GetWindowThreadProcessId(w, &mut pid) };
        // SAFETY: opened for its name only, closed below
        let h = unsafe { OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, 0, pid) };
        if h.is_null() {
            return 1;
        }
        let mut buf = [0u16; 1024];
        let mut len = buf.len() as u32;
        // SAFETY: a valid handle and buffer
        let ok = unsafe { QueryFullProcessImageNameW(h, 0, buf.as_mut_ptr(), &mut len) };
        // SAFETY: the handle opened above
        unsafe { CloseHandle(h) };
        if ok != 0 && String::from_utf16_lossy(&buf[..len as usize]).eq_ignore_ascii_case(&s.want) {
            s.found = w;
            return 0;
        }
        1
    }
    let mut s = Search { want: exe.display().to_string(), found: std::ptr::null_mut() };
    // SAFETY: the callback reads `s` only during this call
    unsafe { EnumWindows(Some(each), &mut s as *mut Search as LPARAM) };
    (!s.found.is_null()).then_some(s.found)
}
