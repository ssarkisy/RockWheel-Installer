//! rw-lastfm: the Last.fm helper's core from a terminal, for testing.
//!
//!     rw-lastfm login
//!     rw-lastfm logout
//!     rw-lastfm send <volume> [--dry-run] [--user <name>] [--device <id>] [--data-dir <dir>]
//!                             [--discard-clock-ahead] [--json]
//!
//! The API account comes from RW_LASTFM_API_KEY and RW_LASTFM_SHARED_SECRET
//! (when building or when running). A dry run needs no API account and
//! changes nothing.

use rw_lastfm::api::{ApiConfig, Client, UreqTransport};
use rw_lastfm::ledger::DeviceId;
use rw_lastfm::log::TzMode;
use rw_lastfm::send::{self, NoHooks, Options, Report, Retry, Stop};
use rw_lastfm::store::system_store;
use rw_lastfm::time::{format_utc, now, system_zone};
use rw_lastfm::api::Session;
use std::path::PathBuf;
use std::process::ExitCode;
use std::time::Duration;

const USAGE: &str = "usage:
  rw-lastfm login
  rw-lastfm logout
  rw-lastfm send <volume> [--dry-run] [--user <name>] [--device <id>] [--data-dir <dir>]
                          [--discard-clock-ahead] [--json]

  <volume>   the iPod's music volume: /Volumes/IPOD, E:\\
  --dry-run  show what would be sent; no network, nothing written
  --user     a dry run's Last.fm account, whose earlier sends are left out;
             default: the signed-in one
  --device   the iPod's name for its archive folder (the background agent uses
             its USB serial number); default: volume:<folder name>
  --discard-clock-ahead
             set aside plays logged more than a day ahead of this computer's
             clock (the iPod's clock was wrong): not sent, kept in the archive
             copy, so the log can be emptied
  --json     the report as JSON";

fn main() -> ExitCode {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let res = match args.first().map(String::as_str) {
        Some("login") if args.len() == 1 => login(),
        Some("logout") if args.len() == 1 => system_store().clear().map(|()| {
            println!("Signed out: the Last.fm session is removed from this computer.");
            ExitCode::SUCCESS
        }),
        Some("send") => send_cmd(&args[1..]),
        _ => {
            eprintln!("{USAGE}");
            return ExitCode::from(2);
        }
    };
    match res {
        Ok(code) => code,
        Err(e) => {
            eprintln!("rw-lastfm: {e}");
            ExitCode::from(1)
        }
    }
}

fn login() -> Result<ExitCode, String> {
    let cfg = ApiConfig::from_env()?;
    let transport = UreqTransport::new();
    let client = Client::new(&cfg, &transport);
    let token = client.get_token().map_err(|e| e.to_string())?;
    let url = cfg.auth_page(&token);
    println!("Allow RockWheel to scrobble in your browser:\n  {url}");
    open_browser(&url);
    println!("Waiting for the browser…");
    let session = client.wait_for_session(
        &token,
        Duration::from_secs(3),
        Duration::from_secs(10 * 60),
        &std::thread::sleep,
    )?;
    system_store().save(&session)?;
    println!("Signed in to Last.fm as {}.", session.name);
    Ok(ExitCode::SUCCESS)
}

fn open_browser(url: &str) {
    #[cfg(target_os = "macos")]
    let r = std::process::Command::new("open").arg(url).status();
    #[cfg(windows)]
    let r = std::process::Command::new("rundll32").args(["url.dll,FileProtocolHandler", url]).status();
    #[cfg(not(any(target_os = "macos", windows)))]
    let r: std::io::Result<std::process::ExitStatus> = Err(std::io::Error::other(format!("no browser for {url}")));
    if r.map(|s| !s.success()).unwrap_or(true) {
        println!("(Open the link yourself.)");
    }
}

fn send_cmd(args: &[String]) -> Result<ExitCode, String> {
    let mut volume: Option<PathBuf> = None;
    let mut device: Option<String> = None;
    let mut user: Option<String> = None;
    let mut data_dir: Option<PathBuf> = None;
    let (mut dry_run, mut json, mut discard_ahead) = (false, false, false);
    let mut it = args.iter();
    while let Some(a) = it.next() {
        match a.as_str() {
            "--dry-run" => dry_run = true,
            "--json" => json = true,
            "--discard-clock-ahead" => discard_ahead = true,
            "--device" => device = Some(it.next().ok_or("--device needs a value")?.clone()),
            "--user" => user = Some(it.next().ok_or("--user needs a value")?.clone()),
            "--data-dir" => data_dir = Some(PathBuf::from(it.next().ok_or("--data-dir needs a value")?)),
            s if s.starts_with("--") => return Err(format!("unknown option {s}\n{USAGE}")),
            s if volume.is_none() => volume = Some(PathBuf::from(s)),
            _ => return Err(USAGE.to_string()),
        }
    }
    let volume = volume.ok_or(USAGE)?;
    if !volume.is_dir() {
        return Err(format!("{} is not a folder", volume.display()));
    }
    let device = DeviceId(device.unwrap_or_else(|| {
        // E:\ has no folder name: the whole path then
        let name = volume
            .file_name()
            .map(|n| n.to_string_lossy().into_owned())
            .unwrap_or_else(|| volume.display().to_string());
        format!("volume:{name}")
    }));
    let data_dir = match data_dir {
        Some(d) => d,
        None => rw_lastfm::default_data_dir().ok_or("no data folder for this user")?,
    };
    let zone = system_zone();
    // The API account first: without it a sending run goes no further
    let cfg = if dry_run { None } else { Some(ApiConfig::from_env()?) };
    // A dry run looks up the signed-in account only when --user isn't given
    let session: Option<Session> = match (&user, dry_run) {
        (Some(_), true) => None,
        (None, true) => system_store().load().ok().flatten(),
        (_, false) => Some(system_store().load()?.ok_or("not signed in: run `rw-lastfm login` first")?),
    };
    let account = user.clone().or_else(|| session.as_ref().map(|s| s.name.clone()));
    let mut opts = Options {
        volume: &volume,
        device: &device,
        data_dir: &data_dir,
        zone: zone.as_ref().ok(),
        clock: &now,
        dry_run,
        account: account.as_deref(),
        discard_ahead,
        retry: Retry::default(),
        sleep: &std::thread::sleep,
        hooks: &NoHooks,
    };
    let mut report = if dry_run {
        send::run(&opts, None)?
    } else {
        let cfg = cfg.expect("read above");
        let session = session.expect("loaded above");
        let transport = UreqTransport::new();
        let client = Client::new(&cfg, &transport);
        opts.account = None;
        send::run(&opts, Some((&client, &session)))?
    };
    if let Err(e) = zone {
        report.warnings.insert(0, e);
    }
    if json {
        println!("{}", serde_json::to_string_pretty(&report).map_err(|e| e.to_string())?);
    } else {
        print_report(&report, &device, &data_dir);
    }
    let done = report.stop.is_none() && report.log_kept.is_none();
    Ok(if done || dry_run { ExitCode::SUCCESS } else { ExitCode::from(3) })
}

fn print_report(r: &Report, device: &DeviceId, data_dir: &std::path::Path) {
    if !r.log_found {
        println!("No .scrobbler.log on this volume: nothing to send.");
        return;
    }
    let times = match r.tz {
        Some(TzMode::Utc) => "UTC times".to_string(),
        _ if r.zone.is_empty() => "local times, zone unknown".to_string(),
        _ => format!("local times, read in {}", r.zone),
    };
    println!("Log: {}, {times}", r.client.as_deref().unwrap_or("(no #CLIENT)"));
    println!("Device: {} · data: {}", device.0, data_dir.display());
    println!(
        "{} plays, {} skips (not sent), {} unreadable lines",
        r.plays,
        r.skips,
        r.malformed.len()
    );
    for p in &r.malformed {
        println!("  line {}: {} — {}", p.line_no, p.reason, p.text);
    }
    let counts = [
        ("sent before from this computer", r.already_sent),
        ("already in your Last.fm history, not sent again", r.found),
        ("too old for Last.fm (over 14 days)", r.too_old),
        ("ahead of this computer's clock, waiting", r.in_future),
        ("local times with the zone unknown, waiting", r.no_zone),
        ("untagged", r.untagged),
        ("repeated lines", r.duplicates),
        ("unanswered earlier, never seen in the history, now too old", r.unverified),
        ("unanswered, to be checked on a later run", r.uncertain),
        ("left for the next run", r.unsent),
        ("accepted without checking the history (it couldn't be read)", r.unchecked),
        ("set aside: logged more than a day ahead", r.discarded),
    ];
    for (what, n) in counts {
        if n > 0 {
            println!("  {n} {what}");
        }
    }
    if r.dry_run {
        println!("Dry run: {} plays would be sent.", r.to_send);
        for p in &r.preview {
            println!("  line {}: {} — {} ({})", p.line_no, p.artist, p.title, format_utc(p.utc));
        }
    } else {
        println!(
            "Sent: {} accepted, {} ignored by Last.fm, {} refused, in {} requests ({} retries)",
            r.accepted,
            r.ignored.len(),
            r.refused.len(),
            r.batches,
            r.retries
        );
        for s in r.ignored.iter().chain(&r.refused) {
            println!("  line {}: {} — {}: code {} {}", s.line_no, s.artist, s.title, s.code, s.message);
        }
    }
    if !r.clock_ahead_plays.is_empty() {
        println!("Logged more than a day ahead of this computer's clock (check the iPod's clock):");
        for p in &r.clock_ahead_plays {
            println!("  line {}: {} — {} ({})", p.line_no, p.artist, p.title, format_utc(p.utc));
        }
    }
    match &r.stop {
        Some(Stop::SignInAgain(e)) => println!("Stopped: sign in again (`rw-lastfm login`). {e}"),
        Some(Stop::ApiAccount(e)) => println!("Stopped: the API key or secret is not accepted. {e}"),
        Some(Stop::DailyLimit) => println!("Stopped: Last.fm's daily scrobble limit; the rest goes next time."),
        Some(s) => println!("Stopped: {s:?}"),
        None => {}
    }
    if r.log_emptied {
        println!("The log on the iPod is emptied.");
    }
    if let Some(k) = &r.log_kept {
        println!("The log on the iPod is kept: {k}");
    }
    if let Some(a) = &r.archived_to {
        println!("A copy of the log: {}", a.display());
    }
    for w in &r.warnings {
        println!("Note: {w}");
    }
}
