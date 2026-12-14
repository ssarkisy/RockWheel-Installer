//! Versions: what `.rockbox/rockbox-info.txt` says, and what a release tag says.

use serde::Serialize;
use std::cmp::Ordering;
use std::fmt;

/// A release version, `N.N` or `N.N.N`. `1.4` and `1.4.0` compare equal.
#[derive(Debug, Clone, Copy, Serialize)]
pub struct Version {
    pub major: u32,
    pub minor: u32,
    pub patch: u32,
    /// Whether the text had a third number, to print it back as it was
    #[serde(skip)]
    three_parts: bool,
}

impl Version {
    pub fn new(major: u32, minor: u32, patch: u32) -> Self {
        Version { major, minor, patch, three_parts: true }
    }

    /// `N.N` or `N.N.N`, digits only. Anything else (a git hash, `-rc1`, a
    /// leading `v`) is not a release version.
    pub fn parse(text: &str) -> Option<Version> {
        let parts: Vec<&str> = text.split('.').collect();
        if parts.len() != 2 && parts.len() != 3 {
            return None;
        }
        let mut nums = [0u32; 3];
        for (i, p) in parts.iter().enumerate() {
            if p.is_empty() || p.len() > 6 || !p.bytes().all(|b| b.is_ascii_digit()) {
                return None;
            }
            nums[i] = p.parse().ok()?;
        }
        Some(Version {
            major: nums[0],
            minor: nums[1],
            patch: nums[2],
            three_parts: parts.len() == 3,
        })
    }

    /// A release tag, `v1.4.1` or `1.4.1`
    pub fn parse_tag(tag: &str) -> Option<Version> {
        Version::parse(tag.strip_prefix('v').unwrap_or(tag))
    }

    fn key(&self) -> (u32, u32, u32) {
        (self.major, self.minor, self.patch)
    }
}

impl PartialEq for Version {
    fn eq(&self, other: &Self) -> bool {
        self.key() == other.key()
    }
}

impl Eq for Version {}

impl PartialOrd for Version {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Version {
    fn cmp(&self, other: &Self) -> Ordering {
        self.key().cmp(&other.key())
    }
}

impl fmt::Display for Version {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        if self.three_parts || self.patch != 0 {
            write!(f, "{}.{}.{}", self.major, self.minor, self.patch)
        } else {
            write!(f, "{}.{}", self.major, self.minor)
        }
    }
}

/// What the `Version:` line of rockbox-info.txt is
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum VersionKind {
    /// A release, `N.N[.N]`
    Release { version: String },
    /// Anything else: an ipod-native build (`35cd89d4ffM-261110`), an
    /// upstream Rockbox daily build, a fork's own scheme
    Development { raw: String },
}

impl VersionKind {
    pub fn classify(raw: &str) -> VersionKind {
        let raw = raw.trim();
        match Version::parse(raw) {
            Some(v) => VersionKind::Release { version: v.to_string() },
            None => VersionKind::Development { raw: raw.to_string() },
        }
    }

    pub fn release(&self) -> Option<Version> {
        match self {
            VersionKind::Release { version } => Version::parse(version),
            VersionKind::Development { .. } => None,
        }
    }
}

/// The lines of rockbox-info.txt that the installer uses
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct RockboxInfo {
    pub version: Option<String>,
    pub target: Option<String>,
    /// `RockWheel` on RockWheel's firmware since 3.0 (the firmware's
    /// tools/mkinfo.pl); plain Rockbox writes no such line
    pub distribution: Option<String>,
}

impl RockboxInfo {
    /// `Key: value` lines; the first of each key counts, unknown keys are skipped
    pub fn parse(text: &str) -> RockboxInfo {
        let mut info = RockboxInfo::default();
        for line in text.lines() {
            let Some((key, value)) = line.split_once(':') else { continue };
            let value = value.trim();
            if value.is_empty() {
                continue;
            }
            match key.trim() {
                "Version" if info.version.is_none() => info.version = Some(value.to_string()),
                "Target" if info.target.is_none() => info.target = Some(value.to_string()),
                "Distribution" if info.distribution.is_none() => info.distribution = Some(value.to_string()),
                _ => {}
            }
        }
        info
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn release_versions() {
        assert_eq!(Version::parse("1.4.1"), Some(Version::new(1, 4, 1)));
        assert_eq!(Version::parse("1.0").map(|v| v.to_string()), Some("1.0".into()));
        assert_eq!(Version::parse("1.4.1").map(|v| v.to_string()), Some("1.4.1".into()));
        assert_eq!(Version::parse("1.4"), Version::parse("1.4.0"));
        assert!(Version::parse("1.4.10") > Version::parse("1.4.9"));
        assert!(Version::parse("1.10") > Version::parse("1.9.9"));
        assert_eq!(Version::parse_tag("v1.4.1"), Some(Version::new(1, 4, 1)));
    }

    #[test]
    fn not_release_versions() {
        for raw in [
            "35cd89d4ffM-261110",
            "45c1eb23b9-261114",
            "1",
            "1.4.1.2",
            "v1.4.1",
            "1.4.1-rc1",
            "1..4",
            "1.4.",
            " 1.4",
            "1.4 ",
            "１.４", // full-width digits
            "",
        ] {
            assert_eq!(Version::parse(raw), None, "{raw:?}");
        }
    }

    #[test]
    fn version_kinds() {
        assert_eq!(
            VersionKind::classify("1.4.1"),
            VersionKind::Release { version: "1.4.1".into() }
        );
        assert_eq!(
            VersionKind::classify("1.0"),
            VersionKind::Release { version: "1.0".into() }
        );
        assert_eq!(
            VersionKind::classify("35cd89d4ffM-261110"),
            VersionKind::Development { raw: "35cd89d4ffM-261110".into() }
        );
        // the line's own spaces don't count against it
        assert_eq!(
            VersionKind::classify(" 1.4.1\r"),
            VersionKind::Release { version: "1.4.1".into() }
        );
    }

    #[test]
    fn rockbox_info_lines() {
        // as 1.4.1's rockbox.zip has it
        let text = "Target: ipodvideo\nTarget id: 15\nTarget define: -DIPOD_VIDEO\nMemory: 64\n\
                    CPU: arm\nManufacturer: ipod\nVersion: 1.4.1\nBinary: rockbox.ipod\n";
        let info = RockboxInfo::parse(text);
        assert_eq!(info.version.as_deref(), Some("1.4.1"));
        assert_eq!(info.target.as_deref(), Some("ipodvideo"));

        let crlf = RockboxInfo::parse("Version: 1.2.0\r\nTarget: ipodvideo\r\n");
        assert_eq!(crlf.version.as_deref(), Some("1.2.0"));
        assert_eq!(crlf.target.as_deref(), Some("ipodvideo"));

        let empty = RockboxInfo::parse("Version:\nTarget id: 15\n");
        assert_eq!(empty, RockboxInfo::default());

        // as 3.0's has it, whatever the line's place, its first one counting
        let rw = RockboxInfo::parse("Target: ipodvideo\r\nVersion: 3.0.0\r\nDistribution: RockWheel\r\nDistribution: x\n");
        assert_eq!(rw.distribution.as_deref(), Some("RockWheel"));
        assert_eq!(RockboxInfo::parse(text).distribution, None);
    }
}
