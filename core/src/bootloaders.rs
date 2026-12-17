//! The bootloaders this installer knows, by hash (plan §3.4, §11 question 12),
//! for each iPod RockWheel runs on. A bootloader file is written only when
//! its SHA-256 is in this table as one to write for that model, and a
//! bootloader found on an iPod is named only by the hash of its bytes.
//!
//! The classic's are a table of their own ([`CLASSIC`]): its bootloader goes
//! into the NOR by a DFU image, and the firmware names the one there by its
//! size and CRC-32 in `.rockbox/bootloader-info.txt` (C4).

use crate::model::{Model, PatcherModel};

/// What a known bootloader is to this installer
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Role {
    /// The one it writes: the release's and the built-in file. An iPod with
    /// it gets the firmware's files only.
    Writes,
    /// Its own, an earlier build: kept; an update copies the files only
    Kept,
    /// Another Rockbox bootloader, replaced by the one it writes on a first
    /// install of RockWheel or an update (the photo's v4.0: it can't read a
    /// fragmented rockbox.ipod, see the port's bootloader2 report)
    Replaced,
}

pub struct Known {
    pub model: PatcherModel,
    pub name: &'static str,
    /// SHA-256 of the `.ipod` file, with its 8-byte header
    pub file_sha256: &'static str,
    /// SHA-256 of the bytes that go on the iPod: the file without its header,
    /// as `[entryOffset, len)` of the OSOS image holds them
    pub payload_sha256: &'static str,
    pub payload_len: u32,
    pub role: Role,
}

pub const KNOWN: &[Known] = &[
    // Rockbox's bootloader v4.0 for the Video, the one RockWheel 1.0 to 1.4.x
    // install and Rockbox Utility installs. Checked against RockWheel 1.4.1's
    // file (install.sh's BOOTLOADER_SHA256) and the owner's iPod (51,988 bytes).
    Known {
        model: PatcherModel::Video,
        name: "Rockbox bootloader v4.0",
        file_sha256: "19dfa0e930689f5afdeaae18f4c56b472cbed9c6c3a7039bb32b646d8040298f",
        payload_sha256: "5f54e2e43005dd49e72903fbb7c8eb42980044cf9011746a6e69a202f32100ae",
        payload_len: 51_988,
        role: Role::Writes,
    },
    // RockWheel's bootloader for the photo, rw-bl2 (mounting and loading
    // retried), as rebuilt over ipod-native 71d27cdff9 for the owner's
    // device test: version string rw-bl2-71d27cdff9M. The release's file,
    // rebuilt from the commit after that test, goes beside it.
    Known {
        model: PatcherModel::Photo,
        name: "RockWheel bootloader rw-bl2",
        file_sha256: "ff9f7be5a7c85832443ef188e8655de82249c84bf9c1f1202f9bdc8b01f4e1cc",
        payload_sha256: "b52cf76e17e7c2b2ec3f334892f2ff8241e94a9ca88bc1846824d7a4df596c2c",
        payload_len: 56_488,
        role: Role::Writes,
    },
    // rw-bl2 as built on 2026-11-15 (rw-bl2-0c02f94422M), on the owner's
    // photo since
    Known {
        model: PatcherModel::Photo,
        name: "RockWheel bootloader rw-bl2 (2026-11-15)",
        file_sha256: "ce75cc55b52768488bf5699f38360203bdf90ed2e20142a5d37d04f0c1da24da",
        payload_sha256: "6fc8d85335ca7d152c407b7dd10285e2f4062fb3ef95d940479a9375d961adb3",
        payload_len: 56_232,
        role: Role::Kept,
    },
    // Upstream's v4.0 for the photo (download.rockbox.org, 2010), as Rockbox
    // Utility installs it
    Known {
        model: PatcherModel::Photo,
        name: "Rockbox bootloader v4.0",
        file_sha256: "fcf86669a91aa4dfb5cbbad58467565d666606871fd45d98412c60416c59257b",
        payload_sha256: "5c47d85d9d0346fcbb17ac2847ca5d97c1ef0cea055b6d1fd9778135be8aba6f",
        payload_len: 49_988,
        role: Role::Replaced,
    },
];

/// The bootloader built into this build for `model` (vendor/bootloader/, see
/// build.rs), if any; the caller checks it against the table like any other
/// file
pub fn embedded(model: PatcherModel) -> Option<&'static [u8]> {
    let b: &'static [u8] = match model {
        PatcherModel::Video => include_bytes!(concat!(env!("OUT_DIR"), "/bootloader-ipodvideo.ipod")),
        PatcherModel::Photo => include_bytes!(concat!(env!("OUT_DIR"), "/bootloader-ipodcolor.ipod")),
    };
    (!b.is_empty()).then_some(b)
}

/// The table; in tests, also three made-up bootloaders for the photo
fn all() -> impl Iterator<Item = &'static Known> {
    KNOWN.iter().chain(TEST_ONLY)
}

#[cfg(not(test))]
const TEST_ONLY: &[Known] = &[];

/// One of each role, for the photo's tests: bootwrite's testimg
/// `bootloader(len, seed)` with the seeds 400, 401 and 402, in `.ipod` files
/// for the photo (`ipod_file_for`)
#[cfg(test)]
pub(crate) const TEST_ONLY: &[Known] = &[
    Known {
        model: PatcherModel::Photo,
        name: "test: replaced",
        file_sha256: "e995ad16b3d8ce6022c4b9030fde66638cdc614f49b3c9f4caf9adb3f1329af9",
        payload_sha256: "d97cf7cfd1c270d35cbaf817bdee6d480461d715b5b246d59987de3af3349940",
        payload_len: 49_988,
        role: Role::Replaced,
    },
    Known {
        model: PatcherModel::Photo,
        name: "test: kept",
        file_sha256: "d82192b14a67957137b0c308e281220ec6e509826650a76312acd178e5f973b4",
        payload_sha256: "89d18e8a08d89cc4732c68b10a4e354c1408de1606389e995e82b3c3aaa53e0c",
        payload_len: 56_232,
        role: Role::Kept,
    },
    Known {
        model: PatcherModel::Photo,
        name: "test: writes",
        file_sha256: "84c17c1dcf0c210e5abd5aacca288b9e64b47117a59f6bee23603c228b22b890",
        payload_sha256: "97ce9452d8b7e2a9366c6c9224bc809b22966e018800ee70a72efb90fb648cc9",
        payload_len: 56_488,
        role: Role::Writes,
    },
];

/// A file this installer would write for `model`, by its SHA-256
pub fn by_file_hash(model: PatcherModel, sha256: &str) -> Option<&'static Known> {
    all().find(|k| k.model == model && k.role == Role::Writes && k.file_sha256 == sha256)
}

/// A bootloader on an iPod, by the SHA-256 of its bytes
pub fn by_payload_hash(sha256: &str) -> Option<&'static Known> {
    all().find(|k| k.payload_sha256 == sha256)
}

/// A classic's bootloader: the `.ipod` it is built from, what the
/// firmware's report says of it in the NOR, and the DFU images that put it
/// there and take it out
pub struct KnownNor {
    pub name: &'static str,
    /// SHA-256 of the `.ipod` file, with its 8-byte header
    pub file_sha256: &'static str,
    /// C4's `Size:` and `CRC-32:`: the `.ipod` without its header, padded
    /// with zeros to 16 bytes (the IM3 data the installer writes), and its
    /// CRC-32/MPEG-2 ([`nor_crc32`])
    pub size: u32,
    pub crc32: u32,
    /// The release's bootloader-ipod6g-install.dfu made from it
    pub install_dfu_sha256: Option<&'static str>,
    /// The release's bootloader-ipod6g-uninstall.dfu beside it
    pub uninstall_dfu_sha256: Option<&'static str>,
    pub role: Role,
}

/// The uninstall image, mks5lboot's --mkdfu-uninst ipod6g: the same for
/// every bootloader
const CLASSIC_UNINSTALL: &str = "203e836412b71d3a16b3b57a5bf7ef034a0f5dcae1ca193685b8bfee33868a3a";

/// The release's images go in as Writes, pinned from the release's own
/// SHA256SUMS: its version string is in the bootloader's bytes.
pub const CLASSIC: &[KnownNor] = &[
    // main's 3.0 bootloader (neutral logo), as B built it on 2026-12-12;
    // re-pinned from the release itself when it is built
    KnownNor {
        name: "RockWheel bootloader 3.0",
        file_sha256: "351e353c593a43eaaedd92aea734096ffab853c25155641b79181e881bccfd2e",
        size: 103_168,
        crc32: 0x4f49_f544,
        install_dfu_sha256: Some("4608f18862babc3ceb21d7b490bda6f66cc8a6fae6d7bf29461d7f76e490a852"),
        uninstall_dfu_sha256: Some(CLASSIC_UNINSTALL),
        role: if cfg!(feature = "test-release-source") { Role::Kept } else { Role::Writes },
    },
    // ipod-native's 3.0 bootloader (Apple's logo), the device sessions':
    // a test build, which installs from a test release folder, writes it
    KnownNor {
        name: "RockWheel bootloader 3.0 (ipod-native)",
        file_sha256: "a547b7d6d0bd9682b233c2a7e650b24c2f19fd8eaed6cdd0716e583632f2e0fd",
        size: 104_320,
        crc32: 0xb593_e28b,
        install_dfu_sha256: Some("3b62f04c999ff9c5801ebcc566e25c19d768e2ccb283d259e50e8a5ef7bb66d7"),
        uninstall_dfu_sha256: Some(CLASSIC_UNINSTALL),
        role: if cfg!(feature = "test-release-source") { Role::Writes } else { Role::Kept },
    },
    // ipod-native's 3.0 bootloader as release candidate RC1 built it
    // (38d8d251a4-RC1), on the owner's classic since the device sessions
    // of 2026-12-14
    KnownNor {
        name: "RockWheel bootloader 3.0 RC1 (ipod-native)",
        file_sha256: "78a8d97ec35ece1a9cffb262e00ed7c6dcd667f3b9463457b06b32c4a33849f8",
        size: 103_616,
        crc32: 0xc24a_5f58,
        install_dfu_sha256: Some("bf164f54c5131ed35233ced92b9a620923626dec6c642d9dfd1b6816a944e8d7"),
        uninstall_dfu_sha256: Some(CLASSIC_UNINSTALL),
        role: Role::Kept,
    },
    // ipod-native's bootloader A′ (install-boot-fit), on the owner's classic
    // since 2026-12-03
    KnownNor {
        name: "RockWheel bootloader A′ (2026-12-03)",
        file_sha256: "a23a44f1f9148e2ad2e5afbfe40d6d28b8bcb74494ed292dc425813699630d85",
        size: 100_352,
        crc32: 0xc85b_b05c,
        install_dfu_sha256: Some("4d9006f7e1e79eb0da13d91a1bc1b6511f3169b6b1b2f8a787f1900830ab543a"),
        uninstall_dfu_sha256: Some(CLASSIC_UNINSTALL),
        role: Role::Kept,
    },
    // Upstream's 2017 bootloader for the classic (Rockbox Utility's)
    KnownNor {
        name: "Rockbox bootloader (2017)",
        file_sha256: "d5a18e56b46ec8a509471720ffe0900328f60ab3dd9d5d7d0c38fe74ff712176",
        size: 102_336,
        crc32: 0x03cb_2aee,
        install_dfu_sha256: None,
        uninstall_dfu_sha256: None,
        role: Role::Replaced,
    },
];

#[cfg(not(test))]
const CLASSIC_TEST_ONLY: &[KnownNor] = &[];

/// A release's pair for the tests: classic::dfu::mock's `image(108_496, 500)`
/// (install) and `image(53_248, 501)` (uninstall); the report's numbers are
/// testimg's `bootloader(96_000, 500)`
#[cfg(test)]
pub(crate) const CLASSIC_TEST_ONLY: &[KnownNor] = &[KnownNor {
    name: "test: classic writes",
    file_sha256: "",
    size: 96_000,
    crc32: TEST_CLASSIC_CRC,
    install_dfu_sha256: Some(TEST_CLASSIC_INSTALL),
    uninstall_dfu_sha256: Some(TEST_CLASSIC_UNINSTALL),
    role: Role::Writes,
}];

#[cfg(test)]
pub(crate) const TEST_CLASSIC_CRC: u32 = 0xd805_c09b;
#[cfg(test)]
pub(crate) const TEST_CLASSIC_INSTALL: &str = "d68cc1394886c8566bb46145bec4e59feedbebc7dd478afb8264cc5547806176";
#[cfg(test)]
pub(crate) const TEST_CLASSIC_UNINSTALL: &str = "f13630ea14cc87989bdd207a5fa4f494aa3b8237a0565b9ba450c95518198b3a";

fn classic_all() -> impl Iterator<Item = &'static KnownNor> {
    CLASSIC.iter().chain(CLASSIC_TEST_ONLY)
}

/// Which of a classic's two images a file is
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum DfuKind {
    Install,
    Uninstall,
}

/// A classic image this installer would send, by its SHA-256
pub fn classic_dfu(kind: DfuKind, sha256: &str) -> Option<&'static KnownNor> {
    classic_all().filter(|k| k.role == Role::Writes).find(|k| {
        let h = match kind {
            DfuKind::Install => k.install_dfu_sha256,
            DfuKind::Uninstall => k.uninstall_dfu_sha256,
        };
        h == Some(sha256)
    })
}

/// A classic bootloader in the table, by its name (C4's Known)
pub fn classic_by_name(name: &str) -> Option<&'static KnownNor> {
    classic_all().find(|k| k.name == name)
}

/// The bootloader the firmware's report names, by its size and CRC-32
pub fn classic_by_report(size: u32, crc32: u32) -> Option<&'static KnownNor> {
    classic_all().find(|k| k.size == size && k.crc32 == crc32)
}

/// Whether a release's bootloader file is one this installer writes for
/// `model`: the `.ipod` ipodpatcher's steps write, or the classic's images
pub fn writes_file(model: Model, name: &str, sha256: &str) -> bool {
    match model.patcher() {
        Some(p) => name == p.bootloader_file() && by_file_hash(p, sha256).is_some(),
        None if Some(name) == model.uninstall_file() => classic_dfu(DfuKind::Uninstall, sha256).is_some(),
        None => name == model.bootloader_file() && classic_dfu(DfuKind::Install, sha256).is_some(),
    }
}

/// The CRC the firmware's report gives: Rockbox's `crc_32()` from
/// 0xffffffff (firmware/common/crc32.c), MSB first with the polynomial
/// 0x04C11DB7 and no final inversion, which is CRC-32/MPEG-2
pub fn nor_crc32(data: &[u8]) -> u32 {
    let mut c: u32 = 0xffff_ffff;
    for &b in data {
        c ^= (b as u32) << 24;
        for _ in 0..8 {
            c = if c & 0x8000_0000 != 0 { (c << 1) ^ 0x04c1_1db7 } else { c << 1 };
        }
    }
    c
}

/// C4's `Size:` and `CRC-32:` for a classic's `.ipod` file: the payload
/// after the 8-byte header, padded with zeros to 16 bytes
pub fn nor_size_crc(ipod_file: &[u8]) -> Option<(u32, u32)> {
    let payload = ipod_file.get(8..)?;
    let mut data = payload.to_vec();
    data.resize(payload.len().div_ceil(16) * 16, 0);
    Some((u32::try_from(data.len()).ok()?, nor_crc32(&data)))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn table_is_well_formed() {
        for k in KNOWN {
            for h in [k.file_sha256, k.payload_sha256] {
                assert_eq!(h.len(), 64);
                assert!(h.bytes().all(|b| b.is_ascii_hexdigit() && !b.is_ascii_uppercase()));
            }
        }
        for m in PatcherModel::ALL {
            let writes: Vec<_> = KNOWN.iter().filter(|k| k.model == m && k.role == Role::Writes).collect();
            assert!(!writes.is_empty(), "{m:?} has a bootloader to write");
            assert!(by_file_hash(m, writes[0].file_sha256).is_some());
            assert!(by_payload_hash(writes[0].payload_sha256).is_some());
            assert!(by_file_hash(m, writes[0].payload_sha256).is_none());
        }
        // a model's file isn't the other's, and kept or replaced ones are never written
        assert!(by_file_hash(PatcherModel::Photo, KNOWN[0].file_sha256).is_none());
        for k in KNOWN.iter().filter(|k| k.role != Role::Writes) {
            assert!(by_file_hash(k.model, k.file_sha256).is_none(), "{}", k.name);
            assert!(by_payload_hash(k.payload_sha256).is_some(), "{} is recognised", k.name);
        }
    }

    /// The test-only entries are the test images' bootloaders
    #[test]
    fn test_entries_are_the_test_images() {
        use crate::bootwrite::testimg::{bootloader, ipod_file_for};
        for (k, seed) in TEST_ONLY.iter().zip(400..) {
            let p = bootloader(k.payload_len as usize, seed);
            assert_eq!(crate::archive::sha256_bytes(&p), k.payload_sha256, "{}", k.name);
            assert_eq!(crate::archive::sha256_bytes(&ipod_file_for(PatcherModel::Photo, &p)), k.file_sha256, "{}", k.name);
        }
    }

    /// The classic's test pair is the DFU mock's images, and a release's
    /// files are known by name and hash, never by one alone
    #[test]
    fn the_classic_s_images() {
        use crate::classic::dfu::mock::image;
        let (i, u) = (image(108_496, 500), image(53_248, 501));
        assert_eq!(crate::archive::sha256_bytes(&i), TEST_CLASSIC_INSTALL);
        assert_eq!(crate::archive::sha256_bytes(&u), TEST_CLASSIC_UNINSTALL);
        let b = crate::bootwrite::testimg::bootloader(96_000, 500);
        assert_eq!(nor_crc32(&b), TEST_CLASSIC_CRC);
        assert_eq!(classic_by_report(96_000, TEST_CLASSIC_CRC).map(|k| k.name), Some("test: classic writes"));
        assert!(classic_dfu(DfuKind::Install, TEST_CLASSIC_UNINSTALL).is_none());
        assert!(classic_dfu(DfuKind::Uninstall, TEST_CLASSIC_INSTALL).is_none());
        assert!(writes_file(Model::Classic, "bootloader-ipod6g-install.dfu", TEST_CLASSIC_INSTALL));
        assert!(writes_file(Model::Classic, "bootloader-ipod6g-uninstall.dfu", TEST_CLASSIC_UNINSTALL));
        assert!(!writes_file(Model::Classic, "bootloader-ipod6g-install.dfu", TEST_CLASSIC_UNINSTALL));
        assert!(!writes_file(Model::Classic, "bootloader-ipod6g.ipod", TEST_CLASSIC_INSTALL));
        assert!(!writes_file(Model::Video, "bootloader-ipod6g-install.dfu", TEST_CLASSIC_INSTALL));
        // A′ and RC1's are kept; a test build writes ipod-native's 3.0, a real one main's
        assert_eq!(classic_by_report(100_352, 0xc85b_b05c).unwrap().role, Role::Kept);
        let rc1 = classic_by_report(103_616, 0xc24a_5f58).unwrap();
        assert_eq!((rc1.name, rc1.role), ("RockWheel bootloader 3.0 RC1 (ipod-native)", Role::Kept));
        assert!(classic_dfu(DfuKind::Install, rc1.install_dfu_sha256.unwrap()).is_none());
        let native = classic_by_report(104_320, 0xb593_e28b).unwrap();
        let main = classic_by_report(103_168, 0x4f49_f544).unwrap();
        assert_eq!(native.role == Role::Writes, cfg!(feature = "test-release-source"));
        assert_eq!(main.role == Role::Writes, !cfg!(feature = "test-release-source"));
        assert_eq!(native.uninstall_dfu_sha256, main.uninstall_dfu_sha256);
        for k in CLASSIC {
            for h in [Some(k.file_sha256), k.install_dfu_sha256, k.uninstall_dfu_sha256].into_iter().flatten() {
                assert_eq!(h.len(), 64);
                assert!(h.bytes().all(|b| b.is_ascii_hexdigit() && !b.is_ascii_uppercase()));
            }
        }
    }

    /// The release tooling's images (RW_CLASSIC_IMAGES: a folder with
    /// native/ and main/, each with bootloader-ipod6g.ipod and its two .dfu)
    /// are the table's entries, their report's size and CRC included
    #[test]
    #[ignore]
    fn the_release_images_are_the_table_s() {
        let dir = std::path::PathBuf::from(std::env::var_os("RW_CLASSIC_IMAGES").expect("RW_CLASSIC_IMAGES"));
        for kind in ["native", "main"] {
            let d = dir.join(kind);
            let ipod = std::fs::read(d.join("bootloader-ipod6g.ipod")).unwrap();
            let k = CLASSIC.iter().find(|k| k.file_sha256 == crate::archive::sha256_bytes(&ipod)).unwrap_or_else(|| panic!("{kind}'s .ipod"));
            let mut data = ipod[8..].to_vec();
            data.resize(data.len().div_ceil(16) * 16, 0);
            assert_eq!((k.size as usize, k.crc32), (data.len(), nor_crc32(&data)), "{kind}");
            for (f, want) in [("install", k.install_dfu_sha256), ("uninstall", k.uninstall_dfu_sha256)] {
                let b = std::fs::read(d.join(format!("bootloader-ipod6g-{f}.dfu"))).unwrap();
                assert_eq!(Some(crate::archive::sha256_bytes(&b).as_str()), want, "{kind} {f}");
            }
        }
    }

    /// The built-in files, when this build has them, are the table's
    #[test]
    fn built_in_files_are_known() {
        for m in PatcherModel::ALL {
            if let Some(b) = embedded(m) {
                let f = crate::bootwrite::known_file(b).unwrap_or_else(|e| panic!("{m:?}: {e}"));
                assert_eq!(f.model, m);
            }
        }
    }
}
