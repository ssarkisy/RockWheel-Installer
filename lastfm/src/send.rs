//! One run: read the iPod's log, send its new plays, empty the log once every
//! play is settled.
//!
//! Two things say whether a play went out already:
//! - this computer's ledger, keyed by account and line (the first filter);
//! - the account's own history on Last.fm, read before each batch over the
//!   batch's start times (`user.getRecentTracks`, signed with the session).
//!   It covers what the ledger can't know: another computer, a reinstalled
//!   one, another uploader. Plays already there are settled as `found`.
//!   If the history can't be read, plays this computer never sent go out on
//!   the ledger's word alone and the report says so; plays sent before without
//!   an answer never go out unchecked.
//!
//! The order of writes:
//! 1. the ledger marks a batch `inflight` (flushed to disk);
//! 2. the batch goes to Last.fm;
//! 3. the ledger records each play's outcome (flushed);
//! 4. only when every L line of the log is settled, the log is archived on the
//!    computer and emptied on the iPod to zero bytes (temporary file, flush,
//!    rename). The firmware writes a fresh header into an empty log.
//!
//! A stop after 3 (the iPod pulled out, the program ended) leaves the log
//! full, and the next run finds every line settled. A stop between 1 and 3,
//! or an answer that never came, leaves the batch `inflight`: after
//! [`VERIFY_AFTER_SECS`] its plays are looked up at the times that were sent,
//! and only those not in the history go again.

use crate::api::{
    CallError, Client, ErrorClass, Outcome, Pages, Scrobble, Session, TransportError, IGNORED_DAILY_LIMIT,
    MAX_BATCH,
};
use crate::fsutil::{remove_apple_double, replace_file, temp_path, RunLock};
use crate::ledger::{Change, DeviceId, Entry, Key, Ledger, State};
use crate::log::{self, Play, Problem, Rating, TzMode, LOG_NAME};
use crate::time::{file_stamp, to_utc, zone_name, FUTURE_CAP_SECS, FUTURE_SLACK_SECS, MAX_AGE_SECS};
use jiff::tz::TimeZone;
use serde::Serialize;
use std::collections::HashSet;
use std::fs;
use std::path::{Path, PathBuf};
use std::time::Duration;

/// How long an unanswered batch waits before its plays are looked up in the
/// account's history: Last.fm may take a moment to show a new scrobble
pub const VERIFY_AFTER_SECS: i64 = 5 * 60;
/// Pages of 200 scrobbles read per lookup, at most
const HISTORY_MAX_PAGES: u32 = 25;
/// Archived logs kept per iPod
const ARCHIVE_KEEP: usize = 50;
/// What Rockbox's own scrobbler plugin writes for a missing tag
const UNTAGGED: &str = "<UNTAGGED>";
/// Error 6 on this many single plays in a row stops the run
const MAX_REFUSED_IN_A_ROW: usize = 3;
/// History lookups of one run, pauses included, take at most about this
/// long (one call may run past it): beyond it the history counts as
/// unreadable for the rest of the run
const LOOKUP_BUDGET_SECS: i64 = 180;
/// Ignored code 4: the start time is too far ahead for Last.fm
const IGNORED_TOO_NEW: u32 = 4;

/// Retries of a call that Last.fm refused for now (rate limit, temporary
/// error) or that never left the computer
#[derive(Debug, Clone, Copy)]
pub struct Retry {
    /// Tries in all, the first included
    pub attempts: u32,
    pub first_wait: Duration,
    pub max_wait: Duration,
}

impl Default for Retry {
    fn default() -> Self {
        Retry { attempts: 5, first_wait: Duration::from_secs(2), max_wait: Duration::from_secs(60) }
    }
}

/// Points in a run where a test can stop it, as a crash or a pulled cable would
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Checkpoint {
    /// The batch is marked `inflight`; the request hasn't gone out
    Sending { batch: usize },
    /// Last.fm has answered; the answer isn't recorded yet
    Answered { batch: usize },
    /// Everything is recorded; the log hasn't been touched
    Emptying,
}

pub trait Hooks {
    /// An error stops the run at once, with nothing more written
    fn at(&self, _point: Checkpoint) -> Result<(), String> {
        Ok(())
    }
}

pub struct NoHooks;
impl Hooks for NoHooks {}

pub struct Options<'a> {
    /// The iPod's music volume: `/Volumes/IPOD`, `E:\`
    pub volume: &'a Path,
    /// The iPod: names its archive folder and finds first-version ledger
    /// records. Not part of the ledger's key.
    pub device: &'a DeviceId,
    /// The ledger, the lock and the archive: [`crate::default_data_dir`]
    pub data_dir: &'a Path,
    /// The computer's zone for `#TZ/UNKNOWN` logs. `None` when it can't be
    /// found: those plays then wait in the log.
    pub zone: Option<&'a TimeZone>,
    /// Seconds since 1970: read once at the start for every age decision, and
    /// again to stamp each ledger record
    pub clock: &'a dyn Fn() -> i64,
    /// Read and report only: no network, no ledger or log changes
    pub dry_run: bool,
    /// A dry run's account, whose ledger records count. A sending run uses its
    /// session's.
    pub account: Option<&'a str>,
    /// Settle plays more than a day ahead of the computer's clock without
    /// sending them (archived with the log), so the log can be emptied. Off by
    /// default: they wait. For an explicit choice in the GUI.
    pub discard_ahead: bool,
    pub retry: Retry,
    pub sleep: &'a dyn Fn(Duration),
    pub hooks: &'a dyn Hooks,
}

/// Why sending stopped before the end
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", content = "detail", rename_all = "snake_case")]
pub enum Stop {
    /// The session is no longer valid: the person signs in again
    SignInAgain(String),
    /// The API key or secret is wrong or suspended
    ApiAccount(String),
    /// Last.fm refused the request
    Refused(String),
    /// No connection, or Last.fm busy after every retry
    Network(String),
    /// A request went unanswered; its plays are checked on a later run
    NoAnswer(String),
    /// The account's daily scrobble limit
    DailyLimit,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Settled {
    pub line_no: usize,
    pub artist: String,
    pub title: String,
    pub code: u32,
    pub message: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Preview {
    pub line_no: usize,
    pub artist: String,
    pub title: String,
    /// UTC seconds since 1970
    pub utc: i64,
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct Report {
    pub dry_run: bool,
    pub log_found: bool,
    /// `#CLIENT/` of the log
    pub client: Option<String>,
    pub tz: Option<TzMode>,
    /// The zone `#TZ/UNKNOWN` times were read in; empty when it is unknown
    pub zone: String,
    /// L lines: plays to scrobble
    pub plays: usize,
    /// S lines: skipped songs, never sent
    pub skips: usize,
    pub malformed: Vec<Problem>,
    /// Plays without a real artist or title (`<UNTAGGED>`)
    pub untagged: usize,
    /// The same line twice in the log: sent once
    pub duplicates: usize,
    /// Settled in this computer's ledger on an earlier run
    pub already_sent: usize,
    /// Older than Last.fm takes: not sent
    pub too_old: usize,
    /// Waiting in the log: starting more than 10 minutes ahead of the
    /// computer's clock, or refused by Last.fm as too new
    pub in_future: usize,
    /// Some plays start more than a day ahead: the iPod's clock needs setting
    pub clock_ahead: bool,
    /// Those plays, with the start each was logged at
    pub clock_ahead_plays: Vec<Preview>,
    /// Plays more than a day ahead settled without sending
    /// ([`Options::discard_ahead`]), on this run or an earlier one
    pub discarded: usize,
    /// Waiting in the log: local times, and the computer's zone is unknown
    pub no_zone: usize,
    /// Dry run: would be sent now as far as this computer's ledger knows. A dry
    /// run reads no history, so some may turn out to be there already.
    pub to_send: usize,
    pub accepted: usize,
    /// Taken by Last.fm but not counted (ignoredMessage), final
    pub ignored: Vec<Settled>,
    /// Refused one by one as invalid (error 6) while other plays went
    /// through, final
    pub refused: Vec<Settled>,
    /// Already in the account's history: not sent again
    pub found: usize,
    /// Sent earlier without an answer, never seen in the history, now too old
    /// to send again
    pub unverified: usize,
    /// Sent without an answer and not yet checked: they keep the log
    pub uncertain: usize,
    /// Left for the next run
    pub unsent: usize,
    /// Accepted by Last.fm without the history check, which couldn't be read
    pub unchecked: usize,
    pub batches: usize,
    pub retries: usize,
    pub stop: Option<Stop>,
    pub log_emptied: bool,
    /// Why the log was left as it is, when it still has lines
    pub log_kept: Option<String>,
    /// The copy of the log taken before emptying it
    pub archived_to: Option<PathBuf>,
    /// Dry run: what would be sent
    pub preview: Vec<Preview>,
    pub warnings: Vec<String>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum Kind {
    /// Never sent from this computer
    Fresh,
    /// Sent before without an answer: never sent again unchecked
    Inflight,
    /// Sent before without an answer, now too old to send again
    Stale,
}

#[derive(Clone, Copy)]
struct Item<'p> {
    play: &'p Play,
    key: Key,
    /// The start sent (or to be sent), UTC
    utc: i64,
    kind: Kind,
}

/// A play's UTC start; `None` for local times when the zone is unknown
pub(crate) fn utc_of(p: &Play, zone: Option<&TimeZone>) -> Result<Option<i64>, String> {
    match (p.tz, zone) {
        (TzMode::Utc, _) => Ok(Some(p.timestamp)),
        (TzMode::Unknown, Some(z)) => to_utc(p.timestamp, TzMode::Unknown, z).map(Some),
        (TzMode::Unknown, None) => Ok(None),
    }
}

pub(crate) fn untagged(p: &Play) -> bool {
    p.artist == UNTAGGED || p.title == UNTAGGED
}

/// One run. `api` is needed unless it is a dry run. An `Err` means the run
/// couldn't start or was stopped by a hook; problems on the way are in the
/// report.
pub fn run(opts: &Options, api: Option<(&Client, &Session)>) -> Result<Report, String> {
    run_inner(opts, api, false)
}

/// Like [`run`], leaving `/.scrobbler.log` on the iPod so another enabled
/// scrobble service (ListenBrainz) can read the same plays before
/// [`settle_and_empty_log`] archives and empties the file.
pub fn run_keeping_log(opts: &Options, api: Option<(&Client, &Session)>) -> Result<Report, String> {
    run_inner(opts, api, true)
}

fn run_inner(opts: &Options, api: Option<(&Client, &Session)>, keep_log: bool) -> Result<Report, String> {
    let now = (opts.clock)();
    let log_path = opts.volume.join(LOG_NAME);
    let mut r = Report {
        dry_run: opts.dry_run,
        zone: opts.zone.map(zone_name).unwrap_or_default(),
        ..Default::default()
    };
    let _lock = if opts.dry_run {
        None
    } else {
        Some(RunLock::acquire(opts.data_dir).map_err(|e| format!("{}: {e}", opts.data_dir.display()))?)
    };
    if !opts.dry_run {
        // Left by a rewrite that was cut short. The log is either intact or,
        // after a FAT rename cut in the middle, missing; its lines were
        // settled and archived before the rewrite either way.
        let tmp = temp_path(&log_path);
        if tmp.is_file() {
            fs::remove_file(&tmp).map_err(|e| format!("{}: {e}", tmp.display()))?;
            remove_apple_double(&tmp);
            r.warnings.push("removed an unfinished copy of the log from an earlier run".into());
        }
    }
    let bytes = match fs::read(&log_path) {
        Ok(b) => b,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(r),
        Err(e) => return Err(format!("{}: {e}", log_path.display())),
    };
    r.log_found = true;
    let parsed = log::parse(&bytes);
    r.client = parsed.header.client.clone();
    r.tz = Some(parsed.header.tz);
    r.malformed = parsed.problems.clone();
    r.warnings.extend(parsed.warnings.iter().cloned());
    let account: &str = match (api, opts.account) {
        (Some((_, s)), _) => &s.name,
        (None, Some(a)) => a,
        (None, None) => {
            r.warnings.push("not signed in: plays sent before can't be told apart".into());
            ""
        }
    };
    let mut ledger = Ledger::open(opts.data_dir).map_err(|e| format!("ledger: {e}"))?;
    if ledger.damaged > 0 {
        r.warnings.push(format!("{} unreadable ledger records skipped", ledger.damaged));
    }

    // Sort every play into what is settled and what isn't
    let mut seen = HashSet::new();
    let mut items: Vec<Item> = Vec::new();
    let mut migrate = Vec::new();
    for p in &parsed.plays {
        if p.rating == Rating::S {
            r.skips += 1;
            continue;
        }
        r.plays += 1;
        if untagged(p) {
            r.untagged += 1;
            continue;
        }
        let key = Key::of(account, &p.raw);
        if !seen.insert(key) {
            r.duplicates += 1;
            continue;
        }
        let legacy = Key::legacy(opts.device, &p.raw);
        match ledger.get_or_legacy(&key, &legacy).cloned() {
            Some(Entry { state: State::Done { outcome }, play }) => {
                if outcome == "clock_ahead" {
                    r.discarded += 1;
                } else {
                    r.already_sent += 1;
                }
                if ledger.get(&key).is_none() {
                    migrate.push((key, play, Change::Done(outcome)));
                }
            }
            // The time that was sent, whatever the zone says today
            Some(Entry { state: State::Inflight { since }, play }) => {
                if now - play > MAX_AGE_SECS {
                    items.push(Item { play: p, key, utc: play, kind: Kind::Stale });
                } else if now - since < VERIFY_AFTER_SECS {
                    r.uncertain += 1;
                } else {
                    items.push(Item { play: p, key, utc: play, kind: Kind::Inflight });
                }
            }
            None => match utc_of(p, opts.zone) {
                Err(e) => r.malformed.push(Problem {
                    line_no: p.line_no,
                    reason: format!("start time: {e}"),
                    text: p.timestamp.to_string(),
                }),
                Ok(None) => r.no_zone += 1,
                Ok(Some(utc)) if now - utc > MAX_AGE_SECS => r.too_old += 1,
                Ok(Some(utc)) if utc > now + FUTURE_CAP_SECS => {
                    r.clock_ahead = true;
                    r.clock_ahead_plays.push(preview(p, utc));
                    if opts.discard_ahead {
                        r.discarded += 1;
                        migrate.push((key, utc, Change::Done("clock_ahead".into())));
                    } else {
                        r.in_future += 1;
                    }
                }
                Ok(Some(utc)) if utc > now + FUTURE_SLACK_SECS => r.in_future += 1,
                Ok(Some(utc)) => items.push(Item { play: p, key, utc, kind: Kind::Fresh }),
            },
        }
    }
    r.malformed.sort_by_key(|p| p.line_no);
    if r.no_zone > 0 {
        r.warnings.push(format!(
            "the computer's time zone is unknown: {} plays with local times wait in the log",
            r.no_zone
        ));
    }
    if r.clock_ahead && opts.discard_ahead {
        r.warnings.push(format!(
            "{} plays more than a day ahead of this computer's clock {} set aside without sending \
             (they will be kept in the archive copy when the log is emptied)",
            r.clock_ahead_plays.len(),
            if opts.dry_run { "would be" } else { "were" }
        ));
    } else if r.clock_ahead {
        r.warnings.push(format!(
            "{} plays start more than a day ahead of this computer's clock: check the iPod's clock \
             (Settings › Date & Time). Setting it doesn't change them: they wait in the log until \
             their time, unless they are set aside without sending",
            r.clock_ahead_plays.len()
        ));
    }
    items.sort_by_key(|i| (i.utc, i.play.line_no));

    if opts.dry_run {
        let fresh: Vec<&Item> = items.iter().filter(|i| i.kind == Kind::Fresh).collect();
        r.to_send = fresh.len();
        r.uncertain += items.len() - fresh.len();
        r.preview = fresh.iter().map(|i| preview(i.play, i.utc)).collect();
        if r.uncertain > 0 {
            r.log_kept = Some(format!("{} plays went unanswered earlier and will be checked first", r.uncertain));
        }
        return Ok(r);
    }
    let (client, session) = api.ok_or("not signed in to Last.fm")?;
    let mut run = Run {
        opts,
        client,
        session,
        ledger: &mut ledger,
        r: &mut r,
        unchecked: HashSet::new(),
        history_unreadable: false,
        lookup_secs: 0,
    };
    run.record(&migrate)?;
    for chunk in items.chunks(MAX_BATCH) {
        if run.r.stop.is_some() {
            run.left_over(chunk);
            continue;
        }
        run.process(chunk)?;
    }

    // Empty the log only when every play in it is settled
    let unsettled = parsed
        .plays
        .iter()
        .filter(|p| p.rating == Rating::L && !untagged(p))
        .filter(|p| {
            let key = Key::of(account, &p.raw);
            match ledger.get_or_legacy(&key, &Key::legacy(opts.device, &p.raw)).map(|e| &e.state) {
                Some(State::Done { .. }) => false,
                Some(State::Inflight { .. }) => true,
                None => match utc_of(p, opts.zone) {
                    // An unreadable time: reported, and it can never be sent
                    Err(_) => false,
                    Ok(None) => true,
                    Ok(Some(utc)) => now - utc <= MAX_AGE_SECS,
                },
            }
        })
        .count();
    if unsettled > 0 {
        r.log_kept = Some(format!("{unsettled} plays are not settled yet; the log stays as it is"));
    } else if keep_log {
        // Another service will inspect the same log before emptying
    } else if !parsed.plays.is_empty() || !parsed.problems.is_empty() {
        opts.hooks.at(Checkpoint::Emptying)?;
        empty_log(opts, &log_path, &bytes, &mut r);
    }
    if let Err(e) = ledger.compact(now) {
        r.warnings.push(format!("ledger not tidied: {e}"));
    }
    Ok(r)
}

/// Archives and empties `/.scrobbler.log` only if every enabled account in
/// `accounts` (`(ledger_account_key, min_utc, max_age_secs, allow_legacy)`) has
/// settled every `L` line in the file.
pub fn settle_and_empty_log(
    opts: &Options,
    accounts: &[(&str, i64, Option<i64>, bool)],
) -> Result<(bool, Option<String>, Option<PathBuf>), String> {
    if accounts.is_empty() || opts.dry_run {
        return Ok((false, None, None));
    }
    let _lock = RunLock::acquire(opts.data_dir).map_err(|e| format!("{}: {e}", opts.data_dir.display()))?;
    let log_path = opts.volume.join(LOG_NAME);
    let bytes = match fs::read(&log_path) {
        Ok(b) => b,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok((false, None, None)),
        Err(e) => return Err(format!("{}: {e}", log_path.display())),
    };
    let parsed = log::parse(&bytes);
    if parsed.plays.is_empty() && parsed.problems.is_empty() {
        return Ok((false, None, None));
    }
    let now = (opts.clock)();
    let ledger = Ledger::open(opts.data_dir).map_err(|e| format!("ledger: {e}"))?;
    let mut max_unsettled = 0usize;
    for &(account, min_ts, max_age, allow_legacy) in accounts {
        let unsettled = parsed
            .plays
            .iter()
            .filter(|p| p.rating == Rating::L && !untagged(p))
            .filter(|p| {
                let key = Key::of(account, &p.raw);
                let entry = if allow_legacy {
                    ledger.get_or_legacy(&key, &Key::legacy(opts.device, &p.raw))
                } else {
                    ledger.get(&key)
                };
                match entry.map(|e| &e.state) {
                    Some(State::Done { .. }) => false,
                    Some(State::Inflight { .. }) => true,
                    None => match utc_of(p, opts.zone) {
                        Err(_) => false,
                        Ok(None) => true,
                        Ok(Some(utc)) => utc >= min_ts && max_age.is_none_or(|age| now - utc <= age),
                    },
                }
            })
            .count();
        max_unsettled = max_unsettled.max(unsettled);
    }
    if max_unsettled > 0 {
        return Ok((
            false,
            Some(format!("{max_unsettled} plays are not settled yet; the log stays as it is")),
            None,
        ));
    }
    opts.hooks.at(Checkpoint::Emptying)?;
    let mut r = Report::default();
    empty_log(opts, &log_path, &bytes, &mut r);
    Ok((r.log_emptied, r.log_kept, r.archived_to))
}

struct Run<'a, 'b> {
    opts: &'a Options<'a>,
    client: &'a Client<'a>,
    session: &'a Session,
    ledger: &'b mut Ledger,
    r: &'b mut Report,
    /// Plays going out without the history check
    unchecked: HashSet<Key>,
    /// A lookup ended unreadable: no more lookups this run
    history_unreadable: bool,
    /// Seconds spent in lookups this run, pauses included
    lookup_secs: i64,
}

/// A write is repeated only when Last.fm surely didn't carry it out
fn write_again(e: &CallError) -> bool {
    e.class() == ErrorClass::Transient
}

/// A read is repeated after an unclear answer too: reading twice is harmless
fn read_again(e: &CallError) -> bool {
    matches!(e.class(), ErrorClass::Transient | ErrorClass::Uncertain)
}

/// A lookup failure that sending would meet as well: no connection, or the
/// rate limit. Other errors of the lookup (Last.fm's 8, 11, 16, a 5xx) may be
/// the lookup's own: the history counts as unreadable instead.
fn blocks_sending(e: &CallError) -> bool {
    matches!(
        e,
        CallError::Transport(TransportError::NotSent(_))
            | CallError::Api { code: 29, .. }
            | CallError::Http { status: 429, .. }
    )
}

pub(crate) fn preview(p: &Play, utc: i64) -> Preview {
    Preview { line_no: p.line_no, artist: p.artist.clone(), title: p.title.clone(), utc }
}

enum History {
    Found(HashSet<i64>),
    /// Couldn't be read: plays never sent go out on the ledger's word
    Unreadable,
    /// Sending would fail as well (no connection, a bad API key): stop set
    Stop,
}

/// What became of a batch
enum Sent {
    /// Last.fm answered for every play, accepted or ignored
    Answered,
    /// Error 6 on the request: nothing recorded as sent
    Refused(String),
    /// Stopped: the reason is in the report
    Stopped,
}

impl<'a> Run<'a, '_> {
    /// Stamped with the clock at the time of writing: an `inflight` record's
    /// time is when its batch went out, however long the run has taken
    fn record(&mut self, changes: &[(Key, i64, Change)]) -> Result<(), String> {
        self.ledger.record(changes, (self.opts.clock)()).map_err(|e| format!("ledger: {e}"))
    }

    fn warn_once(&mut self, w: String) {
        if !self.r.warnings.contains(&w) {
            self.r.warnings.push(w);
        }
    }

    /// The pause before the next try: the backoff step or `Retry-After`,
    /// whichever is longer, at most `max_wait`
    fn pause(&mut self, e: &CallError, wait: &mut Duration) {
        let asked = e.retry_after().map(Duration::from_secs).unwrap_or_default();
        (self.opts.sleep)(asked.max(*wait).min(self.opts.retry.max_wait));
        *wait = (*wait * 2).min(self.opts.retry.max_wait);
        self.r.retries += 1;
    }

    /// A lookup, repeated after a pause while `again` says so, within the
    /// run's [`LOOKUP_BUDGET_SECS`]: no pause or further try once the time
    /// spent, the pause included, would reach it
    fn lookup<T>(
        &mut self,
        again: fn(&CallError) -> bool,
        mut call: impl FnMut() -> Result<T, CallError>,
    ) -> Result<T, CallError> {
        let mut wait = self.opts.retry.first_wait;
        let mut attempt = 1;
        loop {
            let t0 = (self.opts.clock)();
            let res = call();
            self.lookup_secs += (self.opts.clock)() - t0;
            match res {
                Err(e) if again(&e) && attempt < self.opts.retry.attempts => {
                    let asked = e.retry_after().map(Duration::from_secs).unwrap_or_default();
                    let next = asked.max(wait).min(self.opts.retry.max_wait);
                    if self.lookup_secs + next.as_secs() as i64 >= LOOKUP_BUDGET_SECS {
                        return Err(e);
                    }
                    let t0 = (self.opts.clock)();
                    self.pause(&e, &mut wait);
                    self.lookup_secs += (self.opts.clock)() - t0;
                    attempt += 1;
                }
                other => return other,
            }
        }
    }

    /// Whether one more history page still fits the run's lookup budget,
    /// counted from now (review 4, N10): a lookup whose pages each answer
    /// slowly stops between pages, so the bound is the budget plus one request
    fn more_time(&self) -> impl Fn() -> bool + 'a {
        let clock = self.opts.clock;
        let deadline = clock() + (LOOKUP_BUDGET_SECS - self.lookup_secs);
        move || clock() < deadline
    }

    /// From now on this run sends without looking the history up
    fn unreadable(&mut self, why: String) -> History {
        self.history_unreadable = true;
        self.warn_once(why);
        History::Unreadable
    }

    fn stop_for(&mut self, e: &CallError) {
        let text = e.to_string();
        self.r.stop = Some(match e.class() {
            ErrorClass::Auth => Stop::SignInAgain(text),
            ErrorClass::Config => Stop::ApiAccount(text),
            ErrorClass::Rejected => Stop::Refused(text),
            ErrorClass::Transient => Stop::Network(text),
            ErrorClass::Uncertain => Stop::NoAnswer(text),
        });
    }

    /// Plays this run won't try after a stop
    fn left_over(&mut self, items: &[Item]) {
        for i in items {
            match i.kind {
                Kind::Fresh => self.r.unsent += 1,
                Kind::Inflight | Kind::Stale => self.r.uncertain += 1,
            }
        }
    }

    /// The start times in the account's history over these plays' range:
    /// signed with the session, else unsigned. Only a failure that sending
    /// would meet as well stops the run ([`blocks_sending`]); a key refused by
    /// the unsigned call too stops it with that error.
    ///
    /// Once a lookup ends unreadable, or the run's lookups have taken
    /// [`LOOKUP_BUDGET_SECS`], the history counts as unreadable for the rest
    /// of the run: a large log never waits on a hanging lookup per batch.
    fn history(&mut self, items: &[Item]) -> History {
        if self.history_unreadable {
            return History::Unreadable;
        }
        let too_long = "the account's history took too long to read; the rest of this run goes unchecked";
        if self.lookup_secs >= LOOKUP_BUDGET_SECS {
            return self.unreadable(too_long.into());
        }
        let too_many = "too many scrobbles in a batch's time to check the history";
        let from = items.iter().map(|i| i.utc).min().unwrap_or(0) - 1;
        let to = items.iter().map(|i| i.utc).max().unwrap_or(0) + 1;
        let (client, user, sk) = (self.client, self.session.name.clone(), self.session.key.clone());
        let more = self.more_time();
        let signed = self.lookup(read_again, || {
            client.recent_timestamps(&user, from, to, HISTORY_MAX_PAGES, Some(&sk), &more)
        });
        let first = match signed {
            Ok(Pages::All(set)) => return History::Found(set),
            Ok(Pages::TooMany) => return self.unreadable(too_many.into()),
            Ok(Pages::OutOfTime) => return self.unreadable(too_long.into()),
            Err(e) => e,
        };
        if blocks_sending(&first) {
            self.stop_for(&first);
            return History::Stop;
        }
        if self.lookup_secs >= LOOKUP_BUDGET_SECS {
            return self.unreadable(format!("{too_long} ({first})"));
        }
        // Any other failure of the signed call, a refused signature included:
        // the method needs no session, so once more without it. After a
        // timeout, a single try: the same hang shouldn't cost the pauses twice.
        let again = if first.class() == ErrorClass::Uncertain { write_again } else { read_again };
        let more = self.more_time();
        match self.lookup(again, || client.recent_timestamps(&user, from, to, HISTORY_MAX_PAGES, None, &more)) {
            Ok(Pages::All(set)) => {
                self.warn_once(format!("the history was read without the session (signed lookup: {first})"));
                History::Found(set)
            }
            Ok(Pages::TooMany) => self.unreadable(too_many.into()),
            Ok(Pages::OutOfTime) => self.unreadable(format!("{too_long} ({first})")),
            Err(e) if blocks_sending(&e) || e.class() == ErrorClass::Config => {
                self.stop_for(&e);
                History::Stop
            }
            Err(e) => self.unreadable(format!(
                "the account's history couldn't be read (signed: {first}; unsigned: {e}); \
                 this run goes unchecked"
            )),
        }
    }

    /// Up to [`MAX_BATCH`] plays: check the history, then send what isn't there
    fn process(&mut self, chunk: &[Item]) -> Result<(), String> {
        let mut changes = Vec::new();
        let mut send = Vec::new();
        match self.history(chunk) {
            History::Stop => {
                self.left_over(chunk);
                return Ok(());
            }
            History::Found(set) => {
                for i in chunk {
                    if set.contains(&i.utc) {
                        changes.push((i.key, i.utc, Change::Done("found".into())));
                        self.r.found += 1;
                    } else if i.kind == Kind::Stale {
                        changes.push((i.key, i.utc, Change::Done("unverified".into())));
                        self.r.unverified += 1;
                    } else {
                        send.push(*i);
                    }
                }
            }
            History::Unreadable => {
                for i in chunk {
                    match i.kind {
                        Kind::Fresh => {
                            self.unchecked.insert(i.key);
                            send.push(*i);
                        }
                        Kind::Inflight => self.r.uncertain += 1,
                        Kind::Stale => {
                            changes.push((i.key, i.utc, Change::Done("unverified".into())));
                            self.r.unverified += 1;
                        }
                    }
                }
            }
        }
        self.record(&changes)?;
        if send.is_empty() {
            return Ok(());
        }
        match self.send_batch(&send)? {
            Sent::Answered | Sent::Stopped => Ok(()),
            Sent::Refused(msg) if send.len() == 1 => {
                // A lone play: nothing tells a bad play from a request Last.fm
                // refuses whatever it holds. It stays for the next run.
                self.r.unsent += 1;
                self.r.stop = Some(Stop::Refused(msg));
                Ok(())
            }
            Sent::Refused(_) => self.split(&send),
        }
    }

    /// Error 6 on a batch: one bad play spoils it, or Last.fm refuses every
    /// request. The plays go one by one. A play's error 6 is final only once
    /// another play of the batch went through; error 6 on
    /// [`MAX_REFUSED_IN_A_ROW`] plays in a row stops the run. With no play
    /// through, nothing is settled and the log stays.
    fn split(&mut self, items: &[Item]) -> Result<(), String> {
        let mut through = false;
        let mut pending: Vec<(Item, String)> = Vec::new();
        let mut in_a_row = 0;
        let mut tried = 0;
        for it in items {
            if self.r.stop.is_some() {
                break;
            }
            tried += 1;
            match self.send_batch(std::slice::from_ref(it))? {
                Sent::Answered => {
                    through = true;
                    in_a_row = 0;
                    for (p, msg) in std::mem::take(&mut pending) {
                        self.refuse(&p, msg)?;
                    }
                }
                Sent::Refused(msg) => {
                    in_a_row += 1;
                    if in_a_row >= MAX_REFUSED_IN_A_ROW {
                        self.r.stop = Some(Stop::Refused(format!("{msg} ({in_a_row} plays in a row)")));
                    }
                    if through {
                        self.refuse(it, msg)?;
                    } else {
                        pending.push((*it, msg));
                    }
                }
                Sent::Stopped => {}
            }
        }
        // Recorded unsent with the batch, and kept for the next run
        self.r.unsent += items.len() - tried + pending.len();
        if let (Some((_, msg)), None) = (pending.first(), &self.r.stop) {
            self.r.stop = Some(Stop::Refused(msg.clone()));
        }
        Ok(())
    }

    fn refuse(&mut self, i: &Item, message: String) -> Result<(), String> {
        self.r.refused.push(settled(i.play, 6, message));
        self.record(&[(i.key, i.utc, Change::Done("refused:6".into()))])
    }

    fn send_batch(&mut self, chunk: &[Item]) -> Result<Sent, String> {
        let batch = self.r.batches;
        self.r.batches += 1;
        let marks: Vec<_> = chunk.iter().map(|i| (i.key, i.utc, Change::Inflight)).collect();
        let plays: Vec<Scrobble> = chunk.iter().map(|i| scrobble_of(i.play, i.utc)).collect();
        let (client, sk) = (self.client, self.session.key.clone());
        let mut wait = self.opts.retry.first_wait;
        let mut attempt = 1;
        let res = loop {
            // Marked before every try, so that `since` is when the batch last
            // went out, however long the earlier tries and pauses took
            self.record(&marks)?;
            if attempt == 1 {
                self.opts.hooks.at(Checkpoint::Sending { batch })?;
            }
            match client.scrobble(&sk, &plays) {
                Err(e) if write_again(&e) && attempt < self.opts.retry.attempts => {
                    self.pause(&e, &mut wait);
                    attempt += 1;
                }
                other => break other,
            }
        };
        match res {
            Ok(outcomes) => {
                self.opts.hooks.at(Checkpoint::Answered { batch })?;
                let mut changes = Vec::new();
                for (i, o) in chunk.iter().zip(outcomes) {
                    match o {
                        Outcome::Accepted => {
                            self.r.accepted += 1;
                            if self.unchecked.contains(&i.key) {
                                self.r.unchecked += 1;
                            }
                            changes.push((i.key, i.utc, Change::Done("accepted".into())));
                        }
                        Outcome::Ignored { code: IGNORED_DAILY_LIMIT, .. } => {
                            self.r.unsent += 1;
                            self.r.stop = Some(Stop::DailyLimit);
                            changes.push((i.key, i.utc, Change::Unsent));
                        }
                        Outcome::Ignored { code: IGNORED_TOO_NEW, .. } => {
                            // Last.fm's margin is narrower than ours: once its time has passed
                            self.r.in_future += 1;
                            changes.push((i.key, i.utc, Change::Unsent));
                        }
                        Outcome::Ignored { code, message } => {
                            self.r.ignored.push(settled(i.play, code, message));
                            changes.push((i.key, i.utc, Change::Done(format!("ignored:{code}"))));
                        }
                    }
                }
                self.record(&changes)?;
                Ok(Sent::Answered)
            }
            Err(e @ CallError::Api { code: 6, .. }) => {
                self.record(&unsent_changes(chunk))?;
                Ok(Sent::Refused(e.to_string()))
            }
            Err(e) if e.class() == ErrorClass::Uncertain => {
                // Left inflight: a later run checks the account's history
                self.r.uncertain += chunk.len();
                self.stop_for(&e);
                Ok(Sent::Stopped)
            }
            Err(e) => {
                // Last.fm answered "no", or the request never left: not sent
                self.r.unsent += chunk.len();
                self.stop_for(&e);
                self.record(&unsent_changes(chunk))?;
                Ok(Sent::Stopped)
            }
        }
    }
}

fn unsent_changes(chunk: &[Item]) -> Vec<(Key, i64, Change)> {
    chunk.iter().map(|i| (i.key, i.utc, Change::Unsent)).collect()
}

fn settled(p: &Play, code: u32, message: String) -> Settled {
    Settled { line_no: p.line_no, artist: p.artist.clone(), title: p.title.clone(), code, message }
}

pub(crate) fn scrobble_of(p: &Play, utc: i64) -> Scrobble {
    Scrobble {
        artist: p.artist.clone(),
        track: p.title.clone(),
        timestamp: utc,
        album: p.album.clone(),
        track_number: p.track,
        duration: (p.length > 0).then_some(p.length),
        mbid: p.mbid.clone(),
    }
}

/// Archive the log on the computer, then empty it on the iPod. Any failure
/// leaves the iPod's log as it was.
pub(crate) fn empty_log(opts: &Options, log_path: &Path, read: &[u8], r: &mut Report) {
    match fs::read(log_path) {
        Ok(now) if now == read => {}
        Ok(_) => {
            r.log_kept = Some("the log changed while sending; it will be emptied next time".into());
            return;
        }
        Err(e) => {
            r.log_kept = Some(format!("couldn't read the log again: {e}"));
            return;
        }
    }
    match archive(opts, read) {
        Ok(p) => r.archived_to = Some(p),
        Err(e) => {
            r.log_kept = Some(format!("couldn't keep a copy of the log on this computer: {e}"));
            return;
        }
    }
    // Zero bytes: the firmware writes a fresh header (its own version and
    // zone) into an empty log
    match replace_file(log_path, b"") {
        Ok(()) => {
            r.log_emptied = true;
            remove_apple_double(log_path);
        }
        Err(e) => r.log_kept = Some(format!("couldn't empty the log on the iPod: {e}")),
    }
}

/// `<data>/archive/<iPod>/<UTC time>.scrobbler.log`: the S lines and anything
/// unreadable stay on the computer after the iPod's log is emptied
fn archive(opts: &Options, bytes: &[u8]) -> std::io::Result<PathBuf> {
    let dev = &Key::legacy(opts.device, b"").hex()[..16];
    let dir = opts.data_dir.join("archive").join(dev);
    fs::create_dir_all(&dir)?;
    let stamp = file_stamp((opts.clock)());
    let mut path = dir.join(format!("{stamp}.scrobbler.log"));
    let mut n = 1;
    while path.exists() {
        n += 1;
        path = dir.join(format!("{stamp}-{n}.scrobbler.log"));
    }
    replace_file(&path, bytes)?;
    let mut old: Vec<(std::time::SystemTime, PathBuf)> = Vec::new();
    for e in fs::read_dir(&dir)?.filter_map(Result::ok) {
        let p = e.path();
        let name = p.to_string_lossy();
        if name.ends_with(".rw-new") {
            // A copy cut short by a crash
            let _ = fs::remove_file(&p);
        } else if name.ends_with(".scrobbler.log") {
            let t = e.metadata().and_then(|m| m.modified()).unwrap_or(std::time::UNIX_EPOCH);
            old.push((t, p));
        }
    }
    if old.len() > ARCHIVE_KEEP {
        old.sort();
        for (_, p) in &old[..old.len() - ARCHIVE_KEEP] {
            let _ = fs::remove_file(p);
        }
    }
    Ok(path)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::api::{ApiConfig, HttpReply, Transport, TransportError};
    use crate::fsutil::tests::scratch;
    use std::cell::{Cell, RefCell};
    use std::collections::HashMap;

    const HEADER: &str = "#AUDIOSCROBBLER/1.1\n#TZ/UTC\n#CLIENT/RockWheel test\n";
    const NOW: i64 = 1_800_000_000;

    /// Takes every scrobble and lists them in the history, or fails as told
    #[derive(Default)]
    struct Fake {
        fail: RefCell<Option<TransportError>>,
        /// Answers every scrobble with this HTTP status and body instead
        answer: RefCell<Option<(u16, Option<u64>, String)>>,
        scrobble_calls: Cell<usize>,
        taken: RefCell<Vec<i64>>,
    }

    fn form(body: &str) -> HashMap<String, String> {
        let dec = |s: &str| {
            let b = s.as_bytes();
            let (mut out, mut i) = (Vec::new(), 0);
            while i < b.len() {
                if b[i] == b'%' {
                    out.push(u8::from_str_radix(&s[i + 1..i + 3], 16).unwrap());
                    i += 3;
                } else {
                    out.push(b[i]);
                    i += 1;
                }
            }
            String::from_utf8(out).unwrap()
        };
        body.split('&').filter_map(|kv| kv.split_once('=')).map(|(k, v)| (dec(k), dec(v))).collect()
    }

    impl Transport for Fake {
        fn post_form(&self, _url: &str, body: &str) -> Result<HttpReply, TransportError> {
            let p = form(body);
            let ok = |body: String| Ok(HttpReply { status: 200, retry_after: None, body });
            if p["method"] == "user.getRecentTracks" {
                let (from, to): (i64, i64) = (p["from"].parse().unwrap(), p["to"].parse().unwrap());
                let items: Vec<String> = self
                    .taken
                    .borrow()
                    .iter()
                    .filter(|t| (from..=to).contains(*t))
                    .map(|t| format!(r#"{{"date":{{"uts":"{t}"}}}}"#))
                    .collect();
                return ok(format!(
                    r#"{{"recenttracks":{{"track":[{}],"@attr":{{"totalPages":"1"}}}}}}"#,
                    items.join(",")
                ));
            }
            self.scrobble_calls.set(self.scrobble_calls.get() + 1);
            if let Some(e) = self.fail.borrow().clone() {
                return Err(e);
            }
            if let Some((status, retry_after, body)) = self.answer.borrow().clone() {
                return Ok(HttpReply { status, retry_after, body });
            }
            let n = (0..).take_while(|i| p.contains_key(&format!("timestamp[{i}]"))).count();
            for i in 0..n {
                self.taken.borrow_mut().push(p[&format!("timestamp[{i}]")].parse().unwrap());
            }
            let one = r##"{"ignoredMessage":{"code":"0","#text":""}}"##;
            let items = vec![one; n].join(",");
            ok(format!(r#"{{"scrobbles":{{"@attr":{{"accepted":{n},"ignored":0}},"scrobble":[{items}]}}}}"#))
        }
    }

    fn volume(name: &str, lines: &[String]) -> (PathBuf, PathBuf) {
        let d = scratch(name);
        let vol = d.join("IPOD");
        fs::create_dir_all(vol.join(".rockbox")).unwrap();
        fs::write(vol.join(".rockbox/scrobbler_play.dat"), b"waiting play").unwrap();
        let mut text = HEADER.to_string();
        for l in lines {
            text.push_str(l);
            text.push('\n');
        }
        fs::write(vol.join(LOG_NAME), text).unwrap();
        (vol, d.join("data"))
    }

    fn line(i: i64, rating: char) -> String {
        format!("Artist {i}\tAlbum\tSong {i}\t{i}\t200\t{rating}\t{}\t", NOW - 3600 + i * 60)
    }

    static UTC: TimeZone = TimeZone::UTC;
    static DEV: std::sync::LazyLock<DeviceId> = std::sync::LazyLock::new(|| DeviceId("d".into()));

    fn clock() -> i64 {
        NOW
    }

    fn opts<'a>(vol: &'a Path, data: &'a Path, dry: bool) -> Options<'a> {
        Options {
            volume: vol,
            device: &DEV,
            data_dir: data,
            zone: Some(&UTC),
            clock: &clock,
            dry_run: dry,
            account: None,
            discard_ahead: false,
            retry: Retry::default(),
            sleep: &|_| {},
            hooks: &NoHooks,
        }
    }

    fn session() -> Session {
        Session { name: "u".into(), key: "sk".into() }
    }

    fn send(o: &Options, t: &Fake) -> Report {
        let cfg = ApiConfig::new("k", "s");
        let client = Client::new(&cfg, t);
        run(o, Some((&client, &session()))).unwrap()
    }

    #[test]
    fn dry_run_changes_nothing() {
        let (vol, data) = volume("dry", &[line(1, 'L'), line(2, 'S'), "bad".into()]);
        let before = fs::read(vol.join(LOG_NAME)).unwrap();
        let r = run(&opts(&vol, &data, true), None).unwrap();
        assert_eq!((r.plays, r.skips, r.to_send, r.malformed.len()), (1, 1, 1, 1));
        assert_eq!(r.preview[0].artist, "Artist 1");
        assert_eq!(fs::read(vol.join(LOG_NAME)).unwrap(), before);
        assert!(!data.exists(), "a dry run writes no ledger");
    }

    /// Review 1, L7: the log is emptied to zero bytes; the firmware writes a
    /// fresh header into it
    #[test]
    fn empties_to_zero_bytes_and_leaves_the_waiting_play_alone() {
        let (vol, data) = volume("empty", &[line(1, 'L'), line(2, 'S'), line(3, 'L')]);
        let t = Fake::default();
        let r = send(&opts(&vol, &data, false), &t);
        assert_eq!((r.accepted, r.skips, r.batches, r.unchecked), (2, 1, 1, 0));
        assert!(r.log_emptied, "{r:?}");
        assert_eq!(fs::read(vol.join(LOG_NAME)).unwrap(), b"");
        assert_eq!(fs::read(vol.join(".rockbox/scrobbler_play.dat")).unwrap(), b"waiting play");
        let archived = fs::read_to_string(r.archived_to.unwrap()).unwrap();
        assert!(archived.contains("Song 2\t2\t200\tS"));
        assert!(!temp_path(&vol.join(LOG_NAME)).exists());
        // An empty log is left alone next time
        let r = send(&opts(&vol, &data, false), &t);
        assert!(!r.log_emptied && r.log_kept.is_none() && r.archived_to.is_none());
    }

    #[test]
    fn a_failed_send_never_empties_the_log() {
        let (vol, data) = volume("fail", &[line(1, 'L')]);
        let before = fs::read(vol.join(LOG_NAME)).unwrap();
        let t = Fake { fail: RefCell::new(Some(TransportError::NotSent("offline".into()))), ..Default::default() };
        let r = send(&opts(&vol, &data, false), &t);
        assert_eq!(t.scrobble_calls.get(), 5, "retried");
        assert_eq!(r.retries, 4);
        assert!(matches!(r.stop, Some(Stop::Network(_))));
        assert_eq!(r.unsent, 1);
        assert!(!r.log_emptied);
        assert_eq!(fs::read(vol.join(LOG_NAME)).unwrap(), before);
        // Not sent: the next run sends it, with no check first
        assert!(Ledger::open(&data).unwrap().is_empty());
    }

    #[test]
    fn an_unanswered_send_is_not_repeated_blindly() {
        let (vol, data) = volume("uncertain", &[line(1, 'L')]);
        let before = fs::read(vol.join(LOG_NAME)).unwrap();
        let t = Fake { fail: RefCell::new(Some(TransportError::Uncertain("timeout".into()))), ..Default::default() };
        let r = send(&opts(&vol, &data, false), &t);
        assert_eq!(t.scrobble_calls.get(), 1);
        assert_eq!(r.uncertain, 1);
        assert!(matches!(r.stop, Some(Stop::NoAnswer(_))));
        assert_eq!(fs::read(vol.join(LOG_NAME)).unwrap(), before);
        // Right after, it waits for the check rather than being sent again
        let r = send(&opts(&vol, &data, false), &t);
        assert_eq!(t.scrobble_calls.get(), 1);
        assert_eq!(r.uncertain, 1);
        assert!(r.log_kept.is_some());
    }

    #[test]
    fn a_log_changed_meanwhile_is_kept() {
        let (vol, data) = volume("changed", &[line(1, 'L')]);
        let t = Fake::default();
        struct Append<'a>(&'a Path);
        impl Hooks for Append<'_> {
            fn at(&self, p: Checkpoint) -> Result<(), String> {
                if p == Checkpoint::Emptying {
                    let mut t = fs::read_to_string(self.0).unwrap();
                    t.push_str(&line(9, 'L'));
                    t.push('\n');
                    fs::write(self.0, t).unwrap();
                }
                Ok(())
            }
        }
        let log = vol.join(LOG_NAME);
        let hooks = Append(&log);
        let mut o = opts(&vol, &data, false);
        o.hooks = &hooks;
        let r = send(&o, &t);
        assert!(!r.log_emptied);
        assert!(r.log_kept.unwrap().contains("changed"));
        assert!(fs::read_to_string(&log).unwrap().contains("Song 9"));
        // The next run sends only the new line, then empties
        let r = send(&opts(&vol, &data, false), &t);
        assert_eq!((r.already_sent, r.accepted), (1, 1));
        assert!(r.log_emptied);
    }

    #[test]
    fn old_untagged_and_duplicate_plays_are_settled_without_sending() {
        let old = format!("Old\tA\tT\t1\t200\tL\t{}\t", NOW - MAX_AGE_SECS - 10);
        let untagged = format!("<UNTAGGED>\tA\tT\t1\t200\tL\t{}\t", NOW - 100);
        let (vol, data) = volume("final", &[old, untagged, line(1, 'L'), line(1, 'L')]);
        let r = send(&opts(&vol, &data, false), &Fake::default());
        assert_eq!((r.too_old, r.untagged, r.duplicates, r.accepted), (1, 1, 1, 1));
        assert!(r.log_emptied);
    }

    /// Review 1, L2 (probe P7): `Retry-After: 0` still backs off
    #[test]
    fn retry_after_zero_still_backs_off() {
        let (vol, data) = volume("retry0", &[line(1, 'L')]);
        let t = Fake {
            answer: RefCell::new(Some((429, Some(0), r#"{"error":29,"message":"Rate Limit Exceeded"}"#.into()))),
            ..Default::default()
        };
        let sleeps = RefCell::new(Vec::new());
        let sleep = |d: Duration| sleeps.borrow_mut().push(d.as_secs());
        let mut o = opts(&vol, &data, false);
        o.sleep = &sleep;
        let r = send(&o, &t);
        assert!(matches!(r.stop, Some(Stop::Network(_))));
        assert_eq!(*sleeps.borrow(), vec![2, 4, 8, 16]);
        // A longer Retry-After wins, capped at a minute
        *t.answer.borrow_mut() = Some((429, Some(500), r#"{"error":29,"message":"x"}"#.into()));
        sleeps.borrow_mut().clear();
        send(&o, &t);
        assert_eq!(*sleeps.borrow(), vec![60, 60, 60, 60]);
    }

    /// Review 1, L6: with the computer's zone unknown, local times wait;
    /// UTC logs still go
    #[test]
    fn an_unknown_zone_holds_local_times() {
        let (vol, data) = volume("nozone", &[line(1, 'L')]);
        let local = format!("#AUDIOSCROBBLER/1.1\n#TZ/UNKNOWN\n#CLIENT/x\n{}\n", line(2, 'L'));
        fs::write(vol.join(LOG_NAME), &local).unwrap();
        let t = Fake::default();
        let mut o = opts(&vol, &data, false);
        o.zone = None;
        let r = send(&o, &t);
        assert_eq!((r.no_zone, r.accepted, t.scrobble_calls.get()), (1, 0, 0));
        assert!(!r.log_emptied && r.log_kept.is_some());
        assert!(r.warnings.iter().any(|w| w.contains("time zone is unknown")));
        assert_eq!(fs::read_to_string(vol.join(LOG_NAME)).unwrap(), local);
        // A UTC log needs no zone
        fs::write(vol.join(LOG_NAME), format!("{HEADER}{}\n", line(2, 'L'))).unwrap();
        let r = send(&o, &t);
        assert_eq!((r.no_zone, r.accepted), (0, 1));
        assert!(r.log_emptied);
    }

    /// Review 1, polish: a copy cut short in the archive folder is removed
    #[test]
    fn a_cut_archive_copy_is_removed() {
        let (vol, data) = volume("archive-tmp", &[line(1, 'L')]);
        let dir = data.join("archive").join(&Key::legacy(&DEV, b"").hex()[..16]);
        fs::create_dir_all(&dir).unwrap();
        fs::write(dir.join("20200101T000000Z.scrobbler.log.rw-new"), b"cut").unwrap();
        let r = send(&opts(&vol, &data, false), &Fake::default());
        assert!(r.log_emptied);
        let names: Vec<String> =
            fs::read_dir(&dir).unwrap().map(|e| e.unwrap().file_name().to_string_lossy().into_owned()).collect();
        assert_eq!(names.len(), 1, "{names:?}");
        assert!(names[0].ends_with(".scrobbler.log"));
    }

    /// Every history lookup hangs `secs` and then times out; scrobbling works.
    /// The clock is shared with the run, so a hang costs run time.
    struct Hanging<'c> {
        clock: &'c Cell<i64>,
        secs: i64,
        lookups: Cell<usize>,
        inner: Fake,
    }

    impl Transport for Hanging<'_> {
        fn post_form(&self, url: &str, body: &str) -> Result<HttpReply, TransportError> {
            if body.contains("method=user.getRecentTracks") {
                self.lookups.set(self.lookups.get() + 1);
                self.clock.set(self.clock.get() + self.secs);
                return Err(TransportError::Uncertain("timeout".into()));
            }
            self.inner.post_form(url, body)
        }
    }

    /// 150 plays, three batches, under a hanging history
    fn hanging_run(name: &str, secs: i64) -> (Report, usize, i64) {
        let lines: Vec<String> = (0..150)
            .map(|i| format!("Artist {i}\tAlbum\tSong {i}\t1\t200\tL\t{}\t", NOW - 3 * 3600 + i * 60))
            .collect();
        let (vol, data) = volume(name, &lines);
        let clock = Cell::new(NOW);
        let t = Hanging { clock: &clock, secs, lookups: Cell::new(0), inner: Fake::default() };
        let now = || clock.get();
        let sleep = |d: Duration| clock.set(clock.get() + d.as_secs() as i64);
        let mut o = opts(&vol, &data, false);
        o.clock = &now;
        o.sleep = &sleep;
        let cfg = ApiConfig::new("k", "s");
        let client = Client::new(&cfg, &t);
        let r = run(&o, Some((&client, &session()))).unwrap();
        (r, t.lookups.get(), clock.get() - NOW)
    }

    /// Review 3, N8 (probe P16): lookups that hang 60 s each are bounded by the
    /// run's budget, and the batches after the first look nothing up
    #[test]
    fn hanging_lookups_are_bounded_per_run() {
        let (r, lookups, secs) = hanging_run("hang-60", 60);
        // Signed: 60 + 2 + 60 + 4 + 60 = 186 s, past the budget; no unsigned try
        assert_eq!(lookups, 3);
        assert!(secs <= LOOKUP_BUDGET_SECS + 60, "{secs} s");
        assert_eq!((r.accepted, r.unchecked, r.batches), (150, 150, 3));
        assert!(r.warnings.iter().any(|w| w.contains("took too long")), "{:?}", r.warnings);
        assert!(r.log_emptied);
    }

    /// Review 3, N8: after the signed lookup timed out, the unsigned one gets a
    /// single try, and an unreadable history isn't looked up again this run
    #[test]
    fn a_timed_out_history_is_given_up_for_the_run() {
        let (r, lookups, secs) = hanging_run("hang-1", 1);
        // Signed: 5 tries with pauses of 2, 4, 8, 16 s; unsigned: 1 try
        assert_eq!(lookups, 6);
        assert_eq!(secs, 5 + 30 + 1);
        assert_eq!((r.accepted, r.unchecked), (150, 150));
        assert!(r.warnings.iter().any(|w| w.contains("couldn't be read")), "{:?}", r.warnings);
    }

    /// History pages that each answer after `secs`, `pages` of them per lookup
    struct SlowPages<'c> {
        clock: &'c Cell<i64>,
        secs: i64,
        pages: u32,
        requests: Cell<usize>,
        inner: Fake,
    }

    impl Transport for SlowPages<'_> {
        fn post_form(&self, url: &str, body: &str) -> Result<HttpReply, TransportError> {
            if body.contains("method=user.getRecentTracks") {
                self.requests.set(self.requests.get() + 1);
                self.clock.set(self.clock.get() + self.secs);
                let ok = format!(r#"{{"recenttracks":{{"track":[],"@attr":{{"totalPages":"{}"}}}}}}"#, self.pages);
                return Ok(HttpReply { status: 200, retry_after: None, body: ok });
            }
            self.inner.post_form(url, body)
        }
    }

    /// Review 4, N10 (probe P18): a lookup whose pages all answer, each just
    /// under the timeout, stops between pages once the run's budget is spent,
    /// and no later batch starts another lookup
    #[test]
    fn slow_history_pages_stop_at_the_budget() {
        let lines: Vec<String> = (0..150)
            .map(|i| format!("Artist {i}\tAlbum\tSong {i}\t1\t200\tL\t{}\t", NOW - 3 * 3600 + i * 60))
            .collect();
        let (vol, data) = volume("slow-pages", &lines);
        let clock = Cell::new(NOW);
        let t = SlowPages { clock: &clock, secs: 59, pages: HISTORY_MAX_PAGES, requests: Cell::new(0), inner: Fake::default() };
        let now = || clock.get();
        let sleep = |d: Duration| clock.set(clock.get() + d.as_secs() as i64);
        let mut o = opts(&vol, &data, false);
        o.clock = &now;
        o.sleep = &sleep;
        let cfg = ApiConfig::new("k", "s");
        let client = Client::new(&cfg, &t);
        let r = run(&o, Some((&client, &session()))).unwrap();
        // Pages at 59, 118, 177, 236 s: the fourth starts before the budget
        // and is the last; nothing more for batches 2 and 3
        assert_eq!(t.requests.get(), 4);
        assert!(clock.get() - NOW <= LOOKUP_BUDGET_SECS + 60, "{} s", clock.get() - NOW);
        assert_eq!((r.accepted, r.unchecked, r.batches), (150, 150, 3));
        assert!(r.warnings.iter().any(|w| w.contains("took too long")), "{:?}", r.warnings);
        assert!(r.log_emptied);
    }

    /// Review 1 of the helper, L3: lookups that each answer in one slow page
    /// never meet the between-pages check, so the check before each lookup
    /// is what stops them: 5 batches, 4 lookups of 59 s (59…236 s), none
    /// after the budget
    #[test]
    fn slow_single_page_lookups_stop_before_the_next_batch() {
        let lines: Vec<String> = (0..250)
            .map(|i| format!("Artist {i}\tAlbum\tSong {i}\t1\t200\tL\t{}\t", NOW - 5 * 3600 + i * 60))
            .collect();
        let (vol, data) = volume("slow-one-page", &lines);
        let clock = Cell::new(NOW);
        let t = SlowPages { clock: &clock, secs: 59, pages: 1, requests: Cell::new(0), inner: Fake::default() };
        let now = || clock.get();
        let sleep = |d: Duration| clock.set(clock.get() + d.as_secs() as i64);
        let mut o = opts(&vol, &data, false);
        o.clock = &now;
        o.sleep = &sleep;
        let cfg = ApiConfig::new("k", "s");
        let client = Client::new(&cfg, &t);
        let r = run(&o, Some((&client, &session()))).unwrap();
        assert_eq!(t.requests.get(), 4, "batches 1–4 look up; batch 5 doesn't");
        assert_eq!((r.accepted, r.batches), (250, 5));
        assert!(r.warnings.iter().any(|w| w.contains("took too long")), "{:?}", r.warnings);
    }

    /// A whole run on a mounted FAT32 image, as the iPod's volume:
    /// `RW_LASTFM_FAT_DIR=<mount point> cargo test -p rw-lastfm -- --ignored --test-threads=1 fat`
    #[test]
    #[ignore]
    fn fat_volume_full_run() {
        let vol = PathBuf::from(std::env::var("RW_LASTFM_FAT_DIR").expect("RW_LASTFM_FAT_DIR"));
        fs::create_dir_all(vol.join(".rockbox")).unwrap();
        fs::write(vol.join(".rockbox/scrobbler_play.dat"), b"waiting play").unwrap();
        fs::write(vol.join(LOG_NAME), format!("{HEADER}{}\n{}\n", line(1, 'L'), line(2, 'S'))).unwrap();
        // The firmware's own files carry no attributes: drop what this test's
        // writes left beside them
        for p in [vol.join(".rockbox"), vol.join(".rockbox/scrobbler_play.dat"), vol.join(LOG_NAME)] {
            remove_apple_double(&p);
        }
        let data = scratch("fat-run").join("data");
        let r = send(&opts(&vol, &data, false), &Fake::default());
        assert!(r.log_emptied, "{r:?}");
        assert_eq!(fs::read(vol.join(LOG_NAME)).unwrap(), b"");
        assert_eq!(fs::read(vol.join(".rockbox/scrobbler_play.dat")).unwrap(), b"waiting play");
        for dir in [vol.clone(), vol.join(".rockbox")] {
            let names: Vec<String> =
                fs::read_dir(&dir).unwrap().map(|e| e.unwrap().file_name().to_string_lossy().into_owned()).collect();
            assert!(!names.iter().any(|n| n.starts_with("._") || n.ends_with(".rw-new")), "{names:?}");
        }
    }
}
