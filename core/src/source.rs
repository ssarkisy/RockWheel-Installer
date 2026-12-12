//! Where the files come from (plan §3.3 step 2):
//!
//! - **A release, by its exact tag:** `releases/download/<tag>/…`, so a
//!   release published during the download can't mix in. SHA256SUMS and
//!   SHA256SUMS-games are checked; the bootloader must also be in the table
//!   built into the app. The files are kept by tag, so a second run (or
//!   "Finish the update") doesn't download them again.
//! - **A folder** (install.sh's `--from`): a release folder, a build folder
//!   with rockbox.zip in it, or a rockbox.zip itself. Checksums are checked
//!   when the folder has them.
//!
//! Each iPod model has its own files ([`Model`]): the Video's rockbox.zip and
//! bootloader-ipodvideo.ipod, the photo's rockbox-ipodcolor.zip and
//! bootloader-ipodcolor.ipod, the classic's rockbox-ipod6g.zip and its two
//! DFU images (bootloader-ipod6g-install.dfu and -uninstall.dfu), side by
//! side in one release and one SHA256SUMS; the extra games in
//! SHA256SUMS-games. A build folder's rockbox.zip is any model's: its
//! rockbox-info.txt says which.

use crate::archive::{sha256_file, Archive, ArchiveError};
use crate::bootloaders;
use crate::model::Model;
use crate::release::Origin;
use crate::version::VersionKind;
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::fmt;
use std::fs;
use std::io::{self, Write};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};

/// The name a build folder's `make zip` gives either model's archive
pub const BUILD_ZIP: &str = "rockbox.zip";
pub const SUMS: &str = "SHA256SUMS";
pub const SUMS_GAMES: &str = "SHA256SUMS-games";
const VERIFIED: &str = "verified.json";

/// Upper bounds for what a download may be
const LIMIT_ZIP: u64 = 512 << 20;
const LIMIT_SMALL: u64 = 1 << 20;

/// The files of one run, checked
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Files {
    /// The iPod they are for
    pub model: Model,
    pub firmware: PathBuf,
    pub firmware_sha256: String,
    pub games: Option<PathBuf>,
    pub bootloader: Option<PathBuf>,
    /// The classic's uninstall image
    pub uninstall: Option<PathBuf>,
    /// rockbox-info.txt's `Version:` in rockbox.zip
    pub version: Option<VersionKind>,
    /// The release tag; none for a folder
    pub tag: Option<String>,
}

impl Files {
    /// The version text for the mark and the screens
    pub fn version_text(&self) -> String {
        match &self.version {
            Some(VersionKind::Release { version }) => version.clone(),
            Some(VersionKind::Development { raw }) => raw.clone(),
            None => self.tag.clone().unwrap_or_else(|| "unknown".into()),
        }
    }
}

#[derive(Debug)]
pub enum SourceError {
    /// The network failed
    Download { file: String, error: String },
    /// The release has no such file
    NotFound(String),
    /// A checksum didn't match: "The download is damaged"
    Damaged(String),
    /// A file the folder must have
    Missing(String),
    /// A bootloader file that isn't in the app's table
    UnknownBootloader,
    Archive(ArchiveError),
    BadTag(String),
    Io(io::Error),
    Stopped,
}

impl SourceError {
    pub fn code(&self) -> &'static str {
        match self {
            SourceError::Download { .. } => "download",
            SourceError::NotFound(_) => "not-in-release",
            SourceError::Damaged(_) => "damaged",
            SourceError::Missing(_) => "missing",
            SourceError::UnknownBootloader => "unknown-bootloader",
            SourceError::Archive(_) => "archive",
            SourceError::BadTag(_) => "bad-tag",
            SourceError::Io(_) => "io",
            SourceError::Stopped => "stopped",
        }
    }
}

impl fmt::Display for SourceError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            SourceError::Download { file, error } => write!(f, "couldn't download {file}: {error}"),
            SourceError::NotFound(n) => write!(f, "the release has no {n}"),
            SourceError::Damaged(n) => write!(f, "{n} is damaged: its checksum doesn't match"),
            SourceError::Missing(n) => write!(f, "{n} is missing"),
            SourceError::UnknownBootloader => f.write_str("the bootloader isn't the one this installer expects"),
            SourceError::Archive(e) => write!(f, "{e}"),
            SourceError::BadTag(t) => write!(f, "{t:?} isn't a release tag"),
            SourceError::Io(e) => write!(f, "{e}"),
            SourceError::Stopped => f.write_str("stopped"),
        }
    }
}

impl std::error::Error for SourceError {}

impl From<io::Error> for SourceError {
    fn from(e: io::Error) -> Self {
        SourceError::Io(e)
    }
}

impl From<ArchiveError> for SourceError {
    fn from(e: ArchiveError) -> Self {
        SourceError::Archive(e)
    }
}

/// `<64 hex>  name` or `<64 hex> *name` lines, as shasum and install.ps1 read them
pub fn parse_sums(text: &str) -> BTreeMap<String, String> {
    let mut out = BTreeMap::new();
    for line in text.lines() {
        let line = line.trim_end_matches('\r');
        let Some((hash, rest)) = line.split_once(char::is_whitespace) else { continue };
        if hash.len() != 64 || !hash.bytes().all(|b| b.is_ascii_hexdigit()) {
            continue;
        }
        let name = rest.trim_start().trim_start_matches('*').trim();
        if !name.is_empty() {
            out.insert(name.to_string(), hash.to_ascii_lowercase());
        }
    }
    out
}

fn check_sum(sums: &BTreeMap<String, String>, dir: &Path, name: &str) -> Result<String, SourceError> {
    let have = sha256_file(&dir.join(name))?;
    match sums.get(name) {
        Some(want) if *want == have => Ok(have),
        _ => Err(SourceError::Damaged(name.to_string())),
    }
}

/// Whether a bootloader file (its name and SHA-256) is one the app writes
/// for the model
type Known<'a> = &'a dyn Fn(Model, &str, &str) -> bool;

fn in_table(model: Model, name: &str, sha256: &str) -> bool {
    bootloaders::writes_file(model, name, sha256)
}

fn check_bootloader(path: &Path, model: Model, known: Known) -> Result<(), SourceError> {
    let name = path.file_name().and_then(|n| n.to_str()).unwrap_or_default();
    if known(model, name, &sha256_file(path)?) {
        Ok(())
    } else {
        Err(SourceError::UnknownBootloader)
    }
}

fn firmware_version(path: &Path, model: Model) -> Result<Option<VersionKind>, SourceError> {
    let mut a = Archive::open_firmware(path, model)?;
    Ok(a.info()?.and_then(|i| i.version).map(|v| VersionKind::classify(&v)))
}

/// A folder (or a firmware zip) as install.sh's `--from` takes it, for the
/// iPod `model`
pub fn from_folder(path: &Path, model: Model) -> Result<Files, SourceError> {
    from_folder_with(path, model, &in_table)
}

fn from_folder_with(path: &Path, model: Model, known: Known) -> Result<Files, SourceError> {
    let meta = fs::metadata(path)?;
    if meta.is_file() {
        let sha = sha256_file(path)?;
        return Ok(Files {
            model,
            version: firmware_version(path, model)?,
            firmware: path.to_path_buf(),
            firmware_sha256: sha,
            games: None,
            bootloader: None,
            uninstall: None,
            tag: None,
        });
    }
    // a release folder has the model's own name; a build folder rockbox.zip
    let name = if path.join(model.firmware_zip()).is_file() { model.firmware_zip() } else { BUILD_ZIP };
    let firmware = path.join(name);
    if !firmware.is_file() {
        return Err(SourceError::Missing(model.firmware_zip().into()));
    }
    let present = |n: &str| Some(path.join(n)).filter(|p| p.is_file());
    let bootloader = present(model.bootloader_file());
    let uninstall = model.uninstall_file().and_then(present);
    let games = present(model.games_zip());
    let firmware_sha256 = match read_sums(&path.join(SUMS))? {
        Some(sums) => {
            let sha = check_sum(&sums, path, name)?;
            for b in bootloader.iter().chain(uninstall.iter()) {
                check_sum(&sums, path, &b.file_name().unwrap_or_default().to_string_lossy())?;
            }
            sha
        }
        None => sha256_file(&firmware)?,
    };
    for b in bootloader.iter().chain(uninstall.iter()) {
        check_bootloader(b, model, known)?;
    }
    if games.is_some() {
        if let Some(sums) = read_sums(&path.join(SUMS_GAMES))? {
            check_sum(&sums, path, model.games_zip())?;
        }
        Archive::open(&path.join(model.games_zip()))?;
    }
    Ok(Files { model, version: firmware_version(&firmware, model)?, firmware, firmware_sha256, games, bootloader, uninstall, tag: None })
}

fn read_sums(path: &Path) -> Result<Option<BTreeMap<String, String>>, SourceError> {
    match fs::read(path) {
        Ok(b) if b.len() as u64 <= LIMIT_SMALL => Ok(Some(parse_sums(&String::from_utf8_lossy(&b)))),
        Ok(_) => Err(SourceError::Damaged(path.file_name().unwrap_or_default().to_string_lossy().into())),
        Err(e) if e.kind() == io::ErrorKind::NotFound => Ok(None),
        Err(e) => Err(e.into()),
    }
}

/// A tag safe as a folder name and a URL part: `v1.4.1`
pub fn check_tag(tag: &str) -> Result<(), SourceError> {
    let ok = !tag.is_empty()
        && tag.len() <= 40
        && !tag.starts_with('.')
        && !tag.contains("..")
        && tag.bytes().all(|b| b.is_ascii_alphanumeric() || matches!(b, b'.' | b'-' | b'_'));
    if ok {
        Ok(())
    } else {
        Err(SourceError::BadTag(tag.to_string()))
    }
}

#[derive(Debug)]
pub enum DownloadError {
    NotFound,
    Status(u16),
    Net(String),
    TooBig,
    Stopped,
    Io(io::Error),
}

impl fmt::Display for DownloadError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            DownloadError::NotFound => f.write_str("not found"),
            DownloadError::Status(s) => write!(f, "the server answered {s}"),
            DownloadError::Net(e) => f.write_str(e),
            DownloadError::TooBig => f.write_str("bigger than any release file"),
            DownloadError::Stopped => f.write_str("stopped"),
            DownloadError::Io(e) => write!(f, "{e}"),
        }
    }
}

/// The network, apart from the rules, so that tests run without it
pub trait Download {
    /// Streams `url` into `out`, at most `limit` bytes. `each(done, total)`
    /// after every block; false stops.
    fn get(
        &self,
        url: &str,
        out: &mut dyn Write,
        limit: u64,
        each: &mut dyn FnMut(u64, Option<u64>) -> bool,
    ) -> Result<(), DownloadError>;
}

/// The real network, through the system's TLS, as the latest-release request
#[cfg(feature = "net")]
pub struct Http;

#[cfg(feature = "net")]
impl Download for Http {
    fn get(
        &self,
        url: &str,
        out: &mut dyn Write,
        limit: u64,
        each: &mut dyn FnMut(u64, Option<u64>) -> bool,
    ) -> Result<(), DownloadError> {
        use std::io::Read;
        use std::time::Duration;
        use ureq::tls::{RootCerts, TlsConfig, TlsProvider};
        let agent: ureq::Agent = ureq::Agent::config_builder()
            .tls_config(
                TlsConfig::builder()
                    .provider(TlsProvider::NativeTls)
                    .root_certs(RootCerts::PlatformVerifier)
                    .build(),
            )
            .http_status_as_error(false)
            .timeout_connect(Some(Duration::from_secs(20)))
            .timeout_recv_response(Some(Duration::from_secs(60)))
            // a stalled transfer stops; a slow one goes on
            .timeout_per_read(Some(Duration::from_secs(60)))
            .build()
            .into();
        // GitHub sends the file from another host: redirects are followed
        let mut resp = agent
            .get(url)
            .header("User-Agent", &crate::release::user_agent())
            .call()
            .map_err(|e| DownloadError::Net(e.to_string()))?;
        match resp.status().as_u16() {
            200 => {}
            404 => return Err(DownloadError::NotFound),
            s => return Err(DownloadError::Status(s)),
        }
        let total = resp.body().content_length();
        if total.is_some_and(|t| t > limit) {
            return Err(DownloadError::TooBig);
        }
        let mut r = resp.body_mut().with_config().limit(limit).reader();
        let mut buf = vec![0u8; 64 * 1024];
        let mut done = 0u64;
        loop {
            let n = r.read(&mut buf).map_err(|e| DownloadError::Net(e.to_string()))?;
            if n == 0 {
                break;
            }
            out.write_all(&buf[..n]).map_err(DownloadError::Io)?;
            done += n as u64;
            if !each(done, total) {
                return Err(DownloadError::Stopped);
            }
        }
        if total.is_some_and(|t| t != done) {
            return Err(DownloadError::Net(format!("{done} of {} bytes", total.unwrap_or(0))));
        }
        Ok(())
    }
}

/// What a download is doing, for the progress line
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct Fetching {
    pub file: String,
    pub done: u64,
    pub total: Option<u64>,
}

/// What is kept with the files once they are checked
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
struct Verified {
    tag: String,
    files: BTreeMap<String, String>,
}

/// Where one release's files come from and go
struct Place<'a> {
    net: &'a dyn Download,
    origin: &'a Origin,
    tag: &'a str,
    dir: &'a Path,
    stop: &'a AtomicBool,
}

/// One file into `dir/name`, through `name.part`; false when the release
/// hasn't it
fn fetch_one(p: &Place, name: &str, limit: u64, each: &mut dyn FnMut(&Fetching)) -> Result<bool, SourceError> {
    let part = p.dir.join(format!("{name}.part"));
    let mut f = fs::File::create(&part)?;
    let r = p.net.get(&p.origin.download_url(p.tag, name), &mut f, limit, &mut |done, total| {
        each(&Fetching { file: name.to_string(), done, total });
        !p.stop.load(Ordering::SeqCst)
    });
    match r {
        Ok(()) => {
            f.sync_all()?;
            drop(f);
            fs::rename(&part, p.dir.join(name))?;
            Ok(true)
        }
        Err(e) => {
            drop(f);
            let _ = fs::remove_file(&part);
            match e {
                DownloadError::NotFound => Ok(false),
                DownloadError::Stopped => Err(SourceError::Stopped),
                e => Err(SourceError::Download { file: name.to_string(), error: e.to_string() }),
            }
        }
    }
}

/// The record of one model's checked files in a release's folder (the
/// Video's keeps the name it has always had)
fn verified_name(model: Model) -> String {
    match model {
        Model::Video => VERIFIED.to_string(),
        m => format!("verified-{}.json", m.target()),
    }
}

/// The files of the release `tag` for the iPod `model`, from the cache when
/// they are there and still match, otherwise downloaded and checked
pub fn fetch_release(
    net: &dyn Download,
    origin: &Origin,
    tag: &str,
    model: Model,
    cache: &Path,
    stop: &AtomicBool,
    each: &mut dyn FnMut(&Fetching),
) -> Result<Files, SourceError> {
    fetch_release_with(net, origin, tag, model, cache, stop, each, &in_table)
}

#[allow(clippy::too_many_arguments)]
fn fetch_release_with(
    net: &dyn Download,
    origin: &Origin,
    tag: &str,
    model: Model,
    cache: &Path,
    stop: &AtomicBool,
    each: &mut dyn FnMut(&Fetching),
    known: Known,
) -> Result<Files, SourceError> {
    check_tag(tag)?;
    let dir = cache.join("releases").join(tag);
    if let Some(files) = cached(&dir, tag, model) {
        return Ok(files);
    }
    let _ = fs::remove_file(dir.join(verified_name(model)));
    fs::create_dir_all(&dir)?;

    let (fw_name, boot_name, games_name) = (model.firmware_zip(), model.bootloader_file(), model.games_zip());
    let place = Place { net, origin, tag, dir: &dir, stop };
    let need = |found: bool, name: &str| if found { Ok(()) } else { Err(SourceError::NotFound(name.to_string())) };
    need(fetch_one(&place, SUMS, LIMIT_SMALL, each)?, SUMS)?;
    need(fetch_one(&place, fw_name, LIMIT_ZIP, each)?, fw_name)?;
    let boot_names: Vec<&str> = std::iter::once(boot_name).chain(model.uninstall_file()).collect();
    for b in &boot_names {
        need(fetch_one(&place, b, LIMIT_SMALL, each)?, b)?;
    }
    let sums = read_sums(&dir.join(SUMS))?.unwrap_or_default();
    let mut verified = BTreeMap::new();
    verified.insert(fw_name.to_string(), check_sum(&sums, &dir, fw_name)?);
    for b in &boot_names {
        verified.insert(b.to_string(), check_sum(&sums, &dir, b)?);
        check_bootloader(&dir.join(b), model, known)?;
    }
    // The games have a checksum file of their own; a release without them
    // (1.2 and older), or without the model's, just has none
    let games_sums = fetch_one(&place, SUMS_GAMES, LIMIT_SMALL, each)?;
    if games_sums && fetch_one(&place, games_name, LIMIT_ZIP, each)? {
        let gs = read_sums(&dir.join(SUMS_GAMES))?.unwrap_or_default();
        verified.insert(games_name.to_string(), check_sum(&gs, &dir, games_name)?);
        Archive::open(&dir.join(games_name))?;
    } else {
        let _ = fs::remove_file(dir.join(games_name));
    }
    let version = firmware_version(&dir.join(fw_name), model)?;
    let record = Verified { tag: tag.to_string(), files: verified };
    let json = serde_json::to_vec_pretty(&record).map_err(io::Error::other)?;
    let name = verified_name(model);
    let tmp = dir.join(format!("{name}.part"));
    fs::write(&tmp, json)?;
    fs::rename(&tmp, dir.join(&name))?;
    prune(cache, tag);
    Ok(files_of(&dir, &record, version, model))
}

fn files_of(dir: &Path, v: &Verified, version: Option<VersionKind>, model: Model) -> Files {
    let (fw, boot, games) = (model.firmware_zip(), model.bootloader_file(), model.games_zip());
    Files {
        model,
        firmware: dir.join(fw),
        firmware_sha256: v.files.get(fw).cloned().unwrap_or_default(),
        games: v.files.contains_key(games).then(|| dir.join(games)),
        bootloader: v.files.contains_key(boot).then(|| dir.join(boot)),
        uninstall: model.uninstall_file().filter(|u| v.files.contains_key(*u)).map(|u| dir.join(u)),
        version,
        tag: Some(v.tag.clone()),
    }
}

/// A kept release whose files still have the hashes recorded when they were
/// checked; anything else is downloaded again
fn cached(dir: &Path, tag: &str, model: Model) -> Option<Files> {
    let text = fs::read(dir.join(verified_name(model))).ok()?;
    let v: Verified = serde_json::from_slice(&text).ok()?;
    if v.tag != tag || !v.files.contains_key(model.firmware_zip()) {
        return None;
    }
    for (name, hash) in &v.files {
        if sha256_file(&dir.join(name)).ok()? != *hash {
            return None;
        }
    }
    let version = firmware_version(&dir.join(model.firmware_zip()), model).ok()?;
    Some(files_of(dir, &v, version, model))
}

/// Keeps the release just fetched and the one used before it
fn prune(cache: &Path, keep: &str) {
    let Ok(rd) = fs::read_dir(cache.join("releases")) else { return };
    let mut others: Vec<(std::time::SystemTime, PathBuf)> = rd
        .filter_map(|e| e.ok())
        .filter(|e| e.file_type().map(|t| t.is_dir()).unwrap_or(false))
        .filter(|e| e.file_name().to_str().is_some_and(|n| n != keep && check_tag(n).is_ok()))
        .filter_map(|e| Some((e.metadata().ok()?.modified().ok()?, e.path())))
        .collect();
    others.sort();
    others.pop(); // the newest other one stays
    for (_, p) in others {
        let _ = fs::remove_dir_all(p);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::archive::testzip;
    use crate::testvol::scratch;
    use std::cell::RefCell;
    use std::collections::HashMap;

    /// A release served from memory
    struct FakeNet {
        files: HashMap<String, Vec<u8>>,
        asked: RefCell<Vec<String>>,
    }

    impl Download for FakeNet {
        fn get(
            &self,
            url: &str,
            out: &mut dyn Write,
            limit: u64,
            each: &mut dyn FnMut(u64, Option<u64>) -> bool,
        ) -> Result<(), DownloadError> {
            self.asked.borrow_mut().push(url.to_string());
            let name = url.rsplit('/').next().unwrap();
            assert!(url.starts_with("https://github.com/o/r/releases/download/v1.4.1/"), "{url}");
            let data = self.files.get(name).ok_or(DownloadError::NotFound)?;
            if data.len() as u64 > limit {
                return Err(DownloadError::TooBig);
            }
            let mut done = 0;
            for chunk in data.chunks(1000) {
                out.write_all(chunk).map_err(DownloadError::Io)?;
                done += chunk.len() as u64;
                if !each(done, Some(data.len() as u64)) {
                    return Err(DownloadError::Stopped);
                }
            }
            Ok(())
        }
    }

    fn from_folder_v(p: &Path) -> Result<Files, SourceError> {
        from_folder(p, Model::Video)
    }

    fn sums(items: &[(&str, &[u8])]) -> Vec<u8> {
        items.iter().map(|(n, d)| format!("{}  {n}\n", crate::archive::sha256_bytes(d))).collect::<String>().into_bytes()
    }

    const TEST_BOOT: &[u8] = b"a bootloader the test table knows";
    /// The Video's names, which these tests use
    const FIRMWARE_ZIP: &str = "rockbox.zip";
    const GAMES_ZIP: &str = "rockbox-games.zip";
    const BOOT: &str = "bootloader-ipodvideo.ipod";

    /// The app's table, plus the test bootloader
    fn known(m: Model, name: &str, sha: &str) -> bool {
        in_table(m, name, sha) || sha == crate::archive::sha256_bytes(TEST_BOOT)
    }

    fn fetch(net: &FakeNet, cache: &Path, stop: &AtomicBool, each: &mut dyn FnMut(&Fetching)) -> Result<Files, SourceError> {
        fetch_release_with(net, &Origin::GitHub("o/r"), "v1.4.1", Model::Video, cache, stop, each, &known)
    }

    fn release(boot: &[u8], with_games: bool) -> FakeNet {
        let fw = testzip::firmware("1.4.1", 1);
        let games = testzip::games(1);
        let mut files = HashMap::new();
        files.insert(SUMS.to_string(), sums(&[(FIRMWARE_ZIP, &fw), (BOOT, boot), ("ipodpatcher", b"x")]));
        files.insert(FIRMWARE_ZIP.to_string(), fw);
        files.insert(BOOT.to_string(), boot.to_vec());
        if with_games {
            files.insert(SUMS_GAMES.to_string(), sums(&[(GAMES_ZIP, &games)]));
            files.insert(GAMES_ZIP.to_string(), games);
        }
        FakeNet { files, asked: RefCell::new(vec![]) }
    }

    #[test]
    fn sums_lines() {
        let h = "a".repeat(64);
        let m = parse_sums(&format!("{h}  rockbox.zip\n{h} *bootloader-ipodvideo.ipod\r\nbad line\n{}  short\n", "b".repeat(10)));
        assert_eq!(m.len(), 2);
        assert_eq!(m["rockbox.zip"], h);
        assert_eq!(m["bootloader-ipodvideo.ipod"], h);
    }

    #[test]
    fn tags() {
        for ok in ["v1.4.1", "1.4", "v1.5.0-rc1"] {
            assert!(check_tag(ok).is_ok(), "{ok}");
        }
        for bad in ["", "../x", "v1/../2", ".hidden", "a b", "v1.4.1/", "v1..4"] {
            assert!(check_tag(bad).is_err(), "{bad}");
        }
    }

    #[test]
    fn a_damaged_download_is_refused() {
        let cache = scratch("src-damaged");
        let mut net = release(TEST_BOOT, true);
        net.files.get_mut(FIRMWARE_ZIP).unwrap()[100] ^= 1;
        let stop = AtomicBool::new(false);
        let err = fetch(&net, &cache, &stop, &mut |_| {}).unwrap_err();
        assert!(matches!(&err, SourceError::Damaged(n) if n == FIRMWARE_ZIP), "{err}");
        fs::remove_dir_all(&cache).unwrap();
    }

    #[test]
    fn an_unknown_bootloader_is_refused_even_with_a_matching_sum() {
        let cache = scratch("src-boot");
        let net = release(b"a bootloader nobody knows", true);
        let stop = AtomicBool::new(false);
        let err = fetch(&net, &cache, &stop, &mut |_| {}).unwrap_err();
        assert!(matches!(err, SourceError::UnknownBootloader), "{err}");
        // and the real table alone doesn't know the test one
        let net = release(TEST_BOOT, true);
        let err = fetch_release(&net, &Origin::GitHub("o/r"), "v1.4.1", Model::Video, &cache, &stop, &mut |_| {}).unwrap_err();
        assert!(matches!(err, SourceError::UnknownBootloader), "{err}");
        fs::remove_dir_all(&cache).unwrap();
    }

    #[test]
    fn downloads_once_then_uses_the_cache() {
        let cache = scratch("src-cache");
        let net = release(TEST_BOOT, true);
        let stop = AtomicBool::new(false);
        let mut seen = Vec::new();
        let f = fetch(&net, &cache, &stop, &mut |p| seen.push(p.file.clone())).unwrap();
        assert_eq!(f.version, Some(VersionKind::Release { version: "1.4.1".into() }));
        assert_eq!(f.tag.as_deref(), Some("v1.4.1"));
        assert!(f.games.is_some() && f.bootloader.is_some());
        assert!(seen.contains(&FIRMWARE_ZIP.to_string()));
        let n = net.asked.borrow().len();
        assert_eq!(n, 5);
        // again: nothing asked
        let again = fetch(&net, &cache, &stop, &mut |_| {}).unwrap();
        assert_eq!(again, f);
        assert_eq!(net.asked.borrow().len(), n);
        // a kept file that changed is downloaded again
        let mut z = fs::read(&f.firmware).unwrap();
        z[10] ^= 1;
        fs::write(&f.firmware, z).unwrap();
        fetch(&net, &cache, &stop, &mut |_| {}).unwrap();
        assert_eq!(net.asked.borrow().len(), 2 * n);
        fs::remove_dir_all(&cache).unwrap();
    }

    #[test]
    fn a_release_without_games() {
        let cache = scratch("src-nogames");
        let net = release(TEST_BOOT, false);
        let stop = AtomicBool::new(false);
        let f = fetch(&net, &cache, &stop, &mut |_| {}).unwrap();
        assert_eq!(f.games, None);
        fs::remove_dir_all(&cache).unwrap();
    }

    #[test]
    fn stop_during_the_download() {
        let cache = scratch("src-stop");
        let net = release(TEST_BOOT, true);
        let stop = AtomicBool::new(false);
        let err = fetch(&net, &cache, &stop, &mut |p| {
            if p.file == FIRMWARE_ZIP {
                stop.store(true, Ordering::SeqCst);
            }
        })
        .unwrap_err();
        assert!(matches!(err, SourceError::Stopped));
        assert!(!cache.join("releases/v1.4.1").join(FIRMWARE_ZIP).exists());
        assert!(!cache.join("releases/v1.4.1").join(format!("{FIRMWARE_ZIP}.part")).exists());
        fs::remove_dir_all(&cache).unwrap();
    }

    #[test]
    fn folders() {
        let dir = scratch("src-folder");
        let fw = testzip::firmware("35cd89d4ffM-261110", 2);
        fs::write(dir.join(FIRMWARE_ZIP), &fw).unwrap();
        // a build folder: just rockbox.zip
        let f = from_folder_v(&dir).unwrap();
        assert_eq!(f.version, Some(VersionKind::Development { raw: "35cd89d4ffM-261110".into() }));
        assert_eq!(f.tag, None);
        assert_eq!(f.bootloader, None);
        // or the zip itself
        assert_eq!(from_folder_v(&dir.join(FIRMWARE_ZIP)).unwrap().firmware_sha256, f.firmware_sha256);
        // a release folder's sums are checked
        fs::write(dir.join(SUMS), sums(&[(FIRMWARE_ZIP, b"something else")])).unwrap();
        assert!(matches!(from_folder_v(&dir), Err(SourceError::Damaged(_))));
        fs::write(dir.join(SUMS), sums(&[(FIRMWARE_ZIP, &fw)])).unwrap();
        assert!(from_folder_v(&dir).is_ok());
        // a bootloader that isn't in the table
        fs::write(dir.join(BOOT), b"boot").unwrap();
        fs::write(dir.join(SUMS), sums(&[(FIRMWARE_ZIP, &fw), (BOOT, b"boot")])).unwrap();
        assert!(matches!(from_folder_v(&dir), Err(SourceError::UnknownBootloader)));
        fs::write(dir.join(BOOT), TEST_BOOT).unwrap();
        fs::write(dir.join(SUMS), sums(&[(FIRMWARE_ZIP, &fw), (BOOT, TEST_BOOT)])).unwrap();
        assert!(from_folder_with(&dir, Model::Video, &known).unwrap().bootloader.is_some());
        fs::remove_file(dir.join(BOOT)).unwrap();
        // games with their sums
        let g = testzip::games(2);
        fs::write(dir.join(GAMES_ZIP), &g).unwrap();
        fs::write(dir.join(SUMS_GAMES), sums(&[(GAMES_ZIP, b"other")])).unwrap();
        assert!(matches!(from_folder_v(&dir), Err(SourceError::Damaged(_))));
        fs::write(dir.join(SUMS_GAMES), sums(&[(GAMES_ZIP, &g)])).unwrap();
        assert!(from_folder_v(&dir).unwrap().games.is_some());
        // no rockbox.zip
        let empty = scratch("src-empty");
        assert!(matches!(from_folder_v(&empty), Err(SourceError::Missing(_))));
        fs::remove_dir_all(&dir).unwrap();
        fs::remove_dir_all(&empty).unwrap();
    }
    /// A test build's served folder, as scripts/make-test-release.py lays
    /// it out, over real http in this process: the latest release's answer
    /// and the files, through the real downloader
    #[cfg(all(feature = "test-release-source", feature = "net"))]
    #[test]
    fn a_served_test_release() {
        use crate::release::{self, Origin};
        use std::io::{BufRead, BufReader, Read};
        use std::net::TcpListener;

        let root = scratch("src-served");
        let tag = "v1.4.2";
        let files = root.join("releases/download").join(tag);
        fs::create_dir_all(&files).unwrap();
        let fw = testzip::firmware("cf470a2529-261116", 3);
        fs::write(files.join(FIRMWARE_ZIP), &fw).unwrap();
        fs::write(files.join(BOOT), TEST_BOOT).unwrap();
        fs::write(files.join(SUMS), sums(&[(FIRMWARE_ZIP, &fw), (BOOT, TEST_BOOT)])).unwrap();
        let answer = format!(
            r#"{{"tag_name": "{tag}", "name": "Test", "published_at": "2026-11-16T00:00:00Z", "assets": [{{"name": "rockbox.zip", "size": {}, "browser_download_url": "x"}}]}}"#,
            fw.len()
        );
        fs::write(root.join("releases/latest"), answer).unwrap();

        // a server as plain as python's http.server: GET, 200 or 404
        let listener = TcpListener::bind("127.0.0.1:0").unwrap();
        let base = format!("http://{}", listener.local_addr().unwrap());
        let served = root.clone();
        let asked = std::sync::Arc::new(std::sync::Mutex::new(Vec::<String>::new()));
        let log = asked.clone();
        std::thread::spawn(move || {
            for conn in listener.incoming() {
                let Ok(mut conn) = conn else { continue };
                let mut r = BufReader::new(conn.try_clone().unwrap());
                let mut line = String::new();
                r.read_line(&mut line).unwrap();
                loop {
                    let mut h = String::new();
                    if r.read_line(&mut h).unwrap() == 0 || h == "\r\n" {
                        break;
                    }
                }
                let path = line.split_whitespace().nth(1).unwrap_or("/").to_string();
                log.lock().unwrap().push(path.clone());
                let file = served.join(path.trim_start_matches('/'));
                let reply = match fs::File::open(&file).and_then(|mut f| {
                    let mut v = Vec::new();
                    f.read_to_end(&mut v).map(|_| v)
                }) {
                    Ok(body) if file.is_file() => {
                        let mut v = format!("HTTP/1.1 200 OK\r\nContent-Length: {}\r\nConnection: close\r\n\r\n", body.len()).into_bytes();
                        v.extend(body);
                        v
                    }
                    _ => b"HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\nConnection: close\r\n\r\n".to_vec(),
                };
                let _ = conn.write_all(&reply);
            }
        });

        let origin = Origin::Local(base);
        let cache = scratch("src-served-cache");
        let latest = release::latest(&origin, &cache.join("latest-release.json"), release::now(), &release::Http::default()).unwrap();
        assert_eq!(latest.release.tag, tag);
        assert_eq!(latest.release.version.as_deref(), Some("1.4.2"));
        assert_eq!(latest.release.download_bytes, Some(fw.len() as u64));
        let stop = AtomicBool::new(false);
        let f = fetch_release_with(&Http, &origin, tag, Model::Video, &cache, &stop, &mut |_| {}, &known).unwrap();
        assert_eq!(f.version, Some(VersionKind::Development { raw: "cf470a2529-261116".into() }));
        assert_eq!(f.firmware_sha256, crate::archive::sha256_bytes(&fw));
        assert_eq!(fs::read(&f.firmware).unwrap(), fw);
        assert!(f.games.is_none());
        let paths = asked.lock().unwrap().clone();
        assert_eq!(paths[0], "/releases/latest");
        for name in [SUMS, FIRMWARE_ZIP, BOOT, SUMS_GAMES] {
            assert!(paths.contains(&format!("/releases/download/{tag}/{name}")), "{paths:?}");
        }
        // a file damaged on the server is refused, as from GitHub
        let mut bad = fw.clone();
        bad[100] ^= 1;
        fs::write(files.join(FIRMWARE_ZIP), &bad).unwrap();
        let fresh = scratch("src-served-cache2");
        let err = fetch_release_with(&Http, &origin, tag, Model::Video, &fresh, &stop, &mut |_| {}, &known).unwrap_err();
        assert!(matches!(&err, SourceError::Damaged(n) if n == FIRMWARE_ZIP), "{err}");
        for d in [root, cache, fresh] {
            fs::remove_dir_all(d).unwrap();
        }
    }
}
