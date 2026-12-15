//! The classic's conversion on memory disks shaped as each layout: every
//! gate, the write set, the read-backs, the put-back and the cut format.
//! Nothing here opens a device.

use super::*;
use crate::classic::tests::{facts, window_fat, window_mac, W as OWNER_W};
use crate::classic::{classify, Part as SysPart, Scheme};
use crate::convert::tests::{Part, Sparse};

/// A 32 GB card's window: quick to format in memory
const T: u64 = 7_814_036;
const B: u64 = BLOCK as u64;
const SERIAL: &str = "000A270012345678";

fn clock() -> Clock {
    Clock::utc(1_765_000_000, 123_456)
}

fn be32(v: &mut [u8], at: usize, x: u32) {
    v[at..at + 4].copy_from_slice(&x.to_be_bytes());
}

/// The stock head's shape (PC/backup's 12-02 14:22 file): the driver
/// descriptor, the map's own entry at block 1 for 62, HFS+ from block 64
pub(crate) fn mac_head(t: u64) -> Vec<u8> {
    let mut h = vec![0u8; KEPT];
    h[0..2].copy_from_slice(b"ER");
    h[2..4].copy_from_slice(&(BLOCK as u16).to_be_bytes());
    for (i, (start, size, name, ty)) in [(1u32, 62u32, "partition map", "Apple_partition_map"), (64, (t - 73) as u32, "disk", "Apple_HFS")].into_iter().enumerate() {
        let e = &mut h[(i + 1) * BLOCK as usize..(i + 2) * BLOCK as usize];
        e[0..2].copy_from_slice(b"PM");
        be32(e, 4, 2);
        be32(e, 8, start);
        be32(e, 12, size);
        e[16..16 + name.len()].copy_from_slice(name.as_bytes());
        e[48..48 + ty.len()].copy_from_slice(ty.as_bytes());
    }
    // the HFS+ volume header's signature
    h[64 * BLOCK as usize + 1024..64 * BLOCK as usize + 1026].copy_from_slice(b"H+");
    h
}

/// A FAT32 at window block `start` in an MBR, its boot sector there
fn misplaced_head(t: u64, start: u64) -> Vec<u8> {
    let mut h = vec![0u8; KEPT];
    let e = 0x1ce;
    h[e + 4] = 0x0b;
    h[e + 8..e + 12].copy_from_slice(&(start as u32).to_le_bytes());
    h[e + 12..e + 16].copy_from_slice(&((t - start) as u32).to_le_bytes());
    h[510] = 0x55;
    h[511] = 0xaa;
    h
}

fn mac_facts(t: u64) -> Facts {
    let mut f = window_mac();
    f.bytes = t * B;
    f
}

fn sys(offset: u64, bytes: u64, ty: u8, fs: bool) -> SysPart {
    SysPart { offset, bytes, mbr_type: Some(ty), apm_type: None, fs, mount: None, id: None }
}

fn mac_disk(t: u64) -> Sparse {
    let mut d = Sparse::new(mac_head(t), t * B);
    // the window's last block, which nothing may touch
    d.write_at((t - 1) * B, &[0xa5; 4096]).unwrap();
    d.log.clear();
    d
}

fn now() -> Now<'static> {
    Now { block: BLOCK, bytes: T * B, serial: SERIAL }
}

fn plan_mac(d: &mut Sparse) -> Plan {
    let f = mac_facts(T);
    plan(d, &f, &classify(&f), 1).unwrap()
}

#[test]
fn a_mac_formatted_classic_becomes_apple_s_layout() {
    let mut d = mac_disk(T);
    let p = plan_mac(&mut d);
    assert_eq!(p.t, T);
    assert_eq!(p.fat.reserved, 898);
    assert_eq!(p.kept, d.bytes(0, KEPT));
    let mut last = (0, 0);
    write(&mut d, &p, now(), &clock(), &mut |a, b| last = (a, b)).unwrap();
    assert_eq!(last.0, last.1, "the progress ends at its total");
    assert_eq!(last.1, p.total_bytes());
    // the window MBR, then zeros to block 63
    assert_eq!(d.bytes(0, B as usize), layout::window_mbr(T));
    assert!(d.bytes(B, 62 * B as usize).iter().all(|&b| b == 0));
    assert!(layout::is_fat32_boot(&d.bytes(OFF63, B as usize)));
    // the last block is as it was; nothing past the window
    assert_eq!(d.bytes((T - 1) * B, B as usize), vec![0xa5; 4096]);
    assert!(d.log.iter().all(|&(o, l)| o + l <= (T - 1) * B), "a write reached block T−1");
    // the first two writes are the head; the boot sector is the last one
    assert_eq!(d.log[0], (0, 63 * B));
    assert_eq!(*d.log.last().unwrap(), (OFF63, B));
    // a file system the fatfs crate reads, as Apple's firmware would find it
    let part = Part { len: (T - 64) * B, base: OFF63, pos: 0, d: &mut d };
    let fs = fatfs::FileSystem::new(part, fatfs::FsOptions::new()).unwrap();
    assert_eq!(fs.fat_type(), fatfs::FatType::Fat32);
    assert_eq!(fs.volume_label(), "IPOD");
    assert_eq!(fs.stats().unwrap().cluster_size(), 32768);
    fs.root_dir().create_file("probe").unwrap();
    drop(fs);
    // and C1 now says Apple's place
    let f = facts(Scheme::Mbr, T * B, vec![sys(OFF63, (T - 64) * B, 0x0b, true)]);
    assert_eq!(classify(&f).layout, Layout::AppleFat);
}

#[test]
fn the_gates() {
    let mut d = mac_disk(T);
    let f = mac_facts(T);
    let c = classify(&f);
    // G1: Apple's place already, and the P view, never
    for other in [window_fat(0x0b), crate::classic::tests::physical()] {
        assert!(matches!(plan(&mut d, &other, &classify(&other), 1), Err(PlanError::NotWindow(_))));
    }
    // G2
    assert!(matches!(plan(&mut d, &f, &c, 2), Err(PlanError::Candidate(_))));
    assert!(matches!(plan(&mut d, &f, &c, 0), Err(PlanError::Candidate(_))));
    let mut g = f.clone();
    g.vid = 0x0781;
    g.pid = 0x5567;
    assert!(matches!(plan(&mut d, &g, &c, 1), Err(PlanError::Candidate(_))));
    for bad in [None, Some("1234"), Some("000A27001234567Z")] {
        let mut g = f.clone();
        g.serial = bad.map(str::to_string);
        assert!(matches!(plan(&mut d, &g, &c, 1), Err(PlanError::Candidate(_))), "{bad:?}");
    }
    // G3
    let mut g = f.clone();
    g.bytes += 512;
    assert!(matches!(plan(&mut d, &g, &c, 1), Err(PlanError::Layout(_))));
    let mut g = facts(Scheme::Mbr, (64 + 65_000 * 8) * B, vec![sys(B, 1 << 20, 0x0b, true)]);
    g.serial = Some(SERIAL.into());
    assert!(matches!(plan(&mut d, &g, &classify(&g), 1), Err(PlanError::Layout(LayoutError::TooSmall(_)))));
    // G4: the system says a map, the blocks say otherwise
    let mut wrong = Sparse::new(misplaced_head(T, 1024), T * B);
    assert!(matches!(plan(&mut wrong, &f, &c, 1), Err(PlanError::Raw(_))));
    assert!(d.log.is_empty() && wrong.log.is_empty(), "a plan writes nothing");
}

#[test]
fn a_fat32_elsewhere_and_a_cut_conversion() {
    // the owner's 12-02 16:46 head: FAT32 at window block 1024
    let mut d = Sparse::new(misplaced_head(T, 1024), T * B);
    let f = facts(Scheme::Mbr, T * B, vec![sys(1024 * B, (T - 1024) * B, 0x0b, true)]);
    let c = classify(&f);
    assert_eq!(c.layout, Layout::MisplacedFat);
    let p = plan(&mut d, &f, &c, 1).unwrap();
    // the system and the blocks must agree on where it is
    let g = facts(Scheme::Mbr, T * B, vec![sys(2048 * B, (T - 2048) * B, 0x0b, true)]);
    assert!(matches!(plan(&mut d, &g, &classify(&g), 1), Err(PlanError::Raw(_))));
    // a format cut short: our MBR, no boot sector
    let mut cut = Faulty { d, fail_at: Some(5), writes: 0, garble: false, fail_reads: false, syncs: 0 };
    let e = write(&mut cut, &p, now(), &clock(), &mut |_, _| {}).unwrap_err();
    assert!(matches!(e, WriteError::Format(_)) && e.erased() && e.state() == "unfinished", "{e}");
    let mut d = cut.d;
    let f = facts(Scheme::Mbr, T * B, vec![sys(OFF63, (T - 64) * B, 0x0b, false)]);
    let c = classify(&f);
    assert_eq!(c.layout, Layout::Unfinished);
    // and the conversion again from there
    let p = plan(&mut d, &f, &c, 1).unwrap();
    write(&mut d, &p, now(), &clock(), &mut |_, _| {}).unwrap();
    assert!(layout::is_fat32_boot(&d.bytes(OFF63, B as usize)));
    // a FAT32 boot sector at 63 isn't unfinished: G4 refuses
    assert!(matches!(plan(&mut d, &f, &c, 1), Err(PlanError::Raw(_))));
}

#[test]
fn g7_right_before_the_first_write() {
    let mut d = mac_disk(T);
    let p = plan_mac(&mut d);
    // the map changed since the plan
    d.write_at(10 * B, &[1; 4096]).unwrap();
    d.log.clear();
    let e = write(&mut d, &p, now(), &clock(), &mut |_, _| {}).unwrap_err();
    assert!(matches!(e, WriteError::NotTheSameDisk(_)) && !e.erased() && !e.written() && e.state() == "unchanged");
    assert!(d.log.is_empty());
    // another iPod's serial, another size
    let mut d = mac_disk(T);
    let p = plan_mac(&mut d);
    let other = Now { serial: "000A270012345679", ..now() };
    assert!(matches!(write(&mut d, &p, other, &clock(), &mut |_, _| {}), Err(WriteError::NotTheSameDisk(_))));
    let other = Now { bytes: (T + 1) * B, ..now() };
    assert!(matches!(write(&mut d, &p, other, &clock(), &mut |_, _| {}), Err(WriteError::NotTheSameDisk(_))));
    // lower-case hex is the same serial
    let lower = Now { serial: "000a270012345678", ..now() };
    assert!(write(&mut d, &p, lower, &clock(), &mut |_, _| {}).is_ok());
    assert!(d.log.iter().all(|&(o, _)| o < T * B));
}

/// Writes fail from the `fail_at`-th on, or the first is garbled; reads
/// fail once writing has begun when `fail_reads`
struct Faulty {
    d: Sparse,
    fail_at: Option<usize>,
    writes: usize,
    garble: bool,
    fail_reads: bool,
    syncs: usize,
}

impl SectorRead for Faulty {
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> io::Result<()> {
        if self.fail_reads && self.writes > 0 {
            return Err(io::Error::other("unplugged"));
        }
        self.d.read_at(offset, buf)
    }
}

impl SectorWrite for Faulty {
    fn write_at(&mut self, offset: u64, buf: &[u8]) -> io::Result<usize> {
        self.writes += 1;
        if self.fail_at.is_some_and(|n| self.writes >= n) {
            return Err(io::Error::other("I/O error"));
        }
        if self.garble && self.writes == 1 {
            let mut b = buf.to_vec();
            b[0x1d2] ^= 0xff;
            return self.d.write_at(offset, &b);
        }
        self.d.write_at(offset, buf)
    }
    fn sync(&mut self) -> io::Result<()> {
        self.syncs += 1;
        Ok(())
    }
}

#[test]
fn step_2_reads_back_or_is_put_back() {
    let mut d = mac_disk(T);
    let p = plan_mac(&mut d);
    let before = d.bytes(0, KEPT);
    let mut g = Faulty { d, fail_at: None, writes: 0, garble: true, fail_reads: false, syncs: 0 };
    let e = write(&mut g, &p, now(), &clock(), &mut |_, _| {}).unwrap_err();
    assert!(matches!(e, WriteError::Restored(_)) && !e.erased() && e.state() == "restored" && e.written(), "{e}");
    assert_eq!(g.d.bytes(0, KEPT), before, "the 4 MiB are back");
    // and when the put-back fails too
    let mut d = mac_disk(T);
    let p = plan_mac(&mut d);
    let mut g = Faulty { d, fail_at: Some(2), writes: 0, garble: true, fail_reads: false, syncs: 0 };
    let e = write(&mut g, &p, now(), &clock(), &mut |_, _| {}).unwrap_err();
    assert!(matches!(e, WriteError::PutBackFailed(_)) && e.erased() && e.state() == "other", "{e}");
    // unplugged after the first write: the read-back fails, the put-back too
    let mut d = mac_disk(T);
    let p = plan_mac(&mut d);
    let mut g = Faulty { d, fail_at: Some(2), writes: 0, garble: false, fail_reads: true, syncs: 0 };
    assert!(matches!(write(&mut g, &p, now(), &clock(), &mut |_, _| {}), Err(WriteError::PutBackFailed(_))));
    // every write refused (a volume Windows wouldn't let go of): nothing changed
    let mut d = mac_disk(T);
    let p = plan_mac(&mut d);
    let mut g = Faulty { d, fail_at: Some(1), writes: 0, garble: false, fail_reads: false, syncs: 0 };
    let e = write(&mut g, &p, now(), &clock(), &mut |_, _| {}).unwrap_err();
    assert!(matches!(e, WriteError::Restored(_)) && !e.erased() && e.state() == "restored", "{e}");
    assert!(e.to_string().contains("read back as they were"), "{e}");
    assert_eq!(g.d.bytes(0, KEPT), before, "untouched");
    assert_eq!(g.syncs, 1, "flushed before the blocks are read again");
}

/// The owner's numbers through the plan, on a sparse disk of his size
#[test]
fn the_owner_s_window() {
    let t = crate::classic::tests::T;
    let mut d = Sparse::new(mac_head(t), t * B);
    let f = mac_facts(t);
    let p = plan(&mut d, &f, &classify(&f), 1).unwrap();
    assert_eq!(p.newfs_args(), "newfs_msdos -F 32 -S 4096 -c 8 -r 898 -a 4096 -o 63 -v IPOD");
    assert_eq!(p.w, OWNER_W);
}

/// The two heads read from the owner's classic before its conversion
/// (PC/backup, read only): RW_CLASSIC_MAC_HEAD (stock, 14:22) and
/// RW_CLASSIC_MISPLACED_HEAD (16:46), each passing G4 for its layout
#[test]
fn g4_on_the_owner_s_heads() {
    let t = crate::classic::tests::T;
    if let Ok(path) = std::env::var("RW_CLASSIC_MAC_HEAD") {
        let head = std::fs::read(path).unwrap();
        let mut d = Sparse::new(head, t * B);
        let f = mac_facts(t);
        plan(&mut d, &f, &classify(&f), 1).unwrap();
    }
    if let Ok(path) = std::env::var("RW_CLASSIC_MISPLACED_HEAD") {
        let head = std::fs::read(path).unwrap();
        let mut d = Sparse::new(head, t * B);
        let f = facts(Scheme::Mbr, t * B, vec![sys(1024 * B, (t - 1024) * B, 0x0b, true)]);
        plan(&mut d, &f, &classify(&f), 1).unwrap();
    }
}
