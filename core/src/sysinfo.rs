//! Which iPod a volume belongs to, from the description the iPod's software
//! keeps on it: `iPod_Control/Device/SysInfoExtended`, an XML property list.
//! Read as the user, without opening the disk, for the device card's drawing
//! only: nothing else depends on it.
//!
//! - `FamilyID` 6 is the Video (5G and 5.5G), and 5 the Photo/Color: both are
//!   read from real descriptions (RockWheel's `ipod_sysinfo_5g.h`, made from a
//!   5G's, and a Photo's captured for the Photo port).
//! - The classic (6G, 6.5G, 7G) is `FamilyID` 11, or a serial number ending in
//!   one of its model codes, as libgpod's tables give them. Neither has been
//!   seen on a classic here yet.
//! - Any other `FamilyID` is another iPod (a nano, a mini, a shuffle):
//!   Apple's description of the device names no Video or photo by another.
//!
//! A missing, oversized, malformed or too deeply nested file says nothing.
//! The plist reader expands no entities beyond XML's own. The file is read
//! as a stream of events, not built into a tree: dropping a deeply nested
//! `plist::Value` recurses, and a crafted file of nested arrays under the
//! size cap overflowed the stack and aborted the app.

use serde::Serialize;
use std::io::Read;
use std::path::Path;

pub const SYSINFO_EXTENDED: &str = "iPod_Control/Device/SysInfoExtended";
/// A real one is 10 to 40 KB
pub const MAX_BYTES: u64 = 1 << 20;
/// Arrays and dictionaries within each other: a 5G's description goes 5
/// deep, a Photo's 4
pub const MAX_DEPTH: usize = 16;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Family {
    Photo,
    Video,
    Classic,
    /// Another iPod's `FamilyID`
    Other,
}

/// The last three characters of a classic's serial number (libgpod's table):
/// the 6G's 80 and 160 GB, the 6.5G's 120 GB and the 7G's 160 GB, each in
/// silver and in black
const CLASSIC_SERIAL_ENDINGS: &[&str] = &["Y5N", "YMV", "YMU", "YMX", "2C5", "2C7", "9ZS", "9ZU"];

/// The family a description names, if it names one. The whole file must
/// be a well-formed plist whose root is a dictionary; only that
/// dictionary's own `FamilyID` and `SerialNumber` are taken (the last of
/// each, as a dictionary keeps a repeated key's last value).
pub fn family_from(bytes: &[u8]) -> Option<Family> {
    let Top { family, serial, .. } = top_level(bytes)?;
    match family {
        Some(5) => return Some(Family::Photo),
        Some(6) => return Some(Family::Video),
        Some(11) => return Some(Family::Classic),
        Some(_) => return Some(Family::Other),
        None => {}
    }
    let serial = serial?;
    let tail = serial.get(serial.len().checked_sub(3)?..)?;
    CLASSIC_SERIAL_ENDINGS.contains(&tail.to_ascii_uppercase().as_str()).then_some(Family::Classic)
}

/// An open array, or a dictionary with whether its next event is a key
enum Open {
    Array,
    Dict { want_key: bool },
}

/// What the root dictionary says, each key's last value of its own type
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct Top {
    pub family: Option<u64>,
    pub serial: Option<String>,
    pub updater_family: Option<u64>,
    /// `VisibleBuildID`: a string on the classic ("2.0.1"), an integer on
    /// older iPods
    pub visible_build: Option<Build>,
    pub firewire_guid: Option<String>,
    /// `VolumeFormat`: "FAT32", or "HFSPLUS" for a Mac-formatted disk
    pub volume_format: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Build {
    Text(String),
    Number(u64),
}

/// The root dictionary's keys above, read event by event with the nesting
/// counted; None for anything that isn't one plist with a dictionary at its
/// root, nested at most MAX_DEPTH deep
pub fn top_level(bytes: &[u8]) -> Option<Top> {
    use plist::stream::{Event, XmlReader};
    #[derive(Clone, Copy)]
    enum Key {
        Family,
        Serial,
        Updater,
        Build,
        Guid,
        Format,
        Other,
    }
    let mut stack: Vec<Open> = Vec::with_capacity(MAX_DEPTH);
    let mut rooted = false;
    let mut key = Key::Other;
    let mut top = Top::default();
    for event in XmlReader::new(bytes) {
        let event = event.ok()?;
        if let Event::EndCollection = event {
            // a dictionary can't end between a key and its value
            if let Open::Dict { want_key: false } = stack.pop()? {
                return None;
            }
            continue;
        }
        let depth = stack.len();
        match stack.last_mut() {
            None if rooted => return None, // a second root
            None => {
                if !matches!(event, Event::StartDictionary(_)) {
                    return None;
                }
                rooted = true;
            }
            Some(Open::Dict { want_key: want @ true }) => {
                let Event::String(k) = &event else { return None };
                *want = false;
                if depth == 1 {
                    key = match k.as_ref() {
                        "FamilyID" => Key::Family,
                        "SerialNumber" => Key::Serial,
                        "UpdaterFamilyID" => Key::Updater,
                        "VisibleBuildID" => Key::Build,
                        "FireWireGUID" => Key::Guid,
                        "VolumeFormat" => Key::Format,
                        _ => Key::Other,
                    };
                }
                continue;
            }
            Some(Open::Dict { want_key }) => {
                *want_key = true;
                if depth == 1 {
                    let int = || if let Event::Integer(i) = &event { i.as_unsigned() } else { None };
                    let text = || if let Event::String(s) = &event { Some(s.to_string()) } else { None };
                    match key {
                        Key::Family => top.family = int(),
                        Key::Serial => top.serial = text(),
                        Key::Updater => top.updater_family = int(),
                        Key::Build => top.visible_build = text().map(Build::Text).or_else(|| int().map(Build::Number)),
                        Key::Guid => top.firewire_guid = text(),
                        Key::Format => top.volume_format = text(),
                        Key::Other => {}
                    }
                }
            }
            Some(Open::Array) => {}
        }
        match event {
            Event::StartArray(_) => stack.push(Open::Array),
            Event::StartDictionary(_) => stack.push(Open::Dict { want_key: true }),
            _ => {}
        }
        if stack.len() > MAX_DEPTH {
            return None;
        }
    }
    (rooted && stack.is_empty()).then_some(top)
}

/// The file at `path` if it is a plain file of at most `max` bytes, opened
/// without following a link in its last part and without waiting on a FIFO
/// put in its place: its descriptor is what's checked, so nothing can be
/// swapped in between the check and the read
pub(crate) fn read_plain(path: &Path, max: u64) -> Option<Vec<u8>> {
    let f = open_plain(path)?;
    if f.metadata().ok()?.len() > max {
        return None;
    }
    let mut bytes = Vec::new();
    f.take(max + 1).read_to_end(&mut bytes).ok()?;
    (bytes.len() as u64 <= max).then_some(bytes)
}

/// `path` opened for reading if it is a plain file (see read_plain)
pub(crate) fn open_plain(path: &Path) -> Option<std::fs::File> {
    open_file(path).ok().flatten()
}

/// open_plain, with why it couldn't open: None for something opened that
/// isn't a plain file. A link is an error (O_NOFOLLOW's ELOOP) on Unix.
pub(crate) fn open_file(path: &Path) -> std::io::Result<Option<std::fs::File>> {
    let mut o = std::fs::OpenOptions::new();
    o.read(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        o.custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK);
    }
    let f = o.open(path)?;
    Ok(f.metadata()?.is_file().then_some(f))
}

/// The family of the iPod whose music volume is mounted at `root`
pub fn read_family(root: &Path) -> Option<Family> {
    family_from(&read_plain(&root.join(SYSINFO_EXTENDED), MAX_BYTES)?)
}

/// The iPod's serial number from its description (the root dictionary's
/// own `SerialNumber`), when it has a plain one: letters and digits, at
/// most 32. The Last.fm helper names the iPod's archive folder by it.
pub fn serial_from(bytes: &[u8]) -> Option<String> {
    let serial = top_level(bytes)?.serial?;
    let plain = !serial.is_empty() && serial.len() <= 32 && serial.bytes().all(|b| b.is_ascii_alphanumeric());
    plain.then_some(serial)
}

/// The serial number of the iPod whose music volume is mounted at `root`
pub fn read_serial(root: &Path) -> Option<String> {
    serial_from(&read_plain(&root.join(SYSINFO_EXTENDED), MAX_BYTES)?)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn plist(body: &str) -> Vec<u8> {
        format!(
            "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE plist PUBLIC \"-//Apple//DTD PLIST 1.0//EN\" \
             \"http://www.apple.com/DTDs/PropertyList-1.0.dtd\">\n<plist version=\"1.0\">\n<dict>\n{body}\n</dict>\n</plist>\n"
        )
        .into_bytes()
    }

    #[test]
    fn serials() {
        let p = |s: &str| plist(&format!("<key>FamilyID</key><integer>6</integer><key>SerialNumber</key><string>{s}</string>"));
        assert_eq!(serial_from(&p("8K6290ABCDE")).as_deref(), Some("8K6290ABCDE"));
        // nothing that couldn't be a folder's name, nor an empty or overlong one
        for bad in ["../x", "a b", "", &"A".repeat(33), "8K6\\x"] {
            assert_eq!(serial_from(&p(bad)), None, "{bad}");
        }
        assert_eq!(serial_from(&plist("<key>FamilyID</key><integer>6</integer>")), None);
        assert_eq!(serial_from(b"not a plist"), None);
    }

    #[test]
    fn the_volume_s_format() {
        let of = |b: &str| top_level(&plist(b)).unwrap().volume_format;
        assert_eq!(of("<key>VolumeFormat</key><string>HFSPLUS</string>").as_deref(), Some("HFSPLUS"));
        assert_eq!(of("<key>VolumeInformation</key><dict><key>VolumeFormat</key><string>FAT32</string></dict>"), None);
        assert_eq!(of("<key>VolumeFormat</key><true/>"), None);
    }

    #[test]
    fn families() {
        // the keys as a 5G's and a Photo's descriptions have them
        let video = plist("<key>BuildID</key><string>6.3</string><key>FamilyID</key><integer>6</integer>\
            <key>SerialNumber</key><string>8K6290ABCDE</string><key>UpdaterFamilyID</key><integer>25</integer>");
        assert_eq!(family_from(&video), Some(Family::Video));
        let photo = plist("<key>FamilyID</key><integer>5</integer><key>SerialNumber</key><string>8K6290XXSAY</string>");
        assert_eq!(family_from(&photo), Some(Family::Photo));
        let classic = plist("<key>FamilyID</key><integer>11</integer>");
        assert_eq!(family_from(&classic), Some(Family::Classic));
        // a classic by its serial alone, any case
        for s in ["8J842XYZ2C7", "abcdefgh9zs"] {
            let p = plist(&format!("<key>SerialNumber</key><string>{s}</string>"));
            assert_eq!(family_from(&p), Some(Family::Classic), "{s}");
        }
        // another family is another iPod's (12: the nano 3rd generation's),
        // even with a classic's serial; other serials name nothing
        assert_eq!(family_from(&plist("<key>FamilyID</key><integer>12</integer><key>SerialNumber</key><string>X1</string>")), Some(Family::Other));
        assert_eq!(family_from(&plist("<key>FamilyID</key><integer>4</integer><key>SerialNumber</key><string>X2C7</string>")), Some(Family::Other));
        assert_eq!(family_from(&plist("<key>SerialNumber</key><string>8K6290ABCDE</string>")), None);
        assert_eq!(family_from(&plist("<key>FamilyID</key><string>6</string>")), None);
        assert_eq!(family_from(&plist("")), None);
    }

    #[test]
    fn broken_or_hostile_descriptions_say_nothing() {
        assert_eq!(family_from(b""), None);
        assert_eq!(family_from(b"not a plist"), None);
        assert_eq!(family_from(b"<plist version=\"1.0\"><array><integer>6</integer></array></plist>"), None);
        // an external entity is never fetched or expanded
        let xxe = b"<?xml version=\"1.0\"?><!DOCTYPE plist [<!ENTITY x SYSTEM \"file:///etc/passwd\">]>\
            <plist version=\"1.0\"><dict><key>SerialNumber</key><string>&x;</string></dict></plist>";
        assert_eq!(family_from(xxe), None);
        // a binary plist isn't what the iPod writes
        assert_eq!(family_from(b"bplist00\xd1\x01\x02"), None);
    }

    /// `<array>` nested `depth` deep, as the review's probe made it
    fn nested(depth: usize) -> Vec<u8> {
        let mut s = String::from("<plist version=\"1.0\">");
        s.push_str(&"<array>".repeat(depth));
        s.push_str(&"</array>".repeat(depth));
        s.push_str("</plist>");
        s.into_bytes()
    }

    #[test]
    fn deep_nesting_is_refused_on_a_small_stack() {
        // the review's probe: arrays nested to fill the cap, on a thread with
        // the 2 MiB stack of tokio's blocking pool. Building and dropping a
        // plist::Value aborted the whole process here.
        let depth = (MAX_BYTES as usize - 40) / 15;
        let bytes = nested(depth);
        assert!(bytes.len() as u64 <= MAX_BYTES);
        let mut dict = String::from("<plist version=\"1.0\"><dict><key>FamilyID</key><integer>6</integer><key>x</key>");
        let deep = (MAX_BYTES as usize - 200) / 30;
        dict.push_str(&"<dict><key>k</key>".repeat(deep));
        dict.push_str("<true/>");
        dict.push_str(&"</dict>".repeat(deep));
        dict.push_str("</dict></plist>");
        assert!(dict.len() as u64 <= MAX_BYTES);
        let h = std::thread::Builder::new()
            .stack_size(2 << 20)
            .spawn(move || (family_from(&bytes), family_from(dict.as_bytes())))
            .unwrap();
        assert_eq!(h.join().unwrap(), (None, None));
    }

    #[test]
    fn nesting_up_to_the_limit_is_read() {
        let at = |levels: usize| {
            // the root dictionary is the first level
            let inner = levels - 1;
            plist(&format!(
                "<key>Deep</key>{}<true/>{}<key>FamilyID</key><integer>6</integer>",
                "<array>".repeat(inner),
                "</array>".repeat(inner)
            ))
        };
        assert_eq!(family_from(&at(MAX_DEPTH)), Some(Family::Video));
        assert_eq!(family_from(&at(MAX_DEPTH + 1)), None);
    }

    #[test]
    fn only_the_root_dictionary_counts() {
        // a FamilyID or a serial inside another dictionary or a list is not the iPod's
        let inner = plist("<key>Inner</key><dict><key>FamilyID</key><integer>6</integer></dict>");
        assert_eq!(family_from(&inner), None);
        let listed = plist("<key>List</key><array><string>SerialNumber</string><string>X2C7</string></array>");
        assert_eq!(family_from(&listed), None);
        // a key repeated: its last value, as a dictionary keeps it
        let twice = plist("<key>FamilyID</key><integer>6</integer><key>FamilyID</key><integer>5</integer>");
        assert_eq!(family_from(&twice), Some(Family::Photo));
        let then_text = plist("<key>FamilyID</key><integer>6</integer><key>FamilyID</key><string>6</string>");
        assert_eq!(family_from(&then_text), None);
        // a collection as the value
        assert_eq!(family_from(&plist("<key>FamilyID</key><array><integer>6</integer></array>")), None);
    }

    #[test]
    fn a_malformed_plist_says_nothing() {
        let good = "<key>FamilyID</key><integer>6</integer>";
        assert_eq!(family_from(&plist(good)), Some(Family::Video));
        for bad in [
            // a key without its value
            format!("{good}<key>Lonely</key>"),
            // a value where a key goes
            format!("{good}<integer>1</integer>"),
            // unbalanced
            format!("{good}<array>"),
            format!("{good}</array>"),
            // an element the plist format doesn't have
            format!("{good}<key>x</key><blob>1</blob>"),
            // a broken value further on
            format!("{good}<key>x</key><integer>one</integer>"),
        ] {
            assert_eq!(family_from(&plist(&bad)), None, "{bad}");
        }
        // two roots
        let mut two = plist(good);
        two.extend_from_slice(b"<plist version=\"1.0\"><dict></dict></plist>");
        assert_eq!(family_from(&two), None);
        // a document cut short
        let whole = plist(good);
        assert_eq!(family_from(&whole[..whole.len() - 20]), None);
    }

    #[test]
    fn reads_the_volume() {
        let root = std::env::temp_dir().join(format!("rw-core-sysinfo-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&root);
        std::fs::create_dir_all(root.join("iPod_Control/Device")).unwrap();
        assert_eq!(read_family(&root), None, "missing");
        let file = root.join(SYSINFO_EXTENDED);
        std::fs::write(&file, plist("<key>FamilyID</key><integer>11</integer>")).unwrap();
        assert_eq!(read_family(&root), Some(Family::Classic));
        // too large: not read
        let mut big = plist("<key>FamilyID</key><integer>11</integer>");
        big.resize(MAX_BYTES as usize + 1, b' ');
        std::fs::write(&file, big).unwrap();
        assert_eq!(read_family(&root), None);
        // a folder in its place
        std::fs::remove_file(&file).unwrap();
        std::fs::create_dir(&file).unwrap();
        assert_eq!(read_family(&root), None);
        std::fs::remove_dir(&file).unwrap();
        #[cfg(unix)]
        {
            // a link to a real description isn't followed
            let real = root.join("real.plist");
            std::fs::write(&real, plist("<key>FamilyID</key><integer>11</integer>")).unwrap();
            std::os::unix::fs::symlink(&real, &file).unwrap();
            assert_eq!(read_family(&root), None, "a link");
            std::fs::remove_file(&file).unwrap();
            // a FIFO is neither waited on nor read
            let c = std::ffi::CString::new(file.as_os_str().as_encoded_bytes()).unwrap();
            // SAFETY: a NUL-terminated path
            assert_eq!(unsafe { libc::mkfifo(c.as_ptr(), 0o600) }, 0);
            assert_eq!(read_family(&root), None, "a FIFO");
        }
        std::fs::remove_dir_all(&root).unwrap();
    }
}
