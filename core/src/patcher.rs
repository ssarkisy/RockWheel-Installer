//! What `ipodpatcher <disk> --list` prints, read with the rules of install.sh
//! and install.ps1:
//!
//! - the model is what follows `iPod model: ` up to the last ` ("…pod")`, and it
//!   must contain `Video` (the scripts' `*Video*` and `-match 'Video'`);
//! - the kind is the `winpod` or `macpod` in those quotes;
//! - a bootloader is installed when `Third-party bootloader` appears.
//!
//! The rest (sector size, partitions, images) is read from the same printf
//! formats in ipodpatcher's main.c and ipodpatcher.c, for the report only.

use serde::Serialize;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum PodKind {
    Winpod,
    Macpod,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct PartitionLine {
    pub index: u32,
    pub start_sector: u64,
    pub end_sector: u64,
    pub size_mb: String,
    pub type_name: String,
    pub type_code: u16,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct ImageLine {
    /// 1-based, as printed
    pub number: u32,
    /// `Main firmware`, `Third-party bootloader`, `RSRC`, `AUPD`, `HIBE`, `OSBK`
    pub what: String,
    pub bytes: u64,
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct PatcherList {
    /// As the scripts take it: `Video (aka 5th Generation) (64MB RAM)` when the
    /// RAM size was read
    pub model: Option<String>,
    pub kind: Option<PodKind>,
    pub is_video: bool,
    /// The iPod RockWheel runs on that `model` names: `Video`, or
    /// `Photo/Color`
    pub ipod: Option<crate::model::PatcherModel>,
    pub ram_mb: Option<u32>,
    /// `Third-party bootloader` appears. None when ipodpatcher didn't
    /// recognise the disk: then nothing is known, and "no" would be wrong
    /// (stage 0 showed "Not installed" after a refused read).
    pub has_bootloader: Option<bool>,
    /// Its size from that line, without the .ipod file's 8-byte header
    pub bootloader_bytes: Option<u64>,
    pub main_firmware_bytes: Option<u64>,
    pub sector_size: Option<u32>,
    pub partitions: Vec<PartitionLine>,
    pub images: Vec<ImageLine>,
    /// `[ERR]` lines, as printed
    pub errors: Vec<String>,
}

impl PatcherList {
    /// Recognised as an iPod at all: what the scripts require before going on
    pub fn recognised(&self) -> bool {
        self.kind.is_some()
    }
}

pub fn parse_list(text: &str) -> PatcherList {
    let mut out = PatcherList::default();
    let mut current_image: Option<u32> = None;
    for raw in text.lines() {
        let line = raw.trim_end_matches('\r');
        if out.kind.is_none() {
            if let Some((model, kind)) = model_line(line) {
                out.ram_mb = ram_mb(&model);
                out.is_video = model.contains("Video");
                out.ipod = crate::model::PatcherModel::from_patcher(&model);
                out.model = Some(model);
                out.kind = Some(kind);
            }
        }
        if line.contains("Third-party bootloader") {
            out.has_bootloader = Some(true);
        }
        if line.starts_with("[ERR]") {
            out.errors.push(line.to_string());
            continue;
        }
        if let Some(rest) = line.strip_prefix("[INFO] Sector size is ") {
            out.sector_size = rest.strip_suffix(" bytes").and_then(|n| n.trim().parse().ok());
            continue;
        }
        if let Some(p) = partition_line(line) {
            out.partitions.push(p);
            continue;
        }
        if let Some(n) = line.strip_prefix("Image ").and_then(|r| r.strip_suffix(':')) {
            current_image = n.trim().parse().ok();
            continue;
        }
        if let (Some(number), Some((what, bytes))) = (current_image, image_line(line)) {
            match what.as_str() {
                "Main firmware" => out.main_firmware_bytes = Some(bytes),
                "Third-party bootloader" => out.bootloader_bytes = Some(bytes),
                _ => {}
            }
            out.images.push(ImageLine { number, what, bytes });
        }
    }
    // Recognised: the phrase decides, as in the scripts. Not recognised:
    // unknown, whatever the text holds.
    out.has_bootloader = match (out.recognised(), out.has_bootloader) {
        (false, _) => None,
        (true, seen) => Some(seen.unwrap_or(false)),
    };
    out
}

/// `[INFO] iPod model: %s ` [`(%dMB RAM) `] `("%s")`
fn model_line(line: &str) -> Option<(String, PodKind)> {
    let start = line.find("iPod model: ")? + "iPod model: ".len();
    let rest = &line[start..];
    // the last ` ("…pod")`, as sed's greedy `.*` takes it
    let open = rest.rfind(" (\"")?;
    let inner = &rest[open + 3..];
    let close = inner.find("\")")?;
    let word = &inner[..close];
    if !word.ends_with("pod") || !word.bytes().all(|b| b.is_ascii_lowercase()) {
        return None;
    }
    let kind = match word {
        "winpod" => PodKind::Winpod,
        "macpod" => PodKind::Macpod,
        _ => return None,
    };
    Some((rest[..open].to_string(), kind))
}

fn ram_mb(model: &str) -> Option<u32> {
    let end = model.rfind("MB RAM)")?;
    let start = model[..end].rfind('(')? + 1;
    model[start..end].parse().ok()
}

/// `[INFO]    %d      %10ld    %10ld  %10.1f   %s (0x%02x)`
fn partition_line(line: &str) -> Option<PartitionLine> {
    let rest = line.strip_prefix("[INFO]")?;
    let mut words = rest.split_whitespace();
    let index = words.next()?.parse().ok()?;
    let start_sector = words.next()?.parse().ok()?;
    let end_sector = words.next()?.parse().ok()?;
    let size_mb = words.next()?;
    size_mb.parse::<f64>().ok()?;
    let tail: Vec<&str> = words.collect();
    let code_word = *tail.last()?;
    let code = code_word.strip_prefix("(0x")?.strip_suffix(')')?;
    let type_code = u16::from_str_radix(code, 16).ok()?;
    Some(PartitionLine {
        index,
        start_sector,
        end_sector,
        size_mb: size_mb.to_string(),
        type_name: tail[..tail.len() - 1].join(" "),
        type_code,
    })
}

/// `    %s - %d bytes`
fn image_line(line: &str) -> Option<(String, u64)> {
    let body = line.strip_prefix("    ")?;
    let (what, size) = body.rsplit_once(" - ")?;
    let bytes = size.strip_suffix(" bytes")?.parse().ok()?;
    Some((what.trim().to_string(), bytes))
}

#[cfg(test)]
pub(crate) mod fixtures {
    //! Built with ipodpatcher's printf formats (main.c: the banner, "Reading
    //! partition table", "Sector size", display_partinfo, "iPod model";
    //! ipodpatcher.c: list_images) and the release 1.4.1 binary's VERSION
    //! string, then checked against the patterns of install.sh and install.ps1.
    //! None of them is a capture from a real iPod.

    pub const BANNER: &str = "ipodpatcher 5.0 with v4.0 bootloaders (v1.0 for 2nd Gen Nano)\n\
        (C) Dave Chapman 2006-2009\n\
        This is free software; see the source for copying conditions.  There is NO\n\
        warranty; not even for MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.\n\n";

    /// `"[INFO] Reading partition table from %s\n"`, `"[INFO] Sector size is %d bytes\n"`
    /// and display_partinfo
    fn head(disk: &str, sector: u32, parts: &[(u64, u64, u16, &str)]) -> String {
        let mut s = format!(
            "{BANNER}[INFO] Reading partition table from {disk}\n[INFO] Sector size is {sector} bytes\n"
        );
        s += "[INFO] Part    Start Sector    End Sector   Size (MB)   Type\n";
        let per_mb = (1024.0 * 1024.0) / sector as f64;
        for (i, (start, size, code, name)) in parts.iter().enumerate() {
            // "[INFO]    %d      %10ld    %10ld  %10.1f   %s (0x%02x)\n"
            s += &format!(
                "[INFO]    {}      {:>10}    {:>10}  {:>10.1}   {} (0x{:02x})\n",
                i,
                start,
                start + size - 1,
                *size as f64 / per_mb,
                name,
                code
            );
        }
        s
    }

    /// `"[INFO] iPod model: %s "`, `"(%dMB RAM) "`, `"(\"%s\")\n"`
    fn model(name: &str, ram: Option<u32>, kind: &str) -> String {
        let mut s = format!("[INFO] iPod model: {name} ");
        if let Some(r) = ram {
            s += &format!("({r}MB RAM) ");
        }
        s + &format!("(\"{kind}\")\n")
    }

    /// list_images without -v
    fn images(list: &[&[(&str, u64)]]) -> String {
        let mut s = String::from("\nListing firmware partition contents:\n\n");
        for (i, lines) in list.iter().enumerate() {
            s += &format!("Image {}:\n", i + 1);
            for (what, bytes) in lines.iter() {
                s += &format!("    {what} - {bytes} bytes\n");
            }
        }
        s + "\n"
    }

    const VIDEO: &str = "Video (aka 5th Generation)";
    const FAT: (u16, &str) = (0x0b, "W95 FAT32");

    /// A FAT32 iPod Video with the Rockbox bootloader RockWheel installs (51 988 bytes)
    pub fn winpod_with_bootloader() -> String {
        head("/dev/disk4", 512, &[(63, 160587, 0, "Empty"), (160650, 58444470, FAT.0, FAT.1)])
            + &model(VIDEO, Some(64), "winpod")
            + &images(&[
                &[("Main firmware", 6406144), ("Third-party bootloader", 51988)],
                &[("RSRC", 2015232)],
                &[("AUPD", 1067008)],
                &[("HIBE", 1376256)],
            ])
    }

    /// The stock firmware only, on Windows: 2048-byte sectors, CRLF from a
    /// file cmd.exe wrote, and no RAM size
    pub fn winpod_stock() -> String {
        let text = head("\\\\.\\PhysicalDrive2", 2048, &[(4, 20076, 0, "Empty"), (20080, 19505888, 0x0c, "W95 FAT32 (LBA)")])
            + &model(VIDEO, None, "winpod")
            + &images(&[&[("Main firmware", 6406144)], &[("RSRC", 2015232)]]);
        text.replace('\n', "\r\n")
    }

    /// Mac-formatted: the partition type prints as 0xffff, and a warning
    /// with "winpod" in quotes follows the model line
    pub fn macpod() -> String {
        head("/dev/disk4", 512, &[(4, 20076, 0, "Empty"), (20080, 19505888, 0xffff, "HFS/HFS+")])
            + &model(VIDEO, Some(64), "macpod")
            + "[INFO] ************************************************************************\n\
               [INFO] *** WARNING FOR ROCKBOX USERS\n\
               [INFO] *** You must convert this iPod to FAT32 format (aka a \"winpod\")\n\
               [INFO] *** if you want to run Rockbox.  Rockbox WILL NOT work on this iPod.\n\
               [INFO] *** See http://www.rockbox.org/wiki/IpodConversionToFAT32\n\
               [INFO] ************************************************************************\n"
            + &images(&[&[("Main firmware", 6406144)]])
    }

    pub fn nano() -> String {
        head("/dev/disk4", 512, &[(63, 20000, 0, "Empty"), (20063, 3900000, FAT.0, FAT.1)])
            + &model("1st Generation Nano", None, "winpod")
            + &images(&[&[("Main firmware", 3000000)]])
    }

    /// Not an iPod: read_partinfo's refusal
    pub fn not_an_ipod() -> String {
        format!(
            "{BANNER}[INFO] Reading partition table from /dev/disk4\n\
             [INFO] Sector size is 512 bytes\n\
             [ERR]  Partition layout is not an iPod\n"
        )
    }

    /// Not root: ipod_open's perror
    pub fn denied() -> String {
        format!("{BANNER}/dev/disk4: Permission denied\n")
    }
}

#[cfg(test)]
mod tests {
    use super::fixtures::*;
    use super::*;

    #[test]
    fn rockwheel_bootloader() {
        let l = parse_list(&winpod_with_bootloader());
        assert_eq!(l.model.as_deref(), Some("Video (aka 5th Generation) (64MB RAM)"));
        assert_eq!(l.kind, Some(PodKind::Winpod));
        assert!(l.is_video);
        assert!(l.recognised());
        assert_eq!(l.ram_mb, Some(64));
        assert_eq!(l.has_bootloader, Some(true));
        assert_eq!(l.bootloader_bytes, Some(51988));
        assert_eq!(l.main_firmware_bytes, Some(6406144));
        assert_eq!(l.sector_size, Some(512));
        assert_eq!(l.partitions.len(), 2);
        assert_eq!(l.partitions[0].type_code, 0);
        assert_eq!(l.partitions[0].type_name, "Empty");
        assert_eq!(l.partitions[1].type_name, "W95 FAT32");
        assert_eq!(l.partitions[1].start_sector, 160650);
        assert_eq!(l.images.len(), 5);
        assert_eq!(l.images[4], ImageLine { number: 4, what: "HIBE".into(), bytes: 1376256 });
        assert!(l.errors.is_empty());
    }

    #[test]
    fn stock_with_crlf_and_2048_sectors() {
        let l = parse_list(&winpod_stock());
        assert_eq!(l.model.as_deref(), Some("Video (aka 5th Generation)"));
        assert_eq!(l.kind, Some(PodKind::Winpod));
        assert!(l.is_video);
        assert_eq!(l.ram_mb, None);
        assert_eq!(l.has_bootloader, Some(false));
        assert_eq!(l.bootloader_bytes, None);
        assert_eq!(l.sector_size, Some(2048));
        assert_eq!(l.partitions[1].type_name, "W95 FAT32 (LBA)");
        assert_eq!(l.partitions[1].type_code, 0x0c);
    }

    #[test]
    fn mac_formatted() {
        let l = parse_list(&macpod());
        assert_eq!(l.kind, Some(PodKind::Macpod));
        assert!(l.is_video);
        assert_eq!(l.partitions[1].type_code, 0xffff);
        assert_eq!(l.partitions[1].type_name, "HFS/HFS+");
        // the warning's "winpod" in quotes is not the model line
        assert_eq!(l.model.as_deref(), Some("Video (aka 5th Generation) (64MB RAM)"));
    }

    /// The owner's photo with upstream's v4.0, as the bundled ipodpatcher
    /// (RockWheel-1.4.1) listed it on 2026-11-15: it knows the photo
    #[test]
    fn the_owners_photo() {
        let text = "ipodpatcher RockWheel-1.4.1\n\
            (C) Dave Chapman 2006-2009\n\
            This is free software; see the source for copying conditions.  There is NO\n\
            warranty; not even for MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.\n\
            \n\
            [INFO] Reading partition table from /dev/disk4\n\
            [INFO] Sector size is 512 bytes\n\
            [INFO] Read XML info (5209 bytes)\n\
            [INFO] Part    Start Sector    End Sector   Size (MB)   Type\n\
            [INFO]    0              63         80324        39.2   Empty (0x00)\n\
            [INFO]    1           80325      58605119     28576.6   W95 FAT32 (0x0b)\n\
            [INFO] iPod model: Photo/Color (\"winpod\")\n\
            \n\
            Listing firmware partition contents:\n\
            \n\
            Image 1:\n\
            \x20   Main firmware - 5387776 bytes\n\
            \x20   Third-party bootloader - 49988 bytes\n\
            Image 2:\n\
            \x20   AUPD - 1109716 bytes\n";
        let l = parse_list(text);
        assert_eq!(l.model.as_deref(), Some("Photo/Color"));
        assert_eq!(l.kind, Some(PodKind::Winpod));
        assert_eq!(l.ipod, Some(crate::model::PatcherModel::Photo));
        assert!(!l.is_video);
        assert_eq!(l.ram_mb, None);
        assert_eq!(l.has_bootloader, Some(true));
        assert_eq!(l.bootloader_bytes, Some(49_988));
        assert_eq!(l.main_firmware_bytes, Some(5_387_776));
        assert_eq!(l.partitions[0].end_sector, 80_324);
        assert_eq!(l.images.len(), 3);
    }

    #[test]
    fn other_model() {
        let l = parse_list(&nano());
        assert!(l.recognised());
        assert!(!l.is_video);
        assert_eq!(l.ipod, None);
        assert_eq!(l.model.as_deref(), Some("1st Generation Nano"));
    }

    #[test]
    fn refusals() {
        let l = parse_list(&not_an_ipod());
        assert!(!l.recognised());
        assert_eq!(l.errors, vec!["[ERR]  Partition layout is not an iPod".to_string()]);
        let d = parse_list(&denied());
        assert!(!d.recognised());
        assert_eq!(d.has_bootloader, None, "a refused read knows nothing of the bootloader");
        assert_eq!(l.has_bootloader, None);
        assert!(parse_list("").model.is_none());
    }

    #[test]
    fn bootloader_word_anywhere_counts() {
        // the scripts match the phrase anywhere in the output, as here
        let l = parse_list("[INFO] iPod model: Video (aka 5th Generation) (\"winpod\")\nThird-party bootloader\n");
        assert_eq!(l.has_bootloader, Some(true));
        assert_eq!(l.bootloader_bytes, None);
    }

    #[test]
    fn model_line_edges() {
        assert_eq!(model_line("[INFO] iPod model: Video (\"pod\")").map(|m| m.1), None);
        assert_eq!(model_line("[INFO] iPod model: Video (\"WINPOD\")"), None);
        assert_eq!(model_line("[INFO] iPod model: Video winpod"), None);
    }
}
