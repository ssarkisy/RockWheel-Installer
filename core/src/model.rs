//! The iPods RockWheel runs on: the iPod Video (5th and 5.5th generation),
//! since 2.0 the iPod photo (4th generation with a colour screen, the iPod
//! color), and since 3.0 the iPod classic. Everything that differs between
//! them is here: the target the firmware names, the model number in the
//! firmware partition, the `.ipod` file's header, the release's file names,
//! and how a volume tells which one it is.

use crate::sysinfo::Family;
use serde::{Deserialize, Serialize};
use std::path::Path;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Model {
    Video,
    Photo,
    /// The iPod classic (6th, 6.5th and 7th generation): its bootloader goes
    /// into the NOR by DFU, never through the disk
    Classic,
}

/// The iPods whose bootloader ipodpatcher's steps write into the disk's
/// firmware partition. Only these reach ipodpatcher, bootwrite, diskinfo and
/// the APM conversion: a classic can't be passed to them.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum PatcherModel {
    Video,
    Photo,
}

/// How an iPod's bootloader goes on
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum BootPath {
    Patcher(PatcherModel),
    Dfu,
}

impl Model {
    pub const ALL: [Model; 3] = [Model::Video, Model::Photo, Model::Classic];

    /// The target rockbox-info.txt names (tools/configure's)
    pub fn target(self) -> &'static str {
        match self {
            Model::Video => "ipodvideo",
            Model::Photo => "ipodcolor",
            Model::Classic => "ipod6g",
        }
    }

    pub fn from_target(t: &str) -> Option<Model> {
        Model::ALL.into_iter().find(|m| m.target() == t)
    }

    pub fn patcher(self) -> Option<PatcherModel> {
        match self {
            Model::Video => Some(PatcherModel::Video),
            Model::Photo => Some(PatcherModel::Photo),
            Model::Classic => None,
        }
    }

    pub fn boot_path(self) -> BootPath {
        match self.patcher() {
            Some(p) => BootPath::Patcher(p),
            None => BootPath::Dfu,
        }
    }

    /// The release's firmware archive. The Video's keeps its old name, which
    /// older installers and install.sh take.
    pub fn firmware_zip(self) -> &'static str {
        match self {
            Model::Video => "rockbox.zip",
            Model::Photo => "rockbox-ipodcolor.zip",
            Model::Classic => "rockbox-ipod6g.zip",
        }
    }

    /// The release's bootloader file: the `.ipod` ipodpatcher writes, or the
    /// classic's DFU image that installs it into the NOR
    pub fn bootloader_file(self) -> &'static str {
        match self {
            Model::Video => "bootloader-ipodvideo.ipod",
            Model::Photo => "bootloader-ipodcolor.ipod",
            Model::Classic => "bootloader-ipod6g-install.dfu",
        }
    }

    /// The release's DFU image that takes the bootloader out of the NOR
    pub fn uninstall_file(self) -> Option<&'static str> {
        match self {
            Model::Classic => Some("bootloader-ipod6g-uninstall.dfu"),
            _ => None,
        }
    }

    /// The release's extra games, listed in SHA256SUMS-games
    pub fn games_zip(self) -> &'static str {
        match self {
            Model::Video => "rockbox-games.zip",
            Model::Photo => "rockbox-games-ipodcolor.zip",
            Model::Classic => "rockbox-games-ipod6g.zip",
        }
    }

    pub fn from_family(f: Family) -> Option<Model> {
        match f {
            Family::Video => Some(Model::Video),
            Family::Photo => Some(Model::Photo),
            Family::Classic => Some(Model::Classic),
            Family::Other => None,
        }
    }

    /// The iPod's USB product ID (Apple's vendor ID, 0x05ac): RockWheel's
    /// firmware and Apple's both give the same one
    /// (firmware/export/config: USB_PRODUCT_ID)
    pub fn usb_product(self) -> u16 {
        match self {
            Model::Video => 0x1209,
            Model::Photo => 0x1204,
            Model::Classic => 0x1261,
        }
    }

    pub fn from_usb(product: u16) -> Option<Model> {
        Model::ALL.into_iter().find(|m| m.usb_product() == product)
    }
}

impl PatcherModel {
    pub const ALL: [PatcherModel; 2] = [PatcherModel::Video, PatcherModel::Photo];

    pub fn model(self) -> Model {
        match self {
            PatcherModel::Video => Model::Video,
            PatcherModel::Photo => Model::Photo,
        }
    }

    pub fn target(self) -> &'static str {
        self.model().target()
    }

    pub fn bootloader_file(self) -> &'static str {
        self.model().bootloader_file()
    }

    /// `getmodel`'s number: the OSOS image's `vers >> 8` (ipodpatcher.c)
    pub fn fw_model(self) -> u32 {
        match self {
            PatcherModel::Video => 0xb0,
            PatcherModel::Photo => 0x60,
        }
    }

    pub fn from_fw_model(n: u32) -> Option<PatcherModel> {
        PatcherModel::ALL.into_iter().find(|m| m.fw_model() == n)
    }

    /// The `.ipod` file's header: its model name, and the number its
    /// checksum starts from (ipodpatcher's `modelname`, `modelnum`)
    pub fn ipod_name(self) -> &'static [u8; 4] {
        match self {
            PatcherModel::Video => b"ipvd",
            PatcherModel::Photo => b"ipco",
        }
    }

    pub fn ipod_num(self) -> u32 {
        match self {
            PatcherModel::Video => 5,
            PatcherModel::Photo => 3,
        }
    }

    pub fn from_ipod_name(name: &[u8]) -> Option<PatcherModel> {
        PatcherModel::ALL.into_iter().find(|m| &m.ipod_name()[..] == name)
    }

    /// ipodpatcher's `--list` model line (its `modelstr`)
    pub fn patcher_name(self) -> &'static str {
        match self {
            PatcherModel::Video => "Video (aka 5th Generation)",
            PatcherModel::Photo => "Photo/Color",
        }
    }

    /// The model a `--list` line names: the scripts match `Video`; the photo
    /// is ipodpatcher's `Photo/Color`
    pub fn from_patcher(model: &str) -> Option<PatcherModel> {
        if model.contains("Video") {
            Some(PatcherModel::Video)
        } else if model.contains("Photo/Color") {
            Some(PatcherModel::Photo)
        } else {
            None
        }
    }

    /// Apple's last firmware for this iPod: OSOS's `vers` low byte, and its
    /// version. From Apple's own images: the Video's 1.3 is 0xb012
    /// (iPod_25.1.3.ipsw, Firmware-25.6.3, VisibleBuildID 0x01308000, for
    /// the 5th and 5.5th generation), the photo's 1.2.1 is 0x6013
    /// (iPod_5.1.2.1.ipsw, and the owner's photo after Finder's Update; his
    /// 1.0 was 0x6000). RockWheel's bootloader needs it: on the photo's 1.0
    /// it hung on Apple's logo.
    pub fn latest_apple(self) -> (u32, &'static str) {
        match self {
            PatcherModel::Video => (0x12, "1.3"),
            PatcherModel::Photo => (0x13, "1.2.1"),
        }
    }

    /// OSOS's `vers` is Apple's last firmware for this iPod, or later
    pub fn has_latest_apple(self, vers: u32) -> bool {
        vers & 0xff >= self.latest_apple().0
    }

    /// Apple's version for OSOS's `vers`, where it is known
    pub fn apple_version(self, vers: u32) -> Option<&'static str> {
        match (self, vers & 0xff) {
            (PatcherModel::Photo, 0x00) => Some("1.0"),
            (PatcherModel::Photo, 0x13) => Some("1.2.1"),
            (PatcherModel::Video, 0x12) => Some("1.3"),
            _ => None,
        }
    }
}

/// Apple's USB vendor ID
pub const APPLE_USB_VENDOR: u16 = 0x05ac;

/// The other iPods with a disk mode, by their USB product ID: Rockbox's
/// targets (USB_PRODUCT_ID in firmware/export/config), which Rockbox Utility
/// tells the players by, and usb.ids for the later ones. None of them runs
/// RockWheel. A product ID not listed says nothing.
const USB_OTHERS: &[(u16, &str)] = &[
    (0x1201, "iPod (3rd generation)"),
    (0x1202, "iPod (2nd generation)"),
    (0x1203, "iPod (4th generation)"),
    (0x1205, "iPod mini"),
    (0x120a, "iPod nano (1st generation)"),
    (0x1260, "iPod nano (2nd generation)"),
    (0x1262, "iPod nano (3rd generation)"),
    (0x1263, "iPod nano (4th generation)"),
    (0x1265, "iPod nano (5th generation)"),
    (0x1266, "iPod nano (6th generation)"),
    (0x1267, "iPod nano (7th generation)"),
    (0x1300, "iPod shuffle"),
    (0x1301, "iPod shuffle (2nd generation)"),
    (0x1302, "iPod shuffle (3rd generation)"),
    (0x1303, "iPod shuffle (4th generation)"),
];

/// Another iPod's name, by its USB product ID
pub fn usb_other(product: u16) -> Option<&'static str> {
    USB_OTHERS.iter().find(|(p, _)| *p == product).map(|(_, n)| *n)
}

/// The family the device card draws for a USB product ID
pub fn usb_family(product: u16) -> Option<Family> {
    match Model::from_usb(product) {
        Some(Model::Video) => Some(Family::Video),
        Some(Model::Photo) => Some(Family::Photo),
        Some(Model::Classic) => Some(Family::Classic),
        None => usb_other(product).map(|_| Family::Other),
    }
}

/// What the system and the iPod's volume say the iPod is, before its disk
/// is read
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum Said {
    /// One RockWheel runs on
    Ours { model: Model },
    /// Another iPod, and what told it
    Other { what: String },
    /// Nothing either way
    Unknown,
}

impl Said {
    /// The window's code for a disk that isn't laid out as an iPod Video's
    /// or photo's (no firmware partition, or no Apple directory in it):
    /// another iPod isn't supported; one of the two needs Apple's restore;
    /// when nothing says which, not supported, with a word for the case it
    /// is one of the two after all
    pub fn odd_layout_code(&self) -> &'static str {
        match self {
            Said::Ours { .. } => "restore_ipod",
            Said::Other { .. } => "not_supported",
            Said::Unknown => "not_supported_layout",
        }
    }
}

/// What the USB product ID alone says: the hardware's own word, a Video or
/// a photo, another iPod, or nothing when unknown or unread. Only this
/// refuses an iPod before its disk is read (the window's "not supported",
/// a run refused before anything else): a volume's files can be copied from
/// another iPod, and a cut write may be waiting to be settled.
pub fn usb_says(usb_product: Option<u16>) -> Said {
    let Some(p) = usb_product else { return Said::Unknown };
    if let Some(model) = Model::from_usb(p) {
        return Said::Ours { model };
    }
    match usb_other(p) {
        Some(name) => Said::Other { what: format!("{name}, by its USB product ID {p:#06x}") },
        None => Said::Unknown,
    }
}

/// After the disk was read and isn't laid out as an iPod Video's or photo's,
/// which message ([`Said::odd_layout_code`]): the USB product ID first
/// ([`usb_says`]), then the volume: its firmware's target (ours, or another
/// player's), SysInfoExtended (another family, or a classic's serial) and
/// SysInfo. A Video or a photo is never "Other" by its USB product ID, and
/// the volume's word only counts when the product ID gave none.
pub fn said(usb_product: Option<u16>, root: Option<&Path>) -> Said {
    let usb = usb_says(usb_product);
    if usb != Said::Unknown {
        return usb;
    }
    let Some(root) = root else { return Said::Unknown };
    if let Some(model) = model_of(root) {
        return Said::Ours { model };
    }
    let info = crate::sysinfo::read_plain(&root.join(crate::state::ROCKBOX_INFO), 64 * 1024);
    if let Some(t) = info.and_then(|t| crate::version::RockboxInfo::parse(&String::from_utf8_lossy(&t)).target) {
        return Said::Other { what: format!("firmware for {t} on its volume") };
    }
    match crate::sysinfo::read_family(root) {
        Some(Family::Other) => Said::Other { what: "another iPod, by its SysInfoExtended".into() },
        _ => Said::Unknown,
    }
}

/// The iPod photo and iPod color's model numbers, as SysInfo's ModelNumStr
/// has them (M or P, then four characters): the 20, 30, 40 and 60 GB photo
/// and color, the colour U2 edition (A127) and the Harry Potter one (A215).
/// Not M9787: the 4th generation U2 edition with the monochrome screen.
const PHOTO_MODEL_NUMBERS: &[&str] = &["9585", "9586", "9829", "9830", "A079", "A127", "A215"];

/// The model SysInfo's `ModelNumStr:` names, when it is one of the photo's.
/// The Apple firmware writes SysInfo on the 4th generation (the owner's photo:
/// `ModelNumStr: M9829`).
pub fn model_from_sysinfo(text: &str) -> Option<Model> {
    let num = text.lines().find_map(|l| l.strip_prefix("ModelNumStr:"))?.trim();
    let tail = num.get(1..)?;
    (num.len() == 5 && PHOTO_MODEL_NUMBERS.contains(&tail)).then_some(Model::Photo)
}

pub const SYSINFO: &str = "iPod_Control/Device/SysInfo";

/// Which iPod a mounted volume belongs to, as far as its files say: the
/// target its Rockbox or RockWheel names, else SysInfoExtended's family, else
/// SysInfo's model number. `None`: it doesn't say (a stock Video, often);
/// the disk check then tells.
pub fn model_of(root: &Path) -> Option<Model> {
    let info = std::fs::read_to_string(root.join(crate::state::ROCKBOX_INFO)).ok();
    if let Some(t) = info.as_deref().and_then(|t| crate::version::RockboxInfo::parse(t).target) {
        return Model::from_target(&t);
    }
    if let Some(m) = crate::sysinfo::read_family(root).and_then(Model::from_family) {
        return Some(m);
    }
    let text = crate::sysinfo::read_plain(&root.join(SYSINFO), 64 * 1024)?;
    model_from_sysinfo(&String::from_utf8_lossy(&text))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn every_model_round_trips() {
        for m in Model::ALL {
            assert_eq!(Model::from_target(m.target()), Some(m));
            assert_eq!(Model::from_usb(m.usb_product()), Some(m));
        }
        for m in PatcherModel::ALL {
            assert_eq!(PatcherModel::from_fw_model(m.fw_model()), Some(m));
            assert_eq!(PatcherModel::from_ipod_name(m.ipod_name()), Some(m));
            assert_eq!(PatcherModel::from_patcher(m.patcher_name()), Some(m));
            assert_eq!(m.model().patcher(), Some(m));
            assert_eq!(m.model().boot_path(), BootPath::Patcher(m));
        }
        assert_eq!(Model::Classic.patcher(), None);
        assert_eq!(Model::Classic.boot_path(), BootPath::Dfu);
        assert_eq!(Model::from_target("ipod4g"), None);
        assert_eq!(PatcherModel::from_fw_model(0x30), None);
        assert_eq!(PatcherModel::from_patcher("Nano"), None);
        // the Video's names are the ones older releases have
        assert_eq!(Model::Video.firmware_zip(), "rockbox.zip");
        assert_eq!(Model::Video.games_zip(), "rockbox-games.zip");
        // the classic's release assets (C6)
        assert_eq!(Model::Classic.firmware_zip(), "rockbox-ipod6g.zip");
        assert_eq!(Model::Classic.games_zip(), "rockbox-games-ipod6g.zip");
        assert_eq!(Model::Classic.bootloader_file(), "bootloader-ipod6g-install.dfu");
        assert_eq!(Model::Classic.uninstall_file(), Some("bootloader-ipod6g-uninstall.dfu"));
        assert_eq!(Model::Video.uninstall_file(), None);
    }

    #[test]
    fn apple_s_last_firmware() {
        assert!(PatcherModel::Photo.has_latest_apple(0x6013));
        assert!(!PatcherModel::Photo.has_latest_apple(0x6000), "the photo's 1.0");
        assert!(PatcherModel::Video.has_latest_apple(0xb012));
        assert!(!PatcherModel::Video.has_latest_apple(0xb011));
        assert_eq!(PatcherModel::Photo.apple_version(0x6000), Some("1.0"));
        assert_eq!(PatcherModel::Photo.apple_version(0x6013), Some("1.2.1"));
        assert_eq!(PatcherModel::Video.apple_version(0xb012), Some("1.3"));
        assert_eq!(PatcherModel::Video.apple_version(0xb011), None);
    }

    #[test]
    fn the_owner_s_photo_by_its_sysinfo() {
        let owner = "BoardHwName: iPod P98\npszSerialNumber: 8K6290XXSAY\nModelNumStr: M9829\nFirewireGuid: 0x000A27000123ABCD\n";
        assert_eq!(model_from_sysinfo(owner), Some(Model::Photo));
        assert_eq!(model_from_sysinfo("ModelNumStr: MA002\n"), None, "a Video's: not said here");
        assert_eq!(model_from_sysinfo("ModelNumStr: M9787\n"), None, "the monochrome U2 4th generation");
        assert_eq!(model_from_sysinfo("ModelNumStr: MA127\n"), Some(Model::Photo), "the colour U2");
        assert_eq!(model_from_sysinfo("ModelNumStr: M98\n"), None);
        assert_eq!(model_from_sysinfo(""), None);
    }

    /// The classic of the user's report (2026-11-18): an iPod classic 160 GB
    /// on Apple's 2.0.4. Since 3.0 it is one of RockWheel's iPods, by its
    /// USB product ID or its volume's SysInfoExtended.
    #[test]
    fn an_ipod_classic_is_one_of_ours() {
        let d = crate::testvol::scratch("said-classic");
        std::fs::create_dir_all(d.join("iPod_Control/Device")).unwrap();
        assert_eq!(said(Some(0x1261), Some(&d)), Said::Ours { model: Model::Classic });
        assert_eq!(usb_says(Some(0x1261)), Said::Ours { model: Model::Classic });
        assert_eq!(said(None, Some(&d)), Said::Unknown);
        let plist = |body: &str| format!("<?xml version=\"1.0\"?><plist version=\"1.0\"><dict>{body}</dict></plist>");
        std::fs::write(d.join(crate::sysinfo::SYSINFO_EXTENDED), plist("<key>FamilyID</key><integer>11</integer>")).unwrap();
        assert_eq!(said(None, Some(&d)), Said::Ours { model: Model::Classic });
        // a nano's family
        std::fs::write(d.join(crate::sysinfo::SYSINFO_EXTENDED), plist("<key>FamilyID</key><integer>12</integer>")).unwrap();
        assert!(matches!(said(None, Some(&d)), Said::Other { .. }));
        // an unknown product ID says nothing; the volume still does, but
        // only for the message after the disk check: up front, only USB
        assert!(matches!(said(Some(0x1206), Some(&d)), Said::Other { .. }));
        assert_eq!(usb_says(Some(0x1206)), Said::Unknown);
        assert_eq!(usb_says(None), Said::Unknown);
        assert!(matches!(usb_says(Some(0x1263)), Said::Other { .. }));
        assert_eq!(usb_says(Some(0x1209)), Said::Ours { model: Model::Video });
        assert_eq!(usb_other(0x1261), None);
        std::fs::remove_dir_all(&d).unwrap();
    }

    /// A Video or a photo is never refused by what the system or the volume
    /// says: their product IDs are theirs whatever the volume holds, and an
    /// unknown one leaves it to the volume and the disk
    #[test]
    fn a_video_or_a_photo_is_never_another_ipod() {
        let d = crate::testvol::scratch("said-ours");
        std::fs::create_dir_all(d.join("iPod_Control/Device")).unwrap();
        // a classic's description copied onto it: the product ID wins
        std::fs::write(d.join(crate::sysinfo::SYSINFO_EXTENDED), "<plist version=\"1.0\"><dict><key>FamilyID</key><integer>11</integer></dict></plist>").unwrap();
        assert_eq!(said(Some(0x1209), Some(&d)), Said::Ours { model: Model::Video });
        assert_eq!(said(Some(0x1204), Some(&d)), Said::Ours { model: Model::Photo });
        assert_eq!(said(Some(0x1209), None).odd_layout_code(), "restore_ipod");
        // RockWheel on the volume names its iPod
        std::fs::create_dir_all(d.join(".rockbox")).unwrap();
        std::fs::write(d.join(crate::state::ROCKBOX_INFO), "Target: ipodvideo\nVersion: 2.0\n").unwrap();
        assert_eq!(said(None, Some(&d)), Said::Ours { model: Model::Video });
        // another player's firmware on the volume
        std::fs::write(d.join(crate::state::ROCKBOX_INFO), "Target: ipodnano2g\n").unwrap();
        assert!(matches!(said(None, Some(&d)), Said::Other { .. }));
        // none of the refused product IDs is a Video's or a photo's, nor any
        // the photo's or the Video's own firmware gives
        for m in Model::ALL {
            assert_eq!(usb_other(m.usb_product()), None);
            assert_eq!(Model::from_usb(m.usb_product()), Some(m));
        }
        assert_eq!(usb_family(0x1261), Some(Family::Classic));
        assert_eq!(usb_family(0x1209), Some(Family::Video));
        assert_eq!(usb_family(0x1204), Some(Family::Photo));
        assert_eq!(usb_family(0x1263), Some(Family::Other));
        assert_eq!(usb_family(0x1206), None);
        std::fs::remove_dir_all(&d).unwrap();
    }

    #[test]
    fn a_volume_s_model() {
        let d = crate::testvol::scratch("model-of");
        assert_eq!(model_of(&d), None);
        std::fs::create_dir_all(d.join("iPod_Control/Device")).unwrap();
        std::fs::write(d.join(SYSINFO), "ModelNumStr: M9829\n").unwrap();
        assert_eq!(model_of(&d), Some(Model::Photo));
        // the firmware's own target wins
        std::fs::create_dir_all(d.join(".rockbox")).unwrap();
        std::fs::write(d.join(crate::state::ROCKBOX_INFO), "Target: ipodvideo\nVersion: 1.4.1\n").unwrap();
        assert_eq!(model_of(&d), Some(Model::Video));
        std::fs::write(d.join(crate::state::ROCKBOX_INFO), "Target: ipodnano2g\n").unwrap();
        assert_eq!(model_of(&d), None, "another player's target");
    }
}
