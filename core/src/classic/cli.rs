//! `rwclassic`, the scripts' engine (SPEC C7): the same code as the app's
//! for finding, describing, converting and the DFU. Its output is
//! `key=value` lines, shell-safe; its exit code says how it ended.
//!
//! Every command takes the disk the discovery lists as the one classic
//! candidate, and only that one: a `--disk` naming anything else is
//! refused before anything is opened. The system's side is behind [`Env`]:
//! the tests give it image files they created, and the system's own
//! ([`System`]) opens no device in a test build.
//!
//! C7 as amended on 2026-12-12:
//! - `find` adds `bootloader_role=writes|kept|replaced` after
//!   `bootloader=known:<name>` (empty for any other `bootloader=`): this
//!   installer's role for it (rw_core::bootloaders::Role), which §1.4's
//!   action follows.
//! - `convert`: exit 2 is `state=unchanged`, nothing written. Exit 3 comes
//!   after the first write, with `state=restored` (the old blocks read back
//!   as they were, put back or never changed: as it was), `unfinished`
//!   (erased, our MBR without a FAT32), `converted` (converted, but its
//!   FAT32 wasn't seen mounted within half a minute: unplug it and connect
//!   it again) or `other` (neither format whole: a restore). Exit 0 is
//!   `state=converted` with `mount=` its mount point.
//! - `describe` writes FILE only with what passes C5's checks, the same
//!   bytes the app writes as SysInfoExtended: the description cut after
//!   `</plist>`, with one newline while that stays within 15,376 bytes, and
//!   naming FAT32, as FILE goes onto one, also when it is read before the
//!   conversion;
//!   FamilyID 11 and its FireWireGUID equal to the USB serial; and FILE as
//!   written is what RockWheel's firmware serves to this iPod
//!   (describe::served, C7 amendment 18). Then exit 0. A description read
//!   that fails them: no FILE, `error=`, exit 2. Either way `family=
//!   version= latest= ok=` follow when a description was read.
//! - `dfu` takes a 05ac:1223 only after the classic's disk was seen in
//!   this run and left: seen by this command at its start and then gone, or,
//!   with `--seen`, seen by the caller, which found it with `find` and
//!   ejected it before starting `dfu` (the scripts' and the app's order).
//!   Without `--seen` and without the disk at the start: exit 2.

use super::dfu::{self, Clock, Image, Kind, Progress, Target, Timers, Usb};
use super::{classify, describe, report, Classified, Content, View};
use crate::bootwrite::SectorWrite;
use crate::fwpart::SectorRead;
use crate::state::{read_installed, IpodDisk, Installed, ROCKBOX_INFO};
use std::io;
use std::path::{Path, PathBuf};
use std::sync::atomic::AtomicBool;

/// C7's exit codes
pub mod exit {
    pub const DONE: u8 = 0;
    pub const USAGE: u8 = 1;
    pub const REFUSED: u8 = 2;
    pub const FAILED_AFTER_WRITE: u8 = 3;
    pub const CANDIDATES: u8 = 4;
    pub const PERMISSION: u8 = 5;
    pub const UNREADABLE: u8 = 6;
    pub const DFU: u8 = 7;
}

/// A disk open for reading and writing
pub trait Disk: SectorWrite {}
impl<T: SectorWrite> Disk for T {}

/// The system's side of a command
pub trait Env {
    fn disks(&mut self) -> Result<Vec<IpodDisk>, String>;
    /// The candidate's whole disk
    fn open(&mut self, disk: &IpodDisk, write: bool) -> io::Result<Box<dyn Disk>>;
    /// Every volume of the disk with a file system unmounted (G8); held
    /// until the guard drops
    fn unmount(&mut self, disk: &IpodDisk) -> Result<Box<dyn std::any::Any>, String>;
    /// The system re-reads the disk and mounts what it finds
    fn rescan(&mut self, disk: &IpodDisk) -> Result<(), String>;
    /// The description the iPod gives (§3.8)
    fn describe(&mut self, disk: &IpodDisk) -> Result<Vec<u8>, String>;
    fn usb(&mut self) -> Box<dyn Usb>;
    fn clock(&mut self) -> Box<dyn Clock>;
    fn sleep(&mut self, ms: u64);
    fn out(&mut self, line: &str);
}

/// A value on one line: no line breaks, no NULs
fn clean(v: &str) -> String {
    v.chars().map(|c| if c.is_control() { ' ' } else { c }).collect()
}

fn say(env: &mut dyn Env, key: &str, value: impl std::fmt::Display) {
    env.out(&format!("{key}={}", clean(&value.to_string())));
}

/// The one classic candidate, and how many there were
fn the_one(env: &mut dyn Env) -> Result<(IpodDisk, usize), u8> {
    let all = env.disks().map_err(|e| {
        env.out(&format!("error={}", clean(&e)));
        exit::USAGE
    })?;
    let mut c: Vec<IpodDisk> = all.into_iter().filter(|d| d.classic.as_ref().is_some_and(super::scripts_accept)).collect();
    let n = c.len();
    if n != 1 {
        say(env, "candidates", n);
        return Err(exit::CANDIDATES);
    }
    Ok((c.remove(0), n))
}

/// The candidate, when `--disk` names it
fn named(env: &mut dyn Env, disk: &str) -> Result<(IpodDisk, usize), u8> {
    let (d, n) = the_one(env)?;
    let same = d.disk == disk || d.disk.strip_prefix("/dev/") == Some(disk) || disk.strip_prefix("/dev/") == Some(d.disk.as_str());
    if !same {
        say(env, "error", "the disk named isn't the classic found");
        return Err(exit::CANDIDATES);
    }
    Ok((d, n))
}

fn content_of(c: &Classified) -> (Content, Option<Installed>) {
    let installed = c.mount().map(|m| read_installed(m));
    (Content::of(installed.as_ref()), installed)
}

fn find(env: &mut dyn Env) -> u8 {
    let (d, _) = match the_one(env) {
        Ok(x) => x,
        Err(code) => return code,
    };
    let f = d.classic.as_ref().expect("a candidate");
    let c = classify(f);
    let (content, installed) = content_of(&c);
    let info = c.mount().and_then(|m| crate::sysinfo::read_plain(&m.join(ROCKBOX_INFO), 64 * 1024));
    let info = info.map(|b| crate::version::RockboxInfo::parse(&String::from_utf8_lossy(&b)));
    let opt = |v: Option<u64>| v.map(|n| n.to_string()).unwrap_or_default();
    say(env, "disk", &d.disk);
    say(env, "usb", format!("{:04x}:{:04x}", f.vid, f.pid));
    say(env, "view", c.view.name());
    say(env, "layout", c.layout.name());
    say(env, "block", f.block);
    say(env, "bytes", f.bytes);
    say(env, "fat_offset", opt(c.fat.as_ref().map(|p| p.offset)));
    say(env, "fat_bytes", opt(c.fat.as_ref().map(|p| p.bytes)));
    say(env, "mount", c.mount().map(|m| m.display().to_string()).unwrap_or_default());
    say(env, "window_offset", opt(c.window_offset));
    if c.window_offset.is_some() && c.window_offset != c.window_offset_check {
        say(env, "window_offset_check", opt(c.window_offset_check));
    }
    say(env, "content", content.name());
    say(env, "target", info.as_ref().and_then(|i| i.target.clone()).unwrap_or_default());
    say(env, "version", info.as_ref().and_then(|i| i.version.clone()).unwrap_or_default());
    let boot = match (&installed, c.mount()) {
        (Some(_), Some(m)) => report::read_boot(m),
        _ => super::Boot::Unread,
    };
    say(env, "bootloader", boot.code());
    let role = match &boot {
        super::Boot::Known { role, .. } => role.name(),
        _ => "",
    };
    say(env, "bootloader_role", role);
    exit::DONE
}

/// The GUID the description gives must be the USB serial's
fn describe_cmd(env: &mut dyn Env, disk: &str, out: &Path) -> u8 {
    let (d, _) = match named(env, disk) {
        Ok(x) => x,
        Err(code) => return code,
    };
    let f = d.classic.clone().expect("a candidate");
    if classify(&f).view != View::Window {
        say(env, "error", "the description is Apple's only in Apple's disk mode");
        return exit::REFUSED;
    }
    // the file first, so that a name in use costs no iPod access
    let file = match std::fs::OpenOptions::new().write(true).create_new(true).open(out) {
        Ok(file) => file,
        Err(e) => {
            say(env, "error", format!("{}: {e}", out.display()));
            return exit::REFUSED;
        }
    };
    let xml = match env.describe(&d) {
        Ok(x) => x,
        Err(e) => {
            drop(file);
            let _ = std::fs::remove_file(out);
            say(env, "error", e);
            return exit::UNREADABLE;
        }
    };
    let serial = f.serial.clone().unwrap_or_default();
    let code = match describe::writable(&xml, &serial) {
        Ok(()) => match io::Write::write_all(&mut &file, &describe::file_bytes(&xml)).and_then(|_| file.sync_all()) {
            Ok(()) => exit::DONE,
            Err(e) => {
                drop(file);
                let _ = std::fs::remove_file(out);
                say(env, "error", format!("{}: {e}", out.display()));
                exit::USAGE
            }
        },
        Err(e) => {
            drop(file);
            let _ = std::fs::remove_file(out);
            say(env, "error", e);
            exit::REFUSED
        }
    };
    let g = describe::gate(Some(&xml));
    say(env, "family", g.family.map(|n| n.to_string()).unwrap_or_default());
    say(env, "version", g.version.unwrap_or_default());
    say(env, "latest", g.latest.unwrap_or_default());
    say(env, "ok", g.ok.code());
    code
}

/// Its reader for the plan: any disk as SectorRead
struct Reader<'a>(&'a mut dyn Disk);

impl SectorRead for Reader<'_> {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> io::Result<()> {
        self.0.read_at(offset, buf)
    }
}

impl SectorWrite for Reader<'_> {
    fn write_at(&mut self, offset: u64, buf: &[u8]) -> io::Result<usize> {
        self.0.write_at(offset, buf)
    }
    fn sync(&mut self) -> io::Result<()> {
        self.0.sync()
    }
}

fn open_failed(env: &mut dyn Env, e: io::Error) -> u8 {
    say(env, "error", format!("the disk: {e}"));
    if e.kind() == io::ErrorKind::PermissionDenied {
        exit::PERMISSION
    } else {
        exit::UNREADABLE
    }
}

fn make_plan(env: &mut dyn Env, disk: &str) -> Result<(IpodDisk, super::convert::Plan), u8> {
    let (d, n) = named(env, disk)?;
    let f = d.classic.clone().expect("a candidate");
    let c = classify(&f);
    let mut dev = env.open(&d, false).map_err(|e| open_failed(env, e))?;
    let p = super::convert::plan(&mut Reader(&mut *dev), &f, &c, n).map_err(|e| {
        say(env, "error", e.to_string());
        exit::REFUSED
    })?;
    Ok((d, p))
}

fn plan_cmd(env: &mut dyn Env, disk: &str) -> u8 {
    let (_, p) = match make_plan(env, disk) {
        Ok(x) => x,
        Err(code) => return code,
    };
    say(env, "layout", p.layout.name());
    say(env, "t", p.t);
    say(env, "w", p.w);
    say(env, "reserved", p.fat.reserved);
    say(env, "fat_sectors", p.fat.fat_sectors);
    say(env, "clusters", p.fat.clusters);
    say(env, "newfs", p.newfs_args());
    say(env, "identity", &p.identity);
    exit::DONE
}

fn convert_cmd(env: &mut dyn Env, disk: &str, identity: &str) -> u8 {
    let (d, p) = match make_plan(env, disk) {
        Ok(x) => x,
        Err(code) => return code,
    };
    if !p.identity.eq_ignore_ascii_case(identity) {
        say(env, "error", "the disk isn't the one planned for: its identity differs");
        say(env, "state", "unchanged");
        return exit::REFUSED;
    }
    let guard = match env.unmount(&d) {
        Ok(g) => g,
        Err(e) => {
            say(env, "error", format!("unmount: {e}"));
            say(env, "state", "unchanged");
            return exit::REFUSED;
        }
    };
    let mut dev = match env.open(&d, true) {
        Ok(dev) => dev,
        Err(e) => return open_failed(env, e),
    };
    let f = d.classic.clone().expect("a candidate");
    let now = super::convert::Now { block: f.block, bytes: f.bytes, serial: f.serial.as_deref().unwrap_or("") };
    let r = super::convert::write(&mut Reader(&mut *dev), &p, now, &crate::convert::Clock::now(), &mut |_, _| {});
    drop(dev);
    drop(guard);
    if let Err(e) = r {
        say(env, "error", e.to_string());
        say(env, "state", e.state());
        return if e.written() { exit::FAILED_AFTER_WRITE } else { exit::REFUSED };
    }
    if let Err(e) = env.rescan(&d) {
        say(env, "rescan", e);
    }
    // step 5: up to 30 s for apple_fat, mounted
    for _ in 0..30 {
        let now = env.disks().unwrap_or_default().into_iter().find_map(|d| d.classic).map(|f| classify(&f));
        if let Some(c) = now.filter(|c| c.layout == super::Layout::AppleFat) {
            if let Some(m) = c.mount() {
                say(env, "state", "converted");
                say(env, "mount", m.display());
                return exit::DONE;
            }
        }
        env.sleep(1000);
    }
    say(env, "error", "the new FAT32 wasn't seen mounted within 30 s");
    say(env, "state", "converted");
    say(env, "mount", "");
    exit::FAILED_AFTER_WRITE
}

fn dfu_cmd(env: &mut dyn Env, kind: Kind, file: &Path, sha256: &str, timeout_s: Option<u64>, seen: bool) -> u8 {
    let image = match std::fs::read(file) {
        Ok(b) => b,
        Err(e) => {
            say(env, "error", format!("{}: {e}", file.display()));
            return exit::USAGE;
        }
    };
    if let Err(e) = dfu::check_image(&image, sha256) {
        say(env, "error", e);
        say(env, "outcome", dfu::Outcome::WrongImage.code());
        return exit::DFU;
    }
    let dk = match kind {
        Kind::Install => crate::bootloaders::DfuKind::Install,
        Kind::Uninstall => crate::bootloaders::DfuKind::Uninstall,
    };
    // the nano 3G shows 1223 too: a classic's disk seen in this run first
    let left = if seen {
        true
    } else {
        match env.disks() {
            Ok(d) if d.iter().any(|d| d.classic.is_some()) => false,
            _ => {
                say(env, "error", "no classic seen in this run: connect it in disk mode, or pass --seen after rwclassic find and the eject");
                return exit::REFUSED;
            }
        }
    };
    let mut named = report::Names(crate::bootloaders::classic_dfu(dk, &sha256.to_ascii_lowercase()));
    let data = dfu::with_trailer(&image);
    let mut t = Timers::default();
    if let Some(s) = timeout_s {
        t.wait_ms = s.saturating_mul(1000);
    }
    let mut usb = env.usb();
    let mut clock = env.clock();
    // each line as it happens: the scripts say "Let go" on dfu=seen
    // the scripts' gate is their own: no serial to hold the session to
    let ended = dfu::session(&mut *usb, &mut *clock, t, Image { kind, data: &data }, Target { left, serial: None }, &mut named, &AtomicBool::new(false), &mut |p| {
        let line = match p {
            Progress::Waiting => "waiting=1",
            Progress::Seen => "dfu=seen\nrelease=1",
            Progress::Sent => "sent=1",
            Progress::Left => "left=1",
            Progress::DiskLeft | Progress::Sending => return,
        };
        line.lines().for_each(|l| env.out(l));
    });
    for m in &ended.log {
        env.out(&format!("log={} {}", m.ms, clean(&m.what)));
    }
    if let Some(d) = &ended.detail {
        say(env, "detail", d);
    }
    say(env, "outcome", ended.outcome.code());
    say(env, "returned", ended.returned.map(|v| v.name()).unwrap_or("none"));
    say(env, "seconds", ended.seconds);
    if ended.outcome.success() {
        exit::DONE
    } else if ended.outcome == dfu::Outcome::Permission {
        exit::PERMISSION
    } else {
        exit::DFU
    }
}

const USAGE: &str = "usage: rwclassic find
       rwclassic describe --disk D --out FILE
       rwclassic plan --disk D
       rwclassic convert --disk D --identity HEX --confirm ERASE
       rwclassic dfu (--install|--uninstall) FILE --sha256 HEX [--timeout S] [--seen]";

/// One command; its exit code
pub fn run(args: &[String], env: &mut dyn Env) -> u8 {
    let mut flags = std::collections::BTreeMap::new();
    let mut it = args.iter().skip(1);
    let mut bad = false;
    let mut seen = false;
    while let Some(a) = it.next() {
        match a.as_str() {
            "--seen" if !seen => seen = true,
            "--disk" | "--out" | "--identity" | "--confirm" | "--install" | "--uninstall" | "--sha256" | "--timeout" => match it.next() {
                Some(v) if flags.insert(a.as_str(), v.as_str()).is_none() => {}
                _ => bad = true,
            },
            _ => bad = true,
        }
    }
    let allowed: &[&str] = match args.first().map(String::as_str) {
        Some("find") => &[],
        Some("describe") => &["--disk", "--out"],
        Some("plan") => &["--disk"],
        Some("convert") => &["--disk", "--identity", "--confirm"],
        Some("dfu") => &["--install", "--uninstall", "--sha256", "--timeout"],
        _ => {
            env.out(USAGE);
            return exit::USAGE;
        }
    };
    if bad || flags.keys().any(|k| !allowed.contains(k)) || (seen && args[0] != "dfu") {
        env.out(USAGE);
        return exit::USAGE;
    }
    let need = |k: &str| flags.get(k).copied();
    match args[0].as_str() {
        "find" => find(env),
        "describe" => match (need("--disk"), need("--out")) {
            (Some(d), Some(o)) => describe_cmd(env, d, Path::new(o)),
            _ => {
                env.out(USAGE);
                exit::USAGE
            }
        },
        "plan" => match need("--disk") {
            Some(d) => plan_cmd(env, d),
            None => {
                env.out(USAGE);
                exit::USAGE
            }
        },
        "convert" => match (need("--disk"), need("--identity"), need("--confirm")) {
            (Some(d), Some(id), Some("ERASE")) => convert_cmd(env, d, id),
            (Some(_), Some(_), Some(_)) => {
                say(env, "error", "--confirm takes ERASE");
                exit::REFUSED
            }
            _ => {
                env.out(USAGE);
                exit::USAGE
            }
        },
        _ => {
            let timeout = match need("--timeout").map(str::parse::<u64>) {
                None => None,
                Some(Ok(s)) => Some(s),
                Some(Err(_)) => {
                    env.out(USAGE);
                    return exit::USAGE;
                }
            };
            match (need("--install"), need("--uninstall"), need("--sha256")) {
                (Some(f), None, Some(h)) => dfu_cmd(env, Kind::Install, &PathBuf::from(f), h, timeout, seen),
                (None, Some(f), Some(h)) => dfu_cmd(env, Kind::Uninstall, &PathBuf::from(f), h, timeout, seen),
                _ => {
                    env.out(USAGE);
                    exit::USAGE
                }
            }
        }
    }
}

#[cfg(any(target_os = "macos", target_os = "linux", windows))]
mod system;
#[cfg(any(target_os = "macos", target_os = "linux", windows))]
pub use system::System;

/// The system's side with the lines kept rather than printed
#[cfg(any(target_os = "macos", target_os = "linux", windows))]
struct Collect(System, Vec<String>);

#[cfg(any(target_os = "macos", target_os = "linux", windows))]
impl Env for Collect {
    fn disks(&mut self) -> Result<Vec<IpodDisk>, String> {
        self.0.disks()
    }
    fn open(&mut self, d: &IpodDisk, write: bool) -> io::Result<Box<dyn Disk>> {
        self.0.open(d, write)
    }
    fn unmount(&mut self, d: &IpodDisk) -> Result<Box<dyn std::any::Any>, String> {
        self.0.unmount(d)
    }
    fn rescan(&mut self, d: &IpodDisk) -> Result<(), String> {
        self.0.rescan(d)
    }
    fn describe(&mut self, d: &IpodDisk) -> Result<Vec<u8>, String> {
        self.0.describe(d)
    }
    fn usb(&mut self) -> Box<dyn Usb> {
        self.0.usb()
    }
    fn clock(&mut self) -> Box<dyn Clock> {
        self.0.clock()
    }
    fn sleep(&mut self, ms: u64) {
        self.0.sleep(ms)
    }
    fn out(&mut self, line: &str) {
        self.1.extend(line.lines().map(str::to_string));
    }
}

/// One command on the system, its lines kept (the helper's, the app's find)
#[cfg(any(target_os = "macos", target_os = "linux", windows))]
pub fn collect(args: &[String]) -> crate::inspect::ClassicRun {
    let mut env = Collect(System, Vec::new());
    let code = run(args, &mut env);
    crate::inspect::ClassicRun { command: args.first().cloned().unwrap_or_default(), code, lines: env.1 }
}

#[cfg(test)]
mod tests;
