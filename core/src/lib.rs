//! rw-core: the RockWheel Installer's engine, with no window dependencies.
//!
//! - What is connected and what is on it: [`discover`], [`state`]; which of
//!   the two iPods RockWheel runs on it is: [`model`].
//! - The latest release and its files: [`release`], [`source`].
//! - What the iPod's disk holds, read without writing: [`fwpart`], [`diskinfo`]
//!   ([`authopen`] on a Mac, `linux_disk` through [`udisks`] on Linux),
//!   [`patcher`] and [`inspect`] for the helper.
//! - The bootloader's write, by ipodpatcher's steps: [`bootwrite`]; a
//!   Mac-formatted iPod converted to FAT32 first: [`convert`].
//! - The iPod classic: its views and layouts, its conversion, Apple's
//!   description, the firmware's bootloader report and the DFU: [`classic`].
//! - The copy and its check: [`archive`], [`volume`], [`install`], the
//!   extra games one by one: [`games`]; then [`eject`].
//! - Playlist folders from Music or iTunes: [`folders`].
//! - Which iPod a volume belongs to, and its name, for the device card:
//!   [`sysinfo`], [`itunesdb`].
//! - Covers for the songs outside Finder, made for the firmware to take:
//!   [`covers`].
//! - Send Logs and the damaged files' report, from the iPod's own logs:
//!   [`logs`].

pub mod archive;
#[cfg(all(target_os = "macos", feature = "authopen"))]
pub mod authopen;
pub mod bootloaders;
pub mod bootwrite;
pub mod classic;
pub mod convert;
#[cfg(feature = "covers")]
pub mod covers;
pub mod diskinfo;
pub mod discover;
pub mod eject;
pub mod folders;
pub mod fwpart;
pub mod games;
pub mod inspect;
pub mod install;
pub mod itunesdb;
#[cfg(feature = "covers")]
pub mod logs;
#[cfg(all(target_os = "linux", feature = "udisks"))]
pub mod linux_disk;
pub mod model;
#[cfg(target_os = "macos")]
pub mod mac_volume;
pub mod patcher;
pub mod rawdisk;
pub mod release;
pub mod report;
pub mod source;
pub mod state;
pub mod sysinfo;
pub mod udisks;
pub mod version;
pub mod volume;

#[cfg(test)]
pub(crate) mod testvol;
#[cfg(all(test, target_os = "linux", feature = "udisks"))]
mod linux_root;
