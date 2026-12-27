//! The files the window and the helper share, in rw-lastfm's data folder.
//! Every file is written whole (a temporary file renamed over it), so a
//! reader never sees half of one; who writes what:
//!
//! - `agent.json` ([`Settings`]): the window's choices and the texts of its
//!   language; only the window writes it;
//! - `account.json` ([`Account`]): the signed-in account's name, written by
//!   `sign-in` and removed by `sign-out` (the session itself is in the
//!   Keychain or Credential Manager);
//! - `last.json` ([`LastSend`]): the last send's result, written after a
//!   run by the helper or by the window's `send-now`; of two runs close
//!   together, the later write wins;
//! - `helper.json` ([`Helper`]): the running helper's program, version and
//!   API account, written when it starts;
//! - `quit-request`: the program of a helper another build's window asked
//!   to make way;
//! - `stopped`: there after the menu's Quit (the helper writes it), until
//!   the window or the helper starts again (both remove it);
//! - `sending`: there while the helper sends or, after Send Now, looks;
//! - `notifications.json` ([`Notifications`]): what macOS says of the
//!   helper's notifications, written by the helper (a Mac's) when it starts,
//!   when notifications are turned on in the window, and when it changes;
//!   read by the window, which says in Options when they are off;
//! - `agent.lock`: held by the running helper;
//! - `agent.log`: what the helper and `send-now` noticed and did, for a
//!   report; it starts over past 256 KB, and lines of two processes at the
//!   same instant may interleave.

use rw_lastfm::fsutil::replace_file;
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::fs::{self, File, OpenOptions};
use std::io;
use std::path::{Path, PathBuf};

const SETTINGS: &str = "agent.json";
const ACCOUNT: &str = "account.json";
const LAST: &str = "last.json";
const LB_ACCOUNT: &str = "listenbrainz-account.json";
const LB_LAST: &str = "listenbrainz-last.json";
const STOPPED: &str = "stopped";
const HELPER: &str = "helper.json";
const QUIT_REQUEST: &str = "quit-request";
const SENDING: &str = "sending";
const NOTIFICATIONS: &str = "notifications.json";
const ALIVE: &str = "agent.lock";
const LOG: &str = "agent.log";
const LOG_MAX: u64 = 256 * 1024;
/// None of these files is ever larger; a bigger one is not read
const MAX_BYTES: u64 = 1 << 20;

/// rw-lastfm's data folder: the ledger, the archive, and these files
pub fn data_dir() -> Option<PathBuf> {
    rw_lastfm::default_data_dir()
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(default)]
pub struct Settings {
    /// "Send my plays to Last.fm": the helper runs while this or ListenBrainz is on
    pub enabled: bool,
    /// "Send my plays to ListenBrainz"
    pub listenbrainz_enabled: bool,
    /// Custom ListenBrainz server URL (empty: https://api.listenbrainz.org)
    pub listenbrainz_url: String,
    /// A notification after a send
    pub notify: bool,
    /// The window's language (a catalog's tag), for the times the helper shows
    pub language: String,
    /// The helper's texts in that language: the catalog's `lastfm.agent`
    /// messages, as written ([`crate::texts`])
    pub texts: BTreeMap<String, String>,
}

impl Settings {
    pub fn any_enabled(&self) -> bool {
        self.enabled || self.listenbrainz_enabled
    }
}

impl Default for Settings {
    fn default() -> Self {
        Settings {
            enabled: false,
            listenbrainz_enabled: false,
            listenbrainz_url: String::new(),
            notify: true,
            language: String::new(),
            texts: BTreeMap::new(),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct LbAccount {
    pub name: String,
    #[serde(default)]
    pub api_url: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct Account {
    pub name: String,
}

/// Why a send ended early or didn't start
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Trouble {
    /// No session on this computer
    NotSignedIn,
    /// Last.fm no longer takes the session
    SignInAgain,
    /// No connection, Last.fm busy, or a request went unanswered
    Network,
    /// The account's daily limit
    DailyLimit,
    /// This build has no Last.fm API account
    NoApiAccount,
    /// Anything else: the detail says what
    Failed,
}

/// A play logged more than a day ahead of the computer's clock
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct AheadPlay {
    pub artist: String,
    pub title: String,
    /// The start it was logged at, UTC seconds
    pub utc: i64,
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(default)]
pub struct LastSend {
    /// When the run ended, UTC seconds
    pub at: i64,
    /// The iPod's name, as Finder or File Explorer shows it
    pub ipod: String,
    /// Plays Last.fm took on this run
    pub accepted: usize,
    /// Plays left in the log for a later send
    pub waiting: usize,
    /// Plays older than Last.fm takes, not sent
    pub too_old: usize,
    /// Some plays wait for an answer or a retry: send again while connected
    pub again: bool,
    /// Send Now found nothing new in the log: everything was sent before
    pub nothing_new: bool,
    /// The plays went, but the log couldn't be emptied (a read-only
    /// volume…): why, in English. The same lines are checked again next
    /// time, and never sent twice.
    pub log_kept: Option<String>,
    pub trouble: Option<Trouble>,
    /// What went wrong, in English, for the report
    pub detail: String,
    /// Plays logged more than a day ahead, waiting
    pub ahead: Vec<AheadPlay>,
    /// The computer's zone the log's local times were read in
    pub zone: String,
}

impl LastSend {
    /// Whether nothing stood in the way
    pub fn ok(&self) -> bool {
        self.trouble.is_none()
    }
}

fn read_json<T: for<'de> Deserialize<'de>>(path: &Path) -> Option<T> {
    let f = File::open(path).ok()?;
    if f.metadata().ok()?.len() > MAX_BYTES {
        return None;
    }
    serde_json::from_reader(io::BufReader::new(f)).ok()
}

fn write_json<T: Serialize>(dir: &Path, name: &str, value: &T) -> io::Result<()> {
    fs::create_dir_all(dir)?;
    let bytes = serde_json::to_vec_pretty(value).map_err(io::Error::other)?;
    replace_file(&dir.join(name), &bytes)
}

fn remove(path: &Path) -> io::Result<()> {
    match fs::remove_file(path) {
        Err(e) if e.kind() != io::ErrorKind::NotFound => Err(e),
        _ => Ok(()),
    }
}

/// The settings; their defaults when there are none yet or they can't be read
pub fn settings(dir: &Path) -> Settings {
    read_json(&dir.join(SETTINGS)).unwrap_or_default()
}

pub fn save_settings(dir: &Path, s: &Settings) -> io::Result<()> {
    write_json(dir, SETTINGS, s)
}

/// When the settings last changed: the helper reads them again then
pub fn settings_stamp(dir: &Path) -> Option<std::time::SystemTime> {
    fs::metadata(dir.join(SETTINGS)).and_then(|m| m.modified()).ok()
}

pub fn account(dir: &Path) -> Option<Account> {
    read_json(&dir.join(ACCOUNT))
}

pub fn save_account(dir: &Path, a: Option<&Account>) -> io::Result<()> {
    match a {
        Some(a) => write_json(dir, ACCOUNT, a),
        None => remove(&dir.join(ACCOUNT)),
    }
}

pub fn last_send(dir: &Path) -> Option<LastSend> {
    read_json(&dir.join(LAST))
}

pub fn save_last_send(dir: &Path, l: &LastSend) -> io::Result<()> {
    write_json(dir, LAST, l)
}

pub fn last_send_stamp(dir: &Path) -> Option<std::time::SystemTime> {
    fs::metadata(dir.join(LAST)).and_then(|m| m.modified()).ok()
}

pub fn lb_account(dir: &Path) -> Option<LbAccount> {
    read_json(&dir.join(LB_ACCOUNT))
}

pub fn save_lb_account(dir: &Path, a: Option<&LbAccount>) -> io::Result<()> {
    match a {
        Some(a) => write_json(dir, LB_ACCOUNT, a),
        None => remove(&dir.join(LB_ACCOUNT)),
    }
}

pub fn lb_last_send(dir: &Path) -> Option<LastSend> {
    read_json(&dir.join(LB_LAST))
}

pub fn save_lb_last_send(dir: &Path, l: &LastSend) -> io::Result<()> {
    write_json(dir, LB_LAST, l)
}

pub fn lb_last_send_stamp(dir: &Path) -> Option<std::time::SystemTime> {
    fs::metadata(dir.join(LB_LAST)).and_then(|m| m.modified()).ok()
}

/// What macOS says of the helper's notifications (getNotificationSettings)
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct Notifications {
    /// authorizationStatus: "not_determined", "denied", "authorized",
    /// "provisional", "ephemeral", or "unknown"
    pub status: String,
    /// alertStyle: "none", "banner", "alert", or "unknown"
    pub alert_style: String,
    /// The helper's bundle identifier, whose own page in System Settings the
    /// window opens
    pub bundle: String,
}

impl Notifications {
    /// A notification of the helper's wouldn't show: refused, or allowed with
    /// the alert style None (it goes to Notification Center silently)
    pub fn off(&self) -> bool {
        self.status == "denied" || (matches!(self.status.as_str(), "authorized" | "provisional" | "ephemeral") && self.alert_style == "none")
    }
}

pub fn notifications(dir: &Path) -> Option<Notifications> {
    read_json(&dir.join(NOTIFICATIONS))
}

pub fn save_notifications(dir: &Path, n: &Notifications) -> io::Result<()> {
    write_json(dir, NOTIFICATIONS, n)
}

/// Whether the helper was quit from its menu since it last started
pub fn stopped(dir: &Path) -> bool {
    dir.join(STOPPED).is_file()
}

pub fn set_stopped(dir: &Path, on: bool) -> io::Result<()> {
    if on {
        fs::create_dir_all(dir)?;
        fs::write(dir.join(STOPPED), b"")
    } else {
        remove(&dir.join(STOPPED))
    }
}

/// One line in `agent.log`, with the time (UTC). Never fails the caller.
pub fn log(dir: &Path, what: &str) {
    use std::io::Write;
    let p = dir.join(LOG);
    if fs::metadata(&p).is_ok_and(|m| m.len() > LOG_MAX) {
        let _ = fs::rename(&p, dir.join("agent.old.log"));
    }
    if let Ok(mut f) = OpenOptions::new().create(true).append(true).open(&p) {
        let _ = writeln!(f, "{} {what}", rw_lastfm::time::format_utc(rw_lastfm::time::now()));
    }
}

/// The running helper's hold on `agent.lock`: one helper per user. Released
/// when dropped and when the process ends.
pub struct Alive {
    _file: File,
}

fn open_alive(dir: &Path) -> io::Result<File> {
    fs::create_dir_all(dir)?;
    let mut o = OpenOptions::new();
    o.read(true).write(true).create(true).truncate(false);
    #[cfg(windows)]
    {
        use std::os::windows::fs::OpenOptionsExt;
        // no sharing: a second open fails while the helper runs
        o.share_mode(0);
    }
    o.open(dir.join(ALIVE))
}

impl Alive {
    /// The hold, or `None` while another helper has it
    pub fn take(dir: &Path) -> io::Result<Option<Alive>> {
        let f = match open_alive(dir) {
            Ok(f) => f,
            #[cfg(windows)]
            Err(e) if e.raw_os_error() == Some(32) => return Ok(None), // ERROR_SHARING_VIOLATION
            Err(e) => return Err(e),
        };
        #[cfg(unix)]
        {
            use std::os::unix::io::AsRawFd;
            // SAFETY: a valid descriptor; flock has no memory effects
            if unsafe { libc::flock(f.as_raw_fd(), libc::LOCK_EX | libc::LOCK_NB) } != 0 {
                return Ok(None);
            }
        }
        Ok(Some(Alive { _file: f }))
    }
}

/// The running helper: which program it is, so that a window can tell
/// its own build's helper from another's
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct Helper {
    pub exe: String,
    pub version: String,
    /// Built with a Last.fm API account
    pub api: bool,
    /// The program's SHA-256 ([`build_id`]): two builds at one path (an
    /// update in place, a copy replaced by Move to Applications) differ here
    #[serde(default)]
    pub build: String,
}

impl Helper {
    /// The helper the program at `exe` would be
    pub fn of(exe: &Path, api: bool) -> Helper {
        Helper {
            exe: exe.display().to_string(),
            version: env!("CARGO_PKG_VERSION").into(),
            api,
            build: build_id(exe).unwrap_or_default(),
        }
    }

    /// Whether `other` is this same program: path, version and build
    pub fn same(&self, other: &Helper) -> bool {
        self.exe == other.exe && self.version == other.version && self.build == other.build
    }
}

/// A program's SHA-256, as hex
pub fn build_id(exe: &Path) -> Option<String> {
    use sha2::{Digest, Sha256};
    let bytes = fs::read(exe).ok()?;
    Some(Sha256::digest(&bytes).iter().map(|b| format!("{b:02x}")).collect())
}

pub fn helper(dir: &Path) -> Option<Helper> {
    read_json(&dir.join(HELPER))
}

pub fn save_helper(dir: &Path, h: &Helper) -> io::Result<()> {
    write_json(dir, HELPER, h)
}

fn quit_line(h: &Helper) -> String {
    format!("{}\n{}\n{}", h.exe, h.version, h.build)
}

/// Asks the helper `h` (as its helper.json says) to end: another build's
/// window replaces it. The helper that starts next, at the same path or
/// not, is another build and doesn't take it for itself.
pub fn request_quit(dir: &Path, h: &Helper) -> io::Result<()> {
    fs::create_dir_all(dir)?;
    // a helper from before build ids (r2) reads its path alone
    let line = if h.build.is_empty() { h.exe.clone() } else { quit_line(h) };
    replace_file(&dir.join(QUIT_REQUEST), line.as_bytes())
}

/// Whether a window asked the helper `me` to end
pub fn quit_requested(dir: &Path, me: &Helper) -> bool {
    fs::read(dir.join(QUIT_REQUEST)).is_ok_and(|b| b == quit_line(me).as_bytes())
}

pub fn clear_quit_request(dir: &Path) -> io::Result<()> {
    remove(&dir.join(QUIT_REQUEST))
}

/// Whether the helper is sending (the window shows it only while a helper
/// runs: one that ended mid-send leaves the marker behind)
pub fn sending(dir: &Path) -> bool {
    dir.join(SENDING).is_file()
}

pub fn set_sending(dir: &Path, on: bool) -> io::Result<()> {
    if on {
        fs::create_dir_all(dir)?;
        fs::write(dir.join(SENDING), b"")
    } else {
        remove(&dir.join(SENDING))
    }
}

/// The installer's hold on rw-lastfm's run lock (`lock` in the data
/// folder) while it writes to an iPod: a send meanwhile, the helper's own
/// or Send Now, is told the folder is busy and the helper tries again a
/// minute later, after the run. The lock is the operating system's (flock,
/// an unshared handle), so a crash leaves nothing held. Released when
/// dropped.
///
/// A send already under way is waited for up to 10 s. Past that, and when
/// there is no Last.fm folder yet (nobody has used it here; none is made),
/// the run goes ahead, and the hold keeps trying, every half second and in
/// [`ensure_holds`], until it has the lock: so that a send that was under
/// way, or a helper started during the run (Last.fm turned on meanwhile),
/// doesn't begin another.
pub struct RunHold {
    shared: std::sync::Arc<Shared>,
}

struct Shared {
    dir: PathBuf,
    lock: std::sync::Mutex<Option<rw_lastfm::fsutil::RunLock>>,
    /// Dropped: nothing more is taken
    done: std::sync::atomic::AtomicBool,
}

impl Shared {
    /// Takes the lock if it is free and the folder is there; true when held
    fn try_take(&self) -> bool {
        let mut l = self.lock.lock().unwrap_or_else(|p| p.into_inner());
        if l.is_some() {
            return true;
        }
        if self.done.load(std::sync::atomic::Ordering::SeqCst) || !self.dir.is_dir() {
            return false;
        }
        match rw_lastfm::fsutil::RunLock::acquire(&self.dir) {
            Ok(r) => {
                *l = Some(r);
                true
            }
            Err(_) => false,
        }
    }
}

impl RunHold {
    pub fn held(&self) -> bool {
        self.shared.lock.lock().unwrap_or_else(|p| p.into_inner()).is_some()
    }
}

impl Drop for RunHold {
    fn drop(&mut self) {
        // under the mutex: the retrying thread can't take it after this
        let mut l = self.shared.lock.lock().unwrap_or_else(|p| p.into_inner());
        self.shared.done.store(true, std::sync::atomic::Ordering::SeqCst);
        *l = None;
    }
}

/// The holds of the runs going on, for [`ensure_holds`]
static HOLDS: std::sync::Mutex<Vec<std::sync::Weak<Shared>>> = std::sync::Mutex::new(Vec::new());

/// Each run's hold takes the lock now if it hasn't yet: the window calls it
/// right before it starts the helper, so that a helper started during a run
/// finds the folder busy
pub fn ensure_holds() {
    let mut holds = HOLDS.lock().unwrap_or_else(|p| p.into_inner());
    holds.retain(|w| w.upgrade().is_some_and(|s| !s.done.load(std::sync::atomic::Ordering::SeqCst)));
    for s in holds.iter().filter_map(|w| w.upgrade()) {
        s.try_take();
    }
}

pub fn hold_runs(dir: &Path) -> RunHold {
    hold_runs_with(dir, 20, std::time::Duration::from_millis(500))
}

fn hold_runs_with(dir: &Path, tries: u32, every: std::time::Duration) -> RunHold {
    let shared = std::sync::Arc::new(Shared {
        dir: dir.to_path_buf(),
        lock: std::sync::Mutex::new(None),
        done: std::sync::atomic::AtomicBool::new(false),
    });
    // a send that holds it is let finish first, for a while: the install's
    // eject would fail on the log's temporary file it has open
    for i in 0..tries {
        if shared.try_take() || !dir.is_dir() {
            break;
        }
        if i + 1 < tries {
            std::thread::sleep(every);
        }
    }
    HOLDS.lock().unwrap_or_else(|p| p.into_inner()).push(std::sync::Arc::downgrade(&shared));
    if !shared.try_take() {
        let s = shared.clone();
        std::thread::spawn(move || {
            while !s.done.load(std::sync::atomic::Ordering::SeqCst) && !s.try_take() {
                std::thread::sleep(every);
            }
        });
    }
    RunHold { shared }
}

/// Whether a helper is running for this user: its hold can't be taken
pub fn running(dir: &Path) -> bool {
    // no folder: nobody has used Last.fm here, and none is made for asking
    dir.is_dir() && matches!(Alive::take(dir), Ok(None))
}

#[cfg(test)]
pub(crate) mod tests {
    use super::*;

    pub fn scratch(name: &str) -> PathBuf {
        let d = std::env::temp_dir().join(format!("rw-agent-test-{}-{name}", std::process::id()));
        let _ = fs::remove_dir_all(&d);
        fs::create_dir_all(&d).unwrap();
        d
    }

    #[test]
    fn settings_default_and_round_trip() {
        let d = scratch("settings");
        assert_eq!(settings(&d), Settings::default());
        assert!(settings(&d).notify, "notifications are on until turned off");
        let mut s = Settings { enabled: true, language: "ru".into(), ..Settings::default() };
        s.texts.insert("waiting".into(), "Ждём iPod".into());
        save_settings(&d, &s).unwrap();
        assert_eq!(settings(&d), s);
        // an older or damaged file gives the defaults for what it lacks
        fs::write(d.join(SETTINGS), br#"{"enabled": true}"#).unwrap();
        assert_eq!(settings(&d), Settings { enabled: true, ..Settings::default() });
        fs::write(d.join(SETTINGS), b"{not json").unwrap();
        assert_eq!(settings(&d), Settings::default());
    }

    #[test]
    fn notifications_written_whole_and_read() {
        let d = scratch("notifications");
        assert_eq!(notifications(&d), None);
        let n = |status: &str, style: &str| Notifications { status: status.into(), alert_style: style.into(), bundle: "io.example.helper".into() };
        save_notifications(&d, &n("denied", "none")).unwrap();
        assert_eq!(notifications(&d), Some(n("denied", "none")));
        // no temporary file left beside it
        assert_eq!(fs::read_dir(&d).unwrap().count(), 1);
        // off: refused, or allowed and shown nowhere
        assert!(n("denied", "banner").off());
        assert!(n("authorized", "none").off());
        assert!(n("provisional", "none").off());
        assert!(!n("authorized", "banner").off());
        assert!(!n("authorized", "alert").off());
        // not asked yet: the next start asks
        assert!(!n("not_determined", "none").off());
        fs::write(d.join(NOTIFICATIONS), b"{not json").unwrap();
        assert_eq!(notifications(&d), None);
    }

    #[test]
    fn account_last_and_stopped() {
        let d = scratch("account");
        assert_eq!(account(&d), None);
        save_account(&d, Some(&Account { name: "sergei".into() })).unwrap();
        assert_eq!(account(&d).unwrap().name, "sergei");
        save_account(&d, None).unwrap();
        save_account(&d, None).unwrap();
        assert_eq!(account(&d), None);

        let l = LastSend { at: 1, accepted: 12, trouble: Some(Trouble::Network), ..LastSend::default() };
        save_last_send(&d, &l).unwrap();
        assert_eq!(last_send(&d), Some(l));

        assert!(!stopped(&d));
        set_stopped(&d, true).unwrap();
        assert!(stopped(&d));
        set_stopped(&d, false).unwrap();
        set_stopped(&d, false).unwrap();
        assert!(!stopped(&d));
    }

    #[test]
    fn helper_identity_and_quit_requests() {
        let d = scratch("identity");
        assert_eq!(helper(&d), None);
        let h = Helper { exe: "/a/rw-lastfm-agent".into(), version: "0.1.0".into(), api: true, build: "aa".into() };
        save_helper(&d, &h).unwrap();
        assert_eq!(helper(&d), Some(h.clone()));
        assert!(!quit_requested(&d, &h));
        let b = Helper { exe: "/b/rw-lastfm-agent".into(), ..h.clone() };
        request_quit(&d, &b).unwrap();
        assert!(!quit_requested(&d, &h), "another program's request");
        assert!(quit_requested(&d, &b));
        // the same path, another build (an update in place, a replaced copy)
        let newer = Helper { build: "bb".into(), ..b.clone() };
        assert!(!quit_requested(&d, &newer), "the helper that comes next isn't asked");
        assert!(!b.same(&newer) && b.same(&b.clone()));
        clear_quit_request(&d).unwrap();
        assert!(!quit_requested(&d, &b));
        // an r2 helper: no build in its helper.json, and it reads its path alone
        let r2 = Helper { build: String::new(), ..h.clone() };
        request_quit(&d, &r2).unwrap();
        assert_eq!(fs::read(d.join(QUIT_REQUEST)).unwrap(), h.exe.as_bytes());
        assert!(!quit_requested(&d, &h), "a build-id helper at that path isn't asked");
    }

    #[test]
    fn asking_whether_a_helper_runs_makes_no_folder() {
        let d = scratch("ask").join("lastfm");
        assert!(!running(&d));
        assert!(!d.exists());
    }

    #[test]
    fn a_program_s_build_id() {
        let d = scratch("build");
        fs::write(d.join("a"), b"one").unwrap();
        fs::write(d.join("b"), b"two").unwrap();
        let (a, b) = (build_id(&d.join("a")).unwrap(), build_id(&d.join("b")).unwrap());
        assert_eq!(a.len(), 64);
        assert_ne!(a, b);
        assert_eq!(build_id(&d.join("missing")), None);
    }

    #[test]
    fn an_install_makes_no_folder_and_waits_for_a_send() {
        let d = scratch("hold").join("lastfm");
        let none = hold_runs(&d);
        assert!(!none.held() && !d.exists(), "no Last.fm folder: nothing made");
        drop(none);
        fs::create_dir_all(&d).unwrap();
        let send = rw_lastfm::fsutil::RunLock::acquire(&d).unwrap();
        let t = std::thread::spawn(move || {
            std::thread::sleep(std::time::Duration::from_millis(700));
            drop(send);
        });
        let held = hold_runs(&d);
        t.join().unwrap();
        assert!(held.held(), "taken once the send let go");
        // a send meanwhile is told the folder is busy; after the run it isn't
        assert!(rw_lastfm::fsutil::RunLock::acquire(&d).is_err());
        drop(held);
        assert!(rw_lastfm::fsutil::RunLock::acquire(&d).is_ok());
    }

    /// A send longer than the wait: the run goes ahead, and the hold takes
    /// the lock as soon as that send lets go, so that no other one begins
    /// during the run
    #[test]
    fn a_long_send_is_followed_by_the_hold() {
        let ms = std::time::Duration::from_millis;
        let d = scratch("hold-long").join("lastfm");
        fs::create_dir_all(&d).unwrap();
        let send = rw_lastfm::fsutil::RunLock::acquire(&d).unwrap();
        let hold = hold_runs_with(&d, 2, ms(50));
        assert!(!hold.held(), "the run doesn't wait past the tries");
        drop(send);
        let until = std::time::Instant::now() + ms(2000);
        while !hold.held() && std::time::Instant::now() < until {
            std::thread::sleep(ms(20));
        }
        assert!(hold.held(), "taken after the send");
        assert!(rw_lastfm::fsutil::RunLock::acquire(&d).is_err(), "the next send is told it's busy");
        drop(hold);
        std::thread::sleep(ms(150));
        assert!(rw_lastfm::fsutil::RunLock::acquire(&d).is_ok(), "released, and not taken again by the thread");
    }

    /// Last.fm turned on during a run: its folder appears, and the hold takes
    /// the lock before the helper starts (ensure_holds), or on its own soon
    #[test]
    fn a_folder_made_during_a_run_is_held() {
        let d = scratch("hold-new").join("lastfm");
        let hold = hold_runs_with(&d, 1, std::time::Duration::from_secs(3600));
        assert!(!hold.held() && !d.exists());
        fs::create_dir_all(&d).unwrap();
        ensure_holds();
        assert!(hold.held(), "taken before the helper starts");
        assert!(rw_lastfm::fsutil::RunLock::acquire(&d).is_err());
        drop(hold);
        ensure_holds();
        assert!(rw_lastfm::fsutil::RunLock::acquire(&d).is_ok(), "a dropped hold takes nothing");
    }

    #[test]
    fn a_large_file_is_not_read() {
        let d = scratch("large");
        fs::write(d.join(ACCOUNT), vec![b' '; (MAX_BYTES + 1) as usize]).unwrap();
        assert_eq!(account(&d), None);
    }

    #[test]
    fn one_helper_at_a_time() {
        let d = scratch("alive");
        assert!(!running(&d));
        let held = Alive::take(&d).unwrap().expect("free");
        assert!(running(&d));
        assert!(Alive::take(&d).unwrap().is_none());
        drop(held);
        assert!(!running(&d));
    }
}
