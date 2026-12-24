//! The iPod classic's run (SPEC §1.4, §4): its view and layout decide
//! (rw_core::classic::action). A Mac-formatted one, or one whose FAT32
//! isn't where Apple puts it, is converted once the person typed ERASE (§2),
//! by rwclassic's own commands (rw_core::classic::cli) on this app's way to
//! the disk: authopen on a Mac, udisks2 on Linux, the elevated helper on
//! Windows. In Apple's disk mode the iPod's description is read: a first
//! install needs Apple's last software (§3.8), and the description goes
//! onto the FAT32 where it is missing (§6.4). The files are copied as for
//! the Video; the bootloader then goes in through the ROM's update mode
//! (crate::dfu), which the window starts after this run's Done. Until that
//! succeeds, the install's mark stays, so the next connection finishes it.

use super::{ask_aside, copy_and_eject, fail, fail_continue, files_for, installing, room_for, Copy, Ctx, Erase, Event, Src, Stop};
use crate::dfu::record;
use rw_core::archive::Archive;
use rw_core::classic::{self, cli, describe, report, Action, Boot, Classified, Content, Layout, View};
use rw_core::games::{GamesFound, InArchive};
use rw_core::inspect::ClassicRun;
use rw_core::install::GamesChoice;
use rw_core::model::Model;
use rw_core::state::{read_installed, Installed, IpodDisk};
use rw_core::volume::DirVolume;
use serde::Serialize;
use std::path::Path;
use std::sync::atomic::AtomicBool;

pub(crate) use rw_core::classic::DfuNeed as Dfu;

/// The one iPod, when it is a classic
pub(crate) fn candidate() -> Option<IpodDisk> {
    if crate::dev_volume().is_some() {
        return None;
    }
    match crate::find_ipods().ok()?.as_slice() {
        [one] if one.classic.is_some() => Some(one.clone()),
        _ => None,
    }
}

/// What the window shows of a classic, and a run decides by
#[derive(Debug, Clone, Serialize)]
pub(crate) struct ClassicView {
    pub(crate) view: View,
    pub(crate) layout: Layout,
    pub(crate) content: Content,
    pub(crate) action: Action,
    pub(crate) dfu: Option<Dfu>,
    pub(crate) boot: Boot,
    /// An unreadable volume a run can mount again as this user (C7
    /// amendment 15); else only the system's settings or a reconnect help
    pub(crate) remount: bool,
    /// This iPod's name for the window (record::Id::token): the ERASE
    /// typed for it holds for it only
    pub(crate) id: String,
}

/// The classic's state, by its facts and its volume's `installed` (as
/// the state's reading gave it, or read here when not given)
pub(crate) fn view_of(ipod: &IpodDisk, installed: Option<&Installed>) -> Option<(ClassicView, Classified)> {
    let f = ipod.classic.as_ref()?;
    let c = classic::classify(f);
    let read;
    let installed = match (installed, c.mount()) {
        (Some(i), _) => Some(i),
        (None, Some(m)) => {
            read = read_installed(m);
            Some(&read)
        }
        (None, None) => None,
    };
    let content = Content::of(installed);
    let action = classic::action(&c, content);
    let boot = match c.mount() {
        Some(m) if installed.is_some() => report::read_boot(m),
        _ => Boot::Unread,
    };
    let unfinished = matches!(installed, Some(Installed::Unfinished { .. }));
    let dfu = classic::dfu_need(&c, content, &boot, unfinished);
    let remount = content == Content::Unreadable && c.mount().is_some_and(|m| classic::remount_helps(m));
    let id = record::Id::of(ipod).token();
    Some((ClassicView { view: c.view, layout: c.layout, content, action, dfu, boot, remount, id }, c))
}

/// The run of a classic: `ipod` is [`candidate`]'s
#[allow(clippy::too_many_arguments)]
pub(crate) fn flow(
    cx: &mut Ctx,
    src: &Src,
    asked: Option<GamesChoice>,
    stop: &AtomicBool,
    check_only: bool,
    erase: Option<&Erase>,
    confirmed: Option<&str>,
    hwnd: isize,
    ipod: IpodDisk,
) -> Result<Event, Stop> {
    // 1. The files
    cx.step("files", "now", None);
    let cache = crate::cache_dir(cx.app).map_err(|e| fail("files", "files", e))?;
    let facts = ipod.classic.clone().expect("a candidate");
    // the serial never reaches a report
    cx.private.extend(facts.serial.clone());
    let id = record::Id::of(&ipod);
    record::saw(classic::classify(&facts).view, &ipod);
    // the FAT32 the files go to; a volume the conversion replaces isn't
    // written, and Linux mounts a Mac-formatted one read-only
    let fat = matches!(classic::classify(&facts).layout, Layout::AppleFat | Layout::Physical);
    let ipod = match fat && !check_only {
        false => ipod,
        true => for_this_user(cx, ipod).ok_or_else(|| fail_continue("ipod", "unreadable", "this user can't write the classic's FAT32, and mounting it again didn't help", false))?,
    };
    let installed = facts_installed(&ipod)?;
    let (v, c) = view_of(&ipod, installed.as_ref()).expect("a candidate");
    cx.details.push((
        "Classic".into(),
        format!("{} view, {} layout, {} on it: {:?}; bootloader {}; DFU {:?}", v.view.name(), v.layout.name(), v.content.name(), v.action, v.boot.code(), v.dfu),
    ));
    let converting = refusal(&v, &c, &ipod, erase)?;
    let mut aside_agreed = false;
    if let (Some(m), false) = (c.mount(), converting) {
        ask_aside(cx, m, &mut aside_agreed)?;
    }
    let files = files_for(cx, src, Model::Classic, &cache, stop)?;
    let version = files.version_text();
    cx.details.push(("Installing".into(), installing(&files)));
    cx.emit(Event::Begin { version: version.clone(), from_folder: matches!(src, Src::Folder(_)), model: Model::Classic });
    if v.dfu.is_some() && files.bootloader.is_none() {
        return Err(fail("files", "missing", "the files have no bootloader image for the classic"));
    }
    cx.step("files", "done", None);

    // 2. The iPod: the room, and in Apple's disk mode its description
    cx.step("ipod", "now", None);
    let mut fw = Archive::open_firmware(&files.firmware, files.model).map_err(|e| fail("files", "archive", e.to_string()))?;
    let mut games = files.games.as_deref().map(Archive::open).transpose().map_err(|e| fail("files", "archive", e.to_string()))?;
    // a game of the release's that the app doesn't know yet counts too; one
    // whose plugin the firmware has (moved into rockbox.zip) doesn't
    let found = match (c.mount(), converting) {
        (Some(m), false) => {
            let release = games.as_ref().map(|g| InArchive::of(g).games).unwrap_or_default();
            rw_core::games::found(&DirVolume::new(m), &release, &rw_core::games::rocks_in(&fw)).unwrap_or(GamesFound::NotChosen)
        }
        _ => GamesFound::NotChosen,
    };
    let chosen = asked.is_some();
    let choice = found.choice(asked);
    cx.details.push(("Games".into(), format!("{choice:?}{}", if chosen { ", chosen" } else { "" })));
    let games_missing = chosen && games.is_none();
    if let (Some(m), false) = (c.mount(), converting) {
        room_for(m, &fw, games.as_ref(), &choice)?;
    }
    let mut way = Way::new(hwnd, &cache);
    let first = v.dfu == Some(Dfu::Required);
    let serial = facts.serial.as_deref().unwrap_or_default();
    // §6.4: this iPod's own whole description isn't on the volume
    let wanted = v.view == View::Window
        && match (c.mount(), converting) {
            (Some(m), false) => describe::needed(&DirVolume::new(m), serial).unwrap_or(true),
            _ => true,
        };
    // an update asks for a password or UAC only for a description it needs
    let update = !(first || converting);
    let describe_now = v.view == View::Window && (!update || wanted || Way::DESCRIBES_FREELY);
    let xml = match way.describe_if(cx, &ipod, converting, describe_now) {
        Err(st) if update => {
            cx.details.push(("Description".into(), format!("not read, the update goes on: {}", stop_words(&st))));
            None
        }
        r => r?,
    };
    if v.view == View::Window {
        let g = describe::gate(xml.as_deref());
        if first {
            cx.details.push(("Apple's software".into(), format!("family {:?}, version {:?}, latest {:?}: {}", g.family, g.version, g.latest, g.ok.code())));
        }
        // G5 for a first install; what was read stays for the DFU after
        // Done, which is gated too (C7 amendment 16)
        record::record().run_gate(&id, g.clone(), xml.is_some(), first, confirmed).map_err(gated)?;
        if first && g.ok == describe::Verdict::Unknown {
            cx.details.push(("Apple's software".into(), format!("the person read {} in Settings › About", g.needs())));
        }
    }
    cx.step("ipod", "done", None);

    // 3. The conversion, after ERASE
    let ipod = if converting { convert(cx, &mut way, &ipod)? } else { ipod };
    let mut unsaved = false;
    if let (Some(x), Some(m)) = (&xml, &ipod.mount_point) {
        let said = match describe::write(&DirVolume::new(m), x, serial) {
            Ok(true) => "written".to_string(),
            Ok(false) => "already there".to_string(),
            Err(e) => {
                unsaved = true;
                format!("not written: {e}")
            }
        };
        cx.details.push(("Description".into(), said));
    }
    // an earlier version's, from before its conversion
    if let Some(m) = &ipod.mount_point {
        match describe::correct(&DirVolume::new(m)) {
            Ok(true) => cx.details.push(("Description".into(), "it named the Mac format: FAT32 now".into())),
            Ok(false) => {}
            Err(e) => cx.details.push(("Description".into(), format!("the format it names wasn't checked or corrected: {e}"))),
        }
    }
    // C7 amendment 18: what RockWheel's firmware will give Finder, the
    // file or its template, by the firmware's own rule. Only Apple's disk
    // mode is sure to show the GUID that rule compares with.
    let template = match (&ipod.mount_point, v.view) {
        (Some(m), View::Window) => match describe::serves(&DirVolume::new(m), serial) {
            Ok(file) => !file,
            Err(e) => {
                cx.details.push(("Description".into(), format!("what Finder will be given is unknown: {e}")));
                false
            }
        },
        _ => false,
    };

    // 4.–6. The files, their check, the eject
    let copy = Copy { fw: &mut fw, games: games.as_mut(), choice, version: &version, tag: files.tag.clone(), aside_agreed, check_only, finish: !first };
    let (outcome, games_plan, ejected) = copy_and_eject(cx, &ipod, copy, stop)?;
    Ok(Event::Done {
        version,
        model: Model::Classic,
        ejected,
        moved_aside: outcome.moved_aside,
        rewritten: outcome.rewritten.len(),
        first_install: matches!(v.action, Action::FirstInstall | Action::OtherModel | Action::ConvertAndInstall | Action::Reformat),
        converted: converting,
        games: games_plan,
        games_missing,
        dfu: v.dfu,
        bootloader_unseen: v.view == View::Window && !first,
        over_rockbox: v.view == View::Window && v.action == Action::OverRockbox,
        description_unread: template,
        description_unsaved: template && unsaved,
    })
}

/// A stop the update went on after, for its report
fn stop_words(st: &Stop) -> String {
    match st {
        Stop::Cancelled => "the prompt was declined".into(),
        Stop::Failed { code, detail, .. } => format!("{code}: {detail}"),
        _ => "it stopped".into(),
    }
}

/// The volume's RockWheel, when there is a volume to read
fn facts_installed(ipod: &IpodDisk) -> Result<Option<Installed>, Stop> {
    let c = classic::classify(ipod.classic.as_ref().expect("a candidate"));
    match c.mount().map(|m| read_installed(m)) {
        Some(Installed::Unreadable { error }) => Err(fail_continue("ipod", "unreadable", error, false)),
        i => Ok(i),
    }
}

/// What C1's action refuses before anything is downloaded; else whether
/// the run converts, which only the disk ERASE was typed for may
fn refusal(v: &ClassicView, c: &Classified, ipod: &IpodDisk, erase: Option<&Erase>) -> Result<bool, Stop> {
    match v.action {
        Action::Refuse if c.layout == Layout::AppleFat => Err(fail_continue("ipod", "no_volume", "the classic's FAT32 isn't mounted", false)),
        Action::Refuse => Err(fail("ipod", "convert_refused", format!("the classic's disk is laid out as {}", c.layout.name()))),
        Action::NeedsDiskMode => Err(fail("ipod", "disk_mode", "a format is needed, which only Apple's disk mode allows")),
        Action::Unreadable => Err(fail_continue("ipod", "unreadable", "this user can't read the classic's FAT32", false)),
        Action::ConvertAndInstall | Action::Reformat => match erase {
            Some(e) if e.disk == ipod.disk && e.bytes == ipod.disk_bytes && e.id.as_deref() == Some(v.id.as_str()) => Ok(true),
            Some(e) if e.disk == ipod.disk && e.bytes == ipod.disk_bytes => Err(fail("ipod", "ipod_changed", "ERASE was typed for another iPod on the same disk")),
            Some(e) => Err(fail("ipod", "ipod_changed", format!("ERASE was typed for {} ({:?} bytes), and {} ({:?} bytes) is connected", e.disk, e.bytes, ipod.disk, ipod.disk_bytes))),
            None => Err(fail("ipod", "mac_formatted", "the classic is to be converted, and ERASE wasn't typed")),
        },
        _ => Ok(false),
    }
}

/// The gate's stop, as the window shows it
fn gated(g: classic::Gated) -> Stop {
    match g {
        classic::Gated::OldFirmware { has, needs } => Stop::OldFirmware { has, needs },
        classic::Gated::VersionUnknown { needs } => Stop::VersionUnknown { needs },
    }
}

/// Apple's version for the DFU's gate, read now from the classic connected
/// in Apple's disk mode, with the system's prompt where one is needed;
/// gate(None) when it gives none or the prompt is declined
pub(crate) fn gate_now(app: &tauri::AppHandle, ipod: &IpodDisk, hwnd: isize) -> describe::Gate {
    let Ok(cache) = crate::cache_dir(app) else { return describe::gate(None) };
    let xml = Way::new(hwnd, &cache).description(ipod).ok().and_then(Result::ok);
    describe::gate(xml.as_deref())
}

/// rwclassic's lines: the value of `key`
fn said<'a>(r: &'a ClassicRun, key: &str) -> Option<&'a str> {
    r.value(key)
}

/// The conversion by rwclassic's plan and convert; the iPod after it, with
/// its new FAT32 mounted
fn convert(cx: &mut Ctx, way: &mut Way, ipod: &IpodDisk) -> Result<IpodDisk, Stop> {
    cx.step("erase", "now", None);
    let identity = way.identity(cx, ipod)?;
    let r = way.convert(cx, ipod, &identity)?;
    cx.details.push(("Convert".into(), r.lines.iter().filter(|l| !l.starts_with("mount=")).cloned().collect::<Vec<_>>().join("; ")));
    let state = said(&r, "state").unwrap_or_default();
    let error = said(&r, "error").unwrap_or_default().to_string();
    // erased once the format began, whatever comes next (C7's exit 3)
    cx.erased = r.code == cli::exit::DONE || (r.code == cli::exit::FAILED_AFTER_WRITE && state != "restored");
    match (r.code, state) {
        (cli::exit::DONE, "converted") => {}
        (cli::exit::FAILED_AFTER_WRITE, "restored") => return Err(fail_continue("erase", "classic_erase_failed", error, false)),
        (cli::exit::FAILED_AFTER_WRITE, "unfinished") => return Err(fail("erase", "classic_unfinished", error)),
        (cli::exit::FAILED_AFTER_WRITE, "converted") => return Err(fail("erase", "classic_not_seen", error)),
        (cli::exit::FAILED_AFTER_WRITE, _) => return Err(fail("erase", "classic_damaged", error)),
        (_, "unchanged") if error.contains("identity") || error.contains("planned for") => return Err(fail_continue("erase", "ipod_changed", error, false)),
        (_, "unchanged") if error.starts_with("unmount") => return Err(fail_continue("erase", "unmount", error, false)),
        (code, _) => return Err(way.open_stop().unwrap_or_else(|| fail_continue("erase", "prepare_failed", format!("rwclassic convert ended {code}: {error}"), false))),
    }
    cx.step("erase", "done", None);
    // the new FAT32, mounted (rwclassic waited half a minute for it)
    for _ in 0..10 {
        if let Some(i) = candidate() {
            let c = classic::classify(i.classic.as_ref().expect("a candidate"));
            if i.disk == ipod.disk && c.layout == Layout::AppleFat && c.view == View::Window && i.mount_point.is_some() {
                return for_this_user(cx, i).ok_or_else(|| fail("erase", "classic_not_seen", "this user can't write the classic's new FAT32, and mounting it again didn't help"));
            }
        }
        std::thread::sleep(std::time::Duration::from_secs(1));
    }
    Err(fail("erase", "classic_not_seen", "the classic's new FAT32 isn't mounted"))
}

/// C7 amendment 15: the classic with a FAT32 this user can write. A mount
/// it can't (root's, as a helper's rescan may leave) is unmounted and
/// mounted again by this user's own process, and the classic found again;
/// None when that didn't take.
fn for_this_user(cx: &mut Ctx, ipod: IpodDisk) -> Option<IpodDisk> {
    match &ipod.mount_point {
        Some(m) if classic::remount_helps(m) => cx.private.push(m.to_string_lossy().into_owned()),
        // writable, or denied by the system's policy: as it is
        _ => return Some(ipod),
    }
    let r = remount_for_user(&ipod.disk);
    cx.details.push(("Mount".into(), format!("this user can't write the FAT32's mount: mounted again, {}", r.as_ref().err().map_or("done", String::as_str))));
    if r.is_err() {
        return None;
    }
    for _ in 0..10 {
        if let Some(i) = candidate().filter(|i| i.disk == ipod.disk) {
            if let Some(m) = &i.mount_point {
                cx.private.push(m.to_string_lossy().into_owned());
                if classic::user_can_write(m) {
                    return Some(i);
                }
            }
        }
        std::thread::sleep(std::time::Duration::from_secs(1));
    }
    None
}

/// The classic's FAT32 unmounted and mounted again through diskutil or
/// udisks2 from this process, so that the mount is this user's
fn remount_for_user(disk: &str) -> Result<(), String> {
    #[cfg(target_os = "macos")]
    {
        rw_core::mac_volume::unmount_disk(disk).map_err(|e| e.to_string())?;
        rw_core::mac_volume::mount_disk(disk).map_err(|e| e.to_string())
    }
    #[cfg(target_os = "linux")]
    {
        rw_core::linux_disk::unmount_disk(disk).map_err(|e| e.detail)?;
        rw_core::linux_disk::mount_music(disk, std::time::Duration::from_secs(30)).map(|_| ())
    }
    #[cfg(windows)]
    {
        let _ = disk;
        Ok(())
    }
}

/// This app's way to the classic's disk for rwclassic's commands
struct Way {
    #[cfg(any(target_os = "macos", target_os = "linux"))]
    env: AppEnv,
    #[cfg(windows)]
    win: windows::Helper,
    #[cfg(target_os = "macos")]
    mac_helper: Option<std::path::PathBuf>,
}

impl Way {
    /// The Mac reads the description through Apple's driver without a password
    const DESCRIBES_FREELY: bool = cfg!(target_os = "macos");

    fn new(hwnd: isize, cache: &Path) -> Way {
        let _ = (hwnd, cache);
        Way {
            #[cfg(any(target_os = "macos", target_os = "linux"))]
            env: AppEnv::default(),
            #[cfg(windows)]
            win: windows::Helper::new(hwnd, cache),
            #[cfg(target_os = "macos")]
            mac_helper: Some(cache.to_path_buf()),
        }
    }

    /// The description when `now`, and when the iPod gives one (None: the
    /// gate asks the person). `converting`: Windows reads the plan in the
    /// same prompt.
    fn describe_if(&mut self, cx: &mut Ctx, ipod: &IpodDisk, converting: bool, now: bool) -> Result<Option<Vec<u8>>, Stop> {
        let _ = converting;
        if !now {
            return Ok(None);
        }
        match self.description(ipod)? {
            Ok(x) => {
                cx.details.push(("Description".into(), format!("{} bytes read", x.len())));
                Ok(Some(x))
            }
            Err(e) => {
                cx.details.push(("Description".into(), format!("not read: {e}")));
                Ok(None)
            }
        }
    }

    /// The description, or why the iPod gave none; Err when the disk
    /// couldn't be opened, as the run tells it
    fn description(&mut self, ipod: &IpodDisk) -> Result<Result<Vec<u8>, String>, Stop> {
        #[cfg(any(target_os = "macos", target_os = "linux"))]
        {
            let got = self.env.description(ipod);
            match self.env.stop.take() {
                Some(st) if got.is_err() => Err(st),
                _ => Ok(got),
            }
        }
        #[cfg(windows)]
        self.win.describe(ipod)
    }

    /// rwclassic's plan: its identity, which the convert must find again
    fn identity(&mut self, cx: &mut Ctx, ipod: &IpodDisk) -> Result<String, Stop> {
        #[cfg(any(target_os = "macos", target_os = "linux"))]
        let r = self.env.run(&["plan", "--disk", &ipod.disk]);
        #[cfg(windows)]
        let r = self.win.plan(ipod)?;
        cx.details.push(("Plan".into(), r.lines.join("; ")));
        if let Some(id) = said(&r, "identity").filter(|_| r.code == cli::exit::DONE) {
            return Ok(id.to_string());
        }
        let error = said(&r, "error").unwrap_or_default().to_string();
        Err(self.open_stop().unwrap_or_else(|| if r.code == cli::exit::REFUSED { fail("erase", "convert_refused", error) } else { fail_continue("erase", "check_failed", error, false) }))
    }

    fn convert(&mut self, cx: &mut Ctx, ipod: &IpodDisk, identity: &str) -> Result<ClassicRun, Stop> {
        let _ = &cx;
        #[cfg(any(target_os = "macos", target_os = "linux"))]
        {
            let r = self.env.run(&["convert", "--disk", &ipod.disk, "--identity", identity, "--confirm", "ERASE"]);
            // authopen couldn't open it for writing, with nothing written:
            // the helper, as root, as the Video's conversion falls back
            #[cfg(target_os = "macos")]
            if said(&r, "state").is_none() && self.env.stop.is_none() && r.code == cli::exit::UNREADABLE {
                if let Some(cache) = self.mac_helper.take() {
                    cx.details.push(("Convert".into(), format!("authopen couldn't write ({}): the helper converts", said(&r, "error").unwrap_or_default())));
                    return helper_convert(&cache, ipod, identity);
                }
            }
            Ok(r)
        }
        #[cfg(windows)]
        self.win.convert(ipod, identity)
    }

    /// Why the disk couldn't be opened, when that ended the command
    fn open_stop(&mut self) -> Option<Stop> {
        #[cfg(any(target_os = "macos", target_os = "linux"))]
        return self.env.stop.take();
        #[cfg(windows)]
        return self.win.stop.take();
    }
}

/// The helper's classic-convert, elevated (Windows; a Mac where authopen
/// can't write), its lines read back from its report
#[cfg(not(target_os = "linux"))]
fn helper_run(cache: &Path, args: &[&str], hwnd: isize, keep: Option<&str>) -> Result<(ClassicRunAll, Option<Vec<u8>>), Stop> {
    use rw_core::inspect::{Report, RESULT_FILE};
    let helper = crate::elevate::helper_path().map_err(|e| fail("ipod", "prepare_failed", e))?;
    let run = crate::elevate::RunDir::create(cache).map_err(|e| fail("ipod", "prepare_failed", e.to_string()))?;
    let outcome = crate::elevate::run_elevated(&helper, run.path(), args, hwnd);
    if matches!(outcome, crate::elevate::Outcome::Cancelled) {
        return Err(Stop::Cancelled);
    }
    let report: Option<Report> = std::fs::read_to_string(run.path().join(RESULT_FILE)).ok().and_then(|j| serde_json::from_str(&j).ok());
    // the description stays in memory only: the launch folder goes with `run`
    let kept = keep.and_then(|name| std::fs::read(run.path().join(name)).ok());
    match report {
        Some(r) if r.refused.is_some() => Err(fail_continue("ipod", "ipod_changed", r.refused.unwrap_or_default(), false)),
        Some(r) => Ok((ClassicRunAll(r.classic), kept)),
        None => Err(fail_continue("ipod", "prepare_failed", format!("the helper ended without a report ({})", crate::prepare::describe(&outcome)), false)),
    }
}

/// Each rwclassic command the helper ran
#[cfg(not(target_os = "linux"))]
struct ClassicRunAll(Vec<ClassicRun>);

#[cfg(not(target_os = "linux"))]
impl ClassicRunAll {
    fn take(&mut self, command: &str) -> ClassicRun {
        let at = self.0.iter().position(|r| r.command == command);
        at.map(|i| self.0.remove(i)).unwrap_or_else(|| ClassicRun { command: command.into(), code: cli::exit::USAGE, lines: vec!["error=the helper didn't run it".into()] })
    }
}

#[cfg(target_os = "macos")]
fn helper_convert(cache: &Path, ipod: &IpodDisk, identity: &str) -> Result<ClassicRun, Stop> {
    let (mut runs, _) = helper_run(cache, &["classic-convert", &ipod.disk, identity], 0, None)?;
    Ok(runs.take("convert"))
}

#[cfg(windows)]
mod windows {
    use super::*;

    /// The elevated helper: classic-describe gives the description and the
    /// plan in one prompt; classic-convert converts
    pub(super) struct Helper {
        hwnd: isize,
        cache: std::path::PathBuf,
        plan: Option<ClassicRun>,
        pub(super) stop: Option<Stop>,
    }

    impl Helper {
        pub(super) fn new(hwnd: isize, cache: &Path) -> Helper {
            Helper { hwnd, cache: cache.to_path_buf(), plan: None, stop: None }
        }

        pub(super) fn describe(&mut self, ipod: &IpodDisk) -> Result<Result<Vec<u8>, String>, Stop> {
            let (mut runs, xml) = helper_run(&self.cache, &["classic-describe", &ipod.disk], self.hwnd, Some(rw_core::inspect::DESCRIBE_FILE))?;
            let d = runs.take("describe");
            self.plan = Some(runs.take("plan"));
            Ok(xml.filter(|_| d.code == cli::exit::DONE).ok_or_else(|| said(&d, "error").unwrap_or("no description").to_string()))
        }

        pub(super) fn plan(&mut self, ipod: &IpodDisk) -> Result<ClassicRun, Stop> {
            if let Some(p) = self.plan.take() {
                return Ok(p);
            }
            let (mut runs, _) = helper_run(&self.cache, &["classic-describe", &ipod.disk], self.hwnd, None)?;
            Ok(runs.take("plan"))
        }

        pub(super) fn convert(&mut self, ipod: &IpodDisk, identity: &str) -> Result<ClassicRun, Stop> {
            let (mut runs, _) = helper_run(&self.cache, &["classic-convert", &ipod.disk, identity], self.hwnd, None)?;
            Ok(runs.take("convert"))
        }
    }
}

/// rwclassic's system side in this app's own process (Mac, Linux): the disk
/// through authopen's or udisks2's descriptors, which ask for the password
#[cfg(any(target_os = "macos", target_os = "linux"))]
#[derive(Default)]
struct AppEnv {
    #[cfg(target_os = "macos")]
    session: Option<rw_core::authopen::Session>,
    #[cfg(target_os = "linux")]
    session: Option<rw_core::linux_disk::Session>,
    lines: Vec<String>,
    /// Why a disk wasn't opened or unmounted, as the run tells it
    stop: Option<Stop>,
}

#[cfg(any(target_os = "macos", target_os = "linux"))]
impl AppEnv {
    fn run(&mut self, args: &[&str]) -> ClassicRun {
        self.lines.clear();
        let args: Vec<String> = args.iter().map(|s| s.to_string()).collect();
        let code = cli::run(&args, self);
        ClassicRun { command: args[0].clone(), code, lines: std::mem::take(&mut self.lines) }
    }

    fn refused(&mut self, st: Stop, kind: std::io::ErrorKind, detail: String) -> std::io::Error {
        self.stop = Some(st);
        std::io::Error::new(kind, detail)
    }
}

#[cfg(any(target_os = "macos", target_os = "linux"))]
impl cli::Env for AppEnv {
    fn disks(&mut self) -> Result<Vec<IpodDisk>, String> {
        crate::find_ipods()
    }

    fn open(&mut self, disk: &IpodDisk, write: bool) -> std::io::Result<Box<dyn cli::Disk>> {
        use std::io::ErrorKind::{Other, PermissionDenied};
        #[cfg(target_os = "macos")]
        {
            use rw_core::authopen::{OpenError, Session};
            let st = |e: OpenError| match e {
                OpenError::Cancelled => Stop::Cancelled,
                OpenError::Denied { detail } => Stop::NeedsFda(detail),
                OpenError::NotAllowed => fail("erase", "not_allowed", "the password wasn't accepted"),
                e => fail_continue("erase", "check_failed", e.to_string(), false),
            };
            if self.session.is_none() {
                let prompt = crate::texts::text("prompt_admin_convert", "RockWheel wants to erase your iPod’s disk and format it for Windows.");
                match Session::begin(&disk.disk, true, &prompt) {
                    Ok(s) => self.session = Some(s),
                    Err(e) => return Err(self.refused(st(e.clone()), PermissionDenied, e.to_string())),
                }
            }
            match self.session.as_mut().expect("begun").open(write) {
                Ok(d) => Ok(Box::new(d)),
                // a read-write open that fails is the helper's to try
                Err(e @ OpenError::Failed { .. }) if write => Err(std::io::Error::new(Other, e.to_string())),
                Err(e) => Err(self.refused(st(e.clone()), PermissionDenied, e.to_string())),
            }
        }
        #[cfg(target_os = "linux")]
        {
            use rw_core::linux_disk::Session;
            if self.session.is_none() {
                match Session::begin(&disk.disk) {
                    Ok(s) => self.session = Some(s),
                    Err(e) => return Err(self.refused(crate::prepare::linux_open_stop("erase")(e.clone()), PermissionDenied, e.to_string())),
                }
            }
            match self.session.as_mut().expect("begun").open(write) {
                Ok(d) => Ok(Box::new(d)),
                Err(e) => Err(self.refused(crate::prepare::linux_open_stop("erase")(e.clone()), Other, e.to_string())),
            }
        }
    }

    fn unmount(&mut self, disk: &IpodDisk) -> Result<Box<dyn std::any::Any>, String> {
        #[cfg(target_os = "macos")]
        {
            rw_core::mac_volume::unmount_disk(&disk.disk).map_err(|e| e.to_string())?;
        }
        #[cfg(target_os = "linux")]
        {
            rw_core::linux_disk::unmount_disk(&disk.disk).map_err(|e| e.detail)?;
        }
        Ok(Box::new(()))
    }

    fn rescan(&mut self, disk: &IpodDisk) -> Result<(), String> {
        #[cfg(target_os = "macos")]
        {
            rw_core::mac_volume::mount_disk(&disk.disk).map_err(|e| e.to_string())
        }
        #[cfg(target_os = "linux")]
        {
            rw_core::linux_disk::mount_music(&disk.disk, std::time::Duration::from_secs(30)).map(|_| ())
        }
    }

    fn describe(&mut self, disk: &IpodDisk) -> Result<Vec<u8>, String> {
        #[cfg(target_os = "macos")]
        {
            let _ = disk;
            describe::mac::read()
        }
        #[cfg(target_os = "linux")]
        {
            self.description(disk)
        }
    }

    fn usb(&mut self) -> Box<dyn classic::dfu::Usb> {
        Box::new(classic::dfu::SystemUsb::new(Box::new(classic::now)))
    }

    fn clock(&mut self) -> Box<dyn classic::dfu::Clock> {
        Box::new(classic::dfu::RealClock::new())
    }

    fn sleep(&mut self, ms: u64) {
        std::thread::sleep(std::time::Duration::from_millis(ms));
    }

    fn out(&mut self, line: &str) {
        self.lines.extend(line.lines().map(str::to_string));
    }
}

#[cfg(any(target_os = "macos", target_os = "linux"))]
impl AppEnv {
    /// The description: Apple's driver on a Mac; SG_IO on the session's
    /// read-only descriptor on Linux
    fn description(&mut self, ipod: &IpodDisk) -> Result<Vec<u8>, String> {
        #[cfg(target_os = "macos")]
        {
            let _ = ipod;
            describe::mac::read()
        }
        #[cfg(target_os = "linux")]
        {
            use rw_core::linux_disk::Session;
            if self.session.is_none() {
                match Session::begin(&ipod.disk) {
                    Ok(s) => self.session = Some(s),
                    Err(e) => {
                        self.stop = Some(crate::prepare::linux_open_stop("ipod")(e.clone()));
                        return Err(e.to_string());
                    }
                }
            }
            let d = match self.session.as_mut().expect("begun").open(false) {
                Ok(d) => d,
                Err(e) => {
                    self.stop = Some(crate::prepare::linux_open_stop("ipod")(e.clone()));
                    return Err(e.to_string());
                }
            };
            describe::collect(&mut |page, buf| describe::sg_inquiry(d.raw_fd(), page, buf))
        }
    }
}
