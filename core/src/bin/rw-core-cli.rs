//! A test CLI for rw-core: what the window would show and do, in a terminal,
//! on folders and image files.
//!
//!   rw-core-cli state              the connected iPod, found as the app finds it
//!   rw-core-cli volume <folder>    a folder taken for a mounted FAT32 iPod, and
//!                                  its extra games as Options reads them
//!   rw-core-cli latest [<cache>]   the latest release (cached for an hour)
//!   rw-core-cli parse-list <file>  a saved `ipodpatcher --list` output
//!   rw-core-cli read-image <file> [<sector size>]
//!                                  partition table, image directory and
//!                                  bootloader of a disk image file
//!   rw-core-cli fetch <tag> [--photo] [--cache <dir>]
//!                                  a release's files by exact tag, checked and
//!                                  kept: the Video's, or with --photo the iPod
//!                                  photo's
//!   rw-core-cli plan    --volume <folder> (--tag <tag> | --from <folder or zip>) [--games <games>]
//!                                  (the model is the folder's, as the app reads
//!                                  it: its rockbox-info.txt or SysInfo; else the
//!                                  Video); <games>: keep, add, remove, or the
//!                                  games to have by name, as sudoku,2048
//!   rw-core-cli install --volume <folder> (--tag <tag> | --from <folder or zip>) [--games <games>] [--move-aside]
//!   rw-core-cli check   --volume <folder> (--tag <tag> | --from <folder or zip>)
//!                                  plan shows the plan and the room check;
//!                                  install copies, checks and finishes;
//!                                  check only checks and finishes (Continue
//!                                  after a read error). A .rockbox with none
//!                                  of RockWheel's signs is renamed only after
//!                                  a yes, as the window asks: --move-aside,
//!                                  or y on a terminal; without either,
//!                                  install refuses and changes nothing
//!   rw-core-cli mark <folder>      the unfinished-install mark, if any
//!   rw-core-cli folders <answer file> [--hex] [--volume <folder>]
//!                                  a saved answer of the playlist-folder script
//!                                  (osascript's text, or PowerShell's hex digits
//!                                  with --hex): the file it makes, printed, or
//!                                  written into the folder's .rockbox
//!
//!   rw-core-cli covers --volume <folder> [--dry-run] [--free <bytes>]
//!                                  the covers for the songs outside Finder,
//!                                  made for the firmware to take: written as
//!                                  the folder's .rockbox/covers_inbox.dat
//!                                  (--dry-run: made and reported only;
//!                                  --free: the free space taken for the disk's)
//!   rw-core-cli covers-state --volume <folder>
//!                                  what Options' Covers card says of the
//!                                  folder's iPod, read as the app reads it
//!   rw-core-cli covers-tags <file>...
//!                                  where each song's own picture is, as the
//!                                  firmware's parsers place it, one line each
//!
//! `--volume` must be a folder standing for the iPod's volume, never a
//! mounted disk: the CLI refuses anything under /Volumes. Nothing here needs
//! administrator rights.

use rw_core::model::Model;
use rw_core::archive::Archive;
use rw_core::install::{self, GamesChoice, Job};
use rw_core::source::{self, Files};
use rw_core::state::{decide, offer, read_installed, DiskFormat, Installed, IpodDisk, IpodState, Sign};
use rw_core::volume::DirVolume;
use rw_core::{diskinfo, discover, fwpart, patcher, release, version::Version};
use std::io::{Read, Seek, SeekFrom};
use std::path::{Path, PathBuf};
use std::process::ExitCode;
use std::sync::atomic::AtomicBool;

fn usage() -> ExitCode {
    eprintln!(
        "usage: rw-core-cli state | volume <folder> | latest [<cache file>] | \
         parse-list <file> | read-image <file> [<sector size>] | fetch <tag> [--cache <dir>] | \
         (plan|install|check) --volume <folder> (--tag <tag> | --from <path>) [--games keep|add|remove|<name>,...] [--move-aside] | \
         mark <folder> | folders <answer file> [--hex] [--volume <folder>] | \
         covers --volume <folder> [--dry-run] [--free <bytes>] | covers-state --volume <folder> | \
         covers-tags <file>..."
    );
    ExitCode::from(2)
}

fn main() -> ExitCode {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let a: Vec<&str> = args.iter().map(String::as_str).collect();
    let result = match a.as_slice() {
        ["state"] => discover::current_state().map(|s| show_state(&s)),
        ["volume", folder] => {
            show_state(&fake_volume(Path::new(folder)));
            // the extra games as the Options column reads them
            print_json(&serde_json::json!({ "games": rw_core::games::read_games(Path::new(folder)) }));
            Ok(())
        }
        ["latest"] => show_latest(&default_cache().join("latest-release.json")),
        ["latest", cache] => show_latest(Path::new(cache)),
        ["parse-list", file] => std::fs::read_to_string(file)
            .map_err(|e| e.to_string())
            .map(|t| print_json(&patcher::parse_list(&t))),
        ["read-image", file] => read_image(Path::new(file), 512),
        ["read-image", file, size] => match size.parse() {
            Ok(n) => read_image(Path::new(file), n),
            Err(_) => return usage(),
        },
        ["fetch", tag] => fetch(tag, Model::Video, &default_cache()).map(|f| print_json(&f)),
        ["fetch", tag, "--photo"] => fetch(tag, Model::Photo, &default_cache()).map(|f| print_json(&f)),
        ["fetch", tag, "--cache", dir] => fetch(tag, Model::Video, Path::new(dir)).map(|f| print_json(&f)),
        ["fetch", tag, "--photo", "--cache", dir] => fetch(tag, Model::Photo, Path::new(dir)).map(|f| print_json(&f)),
        ["mark", folder] => mark(Path::new(folder)),
        ["folders", answer, rest @ ..] => match folders_opts(rest) {
            Some((hex, volume)) => folders(Path::new(answer), hex, volume),
            None => return usage(),
        },
        ["covers-tags", files @ ..] if !files.is_empty() => {
            for f in files {
                match rw_core::covers::tags::read(Path::new(f)) {
                    Ok(t) => match t.picture {
                        // the type as warble -m prints it, with its flags
                        Some(p) => println!(
                            "{f}\ttype {} at {}, {} bytes",
                            p.kind as u8 | if p.unsync { 0x10 } else { 0 } | if p.base64 { 0x20 } else { 0 },
                            p.pos,
                            p.size
                        ),
                        None => println!("{f}\tnone"),
                    },
                    Err(e) => println!("{f}\terror {e}"),
                }
            }
            Ok(())
        }
        ["covers-state", "--volume", folder] => folder_only(Path::new(folder)).and_then(|()| {
            rw_core::covers::state::read(Path::new(folder), &AtomicBool::new(false))
                .map(|s| print_json(&s))
                .map_err(|e| format!("reading the iPod: {e}"))
        }),
        ["covers", rest @ ..] => match covers_opts(rest) {
            Some((volume, dry_run, free)) => covers(&volume, dry_run, free),
            None => return usage(),
        },
        [cmd @ ("plan" | "install" | "check"), rest @ ..] => match Opts::parse(rest) {
            Some(o) => run(cmd, &o),
            None => return usage(),
        },
        _ => return usage(),
    };
    match result {
        Ok(()) => ExitCode::SUCCESS,
        Err(e) => {
            eprintln!("error: {e}");
            ExitCode::FAILURE
        }
    }
}

fn print_json<T: serde::Serialize>(v: &T) {
    println!("{}", serde_json::to_string_pretty(v).unwrap_or_default());
}

fn default_cache() -> PathBuf {
    std::env::temp_dir().join("rw-core-cli")
}

/// A folder stands for the music volume of one FAT32 iPod
fn fake_volume(folder: &Path) -> IpodState {
    let ipod = IpodDisk {
        disk: "disk99".into(),
        format: DiskFormat::Fat32,
        volume_name: folder.file_name().map(|n| n.to_string_lossy().into_owned()),
        mount_point: Some(folder.to_path_buf()),
        partition: None,
        volume_serial: None,
        disk_bytes: None,
        free_bytes: discover::free_bytes(folder),
        usb_product: None,
        classic: None,
    };
    decide(vec![ipod], read_installed)
}

fn describe(installed: &Installed) -> String {
    use rw_core::version::VersionKind::*;
    let v = |k: &Option<rw_core::version::VersionKind>| match k {
        Some(Release { version }) => version.clone(),
        Some(Development { raw }) => format!("development build {raw}"),
        None => "version unknown".into(),
    };
    match installed {
        Installed::StockOnly => "stock firmware only (no .rockbox)".into(),
        Installed::RockWheel { version, by } => format!("RockWheel, {} ({})", v(version), sign(*by)),
        Installed::Rockbox { version } => format!("plain Rockbox or another fork, {}", v(version)),
        Installed::OtherModel { target } => format!("firmware for another player: {target}"),
        Installed::Unreadable { error } => format!("the volume can't be read: {error}"),
        Installed::Unfinished { mark, version } => {
            format!("an unfinished install of {} (now {})", mark.to, v(version))
        }
    }
}

/// How the iPod's .rockbox was known for RockWheel's
fn sign(by: Sign) -> &'static str {
    match by {
        Sign::Info => "by rockbox-info.txt's Distribution line",
        Sign::Marker => "by its marker file",
        Sign::State => "by its own files alone: its marker is missing, and it is updated in place",
    }
}

fn show_state(state: &IpodState) {
    let line = match state {
        IpodState::NoIpod => "No iPod connected.".to_string(),
        IpodState::MoreThanOne { count } => format!("{count} iPods connected: leave only one."),
        IpodState::MacFormatted { ipod } => format!("{}: formatted for Mac (HFS+).", ipod.disk),
        IpodState::NoMusicVolume { ipod } => format!("{}: no music volume to read.", ipod.disk),
        IpodState::One { ipod, installed } => format!(
            "{} ({}), {} free: {}",
            ipod.disk,
            ipod.volume_name.as_deref().unwrap_or("no name"),
            ipod.free_bytes.map(|b| format!("{:.1} GB", b as f64 / 1e9)).unwrap_or("?".into()),
            describe(installed)
        ),
    };
    println!("{line}");
    print_json(state);
}

fn show_latest(cache: &Path) -> Result<(), String> {
    let l = release::latest(&release::GITHUB, cache, release::now(), &release::Http::default()).map_err(|e| e.to_string())?;
    println!(
        "Latest: {} ({:?}), published {}, rockbox.zip {} bytes",
        l.release.tag,
        l.source,
        l.release.published_at.as_deref().unwrap_or("?"),
        l.release.download_bytes.map(|b| b.to_string()).unwrap_or("?".into())
    );
    if let Some(v) = l.release.version.as_deref().and_then(Version::parse) {
        let example = Installed::RockWheel { version: Some(rw_core::version::VersionKind::classify("1.4.0")), by: Sign::Info };
        println!("An iPod with 1.4.0 would be offered: {:?}", offer(&example, Some(&v)));
    }
    print_json(&l);
    Ok(())
}

struct FileSectors(std::fs::File);

impl fwpart::SectorRead for FileSectors {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> std::io::Result<()> {
        self.0.seek(SeekFrom::Start(offset))?;
        self.0.read_exact(buf)
    }
}

fn read_image(file: &Path, sector: u32) -> Result<(), String> {
    let f = std::fs::File::open(file).map_err(|e| e.to_string())?;
    let size = f.metadata().map(|m| m.len()).ok();
    let mut r = FileSectors(f);
    let layout = fwpart::read_layout(&mut r, sector).map_err(|e| e.to_string())?;
    let gap = layout.gap();
    println!(
        "Firmware partition {} bytes; OSOS devOffset {:#x} len {:#x} entryOffset {:#x}; next devOffset {}; gap {}",
        layout.fw_size,
        gap.osos_dev_offset,
        gap.osos_len,
        gap.osos_entry_offset,
        gap.next_dev_offset.map(|d| format!("{d:#x}")).unwrap_or("none".into()),
        gap.gap_after_osos.map(|g| g.to_string()).unwrap_or("?".into()),
    );
    let info = diskinfo::read(&mut r, sector, size).map_err(|e| e.to_string())?;
    println!("Readiness: {:?}", diskinfo::readiness(&info));
    print_json(&serde_json::json!({ "layout": layout, "info": info }));
    Ok(())
}

fn fetch(tag: &str, model: Model, cache: &Path) -> Result<Files, String> {
    let stop = AtomicBool::new(false);
    let mut shown = (String::new(), 0u64);
    source::fetch_release(&source::Http, &release::GITHUB, tag, model, cache, &stop, &mut |p| {
        let mb = p.done >> 23; // every 8 MB
        if (p.file.as_str(), mb) != (shown.0.as_str(), shown.1) || Some(p.done) == p.total {
            eprintln!("  {}: {} of {} MB", p.file, p.done >> 20, p.total.unwrap_or(0) >> 20);
            shown = (p.file.clone(), mb);
        }
    })
    .map_err(|e| format!("{e} [{}]", e.code()))
}

fn mark(folder: &Path) -> Result<(), String> {
    let vol = DirVolume::new(folder);
    match install::read_mark(&vol).map_err(|e| e.to_string())? {
        Some(m) => print_json(&m),
        None => println!("No unfinished install."),
    }
    Ok(())
}

struct Opts {
    volume: PathBuf,
    tag: Option<String>,
    from: Option<PathBuf>,
    games: GamesChoice,
    /// The yes to renaming another firmware's .rockbox, given up front
    move_aside: bool,
}

impl Opts {
    fn parse(rest: &[&str]) -> Option<Opts> {
        let mut o = Opts { volume: PathBuf::new(), tag: None, from: None, games: GamesChoice::Keep, move_aside: false };
        let mut it = rest.iter();
        while let Some(flag) = it.next() {
            if *flag == "--move-aside" {
                o.move_aside = true;
                continue;
            }
            let v = it.next()?;
            match *flag {
                "--volume" => o.volume = PathBuf::from(v),
                "--tag" => o.tag = Some(v.to_string()),
                "--from" => o.from = Some(PathBuf::from(v)),
                "--games" => {
                    o.games = match *v {
                        "keep" => GamesChoice::Keep,
                        "add" => GamesChoice::Add,
                        "remove" => GamesChoice::Remove,
                        // by name: the release's games a run keeps
                        list => {
                            let names: std::collections::BTreeSet<String> = list.split(',').map(|n| n.trim().to_string()).collect();
                            if !names.iter().all(|n| rw_core::games::is_name(n)) {
                                return None;
                            }
                            GamesChoice::Only(names)
                        }
                    }
                }
                _ => return None,
            }
        }
        let one_source = o.tag.is_some() != o.from.is_some();
        (!o.volume.as_os_str().is_empty() && one_source).then_some(o)
    }
}

fn folders_opts<'a>(rest: &[&'a str]) -> Option<(bool, Option<&'a str>)> {
    match rest {
        [] => Some((false, None)),
        ["--hex"] => Some((true, None)),
        ["--volume", v] => Some((false, Some(v))),
        ["--hex", "--volume", v] | ["--volume", v, "--hex"] => Some((true, Some(v))),
        _ => None,
    }
}

/// The app's parse and write, on a saved answer
fn folders(answer: &Path, hex: bool, volume: Option<&str>) -> Result<(), String> {
    use rw_core::folders;
    let text = std::fs::read_to_string(answer).map_err(|e| format!("{}: {e}", answer.display()))?;
    let parsed = if hex { folders::parse_hex(&text) } else { folders::parse(&text) }.map_err(|e| e.to_string())?;
    let source = if hex { folders::Source::ITunes } else { folders::Source::Music };
    let bytes = folders::render(source, &parsed);
    eprintln!("{} folders, {} playlists in them", parsed.folder_count(), parsed.playlist_count());
    match volume {
        None => print!("{}", String::from_utf8_lossy(&bytes)),
        Some(v) => {
            folder_only(Path::new(v))?;
            folders::write(&DirVolume::new(v), &bytes).map_err(|e| e.to_string())?;
            println!("Written: {}", Path::new(v).join(folders::FILE).display());
        }
    }
    Ok(())
}

/// The CLI runs on folders: a mounted disk is the app's to install on
fn folder_only(p: &Path) -> Result<(), String> {
    let full = std::fs::canonicalize(p).map_err(|e| format!("{}: {e}", p.display()))?;
    if full.starts_with("/Volumes") || !full.is_dir() {
        return Err(format!("{} must be a folder standing for the iPod, not under /Volumes", p.display()));
    }
    Ok(())
}

fn run(cmd: &str, o: &Opts) -> Result<(), String> {
    folder_only(&o.volume)?;
    let model = rw_core::model::model_of(&o.volume).unwrap_or(Model::Video);
    let files = match (&o.tag, &o.from) {
        (Some(tag), None) => fetch(tag, model, &default_cache())?,
        (None, Some(from)) => source::from_folder(from, model).map_err(|e| format!("{e} [{}]", e.code()))?,
        _ => unreachable!("Opts::parse"),
    };
    eprintln!("Files for the {model:?}: {} ({}), version {}", files.firmware.display(), files.firmware_sha256, files.version_text());
    let mut fw = Archive::open_firmware(&files.firmware, model).map_err(|e| e.to_string())?;
    let mut games = files.games.as_deref().map(Archive::open).transpose().map_err(|e| e.to_string())?;
    let mut vol = DirVolume::new(&o.volume);
    let plan = install::plan(&vol, &fw, games.as_ref(), &o.games).map_err(|e| e.to_string())?;
    let room = install::space(&vol, &plan, &fw, games.as_ref()).map_err(|e| e.to_string())?;
    print_json(&serde_json::json!({ "plan": plan, "space": room }));
    if plan.rockwheel == Some(Sign::State) {
        println!("RockWheel's own files are in .rockbox, but not its marker: it is updated in place.");
    }
    if cmd == "plan" {
        if room.short_by() > 0 {
            println!("The iPod needs {} MB more free space.", room.short_mb());
        }
        if plan.moving_aside {
            println!("Would ask: {ASIDE_QUESTION}");
        }
        return Ok(());
    }
    // the window's question before a run that renames, on a terminal here
    let aside_agreed = plan.moving_aside && cmd == "install" && (o.move_aside || agreed());
    if plan.moving_aside && cmd == "install" && !aside_agreed {
        return Err("not renamed without a yes: nothing was changed (--move-aside, or y on a terminal)".into());
    }
    let mut job = Job { firmware: &mut fw, games: games.as_mut(), plan, to: files.version_text(), tag: files.tag.clone(), aside_agreed };
    let stop = AtomicBool::new(false);
    let mut last = (install::Phase::Copy, usize::MAX);
    let mut each = |p: &install::Progress| {
        if (p.phase, p.files_done) != last && (p.files_done.is_multiple_of(50) || p.files_done == p.files_total) {
            eprintln!("  {:?}: {} of {} files", p.phase, p.files_done, p.files_total);
            last = (p.phase, p.files_done);
        }
    };
    let res = if cmd == "install" {
        install::install(&mut vol, &mut job, &stop, &mut each).map(|o| print_json(&o))
    } else {
        install::check(&mut vol, &mut job, &stop, &mut each)
            .and_then(|rewritten| install::finish(&vol).map(|()| print_json(&rewritten)))
    };
    res.map_err(|e| format!("{e} [{}]", e.code()))?;
    println!("Done.");
    Ok(())
}

/// The question the window asks before it renames another firmware's .rockbox
const ASIDE_QUESTION: &str = "The .rockbox folder on this iPod isn't RockWheel's. It will be renamed \
    .rockbox-old-<date> and stay on the iPod, and its settings and database won't carry over to RockWheel. \
    Rename it and install?";

/// The question, answered on a terminal: y or yes. Not a terminal: no.
fn agreed() -> bool {
    use std::io::{BufRead, IsTerminal, Write};
    eprintln!("{ASIDE_QUESTION}");
    if !std::io::stdin().is_terminal() {
        eprintln!("(no terminal to answer on: taken as no)");
        return false;
    }
    eprint!("[y/N] ");
    let _ = std::io::stderr().flush();
    let mut line = String::new();
    if std::io::stdin().lock().read_line(&mut line).is_err() {
        return false;
    }
    matches!(line.trim().to_ascii_lowercase().as_str(), "y" | "yes")
}

/// covers' options: the volume folder, --dry-run, --free <bytes>
fn covers_opts(rest: &[&str]) -> Option<(PathBuf, bool, Option<u64>)> {
    let (mut volume, mut dry_run, mut free) = (None, false, None);
    let mut it = rest.iter();
    while let Some(a) = it.next() {
        match *a {
            "--volume" => volume = Some(PathBuf::from(it.next()?)),
            "--dry-run" => dry_run = true,
            "--free" => free = Some(it.next()?.parse().ok()?),
            _ => return None,
        }
    }
    Some((volume?, dry_run, free))
}

fn covers(volume: &Path, dry_run: bool, free: Option<u64>) -> Result<(), String> {
    folder_only(volume)?;
    let root = volume.to_path_buf();
    let opts = rw_core::covers::Options {
        dry_run,
        maker: format!("RockWheel {}", env!("CARGO_PKG_VERSION")),
        free_bytes: free,
    };
    let report = rw_core::covers::run(&root, &opts, &AtomicBool::new(false)).map_err(|e| e.to_string())?;
    print_json(&report);
    Ok(())
}
