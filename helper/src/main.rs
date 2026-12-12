//! rw-helper: the one part of the installer that runs with administrator
//! rights, started once per run by the app (osascript's administrator
//! privileges on a Mac, UAC on Windows).
//!
//!   rw-helper inspect disk4                   (Mac)
//!   rw-helper inspect PhysicalDrive2          (Windows; or just 2)
//!   rw-helper add-bootloader PhysicalDrive2   (Windows; a Mac where authopen
//!                                              can't write)
//!   rw-helper convert disk4 <identity>        (a Mac where authopen can't
//!                                              write)
//!   rw-helper classic-convert PhysicalDrive2 <identity>   (Windows; a Mac
//!                                              where authopen can't write)
//!   rw-helper classic-describe PhysicalDrive2             (Windows)
//!   rw-helper remove-bootloader PhysicalDrive2            (Windows; a Mac
//!                                              where authopen can't write)
//!
//! It takes an action and a disk number (and, for add-bootloader, the music
//! volume's serial number), nothing else, and writes its report as
//! `result.json` into its working directory, which must be an empty, fresh
//! `rw-run-<16 hex>` folder the app made. Every file it writes there is
//! created new, never through a link and never over anything.
//!
//! - `inspect` only reads: the bundled ipodpatcher's `--list` (the scripts'
//!   recognition, and the RAM size) and the directory read directly. It
//!   needs ipodpatcher beside it, so the app uses it only on Windows: a Mac
//!   reads through authopen in the app itself, and root there runs a private
//!   copy of the helper with nothing beside it.
//! - `add-bootloader` writes the bootloader built into the helper for the
//!   disk's model with rw_core::bootwrite on its own descriptor: the same
//!   regions, identity check, read-back and putting back as the app's own
//!   write on a Mac. Before that it settles a backup of the app's whose write
//!   didn't finish, when the app put one in the launch folder (`pending/`),
//!   as a Mac's next run does. It runs no ipodpatcher.
//! - `convert` (Mac) converts a Mac-formatted iPod to FAT32 with
//!   rw_core::convert on its own descriptor, as the app's own conversion
//!   does: only the disk whose plan has the identity the app gave (what the
//!   app read before the person typed ERASE), the bootloader's write checked
//!   to follow, the table read back and put back, the format read back.

#![cfg_attr(windows, windows_subsystem = "windows")]

use rw_core::bootwrite;
use rw_core::fwpart;
use rw_core::diskinfo::{self, Readiness};
use rw_core::inspect::{
    is_run_dir_name, parse_args, Action, ArgError, DirectRead, Disk, PatcherRun, Platform, Report, PENDING_DIR,
    PENDING_FILES, RESULT_FILE,
};
use rw_core::patcher::parse_list;
use rw_core::rawdisk::RawDisk;
use std::fs::OpenOptions;
use std::io::{Read, Write};
use std::path::PathBuf;
use std::process::{Command, ExitCode, Stdio};
use std::time::{Duration, Instant};

const PATCHER_TIMEOUT: Duration = Duration::from_secs(60);

fn main() -> ExitCode {
    let args: Result<Vec<String>, _> = std::env::args_os().skip(1).map(|a| a.into_string()).collect();
    let parsed = args
        .map_err(|_| ArgError::Usage)
        .and_then(|a| parse_args(&a, Platform::current()));
    let (action, disk) = match parsed {
        Ok(x) => x,
        Err(e) => {
            eprintln!("rw-helper: {e}");
            return ExitCode::from(2);
        }
    };
    if let Err(e) = check_run_dir(matches!(action, Action::AddBootloader { .. })) {
        eprintln!("rw-helper: {e}");
        return ExitCode::from(3);
    }
    let report = match action {
        Action::Inspect => inspect(disk),
        Action::AddBootloader { serial } => add_bootloader(disk, serial),
        Action::Convert { identity } => convert(disk, identity),
        Action::ClassicConvert { identity } => classic(action, &disk, Some(identity)),
        Action::ClassicDescribe => classic(action, &disk, None),
        Action::RemoveBootloader => remove_bootloader(disk),
    };
    let ok = report.refused.is_none()
        && report.patcher.error.is_none()
        && report.direct.error.is_none()
        && report.write.as_ref().is_none_or(|w| w.outcome == "written" || w.outcome == "kept")
        && report.convert.as_ref().is_none_or(|c| c.outcome == "converted")
        && report.classic.iter().all(|c| c.code == 0 || c.command == "plan")
        && report.removed.as_ref().is_none_or(|c| c.outcome == "removed");
    if let Err(e) = write_report(&report) {
        eprintln!("rw-helper: couldn't write {RESULT_FILE}: {e}");
        return ExitCode::from(4);
    }
    if ok {
        ExitCode::SUCCESS
    } else {
        ExitCode::from(1)
    }
}

/// The working directory is the app's launch folder: `rw-run-<16 hex>`, a
/// real folder, not writable by others, and empty: nothing planted in it.
/// For add-bootloader it may hold the app's pending backup: a real folder
/// `pending` with the backup's files only, plain files.
fn check_run_dir(pending_allowed: bool) -> Result<(), String> {
    let cwd = std::env::current_dir().map_err(|e| format!("no working directory: {e}"))?;
    let name = cwd.file_name().and_then(|n| n.to_str()).unwrap_or("");
    if !is_run_dir_name(name) {
        return Err(format!("not started in a launch folder: {}", cwd.display()));
    }
    let meta = std::fs::symlink_metadata(&cwd).map_err(|e| e.to_string())?;
    if !meta.is_dir() {
        return Err("the launch folder isn't a folder".into());
    }
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        if meta.mode() & 0o022 != 0 {
            return Err("the launch folder is writable by others".into());
        }
    }
    for e in std::fs::read_dir(&cwd).map_err(|e| e.to_string())? {
        let e = e.map_err(|e| e.to_string())?;
        if !(pending_allowed && e.file_name() == PENDING_DIR && is_pending_dir(&e.path())) {
            return Err("the launch folder isn't fresh: it isn't empty".into());
        }
    }
    Ok(())
}

fn is_pending_dir(dir: &std::path::Path) -> bool {
    let plain = |p: &std::path::Path, dir: bool| {
        std::fs::symlink_metadata(p).is_ok_and(|m| if dir { m.is_dir() } else { m.is_file() })
    };
    plain(dir, true)
        && std::fs::read_dir(dir).is_ok_and(|entries| {
            entries.into_iter().all(|e| {
                e.is_ok_and(|e| {
                    e.file_name().to_str().is_some_and(|n| PENDING_FILES.contains(&n)) && plain(&e.path(), false)
                })
            })
        })
}

/// Written only as a new file: never over an existing one or through a link
fn write_report(report: &Report) -> std::io::Result<()> {
    let json = serde_json::to_vec_pretty(report).map_err(std::io::Error::other)?;
    let mut o = OpenOptions::new();
    o.write(true).create_new(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        o.custom_flags(libc::O_NOFOLLOW);
    }
    let mut f = o.open(RESULT_FILE)?;
    f.write_all(&json)?;
    f.sync_all()
}

fn patcher_path() -> Result<PathBuf, String> {
    let exe = std::env::current_exe().map_err(|e| e.to_string())?;
    let dir = exe.parent().ok_or("no folder for the helper")?;
    let name = if cfg!(windows) { "ipodpatcher.exe" } else { "ipodpatcher" };
    let path = dir.join(name);
    if !path.is_file() {
        return Err(format!("{name} isn't beside the helper"));
    }
    Ok(path)
}

fn new_report(action: Action, disk: &Disk) -> Report {
    Report {
        helper_version: env!("CARGO_PKG_VERSION").into(),
        action: action.name().into(),
        disk: disk.name(),
        ..Default::default()
    }
}

/// The disk must be one discovery calls an iPod, before anything is read
fn check_disk(report: &mut Report, disk: &Disk) -> bool {
    match rw_core::discover::find_ipods() {
        Ok(found) if found.iter().any(|d| d.disk == disk.name()) => {
            report.disk_checked = Some(format!("{} is an external iPod disk", disk.name()));
            true
        }
        Ok(_) => {
            report.refused = Some(format!("{} isn't an external iPod disk", disk.name()));
            false
        }
        Err(e) => {
            report.refused = Some(format!("couldn't list the disks: {e}"));
            false
        }
    }
}

fn inspect(disk: Disk) -> Report {
    let mut report = new_report(Action::Inspect, &disk);
    if !check_disk(&mut report, &disk) {
        return report;
    }
    report.patcher = run_patcher(&disk, &["--list"], Some(PATCHER_TIMEOUT));
    report.direct = read_direct(&disk);
    report
}

/// The bootloader built into the helper, by rw_core::bootwrite::first_install
/// on the raw device opened here:
/// 1. the disk is one discovery calls an external iPod;
/// 2. a pending backup of the app's, if it gave one, settled first
///    (rw_core::bootwrite::settle_pending: only for this volume's serial,
///    and only as the backup checks out against the disk); when it couldn't
///    be put back, its moved images are damaged, or the disk couldn't be
///    read meanwhile, nothing more;
/// 3. the disk's model and bootloader: one it keeps, written "kept";
/// 4. the built-in file for that model, in the table (never a file from the
///    user's folder);
/// 5. the plan: a Video or a photo, FAT32, OSOS first, no bootloader (or one
///    the table replaces), and the music volume's serial is the one the app
///    gave;
/// 6. the backup kept in the launch folder (created new, no links), then
///    the write: identity, the regions, read-back, putting back on failure.
///
/// A Mac's volumes must be unmounted by the app first, for the read-write open.
fn add_bootloader(disk: Disk, serial: u32) -> Report {
    let mut report = new_report(Action::AddBootloader { serial }, &disk);
    if !check_disk(&mut report, &disk) {
        return report;
    }
    let pending = std::path::Path::new(PENDING_DIR);
    let pending = match pending.exists().then(|| bootwrite::load(pending)) {
        None => None,
        Some(Ok(p)) => Some(p),
        Some(Err(e)) => {
            report.refused = Some(format!("the pending backup can't be read: {e}"));
            return report;
        }
    };
    let mut dev = match RawDisk::open_rw(&disk.raw_device_path()) {
        Ok(d) => d,
        Err(e) => {
            report.refused = Some(format!("couldn't open {} for writing: {e}", disk.raw_device_path()));
            return report;
        }
    };
    let (sector, bytes) = (dev.sector_size(), dev.bytes());
    if let Some(p) = pending {
        let s = bootwrite::settle_pending(&mut dev, &p, bytes, serial);
        // not put back, a backup that can't be, or a disk that couldn't be
        // read meanwhile: nothing more is written to a disk that may be half
        // changed
        let failed = matches!(s.outcome.as_str(), "put_back_failed" | "damaged" | "retry");
        report.settled = Some(s);
        if failed {
            drop(dev);
            report.direct = read_direct(&disk);
            return report;
        }
    }
    let info = match diskinfo::read(&mut dev, sector, bytes) {
        Ok(i) => i,
        Err(e) => {
            report.refused = Some(format!("the disk can't be read: {e}"));
            return report;
        }
    };
    match (diskinfo::readiness(&info), info.model) {
        (Readiness::NeedsBootloader, Some(model)) => {
            let boot = match rw_core::bootloaders::embedded(model).map(bootwrite::known_file) {
                Some(Ok(b)) => b,
                Some(Err(e)) => {
                    report.refused = Some(format!("the built-in bootloader: {e}"));
                    return report;
                }
                None => {
                    report.refused = Some(format!("this helper was built without a bootloader for the {model:?}"));
                    return report;
                }
            };
            report.write = Some(bootwrite::first_install(&mut dev, sector, bytes, &boot, serial, std::path::Path::new(".")));
        }
        // settled into a disk with its bootloader in: nothing to write
        (Readiness::Ready, _) => {
            report.write = Some(bootwrite::HelperOutcome { outcome: "kept".into(), ..Default::default() });
        }
        (r, _) => report.refused = Some(format!("the disk isn't one to write to: {r:?}")),
    }
    drop(dev);
    report.direct = read_direct(&disk);
    report
}

/// A Mac-formatted iPod to FAT32, by rw_core::convert on the raw device
/// opened here:
/// 1. the disk is one discovery calls an external iPod;
/// 2. its plan (a map rw_core::convert takes, a Video or a photo) has the
///    identity the app gave: the same map and HFS+ volume the app read;
/// 3. the bootloader built in for its model would follow on the converted
///    disk (Apple's latest firmware, room, OSOS's checksum);
/// 4. the write: the identity again, the table (read back; put back if it
///    doesn't take), the format (read back).
///
/// The app unmounts the disk's volumes first; it asks for this only after
/// the person typed ERASE.
fn convert(disk: Disk, identity: [u8; 32]) -> Report {
    use rw_core::convert::{self, WriteError};
    use rw_core::inspect::ConvertOutcome;
    let mut report = new_report(Action::Convert { identity }, &disk);
    if !check_disk(&mut report, &disk) {
        return report;
    }
    let said = |report: &mut Report, outcome: &str, detail: String| {
        report.convert = Some(ConvertOutcome { outcome: outcome.into(), detail: Some(detail) });
    };
    let mut dev = match RawDisk::open_rw(&disk.raw_device_path()) {
        Ok(d) => d,
        Err(e) => {
            said(&mut report, not_opened(&e), format!("couldn't open {} for writing: {e}", disk.raw_device_path()));
            return report;
        }
    };
    let (sector, bytes) = (dev.sector_size(), dev.bytes());
    let plan = match convert::plan(&mut dev, sector, bytes) {
        Ok(p) => p,
        Err(e) => {
            said(&mut report, "refused_layout", format!("the disk isn't one to convert: {e}"));
            return report;
        }
    };
    let hex: String = identity.iter().map(|b| format!("{b:02x}")).collect();
    if plan.identity() != hex {
        report.convert = Some(ConvertOutcome { outcome: "not_the_same_disk".into(), detail: Some("the disk reads otherwise than the app read it".into()) });
        return report;
    }
    let boot = match rw_core::bootloaders::embedded(plan.model).map(bootwrite::known_file) {
        Some(Ok(b)) => Some(b),
        Some(Err(e)) => {
            said(&mut report, "refused_bootloader", format!("the built-in bootloader: {e}"));
            return report;
        }
        None => None,
    };
    if let Err(e) = convert::follows(&mut dev, &plan, boot.as_ref()) {
        said(&mut report, "refused_bootloader", format!("the bootloader couldn't follow: {e}"));
        return report;
    }
    let r = convert::write(&mut dev, &plan, bytes, &convert::Clock::now(), &mut |_, _| {});
    let (outcome, detail) = match r {
        Ok(()) => ("converted", None),
        Err(e @ WriteError::NotTheSameDisk(_)) => ("not_the_same_disk", Some(e.to_string())),
        Err(e @ WriteError::TableRestored(_)) => ("table_restored", Some(e.to_string())),
        Err(e @ WriteError::TableHalf(_)) => ("table_half", Some(e.to_string())),
        Err(e @ WriteError::Format(_)) => ("format_failed", Some(e.to_string())),
    };
    report.convert = Some(ConvertOutcome { outcome: outcome.into(), detail });
    drop(dev);
    report.direct = read_direct(&disk);
    report
}

/// rwclassic's command on the one classic candidate, which must be this
/// disk: the same code the scripts run (rw_core::classic::cli), its lines
/// kept for the report
fn classic(action: Action, disk: &Disk, identity: Option<[u8; 32]>) -> Report {
    use rw_core::classic::cli::{self, Env};
    struct Collect(cli::System, Vec<String>);
    impl Env for Collect {
        fn disks(&mut self) -> Result<Vec<rw_core::state::IpodDisk>, String> {
            self.0.disks()
        }
        fn open(&mut self, d: &rw_core::state::IpodDisk, write: bool) -> std::io::Result<Box<dyn cli::Disk>> {
            self.0.open(d, write)
        }
        fn unmount(&mut self, d: &rw_core::state::IpodDisk) -> Result<Box<dyn std::any::Any>, String> {
            self.0.unmount(d)
        }
        fn rescan(&mut self, d: &rw_core::state::IpodDisk) -> Result<(), String> {
            self.0.rescan(d)
        }
        fn describe(&mut self, d: &rw_core::state::IpodDisk) -> Result<Vec<u8>, String> {
            self.0.describe(d)
        }
        fn usb(&mut self) -> Box<dyn rw_core::classic::dfu::Usb> {
            self.0.usb()
        }
        fn clock(&mut self) -> Box<dyn rw_core::classic::dfu::Clock> {
            self.0.clock()
        }
        fn sleep(&mut self, ms: u64) {
            self.0.sleep(ms)
        }
        fn out(&mut self, line: &str) {
            self.1.extend(line.lines().map(str::to_string));
        }
    }
    let mut report = new_report(action, disk);
    let name = disk.name();
    let words = |w: &[&str]| -> Vec<String> { w.iter().map(|s| s.to_string()).collect() };
    let commands = match identity {
        Some(id) => {
            let hex: String = id.iter().map(|b| format!("{b:02x}")).collect();
            vec![words(&["convert", "--disk", &name, "--identity", &hex, "--confirm", "ERASE"])]
        }
        // the plan may refuse (a layout that isn't converted): its lines say so
        None => vec![words(&["describe", "--disk", &name, "--out", rw_core::inspect::DESCRIBE_FILE]), words(&["plan", "--disk", &name])],
    };
    for args in commands {
        let mut env = Collect(cli::System, Vec::new());
        let code = cli::run(&args, &mut env);
        report.classic.push(rw_core::inspect::ClassicRun { command: args[0].clone(), code, lines: env.1 });
    }
    report
}

/// The Video's or the photo's bootloader taken out of its firmware
/// partition (rw_core::bootwrite::remove), the disk being one discovery
/// calls an iPod
fn remove_bootloader(disk: Disk) -> Report {
    use rw_core::bootwrite::remove::{self, RemoveError};
    use rw_core::inspect::ConvertOutcome;
    let mut report = new_report(Action::RemoveBootloader, &disk);
    if !check_disk(&mut report, &disk) {
        return report;
    }
    let said = |report: &mut Report, outcome: &str, detail: Option<String>| {
        report.removed = Some(ConvertOutcome { outcome: outcome.into(), detail });
    };
    let mut dev = match RawDisk::open_rw(&disk.raw_device_path()) {
        Ok(d) => d,
        Err(e) => {
            said(&mut report, not_opened(&e), Some(format!("couldn't open {} for writing: {e}", disk.raw_device_path())));
            return report;
        }
    };
    let sector = dev.sector_size();
    match remove::plan(&mut dev, sector).map_err(RemoveError::Refused).and_then(|r| remove::write(&mut dev, &r)) {
        Ok(()) => said(&mut report, "removed", None),
        Err(e @ RemoveError::Refused(_)) => said(&mut report, "refused", Some(e.to_string())),
        Err(e @ RemoveError::Unchanged(_)) => said(&mut report, "unchanged", Some(e.to_string())),
        Err(e @ RemoveError::Damaged(_)) => said(&mut report, "damaged", Some(e.to_string())),
    }
    drop(dev);
    report.direct = read_direct(&disk);
    report
}

/// The outcome of a disk the conversion couldn't open for writing, nothing
/// written: "busy" when a volume of it was mounted again meanwhile (EBUSY),
/// else "not_opened"
fn not_opened(e: &std::io::Error) -> &'static str {
    if e.kind() == std::io::ErrorKind::ResourceBusy {
        "busy"
    } else {
        "not_opened"
    }
}

/// `ipodpatcher <disk> <args>`, as install.sh and install.ps1 run it
fn run_patcher(disk: &Disk, args: &[&str], timeout: Option<Duration>) -> PatcherRun {
    let mut run = PatcherRun::default();
    let path = match patcher_path() {
        Ok(p) => p,
        Err(e) => {
            run.error = Some(e);
            return run;
        }
    };
    let mut cmd = Command::new(&path);
    cmd.arg(disk.patcher_arg())
        .args(args)
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        cmd.creation_flags(CREATE_NO_WINDOW);
    }
    let mut child = match cmd.spawn() {
        Ok(c) => c,
        Err(e) => {
            run.error = Some(format!("couldn't start ipodpatcher: {e}"));
            return run;
        }
    };
    run.ran = true;
    let mut out = child.stdout.take().unwrap();
    let mut err = child.stderr.take().unwrap();
    let out_t = std::thread::spawn(move || {
        let mut s = Vec::new();
        let _ = out.by_ref().take(1 << 20).read_to_end(&mut s);
        s
    });
    let err_t = std::thread::spawn(move || {
        let mut s = Vec::new();
        let _ = err.by_ref().take(1 << 20).read_to_end(&mut s);
        s
    });
    let start = Instant::now();
    let status = loop {
        match child.try_wait() {
            Ok(Some(s)) => break Some(s),
            Ok(None) if timeout.is_some_and(|t| start.elapsed() > t) => {
                let _ = child.kill();
                let _ = child.wait();
                run.timed_out = true;
                break None;
            }
            Ok(None) => std::thread::sleep(Duration::from_millis(50)),
            Err(e) => {
                run.error = Some(e.to_string());
                break None;
            }
        }
    };
    run.exit_code = status.and_then(|s| s.code());
    run.stdout = String::from_utf8_lossy(&out_t.join().unwrap_or_default()).into_owned();
    run.stderr = String::from_utf8_lossy(&err_t.join().unwrap_or_default()).into_owned();
    let list = parse_list(&format!("{}\n{}", run.stdout, run.stderr));
    if run.timed_out {
        run.error = Some("ipodpatcher took too long and was stopped".into());
    } else if !list.recognised() && run.error.is_none() {
        run.error = Some("ipodpatcher didn't recognise the disk as an iPod".into());
    }
    run.list = Some(list);
    run
}

/// The partition table and image directory, read here: a few sectors
fn read_direct(disk: &Disk) -> DirectRead {
    let mut direct = DirectRead::default();
    let mut dev = match RawDisk::open(&disk.device_path()) {
        Ok(d) => d,
        Err(e) => {
            direct.error = Some(format!("couldn't open {}: {e}", disk.device_path()));
            return direct;
        }
    };
    let sector = dev.sector_size();
    direct.sector_size = Some(sector);
    match fwpart::read_layout(&mut dev, sector) {
        Ok(layout) => {
            direct.gap = Some(layout.gap());
            match diskinfo::bootloader_of(&mut dev, &layout) {
                Ok(b) => direct.bootloader = Some(b),
                Err(e) => direct.error = Some(e.to_string()),
            }
            direct.osos_checksum = diskinfo::osos_checksum(&mut dev, &layout).ok();
            direct.layout = Some(layout);
        }
        Err(e) => {
            if e.not_an_ipods() {
                direct.not_an_ipods = true;
                direct.table = fwpart::table_text(&mut dev, sector);
            }
            direct.error = Some(e.to_string());
        }
    }
    direct
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;

    /// A disk the conversion couldn't open is never told as a disk laid out
    /// otherwise: EBUSY (a volume mounted again during the password dialog)
    /// is "busy", any other error "not_opened"; the app makes them its
    /// unmount and check_failed failures (prepare.rs)
    #[test]
    fn a_disk_it_couldn_t_open() {
        use std::io::Error;
        assert_eq!(not_opened(&Error::from_raw_os_error(16)), "busy"); // EBUSY
        assert_eq!(not_opened(&Error::from_raw_os_error(13)), "not_opened"); // EACCES
        assert_eq!(not_opened(&Error::from_raw_os_error(2)), "not_opened"); // ENOENT
        assert_eq!(not_opened(&Error::from_raw_os_error(1)), "not_opened"); // EPERM
    }
}
