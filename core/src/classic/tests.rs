//! C1 on the system's answers for each mode of SPEC §1.1, in the shapes the
//! three systems give them (offsets in bytes, MBR types or APM names)

use super::*;
use crate::version::VersionKind;

/// The owner's classic: W = 49,215, T = 30,632,385
pub(crate) const W: u64 = 49_215;
pub(crate) const T: u64 = 30_632_385;
const B: u64 = BLOCK as u64;

fn part(offset: u64, bytes: u64, mbr: Option<u8>, fs: bool) -> Part {
    Part { offset, bytes, mbr_type: mbr, apm_type: None, fs, mount: fs.then(|| PathBuf::from("/Volumes/IPOD")), id: None }
}

fn apm(offset: u64, bytes: u64, ty: &str) -> Part {
    Part { offset, bytes, mbr_type: None, apm_type: Some(ty.into()), fs: ty == "Apple_HFS", mount: None, id: None }
}

pub(crate) fn facts(scheme: Scheme, bytes: u64, parts: Vec<Part>) -> Facts {
    Facts {
        block: BLOCK,
        bytes,
        scheme,
        parts,
        vid: 0x05ac,
        pid: 0x1261,
        serial: Some("000A270012345678".into()),
        inquiry: Some(("Apple".into(), "iPod".into())),
    }
}

/// Apple's disk mode on a Mac-formatted classic: the map in blocks 1–62,
/// HFS+ from block 63
pub(crate) fn window_mac() -> Facts {
    facts(Scheme::Apm, T * B, vec![apm(B, 62 * B, "Apple_partition_map"), apm(OFF63, (T - 64) * B, "Apple_HFS")])
}

/// Apple's disk mode after the conversion, or after a restore on Windows
pub(crate) fn window_fat(ty: u8) -> Facts {
    facts(Scheme::Mbr, T * B, vec![part(OFF63, (T - 64) * B, Some(ty), true)])
}

/// RockWheel's USB mode, a bootloader's or upstream's: Apple's physical MBR
pub(crate) fn physical() -> Facts {
    facts(
        Scheme::Mbr,
        (W + T) * B,
        vec![part(OFF63, (W - 63) * B, Some(0x3f), false), part((W + 63) * B, (T - 64) * B, Some(0x0c), true)],
    )
}

#[test]
fn every_mode_of_a_classic() {
    let c = classify(&window_mac());
    assert_eq!((c.view, c.layout), (View::Window, Layout::Mac));
    for ty in [0x0b, 0x0c] {
        let c = classify(&window_fat(ty));
        assert_eq!((c.view, c.layout), (View::Window, Layout::AppleFat));
        assert_eq!(c.fat.as_ref().unwrap().offset, OFF63);
        assert_eq!(c.window_offset, None, "W can't be seen in the W view");
    }
    let c = classify(&physical());
    assert_eq!((c.view, c.layout), (View::Physical, Layout::Physical));
    assert_eq!(c.fat.as_ref().unwrap().offset, (W + 63) * B);
    assert_eq!((c.window_offset, c.window_offset_check), (Some(W), Some(W)));
    assert_eq!(c.mount(), Some(&PathBuf::from("/Volumes/IPOD")));
    // the system names 0x3F otherwise, or not at all: only "not FAT" counts
    let mut f = physical();
    f.parts[0].mbr_type = None;
    assert_eq!(classify(&f).layout, Layout::Physical);
    // the P view's order as a system may list it
    let mut f = physical();
    f.parts.reverse();
    assert_eq!(classify(&f).layout, Layout::Physical);
}

#[test]
fn a_fat32_elsewhere_or_cut_short() {
    // Windows' own format of a whole disk: 1 MiB in, 512-byte blocks' habit
    let f = facts(Scheme::Mbr, T * B, vec![part(1 << 20, T * B - (1 << 20), Some(0x0c), true)]);
    assert_eq!(classify(&f).layout, Layout::MisplacedFat);
    // the owner's 12-02 head: FAT32 at window block 1
    let f = facts(Scheme::Mbr, T * B, vec![part(B, (T - 1) * B, Some(0x0b), true)]);
    assert_eq!(classify(&f).layout, Layout::MisplacedFat);
    // our MBR, no file system on it: unfinished
    let mut f = window_fat(0x0b);
    f.parts[0].fs = false;
    f.parts[0].mount = None;
    let c = classify(&f);
    assert_eq!((c.view, c.layout), (View::Window, Layout::Unfinished));
    // the same with a file system: Apple's place (the converted iPod)
    assert_eq!(classify(&window_fat(0x0b)).layout, Layout::AppleFat);
    // at Apple's place but another shape, no file system seen: still Apple's
    // place, its volume not there
    let mut f = window_fat(0x0c);
    f.parts[0].fs = false;
    f.parts[0].mount = None;
    let c = classify(&f);
    assert_eq!(c.layout, Layout::AppleFat);
    assert_eq!(action(&c, Content::of(None)), Action::Refuse);
}

#[test]
fn anything_else_is_refused() {
    // a GPT's protective MBR
    let f = facts(Scheme::Mbr, T * B, vec![part(B, T * B - B, Some(0xee), false)]);
    assert_eq!(classify(&f).layout, Layout::Other);
    // two FAT32 partitions in the window
    let f = facts(Scheme::Mbr, T * B, vec![part(OFF63, 1 << 30, Some(0x0b), true), part(OFF63 + (1 << 30), 1 << 30, Some(0x0c), true)]);
    assert_eq!(classify(&f).layout, Layout::Other);
    // a FAT32 beside another partition
    let f = facts(Scheme::Mbr, T * B, vec![part(OFF63, 1 << 30, Some(0x0b), true), part(OFF63 + (1 << 30), 1 << 30, Some(0x07), true)]);
    assert_eq!(classify(&f).layout, Layout::Other);
    // the P view without its FAT32, or with the FAT first
    let mut f = physical();
    f.parts.pop();
    assert_eq!(classify(&f).layout, Layout::Other);
    let f = facts(Scheme::Mbr, (W + T) * B, vec![part(OFF63, (W - 63) * B, Some(0x0c), true), part((W + 63) * B, (T - 64) * B, Some(0x3f), false)]);
    assert_eq!(classify(&f).layout, Layout::Other);
    // a map at another block size, or with a second volume
    let mut f = window_mac();
    f.block = 512;
    assert_eq!(classify(&f).layout, Layout::Other);
    let mut f = window_mac();
    f.parts.push(apm(OFF63 + (1 << 30), 1 << 30, "Apple_HFS"));
    assert_eq!(classify(&f).layout, Layout::Other);
    let f = facts(Scheme::Other, T * B, vec![]);
    let c = classify(&f);
    assert_eq!((c.view, c.layout), (View::Unusual, Layout::Other));
    assert_eq!(action(&c, Content::NoVolume), Action::Refuse);
    // an empty MBR
    assert_eq!(classify(&facts(Scheme::Mbr, T * B, vec![])).layout, Layout::Other);
}

#[test]
fn candidates() {
    assert!(is_candidate(0x05ac, 0x1261, Some(("Apple", "iPod"))));
    assert!(is_candidate(0x05ac, 0x1261, None));
    assert!(is_candidate(0x0781, 0x5567, Some(("Rockbox ", "RockWheel Drive  "))));
    // SanDisk's IDs alone, Car's "USB Drive" product or another Rockbox drive
    assert!(!is_candidate(0x0781, 0x5567, None));
    assert!(!is_candidate(0x0781, 0x5567, Some(("Rockbox", "USB Drive"))));
    assert!(!is_candidate(0x0781, 0x5567, Some(("SanDisk", "Cruzer"))));
    // the ROM's DFU, Apple's recovery, a Video, a nano
    for pid in [0x1223, 0x1245, 0x1241, 0x1247, 0x1250, 0x1209, 0x1262] {
        assert!(!is_candidate(0x05ac, pid, Some(("Apple", "iPod"))), "{pid:#x}");
    }
    assert!(is_guid("000A27001A2B3C4D"));
    assert!(!is_guid("000A27001A2B3C4"));
    assert!(!is_guid("000A27001A2B3C4G"));
    assert_eq!(one(vec![1]), Ok(1));
    assert_eq!(one::<u8>(vec![]), Err(0));
    assert_eq!(one(vec![1, 2]), Err(2));
}

fn rockwheel() -> Installed {
    Installed::RockWheel { version: Some(VersionKind::classify("3.0")), by: crate::state::Sign::Info }
}

fn known(role: KnownRole) -> Boot {
    Boot::Known { name: "x".into(), role }
}

#[test]
fn actions_and_the_dfu() {
    let w = classify(&window_fat(0x0c));
    let p = classify(&physical());
    let m = classify(&window_mac());
    let rb = Installed::Rockbox { version: None };
    let other = Installed::OtherModel { target: "ipodvideo".into() };
    let none = Content::of(Some(&Installed::StockOnly));
    assert_eq!(action(&m, Content::NoVolume), Action::ConvertAndInstall);
    assert_eq!(action(&w, none), Action::FirstInstall);
    assert_eq!(action(&w, Content::of(Some(&rockwheel()))), Action::Update);
    assert_eq!(action(&w, Content::of(Some(&rb))), Action::OverRockbox);
    assert_eq!(action(&p, Content::of(Some(&rb))), Action::OverRockbox);
    assert_eq!(action(&p, Content::of(Some(&other))), Action::OtherModel);
    assert_eq!(action(&p, Content::NoVolume), Action::NeedsDiskMode);
    assert_eq!(action(&p, none), Action::FirstInstall);
    let mut cut = window_fat(0x0b);
    cut.parts[0].fs = false;
    assert_eq!(action(&classify(&cut), Content::NoVolume), Action::Reformat);

    let rw = Content::Rockwheel;
    let req = Some(DfuNeed::Required);
    let off = Some(DfuNeed::Offered);
    // W / rockwheel: files only, offered with no report at all on the
    // volume (C7 amendment 5)
    for b in [Boot::Unknown, Boot::Unread, known(KnownRole::Replaced), known(KnownRole::Writes)] {
        assert_eq!(dfu_need(&w, rw, &b, false), None, "{b:?}");
    }
    assert_eq!(dfu_need(&w, rw, &Boot::None, false), off);
    // P / rockwheel: offered when C4 is missing or unknown
    assert_eq!(dfu_need(&p, rw, &known(KnownRole::Writes), false), None);
    assert_eq!(dfu_need(&p, rw, &known(KnownRole::Kept), false), None);
    for b in [Boot::None, Boot::Unknown, Boot::Unread, known(KnownRole::Replaced)] {
        assert_eq!(dfu_need(&p, rw, &b, false), off, "{b:?}");
    }
    // W / none: a first install; P / none: only when C4 is unknown
    assert_eq!(dfu_need(&w, none, &Boot::None, false), req);
    assert_eq!(dfu_need(&p, none, &Boot::None, false), None);
    assert_eq!(dfu_need(&p, none, &Boot::Unknown, false), req);
    assert_eq!(dfu_need(&p, none, &known(KnownRole::Writes), false), None);
    // rockbox, and another player's folder: W offers, P requires
    for c in [Content::Rockbox, Content::OtherModel] {
        assert_eq!(dfu_need(&w, c, &Boot::None, false), off, "{c:?}");
        assert_eq!(dfu_need(&p, c, &known(KnownRole::Replaced), false), req, "{c:?}");
        assert_eq!(dfu_need(&p, c, &Boot::None, false), req, "{c:?}");
    }
    // the conversion's first install
    assert_eq!(dfu_need(&m, Content::NoVolume, &Boot::Unread, false), req);
    assert_eq!(dfu_need(&classify(&cut), Content::NoVolume, &Boot::Unread, false), req);
    // an unfinished install of ours resumes at DFU until the report names ours
    assert_eq!(dfu_need(&w, rw, &Boot::None, true), req);
    assert_eq!(dfu_need(&w, rw, &known(KnownRole::Writes), true), None);
    assert_eq!(dfu_need(&p, rw, &Boot::Unknown, true), req);
    // nothing for what isn't installed on
    assert_eq!(dfu_need(&p, Content::NoVolume, &Boot::None, false), None);
}

#[test]
fn codes() {
    assert_eq!(known(KnownRole::Writes).code(), "known:x");
    assert_eq!(Boot::Unknown.code(), "unknown");
    assert_eq!(Boot::None.code(), "none");
    assert_eq!(Boot::Unread.code(), "unread");
    assert_eq!(Layout::AppleFat.name(), "apple_fat");
    assert_eq!(Layout::Physical.view().name(), "physical");
    assert_eq!(Content::OtherModel.name(), "other_model");
    assert!(Layout::Unfinished.converts() && Layout::Mac.converts() && Layout::MisplacedFat.converts());
    assert!(!Layout::AppleFat.converts() && !Layout::Physical.converts() && !Layout::Other.converts());
}
