//! ListenBrainz HTTP API v1 client, `/.scrobbler.log` sender, and `.rockbox/history/lastfm.dat`
//! (`RWLF`) listening-history exporter for on-device Listening History & Highlights.

use crate::api::{as_i64, as_u32, encode, CallError, ErrorClass, Scrobble, Transport, TransportError};
use crate::fsutil::{remove_apple_double, replace_file, temp_path, RunLock};
use crate::ledger::{Change, Entry, Key, Ledger, State};
use crate::log::{self, Play, Problem, Rating, LOG_NAME};
use crate::send::{empty_log, preview, scrobble_of, untagged, utc_of, Checkpoint, Options, Report, Settled, Stop, VERIFY_AFTER_SECS};
use crate::time::{zone_name, FUTURE_CAP_SECS, FUTURE_SLACK_SECS};
use jiff::tz::TimeZone;
use jiff::Timestamp;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};
use std::fmt;
use std::fs;
use std::path::{Path, PathBuf};
use std::time::Duration;

pub const DEFAULT_API_URL: &str = "https://api.listenbrainz.org";
pub const LB_MAX_BATCH: usize = 100;
/// Official ListenBrainz rejects timestamps before 2002-10-01 00:00:00 UTC
pub const LISTEN_MIN_TS: i64 = 1_033_430_400;

const EPOCH_2000_UTC: i64 = 946_684_800;
const LF_END_REL: i64 = 36_525 * 86_400; // 2100-01-01 00:00:00
const LF_HEAD: usize = 32;
const LF_SBLOCK: usize = 256;
const LF_TBLOCK: usize = 256;
const LF_PBLOCK: usize = 4096;
const LF_POOL_WINDOW: usize = 16 * 1024;
const LF_NAME_LIMIT: usize = 1000; // strictly under firmware's LF_NAME_MAX (1024)
const MAX_REFUSED_IN_A_ROW: usize = 3;

/// Normalizes an optional custom ListenBrainz server URL into its API base
/// (without trailing `/` or `/1`). Empty defaults to `https://api.listenbrainz.org`.
pub fn normalize_api_url(raw: &str) -> Result<String, String> {
    let s = raw.trim();
    if s.is_empty() {
        return Ok(DEFAULT_API_URL.to_string());
    }
    let Some((scheme, rest)) = s.split_once("://") else {
        return Err("the server URL must start with https:// or http://".into());
    };
    let scheme_lc = scheme.to_ascii_lowercase();
    if scheme_lc != "https" && scheme_lc != "http" {
        return Err("the server URL must start with https:// or http://".into());
    }
    if rest.contains([' ', '\t', '\r', '\n', '?', '#']) {
        return Err("the server URL must not contain spaces, a query string or a fragment".into());
    }
    let trimmed = rest.trim_end_matches('/');
    let trimmed = trimmed.strip_suffix("/1").unwrap_or(trimmed).trim_end_matches('/');
    let host = trimmed.split('/').next().unwrap_or("");
    if host.is_empty() {
        return Err("the server URL has no host name".into());
    }
    if trimmed.eq_ignore_ascii_case("listenbrainz.org") || trimmed.eq_ignore_ascii_case("www.listenbrainz.org") {
        return Ok("https://api.listenbrainz.org".to_string());
    }
    Ok(format!("{scheme_lc}://{trimmed}"))
}

pub fn is_official_server(api_url: &str) -> bool {
    api_url.eq_ignore_ascii_case(DEFAULT_API_URL)
}

/// The web page where the user copies their ListenBrainz User Token
pub fn settings_page_url(api_url: &str) -> String {
    let base = normalize_api_url(api_url).unwrap_or_else(|_| DEFAULT_API_URL.to_string());
    if is_official_server(&base) {
        "https://listenbrainz.org/settings/".to_string()
    } else {
        format!("{base}/settings/")
    }
}

/// Distinct ledger key namespace so ListenBrainz plays never collide with Last.fm
/// or another ListenBrainz instance in `ledger.jsonl`.
pub fn ledger_account(api_url: &str, user_name: &str) -> String {
    let base = normalize_api_url(api_url).unwrap_or_else(|_| api_url.trim_end_matches('/').to_string());
    format!("listenbrainz:{base}:{user_name}")
}

/// Stored ListenBrainz credentials (token never printed in Debug or logs).
#[derive(Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct LbSession {
    pub name: String,
    pub token: String,
    #[serde(default = "default_url")]
    pub api_url: String,
}

fn default_url() -> String {
    DEFAULT_API_URL.to_string()
}

impl fmt::Debug for LbSession {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.debug_struct("LbSession")
            .field("name", &self.name)
            .field("api_url", &self.api_url)
            .field("token", &"…")
            .finish()
    }
}

pub struct LbClient<'a> {
    pub api_url: String,
    pub transport: &'a dyn Transport,
}

impl<'a> LbClient<'a> {
    pub fn new(api_url: &str, transport: &'a dyn Transport) -> Result<LbClient<'a>, String> {
        Ok(LbClient { api_url: normalize_api_url(api_url)?, transport })
    }

    fn parse_error(status: u16, retry_after: Option<u64>, body: &str) -> CallError {
        if let Ok(v) = serde_json::from_str::<Value>(body) {
            let msg = v
                .get("error")
                .or_else(|| v.get("message"))
                .and_then(Value::as_str)
                .unwrap_or("")
                .to_string();
            // Map HTTP 401 -> Last.fm auth code 9 so CallError::class() is ErrorClass::Auth;
            // HTTP 429 -> code 29 (Transient); HTTP 400 -> code 6 (Rejected)
            let mapped = match status {
                401 => 9,
                429 | 503 => 29,
                400 => 6,
                _ if status >= 500 => return CallError::Http { status, retry_after },
                _ => u32::from(status),
            };
            if !msg.is_empty() || matches!(status, 400 | 401 | 429) {
                return CallError::Api {
                    code: mapped,
                    message: if msg.is_empty() { format!("HTTP {status}") } else { msg },
                    retry_after,
                };
            }
        }
        if status == 401 {
            return CallError::Api { code: 9, message: "invalid ListenBrainz user token".into(), retry_after };
        }
        CallError::Http { status, retry_after }
    }

    /// `GET /1/validate-token`: verifies the user token and returns `user_name`.
    pub fn validate_token(&self, token: &str) -> Result<String, CallError> {
        let token = token.trim();
        if token.is_empty() {
            return Err(CallError::Api { code: 9, message: "the token is empty".into(), retry_after: None });
        }
        let url = format!("{}/1/validate-token", self.api_url);
        let reply = self.transport.get_json(&url, Some(token)).map_err(CallError::Transport)?;
        if !(200..300).contains(&reply.status) {
            return Err(Self::parse_error(reply.status, reply.retry_after, &reply.body));
        }
        let v: Value = serde_json::from_str(&reply.body).map_err(|_| CallError::BadAnswer("not JSON".into()))?;
        let valid = v.get("valid").and_then(Value::as_bool).unwrap_or(false);
        if !valid {
            let msg = v.get("message").and_then(Value::as_str).unwrap_or("invalid token").to_string();
            return Err(CallError::Api { code: 9, message: msg, retry_after: None });
        }
        let user = v
            .get("user_name")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .unwrap_or("listenbrainz")
            .to_string();
        Ok(user)
    }

    /// `POST /1/submit-listens` with `"listen_type": "import"`.
    pub fn submit_listens(&self, token: &str, plays: &[Scrobble]) -> Result<(), CallError> {
        assert!(!plays.is_empty() && plays.len() <= LB_MAX_BATCH);
        let payload: Vec<Value> = plays
            .iter()
            .map(|s| {
                let mut info = serde_json::Map::new();
                info.insert("media_player".into(), json!("RockWheel"));
                info.insert("submission_client".into(), json!("RockWheel Installer"));
                info.insert("submission_client_version".into(), json!(env!("CARGO_PKG_VERSION")));
                if let Some(n) = s.track_number {
                    info.insert("tracknumber".into(), json!(n));
                }
                if let Some(d) = s.duration {
                    info.insert("duration_ms".into(), json!(u64::from(d) * 1000));
                }
                if let Some(m) = &s.mbid {
                    info.insert("recording_mbid".into(), json!(m));
                }
                let mut meta = serde_json::Map::new();
                meta.insert("artist_name".into(), json!(s.artist));
                meta.insert("track_name".into(), json!(s.track));
                if let Some(a) = &s.album {
                    meta.insert("release_name".into(), json!(a));
                }
                meta.insert("additional_info".into(), Value::Object(info));
                json!({
                    "listened_at": s.timestamp,
                    "track_metadata": Value::Object(meta),
                })
            })
            .collect();
        let body = json!({
            "listen_type": "import",
            "payload": payload,
        })
        .to_string();
        let url = format!("{}/1/submit-listens", self.api_url);
        let reply = self.transport.post_json(&url, Some(token.trim()), &body).map_err(CallError::Transport)?;
        if !(200..300).contains(&reply.status) {
            return Err(Self::parse_error(reply.status, reply.retry_after, &reply.body));
        }
        Ok(())
    }

    /// `GET /1/user/{user}/listens`: start timestamps in `(min_ts, max_ts)` for
    /// checking whether an `inflight` batch already landed.
    pub fn recent_timestamps(
        &self,
        user: &str,
        token: Option<&str>,
        min_ts_exclusive: i64,
        max_ts_exclusive: i64,
    ) -> Result<HashSet<i64>, CallError> {
        let url = format!(
            "{}/1/user/{}/listens?min_ts={min_ts_exclusive}&max_ts={max_ts_exclusive}&count=100",
            self.api_url,
            encode(user)
        );
        let reply = self.transport.get_json(&url, token).map_err(CallError::Transport)?;
        if !(200..300).contains(&reply.status) {
            return Err(Self::parse_error(reply.status, reply.retry_after, &reply.body));
        }
        let v: Value = serde_json::from_str(&reply.body).map_err(|_| CallError::BadAnswer("not JSON".into()))?;
        let mut out = HashSet::new();
        if let Some(arr) = v.get("payload").and_then(|p| p.get("listens")).and_then(Value::as_array) {
            for item in arr {
                if let Some(ts) = item.get("listened_at").and_then(as_i64) {
                    out.insert(ts);
                }
            }
        }
        Ok(out)
    }

    /// Fetches one page of listens (`count` up to 1000) older than `max_ts` (when given).
    pub fn listens_page(
        &self,
        user: &str,
        token: Option<&str>,
        max_ts: Option<i64>,
        count: u32,
    ) -> Result<Vec<FetchedListen>, CallError> {
        let mut url = format!("{}/1/user/{}/listens?count={count}", self.api_url, encode(user));
        if let Some(ts) = max_ts {
            url.push_str(&format!("&max_ts={ts}"));
        }
        let reply = self.transport.get_json(&url, token).map_err(CallError::Transport)?;
        if !(200..300).contains(&reply.status) {
            return Err(Self::parse_error(reply.status, reply.retry_after, &reply.body));
        }
        let v: Value = serde_json::from_str(&reply.body).map_err(|_| CallError::BadAnswer("not JSON".into()))?;
        let arr = v
            .get("payload")
            .and_then(|p| p.get("listens"))
            .and_then(Value::as_array)
            .ok_or_else(|| CallError::BadAnswer("no payload.listens".into()))?;
        let mut out = Vec::with_capacity(arr.len());
        for item in arr {
            let Some(ts) = item.get("listened_at").and_then(as_i64) else { continue };
            let Some(meta) = item.get("track_metadata") else { continue };
            let artist = meta.get("artist_name").and_then(Value::as_str).unwrap_or("").trim();
            let title = meta.get("track_name").and_then(Value::as_str).unwrap_or("").trim();
            if artist.is_empty() || title.is_empty() {
                continue;
            }
            let album = meta
                .get("release_name")
                .and_then(Value::as_str)
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(str::to_string);
            let _ = as_u32; // kept linked for shared helpers
            out.push(FetchedListen {
                utc: ts,
                artist: artist.to_string(),
                title: title.to_string(),
                album,
            });
        }
        Ok(out)
    }
}

// --------------------------------------------------------- scrobbler.log send

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum Kind {
    Fresh,
    Inflight,
}

#[derive(Clone, Copy)]
struct Item<'p> {
    play: &'p Play,
    key: Key,
    utc: i64,
    kind: Kind,
}

/// Sends `/.scrobbler.log` plays to ListenBrainz. Unlike Last.fm, plays older
/// than 14 days are accepted! When `keep_log` is `true`, `/.scrobbler.log` is
/// left intact so a multi-service run can settle Last.fm too before emptying.
pub fn send_log(
    opts: &Options,
    api: Option<(&LbClient, &LbSession)>,
    keep_log: bool,
) -> Result<Report, String> {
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

    let (ledger_acc, official) = match (api, opts.account) {
        (Some((c, s)), _) => (ledger_account(&c.api_url, &s.name), is_official_server(&c.api_url)),
        (None, Some(a)) => (a.to_string(), true),
        (None, None) => {
            r.warnings.push("not signed in to ListenBrainz: plays sent before can't be told apart".into());
            (String::new(), true)
        }
    };
    let min_ts = if official { LISTEN_MIN_TS } else { 1 };
    let mut ledger = Ledger::open(opts.data_dir).map_err(|e| format!("ledger: {e}"))?;
    if ledger.damaged > 0 {
        r.warnings.push(format!("{} unreadable ledger records skipped", ledger.damaged));
    }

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
        let key = Key::of(&ledger_acc, &p.raw);
        if !seen.insert(key) {
            r.duplicates += 1;
            continue;
        }
        match ledger.get(&key).cloned() {
            Some(Entry { state: State::Done { outcome }, .. }) => {
                if outcome == "clock_ahead" {
                    r.discarded += 1;
                } else {
                    r.already_sent += 1;
                }
            }
            Some(Entry { state: State::Inflight { since }, play }) => {
                if now - since < VERIFY_AFTER_SECS {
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
                Ok(Some(utc)) if utc < min_ts => r.too_old += 1,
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
    items.sort_by_key(|i| (i.utc, i.play.line_no));

    if opts.dry_run {
        let fresh: Vec<&Item> = items.iter().filter(|i| i.kind == Kind::Fresh).collect();
        r.to_send = fresh.len();
        r.uncertain += items.len() - fresh.len();
        r.preview = fresh.iter().map(|i| preview(i.play, i.utc)).collect();
        return Ok(r);
    }

    let (client, session) = api.ok_or("not signed in to ListenBrainz")?;
    ledger.record(&migrate, (opts.clock)()).map_err(|e| format!("ledger: {e}"))?;

    for chunk in items.chunks(LB_MAX_BATCH) {
        if r.stop.is_some() {
            for i in chunk {
                match i.kind {
                    Kind::Fresh => r.unsent += 1,
                    Kind::Inflight => r.uncertain += 1,
                }
            }
            continue;
        }
        process_chunk(opts, client, session, &mut ledger, &mut r, chunk)?;
    }

    let unsettled = parsed
        .plays
        .iter()
        .filter(|p| p.rating == Rating::L && !untagged(p))
        .filter(|p| {
            let key = Key::of(&ledger_acc, &p.raw);
            match ledger.get(&key).map(|e| &e.state) {
                Some(State::Done { .. }) => false,
                Some(State::Inflight { .. }) => true,
                None => match utc_of(p, opts.zone) {
                    Err(_) => false,
                    Ok(None) => true,
                    Ok(Some(utc)) => utc >= min_ts,
                },
            }
        })
        .count();
    if unsettled > 0 {
        r.log_kept = Some(format!("{unsettled} plays are not settled yet; the log stays as it is"));
    } else if !keep_log && (!parsed.plays.is_empty() || !parsed.problems.is_empty()) {
        opts.hooks.at(Checkpoint::Emptying)?;
        empty_log(opts, &log_path, &bytes, &mut r);
    }
    if let Err(e) = ledger.compact(now) {
        r.warnings.push(format!("ledger not tidied: {e}"));
    }
    Ok(r)
}

fn stop_for_lb(e: &CallError) -> Stop {
    let text = e.to_string();
    match e.class() {
        ErrorClass::Auth => Stop::SignInAgain(text),
        ErrorClass::Config => Stop::ApiAccount(text),
        ErrorClass::Rejected => Stop::Refused(text),
        ErrorClass::Transient => Stop::Network(text),
        ErrorClass::Uncertain => Stop::NoAnswer(text),
    }
}

fn pause(opts: &Options, r: &mut Report, e: &CallError, wait: &mut Duration) {
    let asked = e.retry_after().map(Duration::from_secs).unwrap_or_default();
    (opts.sleep)(asked.max(*wait).min(opts.retry.max_wait));
    *wait = (*wait * 2).min(opts.retry.max_wait);
    r.retries += 1;
}

fn process_chunk(
    opts: &Options,
    client: &LbClient,
    session: &LbSession,
    ledger: &mut Ledger,
    r: &mut Report,
    chunk: &[Item],
) -> Result<(), String> {
    let mut to_send: Vec<Item> = Vec::new();
    let has_inflight = chunk.iter().any(|i| i.kind == Kind::Inflight);
    if has_inflight {
        let from = chunk.iter().map(|i| i.utc).min().unwrap_or(0) - 1;
        let to = chunk.iter().map(|i| i.utc).max().unwrap_or(0) + 1;
        match client.recent_timestamps(&session.name, Some(&session.token), from, to) {
            Ok(found) => {
                let mut settled_changes = Vec::new();
                for i in chunk {
                    if found.contains(&i.utc) {
                        r.found += 1;
                        settled_changes.push((i.key, i.utc, Change::Done("found".into())));
                    } else {
                        to_send.push(*i);
                    }
                }
                ledger.record(&settled_changes, (opts.clock)()).map_err(|e| format!("ledger: {e}"))?;
            }
            Err(e) if matches!(e, CallError::Transport(TransportError::NotSent(_)) | CallError::Api { code: 9 | 29, .. }) => {
                r.stop = Some(stop_for_lb(&e));
                for i in chunk {
                    match i.kind {
                        Kind::Fresh => r.unsent += 1,
                        Kind::Inflight => r.uncertain += 1,
                    }
                }
                return Ok(());
            }
            Err(e) => {
                r.warnings.push(format!("ListenBrainz history lookup failed ({e}); fresh plays sent on ledger's word"));
                for i in chunk {
                    match i.kind {
                        Kind::Fresh => {
                            r.unchecked += 1;
                            to_send.push(*i);
                        }
                        Kind::Inflight => r.uncertain += 1,
                    }
                }
            }
        }
    } else {
        to_send.extend_from_slice(chunk);
    }
    if to_send.is_empty() {
        return Ok(());
    }
    match submit_batch(opts, client, session, ledger, r, &to_send)? {
        BatchOutcome::Accepted | BatchOutcome::Stopped => Ok(()),
        BatchOutcome::Refused(msg) if to_send.len() == 1 => {
            r.unsent += 1;
            r.stop = Some(Stop::Refused(msg));
            Ok(())
        }
        BatchOutcome::Refused(_) => split_refused(opts, client, session, ledger, r, &to_send),
    }
}

enum BatchOutcome {
    Accepted,
    Refused(String),
    Stopped,
}

fn submit_batch(
    opts: &Options,
    client: &LbClient,
    session: &LbSession,
    ledger: &mut Ledger,
    r: &mut Report,
    chunk: &[Item],
) -> Result<BatchOutcome, String> {
    let batch = r.batches;
    r.batches += 1;
    let marks: Vec<_> = chunk.iter().map(|i| (i.key, i.utc, Change::Inflight)).collect();
    let plays: Vec<Scrobble> = chunk.iter().map(|i| scrobble_of(i.play, i.utc)).collect();
    let mut wait = opts.retry.first_wait;
    let mut attempt = 1;
    let res = loop {
        ledger.record(&marks, (opts.clock)()).map_err(|e| format!("ledger: {e}"))?;
        if attempt == 1 {
            opts.hooks.at(Checkpoint::Sending { batch })?;
        }
        match client.submit_listens(&session.token, &plays) {
            Err(e) if e.class() == ErrorClass::Transient && attempt < opts.retry.attempts => {
                pause(opts, r, &e, &mut wait);
                attempt += 1;
            }
            other => break other,
        }
    };
    match res {
        Ok(()) => {
            opts.hooks.at(Checkpoint::Answered { batch })?;
            r.accepted += chunk.len();
            let done: Vec<_> = chunk.iter().map(|i| (i.key, i.utc, Change::Done("accepted".into()))).collect();
            ledger.record(&done, (opts.clock)()).map_err(|e| format!("ledger: {e}"))?;
            Ok(BatchOutcome::Accepted)
        }
        Err(e @ CallError::Api { code: 6, .. }) => {
            let unsent: Vec<_> = chunk.iter().map(|i| (i.key, i.utc, Change::Unsent)).collect();
            ledger.record(&unsent, (opts.clock)()).map_err(|e| format!("ledger: {e}"))?;
            Ok(BatchOutcome::Refused(e.to_string()))
        }
        Err(e) if e.class() == ErrorClass::Uncertain => {
            r.uncertain += chunk.len();
            r.stop = Some(stop_for_lb(&e));
            Ok(BatchOutcome::Stopped)
        }
        Err(e) => {
            r.unsent += chunk.len();
            r.stop = Some(stop_for_lb(&e));
            let unsent: Vec<_> = chunk.iter().map(|i| (i.key, i.utc, Change::Unsent)).collect();
            ledger.record(&unsent, (opts.clock)()).map_err(|e| format!("ledger: {e}"))?;
            Ok(BatchOutcome::Stopped)
        }
    }
}

fn split_refused(
    opts: &Options,
    client: &LbClient,
    session: &LbSession,
    ledger: &mut Ledger,
    r: &mut Report,
    items: &[Item],
) -> Result<(), String> {
    let mut through = false;
    let mut pending: Vec<(Item, String)> = Vec::new();
    let mut in_a_row = 0;
    let mut tried = 0;
    for it in items {
        if r.stop.is_some() {
            break;
        }
        tried += 1;
        match submit_batch(opts, client, session, ledger, r, std::slice::from_ref(it))? {
            BatchOutcome::Accepted => {
                through = true;
                in_a_row = 0;
                for (p, msg) in std::mem::take(&mut pending) {
                    r.refused.push(Settled {
                        line_no: p.play.line_no,
                        artist: p.play.artist.clone(),
                        title: p.play.title.clone(),
                        code: 400,
                        message: msg,
                    });
                    ledger
                        .record(&[(p.key, p.utc, Change::Done("refused:400".into()))], (opts.clock)())
                        .map_err(|e| format!("ledger: {e}"))?;
                }
            }
            BatchOutcome::Refused(msg) => {
                in_a_row += 1;
                if in_a_row >= MAX_REFUSED_IN_A_ROW {
                    r.stop = Some(Stop::Refused(format!("{msg} ({in_a_row} plays in a row)")));
                }
                if through {
                    r.refused.push(Settled {
                        line_no: it.play.line_no,
                        artist: it.play.artist.clone(),
                        title: it.play.title.clone(),
                        code: 400,
                        message: msg,
                    });
                    ledger
                        .record(&[(it.key, it.utc, Change::Done("refused:400".into()))], (opts.clock)())
                        .map_err(|e| format!("ledger: {e}"))?;
                } else {
                    pending.push((*it, msg));
                }
            }
            BatchOutcome::Stopped => {}
        }
    }
    r.unsent += items.len() - tried + pending.len();
    if let (Some((_, msg)), None) = (pending.first(), &r.stop) {
        r.stop = Some(Stop::Refused(msg.clone()));
    }
    Ok(())
}

// ----------------------------- RWLF (.rockbox/history/lastfm.dat) exporter

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct FetchedListen {
    pub utc: i64,
    pub artist: String,
    pub title: String,
    pub album: Option<String>,
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
pub struct ImportReport {
    /// Listens written into `.rockbox/history/lastfm.dat`
    pub imported: usize,
    /// Distinct `(artist, title, album)` tracks written
    pub tracks: usize,
    /// Listens before 2000-01-01 (local time) skipped because the iPod's
    /// Listening History epoch starts at 2000-01-01
    pub before_2000: usize,
    /// Pages fetched from ListenBrainz
    pub pages: usize,
    /// Where the file was written on the iPod
    pub path: PathBuf,
}

/// Rockbox's `crc_32()` (`firmware/common/crc32.c`): polynomial `0x04C11DB7`,
/// MSB-first, no final inversion.
pub fn rockbox_crc32(bytes: &[u8], mut crc: u32) -> u32 {
    for &b in bytes {
        crc ^= u32::from(b) << 24;
        for _ in 0..8 {
            crc = if (crc & 0x8000_0000) != 0 { (crc << 1) ^ 0x04C1_1DB7 } else { crc << 1 };
        }
    }
    crc
}

/// `FNV-1a-32` of the account name in lowercase (`history_cache.h` line 77).
pub fn fnv1a_32_lower(s: &str) -> u32 {
    let mut h: u32 = 2_166_136_261;
    for b in s.bytes() {
        h ^= u32::from(b.to_ascii_lowercase());
        h = h.wrapping_mul(16_777_619);
    }
    h
}

/// Converts a UTC Unix timestamp into local seconds since `2000-01-01 00:00:00`
/// (`1..LF_END`), matching `apps/history_build.c`'s local clock representation.
pub fn utc_to_local_2000(utc_secs: i64, zone: &TimeZone) -> Option<u32> {
    let ts = Timestamp::from_second(utc_secs).ok()?;
    let local_dt = ts.to_zoned(zone.clone()).datetime();
    let as_utc = local_dt.to_zoned(TimeZone::UTC).ok()?.timestamp().as_second();
    let rel = as_utc - EPOCH_2000_UTC;
    (1..LF_END_REL).contains(&rel).then_some(rel as u32)
}

fn truncate_utf8(s: &str, max_bytes: usize) -> &str {
    if s.len() <= max_bytes {
        return s;
    }
    let mut end = max_bytes;
    while end > 0 && !s.is_char_boundary(end) {
        end -= 1;
    }
    &s[..end]
}

/// Encodes listens into the firmware's exact `RWLF` (`lastfm.dat`, version 1)
/// binary format (`apps/history_cache.h`, `apps/history_build.c::lf_open`).
pub fn encode_rwlf(account: &str, listens: &[(u32, String, String, Option<String>)]) -> Vec<u8> {
    let mut pool: Vec<u8> = vec![0]; // offset 0 is ""
    let mut recent_offsets: HashMap<String, usize> = HashMap::new();
    let intern = |raw: &str, pool: &mut Vec<u8>, recent: &mut HashMap<String, usize>| -> u32 {
        let clean: String = raw
            .chars()
            .filter(|&c| c != '\0')
            .collect::<String>();
        let s = truncate_utf8(clean.trim(), LF_NAME_LIMIT);
        if s.is_empty() {
            return 0;
        }
        // Reuse an earlier offset only if it is at most 16 KB back in the pool
        // (`history_cache.h`: "where a name is written again rather than pointed
        // to more than 16 KB back").
        if let Some(&off) = recent.get(s) {
            if pool.len().saturating_sub(off) <= LF_POOL_WINDOW {
                return off as u32;
            }
        }
        let off = pool.len();
        pool.extend_from_slice(s.as_bytes());
        pool.push(0);
        recent.insert(s.to_string(), off);
        off as u32
    };

    let mut track_index: HashMap<(String, String, String), u32> = HashMap::new();
    let mut track_rows: Vec<[u32; 4]> = Vec::new();
    let mut scrobble_rows: Vec<(u32, u32)> = Vec::with_capacity(listens.len());

    // Sort by local timestamp first so tracks are numbered roughly in listening order
    let mut ordered: Vec<&(u32, String, String, Option<String>)> = listens.iter().collect();
    ordered.sort_by_key(|(t, _, _, _)| *t);

    for &(local_t, ref artist, ref title, ref album) in ordered {
        if local_t == 0 || u64::from(local_t) >= LF_END_REL as u64 {
            continue;
        }
        let a_trim = truncate_utf8(artist.trim(), LF_NAME_LIMIT);
        let t_trim = truncate_utf8(title.trim(), LF_NAME_LIMIT);
        if a_trim.is_empty() || t_trim.is_empty() {
            continue;
        }
        let al_trim = album.as_deref().map(|s| truncate_utf8(s.trim(), LF_NAME_LIMIT)).unwrap_or("");
        let key = (a_trim.to_string(), t_trim.to_string(), al_trim.to_string());
        let trk = match track_index.get(&key) {
            Some(&idx) => idx,
            None => {
                let a_off = intern(a_trim, &mut pool, &mut recent_offsets);
                let t_off = intern(t_trim, &mut pool, &mut recent_offsets);
                if a_off == 0 || t_off == 0 {
                    continue;
                }
                let al_off = if al_trim.is_empty() {
                    0
                } else {
                    intern(al_trim, &mut pool, &mut recent_offsets)
                };
                let idx = track_rows.len() as u32;
                track_rows.push([a_off, t_off, al_off, 0]);
                track_index.insert(key, idx);
                idx
            }
        };
        scrobble_rows.push((local_t, trk));
    }

    scrobble_rows.sort_unstable();
    scrobble_rows.dedup();

    let count = scrobble_rows.len();
    let tracks = track_rows.len();
    let pool_size = pool.len();

    let n_sb = count.div_ceil(LF_SBLOCK);
    let n_tb = tracks.div_ceil(LF_TBLOCK);
    let n_pb = pool_size.div_ceil(LF_PBLOCK);

    let mut scr_bytes = Vec::with_capacity(count * 8);
    for (t, trk) in &scrobble_rows {
        scr_bytes.extend_from_slice(&t.to_le_bytes());
        scr_bytes.extend_from_slice(&trk.to_le_bytes());
    }

    let mut trk_bytes = Vec::with_capacity(tracks * 16);
    for row in &track_rows {
        for word in row {
            trk_bytes.extend_from_slice(&word.to_le_bytes());
        }
    }

    let mut crc_bytes = Vec::with_capacity((n_sb + n_tb + n_pb) * 4);
    for chunk in scr_bytes.chunks(LF_SBLOCK * 8) {
        crc_bytes.extend_from_slice(&rockbox_crc32(chunk, 0xffff_ffff).to_le_bytes());
    }
    for chunk in trk_bytes.chunks(LF_TBLOCK * 16) {
        crc_bytes.extend_from_slice(&rockbox_crc32(chunk, 0xffff_ffff).to_le_bytes());
    }
    for chunk in pool.chunks(LF_PBLOCK) {
        crc_bytes.extend_from_slice(&rockbox_crc32(chunk, 0xffff_ffff).to_le_bytes());
    }

    let mut head = [0u8; LF_HEAD];
    head[0..4].copy_from_slice(b"RWLF");
    head[4..6].copy_from_slice(&1u16.to_le_bytes());
    head[6..8].copy_from_slice(&(LF_HEAD as u16).to_le_bytes());
    head[8..12].copy_from_slice(&(count as u32).to_le_bytes());
    // head[12..16] is crc of head[16..32] + rest of file
    head[16..20].copy_from_slice(&(tracks as u32).to_le_bytes());
    head[20..24].copy_from_slice(&(pool_size as u32).to_le_bytes());
    head[24..28].copy_from_slice(&fnv1a_32_lower(account).to_le_bytes());
    head[28..32].copy_from_slice(&0u32.to_le_bytes());

    let mut crc = rockbox_crc32(&head[16..32], 0xffff_ffff);
    crc = rockbox_crc32(&crc_bytes, crc);
    crc = rockbox_crc32(&scr_bytes, crc);
    crc = rockbox_crc32(&trk_bytes, crc);
    crc = rockbox_crc32(&pool, crc);
    head[12..16].copy_from_slice(&crc.to_le_bytes());

    let total = LF_HEAD + crc_bytes.len() + scr_bytes.len() + trk_bytes.len() + pool.len();
    let mut out = Vec::with_capacity(total);
    out.extend_from_slice(&head);
    out.extend_from_slice(&crc_bytes);
    out.extend_from_slice(&scr_bytes);
    out.extend_from_slice(&trk_bytes);
    out.extend_from_slice(&pool);
    out
}

/// Downloads the account's ListenBrainz listen history and writes it atomically
/// to `<volume>/.rockbox/history/lastfm.dat` for on-device Listening History & Highlights.
pub fn import_history_to_ipod(
    client: &LbClient,
    session: &LbSession,
    volume: &Path,
    zone: Option<&TimeZone>,
    retry: crate::send::Retry,
    sleep: &dyn Fn(Duration),
    on_progress: &dyn Fn(usize),
) -> Result<ImportReport, String> {
    const PAGE_COUNT: u32 = 1000;
    const MAX_PAGES: usize = 500; // up to 500,000 listens
    let tz = zone.cloned().unwrap_or(TimeZone::UTC);

    let mut max_ts: Option<i64> = None;
    let mut raw_fetched = 0usize;
    let mut pages = 0usize;
    let mut before_2000 = 0usize;
    let mut seen_raw: HashSet<(i64, String, String, Option<String>)> = HashSet::new();
    let mut converted: Vec<(u32, String, String, Option<String>)> = Vec::new();

    while pages < MAX_PAGES {
        let mut wait = retry.first_wait;
        let mut attempt = 1;
        let page = loop {
            match client.listens_page(&session.name, Some(&session.token), max_ts, PAGE_COUNT) {
                Ok(p) => break p,
                Err(e) if matches!(e.class(), ErrorClass::Transient | ErrorClass::Uncertain) && attempt < retry.attempts => {
                    let asked = e.retry_after().map(Duration::from_secs).unwrap_or_default();
                    sleep(asked.max(wait).min(retry.max_wait));
                    wait = (wait * 2).min(retry.max_wait);
                    attempt += 1;
                }
                Err(e) => return Err(e.to_string()),
            }
        };
        if page.is_empty() {
            break;
        }
        pages += 1;
        let mut oldest = i64::MAX;
        let mut added_this_page = 0usize;
        for item in page {
            oldest = oldest.min(item.utc);
            let key = (item.utc, item.artist.clone(), item.title.clone(), item.album.clone());
            if !seen_raw.insert(key) {
                continue;
            }
            added_this_page += 1;
            raw_fetched += 1;
            match utc_to_local_2000(item.utc, &tz) {
                Some(local_t) => converted.push((local_t, item.artist, item.title, item.album)),
                None => before_2000 += 1,
            }
        }
        on_progress(raw_fetched);
        if oldest == i64::MAX || oldest <= 1 {
            break;
        }
        // Official ListenBrainz uses exclusive `max_ts` (`listened_at < max_ts`),
        // while some custom servers use inclusive `<= max_ts`. Passing `oldest`
        // misses nothing on exclusive servers, and stepping `oldest - 1` when an
        // inclusive server repeats the boundary timestamp avoids an infinite loop.
        let next_cursor = if Some(oldest) == max_ts || added_this_page == 0 {
            oldest - 1
        } else {
            oldest
        };
        if max_ts.is_some_and(|prev| next_cursor >= prev) {
            break;
        }
        max_ts = Some(next_cursor);
    }

    let hist_dir = volume.join(".rockbox").join("history");
    fs::create_dir_all(&hist_dir).map_err(|e| format!("{}: {e}", hist_dir.display()))?;
    let dst = hist_dir.join("lastfm.dat");

    if converted.is_empty() {
        // Remove any stale lastfm.dat if the account has 0 valid listens
        if dst.is_file() {
            let _ = fs::remove_file(&dst);
            remove_apple_double(&dst);
        }
        return Ok(ImportReport { imported: 0, tracks: 0, before_2000, pages, path: dst });
    }

    let rwlf = encode_rwlf(&session.name, &converted);
    let imported = u32::from_le_bytes(rwlf[8..12].try_into().unwrap()) as usize;
    let tracks = u32::from_le_bytes(rwlf[16..20].try_into().unwrap()) as usize;
    replace_file(&dst, &rwlf).map_err(|e| format!("{}: {e}", dst.display()))?;
    remove_apple_double(&dst);

    Ok(ImportReport { imported, tracks, before_2000, pages, path: dst })
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::api::HttpReply;
    use crate::fsutil::tests::scratch;
    use crate::ledger::DeviceId;
    use crate::send::{NoHooks, Retry};
    use std::cell::RefCell;

    #[test]
    fn url_normalization() {
        assert_eq!(normalize_api_url("").unwrap(), DEFAULT_API_URL);
        assert_eq!(normalize_api_url("  https://listenbrainz.org/ ").unwrap(), DEFAULT_API_URL);
        assert_eq!(normalize_api_url("https://www.listenbrainz.org/1/").unwrap(), DEFAULT_API_URL);
        assert_eq!(
            normalize_api_url("https://maloja.example.com/apis/listenbrainz/1/").unwrap(),
            "https://maloja.example.com/apis/listenbrainz"
        );
        assert_eq!(normalize_api_url("http://192.168.1.50:42010/").unwrap(), "http://192.168.1.50:42010");
        assert!(normalize_api_url("ftp://example.com").is_err());
        assert!(normalize_api_url("not-a-url").is_err());
    }

    #[test]
    fn secret_token_redacted_in_debug() {
        let s = LbSession { name: "alice".into(), token: "super-secret-token".into(), api_url: DEFAULT_API_URL.into() };
        assert!(!format!("{s:?}").contains("super-secret-token"));
    }

    #[test]
    fn rwlf_binary_matches_firmware_spec() {
        let listens = vec![
            (100_000, "Radiohead".into(), "Everything In Its Right Place".into(), Some("Kid A".into())),
            (100_300, "Björk".into(), "Army of Me".into(), Some("Post".into())),
            (100_600, "Radiohead".into(), "Everything In Its Right Place".into(), Some("Kid A".into())),
        ];
        let bytes = encode_rwlf("Alice", &listens);
        assert_eq!(&bytes[0..4], b"RWLF");
        assert_eq!(u16::from_le_bytes([bytes[4], bytes[5]]), 1);
        assert_eq!(u16::from_le_bytes([bytes[6], bytes[7]]), 32);
        let count = u32::from_le_bytes(bytes[8..12].try_into().unwrap());
        let head_crc = u32::from_le_bytes(bytes[12..16].try_into().unwrap());
        let tracks = u32::from_le_bytes(bytes[16..20].try_into().unwrap());
        let pool_size = u32::from_le_bytes(bytes[20..24].try_into().unwrap());
        assert_eq!((count, tracks), (3, 2));
        assert_eq!(bytes.len(), 32 + 3 * 4 + 3 * 8 + 2 * 16 + pool_size as usize);
        // Firmware's lf_open whole-file CRC check: crc_32(head[16..32] + body, 0xffffffff)
        let check = rockbox_crc32(&bytes[32..], rockbox_crc32(&bytes[16..32], 0xffff_ffff));
        assert_eq!(head_crc, check);
    }

    #[derive(Default)]
    struct FakeLb {
        submitted: RefCell<Vec<Value>>,
        pages: RefCell<Vec<Value>>,
    }

    impl Transport for FakeLb {
        fn post_form(&self, _: &str, _: &str) -> Result<HttpReply, TransportError> {
            unreachable!()
        }
        fn get_json(&self, url: &str, token: Option<&str>) -> Result<HttpReply, TransportError> {
            if url.ends_with("/1/validate-token") {
                return if token == Some("good-token") {
                    Ok(HttpReply {
                        status: 200,
                        retry_after: None,
                        body: r#"{"code":200,"valid":true,"user_name":"alice"}"#.into(),
                    })
                } else {
                    Ok(HttpReply { status: 200, retry_after: None, body: r#"{"code":200,"valid":false}"#.into() })
                };
            }
            let mut p = self.pages.borrow_mut();
            let body = if p.is_empty() {
                r#"{"payload":{"count":0,"listens":[]}}"#.to_string()
            } else {
                p.remove(0).to_string()
            };
            Ok(HttpReply { status: 200, retry_after: None, body })
        }
        fn post_json(&self, _url: &str, token: Option<&str>, body: &str) -> Result<HttpReply, TransportError> {
            assert_eq!(token, Some("good-token"));
            self.submitted.borrow_mut().push(serde_json::from_str(body).unwrap());
            Ok(HttpReply { status: 200, retry_after: None, body: r#"{"status":"ok"}"#.into() })
        }
    }

    #[test]
    fn sends_old_plays_past_14_days_and_exports_history() {
        let fake = FakeLb::default();
        let client = LbClient::new(DEFAULT_API_URL, &fake).unwrap();
        assert_eq!(client.validate_token("good-token").unwrap(), "alice");
        assert!(client.validate_token("bad").is_err());

        let d = scratch("lb-send-and-import");
        let vol = d.join("IPOD");
        let data = d.join("data");
        fs::create_dir_all(vol.join(".rockbox")).unwrap();
        // Play from 60 days ago (Last.fm would reject as too_old; ListenBrainz accepts!)
        let now_ts = 1_800_000_000i64;
        let old_ts = now_ts - 60 * 86_400;
        fs::write(
            vol.join(LOG_NAME),
            format!(
                "#AUDIOSCROBBLER/1.1\n#TZ/UTC\n#CLIENT/RockWheel test\n\
                 Daft Punk\tDiscovery\tOne More Time\t1\t320\tL\t{old_ts}\tb9e3b1a5-0000-4000-8000-0123456789ab\n"
            ),
        )
        .unwrap();

        let dev = DeviceId("serial:TEST".into());
        let clock = || now_ts;
        let opts = Options {
            volume: &vol,
            device: &dev,
            data_dir: &data,
            zone: Some(&TimeZone::UTC),
            clock: &clock,
            dry_run: false,
            account: None,
            discard_ahead: false,
            retry: Retry::default(),
            sleep: &|_| {},
            hooks: &NoHooks,
        };
        let session = LbSession { name: "alice".into(), token: "good-token".into(), api_url: DEFAULT_API_URL.into() };
        let r = send_log(&opts, Some((&client, &session)), false).unwrap();
        assert_eq!((r.accepted, r.too_old, r.log_emptied), (1, 0, true));
        let sent = &fake.submitted.borrow()[0];
        assert_eq!(sent["listen_type"], "import");
        assert_eq!(sent["payload"][0]["track_metadata"]["additional_info"]["duration_ms"], 320_000);
        assert_eq!(
            sent["payload"][0]["track_metadata"]["additional_info"]["recording_mbid"],
            "b9e3b1a5-0000-4000-8000-0123456789ab"
        );

        // History import into .rockbox/history/lastfm.dat
        fake.pages.borrow_mut().push(json!({
            "payload": {
                "listens": [
                    { "listened_at": 1_790_000_200, "track_metadata": { "artist_name": "Air", "track_name": "La Femme d'Argent", "release_name": "Moon Safari" } },
                    { "listened_at": 1_790_000_000, "track_metadata": { "artist_name": "Boards of Canada", "track_name": "Roygbiv" } }
                ]
            }
        }));
        let imp = import_history_to_ipod(&client, &session, &vol, Some(&TimeZone::UTC), Retry::default(), &|_| {}, &|_| {}).unwrap();
        assert_eq!((imp.imported, imp.tracks, imp.pages), (2, 2, 1));
        assert!(vol.join(".rockbox/history/lastfm.dat").is_file());
    }
}
