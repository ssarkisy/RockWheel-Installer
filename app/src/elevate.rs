//! Starting rw-helper with administrator rights, once per action.
//!
//! - Windows: `ShellExecuteExW` with the `runas` verb (UAC), the launch folder
//!   as its working directory, waiting on the process handle. Check iPod's
//!   `inspect` and a first install's `add-bootloader`. The helper lives in
//!   Program Files (a per-machine install), where only administrators write.
//! - Mac: only `convert` and `add-bootloader`, when authopen can't write
//!   even after Full Disk Access (Check iPod, the conversion and the
//!   bootloader's write go through authopen in the app's own process).
//!   `osascript` with `do shell script … with administrator privileges`, the
//!   system's password dialog, with a prompt for the action.
//!   Root never runs the helper where the app sits, which its user may
//!   change: the command copies it (`cp -X`, without extended attributes)
//!   into a fresh folder only root can write (mktemp -d), checks the copy
//!   against the SHA-256 built into the app (without its code signature,
//!   which signing changes), signs that same copy ad hoc with the hardened
//!   runtime, and runs it: nothing of the bundle's signature or entitlements
//!   comes along.

use rw_core::inspect::RUN_DIR_PREFIX;
use std::collections::hash_map::RandomState;
use std::hash::{BuildHasher, Hasher};
use std::path::{Path, PathBuf};

pub enum Outcome {
    /// The helper ran and ended with this code
    Exited(i32),
    /// The password or UAC dialog was cancelled
    Cancelled,
    Failed(String),
}

/// rw-helper beside the app's own executable (Contents/MacOS in the bundle,
/// the install folder on Windows, target/<profile> when run from cargo)
pub fn helper_path() -> Result<PathBuf, String> {
    let exe = std::env::current_exe().map_err(|e| e.to_string())?;
    let dir = exe.parent().ok_or("no folder for the app")?;
    let name = if cfg!(windows) { "rw-helper.exe" } else { "rw-helper" };
    let p = dir.join(name);
    if p.is_file() {
        Ok(p)
    } else {
        Err(format!("{name} isn't beside the app"))
    }
}

/// A fresh `rw-run-<16 hex>` folder, removed when dropped
pub struct RunDir(PathBuf);

impl RunDir {
    pub fn create(base: &Path) -> std::io::Result<RunDir> {
        std::fs::create_dir_all(base)?;
        for _ in 0..8 {
            let mut h = RandomState::new().build_hasher();
            h.write_u128(
                std::time::SystemTime::now()
                    .duration_since(std::time::UNIX_EPOCH)
                    .map(|d| d.as_nanos())
                    .unwrap_or(0),
            );
            h.write_u32(std::process::id());
            let dir = base.join(format!("{RUN_DIR_PREFIX}{:016x}", h.finish()));
            // only a Mac sets a mode on it
            #[allow(unused_mut)]
            let mut b = std::fs::DirBuilder::new();
            #[cfg(unix)]
            {
                use std::os::unix::fs::DirBuilderExt;
                b.mode(0o700);
            }
            match b.create(&dir) {
                Ok(()) => return Ok(RunDir(dir)),
                Err(e) if e.kind() == std::io::ErrorKind::AlreadyExists => continue,
                Err(e) => return Err(e),
            }
        }
        Err(std::io::Error::other("no free launch folder name"))
    }

    pub fn path(&self) -> &Path {
        &self.0
    }
}

impl RunDir {
    /// Leaves the folder in place (its backup couldn't be copied out)
    pub fn keep(self) -> PathBuf {
        let p = self.0.clone();
        std::mem::forget(self);
        p
    }
}

impl Drop for RunDir {
    fn drop(&mut self) {
        // The report is owned by root on a Mac; the folder is ours, so it goes
        let _ = std::fs::remove_dir_all(&self.0);
    }
}

#[cfg(target_os = "macos")]
fn sh_quote(s: &str) -> String {
    format!("'{}'", s.replace('\'', r"'\''"))
}

#[cfg(target_os = "macos")]
fn applescript_string(s: &str) -> String {
    format!("\"{}\"", s.replace('\\', r"\\").replace('"', "\\\""))
}

/// The password dialog's words, per action, in the window's language
#[cfg(target_os = "macos")]
fn prompt(args: &[&str]) -> String {
    match args.first() {
        Some(&"add-bootloader") => crate::texts::text("prompt_admin_prepare", "RockWheel wants to prepare your iPod’s disk to start RockWheel."),
        Some(&"convert" | &"classic-convert") => crate::texts::text("prompt_admin_convert", "RockWheel wants to erase your iPod’s disk and format it for Windows."),
        Some(&"remove-bootloader") => crate::texts::text("prompt_remove", "RockWheel wants to remove its bootloader from your iPod’s disk."),
        _ => crate::texts::text("prompt_admin_read", "RockWheel wants to read your iPod’s disk directly."),
    }
}

/// The root command's own exits, before the helper runs
pub const EXIT_FOLDER: i32 = 70;
pub const EXIT_COPY: i32 = 71;
pub const EXIT_SIGN: i32 = 72;
pub const EXIT_NOT_OURS: i32 = 73;

/// What a root command's exit says, when it is its own
pub fn exit_words(code: i32) -> Option<&'static str> {
    match code {
        EXIT_FOLDER => Some("the private folder for the helper couldn't be made"),
        EXIT_COPY => Some("the helper couldn't be copied"),
        EXIT_SIGN => Some("the helper's signature couldn't be checked"),
        EXIT_NOT_OURS => Some("the helper isn't the one this app was built with"),
        _ => None,
    }
}

/// The root command: a private copy of the helper, checked with its
/// signature off, then signed ad hoc with the hardened runtime and run
#[cfg(target_os = "macos")]
pub(crate) fn root_command(helper: &Path, dir: &Path, args: &[&str], want: &str) -> String {
    let mut run = String::from("\"$d/rw-helper\"");
    for a in args {
        run.push(' ');
        run.push_str(&sh_quote(a));
    }
    format!(
        "d=$(/usr/bin/mktemp -d /private/var/tmp/rw-helper.XXXXXXXX) || exit {EXIT_FOLDER}; \
         trap '/bin/rm -rf \"$d\"' EXIT; \
         /bin/cp -X {src} \"$d/rw-helper\" || exit {EXIT_COPY}; \
         /usr/bin/codesign --force -s - \"$d/rw-helper\" >/dev/null 2>&1 && /usr/bin/codesign --remove-signature \"$d/rw-helper\" || exit {EXIT_SIGN}; \
         h=$(/usr/bin/shasum -a 256 \"$d/rw-helper\" | /usr/bin/cut -c1-64); \
         [ \"$h\" = {want} ] || {{ echo 'rw-helper is not the one this app was built with' >&2; exit {EXIT_NOT_OURS}; }}; \
         /usr/bin/codesign --force -s - --options runtime \"$d/rw-helper\" >/dev/null 2>&1 || exit {EXIT_SIGN}; \
         cd {dir} && {run}",
        src = sh_quote(&helper.to_string_lossy()),
        want = sh_quote(want),
        dir = sh_quote(&dir.to_string_lossy()),
    )
}

#[cfg(target_os = "macos")]
pub fn run_elevated(helper: &Path, dir: &Path, args: &[&str], _hwnd: isize) -> Outcome {
    let want = env!("RW_HELPER_SHA256");
    if want.is_empty() {
        return Outcome::Failed("this build doesn't carry its helper's checksum, so root won't run it".into());
    }
    let cmd = root_command(helper, dir, args, want);
    let script = format!(
        "do shell script {} with prompt {} with administrator privileges",
        applescript_string(&cmd),
        applescript_string(&prompt(args))
    );
    let out = match std::process::Command::new("/usr/bin/osascript").arg("-e").arg(&script).output() {
        Ok(o) => o,
        Err(e) => return Outcome::Failed(format!("couldn't start osascript: {e}")),
    };
    if out.status.success() {
        return Outcome::Exited(0);
    }
    let err = String::from_utf8_lossy(&out.stderr);
    // "User canceled. (-128)"
    if err.contains("(-128)") {
        return Outcome::Cancelled;
    }
    // "…execution error: <helper's stderr> (<exit code>)"
    let code = err
        .trim_end()
        .strip_suffix(')')
        .and_then(|s| s.rsplit_once('('))
        .and_then(|(_, n)| n.parse().ok())
        .unwrap_or(-1);
    if code > 0 {
        Outcome::Exited(code)
    } else {
        Outcome::Failed(err.trim().to_string())
    }
}

#[cfg(windows)]
pub fn run_elevated(helper: &Path, dir: &Path, args: &[&str], hwnd: isize) -> Outcome {
    use std::os::windows::ffi::OsStrExt;
    use windows_sys::Win32::Foundation::{CloseHandle, GetLastError, ERROR_CANCELLED};
    use windows_sys::Win32::System::Com::{CoInitializeEx, COINIT_APARTMENTTHREADED, COINIT_DISABLE_OLE1DDE};
    use windows_sys::Win32::System::Threading::{GetExitCodeProcess, WaitForSingleObject, INFINITE};
    use windows_sys::Win32::UI::Shell::{
        ShellExecuteExW, SEE_MASK_NOASYNC, SEE_MASK_NOCLOSEPROCESS, SHELLEXECUTEINFOW,
    };
    use windows_sys::Win32::UI::WindowsAndMessaging::SW_HIDE;

    let wide = |s: &std::ffi::OsStr| s.encode_wide().chain(std::iter::once(0)).collect::<Vec<u16>>();
    let verb = wide("runas".as_ref());
    let file = wide(helper.as_os_str());
    // The arguments are an action and a disk name: no spaces or quotes to escape
    let params = wide(args.join(" ").as_ref());
    let cwd = wide(dir.as_os_str());
    // ShellExecuteEx may hand the launch to COM; this thread is a pool
    // thread of its own, so it is initialised here (a repeat call is harmless)
    // SAFETY: no reserved pointer; flags as documented
    unsafe { CoInitializeEx(std::ptr::null(), (COINIT_APARTMENTTHREADED | COINIT_DISABLE_OLE1DDE) as u32) };
    // SAFETY: a zeroed SHELLEXECUTEINFOW is its documented empty state
    let mut info: SHELLEXECUTEINFOW = unsafe { std::mem::zeroed() };
    info.cbSize = std::mem::size_of::<SHELLEXECUTEINFOW>() as u32;
    info.fMask = SEE_MASK_NOCLOSEPROCESS | SEE_MASK_NOASYNC;
    info.hwnd = hwnd as _;
    info.lpVerb = verb.as_ptr();
    info.lpFile = file.as_ptr();
    info.lpParameters = params.as_ptr();
    info.lpDirectory = cwd.as_ptr();
    info.nShow = SW_HIDE;
    // SAFETY: every pointer in `info` lives until the call returns
    if unsafe { ShellExecuteExW(&mut info) } == 0 {
        // SAFETY: no arguments
        let err = unsafe { GetLastError() };
        return if err == ERROR_CANCELLED {
            Outcome::Cancelled
        } else {
            Outcome::Failed(format!("Windows couldn't start the helper (error {err})"))
        };
    }
    if info.hProcess.is_null() {
        return Outcome::Failed("Windows gave no process for the helper".into());
    }
    let mut code = 0u32;
    // SAFETY: a process handle ShellExecuteExW gave, closed once here
    unsafe {
        WaitForSingleObject(info.hProcess, INFINITE);
        GetExitCodeProcess(info.hProcess, &mut code);
        CloseHandle(info.hProcess);
    }
    Outcome::Exited(code as i32)
}

#[cfg(not(any(target_os = "macos", windows)))]
pub fn run_elevated(_: &Path, _: &Path, _: &[&str], _: isize) -> Outcome {
    Outcome::Failed("only macOS and Windows are supported".into())
}

#[cfg(all(test, target_os = "macos"))]
mod tests {
    use super::*;

    #[test]
    fn the_root_command_checks_a_private_copy() {
        let c = root_command(Path::new("/Applications/RockWheel.app/Contents/MacOS/rw-helper"), Path::new("/Users/u/Library/Caches/x/rw-run-0123456789abcdef"), &["add-bootloader", "disk4", "0a1b2c3d"], &"ab".repeat(32));
        assert!(c.starts_with("d=$(/usr/bin/mktemp -d /private/var/tmp/rw-helper.XXXXXXXX)"), "{c}");
        assert!(c.contains("/bin/cp -X '/Applications/RockWheel.app/Contents/MacOS/rw-helper' \"$d/rw-helper\""), "{c}");
        // what runs is the checked copy, signed by root's own command
        let check = c.find("[ \"$h\"").unwrap();
        let resign = c.find("--options runtime \"$d/rw-helper\"").unwrap();
        assert!(check < resign && resign < c.find("cd '").unwrap(), "{c}");
        assert!(c.contains(&format!("[ \"$h\" = '{}' ]", "ab".repeat(32))), "{c}");
        assert!(c.ends_with("cd '/Users/u/Library/Caches/x/rw-run-0123456789abcdef' && \"$d/rw-helper\" 'add-bootloader' 'disk4' '0a1b2c3d'"), "{c}");
        assert!(prompt(&["add-bootloader"]).contains("prepare"));
        assert!(prompt(&["inspect"]).contains("read"));
        // the command, run by sh as the user (no root, no device), with
        // /usr/bin/true for the helper: a wrong checksum stops it before it
        // runs (73); the right one, worked out as xtask does, runs it (0)
        let dir = std::env::temp_dir().join(format!("rw-app-rootcmd-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);
        let run = dir.join("rw-run-00000000000000aa");
        std::fs::create_dir_all(&run).unwrap();
        let fake = dir.join("rw-helper");
        std::fs::copy("/usr/bin/true", &fake).unwrap();
        let sh = |c: &str| std::process::Command::new("/bin/sh").arg("-c").arg(c).output().unwrap();
        let wrong = sh(&root_command(&fake, &run, &["inspect", "disk4"], &"0".repeat(64)));
        assert_eq!(wrong.status.code(), Some(EXIT_NOT_OURS), "{}", String::from_utf8_lossy(&wrong.stderr));
        assert_eq!(exit_words(EXIT_NOT_OURS), Some("the helper isn't the one this app was built with"));
        let check = dir.join("check");
        std::fs::copy(&fake, &check).unwrap();
        let c = check.to_string_lossy();
        assert!(sh(&format!("codesign --force -s - '{c}' && codesign --remove-signature '{c}'")).status.success());
        let h = String::from_utf8_lossy(&sh(&format!("shasum -a 256 '{c}' | cut -c1-64")).stdout).trim().to_string();
        let right = sh(&root_command(&fake, &run, &["inspect", "disk4"], &h));
        assert_eq!(right.status.code(), Some(0), "{}", String::from_utf8_lossy(&right.stderr));
        std::fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn quoting() {
        assert_eq!(sh_quote("/Applications/RockWheel.app"), "'/Applications/RockWheel.app'");
        assert_eq!(sh_quote("/Applications/Rock Wheel.app"), "'/Applications/Rock Wheel.app'");
        assert_eq!(sh_quote("it's"), r"'it'\''s'");
        assert_eq!(applescript_string(r#"a "b" \c"#), r#""a \"b\" \\c""#);
    }

    #[test]
    fn run_dirs_are_fresh_private_and_removed() {
        use std::os::unix::fs::PermissionsExt;
        let base = std::env::temp_dir().join(format!("rw-app-rundir-{}", std::process::id()));
        let a = RunDir::create(&base).unwrap();
        let b = RunDir::create(&base).unwrap();
        assert_ne!(a.path(), b.path());
        let name = a.path().file_name().unwrap().to_str().unwrap().to_string();
        assert!(rw_core::inspect::is_run_dir_name(&name), "{name}");
        let mode = std::fs::metadata(a.path()).unwrap().permissions().mode() & 0o777;
        assert_eq!(mode, 0o700);
        let p = a.path().to_path_buf();
        drop(a);
        assert!(!p.exists());
        drop(b);
        std::fs::remove_dir_all(&base).unwrap();
    }
}
