//! The covers' file the firmware takes at its next Updating Library:
//! .rockbox/covers_inbox.dat, RWCI version 1, byte for byte as the firmware's
//! apps/covers_table.h documents it. Written beside it as a .tmp, made to
//! last, given its time and then put in its place by a rename.

use crate::volume::{sync_file, DirVolume, Volume};
use std::fs::{self, OpenOptions};
use std::io::{self, Write};
use std::path::{Path, PathBuf};
use std::time::SystemTime;

pub const INBOX: &str = "covers_inbox.dat";
pub const INBOX_TMP: &str = "covers_inbox.tmp";
const MAGIC: u32 = 0x4943_5752; // "RWCI"
const VERSION: u32 = 1;
const RGB565: u32 = 1;
const ALIGN: usize = 512;
/// COVERS_INBOX_MAX: entries, as the iPod's slots
pub const MAX_ENTRIES: usize = 26000;
const BLOCK_MAGIC: u32 = 0x5043_5752; // "RWCP"
/// how the colours are worked out (itunesdb.c COVERS_COLOUR_KIND): 2, of the
/// frame with no dark pixel's vote (cover_palette_colour()'s sum of 64), as
/// the slides of 128 and 88 that go with them. Firmware up to 2.2 takes only
/// 1, of its slide of 136 or 99, and makes this file's slides itself of the
/// frame and their colours of those slides; neither takes a slide of the
/// other's size.
pub const COLOUR_KIND: u32 = 2;
/// the bytes of each end of a picture its quick key is of
pub const QUICK_PART: usize = 4096;

pub const LARGE: u16 = 1;
pub const FRAME: u16 = 2;
pub const SLIDE: u16 = 3;
pub const ROW: u16 = 4;

/// zlib's CRC-32 and Adler-32, as the firmware's covers_crc32() and
/// covers_adler32()
pub fn crc32(data: &[u8]) -> u32 {
    let mut h = crc32fast::Hasher::new();
    h.update(data);
    h.finalize()
}

pub fn adler32(data: &[u8]) -> u32 {
    let (mut a, mut b) = (1u32, 0u32);
    for chunk in data.chunks(5552) {
        for &c in chunk {
            a += c as u32;
            b += a;
        }
        a %= 65521;
        b %= 65521;
    }
    b << 16 | a
}

/// covers_quick_key(): the CRC-32 of a picture's first and last 4 KB, one
/// sum, or of all of it under twice that
pub fn quick_key(data: &[u8]) -> u32 {
    let mut h = crc32fast::Hasher::new();
    if data.len() < 2 * QUICK_PART {
        h.update(data);
    } else {
        h.update(&data[..QUICK_PART]);
        h.update(&data[data.len() - QUICK_PART..]);
    }
    h.finalize()
}

/// A block: its header and pixels, padded to 32 bytes
pub fn block(kind: u16, w: u32, h: u32, pixels: &[u16], picture_crc: u32) -> Vec<u8> {
    let mut data = Vec::with_capacity(pixels.len() * 2);
    for p in pixels {
        data.extend_from_slice(&p.to_le_bytes());
    }
    let mut out = Vec::with_capacity(32 + data.len() + 31);
    out.extend_from_slice(&BLOCK_MAGIC.to_le_bytes());
    out.extend_from_slice(&kind.to_le_bytes());
    out.extend_from_slice(&0u16.to_le_bytes());
    out.extend_from_slice(&(w as u16).to_le_bytes());
    out.extend_from_slice(&(h as u16).to_le_bytes());
    out.extend_from_slice(&crc32(&data).to_le_bytes());
    out.extend_from_slice(&picture_crc.to_le_bytes());
    out.extend_from_slice(&[0u8; 12]);
    out.extend_from_slice(&data);
    while out.len() % 32 != 0 {
        out.push(0);
    }
    out
}

/// One picture of the file: its key, its sums, and its blocks (none for a
/// picture the iPod has, which its sums find)
#[derive(Clone)]
pub struct Entry {
    pub size: u32,
    pub quick: u32,
    pub crc: u32,
    pub adler: u32,
    pub blocks: Vec<u8>,
    pub colour: u32,
}

/// A file as built: its bytes, and how many of its entries have blocks
pub struct Built {
    pub bytes: Vec<u8>,
    pub made: usize,
}

/// The file's bytes for these entries, `side` the screen's large pictures'
/// box: sorted by size and quick key, two of one key both left out (they
/// can't be told apart by it; run() leaves out those of every picture it
/// found, these too)
pub fn build(mut entries: Vec<Entry>, side: u32, maker: &str) -> Built {
    entries.sort_by_key(|e| (e.size, e.quick));
    let mut kept: Vec<Entry> = Vec::with_capacity(entries.len());
    let mut i = 0;
    while i < entries.len() {
        let mut j = i + 1;
        while j < entries.len() && (entries[j].size, entries[j].quick) == (entries[i].size, entries[i].quick) {
            j += 1;
        }
        if j == i + 1 {
            kept.push(entries[i].clone());
        }
        i = j;
    }
    kept.truncate(MAX_ENTRIES);
    let count = kept.len();
    let index_end = 64 + 32 * count;
    let data_start = index_end.div_ceil(ALIGN) * ALIGN;
    let mut index = Vec::with_capacity(32 * count);
    let mut body = Vec::new();
    for e in &kept {
        let (offset, length) = if e.blocks.is_empty() {
            (0u32, 0u32)
        } else {
            let at = data_start + body.len();
            body.extend_from_slice(&e.blocks);
            while body.len() % ALIGN != 0 {
                body.push(0);
            }
            (at as u32, e.blocks.len() as u32)
        };
        for v in [e.size, e.quick, e.crc, e.adler, offset, length, e.colour, 0] {
            index.extend_from_slice(&v.to_le_bytes());
        }
    }
    let total = data_start + body.len();
    let mut head = Vec::with_capacity(64);
    for v in [MAGIC, VERSION, 64, side, RGB565, count as u32, total as u32, crc32(&index), COLOUR_KIND] {
        head.extend_from_slice(&v.to_le_bytes());
    }
    let mut maker16 = [0u8; 16];
    let m = maker.as_bytes();
    maker16[..m.len().min(16)].copy_from_slice(&m[..m.len().min(16)]);
    head.extend_from_slice(&maker16);
    let made = SystemTime::now().duration_since(SystemTime::UNIX_EPOCH).map(|d| d.as_secs() as u32).unwrap_or(0);
    head.extend_from_slice(&made.to_le_bytes());
    head.extend_from_slice(&0u32.to_le_bytes());
    let hcrc = crc32(&head);
    head.extend_from_slice(&hcrc.to_le_bytes());
    let mut out = head;
    out.extend_from_slice(&index);
    out.resize(data_start, 0);
    out.extend_from_slice(&body);
    Built { bytes: out, made: kept.iter().filter(|e| !e.blocks.is_empty()).count() }
}

/// The file into the iPod's .rockbox folder: written as a .tmp, flushed to
/// the disk, its time set to `time`, then renamed over any before it. A write
/// that fails (a full disk) leaves nothing; one cut short, only the .tmp,
/// which the firmware removes and doesn't take.
pub fn write(root: &Path, bytes: &[u8], time: SystemTime) -> io::Result<PathBuf> {
    let vol = DirVolume::new(root);
    let tmp = format!(".rockbox/{INBOX_TMP}");
    let dest = format!(".rockbox/{INBOX}");
    let _ = fs::remove_file(vol.full(&tmp));
    let written = (|| {
        let mut f = OpenOptions::new().write(true).create_new(true).open(vol.full(&tmp))?;
        f.write_all(bytes)?;
        sync_file(&f)?;
        f.set_modified(time)?;
        sync_file(&f)
    })();
    if let Err(e) = written.and_then(|_| vol.rename(&tmp, &dest)) {
        let _ = fs::remove_file(vol.full(&tmp));
        return Err(e);
    }
    // its time again on the file in its place: a FAT driver (msdosfs) may
    // not keep the .tmp's through the rename, and a later time would have
    // the iPod trust the quick keys of songs changed during the run. Not
    // set, no file.
    let again = OpenOptions::new().write(true).open(vol.full(&dest)).and_then(|f| {
        f.set_modified(time)?;
        sync_file(&f)
    });
    if let Err(e) = again {
        let _ = fs::remove_file(vol.full(&dest));
        return Err(e);
    }
    // the folder's entry too, where the system can
    #[cfg(unix)]
    if let Ok(d) = fs::File::open(vol.full(".rockbox")) {
        let _ = d.sync_all();
    }
    Ok(vol.full(&dest))
}

/// The size an inbox of these entries' blocks takes, for the room check
pub fn size_of(blocks: usize, entries: usize) -> u64 {
    (((64 + 32 * entries).div_ceil(ALIGN) * ALIGN) + blocks) as u64
}

/// The bytes a picture's blocks take, aligned as in the file
pub fn aligned(len: usize) -> usize {
    len.div_ceil(ALIGN) * ALIGN
}
