//! What earlier connects of an iPod named, kept on this computer: the
//! logs rotate within days and the iPod names a file only now and then, so
//! the report remembers a damaged song until it changes or goes
//! (report.rs decides). One small JSON file an iPod, under the app's data
//! folder, named by a hash of the iPod's serial number; an iPod whose
//! serial number can't be read has none. Nothing of it goes to the iPod or
//! anywhere else.

use super::health::How;
use std::io;
use std::path::{Path, PathBuf};

/// Each list keeps at most this many
pub const MAX_KEPT: usize = 2000;
const VERSION: u32 = 1;

/// A song a line named, as it was then
#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize, serde::Deserialize)]
pub struct Kept {
    /// from the volume's root, `/Music/A/b.mp3`, whole
    pub path: String,
    /// its size as the line said it, or as it was found when first named
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub bytes: Option<u64>,
    /// its time when first named, seconds since 1970 (a sideloaded file's)
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub mtime: Option<i64>,
    /// a song that didn't play: how
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub how: Option<How>,
    /// the date of the latest flush that named it, "YYYY-MM-DD"
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub seen: Option<String>,
}

#[derive(Debug, Clone, Default, PartialEq, Eq, serde::Serialize, serde::Deserialize)]
pub struct Memory {
    #[serde(default)]
    pub version: u32,
    /// sideloaded songs the library left out (health.log's K1 lines)
    #[serde(default)]
    pub left_out: Vec<Kept>,
    /// songs that didn't play
    #[serde(default)]
    pub not_played: Vec<Kept>,
    /// the earliest day it has from this iPod's logs
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub since: Option<String>,
    /// the firmware (rockbox-info.txt's Version) whose damaged.txt a
    /// connect has read whole: that firmware writes the list
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub lists_on: Option<String>,
}

/// The iPod's key, as the Last.fm helper's (agent/src/work.rs) with a
/// serial number. None without one (SysInfoExtended not read): a volume's
/// name, which another iPod can have and a rename changes, would leave a
/// file of no iPod's, so nothing is kept.
pub fn ipod_key(serial: Option<&str>) -> Option<String> {
    serial.filter(|s| !s.trim().is_empty()).map(|s| format!("serial:{s}"))
}

/// The file for that key: a hash, so no serial number is in a name
pub fn path_for(dir: &Path, key: &str) -> PathBuf {
    let mut h: u64 = 0xcbf2_9ce4_8422_2325;
    for &c in key.as_bytes() {
        h = (h ^ c as u64).wrapping_mul(0x0000_0100_0000_01b3);
    }
    dir.join(format!("damaged-{h:016x}.json"))
}

impl Memory {
    /// The memory in that file; an empty one for none, or for one this
    /// version can't read
    pub fn load(path: &Path) -> Memory {
        let Ok(text) = std::fs::read_to_string(path) else { return Memory::default() };
        match serde_json::from_str::<Memory>(&text) {
            Ok(m) if m.version == VERSION => m,
            _ => Memory::default(),
        }
    }

    /// Written whole, through a file of its own renamed over the old one
    pub fn save(&self, path: &Path) -> io::Result<()> {
        if let Some(dir) = path.parent() {
            std::fs::create_dir_all(dir)?;
        }
        let mut m = self.clone();
        m.version = VERSION;
        m.left_out.truncate(MAX_KEPT);
        m.not_played.truncate(MAX_KEPT);
        let tmp = path.with_extension("json.new");
        std::fs::write(&tmp, serde_json::to_vec(&m).map_err(io::Error::other)?)?;
        std::fs::rename(&tmp, path)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn kept_across_connects_and_versions() {
        let dir = std::env::temp_dir().join(format!("rw-logs-memory-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);
        let path = path_for(&dir, &ipod_key(Some("8K6290ABCDE")).unwrap());
        // the serial number isn't in the name
        assert!(!path.to_string_lossy().contains("8K6290ABCDE"));
        assert_ne!(path, path_for(&dir, &ipod_key(Some("8K6290ABCDF")).unwrap()));
        // without one, no file
        assert_eq!(ipod_key(None), None);
        assert_eq!(ipod_key(Some(" ")), None);
        assert_eq!(Memory::load(&path), Memory::default());
        let m = Memory {
            version: 0,
            left_out: vec![Kept { path: "/Music/A/b.mp3".into(), bytes: Some(5), mtime: None, how: None, seen: Some("2026-11-24".into()) }],
            not_played: vec![Kept { path: "/iPod_Control/Music/F07/CWZV.m4a".into(), bytes: None, mtime: None, how: Some(How::Before), seen: None }],
            since: Some("2026-11-24".into()),
            lists_on: Some("73831a8bd9M-261208".into()),
        };
        m.save(&path).unwrap();
        let back = Memory::load(&path);
        assert_eq!(back.left_out, m.left_out);
        assert_eq!(back.not_played, m.not_played);
        assert_eq!(back.lists_on, m.lists_on);
        assert_eq!(back.version, 1);
        // a file from before lists_on: read, without it
        std::fs::write(&path, r#"{"version":1,"left_out":[],"since":"2026-11-24"}"#).unwrap();
        assert_eq!(Memory::load(&path), Memory { version: 1, since: Some("2026-11-24".into()), ..Memory::default() });
        // another version's file, or a damaged one: none kept
        std::fs::write(&path, r#"{"version":2,"left_out":[]}"#).unwrap();
        assert_eq!(Memory::load(&path), Memory::default());
        std::fs::write(&path, "{").unwrap();
        assert_eq!(Memory::load(&path), Memory::default());
        let _ = std::fs::remove_dir_all(&dir);
    }
}
