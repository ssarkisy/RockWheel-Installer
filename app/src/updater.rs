//! The app's own updates, by Tauri's updater (tauri-plugin-updater).
//!
//! When the window opens it asks once, after the latest release, and again
//! when Try Again asks for that release once more: the
//! updater reads `latest.json` on RockWheel's latest release
//! (tauri.conf.json's `plugins.updater.endpoints`), and offers its version
//! only when it is newer than this app's (the plugin's own comparison:
//! never the same version again, never an older one). Offline, or any other
//! failure, says nothing. Update downloads the package, checks its minisign
//! signature against the public key built in (`plugins.updater.pubkey`;
//! the signature must name the version latest.json does:
//! `requireSignedVersion`), installs it and starts the app again (the check
//! within a minute, the download within half an hour): on a Mac the new
//! RockWheel.app takes the old one's place (macOS asks for an
//! administrator's password when the folder it is in can't be written by
//! this user); on Windows the
//! setup runs, with UAC, and the app ends; on Linux the new AppImage takes
//! the place of the one the app runs from (`$APPIMAGE`), in its folder. Nothing is installed while an
//! install, the covers, playlist folders or an eject has the iPod: Update
//! takes their slot. A failure leaves this app as it was.
//!
//! A test build (`test-release-source`, never a release) asks the served
//! folder instead, `<base>/releases/latest/download/latest.json`, over http
//! (app/tauri.test.json allows it), and checks the signature against
//! RW_UPDATER_TEST_PUBKEY as it was when the build was made. `cargo xtask
//! build`, the release path, refuses all three.

use crate::{BringingFolders, Running};
use serde::Serialize;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};
use tauri::{AppHandle, Emitter, State};
use tauri_plugin_updater::{Update, UpdaterExt};

/// The update the launch's check found, until it is installed
#[derive(Default)]
pub struct Found(Mutex<Option<Update>>);

#[derive(Serialize)]
pub struct AppUpdate {
    version: String,
}

/// What the window shows while an update installs: "app-update" events
#[derive(Clone, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
enum Event {
    Progress { done: u64, total: Option<u64> },
    Installing,
}

/// The served folder's latest.json, for a test build
#[cfg(feature = "test-release-source")]
fn test_endpoint() -> String {
    let base = match crate::origin() {
        rw_core::release::Origin::Local(base) => base,
        rw_core::release::Origin::GitHub(repo) => format!("https://github.com/{repo}"),
    };
    format!("{base}/releases/latest/download/latest.json")
}

/// The longest the check may take (latest.json, a few hundred bytes)
const CHECK_TIMEOUT: Duration = Duration::from_secs(60);
/// The longest the download may take, the whole request: a slow line still
/// finishes, a stalled one ends, the iPod's slot is free again, and Update
/// can be tried again. (The builder's timeout is the check's only: the
/// plugin's Update takes its own.)
const DOWNLOAD_TIMEOUT: Duration = Duration::from_secs(30 * 60);

fn updater(app: &AppHandle) -> Result<tauri_plugin_updater::Updater, String> {
    let b = app.updater_builder().timeout(CHECK_TIMEOUT);
    #[cfg(feature = "test-release-source")]
    let b = {
        let url: tauri::Url = test_endpoint().parse().map_err(|e| format!("{e}"))?;
        let b = b.endpoints(vec![url]).map_err(|e| e.to_string())?;
        match option_env!("RW_UPDATER_TEST_PUBKEY") {
            Some(k) => b.pubkey(k),
            None => b,
        }
    };
    b.build().map_err(|e| e.to_string())
}

/// A place a Mac app can't replace itself in: a disk image (under
/// /Volumes) or macOS's read-only copy of an app opened from Downloads
/// (App Translocation)
pub fn unreplaceable(exe: &str) -> bool {
    exe.starts_with("/Volumes/") || exe.contains("/AppTranslocation/")
}

/// At launch: the newer app, if there is one. Never an error: offline, a
/// failure or nothing newer is None.
#[tauri::command]
pub async fn app_update_check(app: AppHandle, found: State<'_, Found>) -> Result<Option<AppUpdate>, ()> {
    let Ok(u) = updater(&app) else { return Ok(None) };
    match u.check().await {
        Ok(Some(update)) => {
            let version = update.version.clone();
            *found.0.lock().unwrap_or_else(|p| p.into_inner()) = Some(update);
            Ok(Some(AppUpdate { version }))
        }
        _ => Ok(None),
    }
}

/// Update: downloads, checks, installs, and starts the app again. Refused
/// while something has the iPod ("busy"), or where a Mac app can't be
/// replaced ("move_first"); any other failure is its error, and the app
/// stays as it was.
#[tauri::command]
pub async fn app_update_install(
    app: AppHandle,
    found: State<'_, Found>,
    running: State<'_, Running>,
    bringing: State<'_, BringingFolders>,
) -> Result<(), String> {
    if cfg!(target_os = "macos") && std::env::current_exe().is_ok_and(|e| unreplaceable(&e.to_string_lossy())) {
        return Err("move_first".into());
    }
    {
        let mut r = running.0.lock().unwrap_or_else(|p| p.into_inner());
        if r.is_some() || bringing.0.load(Ordering::SeqCst) {
            return Err("busy".into());
        }
        *r = Some(Arc::new(AtomicBool::new(false)));
    }
    let update = found.0.lock().unwrap_or_else(|p| p.into_inner()).take();
    let res = match update {
        None => Err("no update was found".to_string()),
        Some(mut update) => {
            update.timeout = Some(DOWNLOAD_TIMEOUT);
            let mut done = 0u64;
            let mut last = Instant::now() - Duration::from_secs(1);
            let progress = app.clone();
            let installing = app.clone();
            let r = update
                .download_and_install(
                    |n, total| {
                        done += n as u64;
                        if last.elapsed() >= Duration::from_millis(100) {
                            last = Instant::now();
                            let _ = progress.emit("app-update", Event::Progress { done, total });
                        }
                    },
                    move || {
                        let _ = installing.emit("app-update", Event::Installing);
                    },
                )
                .await
                .map_err(|e| e.to_string());
            if r.is_err() {
                // the same update may be tried again
                *found.0.lock().unwrap_or_else(|p| p.into_inner()) = Some(update);
            }
            r
        }
    };
    match res {
        // the new app (on Windows the setup has taken over already)
        Ok(()) => app.restart(),
        Err(e) => {
            *running.0.lock().unwrap_or_else(|p| p.into_inner()) = None;
            Err(e)
        }
    }
}

/// A test build's end-to-end check of the update (README, Updates): with
/// RW_TEST_AUTO_UPDATE naming a log file, the app keeps out of sight (built
/// for the check without a window, it runs no page at all), leaves the
/// Last.fm helper alone (its folder is every build's), checks, installs
/// and starts again, then the new one checks and quits; each step a line of
/// the log. Never in a release: the feature isn't there.
#[cfg(feature = "test-release-source")]
pub fn test_auto_update(app: &AppHandle) {
    use std::io::Write;
    use tauri::Manager;
    let Some(log) = std::env::var_os("RW_TEST_AUTO_UPDATE") else { return };
    crate::HELPER_STARTED.store(true, Ordering::SeqCst);
    // out of the way: no Dock icon or menu bar, the window (if the build
    // has one) hidden
    #[cfg(target_os = "macos")]
    let _ = app.set_activation_policy(tauri::ActivationPolicy::Accessory);
    if let Some(w) = app.get_webview_window("main") {
        let _ = w.hide();
    }
    let app = app.clone();
    tauri::async_runtime::spawn(async move {
        let me = app.package_info().version.to_string();
        let say = |line: String| {
            if let Ok(mut f) = std::fs::OpenOptions::new().create(true).append(true).open(&log) {
                let _ = writeln!(f, "{me} (pid {}): {line}", std::process::id());
            }
        };
        let u = match updater(&app) {
            Ok(u) => u,
            Err(e) => {
                say(format!("no updater: {e}"));
                return app.exit(1);
            }
        };
        match u.check().await {
            Ok(Some(mut update)) => {
                update.timeout = Some(DOWNLOAD_TIMEOUT);
                say(format!("found {} at {}", update.version, update.download_url));
                match update.download_and_install(|_, _| {}, || {}).await {
                    Ok(()) => {
                        say("installed; starting again".into());
                        app.restart()
                    }
                    Err(e) => {
                        say(format!("didn't install: {e}"));
                        app.exit(1)
                    }
                }
            }
            Ok(None) => {
                say("nothing newer".into());
                app.exit(0)
            }
            Err(e) => {
                say(format!("check failed: {e}"));
                app.exit(1)
            }
        }
    });
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn places_a_mac_app_cant_replace_itself_in() {
        assert!(unreplaceable("/Volumes/RockWheel/RockWheel.app/Contents/MacOS/RockWheel"));
        assert!(unreplaceable("/private/var/folders/x/T/AppTranslocation/1234/d/RockWheel.app/Contents/MacOS/RockWheel"));
        assert!(!unreplaceable("/Applications/RockWheel.app/Contents/MacOS/RockWheel"));
        assert!(!unreplaceable("/Users/a/Applications/RockWheel.app/Contents/MacOS/RockWheel"));
        assert!(!unreplaceable("/Users/a/Downloads/RockWheel.app/Contents/MacOS/RockWheel"));
    }

    /// latest.json as `cargo xtask latest-json` writes it is what the
    /// plugin reads: each platform's file and signature, and a version it
    /// compares with the app's (only a newer one is offered). Its version
    /// is one no release of the app reaches, so that it stays newer than
    /// the app's own after each version bump.
    #[test]
    fn latest_json_as_the_release_carries_it() {
        let json = r#"{
  "version": "99.0.0",
  "notes": "",
  "pub_date": "2026-11-19T00:40:09Z",
  "platforms": {
    "darwin-aarch64": { "signature": "MAC", "url": "https://github.com/ssarkisy/RockWheel/releases/download/v2.0.2/RockWheel-mac.app.tar.gz" },
    "darwin-x86_64": { "signature": "MAC", "url": "https://github.com/ssarkisy/RockWheel/releases/download/v2.0.2/RockWheel-mac.app.tar.gz" },
    "windows-x86_64": { "signature": "WIN", "url": "https://github.com/ssarkisy/RockWheel/releases/download/v2.0.2/RockWheel-windows-setup.exe" },
    "linux-x86_64": { "signature": "LIN", "url": "https://github.com/ssarkisy/RockWheel/releases/download/v2.0.2/RockWheel-linux-x86_64.AppImage" }
  }
}"#;
        let r: tauri_plugin_updater::RemoteRelease = serde_json::from_str(json).unwrap();
        assert_eq!(r.version.to_string(), "99.0.0");
        for t in ["darwin-aarch64", "darwin-x86_64"] {
            assert!(r.download_url(t).unwrap().as_str().ends_with("/v2.0.2/RockWheel-mac.app.tar.gz"));
            assert_eq!(r.signature(t).unwrap(), "MAC");
        }
        assert!(r.download_url("windows-x86_64").unwrap().as_str().ends_with("RockWheel-windows-setup.exe"));
        // the AppImage: its file and signature; no build for ARM Linux
        assert!(r.download_url("linux-x86_64").unwrap().as_str().ends_with("/v2.0.2/RockWheel-linux-x86_64.AppImage"));
        assert_eq!(r.signature("linux-x86_64").unwrap(), "LIN");
        assert!(r.download_url("linux-aarch64").is_err());
        // newer than this app only when its version is
        let this: tauri_plugin_updater::RemoteRelease = serde_json::from_str(&json.replace("99.0.0", env!("CARGO_PKG_VERSION"))).unwrap();
        assert!(r.version > this.version);
        assert!(!(this.version > this.version.clone()));
        // what isn't a release says nothing: no version, or not JSON
        assert!(serde_json::from_str::<tauri_plugin_updater::RemoteRelease>(r#"{"platforms":{}}"#).is_err());
        assert!(serde_json::from_str::<tauri_plugin_updater::RemoteRelease>("<html>").is_err());
    }

    #[cfg(feature = "test-release-source")]
    #[test]
    fn a_test_build_asks_the_served_folder() {
        std::env::remove_var("RW_TEST_RELEASES");
        assert_eq!(test_endpoint(), "http://127.0.0.1:8765/releases/latest/download/latest.json");
    }
}
