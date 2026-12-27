//! The Last.fm API 2.0 calls the helper needs: desktop sign-in
//! (`auth.getToken`, the browser, `auth.getSession`), `track.scrobble`, and
//! `user.getRecentTracks` to check an answer that never arrived.
//!
//! Signed calls carry `api_sig`: the MD5 of every parameter's name and value,
//! sorted by name and joined without separators, then the shared secret
//! (`format` and `callback` are left out).

use md5::{Digest, Md5};
use serde_json::Value;
use std::collections::HashSet;
use std::fmt;
use std::time::Duration;

pub const API_URL: &str = "https://ws.audioscrobbler.com/2.0/";
pub const AUTH_URL: &str = "https://www.last.fm/api/auth/";
/// `track.scrobble` takes at most 50 plays per request
pub const MAX_BATCH: usize = 50;

/// The application's API account. The key and shared secret are never in the
/// repository: they come from the environment at run time
/// (`RW_LASTFM_API_KEY`, `RW_LASTFM_SHARED_SECRET`) or from the same variables
/// when the binary was built.
#[derive(Clone)]
pub struct ApiConfig {
    pub api_key: String,
    pub shared_secret: String,
    pub api_url: String,
    pub auth_url: String,
}

impl fmt::Debug for ApiConfig {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.debug_struct("ApiConfig")
            .field("api_key", &self.api_key)
            .field("shared_secret", &"…")
            .field("api_url", &self.api_url)
            .field("auth_url", &self.auth_url)
            .finish()
    }
}

impl ApiConfig {
    pub fn new(api_key: &str, shared_secret: &str) -> ApiConfig {
        ApiConfig {
            api_key: api_key.to_string(),
            shared_secret: shared_secret.to_string(),
            api_url: API_URL.to_string(),
            auth_url: AUTH_URL.to_string(),
        }
    }

    /// The run-time environment first, then what the build was given.
    /// `RW_LASTFM_API_URL` points the calls elsewhere (a local mock server),
    /// in debug builds only ([`URL_OVERRIDE_ALLOWED`]): a release build talks
    /// to Last.fm alone.
    pub fn from_env() -> Result<ApiConfig, String> {
        ApiConfig::from_vars(
            |name| std::env::var(name).ok(),
            option_env!("RW_LASTFM_API_KEY"),
            option_env!("RW_LASTFM_SHARED_SECRET"),
        )
    }

    /// [`ApiConfig::from_env`] with the run-time variables read by `run` and
    /// the values the build was given
    pub fn from_vars(
        run: impl Fn(&str) -> Option<String>,
        built_key: Option<&str>,
        built_secret: Option<&str>,
    ) -> Result<ApiConfig, String> {
        let pick = |run: Option<String>, built: Option<&str>| {
            run.filter(|s| !s.trim().is_empty())
                .or_else(|| built.map(str::to_string).filter(|s| !s.trim().is_empty()))
        };
        let key = pick(run("RW_LASTFM_API_KEY"), built_key);
        let secret = pick(run("RW_LASTFM_SHARED_SECRET"), built_secret);
        match (key, secret) {
            (Some(k), Some(s)) => {
                let mut cfg = ApiConfig::new(k.trim(), s.trim());
                if let Some(url) = url_override(run("RW_LASTFM_API_URL"), URL_OVERRIDE_ALLOWED) {
                    cfg.api_url = url;
                }
                Ok(cfg)
            }
            _ => Err("no Last.fm API account: set RW_LASTFM_API_KEY and RW_LASTFM_SHARED_SECRET \
                      (at build time or when running)"
                .to_string()),
        }
    }

    /// The page where the person allows RockWheel to scrobble
    pub fn auth_page(&self, token: &str) -> String {
        format!("{}?api_key={}&token={}", self.auth_url, encode(&self.api_key), encode(token))
    }
}

/// Whether `RW_LASTFM_API_URL` may redirect the calls: debug builds only.
/// `cargo test --release` checks the release side.
pub const URL_OVERRIDE_ALLOWED: bool = cfg!(debug_assertions);

/// `RW_LASTFM_API_URL`, honoured only when `allowed`
pub fn url_override(var: Option<String>, allowed: bool) -> Option<String> {
    var.filter(|u| allowed && !u.trim().is_empty())
}

/// `api_sig` for these parameters
pub fn signature(params: &[(String, String)], secret: &str) -> String {
    let mut sorted: Vec<&(String, String)> =
        params.iter().filter(|(k, _)| k != "format" && k != "callback" && k != "api_sig").collect();
    sorted.sort_by(|a, b| a.0.as_bytes().cmp(b.0.as_bytes()));
    let mut h = Md5::new();
    for (k, v) in sorted {
        h.update(k.as_bytes());
        h.update(v.as_bytes());
    }
    h.update(secret.as_bytes());
    hex(&h.finalize())
}

pub(crate) fn hex(bytes: &[u8]) -> String {
    bytes.iter().map(|b| format!("{b:02x}")).collect()
}

/// application/x-www-form-urlencoded, everything but the unreserved set escaped
pub fn encode(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for &b in s.as_bytes() {
        if b.is_ascii_alphanumeric() || matches!(b, b'-' | b'_' | b'.' | b'~') {
            out.push(b as char);
        } else {
            out.push_str(&format!("%{b:02X}"));
        }
    }
    out
}

pub fn form(params: &[(String, String)]) -> String {
    params.iter().map(|(k, v)| format!("{}={}", encode(k), encode(v))).collect::<Vec<_>>().join("&")
}

// ---------------------------------------------------------------- transport

/// One HTTP answer
#[derive(Debug, Clone)]
pub struct HttpReply {
    pub status: u16,
    /// `Retry-After` in seconds
    pub retry_after: Option<u64>,
    pub body: String,
}

/// Why a request got no answer
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum TransportError {
    /// It never reached the server (name lookup, connection, TLS): safe to repeat
    NotSent(String),
    /// It may have reached the server and been carried out (a timeout or a
    /// broken connection while waiting for the answer)
    Uncertain(String),
}

pub trait Transport {
    fn post_form(&self, url: &str, body: &str) -> Result<HttpReply, TransportError>;

    fn get_json(&self, _url: &str, _token: Option<&str>) -> Result<HttpReply, TransportError> {
        Err(TransportError::NotSent("GET not implemented".into()))
    }

    fn post_json(&self, _url: &str, _token: Option<&str>, _body: &str) -> Result<HttpReply, TransportError> {
        Err(TransportError::NotSent("POST JSON not implemented".into()))
    }
}

/// ureq over the system's TLS, as rw-core's release check
pub struct UreqTransport {
    agent: ureq::Agent,
}

impl UreqTransport {
    pub fn new() -> UreqTransport {
        use ureq::tls::{RootCerts, TlsConfig, TlsProvider};
        let agent: ureq::Agent = ureq::Agent::config_builder()
            .tls_config(
                TlsConfig::builder()
                    .provider(TlsProvider::NativeTls)
                    .root_certs(RootCerts::PlatformVerifier)
                    .build(),
            )
            .http_status_as_error(false)
            // A POST is never repeated as a GET on another URL
            .max_redirects(0)
            // A fresh connection per request: a kept-alive one that the server
            // has meanwhile closed (after a rate-limit pause) would fail as
            // "no answer" rather than as "not sent"
            .max_idle_connections(0)
            // Separate limits for the phases before anything is sent, so their
            // timeouts are told apart from one while waiting for the answer
            .timeout_resolve(Some(Duration::from_secs(15)))
            .timeout_connect(Some(Duration::from_secs(15)))
            .timeout_global(Some(Duration::from_secs(60)))
            .user_agent(format!("RockWheel-Installer/{}", env!("CARGO_PKG_VERSION")))
            .build()
            .into();
        UreqTransport { agent }
    }
}

impl Default for UreqTransport {
    fn default() -> Self {
        Self::new()
    }
}

impl UreqTransport {
    fn finish_reply(res: Result<ureq::http::Response<ureq::Body>, ureq::Error>) -> Result<HttpReply, TransportError> {
        let mut resp = res.map_err(|e| classify_ureq(&e))?;
        let status = resp.status().as_u16();
        let header_secs = |name: &str| {
            resp.headers()
                .get(name)
                .and_then(|v| v.to_str().ok())
                .and_then(|s| s.trim().parse::<u64>().ok())
        };
        let retry_after = header_secs("retry-after").or_else(|| header_secs("x-ratelimit-reset-in"));
        let body = resp
            .body_mut()
            .with_config()
            .limit(8 * 1024 * 1024)
            .read_to_string()
            .map_err(|e| TransportError::Uncertain(e.to_string()))?;
        Ok(HttpReply { status, retry_after, body })
    }
}

impl Transport for UreqTransport {
    fn post_form(&self, url: &str, body: &str) -> Result<HttpReply, TransportError> {
        let res = self
            .agent
            .post(url)
            .header("Content-Type", "application/x-www-form-urlencoded")
            .send(body);
        Self::finish_reply(res)
    }

    fn get_json(&self, url: &str, token: Option<&str>) -> Result<HttpReply, TransportError> {
        let mut req = self.agent.get(url).header("Accept", "application/json");
        if let Some(t) = token {
            req = req.header("Authorization", &format!("Token {t}"));
        }
        Self::finish_reply(req.call())
    }

    fn post_json(&self, url: &str, token: Option<&str>, body: &str) -> Result<HttpReply, TransportError> {
        let mut req = self
            .agent
            .post(url)
            .header("Content-Type", "application/json")
            .header("Accept", "application/json");
        if let Some(t) = token {
            req = req.header("Authorization", &format!("Token {t}"));
        }
        Self::finish_reply(req.send(body))
    }
}

fn classify_ureq(e: &ureq::Error) -> TransportError {
    use std::io::ErrorKind;
    use ureq::{Error as E, Timeout as T};
    let text = e.to_string();
    match e {
        E::HostNotFound | E::ConnectionFailed | E::BadUri(_) | E::Tls(_) | E::TlsRequired => {
            TransportError::NotSent(text)
        }
        E::NativeTls(_) => TransportError::NotSent(text),
        E::Timeout(T::Resolve | T::Connect) => TransportError::NotSent(text),
        // ureq reports a refused connection as an I/O error; these two kinds
        // only come from connecting
        E::Io(io) if matches!(io.kind(), ErrorKind::ConnectionRefused | ErrorKind::AddrNotAvailable) => {
            TransportError::NotSent(text)
        }
        _ => TransportError::Uncertain(text),
    }
}

// ---------------------------------------------------------------- calls

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum CallError {
    /// Last.fm answered with its own error code
    Api { code: u32, message: String, retry_after: Option<u64> },
    /// An HTTP error without Last.fm's error body
    Http { status: u16, retry_after: Option<u64> },
    Transport(TransportError),
    /// A success status with a body that can't be read
    BadAnswer(String),
}

/// What to do about a failed call
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ErrorClass {
    /// Not carried out; try again after a pause
    Transient,
    /// Possibly carried out: never repeat blindly
    Uncertain,
    /// The session is no longer valid: sign in again
    Auth,
    /// The API key or secret is wrong or suspended
    Config,
    /// The request itself was refused
    Rejected,
}

impl CallError {
    pub fn class(&self) -> ErrorClass {
        match self {
            // 8 operation failed, 11 service offline, 16 temporary error, 29 rate limit
            CallError::Api { code: 8 | 11 | 16 | 29, .. } => ErrorClass::Transient,
            // 4 authentication failed, 9 invalid session key, 14/15 token not
            // authorised or expired, 17 login required
            CallError::Api { code: 4 | 9 | 14 | 15 | 17, .. } => ErrorClass::Auth,
            // 10 invalid API key, 13 invalid signature, 26 suspended key
            CallError::Api { code: 10 | 13 | 26, .. } => ErrorClass::Config,
            CallError::Api { .. } => ErrorClass::Rejected,
            CallError::Http { status: 429 | 503, .. } => ErrorClass::Transient,
            CallError::Http { status, .. } if *status >= 500 => ErrorClass::Uncertain,
            CallError::Http { .. } => ErrorClass::Rejected,
            CallError::Transport(TransportError::NotSent(_)) => ErrorClass::Transient,
            CallError::Transport(TransportError::Uncertain(_)) => ErrorClass::Uncertain,
            CallError::BadAnswer(_) => ErrorClass::Uncertain,
        }
    }

    pub fn retry_after(&self) -> Option<u64> {
        match self {
            CallError::Api { retry_after, .. } | CallError::Http { retry_after, .. } => *retry_after,
            _ => None,
        }
    }
}

impl fmt::Display for CallError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            CallError::Api { code, message, .. } => write!(f, "Last.fm error {code}: {message}"),
            CallError::Http { status, .. } => write!(f, "HTTP {status}"),
            CallError::Transport(TransportError::NotSent(e)) => write!(f, "no connection: {e}"),
            CallError::Transport(TransportError::Uncertain(e)) => {
                write!(f, "no answer: {e}")
            }
            CallError::BadAnswer(e) => write!(f, "unreadable answer: {e}"),
        }
    }
}

/// A signed-in Last.fm account
#[derive(Clone, PartialEq, Eq, serde::Serialize, serde::Deserialize)]
pub struct Session {
    /// The Last.fm user name
    pub name: String,
    /// The session key: a secret, never printed
    pub key: String,
}

impl fmt::Debug for Session {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.debug_struct("Session").field("name", &self.name).field("key", &"…").finish()
    }
}

/// `auth.getSession` before and after the person allows access
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SessionPoll {
    Ready(Session),
    /// The person hasn't allowed access in the browser yet (error 14)
    Waiting,
    /// The token is too old or was refused (error 15, or 4)
    Expired,
}

/// One play for `track.scrobble`
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Scrobble {
    pub artist: String,
    pub track: String,
    /// UTC seconds since 1970
    pub timestamp: i64,
    pub album: Option<String>,
    pub track_number: Option<u32>,
    pub duration: Option<u32>,
    pub mbid: Option<String>,
}

/// Last.fm's verdict on one play of a batch
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Outcome {
    Accepted,
    /// `ignoredMessage`: 1 artist ignored, 2 track ignored, 3 too old,
    /// 4 too new, 5 daily limit
    Ignored { code: u32, message: String },
}

/// Ignored code 5: the account's daily limit. The play itself is fine.
pub const IGNORED_DAILY_LIMIT: u32 = 5;

/// A history lookup's pages
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Pages {
    /// Every page was read: the start times found
    All(HashSet<i64>),
    /// More pages than the lookup reads
    TooMany,
    /// The run's time for lookups ran out between pages
    OutOfTime,
}

pub struct Client<'a> {
    pub cfg: &'a ApiConfig,
    pub transport: &'a dyn Transport,
}

impl<'a> Client<'a> {
    pub fn new(cfg: &'a ApiConfig, transport: &'a dyn Transport) -> Client<'a> {
        Client { cfg, transport }
    }

    fn call(&self, method: &str, mut params: Vec<(String, String)>, sign: bool) -> Result<Value, CallError> {
        params.push(("method".into(), method.into()));
        params.push(("api_key".into(), self.cfg.api_key.clone()));
        if sign {
            let sig = signature(&params, &self.cfg.shared_secret);
            params.push(("api_sig".into(), sig));
        }
        params.push(("format".into(), "json".into()));
        let reply =
            self.transport.post_form(&self.cfg.api_url, &form(&params)).map_err(CallError::Transport)?;
        let json: Option<Value> = serde_json::from_str(&reply.body).ok();
        if let Some(code) = json.as_ref().and_then(|j| j.get("error")).and_then(as_u32) {
            let message = json
                .as_ref()
                .and_then(|j| j.get("message"))
                .and_then(Value::as_str)
                .unwrap_or("")
                .to_string();
            return Err(CallError::Api { code, message, retry_after: reply.retry_after });
        }
        if !(200..300).contains(&reply.status) {
            return Err(CallError::Http { status: reply.status, retry_after: reply.retry_after });
        }
        json.ok_or_else(|| CallError::BadAnswer("not JSON".into()))
    }

    /// Step 1 of the desktop sign-in: a token, valid for 60 minutes
    pub fn get_token(&self) -> Result<String, CallError> {
        let v = self.call("auth.getToken", vec![], true)?;
        v.get("token")
            .and_then(Value::as_str)
            .map(str::to_string)
            .ok_or_else(|| CallError::BadAnswer("no token".into()))
    }

    /// Step 3: the session, once the person has allowed access on
    /// [`ApiConfig::auth_page`]
    pub fn get_session(&self, token: &str) -> Result<SessionPoll, CallError> {
        match self.call("auth.getSession", vec![("token".into(), token.into())], true) {
            Ok(v) => {
                let s = v.get("session").ok_or_else(|| CallError::BadAnswer("no session".into()))?;
                let name = s.get("name").and_then(Value::as_str);
                let key = s.get("key").and_then(Value::as_str);
                match (name, key) {
                    (Some(n), Some(k)) if !k.is_empty() => {
                        Ok(SessionPoll::Ready(Session { name: n.to_string(), key: k.to_string() }))
                    }
                    _ => Err(CallError::BadAnswer("session without name or key".into())),
                }
            }
            Err(CallError::Api { code: 14, .. }) => Ok(SessionPoll::Waiting),
            Err(CallError::Api { code: 4 | 15, .. }) => Ok(SessionPoll::Expired),
            Err(e) => Err(e),
        }
    }

    /// Polls [`Client::get_session`] until the person has allowed access,
    /// the token expires or `timeout` passes
    pub fn wait_for_session(
        &self,
        token: &str,
        every: Duration,
        timeout: Duration,
        sleep: &dyn Fn(Duration),
    ) -> Result<Session, String> {
        let mut waited = Duration::ZERO;
        loop {
            match self.get_session(token) {
                Ok(SessionPoll::Ready(s)) => return Ok(s),
                Ok(SessionPoll::Expired) => return Err("the sign-in link expired; start again".into()),
                Ok(SessionPoll::Waiting) => {}
                Err(e) if e.class() == ErrorClass::Transient => {}
                Err(e) => return Err(e.to_string()),
            }
            if waited >= timeout {
                return Err("no answer from the browser in time; start again".into());
            }
            sleep(every);
            waited += every;
        }
    }

    /// Up to [`MAX_BATCH`] plays; one outcome per play, in order
    pub fn scrobble(&self, sk: &str, plays: &[Scrobble]) -> Result<Vec<Outcome>, CallError> {
        assert!(!plays.is_empty() && plays.len() <= MAX_BATCH);
        let mut p: Vec<(String, String)> = vec![("sk".into(), sk.into())];
        for (i, s) in plays.iter().enumerate() {
            p.push((format!("artist[{i}]"), s.artist.clone()));
            p.push((format!("track[{i}]"), s.track.clone()));
            p.push((format!("timestamp[{i}]"), s.timestamp.to_string()));
            if let Some(a) = &s.album {
                p.push((format!("album[{i}]"), a.clone()));
            }
            if let Some(n) = s.track_number {
                p.push((format!("trackNumber[{i}]"), n.to_string()));
            }
            if let Some(d) = s.duration {
                p.push((format!("duration[{i}]"), d.to_string()));
            }
            if let Some(m) = &s.mbid {
                p.push((format!("mbid[{i}]"), m.clone()));
            }
        }
        let v = self.call("track.scrobble", p, true)?;
        parse_scrobbles(&v, plays.len())
    }

    /// The start times of the account's scrobbles from `from` to `to`
    /// (inclusive, UTC seconds), or why they weren't all read: more than
    /// `max_pages` pages, or `more_time` said no before a page after the
    /// first. With `sk` the call is signed with the session, which should
    /// also show a history its owner has hidden from others.
    pub fn recent_timestamps(
        &self,
        user: &str,
        from: i64,
        to: i64,
        max_pages: u32,
        sk: Option<&str>,
        more_time: &dyn Fn() -> bool,
    ) -> Result<Pages, CallError> {
        let mut found = HashSet::new();
        let mut page = 1u32;
        loop {
            let mut params: Vec<(String, String)> = vec![
                ("user".into(), user.into()),
                ("from".into(), from.to_string()),
                ("to".into(), to.to_string()),
                ("limit".into(), "200".into()),
                ("page".into(), page.to_string()),
            ];
            if let Some(sk) = sk {
                params.push(("sk".into(), sk.into()));
            }
            let v = self.call("user.getRecentTracks", params, sk.is_some())?;
            let rt = v.get("recenttracks").ok_or_else(|| CallError::BadAnswer("no recenttracks".into()))?;
            for t in one_or_many(rt.get("track")) {
                // The track playing now has no date
                if let Some(uts) = t.get("date").and_then(|d| d.get("uts")).and_then(as_i64) {
                    found.insert(uts);
                }
            }
            let pages = rt.get("@attr").and_then(|a| a.get("totalPages")).and_then(as_u32).unwrap_or(1);
            if page >= pages {
                return Ok(Pages::All(found));
            }
            if page >= max_pages {
                return Ok(Pages::TooMany);
            }
            if !more_time() {
                return Ok(Pages::OutOfTime);
            }
            page += 1;
        }
    }
}

fn parse_scrobbles(v: &Value, n: usize) -> Result<Vec<Outcome>, CallError> {
    let s = v.get("scrobbles").ok_or_else(|| CallError::BadAnswer("no scrobbles".into()))?;
    // One play comes back as an object, several as an array
    let items = one_or_many(s.get("scrobble"));
    if items.len() == n {
        return Ok(items
            .iter()
            .map(|it| {
                let im = it.get("ignoredMessage");
                let code = im.and_then(|m| m.get("code")).and_then(as_u32).unwrap_or(0);
                if code == 0 {
                    Outcome::Accepted
                } else {
                    let message =
                        im.and_then(|m| m.get("#text")).and_then(Value::as_str).unwrap_or("").to_string();
                    Outcome::Ignored { code, message }
                }
            })
            .collect());
    }
    // Without one entry per play, only the totals say what happened
    let attr = s.get("@attr");
    let accepted = attr.and_then(|a| a.get("accepted")).and_then(as_u32);
    let ignored = attr.and_then(|a| a.get("ignored")).and_then(as_u32);
    match (accepted, ignored) {
        (Some(a), Some(0)) if a as usize == n => Ok(vec![Outcome::Accepted; n]),
        _ => Err(CallError::BadAnswer(format!("{} results for {n} plays", items.len()))),
    }
}

fn one_or_many(v: Option<&Value>) -> Vec<&Value> {
    match v {
        Some(Value::Array(a)) => a.iter().collect(),
        Some(o @ Value::Object(_)) => vec![o],
        _ => vec![],
    }
}

/// Last.fm writes numbers as numbers or as strings
pub(crate) fn as_u32(v: &Value) -> Option<u32> {
    match v {
        Value::Number(n) => n.as_u64().and_then(|n| u32::try_from(n).ok()),
        Value::String(s) => s.trim().parse().ok(),
        _ => None,
    }
}

pub(crate) fn as_i64(v: &Value) -> Option<i64> {
    match v {
        Value::Number(n) => n.as_i64(),
        Value::String(s) => s.trim().parse().ok(),
        _ => None,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn p(k: &str, v: &str) -> (String, String) {
        (k.to_string(), v.to_string())
    }

    #[test]
    fn md5_known_answers() {
        assert_eq!(hex(&Md5::digest(b"")), "d41d8cd98f00b204e9800998ecf8427e");
        assert_eq!(
            hex(&Md5::digest(b"The quick brown fox jumps over the lazy dog")),
            "9e107d9d372bb6826bd81d3542a419d6"
        );
    }

    #[test]
    fn signature_sorts_by_name_and_leaves_out_format() {
        // Worked by hand: "api_keyKmethodauth.getSessiontokenT" + "S"
        let params = vec![p("token", "T"), p("method", "auth.getSession"), p("api_key", "K"), p("format", "json")];
        let expected = hex(&Md5::digest(b"api_keyKmethodauth.getSessiontokenTS"));
        assert_eq!(signature(&params, "S"), expected);
        // Byte order: "artist[10]" sorts before "artist[1]" ('0' < ']')
        let params = vec![p("artist[1]", "b"), p("artist[10]", "a")];
        assert_eq!(signature(&params, ""), hex(&Md5::digest(b"artist[10]aartist[1]b")));
        // UTF-8 values go in as bytes, not escaped
        let params = vec![p("track[0]", "Песня")];
        assert_eq!(signature(&params, "s"), hex(&Md5::digest("track[0]Песняs".as_bytes())));
    }

    #[test]
    fn form_encoding() {
        assert_eq!(encode("a b&c=d/é~"), "a%20b%26c%3Dd%2F%C3%A9~");
        assert_eq!(form(&[p("artist[0]", "AC/DC"), p("x", "")]), "artist%5B0%5D=AC%2FDC&x=");
    }

    #[test]
    fn one_scrobble_comes_back_as_an_object() {
        let v: Value = serde_json::from_str(
            r##"{"scrobbles":{"@attr":{"accepted":1,"ignored":0},
                "scrobble":{"ignoredMessage":{"#text":"","code":"0"},"timestamp":"1"}}}"##,
        )
        .unwrap();
        assert_eq!(parse_scrobbles(&v, 1).unwrap(), vec![Outcome::Accepted]);
        let v: Value = serde_json::from_str(
            r##"{"scrobbles":{"@attr":{"accepted":"1","ignored":"1"},"scrobble":[
                {"ignoredMessage":{"#text":"","code":"0"}},
                {"ignoredMessage":{"#text":"Artist was ignored","code":"1"}}]}}"##,
        )
        .unwrap();
        assert_eq!(
            parse_scrobbles(&v, 2).unwrap(),
            vec![Outcome::Accepted, Outcome::Ignored { code: 1, message: "Artist was ignored".into() }]
        );
        // Totals only: all accepted is clear, anything else isn't
        let v: Value =
            serde_json::from_str(r#"{"scrobbles":{"@attr":{"accepted":2,"ignored":0}}}"#).unwrap();
        assert_eq!(parse_scrobbles(&v, 2).unwrap(), vec![Outcome::Accepted; 2]);
        let v: Value =
            serde_json::from_str(r#"{"scrobbles":{"@attr":{"accepted":1,"ignored":1}}}"#).unwrap();
        assert!(matches!(parse_scrobbles(&v, 2), Err(CallError::BadAnswer(_))));
    }

    #[test]
    fn error_classes() {
        let api = |code| CallError::Api { code, message: String::new(), retry_after: None };
        assert_eq!(api(29).class(), ErrorClass::Transient);
        assert_eq!(api(16).class(), ErrorClass::Transient);
        assert_eq!(api(9).class(), ErrorClass::Auth);
        assert_eq!(api(13).class(), ErrorClass::Config);
        assert_eq!(api(6).class(), ErrorClass::Rejected);
        assert_eq!(CallError::Http { status: 503, retry_after: None }.class(), ErrorClass::Transient);
        assert_eq!(CallError::Http { status: 502, retry_after: None }.class(), ErrorClass::Uncertain);
        assert_eq!(CallError::BadAnswer(String::new()).class(), ErrorClass::Uncertain);
        assert_eq!(
            CallError::Transport(TransportError::NotSent(String::new())).class(),
            ErrorClass::Transient
        );
    }

    /// Review 1, L3: the API URL can be redirected in debug builds only
    #[test]
    fn api_url_override_only_when_allowed() {
        assert_eq!(url_override(Some("http://127.0.0.1:9/2.0/".into()), true).as_deref(), Some("http://127.0.0.1:9/2.0/"));
        assert_eq!(url_override(Some("http://127.0.0.1:9/2.0/".into()), false), None);
        assert_eq!(url_override(Some(" ".into()), true), None);
        assert_eq!(url_override(None, true), None);
    }

    /// Review 2, L3: the whole path from the variables, in this build. Run
    /// also as `cargo test --release`, where the override must be ignored.
    #[test]
    fn the_url_override_follows_the_build() {
        assert_eq!(URL_OVERRIDE_ALLOWED, cfg!(debug_assertions));
        let vars = |name: &str| match name {
            "RW_LASTFM_API_KEY" => Some("k".to_string()),
            "RW_LASTFM_SHARED_SECRET" => Some("s".to_string()),
            "RW_LASTFM_API_URL" => Some("http://127.0.0.1:9/2.0/".to_string()),
            _ => None,
        };
        let cfg = ApiConfig::from_vars(vars, None, None).unwrap();
        let expected = if cfg!(debug_assertions) { "http://127.0.0.1:9/2.0/" } else { API_URL };
        assert_eq!(cfg.api_url, expected);
        // Built-in values count when the variables are absent
        let cfg = ApiConfig::from_vars(|_| None, Some("bk"), Some("bs")).unwrap();
        assert_eq!((cfg.api_key.as_str(), cfg.api_url.as_str()), ("bk", API_URL));
        assert!(ApiConfig::from_vars(|_| None, None, Some("bs")).is_err());
    }

    #[test]
    fn secrets_stay_out_of_debug_output() {
        let cfg = ApiConfig::new("key", "very-secret");
        assert!(!format!("{cfg:?}").contains("very-secret"));
        let s = Session { name: "n".into(), key: "session-secret".into() };
        assert!(!format!("{s:?}").contains("session-secret"));
    }
}
