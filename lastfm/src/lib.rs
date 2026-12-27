//! rw-lastfm: the core of RockWheel's Last.fm helper.
//!
//! RockWheel keeps a log of the songs played on the iPod, `/.scrobbler.log`
//! (Audioscrobbler Portable Player Logging 1.1). This crate reads it
//! ([`log`]), turns its local start times into UTC ([`time`]), signs in to
//! Last.fm and sends the plays ([`api`], session in [`store`]), remembers what
//! went out ([`ledger`]), and empties the log on the iPod once every play is
//! settled ([`send`]). No window, no background agent: those come with the
//! installer.

pub mod api;
pub mod fsutil;
pub mod ledger;
pub mod listenbrainz;
pub mod log;
pub mod send;
pub mod store;
pub mod time;

use std::path::PathBuf;

/// The installer app's identifier (app/tauri.conf.json): its data folder
pub const APP_ID: &str = "io.github.ssarkisy.rockwheel-installer";

/// `~/Library/Application Support/<app>/lastfm` on a Mac,
/// `%LOCALAPPDATA%\<app>\lastfm` on Windows: the ledger and the archive
/// belong to this computer and must not roam with a domain profile
pub fn default_data_dir() -> Option<PathBuf> {
    #[cfg(windows)]
    let base = dirs::data_local_dir();
    #[cfg(not(windows))]
    let base = dirs::data_dir();
    base.map(|d| d.join(APP_ID).join("lastfm"))
}
