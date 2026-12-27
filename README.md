# RockWheel, the app

The RockWheel app (this repository, RockWheel-Installer) is a window that installs and updates [RockWheel](https://github.com/ssarkisy/RockWheel)
on an iPod Video or, since 2.0, an iPod photo, and since 3.0 an iPod classic
(beta), for macOS, Windows and, since 1.1, Linux (an AppImage for x86_64). It
finds the iPod, shows the installed and the latest version, checks the iPod's
disk, and updates RockWheel on an iPod that already starts it: the release by
its exact tag (or a folder), the room check, the copy, a check of the copy
read back from the iPod, and the eject. A first install also writes the
bootloader, by ipodpatcher's own steps on a Video or a photo, and through the
ROM's update mode (DFU) on a classic. Remove RockWheel… takes the bootloader
out again and leaves the files.
The iPod's card has an Eject button (⏏), as do the done screens: it lets the
Last.fm helper finish a send and holds the next one off, then ejects the whole
disk, and says which process holds it when one does.
Its Options column, always beside the main screen, adds or takes off the extra games, all of them or
the ones ticked in its list, as the scripts' `--games`, `--games=<names>` and `--no-games` do (the
choice is kept on the iPod for later updates), brings playlist folders over from Music or
iTunes, as their `--folders` does, says in one line what the iPod's covers
need (covers that haven't synced yet, pictures only the app can make, songs
without artwork on the computer, soft main-menu covers), and makes the
covers of its sideloaded songs (copied onto it without syncing) for the
iPod to take at its next Updating Library. On a Mac
it converts a Mac-formatted iPod to FAT32 after the person types ERASE, as
install.sh does, then installs; on Windows such an iPod is refused with what
to do (restore it in iTunes on that PC), and on Linux too (restore it in
iTunes on a PC, or convert it with the app on a Mac). A classic converts on
all three systems, in Apple's own layout ("The iPod classic" below). Linux has no Last.fm
helper yet and no playlist folders (no Music or iTunes to read): Options
doesn't show them there.

On Linux the app needs no helper with administrator rights and no
ipodpatcher: udisks2, the system's disk service, finds the iPod, and opens
its disk for the app's own process after polkit asks for an administrator's
password (`Block.OpenDevice`), as authopen does on a Mac. The window says
beforehand that the system will ask, since the dialog's words are udisks'
own.

The app is called RockWheel wherever a person sees it. Its bundle identifier
stays `io.github.ssarkisy.rockwheel-installer`, so its data folder, the
permissions macOS gave it and its keychain entries carry over from the builds
named RockWheel Installer.

This README is for developers.

## Where things are

| Path | What |
|---|---|
| `core/` | `rw-core`: the engine, no window code. Finding the iPod (`discover/`), the main screen's rules (`state.rs`), versions (`version.rs`), the latest release with its one-hour cache (`release.rs`), parsers for `ipodpatcher --list` (`patcher.rs`) and for the partition table and image directory (`fwpart.rs`), the helper's arguments and report (`inspect.rs`). |
| `core/src/source.rs`, `archive.rs`, `bootloaders.rs` | The files: a release by exact tag with SHA256SUMS and SHA256SUMS-games checked and a cache by tag, or a folder (install.sh's `--from`); rockbox.zip's entries, checked before anything is written; the bootloaders the app knows, by hash. |
| `core/src/games.rs` | The extra games one by one: the games the app knows (and those a release had once), each archive file's game by buildzip.pl's rule, the choice on the iPod (`.rockbox/no-extra-games` for none, `.rockbox/extra-games` naming some), and which files a run writes and takes off: only known names in `.rockbox/rocks/games`, never the firmware's, so high scores and saves stay. |
| `core/src/install.rs`, `volume.rs` | The copy and its check: the room formula, another Rockbox moved aside once the person agrees, the `.install-incomplete` mark, temporary name and rename per file, rockbox.ipod last, the CRC32 check read past the computer's cache, one rewrite on a mismatch. Tests run on folders, on FAT32 image files (the `fatfs` crate, in-process) and through injected faults (`testvol.rs`). |
| `core/src/authopen.rs`, `diskinfo.rs`, `mac_volume.rs`, `eject.rs` | Mac: the disk opened through `/usr/libexec/authopen` and read in the app's process; the volume's remount before the check (within 40 s from its start, a diskutil call already running waited for, what a mount that ran longer mounted still looked at, and ended by Stop: an unmount refused for a moment tried again, never on a partition not confirmed to be the iPod's; the volume followed to the disk number it comes back under only when the USB device, the disk's size and the volume's UUID, place and size are the iPod's; a volume mounted only once it is found to be the iPod's, and `diskutil mount` sent at most twice, as each send to a dirty volume runs a repair; the rules tested on a hand-written stand-in for diskutil with its own clock, and on FAT32 disk images with `RW_MAC_IMAGE_TESTS=1 cargo test -p rw-core --lib mac_volume -- --ignored`). Every system: what the disk says (model, bootloader by hash), and the eject. |
| `core/src/udisks.rs`, `discover/linux.rs`, `linux_disk.rs` | Linux (rw-core's `udisks` feature, zbus): udisks2's objects as plain data (tests build them from saved answers), the USB drive that says iPod and its FAT32 volume, its USB product ID from sysfs; the whole disk opened by `Block.OpenDevice` behind one `Opener` interface (a pkexec helper could replace udisks there): read-only for the check, read-write with O_EXCL for the bootloader after the volumes are unmounted through udisks, both with O_DIRECT through an aligned buffer; polkit keeps the password for the app's process a few minutes, so the second usually isn't asked; the volume mounted again after. The copy's check reads with O_DIRECT (`volume.rs`); the eject unmounts through udisks, then powers the drive off (`Drive.PowerOff`, else `Eject`) and names a process of the user's that holds the volume. A debug build takes `RW_DEV_DISK=/dev/loopN` as an iPod, for a Linux VM. |
| `core/src/linux_root.rs` | Linux tests that need root (ignored; `RW_LINUX_ROOT_TESTS=1`, "Linux tests as root" below): O_DIRECT on a FAT32 loop device sees what a cached read doesn't, an update cut by a device-mapper error target and then finished, and the bootloader through udisks on synthetic Video images byte for byte as ipodpatcher for Linux writes it. |
| `core/src/model.rs` | The three iPods: the Video (`ipodvideo`, model 0xb0), the photo (`ipodcolor`, 0x60) and the classic (`ipod6g`, USB product 0x1261): the Video's and the photo's `.ipod` headers, the release's file names for each, and which one a volume says it is (its firmware's target, SysInfoExtended, SysInfo). |
| `core/src/classic/` | The classic (SPEC C1–C7): what the system and the disk say of it, without privilege, as two views (Apple's disk mode, W; a bootloader's or RockWheel's USB mode, P) and a layout (`mod.rs`), and from them the action and whether the DFU is required or offered, row by row as SPEC §1.4; the conversion to FAT32 in Apple's own place (`layout.rs`, `convert.rs`: the window's MBR, the window's first 4 MiB kept, in the plan and in the app's cache folder, and put back when the new MBR doesn't read back, then the format as Apple's `newfs_msdos` writes it at 4096-byte sectors); the description Finder needs, read in Apple's disk mode (`describe.rs`); the firmware's report of its bootloader, `.rockbox/bootloader-info.txt` (`report.rs`, C4); the DFU sender, its watchers on each system and the Linux udev rule (`dfu/`), checked against a mock device and, in `dfu/oracle.rs` (`RW_MKS5LBOOT_DIR`), byte for byte against mks5lboot's ipoddfu.c; and `cli.rs`, rwclassic's commands. The two oracles of the conversion (`oracle.rs`) run only on image files. |
| `core/src/bin/rwclassic.rs` | `rwclassic`, the classic's engine for install.sh and install.ps1 (SPEC C7): `find`, `plan`, `convert`, `describe` and `dfu`, one `key=value` per line, with the app's own code. `cargo xtask rwclassic <triple>` builds it under its release name. |
| `core/src/bootwrite/remove.rs` | Remove RockWheel… on a Video or a photo, as ipodpatcher's `delete_bootloader()`: one directory sector rewritten, read back, and its old bytes put back on any difference. |
| `core/src/bootwrite.rs`, `core/oracle/` | The bootloader's write: exactly ipodpatcher's `add_bootloader` for the Video and the photo, its image moving included (the photo's AUPD follows its firmware directly, so every write there moves it), with a backup on the computer first (the moved bytes too: up to 16 MB as hex in its JSON, more in a binary `moved.bin` beside it, checked chunk by chunk, after a check that the computer has room, and removed once the write is settled), an identity check right before, a read-back and a restore. The oracle test compiles ipodpatcher.c (vendored, unchanged) against a file-backed I/O layer and requires the same resulting image, byte for byte. It needs `cc`. Two ignored tests do the same on dumps of a real photo's firmware partition (`RW_PHOTO_DUMPS`, `RW_PHOTO_V40`; read only), one of them against what ipodpatcher did on that iPod. |
| `core/src/convert.rs`, `core/oracle/convert.c`, `core/oracle/newfs-shim.c` | A Mac-formatted iPod to FAT32: ipodpatcher's `--convert` partition table (the MBR in sector 0, the Apple map's sectors zeroed) and the music partition's FAT32 exactly as Apple's `newfs_msdos` writes it with install.sh's options (32 KB clusters, the first FAT and the clusters on 4 MiB, wipefs's zeros), on the whole-disk descriptor; only a map it knows (the map itself, free space, one firmware partition, one HFS+ partition after it), only when the bootloader's write would follow, the identity checked right before, the table read back and put back, the format read back. One oracle test compiles ipodpatcher.c's `write_dos_partition_table` against the file-backed I/O layer and requires the same table; an ignored one (macOS) runs Apple's own `newfs_msdos` on image files (a copied, ad-hoc signed x86_64 slice under Rosetta, with a shim that answers the disk ioctls for one file and refuses any device) and requires the same sectors; another (`RW_MACPOD_HEAD`) reads the head of the owner's Video from before its conversion. |
| `core/src/folders.rs`, `core/src/folders/read-folders.ps1` | Playlist folders: install.sh's AppleScript (osascript) on a Mac; on Windows install.ps1's iTunes COM code, as `read-folders.ps1` beside the app in Program Files, run by PowerShell 5.1 with `-File` and printing hex digits; the answer parsed and checked, and `.rockbox/playlist_folders.txt` written whole under a temporary name and renamed. The tests run osascript on scripts that only return fixtures, never on Music; with PowerShell 7 at hand (`RW_PWSH`), the script runs against a stub of iTunes. |
| `core/src/sysinfo.rs`, `itunesdb.rs` | The device card: the iPod's family from `SysInfoExtended`, read as a stream of plist events with its nesting capped, and its name, the master playlist's title in `iTunesDB`, by a bounded walk of its records. Both are read as the user, without following a link; anything malformed gives the defaults. |
| `core/src/covers/` | Covers for the songs outside Finder, made on the computer for the iPod's next Updating Library: each song's own picture where the firmware's parsers find it (`tags.rs`, checked against the firmware's `warble -m`), else its folder's image by the firmware's search (`folder.rs`); decoded (JPEG baseline and progressive, PNG, BMP) and made into every part the iPod makes, at its screen's sizes, with the firmware's rounding and colour (`pictures.rs`); written as `.rockbox/covers_inbox.dat` under a temporary name, given the time the reading began less 2 s, and renamed (`inbox.rs`). Music files are only read. Room short, the pictures the iPod can't read itself go first; no room, no file. `state.rs` reads what Options' Covers card says, with no song's file read: iTunesDB's tracks and ArtworkDB's images as the firmware's import reads them, the frames' files by their sizes, so that its count of covers that haven't synced yet is the firmware's (RockWheel 2.2.0's `art_waiting()`); Rebuild Synced Covers' folder set aside; the firmware's record of the sideloaded songs' pictures it couldn't show (`covers_songs.dat`) less those the app's file has; synced songs without the computer's artwork; on the Video, covers without the main menu's frame while its description lists it. An iTunesDB not read whole, a failed read or files that change under it give no line. It is rw-core's default `covers` feature: the privileged helper and the Last.fm helper are built without it and without its decoders. |
| `core/src/report.rs` | "Copy Report": the text for an issue, without the serial number, the computer's name or home paths. |
| `core/src/bin/rw-core-cli.rs` | A test CLI: `state`, `volume <folder>`, `latest`, `parse-list <file>`, `read-image <file>`, `fetch <tag>`, `plan`/`install`/`check --volume <folder> (--tag <tag> \| --from <path>) [--games keep\|add\|remove\|<name>,<name>]`, `mark <folder>`, `folders <saved answer> [--hex] [--volume <folder>]`, `covers --volume <folder> [--dry-run] [--free <bytes>]`, `covers-state --volume <folder>`, `covers-tags <file>...`. It runs on folders only and refuses anything under /Volumes. |
| `helper/` | `rw-helper`, the only part that runs with administrator rights. It takes an action and a disk number (`inspect PhysicalDrive2`; `add-bootloader PhysicalDrive2 <volume serial>`; `remove-bootloader PhysicalDrive2`; on a Mac `convert disk4 <identity>`; for a classic `classic-convert` and `classic-describe`), nothing else, and writes into the empty launch folder it is started in, every file created new. `inspect` reads (the bundled ipodpatcher's `--list`, and the directory directly); `add-bootloader` writes the bootloader built into it with `rw_core::bootwrite` on its own descriptor, on a first install (Windows, and a Mac where authopen can't write), and returns its plan as the backup. `convert` (a Mac where authopen can't write) converts a Mac-formatted iPod with `rw_core::convert`, only the disk whose plan has the identity the app read. On a Mac root runs only a private copy of the helper, checked against a SHA-256 built into the app. |
| `lastfm/` | `rw-lastfm`: the Last.fm and ListenBrainz helper's core. It reads the iPod's `.scrobbler.log`, signs in to Last.fm through the browser or validates a ListenBrainz user token (with optional custom server URL; credentials in Keychain or Credential Manager), sends plays in batches with a shared ledger so nothing goes twice across either or both services, imports past ListenBrainz listens into `.rockbox/history/lastfm.dat` (`RWLF`) for on-device Listening History & Highlights, and empties `.scrobbler.log` once every enabled service has settled its plays. `rw-lastfm` is its test CLI. |
| `agent/` | `rw-lastfm-agent`, the Last.fm helper. It is a small native program with no WebView and an icon in the menu bar (Mac) or the notification area (Windows) while "Send my plays to Last.fm" is on. When a RockWheel iPod is mounted (DiskArbitration, `WM_DEVICECHANGE`), it sends its log with `rw-lastfm`; plays left unanswered go again 10 minutes later while it stays connected. Its menu has the last send, Send Now (which always answers, with a notification or, where they aren't shown, an alert), Open RockWheel…, Start at Login and Quit. Start at login is SMAppService on macOS 13 and later, a LaunchAgent on 11 and 12, and the user's Run key on Windows, always read back from the system. On a Mac it is its own app, `RockWheel.app/Contents/Library/LoginItems/RockWheel Last.fm.app`; on Windows `rw-lastfm-agent.exe` sits beside the app. The window runs its commands (`sign-in`, `sign-out`, `login-item`, `send-now`, `info`) and shares its files in rw-lastfm's data folder (`agent/src/files.rs`), so only the helper's own program touches the session. Its menu and notifications use the window's catalog messages `lastfm.agent`, which the window writes into its settings. The helper formats them itself (`message.rs`, `plural.rs`, checked against `Intl.PluralRules`); without them it uses English. On a Mac it logs what macOS answers about its notifications and writes their state (`notifications.json`); when they are on in Options and off in System Settings, Options says so beside a button to the helper's own page there. |
| `app/ui/i18n.js`, `app/ui/i18n/` | The window's languages. A catalog per language (`<tag>.js`: strict JSON inside `I18N.add`) with ICU-style messages (`{name}`, `{n, plural, …}` with each CLDR category of the language, `{x, select, …}`), English (UK) as the source and fallback; `args.js` names the arguments of the messages the window calls as functions. The language follows the system's preferred languages (asked from Rust) unless one is chosen in Options. Apostrophes are literal: there is no ICU quoting. Numbers are grouped as RockWheel's firmware groups them, by each catalog's `digitGroup` (the firmware's LANG_DIGIT_GROUP: four digits whole or not, and the separator), not by the system's ICU, which may not know the language. `app/tests/i18n.rs` checks every catalog against English (keys, arguments, plural categories, selects, the file's exact template) and that each one is in the bundles; with deno installed it also runs `app/tests/i18n-check.js`, which formats every message with i18n.js itself and checks the language matching. To add a language: add its catalog, its line in `i18n.js`'s `LANGS`, its CLDR categories in the test, and its entry in `app/i18n-bundle.json` (its NSIS language or null, and its `.lproj` if that isn't its tag); for an NSIS language Tauri doesn't wire, add `app/nsis/<Language>.nsh` with Tauri's 27 strings. Then run `python3 -I scripts/make-infoplist-strings.py`, which writes the `InfoPlist.strings` and `tauri.conf.json`'s lists of them and of the setup's languages. |
| `app/macos/*.lproj`, `app/nsis/`, `app/i18n-bundle.json` | macOS's own texts per language (`InfoPlist.strings`: the Music and removable-volume questions), made from the catalogs by `scripts/make-infoplist-strings.py`; NSIS strings for the setup's languages Tauri has no file for, and Hebrew, whose file Tauri 2.10 ships but doesn't use; each catalog's `.lproj` and NSIS language. |
| `app/src/flow/classic.rs`, `app/src/dfu.rs`, `app/src/remove.rs` | The classic's run (its conversion after ERASE, the version gate, the description, the files, then the DFU when §1.4 requires it), one DFU attempt as the window's update-mode screen starts it, and Remove RockWheel… on any of the three. |
| `app/` | The Tauri 2 app. `src/` has the commands, the run of an update (`flow.rs`), the app's own updates (`updater.rs`, "Updates" below), the Covers card's reading and Make Covers for the sideloaded songs (`covers.rs`: the reading again once the watched files, the frames' files among them, have changed and settled, a failed one not repeated while they stay; none started during an install, Make Covers, Bring Over or an eject, which stop one under way; the run with no install or Bring Over meanwhile, the Last.fm helper held off, Stop with nothing written) and the elevation for the helper (`elevate.rs`: `ShellExecuteExW` "runas" on Windows; the osascript path, unused on a Mac now), the words the window hands the Rust side for the password prompts, the folder picker and the Mac's menu bar (`texts.rs`, `menu.rs`); `ui/` is static HTML, CSS and JS, with its words in `ui/i18n/`. |
| `app/tauri.linux.conf.json`, `scripts/appimage.sh`, `.github/workflows/linux.yml` | Linux: the AppImage bundle (no sidecars; `cargo xtask prepare` only checks the bootloaders), then the script that writes the bundled libraries' notices into it and packs it with a pinned runtime ("The Linux AppImage" below); the GitHub Actions workflow that builds it, ipodpatcher and rwclassic for Linux, and SHA256SUMS-linux, run by hand. |
| `app/src/linux.rs` | Linux: WebKitGTK's NVIDIA quirk (`WEBKIT_DISABLE_DMABUF_RENDERER`, and on Wayland `__NV_DISABLE_EXPLICIT_SYNC`, unless set already) and links opened with `xdg-open` without the AppImage's library variables. The system's languages come from `LANGUAGE`, `LC_ALL`, `LC_MESSAGES` and `LANG` (`texts.rs`). |
| `app/tauri.conf.json` | The app's configuration. `app/tauri.bundle.json` adds the two sidecars (`rw-helper`, `ipodpatcher`) for bundling, and on a Mac the Last.fm helper's app in `Contents/Library/LoginItems`. `app/tauri.windows.conf.json`, which Tauri merges for a Windows target, adds `read-folders.ps1` and `rw-lastfm-agent.exe` to the resources, so that the setup puts them beside the app. It also adds `app/nsis/hooks.nsh`, which closes the running helper before an install or uninstall. Its start at login is left as it is on an uninstall: a manual upgrade runs the old uninstaller first, and must not turn it off. `app/tauri.test.json` names a test build ("A test build with a local release"). |
| `xtask/` | Build steps: `cargo xtask record-patcher`, `prepare`, `dmg` (the disk image, with the app's icon as its volume icon), `build` (the release build), `updater-archive`, `updater-sign` and `latest-json` ("Updates"). |
| `app/icons/`, `scripts/make-icons.py` | The app's icons and their SVG sources: the 1024 px master on macOS's icon grid, a Windows master, and the 16 and 32 px icons drawn on their own pixel grid. The script makes `icon.icns`, `icon.ico` and Tauri's PNGs from them (rsvg-convert, and iconutil on a Mac). |
| `vendor/ipodpatcher/SHA256SUMS`, `vendor/bootloader/SHA256SUMS` | The SHA-256 of the ipodpatcher binaries that go into the bundle, and of the bootloader rw-core builds in. The binaries themselves are not committed. |
| `scripts/sign-mac.sh` | Signing and notarization with your own Developer ID. |
| `scripts/make-test-release.py` | A served release folder for a test build ("A test build with a local release"). |
| `deny.toml`, `deny-gplv2.toml` | Licence checks: the whole workspace for the app (GPLv3), and the engine, the helper and the Last.fm crate each on their own (GPLv2). |

## What you need

- Rust stable (`rustup`), and the Tauri CLI: `cargo install tauri-cli --version '^2' --locked`.
- Mac: Xcode's Command Line Tools; for a universal build, `rustup target add x86_64-apple-darwin`.
- Windows: Rust with the MSVC toolchain (Visual Studio Build Tools, "Desktop development with C++"). WebView2 is part of Windows 11; the setup installs it on Windows 10 when it's missing.
- Windows setup made on a Mac (experimental in Tauri): `rustup target add x86_64-pc-windows-gnu`, and `brew install mingw-w64 nsis`.
- Linux (Ubuntu 22.04, the AppImage's oldest system): `libwebkit2gtk-4.1-dev libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev`, and `file` and `curl` for the AppImage. The app needs udisks2 when it runs; the tests don't.

Node isn't needed: the window is static files.

## Building

The ipodpatcher binaries and the bootloader come from a RockWheel release,
once per new release of them:

    cargo xtask record-patcher "<release folder with ipodpatcher, ipodpatcher.exe, bootloader-ipodvideo.ipod and bootloader-ipodcolor.ipod>"

This copies them into `vendor/ipodpatcher/` and `vendor/bootloader/` and
writes their SHA-256 into each folder's `SHA256SUMS`. A release folder
without the photo's bootloader (before 2.0) leaves the vendored one as it is.
A bundle build refuses files that don't match the record, and needs both
bootloaders. rw-core builds them in; each is also checked against
`core/src/bootloaders.rs`'s table for its model wherever it is used.

Tests, lints, licences and a debug build:

    cargo test --workspace
    cargo clippy --workspace --all-targets
    cargo deny check
    for c in core helper lastfm; do cargo deny --manifest-path $c/Cargo.toml --config deny-gplv2.toml check; done
    cargo build --workspace

The tests touch no disk: the volume is a folder in the temporary directory or
a FAT32 image file read and written in-process.

The Mac app, universal and ad-hoc signed, then its disk image:

    cargo xtask build --target universal-apple-darwin --config app/tauri.bundle.json --bundles app
    cargo xtask dmg

`cargo xtask build` is `cargo tauri build` for a release: it remaps the build
account's home folder (and `CARGO_HOME` when it is elsewhere) out of every
binary (`--remap-path-prefix`, in `CARGO_ENCODED_RUSTFLAGS`, which the
helpers' builds inherit), so the crates' paths in the binaries name no
account. It refuses a test build's settings (the `test-release-source`
feature or `--all-features`, `app/tauri.test.json` or any configuration,
`app/tauri.<os>.conf.json` and `TAURI_CONFIG` included, that lets the updater
use http or names a `.test` identifier, a debug build, `RW_UPDATER_TEST_PUBKEY`)
and tauri.conf.json's placeholder for the updater's public key ("Updates"
below), then checks the built app: its identifier, and none of a test build's
address, code or the placeholder key in its binary. `cargo xtask build --local …`
takes the placeholder, for a build that stays on this computer and can't
install updates.

The app is `target/universal-apple-darwin/release/bundle/macos/RockWheel.app`,
the image is in `…/bundle/dmg/`. `cargo xtask dmg` uses `hdiutil makehybrid`, which
mounts nothing. Tauri's own `--bundles dmg` works too, but mounts a temporary image
under /Volumes and asks Finder to arrange its window (macOS asks once to let the
terminal control Finder).

The Windows setup, on Windows:

    cargo xtask build --config app/tauri.bundle.json --bundles nsis

or on a Mac, with mingw-w64 and NSIS:

    cargo xtask build --target x86_64-pc-windows-gnu --config app/tauri.bundle.json --bundles nsis

The setup is `target/<target>/release/bundle/nsis/RockWheel_<version>_x64-setup.exe`.
It installs for all users, under Program Files: the helper runs as administrator,
so it must not sit in a folder the user can write to.

`--config app/tauri.bundle.json` runs `cargo xtask prepare` first, which builds
`rw-helper` in release for the target and puts it and ipodpatcher into
`app/binaries/` under the names Tauri expects. It also builds the Last.fm
helper: on a Mac its app, `app/binaries/RockWheel Last.fm.app` (signed ad hoc),
on Windows `app/binaries/agent/rw-lastfm-agent.exe`.

The Last.fm API account goes into the helper's build only. Put the key and the
shared secret in `.cargo/lastfm-secrets.toml` (git-ignored, as `[env]`
`RW_LASTFM_API_KEY` and `RW_LASTFM_SHARED_SECRET`) and name that file when
building:

    RW_LASTFM_CONFIG=.cargo/lastfm-secrets.toml cargo xtask build --target universal-apple-darwin --config app/tauri.bundle.json --bundles app

`cargo xtask prepare` passes it to cargo as `--config` for the helper and never
reads it itself. Without it the build works, and Options › Last.fm says this
build can't send.

## The Linux AppImage

On Ubuntu 22.04 x86_64 (a VM or container on a Mac works; GitHub Actions'
`.github/workflows/linux.yml` does the same), with the bootloaders recorded:

    cargo xtask build --bundles appimage
    scripts/appimage.sh

`cargo xtask build` makes Tauri's AppImage and its AppDir (linuxdeploy puts
WebKitGTK, GTK and the libraries they need from Ubuntu into it). The script
then takes OpenSSL out of the AppDir (TLS is the system's: every system
the AppImage runs on has OpenSSL 3, `libssl.so.3`, and its CA
certificates), writes the notices of the other libraries into the AppDir
(`usr/share/doc/rockwheel/`: each one's Ubuntu package and source package
with their versions, its copyright file, the licence texts), and packs it
again with appimagetool 1.9.1 and the type2 runtime of its 20251108 release,
both checked by SHA-256, instead of the runtime appimagetool downloads from
`continuous`. The runtime is static: the AppImage needs `fusermount3`, not
libfuse2. The result is
`target/release/bundle/appimage/RockWheel-linux-x86_64.AppImage`.

The AppImage takes a few libraries from the system, as linuxdeploy leaves
them out: EGL and GLES, Wayland's client libraries, HarfBuzz and FriBidi,
which every desktop has; and OpenSSL 3, which the script leaves out.

## Linux tests as root

`core/src/linux_root.rs` runs on real block devices in a Linux VM, as root,
each test on its own loop device from an image file:

    cargo test -p rw-core --lib --no-run
    sudo RW_LINUX_ROOT_TESTS=1 RW_IPODPATCHER=<ipodpatcher-linux-…> RW_TEST_IMAGES=<folder> <the test binary> linux_root -- --ignored --test-threads=1

`RW_TEST_IMAGES` holds `video-2048-stock.img` and `video-512-stock.img`, the
synthetic disks `cargo test -p rw-core dump_test_images -- --ignored` writes
into `RW_DUMP_TEST_IMAGES`. They need losetup, mkfs.fat, mount, dmsetup and
udisks2, and the bootloaders built in.

## The iPod classic

The classic is beta in 3.0. Its bootloader lives in the iPod's own memory
(NOR), which a computer can't read: it goes in through the ROM's update mode
(DFU), with the person's four steps on the screen, and the firmware reports
which bootloader started it in `.rockbox/bootloader-info.txt`. In Apple's
disk mode that report may be old, so the window never says there that the
bootloader is installed: it says the files are updated, and how to put the
bootloader in if the iPod then starts Apple's software (Reinstall
Bootloader…, in the classic's menu). A Mac-formatted classic converts to
FAT32 in Apple's own layout on every system, after ERASE; the version gate
asks for Apple's latest software for the generation before a first install.
In Apple's disk mode the iPod's description goes onto the FAT32 where this
iPod's own whole one is missing. The iPod names its disk's format in it, so
one read before the conversion names HFSPLUS: it is written with FAT32's
words, and any run of the app corrects one an earlier version (1.2.0) wrote
without them. An update asks for the password or UAC
only then, and goes on without it when that is declined: the done screen
says Finder will show a 120 GB model until a later run reads it. The FAT32
is written only where this user can write its mount; one a root process
mounted is unmounted and mounted again by the app first.

`rwclassic` gives the scripts the same code. A release carries it under
the names install.sh and install.ps1 download, each listed in the checksum
file its system's ipodpatcher is in:

| File | Built by | Listed in |
|---|---|---|
| `rwclassic` | `cargo xtask rwclassic universal-apple-darwin <dir>`, on a Mac | `SHA256SUMS` |
| `rwclassic.exe` | `cargo xtask rwclassic x86_64-pc-windows-gnu <dir>`, on a Mac | `SHA256SUMS-windows` |
| `rwclassic-linux-x86_64`, `rwclassic-linux-aarch64` | the Linux workflow (`.github/workflows/linux.yml`), static musl builds that run on any 64-bit Linux | `SHA256SUMS-linux` |

Each `cargo xtask rwclassic` prints the file's line in `sha256sum`'s
format: add it to the release's `SHA256SUMS` or `SHA256SUMS-windows` as
they are written for the firmware and ipodpatcher. The Linux workflow's
`SHA256SUMS-linux` artifact lists both ipodpatchers and both rwclassics:
upload it as it is, after checking each of the four files against it and
against the workflow's log. A file the release lacks stops the scripts' install on an
iPod classic as a release without RockWheel for it; a file its checksum file
doesn't list stops it as a damaged download.

The tests touch no device. The conversion's oracles run on image files:
Apple's `newfs_msdos` (ignored by default, macOS:
`cargo test -p rw-core --lib classic::oracle -- --ignored`) and, with
`RW_CLASSIC_FAT32_PY` naming classic_fat32.py, its numbers and its check.
The DFU sender's oracle compiles mks5lboot's ipoddfu.c from
`RW_MKS5LBOOT_DIR` against a fake device. A release's two DFU images
(`bootloader-ipod6g-install.dfu`, `-uninstall.dfu`) must be pinned in
`core/src/bootloaders.rs`'s `CLASSIC` table by their SHA-256, or the app
refuses them.

## A test build with a local release

For trying the whole online path on an iPod that may only get a particular
build: the latest-release check, the download into the cache, the checksums,
the bootloader table, the install, the check of the copy and the eject, all
with the real code. Only where the releases come from differs.

A build with the `test-release-source` feature asks a folder served over http
instead of GitHub. A release build never has it: the code is compiled in only
with the feature, and the normal builds above don't turn it on.

    python3 -I scripts/make-test-release.py <rockbox.zip> <folder> [--also <rockbox.zip>]… [--tag v1.4.2] [--bootloader <file>] [--also-bootloader <file>]… [--games <rockbox-games.zip>] [--also-games <rockbox-games.zip>]…
    python3 -m http.server 8765 --bind 127.0.0.1 --directory <folder>

The script lays the folder out as GitHub serves a release:
`releases/latest` holds the API's answer, and
`releases/download/<tag>/` holds each model's firmware, its bootloader (by
default vendor/bootloader's) and SHA256SUMS, under a release's names: the
Video's as `rockbox.zip` and `bootloader-ipodvideo.ipod`, the photo's as
`rockbox-ipodcolor.zip` and `bootloader-ipodcolor.ipod`, the classic's as
`rockbox-ipod6g.zip`, `bootloader-ipod6g-install.dfu` and
`bootloader-ipod6g-uninstall.dfu`; the games as `rockbox-games.zip`,
`rockbox-games-ipodcolor.zip` and `rockbox-games-ipod6g.zip`. Each zip's
Target says its model; each `--also` adds another model's, and its
`--also-bootloader` and `--also-games` follow in the same order. The
classic's bootloader has no default: `--bootloader` (or its
`--also-bootloader`) names the install image, and the uninstall image is
taken from beside it. It refuses a zip for another player, a bootloader that
`core/src/bootloaders.rs` doesn't write on that model, and a classic pair a
test build wouldn't send.

The test app, with its own name and identifier so that it sits beside the
real one and keeps its own data, settings and permissions:

    cargo tauri build --target universal-apple-darwin --config app/tauri.bundle.json --config app/tauri.test.json --features test-release-source --bundles app
    cargo xtask dmg "target/universal-apple-darwin/release/bundle/macos/RockWheel Test.app"
    cargo tauri build --target x86_64-pc-windows-gnu --config app/tauri.bundle.json --config app/tauri.test.json --features test-release-source --bundles nsis

How it differs from the real app:

- It asks `http://127.0.0.1:8765`, or the address in `RW_TEST_RELEASES`
  (for example a Mac's `http://192.168.1.20:8765` from a PC, served there
  with `--bind 0.0.0.0`).
- It keeps its downloads and its latest-release answer in a cache folder of
  its own (`test-release-source`).
- A yellow line atop the window names the address.
- It offers the served release to an iPod with a development build (an
  ipod-native one), which the real app offers nothing. The version the iPod
  shows afterwards is the zip's own, whatever the tag.
- It asks the served folder for the app's own update too
  (`releases/latest/download/latest.json`, over http, which
  `app/tauri.test.json` allows), and checks the update's signature against
  `RW_UPDATER_TEST_PUBKEY` as it was when the test build was made: a test
  key's public key ("Updates" below). Without it, no update installs.

## Signing a Mac build

    RW_UPDATER_KEY=<updater private key> scripts/sign-mac.sh "Developer ID Application: Your Name (TEAMID)" <notarytool profile>

It builds (`cargo xtask build`), signs the helpers, the Last.fm helper's app and the app with hardened runtime and a timestamp,
notarizes and staples the app, makes the app's update from that app
(`RockWheel-mac.app.tar.gz` and its `.sig`, "Updates" below), makes the disk image, then signs, notarizes and
staples that too. The profile is one made once with `xcrun notarytool store-credentials`.

Checks afterwards:

    codesign --verify --deep --strict --verbose=2 "RockWheel.app"
    spctl --assess --type execute --verbose=4 "RockWheel.app"
    xcrun stapler validate "RockWheel.app"

The app runs without App Sandbox: raw disk access and the password dialog aren't
available inside one. It is therefore distributed outside the Mac App Store.

The app's signature carries `app/Entitlements.plist`: the hardened runtime's
`com.apple.security.automation.apple-events`, which lets macOS ask the person
whether the installer may read Music's playlists (Playlist folders). The text
of that question is `NSAppleEventsUsageDescription` in `app/Info.plist`, which
the build merges into the bundle. `scripts/sign-mac.sh` passes the entitlements
for the app only, not for the two helpers.

## Updates

The app updates itself with Tauri's updater (`tauri-plugin-updater`,
`app/src/updater.rs`). When the window opens it reads `latest.json` on
RockWheel's latest release
(`https://github.com/ssarkisy/RockWheel/releases/latest/download/latest.json`,
tauri.conf.json's `plugins.updater.endpoints`); when its version is newer than
the app's, the footer says so beside an Update button. Update downloads the
package, checks its minisign signature against the public key in
tauri.conf.json's `plugins.updater.pubkey`, installs it and starts the app
again: on a Mac the new RockWheel.app takes the old one's place (macOS asks for
an administrator's password where the folder can't be written; a copy on a
disk image or one macOS runs from a read-only place is asked to move to
Applications first), on Windows the setup runs, with UAC, and on Linux the
new AppImage replaces the file the app runs from (`$APPIMAGE`). Nothing installs
while an install, the covers, playlist folders or an eject has the iPod.
Offline, or any failure of the check, says nothing.

The updater's key pair is its own (`cargo tauri signer generate`), not the
Developer ID: the private key stays off the repository and is named by
`RW_UPDATER_KEY` (its password in `RW_UPDATER_KEY_PASSWORD`) when signing. Its
public key is in tauri.conf.json (minisign key ID 82CBC0A367856CB4). A build
of your own needs a key pair of its own: put its public key there in place of
this one; with `RW-UPDATER-PUBKEY-PLACEHOLDER` there, `cargo xtask build`
refuses a release.

The app's releases are RockWheel's releases. Every firmware release carries
the app's five files, none of them in a SHA256SUMS: `RockWheel-mac.dmg`,
`RockWheel-windows-setup.exe` and `RockWheel-linux-x86_64.AppImage`, which
install it (the AppImage is also Linux's update), and for the updater:

- `RockWheel-mac.app.tar.gz`: the notarized and stapled app, made and signed
  by `scripts/sign-mac.sh` (`cargo xtask updater-archive`);
- `latest.json`, written by

      cargo xtask latest-json --tag <the release's tag> --mac RockWheel-mac.app.tar.gz --windows RockWheel-windows-setup.exe --linux-x86_64 RockWheel-linux-x86_64.AppImage

  from the three files and their `.sig` (the Windows setup's and the
  AppImage's signed with `cargo xtask updater-sign <file>` on the owner's
  Mac; the AppImage is built on Ubuntu 22.04, "The Linux AppImage" above),
  with the workspace's version. The
  AppImage's key is `linux-x86_64`: there is no ARM Linux build of the app.

An update of the app alone replaces those five files on the current latest
release: `latest-json --tag` names that release's tag, and the version is the
app's own. The tag and the firmware's files stay as they are. Upload
`latest.json` last, after the files it names: an app that reads the new one
before them finds an update signed for another version, which doesn't install.

Each signature names the version it was made for (`updater-archive` takes
the version in the app's Info.plist, `updater-sign` the workspace's or the one
given), and the updater refuses an update whose latest.json names another, or
whose signature names none (`requireSignedVersion`): `latest-json` refuses to
write such a file. The check gives up after a minute, the download after
half an hour.

To try an update with test builds, make a test key (`cargo tauri signer
generate -w .updater-test/test.key`, a git-ignored folder), build the older
test app with `RW_UPDATER_TEST_PUBKEY` set to its public key, sign the newer
one's archive with `RW_UPDATER_KEY=.updater-test/test.key`, and serve
`latest-json --base http://127.0.0.1:8765` and the archive as a test release
does.

## Trying the window without an iPod

A debug build takes `RW_DEV_VOLUME=<folder>`: the folder stands for the music
volume of one FAT32 iPod, and no disk is looked at. An update then runs on
the folder, without the disk check and the eject.

    RW_DEV_VOLUME=/tmp/IPOD cargo run -p rockwheel-installer

`rw-core-cli volume <folder>` prints the same state in a terminal, and
`rw-core-cli install --volume <folder> --from <release folder>` runs the copy
and its check on the folder.

## Network

The window makes two requests when it opens: `releases/latest` of the firmware
repository, with `User-Agent: RockWheel-Installer/<version>` and nothing that
identifies the computer, the iPod or the person, and then that release's
`latest.json`, the app's own newest version ("Updates"). The first answer is kept for an hour
with its ETag. With no answer and none kept, a screen whose next step needs the
release (a Mac-formatted iPod's; a classic's to format or mount again) says why
(offline, GitHub not reached, or its error) and has Try Again, which makes the
two requests once more (`app/tests/no-release-check.js`, run by
`app/tests/window.rs` with deno). An update downloads that release's files by their exact tag
(`releases/download/<tag>/…`) and keeps them in the app's cache folder; the
app's own update downloads only when the person chooses Update. TLS is
the system's (Security.framework, SChannel, and OpenSSL on Linux).

With "Send my plays to Last.fm" on, the Last.fm helper talks to
`ws.audioscrobbler.com` when a RockWheel iPod is connected: before each batch
it reads the account's recent scrobbles for the batch's times (so nothing goes
twice), then sends the plays in its log (artist, title, album, length, time),
signed with the session. Signing in opens `www.last.fm` in the browser. Nothing
else is sent. The session stays in the Keychain or Credential Manager after an
uninstall, and the ledger and the log copies after signing out, until removed.

## Licence

The source code is under the GNU General Public License, version 2 or (at
your option) any later version: see LICENSE.

The built app (RockWheel.app, the Windows setup, the Linux AppImage) is distributed
under the GNU General Public License, version 3 or later: see LICENSE-GPL-3.0.
It links Tauri's window library `tao`, which is under the Apache License 2.0
only (and `dpi`, under "Apache-2.0 AND MIT"). Apache-2.0 is compatible with
GPLv3 but not with GPLv2, and "or later" lets the whole be distributed under
version 3. The app bundle carries both licence texts.

The engine (`core/`), the helper (`helper/`) and the Last.fm crate
(`lastfm/`) contain nothing under Apache-2.0 alone and stay usable under
GPLv2: `deny-gplv2.toml` checks each of them on its own. One exception, on
Linux only: TLS there is the system's OpenSSL, through native-tls, and the
`openssl` crate is under Apache-2.0 alone, so the Linux builds of the engine
with its network and of the Last.fm crate are distributed under GPLv3 too;
their source stays GPL-2.0-or-later.

The Linux AppImage carries libraries from Ubuntu 22.04, WebKitGTK, GTK, GLib
and libsoup among them, under the GNU Lesser General Public License and
others: `scripts/appimage.sh` lists each one's package and source version,
with its copyright file and the licence texts, in the AppImage's
`usr/share/doc/rockwheel/`. The covers' engine
(`core/src/covers/`) follows RockWheel's firmware (Rockbox, GPL-2.0-or-later)
in its tag parsers, folder search, sizes, rounding and colour, and decodes
pictures with `image`, `zune-jpeg` and `png`, each also under MIT, Zlib or
BSD-3-Clause. The Last.fm helper
(`agent/`) uses `tao`, `tray-icon` and `muda` on a Mac, so as a program it is
under version 3 or later, like the app.
