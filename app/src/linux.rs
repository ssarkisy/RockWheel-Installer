#![cfg_attr(not(target_os = "linux"), allow(dead_code))]
//! What the window needs of Linux itself, beside rw-core's disks:
//!
//! - WebKitGTK's known trouble with NVIDIA's driver: a blank window on X11,
//!   "Error 71 (Protocol error)" on Wayland. With the driver loaded, the app
//!   turns off WebKit's DMA-BUF renderer (and on Wayland NVIDIA's explicit
//!   sync) before GTK starts, unless the person set those variables
//!   themselves, as the webkit2gtk-nvidia-quirk crate does.
//! - Links open in the person's browser through `xdg-open`. Inside the
//!   AppImage, the variables its start script sets for the bundled GTK and
//!   libraries are taken off first: the browser is the system's, and would
//!   load the AppImage's libraries and modules otherwise.

use std::process::Command;

/// The variables to set for WebKitGTK, given whether NVIDIA's driver is
/// loaded, whether the session is Wayland's, and which are set already
pub fn graphics_env(nvidia: bool, wayland: bool, set: impl Fn(&str) -> bool) -> Vec<(&'static str, &'static str)> {
    let mut v = Vec::new();
    if !nvidia {
        return v;
    }
    if !set("WEBKIT_DISABLE_DMABUF_RENDERER") {
        v.push(("WEBKIT_DISABLE_DMABUF_RENDERER", "1"));
    }
    if wayland && !set("__NV_DISABLE_EXPLICIT_SYNC") {
        v.push(("__NV_DISABLE_EXPLICIT_SYNC", "1"));
    }
    v
}

/// Before GTK starts, while the process has one thread
#[cfg(target_os = "linux")]
pub fn graphics_quirks() {
    let nvidia = std::path::Path::new("/proc/driver/nvidia").exists() || std::path::Path::new("/sys/module/nvidia").exists();
    let wayland = std::env::var_os("WAYLAND_DISPLAY").is_some() || std::env::var("XDG_SESSION_TYPE").is_ok_and(|t| t == "wayland");
    for (k, v) in graphics_env(nvidia, wayland, |k| std::env::var_os(k).is_some()) {
        std::env::set_var(k, v);
    }
}

/// What the AppImage's start script (AppRun and linuxdeploy's GTK hook)
/// sets for the app's own libraries, and the app's own WebKit choices:
/// none of it is for another program
const APPIMAGE_VARS: &[&str] = &[
    "LD_LIBRARY_PATH",
    "LD_PRELOAD",
    "GDK_BACKEND",
    "GDK_PIXBUF_MODULE_FILE",
    "GDK_PIXBUF_MODULEDIR",
    "GIO_MODULE_DIR",
    "GIO_EXTRA_MODULES",
    "GI_TYPELIB_PATH",
    "GSETTINGS_SCHEMA_DIR",
    "GTK_DATA_PREFIX",
    "GTK_EXE_PREFIX",
    "GTK_IM_MODULE_FILE",
    "GTK_PATH",
    "GTK_THEME",
    "PYTHONHOME",
    "PYTHONPATH",
    "PERLLIB",
    "QT_PLUGIN_PATH",
    "WEBKIT_DISABLE_DMABUF_RENDERER",
    "WEBKIT_DISABLE_COMPOSITING_MODE",
    "__NV_DISABLE_EXPLICIT_SYNC",
    "APPDIR",
    "APPIMAGE",
    "ARGV0",
    "OWD",
];

/// A colon-separated list without the AppImage's own entries
pub fn without_appdir(list: &str, appdir: &str) -> String {
    let appdir = appdir.trim_end_matches('/');
    list.split(':')
        .filter(|e| !e.is_empty() && !(e == &appdir || e.starts_with(&format!("{appdir}/"))))
        .collect::<Vec<_>>()
        .join(":")
}

/// `xdg-open <url>`, with the AppImage's variables taken off
pub fn open_url(url: &str) -> Result<(), String> {
    let mut c = Command::new("xdg-open");
    c.arg(url);
    if let Some(appdir) = std::env::var_os("APPDIR").map(|a| a.to_string_lossy().into_owned()).filter(|a| a.len() > 1) {
        for k in APPIMAGE_VARS {
            c.env_remove(k);
        }
        for k in ["XDG_DATA_DIRS", "PATH"] {
            if let Ok(v) = std::env::var(k) {
                c.env(k, without_appdir(&v, &appdir));
            }
        }
    }
    c.stdin(std::process::Stdio::null()).stdout(std::process::Stdio::null()).stderr(std::process::Stdio::null());
    let mut child = c.spawn().map_err(|e| format!("xdg-open: {e}"))?;
    // reaped in the background: xdg-open ends once the browser has the link
    std::thread::spawn(move || {
        let _ = child.wait();
    });
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn nvidia_only_and_never_over_the_person_s_own() {
        assert!(graphics_env(false, true, |_| false).is_empty());
        assert_eq!(graphics_env(true, false, |_| false), [("WEBKIT_DISABLE_DMABUF_RENDERER", "1")]);
        assert_eq!(
            graphics_env(true, true, |_| false),
            [("WEBKIT_DISABLE_DMABUF_RENDERER", "1"), ("__NV_DISABLE_EXPLICIT_SYNC", "1")]
        );
        assert_eq!(graphics_env(true, true, |k| k == "WEBKIT_DISABLE_DMABUF_RENDERER"), [("__NV_DISABLE_EXPLICIT_SYNC", "1")]);
    }

    #[test]
    fn the_appimage_s_entries_come_off() {
        let a = "/tmp/.mount_RockWhABC";
        assert_eq!(without_appdir("/tmp/.mount_RockWhABC/usr/share:/usr/local/share:/usr/share", a), "/usr/local/share:/usr/share");
        assert_eq!(without_appdir("/tmp/.mount_RockWhABC/usr/bin:/usr/bin:/bin", "/tmp/.mount_RockWhABC/"), "/usr/bin:/bin");
        // a folder whose name only begins like it stays
        assert_eq!(without_appdir("/tmp/.mount_RockWhABCD/x:/usr/share", a), "/tmp/.mount_RockWhABCD/x:/usr/share");
        assert_eq!(without_appdir("", a), "");
    }
}
