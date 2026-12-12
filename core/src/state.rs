//! What is connected, and what is on it: the rules of the main screen.
//!
//! Discovery (per system) gives a list of candidate iPod disks. These rules
//! turn that list, and what the music volume holds, into one state.

use crate::install::{Mark, MARK};
use crate::version::{RockboxInfo, Version, VersionKind};
use crate::volume::{DirVolume, Volume};
use serde::Serialize;
use std::fs::File;
use std::io::{self, Read};
use std::path::{Path, PathBuf};

pub const ROCKBOX_INFO: &str = ".rockbox/rockbox-info.txt";

/// What RockWheel's firmware says of itself in rockbox-info.txt since 3.0,
/// as `Distribution: RockWheel`: the firmware's tools/mkinfo.pl writes the
/// line on every build, and its tools/check_rockwheel_zip.pl fails a zip
/// without it. Plain Rockbox writes no such line.
pub const DISTRIBUTION: &str = "RockWheel";

/// The file every RockWheel release before 3.0 has and plain Rockbox hasn't,
/// by which alone the app 1.1.0 and the scripts of 2.2.1 know RockWheel; the
/// firmware's zips keep it for them (tools/buildzip.pl, and
/// tools/check_rockwheel_zip.pl fails a zip of the Video, the classic or the
/// photo without it)
pub const ROCKWHEEL_MARKER: &str = ".rockbox/wps/iClassic-Square/About Backdrop.bmp";

/// Files RockWheel's firmware writes in `.rockbox` and plain Rockbox never
/// does (neither name is in Rockbox's own sources), for a RockWheel with
/// neither sign above: its marker deleted, or a build that had neither.
/// - health.log, its health log, written at every USB connection and at
///   power-off since 1.4.0 (the firmware's apps/health_log.c health_flush(),
///   from apps/misc.c system_flush());
/// - itunesdb_ids.dat, the ids of the songs of the last sync, written by the
///   import of every Finder or iTunes sync since 1.3.0 (apps/itunesdb.c,
///   ITUNESDB_IDS_FILE).
pub const ROCKWHEEL_STATE: &[&str] = &[".rockbox/health.log", ".rockbox/itunesdb_ids.dat"];

/// How a `.rockbox` is known for RockWheel's
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Sign {
    /// rockbox-info.txt says `Distribution: RockWheel`
    Info,
    /// [`ROCKWHEEL_MARKER`] is there
    Marker,
    /// Neither, but RockWheel's own files are ([`ROCKWHEEL_STATE`]): RockWheel
    /// whose marker is missing, updated in place all the same
    State,
}

/// Whether the volume's `.rockbox` is RockWheel's, and by what; none for
/// another firmware's, or for no `.rockbox`. The one rule of the main screen,
/// the install (a `.rockbox` without a sign goes aside, once the person
/// agrees), the games' state and the Last.fm agent; install.sh and
/// install.ps1 have the same one.
pub fn rockwheel_sign(vol: &dyn Volume) -> io::Result<Option<Sign>> {
    let file = |p: &str| -> io::Result<bool> {
        match vol.stat(p) {
            Ok(m) => Ok(matches!(m, Some(m) if !m.is_dir)),
            // a file where a folder of the path would be: nothing there
            Err(e) if e.kind() == io::ErrorKind::NotADirectory => Ok(false),
            Err(e) => Err(e),
        }
    };
    if file(ROCKBOX_INFO)? {
        let mut text = Vec::new();
        vol.open_read(ROCKBOX_INFO)?.take(64 * 1024).read_to_end(&mut text)?;
        if RockboxInfo::parse(&String::from_utf8_lossy(&text)).distribution.as_deref() == Some(DISTRIBUTION) {
            return Ok(Some(Sign::Info));
        }
    }
    if file(ROCKWHEEL_MARKER)? {
        return Ok(Some(Sign::Marker));
    }
    for f in ROCKWHEEL_STATE {
        if file(f)? {
            return Ok(Some(Sign::State));
        }
    }
    Ok(None)
}

/// How the iPod's music partition is formatted, as far as can be seen without
/// administrator rights
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum DiskFormat {
    /// FAT32, a "winpod"
    Fat32,
    /// HFS+, a "macpod"
    MacHfs,
    /// No volume the system mounted (Windows can't mount HFS+, so a Mac-formatted
    /// iPod looks like this there)
    NoVolume,
    /// Something else
    Other,
}

/// One disk that looks like an iPod
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct IpodDisk {
    /// `disk4` on a Mac, `PhysicalDrive2` on Windows: what the helper takes
    pub disk: String,
    pub format: DiskFormat,
    /// The music volume's name, as Finder or File Explorer shows it
    pub volume_name: Option<String>,
    /// Where the music volume is mounted: `/Volumes/IPOD`, `E:\`
    pub mount_point: Option<PathBuf>,
    /// The music volume's partition on a Mac (`disk4s2`), for the remount
    /// before the check; none on Windows
    pub partition: Option<String>,
    /// The FAT volume's serial number, on Windows (GetVolumeInformationW):
    /// the helper's write is tied to it
    pub volume_serial: Option<u32>,
    /// The whole disk, in bytes
    pub disk_bytes: Option<u64>,
    /// Free space on the music volume, in bytes
    pub free_bytes: Option<u64>,
    /// The USB product ID of the device the disk is on, when the system
    /// said and the vendor is Apple's (rw_core::model::said)
    pub usb_product: Option<u16>,
    /// A classic candidate's disk, as the system lists it (C1's inputs)
    #[serde(skip_serializing_if = "Option::is_none")]
    pub classic: Option<crate::classic::Facts>,
}

/// What the music volume holds
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Installed {
    /// No `.rockbox` folder: only the stock firmware. A first install.
    StockOnly,
    /// RockWheel, by one of its signs ([`rockwheel_sign`])
    #[serde(rename = "rockwheel")]
    RockWheel { version: Option<VersionKind>, by: Sign },
    /// A `.rockbox` folder without any of RockWheel's signs: plain Rockbox or
    /// another fork. Its folder would be kept as `.rockbox-old-<date>`, once
    /// the person agrees.
    Rockbox { version: Option<VersionKind> },
    /// rockbox-info.txt names a player RockWheel doesn't run on (neither
    /// `ipodvideo` nor `ipodcolor`). Not a refusal: only the USB product ID
    /// refuses up front (rw_core::model::usb_says), the disk check decides,
    /// and the folder would go aside as plain Rockbox's.
    OtherModel { target: String },
    /// The volume couldn't be read: on a Mac, access to removable volumes
    /// refused in Privacy & Security
    Unreadable { error: String },
    /// An install or update this installer started and didn't finish: its
    /// mark is in `.rockbox`, and still describes what is there
    Unfinished { mark: Mark, version: Option<VersionKind> },
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum IpodState {
    NoIpod,
    MoreThanOne { count: usize },
    MacFormatted { ipod: IpodDisk },
    /// An iPod whose music volume isn't there to read
    NoMusicVolume { ipod: IpodDisk },
    One { ipod: IpodDisk, installed: Installed },
}

/// The extra games' plugins, as rockbox-games.zip has had them since 1.3.
/// The app reads these before any release's files are there; a run decides
/// from the archive itself.
pub const EXTRA_GAMES: &[&str] = &[
    ".rockbox/rocks/games/2048.rock",
    ".rockbox/rocks/games/bubbles.rock",
    ".rockbox/rocks/games/clix.rock",
    ".rockbox/rocks/games/reversi.rock",
    ".rockbox/rocks/games/rockblox.rock",
    ".rockbox/rocks/games/sokoban.rock",
    ".rockbox/rocks/games/spacerocks.rock",
    ".rockbox/rocks/games/sudoku.rock",
];

/// What the iPod says about the extra games, by the scripts' rules
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum GamesFound {
    /// Any of them is there: they were added, and an update keeps them
    Added,
    /// None, and `.rockbox/no-extra-games` notes that they were declined
    Declined,
    /// Neither: nobody chose yet (a first install, or a release before 1.3)
    NotChosen,
}

impl GamesFound {
    /// The choice that keeps what the iPod has; nothing when nobody chose
    pub fn kept(self) -> Option<crate::install::GamesChoice> {
        match self {
            GamesFound::Added => Some(crate::install::GamesChoice::Add),
            GamesFound::Declined => Some(crate::install::GamesChoice::Remove),
            GamesFound::NotChosen => None,
        }
    }

    /// A run's choice: the person's, from the Options column, or else what the
    /// iPod has, so that an update keeps it; with neither, `Keep`, which adds
    /// nothing and notes nothing
    pub fn choice(self, asked: Option<crate::install::GamesChoice>) -> crate::install::GamesChoice {
        asked.or(self.kept()).unwrap_or(crate::install::GamesChoice::Keep)
    }
}

/// The games on a volume folder, read as the user; a volume that can't be
/// read says nothing about them (its state says it can't be read)
pub fn read_games(root: &Path) -> GamesFound {
    games_on(&DirVolume::new(root)).unwrap_or(GamesFound::NotChosen)
}

/// The games on a volume. A `.rockbox` that will go aside (plain Rockbox) has
/// none of RockWheel's, as `install::plan` counts them.
pub fn games_on(vol: &dyn Volume) -> std::io::Result<GamesFound> {
    let file = |p: &str| -> std::io::Result<bool> { Ok(matches!(vol.stat(p)?, Some(m) if !m.is_dir)) };
    if rockwheel_sign(vol)?.is_none() && !file(crate::install::MARK)? {
        return Ok(GamesFound::NotChosen);
    }
    for g in EXTRA_GAMES {
        if file(g)? {
            return Ok(GamesFound::Added);
        }
    }
    Ok(if file(crate::install::GAMES_DECLINED)? { GamesFound::Declined } else { GamesFound::NotChosen })
}

/// What the volume folder says, read as the user
pub fn read_installed(root: &Path) -> Installed {
    // Missing is a stock iPod; refused is not
    match std::fs::metadata(root.join(".rockbox")) {
        Ok(m) if m.is_dir() => {}
        Ok(_) => return Installed::StockOnly,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => {
            // ...unless the volume itself can't be read
            if let Err(e) = std::fs::read_dir(root) {
                return Installed::Unreadable { error: e.to_string() };
            }
            return Installed::StockOnly;
        }
        Err(e) => return Installed::Unreadable { error: e.to_string() },
    }
    let info = read_small(&root.join(ROCKBOX_INFO)).map(|t| RockboxInfo::parse(&t));
    // a sign that can't be read isn't taken for none: the folder would go aside
    let sign = match rockwheel_sign(&DirVolume::new(root)) {
        Ok(sign) => sign,
        Err(e) => return Installed::Unreadable { error: e.to_string() },
    };
    let mark = read_small(&root.join(MARK)).and_then(|t| Mark::parse(&t));
    with_mark(installed_from(info.as_ref(), sign), mark, info.as_ref())
}

/// An unfinished run's mark wins while it still describes the volume
pub fn with_mark(installed: Installed, mark: Option<Mark>, info: Option<&RockboxInfo>) -> Installed {
    let current = info.and_then(|i| i.version.as_deref());
    match mark {
        Some(mark) if mark.applies_to(current) && !matches!(installed, Installed::OtherModel { .. }) => {
            Installed::Unfinished { mark, version: current.map(VersionKind::classify) }
        }
        _ => installed,
    }
}

/// The rules, apart from the file system
pub fn installed_from(info: Option<&RockboxInfo>, sign: Option<Sign>) -> Installed {
    if let Some(target) = info.and_then(|i| i.target.as_deref()) {
        if crate::model::Model::from_target(target).is_none() {
            return Installed::OtherModel { target: target.to_string() };
        }
    }
    let version = info
        .and_then(|i| i.version.as_deref())
        .map(VersionKind::classify);
    match sign {
        Some(by) => Installed::RockWheel { version, by },
        None => Installed::Rockbox { version },
    }
}

/// The state for a list of candidates. `read` looks at a mounted volume; it is
/// called only when there is exactly one FAT32 iPod with a mount point.
pub fn decide(candidates: Vec<IpodDisk>, read: impl FnOnce(&Path) -> Installed) -> IpodState {
    let count = candidates.len();
    let mut it = candidates.into_iter();
    let ipod = match (it.next(), count) {
        (None, _) => return IpodState::NoIpod,
        (Some(ipod), 1) => ipod,
        (Some(_), n) => return IpodState::MoreThanOne { count: n },
    };
    match ipod.format {
        DiskFormat::MacHfs => IpodState::MacFormatted { ipod },
        DiskFormat::Fat32 => match ipod.mount_point.clone() {
            Some(mount) => {
                let installed = read(&mount);
                IpodState::One { ipod, installed }
            }
            None => IpodState::NoMusicVolume { ipod },
        },
        DiskFormat::NoVolume | DiskFormat::Other => IpodState::NoMusicVolume { ipod },
    }
}

/// What the main button would offer, given the latest release
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Offer {
    /// No RockWheel yet (stock, or plain Rockbox to be moved aside)
    Install { to: String },
    Update { from: String, to: String },
    UpToDate { version: String },
    /// Newer than the latest release: a pre-release given by hand
    Newer { version: String, latest: String },
    /// Not a release version: nothing offered by itself
    DevelopmentBuild { raw: String },
    /// RockWheel without a readable version
    UnknownVersion,
    /// Nothing to compare with: no latest release known
    NoRelease,
    NotSupported,
    /// The volume couldn't be read
    CantRead,
    /// "Finish the update" to the mark's version
    Finish { to: String, tag: Option<String> },
}

pub fn offer(installed: &Installed, latest: Option<&Version>) -> Offer {
    match installed {
        Installed::Unreadable { .. } => return Offer::CantRead,
        Installed::Unfinished { mark, .. } => return Offer::Finish { to: mark.to.clone(), tag: mark.tag.clone() },
        _ => {}
    }
    // A development build is said so even with no release known
    if let Installed::RockWheel { version: Some(VersionKind::Development { raw }), .. } = installed {
        return Offer::DevelopmentBuild { raw: raw.clone() };
    }
    let Some(latest) = latest else { return Offer::NoRelease };
    match installed {
        // another player's firmware on the volume: only the USB product ID
        // refuses up front (the window's), the disk check decides the rest;
        // its folder goes aside as plain Rockbox's
        Installed::StockOnly | Installed::Rockbox { .. } | Installed::OtherModel { .. } => Offer::Install { to: latest.to_string() },
        Installed::RockWheel { version: None, .. } => Offer::UnknownVersion,
        Installed::RockWheel { version: Some(kind), .. } => match kind.release() {
            None => Offer::UnknownVersion,
            Some(v) if v < *latest => Offer::Update { from: v.to_string(), to: latest.to_string() },
            Some(v) if v == *latest => Offer::UpToDate { version: v.to_string() },
            Some(v) => Offer::Newer { version: v.to_string(), latest: latest.to_string() },
        },
        Installed::Unreadable { .. } => Offer::CantRead,
        Installed::Unfinished { .. } => unreachable!("answered above"),
    }
}

/// A small text file, or None; never more than 64 KB of it
fn read_small(path: &Path) -> Option<String> {
    let file = File::open(path).ok()?;
    let mut buf = Vec::new();
    file.take(64 * 1024).read_to_end(&mut buf).ok()?;
    Some(String::from_utf8_lossy(&buf).into_owned())
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::fs;

    fn disk(name: &str, format: DiskFormat, mount: Option<&str>) -> IpodDisk {
        IpodDisk {
            disk: name.into(),
            format,
            volume_name: Some("IPOD".into()),
            mount_point: mount.map(PathBuf::from),
            partition: None,
            volume_serial: None,
            disk_bytes: Some(30_000_000_000),
            free_bytes: Some(11_400_000_000),
            usb_product: None,
            classic: None,
        }
    }

    fn never(_: &Path) -> Installed {
        panic!("the volume must not be read in this state")
    }

    #[test]
    fn none() {
        assert_eq!(decide(vec![], never), IpodState::NoIpod);
    }

    #[test]
    fn more_than_one_reads_nothing() {
        let two = vec![
            disk("disk4", DiskFormat::Fat32, Some("/Volumes/IPOD")),
            disk("disk5", DiskFormat::Fat32, Some("/Volumes/IPOD 1")),
        ];
        assert_eq!(decide(two, never), IpodState::MoreThanOne { count: 2 });
        // a Mac-formatted second one counts too
        let mixed = vec![
            disk("disk4", DiskFormat::Fat32, Some("/Volumes/IPOD")),
            disk("disk5", DiskFormat::MacHfs, Some("/Volumes/iPod")),
            disk("disk6", DiskFormat::NoVolume, None),
        ];
        assert_eq!(decide(mixed, never), IpodState::MoreThanOne { count: 3 });
    }

    #[test]
    fn mac_formatted() {
        let d = disk("disk4", DiskFormat::MacHfs, Some("/Volumes/iPod"));
        assert_eq!(decide(vec![d.clone()], never), IpodState::MacFormatted { ipod: d });
    }

    #[test]
    fn no_music_volume() {
        for d in [
            disk("disk4", DiskFormat::Fat32, None),
            disk("PhysicalDrive2", DiskFormat::NoVolume, None),
            disk("disk4", DiskFormat::Other, Some("/Volumes/X")),
        ] {
            assert_eq!(decide(vec![d.clone()], never), IpodState::NoMusicVolume { ipod: d });
        }
    }

    #[test]
    fn one_ipod_reads_its_volume() {
        let d = disk("disk4", DiskFormat::Fat32, Some("/Volumes/IPOD"));
        let state = decide(vec![d.clone()], |root| {
            assert_eq!(root, Path::new("/Volumes/IPOD"));
            Installed::StockOnly
        });
        assert_eq!(state, IpodState::One { ipod: d, installed: Installed::StockOnly });
    }

    fn info(version: &str, target: &str) -> RockboxInfo {
        RockboxInfo { version: Some(version.into()), target: Some(target.into()), distribution: None }
    }

    #[test]
    fn installed_kinds() {
        let rel = VersionKind::Release { version: "1.4.1".into() };
        let dev = VersionKind::Development { raw: "35cd89d4ffM-261110".into() };
        assert_eq!(
            installed_from(Some(&info("1.4.1", "ipodvideo")), Some(Sign::Marker)),
            Installed::RockWheel { version: Some(rel.clone()), by: Sign::Marker }
        );
        assert_eq!(
            installed_from(Some(&info("35cd89d4ffM-261110", "ipodvideo")), Some(Sign::Marker)),
            Installed::RockWheel { version: Some(dev.clone()), by: Sign::Marker }
        );
        assert_eq!(
            installed_from(Some(&info("1.4.1", "ipodvideo")), None),
            Installed::Rockbox { version: Some(rel) }
        );
        // upstream Rockbox writes its own version scheme
        assert_eq!(
            installed_from(Some(&info("4.0", "ipodvideo")), None),
            Installed::Rockbox { version: Some(VersionKind::Release { version: "4.0".into() }) }
        );
        assert_eq!(installed_from(None, Some(Sign::Info)), Installed::RockWheel { version: None, by: Sign::Info });
        assert_eq!(installed_from(None, None), Installed::Rockbox { version: None });
        assert_eq!(
            installed_from(Some(&info("1.4.1", "ipodnano2g")), Some(Sign::Marker)),
            Installed::OtherModel { target: "ipodnano2g".into() }
        );
        // the photo's, since 2.0: RockWheel or Rockbox like the Video's
        assert_eq!(
            installed_from(Some(&info("0c02f94422M-261115", "ipodcolor")), Some(Sign::Marker)),
            Installed::RockWheel { version: Some(VersionKind::classify("0c02f94422M-261115")), by: Sign::Marker }
        );
        assert_eq!(
            installed_from(Some(&info("4.0", "ipodcolor")), None),
            Installed::Rockbox { version: Some(VersionKind::Release { version: "4.0".into() }) }
        );
        // no Target line: not held against it
        let no_target = RockboxInfo { version: Some("1.3.0".into()), target: None, distribution: None };
        assert_eq!(
            installed_from(Some(&no_target), Some(Sign::State)),
            Installed::RockWheel { version: Some(VersionKind::Release { version: "1.3.0".into() }), by: Sign::State }
        );
    }

    #[test]
    fn offers() {
        let latest = Version::new(1, 4, 1);
        let rw = |v: &str| Installed::RockWheel { version: Some(VersionKind::classify(v)), by: Sign::Info };
        assert_eq!(
            offer(&rw("1.4.0"), Some(&latest)),
            Offer::Update { from: "1.4.0".into(), to: "1.4.1".into() }
        );
        assert_eq!(offer(&rw("1.4.1"), Some(&latest)), Offer::UpToDate { version: "1.4.1".into() });
        assert_eq!(
            offer(&rw("1.5"), Some(&latest)),
            Offer::Newer { version: "1.5".into(), latest: "1.4.1".into() }
        );
        assert_eq!(
            offer(&rw("35cd89d4ffM-261110"), Some(&latest)),
            Offer::DevelopmentBuild { raw: "35cd89d4ffM-261110".into() }
        );
        assert_eq!(
            offer(&rw("35cd89d4ffM-261110"), None),
            Offer::DevelopmentBuild { raw: "35cd89d4ffM-261110".into() }
        );
        assert_eq!(offer(&Installed::StockOnly, Some(&latest)), Offer::Install { to: "1.4.1".into() });
        assert_eq!(
            offer(&Installed::Rockbox { version: None }, Some(&latest)),
            Offer::Install { to: "1.4.1".into() }
        );
        assert_eq!(offer(&Installed::RockWheel { version: None, by: Sign::Marker }, Some(&latest)), Offer::UnknownVersion);
        assert_eq!(offer(&Installed::StockOnly, None), Offer::NoRelease);
        // another player's firmware on the volume isn't refused up front
        // (only the USB product ID is): the disk check decides
        assert_eq!(
            offer(&Installed::OtherModel { target: "x".into() }, Some(&latest)),
            Offer::Install { to: "1.4.1".into() }
        );
    }

    #[test]
    fn reads_a_volume_folder() {
        let root = std::env::temp_dir().join(format!("rw-core-state-{}", std::process::id()));
        let _ = fs::remove_dir_all(&root);
        fs::create_dir_all(&root).unwrap();
        assert_eq!(read_installed(&root), Installed::StockOnly);

        fs::create_dir_all(root.join(".rockbox")).unwrap();
        assert_eq!(read_installed(&root), Installed::Rockbox { version: None });

        fs::write(root.join(ROCKBOX_INFO), "Target: ipodvideo\nVersion: 1.4.0\n").unwrap();
        assert_eq!(
            read_installed(&root),
            Installed::Rockbox { version: Some(VersionKind::Release { version: "1.4.0".into() }) }
        );

        fs::create_dir_all(root.join(".rockbox/wps/iClassic-Square")).unwrap();
        fs::write(root.join(ROCKWHEEL_MARKER), b"BM").unwrap();
        assert_eq!(
            read_installed(&root),
            Installed::RockWheel { version: Some(VersionKind::Release { version: "1.4.0".into() }), by: Sign::Marker }
        );

        // an unfinished update from 1.4.0 to 1.4.1
        let mark = Mark { to: "1.4.1".into(), from: Some("1.4.0".into()), tag: Some("v1.4.1".into()), started: "x".into() };
        fs::write(root.join(MARK), mark.render()).unwrap();
        let got = read_installed(&root);
        assert!(matches!(&got, Installed::Unfinished { mark: m, .. } if m.to == "1.4.1"), "{got:?}");
        assert_eq!(
            offer(&got, Some(&Version::new(1, 4, 1))),
            Offer::Finish { to: "1.4.1".into(), tag: Some("v1.4.1".into()) }
        );
        // another tool installed 1.5 since: the mark no longer applies
        fs::write(root.join(ROCKBOX_INFO), "Target: ipodvideo\nVersion: 1.5\n").unwrap();
        assert!(matches!(read_installed(&root), Installed::RockWheel { .. }));
        fs::remove_dir_all(&root).unwrap();
    }

    /// Every way a `.rockbox` is told RockWheel's or not: the line, the old
    /// marker, RockWheel's own state only, plain Rockbox, and no `.rockbox`
    #[test]
    fn signs_of_rockwheel() {
        let root = std::env::temp_dir().join(format!("rw-core-signs-{}", std::process::id()));
        let case = |name: &str, files: &[(&str, &[u8])]| {
            let d = root.join(name);
            fs::create_dir_all(&d).unwrap();
            for (f, data) in files {
                let p = d.join(f);
                fs::create_dir_all(p.parent().unwrap()).unwrap();
                fs::write(p, data).unwrap();
            }
            (rockwheel_sign(&DirVolume::new(&d)).unwrap(), read_installed(&d), games_on(&DirVolume::new(&d)).unwrap())
        };
        let _ = fs::remove_dir_all(&root);
        let v30 = || Some(VersionKind::Release { version: "3.0.0".into() });
        let info30: &[u8] = b"Target: ipodvideo\nVersion: 3.0.0\nDistribution: RockWheel\nBinary: rockbox.ipod\n";
        let info30_plain: &[u8] = b"Target: ipodvideo\nVersion: 3.0.0\nBinary: rockbox.ipod\n";
        let declined: (&str, &[u8]) = (crate::install::GAMES_DECLINED, b"");

        // 3.0 on: the line, with the marker or without it
        let (sign, installed, games) = case("line-and-marker", &[(ROCKBOX_INFO, info30), (ROCKWHEEL_MARKER, b"BM"), declined]);
        assert_eq!(sign, Some(Sign::Info));
        assert_eq!(installed, Installed::RockWheel { version: v30(), by: Sign::Info });
        assert_eq!(games, GamesFound::Declined);
        let (sign, installed, games) = case("line", &[(ROCKBOX_INFO, info30), declined]);
        assert_eq!(sign, Some(Sign::Info));
        assert_eq!(installed, Installed::RockWheel { version: v30(), by: Sign::Info });
        assert_eq!(games, GamesFound::Declined);
        // written on Windows, or by hand: its CR and spaces don't count
        let (sign, ..) = case("line-crlf", &[(ROCKBOX_INFO, b"Target: ipodvideo\r\nDistribution :  RockWheel \r\n")]);
        assert_eq!(sign, Some(Sign::Info));
        // another fork's own name isn't RockWheel's
        let (sign, installed, _) = case("other-fork", &[(ROCKBOX_INFO, b"Target: ipodvideo\nVersion: 4.0\nDistribution: SomeFork\n")]);
        assert_eq!(sign, None);
        assert!(matches!(installed, Installed::Rockbox { .. }), "{installed:?}");

        // before 3.0, or a 3.0 zip without the line: the marker alone
        let (sign, installed, games) = case("marker", &[(ROCKBOX_INFO, info30_plain), (ROCKWHEEL_MARKER, b"BM"), declined]);
        assert_eq!(sign, Some(Sign::Marker));
        assert_eq!(installed, Installed::RockWheel { version: v30(), by: Sign::Marker });
        assert_eq!(games, GamesFound::Declined);

        // neither: RockWheel's own state, each file alone
        for f in ROCKWHEEL_STATE {
            let (sign, installed, games) = case(&format!("state-{}", f.rsplit('/').next().unwrap()), &[(ROCKBOX_INFO, info30_plain), (f, b"x"), declined]);
            assert_eq!(sign, Some(Sign::State), "{f}");
            assert_eq!(installed, Installed::RockWheel { version: v30(), by: Sign::State }, "{f}");
            assert_eq!(games, GamesFound::Declined, "{f}");
        }
        // a folder by a state file's name isn't one
        let d = root.join("state-folder");
        fs::create_dir_all(d.join(".rockbox/health.log")).unwrap();
        assert_eq!(rockwheel_sign(&DirVolume::new(&d)).unwrap(), None);

        // plain Rockbox: its own files only, which RockWheel has too
        let plain: &[(&str, &[u8])] = &[
            (ROCKBOX_INFO, b"Target: ipodvideo\nVersion: 4.0\nBinary: rockbox.ipod\n"),
            (".rockbox/config.cfg", b"theme: cabbiev2\n"),
            (".rockbox/database_0.tcd", b"TCH"),
            (".rockbox/wps/iClassic-Square/About.bmp", b"BM"),
            declined,
        ];
        let (sign, installed, games) = case("plain", plain);
        assert_eq!(sign, None);
        assert_eq!(installed, Installed::Rockbox { version: Some(VersionKind::Release { version: "4.0".into() }) });
        assert_eq!(games, GamesFound::NotChosen);

        // none: no .rockbox at all
        let (sign, installed, games) = case("none", &[("iPod_Control/Device/SysInfo", b"")]);
        assert_eq!(sign, None);
        assert_eq!(installed, Installed::StockOnly);
        assert_eq!(games, GamesFound::NotChosen);
        fs::remove_dir_all(&root).unwrap();
    }

    #[test]
    fn games_found() {
        let root = std::env::temp_dir().join(format!("rw-core-games-{}", std::process::id()));
        let _ = fs::remove_dir_all(&root);
        fs::create_dir_all(&root).unwrap();
        // stock: nobody chose
        assert_eq!(read_games(&root), GamesFound::NotChosen);
        fs::create_dir_all(root.join(".rockbox/wps/iClassic-Square")).unwrap();
        fs::write(root.join(ROCKWHEEL_MARKER), b"BM").unwrap();
        assert_eq!(read_games(&root), GamesFound::NotChosen);
        fs::write(root.join(crate::install::GAMES_DECLINED), b"").unwrap();
        assert_eq!(read_games(&root), GamesFound::Declined);
        // games there win over the note, as the scripts' `have` does
        fs::create_dir_all(root.join(".rockbox/rocks/games")).unwrap();
        fs::write(root.join(".rockbox/rocks/games/sudoku.rock"), b"x").unwrap();
        assert_eq!(read_games(&root), GamesFound::Added);
        fs::remove_file(root.join(crate::install::GAMES_DECLINED)).unwrap();
        assert_eq!(read_games(&root), GamesFound::Added);
        // a stock game of RockWheel's own isn't an extra one
        fs::remove_file(root.join(".rockbox/rocks/games/sudoku.rock")).unwrap();
        fs::write(root.join(".rockbox/rocks/games/solitaire.rock"), b"x").unwrap();
        assert_eq!(read_games(&root), GamesFound::NotChosen);
        // plain Rockbox's games go aside with its folder
        fs::write(root.join(".rockbox/rocks/games/sudoku.rock"), b"x").unwrap();
        fs::remove_file(root.join(ROCKWHEEL_MARKER)).unwrap();
        assert_eq!(read_games(&root), GamesFound::NotChosen);
        fs::remove_dir_all(&root).unwrap();
    }

    #[test]
    fn games_choice() {
        use crate::install::GamesChoice::{Add, Keep, Remove};
        // the iPod's own, when the person didn't choose
        assert_eq!(GamesFound::Added.choice(None), Add);
        assert_eq!(GamesFound::Declined.choice(None), Remove);
        assert_eq!(GamesFound::NotChosen.choice(None), Keep);
        // the person's, from the switch, over the iPod's
        assert_eq!(GamesFound::Added.choice(Some(Remove)), Remove);
        assert_eq!(GamesFound::Declined.choice(Some(Add)), Add);
        assert_eq!(GamesFound::NotChosen.choice(Some(Remove)), Remove);
    }

    #[cfg(unix)]
    #[test]
    fn an_unreadable_volume_isnt_stock() {
        use std::os::unix::fs::PermissionsExt;
        let root = std::env::temp_dir().join(format!("rw-core-locked-{}", std::process::id()));
        let _ = fs::remove_dir_all(&root);
        fs::create_dir_all(root.join("v")).unwrap();
        let v = root.join("v");
        fs::set_permissions(&v, fs::Permissions::from_mode(0o000)).unwrap();
        let got = read_installed(&v);
        fs::set_permissions(&v, fs::Permissions::from_mode(0o755)).unwrap();
        fs::remove_dir_all(&root).unwrap();
        assert!(matches!(got, Installed::Unreadable { .. }), "{got:?}");
        assert_eq!(offer(&got, Some(&Version::new(1, 4, 1))), Offer::CantRead);
    }
}
