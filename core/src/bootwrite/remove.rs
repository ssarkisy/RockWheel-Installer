//! Taking the bootloader out of an iPod Video's or photo's firmware
//! partition, as ipodpatcher's `delete_bootloader()` does: directory entry 0
//! (OSOS) gets len = its entryOffset, entryOffset 0 and the 32-bit sum of
//! those first bytes of OSOS, Apple's firmware, which the bootloader was put
//! after. One sector changes, the directory's; the bootloader's bytes stay
//! where they are, outside OSOS's length.
//!
//! Right before the write the sector must still hold what the plan read;
//! after it the sector is read back, and on any difference its old bytes go
//! back.

use super::{read, sum32, write_all_at, BootError, SectorWrite};
use crate::bootloaders;
use crate::fwpart::{read_layout, Scheme, SectorRead};
use crate::model::PatcherModel;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Removal {
    pub model: PatcherModel,
    pub sector: u32,
    /// The directory's sector, a byte offset on the disk
    pub at: u64,
    pub before: Vec<u8>,
    pub after: Vec<u8>,
    /// The bootloader's name in the app's table, if it is one there
    pub known: Option<&'static str>,
    pub bootloader_bytes: u32,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum RemoveError {
    /// Before anything was written
    Refused(BootError),
    /// Nothing changed: the sector isn't as planned, or the write failed
    /// and the old bytes are back
    Unchanged(String),
    /// The write and putting the old bytes back both failed
    Damaged(String),
}

impl std::fmt::Display for RemoveError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            RemoveError::Refused(e) => write!(f, "{e}"),
            RemoveError::Unchanged(d) => write!(f, "nothing was changed: {d}"),
            RemoveError::Damaged(d) => write!(f, "the firmware partition's directory may be damaged: {d}"),
        }
    }
}

fn le32(b: &[u8], at: usize) -> u32 {
    u32::from_le_bytes(b[at..at + 4].try_into().expect("four bytes"))
}

/// What the removal writes, read from the disk; refused when there is no
/// bootloader, or the layout isn't the one ipodpatcher's removal assumes
pub fn plan(d: &mut impl SectorRead, sector: u32) -> Result<Removal, BootError> {
    let l = read_layout(d, sector).map_err(|e| BootError::Layout(e.to_string()))?;
    if l.scheme != Scheme::Dos {
        return Err(BootError::MacFormatted);
    }
    let model = PatcherModel::from_fw_model(l.osos().vers >> 8).ok_or(BootError::NotSupported)?;
    if l.osos_index != 0 {
        return Err(BootError::Unusual("OSOS isn't the first image".into()));
    }
    let o = l.images[0];
    if o.entry_offset == 0 {
        return Err(BootError::Unusual("no bootloader is installed".into()));
    }
    let boot_len = o
        .len
        .checked_sub(o.entry_offset)
        .filter(|&n| n > 0 && n as usize <= super::MAX_BOOTLOADER)
        .ok_or_else(|| BootError::Unusual(format!("entryOffset {:#x}, len {:#x}", o.entry_offset, o.len)))?;
    let ss = sector as u64;
    let osos = l.fw_offset + o.dev_offset as u64;
    if !osos.is_multiple_of(ss) || osos + o.len as u64 > l.fw_start + l.fw_size {
        return Err(BootError::Unusual("OSOS isn't inside the firmware partition on a sector".into()));
    }
    let x = l.dir_offset % ss;
    if x + 40 > ss {
        return Err(BootError::Unusual("the directory entry crosses a sector".into()));
    }
    // ipodpatcher reads OSOS's first entryOffset bytes, padded to a sector
    let firmware = read(d, ss, osos, o.entry_offset as usize)?;
    let sum = sum32(&firmware);
    let boot = read(d, ss, osos + o.entry_offset as u64, boot_len as usize)?;
    let known = bootloaders::by_payload_hash(&crate::archive::sha256_bytes(&boot)).map(|k| k.name);
    let at = l.fw_start + l.dir_offset - x;
    let before = read(d, ss, at, sector as usize)?;
    let x = x as usize;
    // the entry as read_layout() read it, or the sector isn't the directory's
    if le32(&before, x + 16) != o.len || le32(&before, x + 24) != o.entry_offset {
        return Err(BootError::Unusual("the directory's sector isn't as read".into()));
    }
    let mut after = before.clone();
    after[x + 16..x + 20].copy_from_slice(&o.entry_offset.to_le_bytes());
    after[x + 24..x + 28].copy_from_slice(&0u32.to_le_bytes());
    after[x + 28..x + 32].copy_from_slice(&sum.to_le_bytes());
    Ok(Removal { model, sector, at, before, after, known, bootloader_bytes: boot_len })
}

/// The removal's one sector, written when the disk still holds what the
/// plan read, then read back
pub fn write(d: &mut impl SectorWrite, r: &Removal) -> Result<(), RemoveError> {
    let ss = r.sector as u64;
    let now = read(d, ss, r.at, r.before.len()).map_err(|e| RemoveError::Unchanged(e.to_string()))?;
    if now != r.before {
        return Err(RemoveError::Unchanged("the directory changed since it was read".into()));
    }
    let wrote = write_all_at(d, r.at, &r.after).and_then(|_| d.sync());
    let back = wrote.as_ref().ok().and_then(|_| read(d, ss, r.at, r.after.len()).ok());
    if back.as_deref() == Some(&r.after[..]) {
        return Ok(());
    }
    let why = match wrote {
        Err(e) => format!("the write failed: {e}"),
        Ok(()) => "the sector read back differs".to_string(),
    };
    let put = write_all_at(d, r.at, &r.before).and_then(|_| d.sync());
    // as it was, whatever the put-back's answer: unchanged
    match read(d, ss, r.at, r.before.len()) {
        Ok(b) if b == r.before => Err(RemoveError::Unchanged(why)),
        _ => Err(RemoveError::Damaged(format!("{why}; putting it back: {}", put.err().map_or("read back differs".into(), |e| e.to_string())))),
    }
}

#[cfg(test)]
mod tests {
    use super::super::testimg::{bootloader, build, Layout};
    use super::super::MemDisk;
    use super::*;

    /// A disk that fails its writes, or writes something else
    struct Bad {
        d: MemDisk,
        fail: bool,
        garble: usize,
    }

    impl SectorRead for Bad {
        fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> std::io::Result<()> {
            self.d.read_at(offset, buf)
        }
    }

    impl SectorWrite for Bad {
        fn write_at(&mut self, offset: u64, buf: &[u8]) -> std::io::Result<usize> {
            if self.fail {
                return Err(std::io::Error::other("refused"));
            }
            if self.garble > 0 {
                self.garble -= 1;
                let mut b = buf.to_vec();
                b[0] ^= 1;
                return self.d.write_at(offset, &b);
            }
            self.d.write_at(offset, buf)
        }
        fn sync(&mut self) -> std::io::Result<()> {
            Ok(())
        }
    }

    fn with_boot(len: u32) -> Vec<u8> {
        build(&Layout::owner(0x736000 + len, 0x736000), Some(&bootloader(len as usize, 3)), 7)
    }

    #[test]
    fn one_sector_changes_and_stock_has_nothing_to_remove() {
        let img = with_boot(51_988);
        let mut d = MemDisk(img.clone());
        let r = plan(&mut d, 2048).unwrap();
        assert_eq!((r.model, r.bootloader_bytes, r.known), (PatcherModel::Video, 51_988, None));
        write(&mut d, &r).unwrap();
        let changed: Vec<usize> = (0..img.len()).filter(|&i| img[i] != d.0[i]).collect();
        assert!(!changed.is_empty() && changed.iter().all(|&i| (i as u64) >= r.at && (i as u64) < r.at + 2048));
        // now Apple's alone: nothing to remove
        assert!(matches!(plan(&mut d, 2048), Err(BootError::Unusual(_))));
        let stock = build(&Layout::owner(0x736000 - 1000, 0), None, 1);
        assert!(matches!(plan(&mut MemDisk(stock), 2048), Err(BootError::Unusual(_))));
    }

    #[test]
    fn a_changed_disk_or_a_failed_write_leaves_it_as_it_was() {
        let img = with_boot(40_000);
        let r = plan(&mut MemDisk(img.clone()), 2048).unwrap();
        // another disk now
        let other = with_boot(41_000);
        let mut d = MemDisk(other.clone());
        assert!(matches!(write(&mut d, &r), Err(RemoveError::Unchanged(_))));
        assert_eq!(d.0, other);
        // the write refused: the disk reads as it was
        let mut b = Bad { d: MemDisk(img.clone()), fail: true, garble: 0 };
        assert!(matches!(write(&mut b, &r), Err(RemoveError::Unchanged(_))));
        // written wrong once: put back
        let mut b = Bad { d: MemDisk(img.clone()), fail: false, garble: 1 };
        assert!(matches!(write(&mut b, &r), Err(RemoveError::Unchanged(_))));
        assert_eq!(b.d.0, img);
        // wrong twice: damaged
        let mut b = Bad { d: MemDisk(img.clone()), fail: false, garble: 2 };
        assert!(matches!(write(&mut b, &r), Err(RemoveError::Damaged(_))));
    }
}
