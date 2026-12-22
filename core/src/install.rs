//! Copying a release onto the iPod and checking the copy (plan §3.3 steps 3,
//! 5 and 6; §7.4).
//!
//! - **Room first.** The scripts' formula decides before anything is written.
//! - **Another Rockbox** (a `.rockbox` without any of RockWheel's signs,
//!   [`crate::state::rockwheel_sign`], and without this installer's mark) is
//!   renamed to `.rockbox-old-<date>`, only when the person agreed
//!   ([`Job::aside_agreed`]); a run without it writes nothing.
//! - **The mark** `.rockbox/.install-incomplete` names the target version
//!   before any file is written, and goes only after the check. While it is
//!   there the main screen offers "Finish the update".
//! - **Each file** is written under a temporary name, flushed to the disk and
//!   renamed over the old one, so a cut never leaves half of one. It leaves
//!   the old file, the new one, or (a cut inside the rename itself, which FAT
//!   does in more than one directory write) the new one still under its
//!   temporary name with the old one gone; the next run sweeps that and
//!   writes the file again. rockbox-info.txt, then rockbox.ipod come last of
//!   the firmware, then the games.
//! - **The games** are the person's choice, game by game ([`crate::games`]):
//!   the chosen ones are written, the others' files taken off, high scores
//!   and saves kept, and the choice noted on the iPod for the next update.
//! - `._*` files (a Mac's extended attributes on FAT) and leftover temporary
//!   files are removed from `.rockbox`, and at the end so are the root's
//!   `._.rockbox` and `._.rockbox-old-*`, the folders' own.
//! - **The check** reads every file back past the computer's cache and
//!   compares its CRC32 and size with the zip's central directory. A mismatch
//!   is written once more and checked again; a read error stops, for the
//!   person to reconnect the iPod and press Continue.

use crate::archive::{Archive, Entry, FIRMWARE_FILE, INFO_FILE};
use crate::games::{self, InArchive, Note};
use crate::state::{rockwheel_sign, Sign};
use crate::version::RockboxInfo;
use crate::volume::{Meta, Volume};
use serde::Serialize;
use std::collections::BTreeSet;
use std::fmt;
use std::io::{self, Read, Write};
use std::sync::atomic::{AtomicBool, Ordering};

pub const MARK: &str = ".rockbox/.install-incomplete";
pub const GAMES_DECLINED: &str = games::DECLINED;
pub const GAMES_CHOSEN: &str = games::CHOSEN;
pub const TEMP_SUFFIX: &str = ".rw-new";
/// Kept free beyond what the files need, as install.sh and install.ps1 keep:
/// the file system's clusters, and the `._` files a Mac writes until removed
pub const SPARE: u64 = 40 * 1024 * 1024;

/// What the mark says
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Mark {
    /// The version being installed
    pub to: String,
    /// rockbox-info.txt's version before, if there was one
    pub from: Option<String>,
    /// The release tag, or none for a folder
    pub tag: Option<String>,
    pub started: String,
}

impl Mark {
    pub fn render(&self) -> String {
        let mut s = String::from(
            "# The RockWheel app: an install that hasn't finished.\n\
             # The installer offers to finish it; it removes this file when done.\n",
        );
        s += &format!("To: {}\n", self.to);
        if let Some(f) = &self.from {
            s += &format!("From: {f}\n");
        }
        if let Some(t) = &self.tag {
            s += &format!("Tag: {t}\n");
        }
        s += &format!("Started: {}\n", self.started);
        s
    }

    pub fn parse(text: &str) -> Option<Mark> {
        let mut m = Mark { to: String::new(), from: None, tag: None, started: String::new() };
        for line in text.lines() {
            if line.starts_with('#') {
                continue;
            }
            let Some((k, v)) = line.split_once(':') else { continue };
            let v = v.trim().to_string();
            match k.trim() {
                "To" => m.to = v,
                "From" => m.from = Some(v).filter(|v| !v.is_empty()),
                "Tag" => m.tag = Some(v).filter(|v| !v.is_empty()),
                "Started" => m.started = v,
                _ => {}
            }
        }
        (!m.to.is_empty()).then_some(m)
    }

    /// Whether the volume is still in the state this mark describes: its
    /// rockbox-info.txt says the old version, the new one, or nothing (a
    /// moved-aside Rockbox). Anything else means another tool installed since.
    pub fn applies_to(&self, current: Option<&str>) -> bool {
        match current {
            None => true,
            Some(v) => v == self.to || Some(v) == self.from.as_deref(),
        }
    }
}

/// The mark on a volume, if there is one that parses
pub fn read_mark(vol: &dyn Volume) -> io::Result<Option<Mark>> {
    match read_small(vol, MARK)? {
        Some(b) => Ok(Mark::parse(&String::from_utf8_lossy(&b))),
        None => Ok(None),
    }
}

fn read_small(vol: &dyn Volume, path: &str) -> io::Result<Option<Vec<u8>>> {
    match vol.stat(path)? {
        Some(Meta { is_dir: false, .. }) => {}
        _ => return Ok(None),
    }
    let mut v = Vec::new();
    vol.open_read(path)?.take(64 * 1024).read_to_end(&mut v)?;
    Ok(Some(v))
}

/// The games: what the person chose, or `Keep` for what the iPod has
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum GamesChoice {
    /// What the iPod notes ([`games::found`]): all, some or none of them;
    /// nothing added where nobody chose
    Keep,
    /// `--games`: all of the release's, a game new in it included
    Add,
    /// `--no-games`: none, noted in `no-extra-games`
    Remove,
    /// These by name (`--games=sudoku,2048`): the release's others are taken
    /// off, a game new in it among them, and the choice noted in
    /// `extra-games`. All of the release's is `Add`, none of them `Remove`.
    Only(BTreeSet<String>),
}

/// What a run does with the extra games
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct GamesPlan {
    /// The games written, in the archive's order
    pub copy: Vec<String>,
    /// The games taken off: those of the files below
    pub remove: Vec<String>,
    /// Their files on the iPod, each one the archive or `games`' tables
    /// list for a game in `.rockbox/rocks/games`, none of the firmware's
    pub remove_files: Vec<String>,
    /// What the iPod notes of the choice afterwards; none: as it is
    pub note: Option<Note>,
}

/// What a run will do, decided before anything is written
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Plan {
    /// Another Rockbox's `.rockbox` goes aside ([`goes_aside`])
    pub moving_aside: bool,
    /// How `.rockbox` is known for RockWheel's, if it is: by its own files
    /// alone ([`Sign::State`]), a RockWheel whose marker is missing
    pub rockwheel: Option<Sign>,
    /// A mark from an unfinished run is there
    pub unfinished: Option<Mark>,
    /// rockbox-info.txt's version now
    pub current: Option<String>,
    pub games: GamesPlan,
    pub files: usize,
    pub bytes: u64,
}

/// Whether a run would rename the volume's `.rockbox` to
/// `.rockbox-old-<date>`: there is one, with none of RockWheel's signs and
/// no mark of this installer's. The window asks before a run that would
/// (the person's yes is [`Job::aside_agreed`]).
pub fn goes_aside(vol: &dyn Volume) -> io::Result<bool> {
    if !matches!(vol.stat(".rockbox")?, Some(Meta { is_dir: true, .. })) {
        return Ok(false);
    }
    Ok(rockwheel_sign(vol)?.is_none() && read_mark(vol)?.is_none())
}

pub fn plan(vol: &dyn Volume, firmware: &Archive, games: Option<&Archive>, choice: &GamesChoice) -> io::Result<Plan> {
    let rockbox = matches!(vol.stat(".rockbox")?, Some(Meta { is_dir: true, .. }));
    let rockwheel = if rockbox { rockwheel_sign(vol)? } else { None };
    let unfinished = if rockbox { read_mark(vol)? } else { None };
    let moving_aside = goes_aside(vol)?;
    let current = if rockbox {
        read_small(vol, INFO_FILE)?
            .and_then(|b| RockboxInfo::parse(&String::from_utf8_lossy(&b)).version)
    } else {
        None
    };
    let games_plan = match games {
        None => GamesPlan::default(),
        Some(g) => plan_games(vol, moving_aside, firmware, &InArchive::of(g), choice)?,
    };
    let mut files = firmware.files().len();
    let mut bytes = firmware.total_bytes();
    if let Some(g) = games {
        for e in InArchive::of(g).entries_for(&games_plan.copy) {
            files += 1;
            bytes += e.size;
        }
    }
    Ok(Plan { moving_aside, rockwheel, unfinished, current, games: games_plan, files, bytes })
}

/// The games' part of the plan: the games wanted, out of the release's,
/// and the files of the others that are on the iPod
fn plan_games(vol: &dyn Volume, moving_aside: bool, firmware: &Archive, ia: &InArchive, choice: &GamesChoice) -> io::Result<GamesPlan> {
    let kept;
    let choice = match choice {
        // plain Rockbox's folder goes aside with any games in it
        GamesChoice::Keep if moving_aside => return Ok(GamesPlan::default()),
        GamesChoice::Keep => match games::found(vol, &ia.games, &games::rocks_in(firmware))?.kept() {
            Some(c) => {
                kept = c;
                &kept
            }
            None => return Ok(GamesPlan::default()),
        },
        c => c,
    };
    let (copy, note) = match choice {
        GamesChoice::Keep => unreachable!("resolved above"),
        GamesChoice::Add => (ia.games.clone(), Note::All),
        GamesChoice::Remove => (Vec::new(), Note::Declined),
        GamesChoice::Only(asked) => games::wanted(&ia.games, asked),
    };
    let mut plan = GamesPlan { copy, note: Some(note), ..GamesPlan::default() };
    if moving_aside {
        return Ok(plan); // nothing of RockWheel's to take off
    }
    // every game the release or the app knows, but the chosen ones
    let mut others: Vec<String> = ia.games.clone();
    for g in games::known_names() {
        if !others.iter().any(|o| o == g) {
            others.push(g.to_string());
        }
    }
    others.retain(|g| !plan.copy.contains(g));
    let mut groups: Vec<(Option<String>, Vec<String>)> = Vec::new();
    for g in &others {
        let mut paths = ia.paths_of(Some(g));
        paths.extend(games::known_paths(g));
        groups.push((Some(g.clone()), paths));
    }
    // the files of no game's go when no game stays
    if plan.copy.is_empty() {
        groups.push((None, ia.paths_of(None)));
    }
    let dir = format!("{}/", games::DIR);
    for (game, paths) in groups {
        let mut any = false;
        for p in paths {
            if !p.starts_with(&dir) || firmware.entry(&p).is_some() || plan.remove_files.contains(&p) {
                continue;
            }
            if matches!(vol.stat(&p)?, Some(Meta { is_dir: false, .. })) {
                plan.remove_files.push(p);
                any = true;
            }
        }
        if let (true, Some(g)) = (any, game) {
            plan.remove.push(g);
        }
    }
    Ok(plan)
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
pub struct Space {
    pub need: u64,
    pub free: u64,
}

impl Space {
    pub fn short_by(&self) -> u64 {
        self.need.saturating_sub(self.free)
    }

    /// Whole MB, rounded up, as the scripts say it
    pub fn short_mb(&self) -> u64 {
        self.short_by().div_ceil(1024 * 1024)
    }
}

/// install.sh's and install.ps1's formula: the archive's bytes, minus those
/// of the files it replaces (none when the old folder goes aside), plus 40 MB.
/// Writing under a temporary name keeps one old file beside its new copy
/// until the rename, so the largest of the replaced files is added.
pub fn space(vol: &dyn Volume, plan: &Plan, firmware: &Archive, games: Option<&Archive>) -> io::Result<Space> {
    let mut new = 0u64;
    let mut old = 0u64;
    let mut peak = 0u64;
    let mut all: Vec<Entry> = firmware.files().to_vec();
    if let Some(g) = games {
        all.extend(InArchive::of(g).entries_for(&plan.games.copy));
    }
    for e in &all {
        new += e.size;
        if !plan.moving_aside {
            if let Some(Meta { is_dir: false, len }) = vol.stat(&e.name)? {
                old += len;
                peak = peak.max(len);
            }
        }
    }
    Ok(Space { need: new.saturating_sub(old) + SPARE + peak, free: vol.free_bytes()? })
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Phase {
    Copy,
    Check,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Progress {
    pub phase: Phase,
    pub files_done: usize,
    pub files_total: usize,
    pub bytes_done: u64,
    pub bytes_total: u64,
    /// The file being written or read
    pub current: String,
}

#[derive(Debug)]
pub enum EngineError {
    /// Not enough free space; nothing was written
    NoRoom(Space),
    /// Writing to the iPod failed (a cut cable, a refused rename)
    Write { path: String, error: io::Error },
    /// The iPod is full, although the check before said it had room
    Full { path: String },
    /// Reading back failed: the person reconnects and presses Continue
    Read { path: String, error: io::Error },
    /// The volume couldn't be remounted for the check: on a Mac its error
    /// carries why ([`crate::volume::ReloadError`])
    Reload(io::Error),
    /// A file still differs after it was written again
    Mismatch { path: String },
    /// rockbox.zip couldn't be read while copying
    Archive { path: String, error: io::Error },
    /// Stop was pressed: the mark stays, the next run finishes
    Stopped,
    /// The plan renames another firmware's `.rockbox`, and the person didn't
    /// agree to it ([`Job::aside_agreed`]); nothing was written
    NotAgreed,
}

impl EngineError {
    /// A short code for the report
    pub fn code(&self) -> &'static str {
        match self {
            EngineError::NoRoom(_) => "no-room",
            EngineError::Write { .. } => "write",
            EngineError::Full { .. } => "full",
            EngineError::Read { .. } => "read",
            EngineError::Reload(_) => "remount",
            EngineError::Mismatch { .. } => "mismatch",
            EngineError::Archive { .. } => "archive",
            EngineError::Stopped => "stopped",
            EngineError::NotAgreed => "not-agreed",
        }
    }
}

impl fmt::Display for EngineError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            EngineError::NoRoom(s) => write!(f, "the iPod needs {} MB more free space", s.short_mb()),
            EngineError::Write { path, error } => write!(f, "writing {path} failed: {error}"),
            EngineError::Full { path } => write!(f, "the iPod became full while writing {path}"),
            EngineError::Read { path, error } => write!(f, "reading {path} back failed: {error}"),
            EngineError::Reload(e) => write!(f, "the check's remount failed: {e}"),
            EngineError::Mismatch { path } => write!(f, "{path} differs from the release after being written twice"),
            EngineError::Archive { path, error } => write!(f, "reading {path} from the archive failed: {error}"),
            EngineError::Stopped => f.write_str("stopped"),
            EngineError::NotAgreed => f.write_str("the iPod's .rockbox isn't RockWheel's, and renaming it wasn't agreed to"),
        }
    }
}

impl std::error::Error for EngineError {}

fn is_full(e: &io::Error) -> bool {
    if e.kind() == io::ErrorKind::StorageFull {
        return true;
    }
    // ENOSPC; Windows' ERROR_HANDLE_DISK_FULL and ERROR_DISK_FULL
    #[cfg(unix)]
    let codes: &[i32] = &[libc::ENOSPC];
    #[cfg(windows)]
    let codes: &[i32] = &[39, 112];
    #[cfg(not(any(unix, windows)))]
    let codes: &[i32] = &[];
    e.raw_os_error().is_some_and(|c| codes.contains(&c))
}

fn write_err(path: &str, error: io::Error) -> EngineError {
    if is_full(&error) {
        EngineError::Full { path: path.to_string() }
    } else {
        EngineError::Write { path: path.to_string(), error }
    }
}

/// What a finished run did
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct Outcome {
    pub files_written: usize,
    pub bytes_written: u64,
    /// `.rockbox-old-<date>`, when another Rockbox was moved aside
    pub moved_aside: Option<String>,
    /// Files whose check failed once and passed after a second write
    pub rewritten: Vec<String>,
}

/// One run's inputs
pub struct Job<'a> {
    pub firmware: &'a mut Archive,
    pub games: Option<&'a mut Archive>,
    pub plan: Plan,
    /// The version going on, for the mark
    pub to: String,
    pub tag: Option<String>,
    /// The person agreed that another firmware's `.rockbox` is renamed
    /// `.rockbox-old-<date>` (the window's question, the test CLI's
    /// --move-aside). A plan that moves it aside writes nothing without it.
    pub aside_agreed: bool,
}

/// The firmware's files in the order they are written: everything else,
/// then rockbox-info.txt, then rockbox.ipod
pub fn firmware_order(files: &[Entry]) -> Vec<Entry> {
    let rank = |e: &Entry| match e.name.as_str() {
        INFO_FILE => 1,
        FIRMWARE_FILE => 2,
        _ => 0,
    };
    let mut v = files.to_vec();
    v.sort_by_key(rank); // stable: the zip's order otherwise
    v
}

struct Counter<'p> {
    p: Progress,
    each: &'p mut dyn FnMut(&Progress),
}

impl Counter<'_> {
    fn tell(&mut self) {
        (self.each)(&self.p);
    }
}

/// Room, copy, check and finish: steps 3, 5 and 6 (the app checks the room
/// earlier too, before the password)
pub fn install(
    vol: &mut dyn Volume,
    job: &mut Job,
    stop: &AtomicBool,
    each: &mut dyn FnMut(&Progress),
) -> Result<Outcome, EngineError> {
    let room = space(&*vol, &job.plan, job.firmware, job.games.as_deref())
        .map_err(|error| EngineError::Read { path: String::new(), error })?;
    if room.short_by() > 0 {
        return Err(EngineError::NoRoom(room));
    }
    let mut out = copy(&*vol, job, stop, each)?;
    out.rewritten = check(vol, job, stop, each)?;
    finish(&*vol)?;
    Ok(out)
}

/// Step 5: the copy. Leaves the mark in place.
pub fn copy(vol: &dyn Volume, job: &mut Job, stop: &AtomicBool, each: &mut dyn FnMut(&Progress)) -> Result<Outcome, EngineError> {
    let mut out = Outcome::default();
    if stop.load(Ordering::SeqCst) {
        return Err(EngineError::Stopped);
    }
    // another firmware's folder is renamed only with the person's yes
    if job.plan.moving_aside && !job.aside_agreed {
        return Err(EngineError::NotAgreed);
    }
    // what an earlier cut left
    sweep(vol, ".rockbox").map_err(|e| write_err(".rockbox", e))?;

    if job.plan.moving_aside {
        let old = free_old_name(vol, &stamp()).map_err(|e| write_err(".rockbox", e))?;
        vol.rename(".rockbox", &old).map_err(|e| write_err(".rockbox", e))?;
        out.moved_aside = Some(old);
    }
    vol.create_dir_all(".rockbox").map_err(|e| write_err(".rockbox", e))?;
    let mark = Mark {
        to: job.to.clone(),
        from: job.plan.current.clone().filter(|_| !job.plan.moving_aside),
        tag: job.tag.clone(),
        started: stamp_readable(),
    };
    write_bytes(vol, MARK, mark.render().as_bytes()).map_err(|e| write_err(MARK, e))?;

    let mut c = Counter {
        p: Progress {
            phase: Phase::Copy,
            files_done: 0,
            files_total: job.plan.files,
            bytes_done: 0,
            bytes_total: job.plan.bytes,
            current: String::new(),
        },
        each,
    };
    c.tell();

    for d in job.firmware.dirs().to_vec() {
        vol.create_dir_all(&d).map_err(|e| write_err(&d, e))?;
    }
    let files = firmware_order(job.firmware.files());
    for e in &files {
        if stop.load(Ordering::SeqCst) {
            return Err(EngineError::Stopped);
        }
        write_entry(vol, job.firmware, e, &mut c)?;
        out.files_written += 1;
        out.bytes_written += e.size;
    }

    if let Some(g) = job.games.as_deref_mut() {
        copy_games(vol, g, &job.plan.games, stop, &mut c, &mut out)?;
    }

    sweep(vol, ".rockbox").map_err(|e| write_err(".rockbox", e))?;
    vol.sync().map_err(|e| write_err("", e))?;
    Ok(out)
}

/// The games' part of the copy, ordered so that a cut leaves the iPod's
/// note saying what the next run should do: a choice of some is noted
/// before their files change, all of them once their files are there, none
/// once they are off
fn copy_games(
    vol: &dyn Volume,
    g: &mut Archive,
    plan: &GamesPlan,
    stop: &AtomicBool,
    c: &mut Counter,
    out: &mut Outcome,
) -> Result<(), EngineError> {
    let remove = |path: &str| -> Result<(), EngineError> {
        match vol.stat(path).map_err(|e| write_err(path, e))? {
            Some(Meta { is_dir: false, .. }) => match vol.remove_file(path) {
                Ok(()) => Ok(()),
                Err(e) if e.kind() == io::ErrorKind::NotFound => Ok(()),
                Err(e) => Err(write_err(path, e)),
            },
            _ => Ok(()),
        }
    };
    match &plan.note {
        Some(Note::Only(names)) => {
            write_bytes(vol, GAMES_CHOSEN, games::render_chosen(names).as_bytes()).map_err(|e| write_err(GAMES_CHOSEN, e))?;
            remove(GAMES_DECLINED)?;
        }
        Some(Note::All) => remove(GAMES_CHOSEN)?,
        _ => {}
    }
    for p in &plan.remove_files {
        remove(p)?;
    }
    let entries = InArchive::of(g).entries_for(&plan.copy);
    if !entries.is_empty() {
        for d in g.dirs().to_vec() {
            vol.create_dir_all(&d).map_err(|e| write_err(&d, e))?;
        }
    }
    for e in &entries {
        if stop.load(Ordering::SeqCst) {
            return Err(EngineError::Stopped);
        }
        write_entry(vol, g, e, c)?;
        out.files_written += 1;
        out.bytes_written += e.size;
    }
    match &plan.note {
        Some(Note::All) => remove(GAMES_DECLINED)?,
        Some(Note::Declined) => {
            write_bytes(vol, GAMES_DECLINED, b"").map_err(|e| write_err(GAMES_DECLINED, e))?;
            remove(GAMES_CHOSEN)?;
        }
        _ => {}
    }
    Ok(())
}

/// The files a run wrote, for the check
fn written(job: &Job) -> Vec<(bool, Entry)> {
    let mut v: Vec<(bool, Entry)> = firmware_order(job.firmware.files()).into_iter().map(|e| (false, e)).collect();
    if let Some(g) = job.games.as_deref() {
        v.extend(InArchive::of(g).entries_for(&job.plan.games.copy).into_iter().map(|e| (true, e)));
    }
    v
}

/// A remount the run's Stop ended is a stop, not a failure
fn reload_failed(e: io::Error) -> EngineError {
    match crate::volume::ReloadError::of(&e) {
        Some(crate::volume::ReloadError::Stopped) => EngineError::Stopped,
        _ => EngineError::Reload(e),
    }
}

/// Step 6: the check. Returns the files written a second time.
pub fn check(
    vol: &mut dyn Volume,
    job: &mut Job,
    stop: &AtomicBool,
    each: &mut dyn FnMut(&Progress),
) -> Result<Vec<String>, EngineError> {
    let all = written(job);
    vol.reload(stop).map_err(reload_failed)?;
    let bad = check_files(&*vol, &all, stop, each)?;
    if bad.is_empty() {
        return Ok(Vec::new());
    }
    // one more write of each, then one more check
    {
        let mut c = Counter {
            p: Progress {
                phase: Phase::Copy,
                files_done: 0,
                files_total: bad.len(),
                bytes_done: 0,
                bytes_total: bad.iter().map(|(_, e)| e.size).sum(),
                current: String::new(),
            },
            each,
        };
        for (is_game, e) in &bad {
            let arc: &mut Archive = if *is_game {
                job.games.as_deref_mut().expect("games were written")
            } else {
                &mut *job.firmware
            };
            write_entry(&*vol, arc, e, &mut c)?;
        }
        sweep(&*vol, ".rockbox").map_err(|e| write_err(".rockbox", e))?;
        vol.sync().map_err(|e| write_err("", e))?;
    }
    vol.reload(stop).map_err(reload_failed)?;
    let still = check_files(&*vol, &bad, stop, each)?;
    if let Some((_, e)) = still.first() {
        return Err(EngineError::Mismatch { path: e.name.clone() });
    }
    Ok(bad.into_iter().map(|(_, e)| e.name).collect())
}

fn check_files(
    vol: &dyn Volume,
    files: &[(bool, Entry)],
    stop: &AtomicBool,
    each: &mut dyn FnMut(&Progress),
) -> Result<Vec<(bool, Entry)>, EngineError> {
    let mut c = Counter {
        p: Progress {
            phase: Phase::Check,
            files_done: 0,
            files_total: files.len(),
            bytes_done: 0,
            bytes_total: files.iter().map(|(_, e)| e.size).sum(),
            current: String::new(),
        },
        each,
    };
    c.tell();
    let mut bad = Vec::new();
    let mut buf = vec![0u8; 256 * 1024];
    for (is_game, e) in files {
        if stop.load(Ordering::SeqCst) {
            return Err(EngineError::Stopped);
        }
        c.p.current = e.name.clone();
        let read_err = |error| EngineError::Read { path: e.name.clone(), error };
        let mut r = match vol.open_read_uncached(&e.name) {
            Ok(r) => r,
            // a file that isn't there is a wrong copy, not a failed read
            Err(x) if x.kind() == io::ErrorKind::NotFound => {
                bad.push((*is_game, e.clone()));
                continue;
            }
            Err(x) => return Err(read_err(x)),
        };
        let mut h = crc32fast::Hasher::new();
        let mut len = 0u64;
        let base = c.p.bytes_done;
        loop {
            let n = r.read(&mut buf).map_err(read_err)?;
            if n == 0 {
                break;
            }
            h.update(&buf[..n]);
            len += n as u64;
            c.p.bytes_done = base + len.min(e.size);
            c.tell();
        }
        if len != e.size || h.finalize() != e.crc32 {
            bad.push((*is_game, e.clone()));
        }
        c.p.bytes_done = base + e.size;
        c.p.files_done += 1;
        c.tell();
    }
    Ok(bad)
}

/// Step 7's first half: the mark goes, and what a Mac left beside it
pub fn finish(vol: &dyn Volume) -> Result<(), EngineError> {
    if vol.stat(MARK).map_err(|e| write_err(MARK, e))?.is_some() {
        vol.remove_file(MARK).map_err(|e| write_err(MARK, e))?;
    }
    sweep(vol, ".rockbox").map_err(|e| write_err(".rockbox", e))?;
    sweep_root(vol)?;
    vol.sync().map_err(|e| write_err("", e))
}

/// One file: a temporary name, flushed, then renamed over the old one
fn write_entry(vol: &dyn Volume, arc: &mut Archive, e: &Entry, c: &mut Counter) -> Result<(), EngineError> {
    c.p.current = e.name.clone();
    c.tell();
    if let Some(parent) = e.name.rsplit_once('/').map(|(p, _)| p) {
        vol.create_dir_all(parent).map_err(|x| write_err(parent, x))?;
    }
    let tmp = format!("{}{TEMP_SUFFIX}", e.name);
    let base = c.p.bytes_done;
    let res = (|| {
        let w = vol.create(&tmp).map_err(|x| write_err(&e.name, x))?;
        let mut w = Tracked { inner: w, failed: None };
        let r = arc.extract(e, &mut w, &mut |n| {
            c.p.bytes_done = base + n;
            c.tell();
            Ok(())
        });
        if let Err(x) = r {
            return Err(match w.failed.take() {
                Some(we) => write_err(&e.name, we),
                None => EngineError::Archive { path: e.name.clone(), error: x },
            });
        }
        w.inner.finish().map_err(|x| write_err(&e.name, x))?;
        vol.rename(&tmp, &e.name).map_err(|x| write_err(&e.name, x))
    })();
    if res.is_err() {
        // best effort: after a cut this fails too, and the next run sweeps it
        let _ = vol.remove_file(&tmp);
    }
    res?;
    c.p.bytes_done = base + e.size;
    c.p.files_done += 1;
    c.tell();
    Ok(())
}

/// Remembers the first write error, to tell it from a damaged archive
struct Tracked<'a> {
    inner: Box<dyn crate::volume::FileWriter + 'a>,
    failed: Option<io::Error>,
}

impl Write for Tracked<'_> {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        match self.inner.write(buf) {
            Ok(n) => Ok(n),
            Err(e) => {
                let copy = io::Error::new(e.kind(), e.to_string());
                if self.failed.is_none() {
                    self.failed = Some(match e.raw_os_error() {
                        Some(code) => io::Error::from_raw_os_error(code),
                        None => copy,
                    });
                }
                Err(e)
            }
        }
    }
    fn flush(&mut self) -> io::Result<()> {
        self.inner.flush()
    }
}

/// A small file, written the same way
pub(crate) fn write_bytes(vol: &dyn Volume, path: &str, bytes: &[u8]) -> io::Result<()> {
    let tmp = format!("{path}{TEMP_SUFFIX}");
    let mut w = vol.create(&tmp)?;
    w.write_all(bytes)?;
    w.finish()?;
    vol.rename(&tmp, path)
}

/// Removes `._*` files and leftover temporary files under `dir`
pub fn sweep(vol: &dyn Volume, dir: &str) -> io::Result<()> {
    if !matches!(vol.stat(dir)?, Some(Meta { is_dir: true, .. })) {
        return Ok(());
    }
    let mut stack = vec![dir.to_string()];
    while let Some(d) = stack.pop() {
        for e in vol.list_dir(&d)? {
            let path = format!("{d}/{}", e.name);
            if e.is_dir {
                if e.name != "." && e.name != ".." {
                    stack.push(path);
                }
            } else if e.name.starts_with("._") || e.name.ends_with(TEMP_SUFFIX) {
                match vol.remove_file(&path) {
                    Ok(()) => {}
                    // a `._` file the driver already took with its owner
                    Err(x) if x.kind() == io::ErrorKind::NotFound => {}
                    Err(x) => return Err(x),
                }
            }
        }
    }
    Ok(())
}

/// Removes the `._` files at the root that hold the extended attributes of
/// `.rockbox` and `.rockbox-old-*` themselves, which [`sweep`] inside them
/// doesn't reach; the root's other `._` files stay
fn sweep_root(vol: &dyn Volume) -> Result<(), EngineError> {
    for e in vol.list_dir("").map_err(|x| write_err("", x))? {
        let ours = e.name.strip_prefix("._").is_some_and(|n| n == ".rockbox" || n.starts_with(".rockbox-old-"));
        if e.is_dir || !ours {
            continue;
        }
        match vol.remove_file(&e.name) {
            Ok(()) => {}
            Err(x) if x.kind() == io::ErrorKind::NotFound => {}
            Err(x) => return Err(write_err(&e.name, x)),
        }
    }
    Ok(())
}

fn free_old_name(vol: &dyn Volume, stamp: &str) -> io::Result<String> {
    let base = format!(".rockbox-old-{stamp}");
    if vol.stat(&base)?.is_none() {
        return Ok(base);
    }
    for i in 2..100 {
        let name = format!("{base}-{i}");
        if vol.stat(&name)?.is_none() {
            return Ok(name);
        }
    }
    Err(io::Error::other("no free name for the old .rockbox folder"))
}

/// The local time, as the fields the scripts' `date +%Y%m%d-%H%M%S` uses
pub(crate) fn local_now() -> (i32, u32, u32, u32, u32, u32) {
    #[cfg(unix)]
    {
        // musl deprecates the alias for 32-bit targets; it is i64 on ours
        #[allow(deprecated)]
        let t = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_secs() as libc::time_t)
            .unwrap_or(0);
        // SAFETY: a zeroed tm for localtime_r to fill
        let mut tm: libc::tm = unsafe { std::mem::zeroed() };
        // SAFETY: valid pointers to a time_t and a tm
        unsafe { libc::localtime_r(&t, &mut tm) };
        (
            tm.tm_year + 1900,
            (tm.tm_mon + 1) as u32,
            tm.tm_mday as u32,
            tm.tm_hour as u32,
            tm.tm_min as u32,
            tm.tm_sec as u32,
        )
    }
    #[cfg(windows)]
    {
        use windows_sys::Win32::System::SystemInformation::GetLocalTime;
        // SAFETY: GetLocalTime fills the struct
        let mut st = unsafe { std::mem::zeroed() };
        unsafe { GetLocalTime(&mut st) };
        (
            st.wYear as i32,
            st.wMonth as u32,
            st.wDay as u32,
            st.wHour as u32,
            st.wMinute as u32,
            st.wSecond as u32,
        )
    }
    #[cfg(not(any(unix, windows)))]
    {
        (1970, 1, 1, 0, 0, 0)
    }
}

/// `20261116-031200`
pub fn stamp() -> String {
    let (y, mo, d, h, mi, s) = local_now();
    format!("{y:04}{mo:02}{d:02}-{h:02}{mi:02}{s:02}")
}

fn stamp_readable() -> String {
    let (y, mo, d, h, mi, s) = local_now();
    format!("{y:04}-{mo:02}-{d:02} {h:02}:{mi:02}:{s:02}")
}

#[cfg(test)]
mod tests;
