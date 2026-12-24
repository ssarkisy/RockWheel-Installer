//! The latest firmware release: one `releases/latest` request to GitHub's API,
//! kept for an hour with its ETag (plan §4.2). The request carries a
//! User-Agent with the installer's version and nothing else that identifies
//! the computer, the iPod or the person.

use crate::version::Version;
use serde::{Deserialize, Serialize};
use std::fmt;
use std::fs;
use std::path::Path;
#[cfg(feature = "net")]
use std::time::Duration;
use std::time::{SystemTime, UNIX_EPOCH};

/// The public firmware repository: `git remote get-url github` of the
/// firmware's public worktree
pub const FIRMWARE_REPO: &str = "ssarkisy/RockWheel";
pub const CACHE_SECONDS: u64 = 3600;

/// Where the releases are asked for and downloaded from
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Origin {
    /// A GitHub repository, `owner/name`
    GitHub(&'static str),
    /// Test builds only (the `test-release-source` feature, never in a
    /// release): a folder served over http and laid out as GitHub serves a
    /// release, `<base>/releases/latest` for the API's answer and
    /// `<base>/releases/download/<tag>/<file>` for the files
    /// (scripts/make-test-release.py makes one)
    #[cfg(feature = "test-release-source")]
    Local(String),
}

/// RockWheel's own releases
pub const GITHUB: Origin = Origin::GitHub(FIRMWARE_REPO);

impl Origin {
    /// The latest release's description
    pub fn latest_url(&self) -> String {
        match self {
            Origin::GitHub(repo) => format!("https://api.github.com/repos/{repo}/releases/latest"),
            #[cfg(feature = "test-release-source")]
            Origin::Local(base) => format!("{base}/releases/latest"),
        }
    }

    /// One file of the release `tag`
    pub fn download_url(&self, tag: &str, name: &str) -> String {
        match self {
            Origin::GitHub(repo) => format!("https://github.com/{repo}/releases/download/{tag}/{name}"),
            #[cfg(feature = "test-release-source")]
            Origin::Local(base) => format!("{base}/releases/download/{tag}/{name}"),
        }
    }
}

pub fn user_agent() -> String {
    format!("RockWheel-Installer/{}", env!("CARGO_PKG_VERSION"))
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Asset {
    pub name: String,
    pub size: u64,
    pub url: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Release {
    pub tag: String,
    /// The tag as a version, when it is one
    pub version: Option<String>,
    pub name: Option<String>,
    pub published_at: Option<String>,
    pub html_url: Option<String>,
    pub notes: Option<String>,
    pub assets: Vec<Asset>,
    /// rockbox.zip's size, the "N MB download"
    pub download_bytes: Option<u64>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Source {
    /// Fetched now
    Network,
    /// GitHub said 304: the kept answer is still current
    NotModified,
    /// Less than an hour old: no request made
    Cache,
    /// The request failed; an older kept answer is shown
    StaleCache,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Latest {
    pub release: Release,
    pub source: Source,
    /// When the kept answer was fetched or confirmed, seconds since 1970
    pub checked_at: u64,
    /// Why the request failed, for StaleCache
    pub error: Option<String>,
}

/// Why there is no latest release to show, and none kept. The window says
/// each in its language (its noRelease texts).
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Failed {
    /// No answer: no network, no name, no connection, or none in time
    Unreachable { error: String },
    /// GitHub answered with an HTTP error
    Answered { status: u16 },
    /// Anything else: an answer that isn't a release, no folder for the cache
    Other { error: String },
}

impl fmt::Display for Failed {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            Failed::Answered { status } => write!(f, "GitHub answered {status}"),
            Failed::Unreachable { error } | Failed::Other { error } => f.write_str(error),
        }
    }
}

/// A reason in words only (parse_release's)
impl From<String> for Failed {
    fn from(error: String) -> Failed {
        Failed::Other { error }
    }
}

#[derive(Deserialize)]
struct ApiAsset {
    name: String,
    size: u64,
    browser_download_url: String,
}

#[derive(Deserialize)]
struct ApiRelease {
    tag_name: String,
    name: Option<String>,
    published_at: Option<String>,
    html_url: Option<String>,
    body: Option<String>,
    #[serde(default)]
    assets: Vec<ApiAsset>,
}

pub fn parse_release(json: &str) -> Result<Release, String> {
    let r: ApiRelease = serde_json::from_str(json).map_err(|e| format!("release JSON: {e}"))?;
    let assets: Vec<Asset> = r
        .assets
        .into_iter()
        .map(|a| Asset { name: a.name, size: a.size, url: a.browser_download_url })
        .collect();
    Ok(Release {
        version: Version::parse_tag(&r.tag_name).map(|v| v.to_string()),
        tag: r.tag_name,
        name: r.name,
        published_at: r.published_at,
        html_url: r.html_url,
        notes: r.body,
        download_bytes: assets.iter().find(|a| a.name == "rockbox.zip").map(|a| a.size),
        assets,
    })
}

/// What is kept between runs
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct Cached {
    pub fetched_at: u64,
    pub etag: Option<String>,
    pub body: String,
}

/// One HTTP answer
pub struct Reply {
    pub status: u16,
    pub etag: Option<String>,
    pub body: String,
}

/// The network, apart from the rules, so that tests run without it
pub trait Fetch {
    fn get(&self, url: &str, etag: Option<&str>) -> Result<Reply, String>;
}

/// The real network, through the system's TLS
#[cfg(feature = "net")]
pub struct Http {
    pub timeout: Duration,
}

#[cfg(feature = "net")]
impl Default for Http {
    fn default() -> Self {
        Http { timeout: Duration::from_secs(15) }
    }
}

#[cfg(feature = "net")]
impl Fetch for Http {
    fn get(&self, url: &str, etag: Option<&str>) -> Result<Reply, String> {
        use ureq::tls::{RootCerts, TlsConfig, TlsProvider};
        let agent: ureq::Agent = ureq::Agent::config_builder()
            .tls_config(
                TlsConfig::builder()
                    .provider(TlsProvider::NativeTls)
                    .root_certs(RootCerts::PlatformVerifier)
                    .build(),
            )
            .http_status_as_error(false)
            .timeout_global(Some(self.timeout))
            .build()
            .into();
        let mut req = agent
            .get(url)
            .header("User-Agent", &user_agent())
            .header("Accept", "application/vnd.github+json")
            .header("X-GitHub-Api-Version", "2022-11-28");
        if let Some(tag) = etag {
            req = req.header("If-None-Match", tag);
        }
        let mut resp = req.call().map_err(|e| e.to_string())?;
        let status = resp.status().as_u16();
        let etag = resp
            .headers()
            .get("etag")
            .and_then(|v| v.to_str().ok())
            .map(str::to_string);
        let body = if status == 200 {
            resp.body_mut()
                .with_config()
                .limit(4 * 1024 * 1024)
                .read_to_string()
                .map_err(|e| e.to_string())?
        } else {
            String::new()
        };
        Ok(Reply { status, etag, body })
    }
}

pub fn now() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0)
}

fn load(cache: &Path) -> Option<Cached> {
    let text = fs::read_to_string(cache).ok()?;
    serde_json::from_str(&text).ok()
}

fn store(cache: &Path, c: &Cached) {
    // A cache that can't be written only means asking again next time
    if let Some(dir) = cache.parent() {
        let _ = fs::create_dir_all(dir);
    }
    if let Ok(text) = serde_json::to_string(c) {
        let tmp = cache.with_extension("tmp");
        if fs::write(&tmp, text).is_ok() {
            let _ = fs::rename(&tmp, cache);
        }
    }
}

/// The latest release, from the cache when it is under an hour old
pub fn latest(origin: &Origin, cache: &Path, now: u64, net: &impl Fetch) -> Result<Latest, Failed> {
    let kept = load(cache).filter(|c| parse_release(&c.body).is_ok());
    if let Some(c) = &kept {
        // a clock set back makes the cache look new; it is asked again then
        if c.fetched_at <= now && now - c.fetched_at < CACHE_SECONDS {
            return Ok(Latest {
                release: parse_release(&c.body)?,
                source: Source::Cache,
                checked_at: c.fetched_at,
                error: None,
            });
        }
    }
    let etag = kept.as_ref().and_then(|c| c.etag.as_deref());
    let failed = match net.get(&origin.latest_url(), etag) {
        Ok(r) if r.status == 200 => {
            let release = parse_release(&r.body)?;
            store(cache, &Cached { fetched_at: now, etag: r.etag, body: r.body });
            return Ok(Latest { release, source: Source::Network, checked_at: now, error: None });
        }
        Ok(r) if r.status == 304 && kept.is_some() => {
            let mut c = kept.clone().unwrap();
            c.fetched_at = now;
            if r.etag.is_some() {
                c.etag = r.etag;
            }
            store(cache, &c);
            return Ok(Latest {
                release: parse_release(&c.body)?,
                source: Source::NotModified,
                checked_at: now,
                error: None,
            });
        }
        Ok(r) => Failed::Answered { status: r.status },
        Err(error) => Failed::Unreachable { error },
    };
    match kept {
        Some(c) => Ok(Latest {
            release: parse_release(&c.body)?,
            source: Source::StaleCache,
            checked_at: c.fetched_at,
            error: Some(failed.to_string()),
        }),
        None => Err(failed),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::cell::RefCell;

    const O: Origin = Origin::GitHub("o/r");

    #[test]
    fn origins() {
        assert_eq!(GITHUB.latest_url(), "https://api.github.com/repos/ssarkisy/RockWheel/releases/latest");
        assert_eq!(
            GITHUB.download_url("v1.4.1", "rockbox.zip"),
            "https://github.com/ssarkisy/RockWheel/releases/download/v1.4.1/rockbox.zip"
        );
        #[cfg(feature = "test-release-source")]
        {
            let o = Origin::Local("http://127.0.0.1:8765".into());
            assert_eq!(o.latest_url(), "http://127.0.0.1:8765/releases/latest");
            assert_eq!(o.download_url("v1.4.2", "SHA256SUMS"), "http://127.0.0.1:8765/releases/download/v1.4.2/SHA256SUMS");
        }
    }

    const BODY: &str = r#"{
        "tag_name": "v1.4.1", "name": "RockWheel 1.4.1",
        "published_at": "2026-11-14T00:30:00Z",
        "html_url": "https://github.com/o/r/releases/tag/v1.4.1",
        "body": "Notes", "draft": false, "prerelease": false,
        "assets": [
            {"name": "rockbox.zip", "size": 49672117, "browser_download_url": "https://x/rockbox.zip"},
            {"name": "SHA256SUMS", "size": 248, "browser_download_url": "https://x/SHA256SUMS"}
        ]
    }"#;

    struct Fake {
        replies: RefCell<Vec<Result<Reply, String>>>,
        seen: RefCell<Vec<Option<String>>>,
    }

    impl Fake {
        fn new(replies: Vec<Result<Reply, String>>) -> Self {
            Fake { replies: RefCell::new(replies), seen: RefCell::new(vec![]) }
        }
    }

    impl Fetch for Fake {
        fn get(&self, url: &str, etag: Option<&str>) -> Result<Reply, String> {
            assert_eq!(url, "https://api.github.com/repos/o/r/releases/latest");
            self.seen.borrow_mut().push(etag.map(str::to_string));
            self.replies.borrow_mut().remove(0)
        }
    }

    fn ok(body: &str, etag: &str) -> Result<Reply, String> {
        Ok(Reply { status: 200, etag: Some(etag.into()), body: body.into() })
    }

    fn cache_path(name: &str) -> std::path::PathBuf {
        let dir = std::env::temp_dir().join(format!("rw-core-release-{}-{name}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        dir.join("latest-release.json")
    }

    #[test]
    fn parses_the_api_answer() {
        let r = parse_release(BODY).unwrap();
        assert_eq!(r.tag, "v1.4.1");
        assert_eq!(r.version.as_deref(), Some("1.4.1"));
        assert_eq!(r.download_bytes, Some(49672117));
        assert_eq!(r.assets.len(), 2);
        assert!(parse_release("{}").is_err());
    }

    #[test]
    fn caches_for_an_hour_then_asks_with_the_etag() {
        let cache = cache_path("etag");
        let net = Fake::new(vec![
            ok(BODY, "\"abc\""),
            Ok(Reply { status: 304, etag: None, body: String::new() }),
        ]);
        let t0 = 1_800_000_000;
        let first = latest(&O, &cache, t0, &net).unwrap();
        assert_eq!(first.source, Source::Network);
        // within the hour: no request
        let second = latest(&O, &cache, t0 + 3599, &net).unwrap();
        assert_eq!(second.source, Source::Cache);
        assert_eq!(net.seen.borrow().len(), 1);
        // after it: a conditional request, and 304 keeps the answer
        let third = latest(&O, &cache, t0 + 3600, &net).unwrap();
        assert_eq!(third.source, Source::NotModified);
        assert_eq!(third.release.version.as_deref(), Some("1.4.1"));
        assert_eq!(*net.seen.borrow(), vec![None, Some("\"abc\"".to_string())]);
        // and the hour starts again from the 304
        assert_eq!(latest(&O, &cache, t0 + 3600 + 10, &net).unwrap().source, Source::Cache);
        let _ = fs::remove_dir_all(cache.parent().unwrap());
    }

    #[test]
    fn a_failure_falls_back_to_what_was_kept() {
        let cache = cache_path("stale");
        let net = Fake::new(vec![ok(BODY, "\"abc\""), Err("offline".into())]);
        latest(&O, &cache, 100, &net).unwrap();
        let stale = latest(&O, &cache, 100 + 7200, &net).unwrap();
        assert_eq!(stale.source, Source::StaleCache);
        assert_eq!(stale.checked_at, 100);
        assert_eq!(stale.error.as_deref(), Some("offline"));
        let _ = fs::remove_dir_all(cache.parent().unwrap());
    }

    /// What the window tells apart: no answer, GitHub's error, and an answer
    /// that isn't a release (app.js reads these fields)
    #[test]
    fn nothing_kept_and_no_release_says_why() {
        let cache = cache_path("none");
        let net = Fake::new(vec![
            Ok(Reply { status: 403, etag: None, body: String::new() }),
            Err("dns error".into()),
            ok("<html>", "\"a\""),
            ok(BODY, "\"b\""),
        ]);
        let why = || latest(&O, &cache, 100, &net).map_err(|e| (e.to_string(), serde_json::to_value(&e).unwrap()));
        let (text, json) = why().unwrap_err();
        assert_eq!((text.as_str(), json), ("GitHub answered 403", serde_json::json!({ "kind": "answered", "status": 403 })));
        let (text, json) = why().unwrap_err();
        assert_eq!((text.as_str(), json), ("dns error", serde_json::json!({ "kind": "unreachable", "error": "dns error" })));
        let (text, json) = why().unwrap_err();
        assert!(text.starts_with("release JSON: "), "{text}");
        assert_eq!(json, serde_json::json!({ "kind": "other", "error": text }));
        // no failure is kept: the next try asks again
        assert_eq!(why().unwrap().source, Source::Network);
        let _ = fs::remove_dir_all(cache.parent().unwrap());
    }

    /// The real client on this computer's own ports: an error page is an
    /// answer, a closed port is none
    #[cfg(feature = "net")]
    #[test]
    fn the_network_s_error_page_and_its_silence() {
        use std::io::{Read, Write};
        let server = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
        let url = format!("http://{}/", server.local_addr().unwrap());
        let one = std::thread::spawn(move || {
            let (mut c, _) = server.accept().unwrap();
            let _ = c.read(&mut [0; 4096]);
            c.write_all(b"HTTP/1.1 503 Service Unavailable\r\nContent-Length: 0\r\nConnection: close\r\n\r\n").unwrap();
        });
        let net = Http::default();
        assert_eq!(net.get(&url, None).map(|r| r.status), Ok(503));
        // the thread's end closed the port
        one.join().unwrap();
        assert!(net.get(&url, None).is_err());
    }

    #[test]
    fn a_clock_set_back_asks_again() {
        let cache = cache_path("clock");
        let net = Fake::new(vec![ok(BODY, "\"a\""), ok(BODY, "\"b\"")]);
        latest(&O, &cache, 5000, &net).unwrap();
        assert_eq!(latest(&O, &cache, 4000, &net).unwrap().source, Source::Network);
        let _ = fs::remove_dir_all(cache.parent().unwrap());
    }
}
