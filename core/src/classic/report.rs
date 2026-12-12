//! The firmware's bootloader report (SPEC C4): `/.rockbox/bootloader-info.txt`,
//! written at boot by apps/bootloader_info.c from the IM3 image at the NOR's
//! boot offset. Only read here, as untrusted text: capped, line by line,
//! every field checked; anything else is `Unread`.
//!
//! ```text
//! Format: 1
//! Size: <IM3 data_sz>
//! CRC-32: <8 hex digits, or unknown>
//! Slot: <bytes>
//! Unused: <bytes>
//! Dual boot: yes|no
//! Version: <string, maybe empty>
//! ```

use super::{Boot, KnownRole};
use crate::bootloaders;
use std::path::Path;

pub const REPORT: &str = ".rockbox/bootloader-info.txt";
/// A real one is under 200 bytes
const MAX_BYTES: u64 = 4096;
const MAX_VERSION: usize = 64;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Report {
    pub size: u32,
    /// None: the firmware couldn't read the NOR
    pub crc32: Option<u32>,
    pub slot: Option<u32>,
    pub unused: Option<u32>,
    pub dual_boot: Option<bool>,
    pub version: Option<String>,
}

/// The report, if the text is one of format 1 with its size and CRC lines
pub fn parse(bytes: &[u8]) -> Option<Report> {
    let text = std::str::from_utf8(bytes).ok()?;
    let mut format = None;
    let (mut size, mut crc, mut slot, mut unused, mut dual, mut version) = (None, None, None, None, None, None);
    for line in text.lines() {
        let Some((k, v)) = line.split_once(':') else { continue };
        let v = v.trim();
        let num = || -> Option<u32> { (!v.is_empty() && v.len() <= 10 && v.bytes().all(|b| b.is_ascii_digit())).then(|| v.parse().ok()).flatten() };
        match k.trim() {
            "Format" => format = Some(v == "1"),
            "Size" => size = Some(num()?),
            "CRC-32" => {
                crc = Some(match v {
                    "unknown" => None,
                    h if h.len() == 8 && h.bytes().all(|b| b.is_ascii_hexdigit()) => Some(u32::from_str_radix(h, 16).ok()?),
                    _ => return None,
                })
            }
            "Slot" => slot = num(),
            "Unused" => unused = num(),
            "Dual boot" => {
                dual = match v {
                    "yes" => Some(true),
                    "no" => Some(false),
                    _ => None,
                }
            }
            "Version" => {
                let ok = v.len() <= MAX_VERSION && v.chars().all(|c| !c.is_control());
                version = ok.then(|| v.to_string()).filter(|v| !v.is_empty());
            }
            _ => {}
        }
    }
    if format != Some(true) {
        return None;
    }
    Some(Report { size: size?, crc32: crc?, slot, unused, dual_boot: dual, version })
}

/// What a volume's report says of the NOR
pub fn boot_of(report: Option<Option<Report>>) -> Boot {
    match report {
        None => Boot::None,
        Some(None) => Boot::Unread,
        Some(Some(Report { crc32: None, .. })) => Boot::Unread,
        Some(Some(Report { size, crc32: Some(crc), .. })) => match bootloaders::classic_by_report(size, crc) {
            Some(k) => Boot::Known { name: k.name.to_string(), role: KnownRole::from(k.role) },
            None => Boot::Unknown,
        },
    }
}

/// The report on the volume mounted at `root`, read as the user without
/// following a link: none when there is no file, `Some(None)` when there is
/// one that isn't a report
pub fn read(root: &Path) -> Option<Option<Report>> {
    let path = root.join(REPORT);
    match std::fs::symlink_metadata(&path) {
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return None,
        _ => {}
    }
    Some(crate::sysinfo::read_plain(&path, MAX_BYTES).and_then(|b| parse(&b)))
}

/// The NOR's bootloader on the volume mounted at `root`
pub fn read_boot(root: &Path) -> Boot {
    boot_of(read(root))
}

/// Whether the report names the image just sent: its size and CRC are the
/// install image's entry's
pub fn names(report: &Report, sent: &bootloaders::KnownNor) -> bool {
    report.crc32 == Some(sent.crc32) && report.size == sent.size
}

/// The DFU session's answer when the P view returns: whether the report
/// on it names the image sent, the install image's entry
pub struct Names(pub Option<&'static bootloaders::KnownNor>);

impl super::dfu::Returned for Names {
    fn names_sent(&mut self, mount: &Path) -> Option<bool> {
        let sent = self.0?;
        Some(names(&read(mount)??, sent))
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    const A_PRIME: &str = "Format: 1\nSize: 100352\nCRC-32: c85bb05c\nSlot: 131072\nUnused: 3014656\nDual boot: yes\nVersion: rw-a-prime\n";

    #[test]
    fn the_report() {
        let r = parse(A_PRIME.as_bytes()).unwrap();
        assert_eq!(r.size, 100_352);
        assert_eq!(r.crc32, Some(0xc85b_b05c));
        assert_eq!(r.dual_boot, Some(true));
        assert_eq!(r.version.as_deref(), Some("rw-a-prime"));
        assert_eq!(boot_of(Some(Some(r))), Boot::Known { name: "RockWheel bootloader A′ (2026-12-03)".into(), role: KnownRole::Kept });
        // upstream's 2017 one: replaced
        let up = parse(b"Format: 1\r\nSize: 102336\r\nCRC-32: 03CB2AEE\r\nVersion:\r\n").unwrap();
        assert_eq!(up.version, None);
        assert!(matches!(boot_of(Some(Some(up))), Boot::Known { role: KnownRole::Replaced, .. }));
        // unknown to the table
        let other = parse(b"Format: 1\nSize: 100352\nCRC-32: 00000000\n").unwrap();
        assert_eq!(boot_of(Some(Some(other))), Boot::Unknown);
        // the NOR couldn't be read
        let unread = parse(b"Format: 1\nSize: 0\nCRC-32: unknown\n").unwrap();
        assert_eq!(boot_of(Some(Some(unread))), Boot::Unread);
        assert_eq!(boot_of(None), Boot::None);
        assert_eq!(boot_of(Some(None)), Boot::Unread);
    }

    #[test]
    fn anything_else_is_no_report() {
        for bad in [
            &b""[..],
            b"Size: 100352\nCRC-32: c85bb05c\n",
            b"Format: 2\nSize: 100352\nCRC-32: c85bb05c\n",
            b"Format: 1\nCRC-32: c85bb05c\n",
            b"Format: 1\nSize: 100352\n",
            b"Format: 1\nSize: -1\nCRC-32: c85bb05c\n",
            b"Format: 1\nSize: 99999999999\nCRC-32: c85bb05c\n",
            b"Format: 1\nSize: 100352\nCRC-32: c85bb05\n",
            b"Format: 1\nSize: 100352\nCRC-32: 0xc85bb05c\n",
            b"Format: 1\nSize: 100352\nCRC-32: c85bb05g\n",
            b"Format: 1\nSize: 1 00352\nCRC-32: c85bb05c\n",
            b"\xff\xfeFormat: 1\n",
        ] {
            assert_eq!(parse(bad), None, "{:?}", String::from_utf8_lossy(bad));
        }
        // a hostile version string is dropped, not shown
        let r = parse(format!("Format: 1\nSize: 1\nCRC-32: 00000001\nVersion: {}\n", "x".repeat(200)).as_bytes()).unwrap();
        assert_eq!(r.version, None);
        let r = parse(b"Format: 1\nSize: 1\nCRC-32: 00000001\nVersion: a\x1b[2Jb\n").unwrap();
        assert_eq!(r.version, None);
    }

    #[test]
    fn on_a_volume() {
        let d = crate::testvol::scratch("c4-read");
        assert_eq!(read_boot(&d), Boot::None);
        std::fs::create_dir_all(d.join(".rockbox")).unwrap();
        std::fs::write(d.join(REPORT), A_PRIME).unwrap();
        assert!(read_boot(&d).is_ours());
        std::fs::write(d.join(REPORT), vec![b'x'; 5000]).unwrap();
        assert_eq!(read_boot(&d), Boot::Unread, "oversized");
        std::fs::remove_file(d.join(REPORT)).unwrap();
        std::fs::create_dir(d.join(REPORT)).unwrap();
        assert_eq!(read_boot(&d), Boot::Unread, "a folder");
        std::fs::remove_dir(d.join(REPORT)).unwrap();
        #[cfg(unix)]
        {
            std::fs::write(d.join("elsewhere"), A_PRIME).unwrap();
            std::os::unix::fs::symlink(d.join("elsewhere"), d.join(REPORT)).unwrap();
            assert_eq!(read_boot(&d), Boot::Unread, "a link isn't followed");
        }
        std::fs::remove_dir_all(&d).unwrap();
    }

    #[test]
    fn the_c4_crc_of_a_bootloader_file() {
        // CRC-32/MPEG-2's check value
        assert_eq!(bootloaders::nor_crc32(b"123456789"), 0x0376_e6e7);
        let mut f = vec![0u8; 8];
        f.extend_from_slice(b"abc");
        let (size, crc) = bootloaders::nor_size_crc(&f).unwrap();
        assert_eq!(size, 16);
        let mut padded = b"abc".to_vec();
        padded.resize(16, 0);
        assert_eq!(crc, bootloaders::nor_crc32(&padded));
        assert_eq!(bootloaders::nor_size_crc(&[0u8; 4]), None);
    }

    /// RW_CLASSIC_IPOD=<a bootloader-ipod6g.ipod>: its C4 numbers, as the
    /// table needs them (read only)
    #[test]
    #[ignore = "needs RW_CLASSIC_IPOD"]
    fn c4_numbers_of_a_file() {
        let p = std::env::var("RW_CLASSIC_IPOD").expect("RW_CLASSIC_IPOD");
        let b = std::fs::read(&p).unwrap();
        let (size, crc) = bootloaders::nor_size_crc(&b).unwrap();
        eprintln!("{p}: sha256 {} size {size} crc {crc:08x}", crate::archive::sha256_bytes(&b));
    }
}
