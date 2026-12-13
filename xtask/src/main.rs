//! Build steps for the bundle.
//!
//!   cargo xtask record-patcher <dir>
//!       Copies ipodpatcher and ipodpatcher.exe from <dir> (a RockWheel release's
//!       files) into vendor/ipodpatcher/, and the bootloaders
//!       bootloader-ipodvideo.ipod and bootloader-ipodcolor.ipod, those <dir>
//!       has, into vendor/bootloader/ (rw-core builds them in), and records
//!       their SHA-256 in each folder's SHA256SUMS. A bootloader <dir> hasn't
//!       (a release before 1.5 has no photo's) stays as vendored. The
//!       binaries are never committed; the records are.
//!
//!   cargo xtask prepare [<target triple>]
//!       Linux (app/tauri.linux.conf.json runs it): only the check that both
//!       bootloaders are there and recorded; the AppImage has no sidecars.
//!       Mac and Windows: puts the bundle's sidecars in app/binaries/ under the names Tauri wants:
//!       rw-helper built in release for the target, and ipodpatcher checked
//!       against the record. Both bootloaders must be there and recorded too.
//!       On a Mac it also writes app/binaries/rw-helper.sha256: the helper's
//!       SHA-256 with its code signature taken off (signing changes the file;
//!       the code it signs doesn't), which the app checks before root runs
//!       the helper. The triple defaults to TAURI_ENV_TARGET_TRIPLE (set by
//!       `cargo tauri build`), then to the host. For universal-apple-darwin
//!       both Mac architectures are built and joined.
//!       It also builds the Last.fm helper: on a Mac its own app,
//!       app/binaries/RockWheel Last.fm.app (tauri.bundle.json puts it in
//!       Contents/Library/LoginItems), on Windows
//!       app/binaries/agent/rw-lastfm-agent.exe. RW_LASTFM_CONFIG, the path of
//!       a cargo config file, gives that build the Last.fm API account.
//!
//!   cargo xtask rwclassic <target triple> [<out dir>]
//!       The iPod classic's engine for the scripts (SPEC C6, C7), in release
//!       for the triple with the home folder remapped out as `build` does,
//!       under its release name in <out dir> (target/rwclassic by default):
//!       rwclassic for universal-apple-darwin (both architectures joined),
//!       rwclassic-linux-x86_64 and rwclassic-linux-aarch64 for
//!       <arch>-unknown-linux-musl (static), rwclassic.exe for
//!       x86_64-pc-windows-gnu. No default features: on Linux only udisks.
//!       Prints its line of a SHA256SUMS file.
//!
//!   cargo xtask dmg [<path to .app>]
//!       Makes a compressed .dmg of a built .app with `hdiutil makehybrid` and
//!       `hdiutil convert`, which don't mount anything.
//!
//!   cargo xtask build [--local] <cargo tauri build's arguments>
//!       The release build: `cargo tauri build` with the build account's
//!       home folder (and CARGO_HOME, when it is elsewhere) remapped out of
//!       every binary (rustc's --remap-path-prefix, in
//!       CARGO_ENCODED_RUSTFLAGS, which the helpers' builds inherit). It
//!       refuses what only a test build may have: the test-release-source
//!       feature, app/tauri.test.json or any configuration that lets the
//!       updater use http (the platform's own app/tauri.<os>.conf.json
//!       included), a .test identifier, --all-features, a debug build,
//!       TAURI_CONFIG and RW_UPDATER_TEST_PUBKEY; and, unless --local (a
//!       build for this computer only, which can't install updates),
//!       tauri.conf.json's placeholder for the updater's public key. Then
//!       it checks the built app: its identifier, and no test build's
//!       address, code or (unless --local) placeholder key in its binary.
//!
//!   cargo xtask check-built <path to .app or .exe> [--local]
//!       The check `build` makes of what it built, on any app (a signed one).
//!
//!   cargo xtask updater-archive <path to .app> [<out>]
//!       The Mac's update: the .app (signed, notarized and stapled by then)
//!       as a .tar.gz with the app at its root, without macOS's extra
//!       metadata, then signed as `updater-sign` does, bound to the version
//!       in the app's Info.plist. <out> defaults to RockWheel-mac.app.tar.gz
//!       beside the .app.
//!
//!   cargo xtask updater-sign <file> [<version>]
//!       `cargo tauri signer sign` with the updater's private key from
//!       RW_UPDATER_KEY (a path; its password, if any, in
//!       RW_UPDATER_KEY_PASSWORD), bound to <version> (the workspace's by
//!       default): writes <file>.sig. The updater refuses an update whose
//!       signature names another version than latest.json. The key itself
//!       is never read or printed here.
//!
//!   cargo xtask latest-json --tag <tag> [--mac <file>] [--windows <file>] [--linux-x86_64 <file>]
//!                           [--notes <text>] [--version <v>] [--base <url>] [--out <path>]
//!       The updater's latest.json for the release <tag>, in Tauri's static
//!       format: the workspace's version (or --version), the time now,
//!       darwin-aarch64 and darwin-x86_64 both the universal .tar.gz,
//!       windows-x86_64 the setup, linux-x86_64 the AppImage, each with its .sig's signature and the
//!       file's URL in that release (<base>/releases/download/<tag>/<name>;
//!       the base defaults to RockWheel's repository). A signature bound to
//!       another version, or to none, is refused. Written to <out>, or
//!       latest.json here.

use sha2::{Digest, Sha256};
use std::fs;
use std::path::{Path, PathBuf};
use std::process::{exit, Command};

const MAC_ARCHS: [&str; 2] = ["aarch64-apple-darwin", "x86_64-apple-darwin"];
const UNIVERSAL: &str = "universal-apple-darwin";

fn root() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR")).parent().unwrap().to_path_buf()
}

fn die(msg: &str) -> ! {
    eprintln!("xtask: {msg}");
    exit(1)
}

fn sha256(path: &Path) -> String {
    let bytes = fs::read(path).unwrap_or_else(|e| die(&format!("{}: {e}", path.display())));
    Sha256::digest(&bytes).iter().map(|b| format!("{b:02x}")).collect()
}

fn run(cmd: &mut Command) {
    eprintln!("xtask: {cmd:?}");
    let ok = cmd.status().map(|s| s.success()).unwrap_or(false);
    if !ok {
        die("command failed");
    }
}

fn vendor() -> PathBuf {
    root().join("vendor/ipodpatcher")
}

fn bootloader_dir() -> PathBuf {
    root().join("vendor/bootloader")
}

/// The bootloaders rw-core builds in, one per model
const BOOTLOADERS: [&str; 2] = ["bootloader-ipodvideo.ipod", "bootloader-ipodcolor.ipod"];

fn record_bootloader(from: &Path) {
    fs::create_dir_all(bootloader_dir()).unwrap_or_else(|e| die(&e.to_string()));
    let mut sums = String::new();
    for name in BOOTLOADERS {
        let dst = bootloader_dir().join(name);
        if from.join(name).is_file() {
            fs::copy(from.join(name), &dst).unwrap_or_else(|e| die(&format!("{name}: {e}")));
        } else if name == BOOTLOADERS[0] {
            die(&format!("{name} isn't in {}", from.display()));
        }
        if dst.is_file() {
            sums += &format!("{}  {name}\n", sha256(&dst));
        }
    }
    fs::write(bootloader_dir().join("SHA256SUMS"), &sums).unwrap_or_else(|e| die(&e.to_string()));
    print!("{sums}");
}

/// The recorded bootloaders, checked: a bundle never builds without them
fn check_bootloader() {
    let sums = fs::read_to_string(bootloader_dir().join("SHA256SUMS")).unwrap_or_default();
    for name in BOOTLOADERS {
        let path = bootloader_dir().join(name);
        if !path.is_file() {
            die(&format!("vendor/bootloader/{name} is missing: run `cargo xtask record-patcher <release folder>`"));
        }
        let want = sums.lines().filter_map(|l| l.split_once("  ")).find(|(_, n)| *n == name).map(|(h, _)| h);
        if want != Some(sha256(&path).as_str()) {
            die(&format!("vendor/bootloader/{name} isn't the recorded file"));
        }
    }
}

/// SHA-256 of a Mac binary with its code signature taken off: sign a copy
/// ad hoc (so that a linker's signature and a codesign one end the same),
/// then remove it. The app's root command does the same before it runs the
/// helper.
fn unsigned_sha256(bin: &Path) -> String {
    let tmp = root().join("target/helper/unsigned-check");
    let _ = fs::remove_file(&tmp);
    fs::copy(bin, &tmp).unwrap_or_else(|e| die(&e.to_string()));
    run(Command::new("codesign").args(["--force", "-s", "-"]).arg(&tmp));
    run(Command::new("codesign").arg("--remove-signature").arg(&tmp));
    let h = sha256(&tmp);
    let _ = fs::remove_file(&tmp);
    h
}

fn record_patcher(from: &Path) {
    record_bootloader(from);
    let mut sums = String::new();
    for name in ["ipodpatcher", "ipodpatcher.exe"] {
        let src = from.join(name);
        let dst = vendor().join(name);
        fs::copy(&src, &dst).unwrap_or_else(|e| die(&format!("{}: {e}", src.display())));
        sums += &format!("{}  {name}\n", sha256(&dst));
    }
    fs::write(vendor().join("SHA256SUMS"), &sums).unwrap_or_else(|e| die(&e.to_string()));
    print!("{sums}");
}

/// The recorded SHA-256 of a vendored ipodpatcher, checked
fn checked_patcher(name: &str) -> PathBuf {
    let path = vendor().join(name);
    if !path.is_file() {
        die(&format!(
            "{} is missing: run `cargo xtask record-patcher <folder of a RockWheel release>` first",
            path.display()
        ));
    }
    let sums = fs::read_to_string(vendor().join("SHA256SUMS")).unwrap_or_default();
    let want = sums
        .lines()
        .filter_map(|l| l.split_once("  "))
        .find(|(_, n)| *n == name)
        .map(|(h, _)| h.to_string())
        .unwrap_or_else(|| die(&format!("no recorded SHA-256 for {name}")));
    let got = sha256(&path);
    if got != want {
        die(&format!("{name} isn't the recorded binary: {got}, recorded {want}"));
    }
    path
}

fn copy_exec(src: &Path, dst: &Path) {
    fs::copy(src, dst).unwrap_or_else(|e| die(&format!("{} -> {}: {e}", src.display(), dst.display())));
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        let _ = fs::set_permissions(dst, fs::Permissions::from_mode(0o755));
    }
}

fn build_helper(triple: &str) -> PathBuf {
    let target_dir = root().join("target/helper");
    run(Command::new(std::env::var("CARGO").unwrap_or_else(|_| "cargo".into()))
        .current_dir(root())
        .args(["build", "--release", "-p", "rw-helper", "--target", triple, "--target-dir"])
        .arg(&target_dir));
    let exe = if triple.contains("windows") { "rw-helper.exe" } else { "rw-helper" };
    target_dir.join(triple).join("release").join(exe)
}

/// C6's name for rwclassic built for `triple`
fn rwclassic_name(triple: &str) -> Option<&'static str> {
    match triple {
        UNIVERSAL => Some("rwclassic"),
        // static, as ipodpatcher's Linux files: they run on any 64-bit Linux
        "x86_64-unknown-linux-musl" => Some("rwclassic-linux-x86_64"),
        "aarch64-unknown-linux-musl" => Some("rwclassic-linux-aarch64"),
        t if t.starts_with("x86_64-pc-windows") => Some("rwclassic.exe"),
        _ => None,
    }
}

fn build_rwclassic_for(arch: &str) -> PathBuf {
    let target_dir = root().join("target/rwclassic-build");
    let home = std::env::var("HOME").or_else(|_| std::env::var("USERPROFILE")).ok();
    let flags = remap_flags(home.as_deref(), std::env::var("CARGO_HOME").ok().as_deref());
    let mut cmd = Command::new(std::env::var("CARGO").unwrap_or_else(|_| "cargo".into()));
    cmd.current_dir(root())
        .args(["build", "--release", "-p", "rw-core", "--bin", "rwclassic", "--no-default-features", "--target", arch, "--target-dir"])
        .arg(&target_dir)
        .env("CARGO_ENCODED_RUSTFLAGS", flags.join("\x1f"))
        .env_remove("RUSTFLAGS");
    if arch.contains("linux") {
        cmd.args(["--features", "udisks"]);
    }
    run(&mut cmd);
    let exe = if arch.contains("windows") { "rwclassic.exe" } else { "rwclassic" };
    target_dir.join(arch).join("release").join(exe)
}

fn rwclassic(triple: &str, out: &Path) {
    let name = rwclassic_name(triple).unwrap_or_else(|| die(&format!("no rwclassic for {triple}")));
    fs::create_dir_all(out).unwrap_or_else(|e| die(&e.to_string()));
    let dst = out.join(name);
    if triple == UNIVERSAL {
        let built: Vec<PathBuf> = MAC_ARCHS.iter().map(|a| build_rwclassic_for(a)).collect();
        run(Command::new("lipo").arg("-create").arg("-output").arg(&dst).args(&built));
    } else {
        copy_exec(&build_rwclassic_for(triple), &dst);
    }
    println!("{}  {name}", sha256(&dst));
}

/// The Last.fm helper in release for `triple`. With RW_LASTFM_CONFIG set to
/// a cargo config file (the owner's `.cargo/lastfm-secrets.toml`), it is
/// passed to cargo, which gives the build the Last.fm API account; this
/// program never reads that file.
fn build_agent(triple: &str) -> PathBuf {
    let target_dir = root().join("target/agent");
    let mut cmd = Command::new(std::env::var("CARGO").unwrap_or_else(|_| "cargo".into()));
    cmd.current_dir(root());
    if let Some(cfg) = std::env::var_os("RW_LASTFM_CONFIG") {
        cmd.arg("--config").arg(cfg);
    }
    run(cmd.args(["build", "--release", "-p", "rw-lastfm-agent", "--target", triple, "--target-dir"]).arg(&target_dir));
    let exe = if triple.contains("windows") { "rw-lastfm-agent.exe" } else { "rw-lastfm-agent" };
    target_dir.join(triple).join("release").join(exe)
}

/// The helper's own app, which RockWheel.app carries in
/// Contents/Library/LoginItems: an agent (LSUIElement) with its own
/// identifier, signed ad hoc here like the rest of a local build
fn agent_app(bin: &Path, exe: &Path) {
    let app = bin.join(AGENT_APP);
    let _ = fs::remove_dir_all(&app);
    let contents = app.join("Contents");
    for d in ["MacOS", "Resources"] {
        fs::create_dir_all(contents.join(d)).unwrap_or_else(|e| die(&e.to_string()));
    }
    copy_exec(exe, &contents.join("MacOS/rw-lastfm-agent"));
    fs::copy(root().join("app/icons/icon.icns"), contents.join("Resources/icon.icns")).unwrap_or_else(|e| die(&e.to_string()));
    let version = env!("CARGO_PKG_VERSION");
    let plist = format!(
        r#"<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>CFBundleDevelopmentRegion</key><string>en</string>
	<key>CFBundleDisplayName</key><string>RockWheel Last.fm</string>
	<key>CFBundleExecutable</key><string>rw-lastfm-agent</string>
	<key>CFBundleIconFile</key><string>icon.icns</string>
	<key>CFBundleIdentifier</key><string>io.github.ssarkisy.rockwheel-installer.lastfm</string>
	<key>CFBundleInfoDictionaryVersion</key><string>6.0</string>
	<key>CFBundleName</key><string>RockWheel Last.fm</string>
	<key>CFBundlePackageType</key><string>APPL</string>
	<key>CFBundleShortVersionString</key><string>{version}</string>
	<key>CFBundleVersion</key><string>{version}</string>
	<key>LSMinimumSystemVersion</key><string>11.0</string>
	<key>LSUIElement</key><true/>
	<key>NSHumanReadableCopyright</key><string>GPL-3.0-or-later</string>
</dict>
</plist>
"#
    );
    fs::write(contents.join("Info.plist"), plist).unwrap_or_else(|e| die(&e.to_string()));
    fs::write(contents.join("PkgInfo"), "APPL????").unwrap_or_else(|e| die(&e.to_string()));
    run(Command::new("codesign").args(["--force", "--sign", "-"]).arg(&app));
}

/// The helper app's folder name in app/binaries and in the bundle
const AGENT_APP: &str = "RockWheel Last.fm.app";

fn prepare(triple: &str) {
    check_bootloader();
    if triple.contains("linux") {
        // the AppImage carries no helper, ipodpatcher or Last.fm helper
        eprintln!("xtask: {triple}: the bootloaders are recorded; nothing else to prepare");
        return;
    }
    let bin = root().join("app/binaries");
    fs::create_dir_all(&bin).unwrap_or_else(|e| die(&e.to_string()));
    if triple == UNIVERSAL || triple.contains("apple-darwin") {
        let patcher = checked_patcher("ipodpatcher");
        let archs: Vec<&str> = if triple == UNIVERSAL { MAC_ARCHS.to_vec() } else { vec![triple] };
        let mut built = Vec::new();
        for arch in &archs {
            let h = build_helper(arch);
            // tauri-build copies the per-architecture names while compiling
            copy_exec(&h, &bin.join(format!("rw-helper-{arch}")));
            copy_exec(&patcher, &bin.join(format!("ipodpatcher-{arch}")));
            built.push(h);
        }
        let bundled = if triple == UNIVERSAL {
            let out = bin.join(format!("rw-helper-{UNIVERSAL}"));
            run(Command::new("lipo").arg("-create").arg("-output").arg(&out).args(&built));
            copy_exec(&patcher, &bin.join(format!("ipodpatcher-{UNIVERSAL}")));
            out
        } else {
            bin.join(format!("rw-helper-{triple}"))
        };
        let h = unsigned_sha256(&bundled);
        fs::write(bin.join("rw-helper.sha256"), format!("{h}\n")).unwrap_or_else(|e| die(&e.to_string()));
        eprintln!("xtask: rw-helper without its signature: {h}");
        let agents: Vec<PathBuf> = archs.iter().map(|a| build_agent(a)).collect();
        let agent = if triple == UNIVERSAL {
            let out = root().join("target/agent/rw-lastfm-agent-universal");
            run(Command::new("lipo").arg("-create").arg("-output").arg(&out).args(&agents));
            out
        } else {
            agents[0].clone()
        };
        agent_app(&bin, &agent);
    } else if triple.contains("windows") {
        let patcher = checked_patcher("ipodpatcher.exe");
        let h = build_helper(triple);
        copy_exec(&h, &bin.join(format!("rw-helper-{triple}.exe")));
        copy_exec(&patcher, &bin.join(format!("ipodpatcher-{triple}.exe")));
        // installed beside RockWheel.exe (tauri.windows.conf.json's resources)
        let agent = build_agent(triple);
        fs::create_dir_all(bin.join("agent")).unwrap_or_else(|e| die(&e.to_string()));
        copy_exec(&agent, &bin.join("agent/rw-lastfm-agent.exe"));
    } else {
        die(&format!("no bundle for {triple}"));
    }
    eprintln!("xtask: sidecars for {triple} are in {}", bin.display());
}

fn host_triple() -> String {
    let out = Command::new("rustc").arg("-vV").output().unwrap_or_else(|e| die(&e.to_string()));
    String::from_utf8_lossy(&out.stdout)
        .lines()
        .find_map(|l| l.strip_prefix("host: ").map(str::to_string))
        .unwrap_or_else(|| die("no host triple"))
}

fn dmg(app: &Path) {
    let name = app.file_stem().and_then(|n| n.to_str()).unwrap_or_else(|| die("no .app name"));
    let version = env!("CARGO_PKG_VERSION");
    let out_dir = app.parent().unwrap().parent().unwrap().join("dmg");
    fs::create_dir_all(&out_dir).unwrap_or_else(|e| die(&e.to_string()));
    let stage = out_dir.join("stage");
    let _ = fs::remove_dir_all(&stage);
    fs::create_dir_all(&stage).unwrap();
    // ditto keeps the bundle's signature, links and modes as they are
    run(Command::new("ditto").arg(app).arg(stage.join(format!("{name}.app"))));
    #[cfg(unix)]
    std::os::unix::fs::symlink("/Applications", stage.join("Applications")).unwrap();
    // The volume's icon: .VolumeIcon.icns at its root, and the folder's
    // custom-icon flag, which makehybrid carries into the image's root
    // folder. Nothing is mounted.
    fs::copy(root().join("app/icons/icon.icns"), stage.join(".VolumeIcon.icns")).unwrap_or_else(|e| die(&e.to_string()));
    match Command::new("/usr/bin/SetFile").args(["-a", "C"]).arg(&stage).status() {
        Ok(s) if s.success() => {}
        _ => eprintln!("xtask: SetFile isn't there (Xcode's command line tools): the image keeps the default volume icon"),
    }
    let raw = out_dir.join("raw.dmg");
    let _ = fs::remove_file(&raw);
    let arch = if app.to_string_lossy().contains(UNIVERSAL) { "universal" } else { std::env::consts::ARCH };
    let out = out_dir.join(format!("{}_{version}_{arch}.dmg", name.replace(' ', "-")));
    let _ = fs::remove_file(&out);
    run(Command::new("hdiutil")
        .args(["makehybrid", "-hfs", "-default-volume-name", name, "-o"])
        .arg(&raw)
        .arg(&stage));
    run(Command::new("hdiutil")
        .args(["convert", "-format", "UDZO", "-imagekey", "zlib-level=9", "-o"])
        .arg(&out)
        .arg(&raw));
    let _ = fs::remove_file(&raw);
    let _ = fs::remove_dir_all(&stage);
    println!("{}", out.display());
}

/// The firmware's public repository, where every release carries the app
const RELEASES: &str = "https://github.com/ssarkisy/RockWheel";
/// What tauri.conf.json's updater public key says until the release key's goes in
const PUBKEY_PLACEHOLDER: &str = "RW-UPDATER-PUBKEY-PLACEHOLDER";

/// Why `cargo tauri build <args>` wouldn't be a release: what only a test
/// build may have, in the arguments (cargo's after `--` included), the
/// configurations they name, the ones Tauri merges by itself
/// (`platform`: app/tauri.<os>.conf.json, and TAURI_CONFIG, which is refused
/// outright) or the environment; `local` lets the updater's placeholder key
/// through
fn release_refusals(args: &[String], test_key: bool, tauri_config_env: bool, conf: &serde_json::Value, platform: &[(String, serde_json::Value)], local: bool) -> Vec<String> {
    let mut no = Vec::new();
    if args.iter().any(|a| a.contains("test-release-source")) {
        no.push("the test-release-source feature".to_string());
    }
    if args.iter().any(|a| a == "--all-features") {
        no.push("--all-features (the test-release-source feature with them)".to_string());
    }
    if args.iter().any(|a| a == "--debug" || a == "-d") {
        no.push("a debug build".to_string());
    }
    if test_key {
        no.push("RW_UPDATER_TEST_PUBKEY is set".to_string());
    }
    if tauri_config_env {
        no.push("TAURI_CONFIG is set: Tauri would merge it into the build".to_string());
    }
    // every configuration: tauri.conf.json, the platform's, and each
    // --config / -c (a file, or inline JSON; joined or apart)
    let mut confs = vec![("app/tauri.conf.json".to_string(), conf.clone())];
    confs.extend(platform.iter().cloned());
    let mut it = args.iter();
    while let Some(a) = it.next() {
        let value = if let Some(v) = a.strip_prefix("--config=") {
            Some(v.to_string())
        } else if a == "--config" || a == "-c" {
            it.next().cloned()
        } else {
            // -c joined to its value: `-cfile.json`, `-c=file.json`
            a.strip_prefix("-c").filter(|v| !v.is_empty()).map(|v| v.trim_start_matches('=').to_string())
        };
        let Some(v) = value else { continue };
        if v.contains("tauri.test.json") {
            no.push(format!("{v}: the test build's configuration"));
        }
        let parsed = if v.trim_start().starts_with('{') {
            serde_json::from_str(&v).ok()
        } else {
            fs::read_to_string(root().join(&v)).or_else(|_| fs::read_to_string(&v)).ok().and_then(|t| serde_json::from_str(&t).ok())
        };
        match parsed {
            Some(c) => confs.push((v, c)),
            None => no.push(format!("{v}: a configuration that can't be read")),
        }
    }
    for (name, c) in &confs {
        let u = &c["plugins"]["updater"];
        if u["dangerousInsecureTransportProtocol"].as_bool() == Some(true) {
            no.push(format!("{name}: the updater allowed to use http"));
        }
        if let Some(ends) = u["endpoints"].as_array() {
            if ends.iter().any(|e| !e.as_str().is_some_and(|e| e.starts_with("https://"))) {
                no.push(format!("{name}: an updater endpoint that isn't https"));
            }
        }
        if c["identifier"].as_str().is_some_and(|i| i.ends_with(".test")) {
            no.push(format!("{name}: the test build's identifier"));
        }
    }
    let key = conf["plugins"]["updater"]["pubkey"].as_str().unwrap_or("");
    if !local && (key.is_empty() || key.contains(PUBKEY_PLACEHOLDER)) {
        no.push("tauri.conf.json's updater public key is the placeholder: put the release key's in (README, Updates)".to_string());
    }
    no
}

/// The configurations Tauri merges for a target by itself
fn platform_confs(triple: &str) -> Vec<(String, serde_json::Value)> {
    let os = if triple.contains("windows") { "windows" } else if triple.contains("apple") { "macos" } else { "linux" };
    let name = format!("app/tauri.{os}.conf.json");
    match fs::read_to_string(root().join(&name)) {
        Ok(t) => match serde_json::from_str(&t) {
            Ok(c) => vec![(name, c)],
            Err(e) => die(&format!("{name}: {e}")),
        },
        Err(_) => Vec::new(),
    }
}

/// The build's target, `--target`/`-t`, if one is given
fn target_arg(args: &[String]) -> Option<String> {
    let mut it = args.iter();
    while let Some(a) = it.next() {
        if let Some(t) = a.strip_prefix("--target=") {
            return Some(t.to_string());
        }
        if a == "--target" || a == "-t" {
            return it.next().cloned();
        }
    }
    None
}

/// What a built app's main binary must not carry: a test build's
/// identifier, endpoint and code, and, unless `local`, the updater's
/// placeholder key
fn bundle_refusals(bin: &[u8], local: bool) -> Vec<String> {
    let has = |m: &str| bin.windows(m.len()).any(|w| w == m.as_bytes());
    let mut no = Vec::new();
    for (m, what) in [
        ("io.github.ssarkisy.rockwheel-installer.test", "the test build's identifier"),
        ("127.0.0.1:8765", "the test release's address"),
        ("RW_TEST_AUTO_UPDATE", "the test-release-source feature's code"),
        ("RW_TEST_RELEASES", "the test-release-source feature's code"),
    ] {
        if has(m) {
            no.push(format!("{what} ({m})"));
        }
    }
    if !local && has(PUBKEY_PLACEHOLDER) {
        no.push("the updater's placeholder public key".to_string());
    }
    no
}

/// The built bundle, checked: the Mac app's identifier and main binary, the
/// Windows main binary. `target`: the build's --target (else this
/// computer's, built into target/release)
fn check_built(target: Option<&str>, local: bool) {
    let triple = target.map(str::to_string).unwrap_or_else(host_triple);
    // cargo's target folder: CARGO_TARGET_DIR (relative to the workspace), else target/
    let base = std::env::var_os("CARGO_TARGET_DIR").map(|d| root().join(d)).unwrap_or_else(|| root().join("target"));
    let rel = match target {
        Some(t) => base.join(t).join("release"),
        None => base.join("release"),
    };
    let mut paths = Vec::new();
    if triple.contains("apple") {
        paths.push(rel.join("bundle/macos/RockWheel.app"));
    }
    if triple.contains("windows") {
        paths.push(rel.join("RockWheel.exe"));
    }
    if triple.contains("linux") {
        paths.push(rel.join("RockWheel"));
    }
    for p in &paths {
        check_artifact(p, local);
    }
}

/// One built app, a .app, the Windows .exe or the Linux binary: what `build` checks after
/// building, and `cargo xtask check-built <path> [--local]` on a signed one
fn check_artifact(path: &Path, local: bool) {
    let mut no = Vec::new();
    let bin = if path.extension().is_some_and(|e| e == "app") {
        let plist = fs::read_to_string(path.join("Contents/Info.plist")).unwrap_or_default();
        if plist.is_empty() {
            die(&format!("{} isn't there to check", path.display()));
        }
        if !plist.contains("<string>io.github.ssarkisy.rockwheel-installer</string>") {
            no.push("Info.plist doesn't name the app's identifier".to_string());
        }
        path.join("Contents/MacOS/RockWheel")
    } else {
        path.to_path_buf()
    };
    let bytes = fs::read(&bin).unwrap_or_else(|e| die(&format!("{}: {e}", bin.display())));
    no.extend(bundle_refusals(&bytes, local));
    if !no.is_empty() {
        die(&format!("{} isn't a release's:\n  {}", path.display(), no.join("\n  ")));
    }
    eprintln!("xtask: {} checks out", path.display());
}

/// rustc's --remap-path-prefix for the home folder (`~`), and for
/// CARGO_HOME when it is elsewhere: the crates' paths in panic locations
/// then name no account. Later ones win where both match.
fn remap_flags(home: Option<&str>, cargo_home: Option<&str>) -> Vec<String> {
    let mut v = Vec::new();
    let usable = |p: &str| p.len() > 1 && !p.contains('=');
    if let Some(h) = home.filter(|h| usable(h)) {
        v.push(format!("--remap-path-prefix={}=~", h.trim_end_matches(['/', '\\'])));
    }
    if let Some(c) = cargo_home.filter(|c| usable(c) && !home.is_some_and(|h| c.starts_with(h))) {
        v.push(format!("--remap-path-prefix={}=/cargo-home", c.trim_end_matches(['/', '\\'])));
    }
    v
}

fn build(args: &[String]) {
    let (local, args) = match args.first().map(String::as_str) {
        Some("--local") => (true, &args[1..]),
        _ => (false, args),
    };
    let conf: serde_json::Value = serde_json::from_str(&fs::read_to_string(root().join("app/tauri.conf.json")).unwrap_or_default())
        .unwrap_or_else(|e| die(&format!("app/tauri.conf.json: {e}")));
    let target = target_arg(args);
    let triple = target.clone().unwrap_or_else(host_triple);
    let no = release_refusals(
        args,
        std::env::var_os("RW_UPDATER_TEST_PUBKEY").is_some(),
        std::env::var_os("TAURI_CONFIG").is_some(),
        &conf,
        &platform_confs(&triple),
        local,
    );
    if !no.is_empty() {
        die(&format!("not a release build:\n  {}", no.join("\n  ")));
    }
    if local {
        eprintln!("xtask: --local: this build can't install updates (the updater's public key is tauri.conf.json's)");
    }
    let home = std::env::var("HOME").or_else(|_| std::env::var("USERPROFILE")).ok();
    let cargo_home = std::env::var("CARGO_HOME").ok();
    let mut flags: Vec<String> = match std::env::var("CARGO_ENCODED_RUSTFLAGS") {
        Ok(f) if !f.is_empty() => f.split('\x1f').map(str::to_string).collect(),
        _ => std::env::var("RUSTFLAGS").map(|f| f.split_whitespace().map(str::to_string).collect()).unwrap_or_default(),
    };
    flags.extend(remap_flags(home.as_deref(), cargo_home.as_deref()));
    run(Command::new(std::env::var("CARGO").unwrap_or_else(|_| "cargo".into()))
        .current_dir(root())
        .args(["tauri", "build"])
        .args(args)
        .env("CARGO_ENCODED_RUSTFLAGS", flags.join("\x1f"))
        .env_remove("RUSTFLAGS"));
    check_built(target.as_deref(), local);
}

/// `cargo tauri signer sign` with RW_UPDATER_KEY, bound to `version`
fn updater_sign(file: &Path, version: &str) {
    let key = std::env::var_os("RW_UPDATER_KEY").unwrap_or_else(|| die("RW_UPDATER_KEY must name the updater's private key file"));
    let mut cmd = Command::new(std::env::var("CARGO").unwrap_or_else(|_| "cargo".into()));
    cmd.args(["tauri", "signer", "sign", "--app-version", version, "-f"]).arg(key).arg(file);
    // the password from the environment only, never on a command line
    cmd.env_remove("TAURI_SIGNING_PRIVATE_KEY").env_remove("TAURI_SIGNING_PRIVATE_KEY_PATH");
    match std::env::var_os("RW_UPDATER_KEY_PASSWORD") {
        Some(p) => cmd.env("TAURI_SIGNING_PRIVATE_KEY_PASSWORD", p),
        None => cmd.env("TAURI_SIGNING_PRIVATE_KEY_PASSWORD", ""),
    };
    eprintln!("xtask: signing {} for the updater", file.display());
    let ok = cmd.status().map(|s| s.success()).unwrap_or(false);
    if !ok || !sig_of(file).is_file() {
        die("signing failed");
    }
}

fn sig_of(file: &Path) -> PathBuf {
    let mut s = file.as_os_str().to_owned();
    s.push(".sig");
    PathBuf::from(s)
}

fn updater_archive(app: &Path, out: Option<&Path>) {
    let name = app.file_name().and_then(|n| n.to_str()).filter(|n| n.ends_with(".app")).unwrap_or_else(|| die("not a .app"));
    let parent = app.parent().unwrap_or_else(|| die("no folder for the .app"));
    let out = out.map(Path::to_path_buf).unwrap_or_else(|| parent.join("RockWheel-mac.app.tar.gz"));
    let _ = fs::remove_file(&out);
    // the app at the archive's root (the updater skips that first part);
    // no AppleDouble files or extended attributes: the signature, the
    // notarization ticket and the rest are in the bundle's own files
    run(Command::new("tar")
        .env("COPYFILE_DISABLE", "1")
        .arg("--no-mac-metadata")
        .arg("-czf")
        .arg(&out)
        .arg("-C")
        .arg(parent)
        .arg(name));
    // the version of the app inside, which the updater holds the signature to
    let plist = app.join("Contents/Info.plist");
    let v = Command::new("/usr/libexec/PlistBuddy")
        .args(["-c", "Print :CFBundleShortVersionString"])
        .arg(&plist)
        .output()
        .ok()
        .filter(|o| o.status.success())
        .map(|o| String::from_utf8_lossy(&o.stdout).trim().to_string())
        .filter(|v| !v.is_empty())
        .unwrap_or_else(|| die(&format!("no version in {}", plist.display())));
    updater_sign(&out, &v);
    println!("{}", out.display());
}

/// Standard base64, as a .sig file is
fn base64_decode(s: &str) -> Option<Vec<u8>> {
    let mut out = Vec::with_capacity(s.len() * 3 / 4);
    let (mut acc, mut bits) = (0u32, 0u32);
    for c in s.bytes().filter(|c| !c.is_ascii_whitespace()) {
        let v = match c {
            b'A'..=b'Z' => c - b'A',
            b'a'..=b'z' => c - b'a' + 26,
            b'0'..=b'9' => c - b'0' + 52,
            b'+' => 62,
            b'/' => 63,
            b'=' => break,
            _ => return None,
        } as u32;
        acc = (acc << 6) | v;
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            out.push((acc >> bits) as u8);
        }
    }
    Some(out)
}

/// The version an updater signature is bound to: its trusted comment's
/// `version:`, if it has one
fn signed_version(sig: &str) -> Option<String> {
    let text = String::from_utf8(base64_decode(sig)?).ok()?;
    let comment = text.lines().find_map(|l| l.strip_prefix("trusted comment: "))?;
    comment.split('\t').find_map(|f| f.strip_prefix("version:")).map(str::to_string)
}

/// A time in seconds since 1970 as RFC 3339, UTC
fn rfc3339(secs: u64) -> String {
    let days = (secs / 86_400) as i64;
    let rem = secs % 86_400;
    // days to a civil date (Howard Hinnant's algorithm)
    let z = days + 719_468;
    let era = z.div_euclid(146_097);
    let doe = z.rem_euclid(146_097);
    let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    let y = yoe + era * 400 + i64::from(m <= 2);
    format!("{y:04}-{m:02}-{d:02}T{:02}:{:02}:{:02}Z", rem / 3600, rem % 3600 / 60, rem % 60)
}

/// latest.json's content
#[allow(clippy::too_many_arguments)]
fn latest_json(
    version: &str,
    notes: &str,
    pub_date: &str,
    base: &str,
    tag: &str,
    mac: Option<(&str, &str)>,
    windows: Option<(&str, &str)>,
    linux: Option<(&str, &str)>,
) -> serde_json::Value {
    let url = |name: &str| format!("{}/releases/download/{tag}/{name}", base.trim_end_matches('/'));
    let mut platforms = serde_json::Map::new();
    if let Some((name, sig)) = mac {
        for p in ["darwin-aarch64", "darwin-x86_64"] {
            platforms.insert(p.into(), serde_json::json!({ "signature": sig, "url": url(name) }));
        }
    }
    if let Some((name, sig)) = windows {
        platforms.insert("windows-x86_64".into(), serde_json::json!({ "signature": sig, "url": url(name) }));
    }
    // the AppImage: the updater replaces the file it runs from ($APPIMAGE)
    if let Some((name, sig)) = linux {
        platforms.insert("linux-x86_64".into(), serde_json::json!({ "signature": sig, "url": url(name) }));
    }
    serde_json::json!({ "version": version, "notes": notes, "pub_date": pub_date, "platforms": platforms })
}

fn latest_json_cmd(args: &[String]) {
    let mut opt = std::collections::BTreeMap::new();
    let mut it = args.iter();
    while let Some(a) = it.next() {
        let k = a.strip_prefix("--").unwrap_or_else(|| die(&format!("unexpected {a}")));
        let v = it.next().unwrap_or_else(|| die(&format!("--{k} needs a value")));
        if !["tag", "mac", "windows", "linux-x86_64", "notes", "version", "base", "out"].contains(&k) {
            die(&format!("unknown --{k}"));
        }
        opt.insert(k.to_string(), v.clone());
    }
    let tag = opt.get("tag").unwrap_or_else(|| die("--tag is needed"));
    let file = |k: &str| {
        opt.get(k).map(|f| {
            let p = Path::new(f);
            let name = p.file_name().and_then(|n| n.to_str()).unwrap_or_else(|| die(&format!("--{k}: no file name"))).to_string();
            let sig = fs::read_to_string(sig_of(p)).unwrap_or_else(|e| die(&format!("{}: {e}", sig_of(p).display())));
            (name, sig.trim().to_string())
        })
    };
    let (mac, windows, linux) = (file("mac"), file("windows"), file("linux-x86_64"));
    if mac.is_none() && windows.is_none() && linux.is_none() {
        die("--mac, --windows or --linux-x86_64 is needed");
    }
    let version = opt.get("version").map(String::as_str).unwrap_or(env!("CARGO_PKG_VERSION"));
    for (name, sig) in mac.iter().chain(windows.iter()).chain(linux.iter()) {
        match signed_version(sig) {
            Some(v) if v == version => {}
            Some(v) => die(&format!("{name} was signed for version {v}, and latest.json says {version}")),
            // the app requires it (requireSignedVersion)
            None => die(&format!("{name} was signed without a version: sign it with `cargo xtask updater-sign`")),
        }
    }
    let now = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0);
    let j = latest_json(
        version,
        opt.get("notes").map(String::as_str).unwrap_or(""),
        &rfc3339(now),
        opt.get("base").map(String::as_str).unwrap_or(RELEASES),
        tag,
        mac.as_ref().map(|(n, s)| (n.as_str(), s.as_str())),
        windows.as_ref().map(|(n, s)| (n.as_str(), s.as_str())),
        linux.as_ref().map(|(n, s)| (n.as_str(), s.as_str())),
    );
    let out = PathBuf::from(opt.get("out").map(String::as_str).unwrap_or("latest.json"));
    fs::write(&out, serde_json::to_string_pretty(&j).unwrap() + "\n").unwrap_or_else(|e| die(&e.to_string()));
    println!("{}", out.display());
}

fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    if let Some((first, rest)) = args.split_first() {
        match first.as_str() {
            "build" => return build(rest),
            "latest-json" => return latest_json_cmd(rest),
            _ => {}
        }
    }
    match args.iter().map(String::as_str).collect::<Vec<_>>().as_slice() {
        ["updater-archive", app] => updater_archive(Path::new(app), None),
        ["updater-archive", app, out] => updater_archive(Path::new(app), Some(Path::new(out))),
        ["check-built", path] => check_artifact(Path::new(path), false),
        ["check-built", path, "--local"] => check_artifact(Path::new(path), true),
        ["updater-sign", file] => updater_sign(Path::new(file), env!("CARGO_PKG_VERSION")),
        ["updater-sign", file, version] => updater_sign(Path::new(file), version),
        ["record-patcher", dir] => record_patcher(Path::new(dir)),
        ["prepare"] => {
            let t = std::env::var("TAURI_ENV_TARGET_TRIPLE").unwrap_or_else(|_| host_triple());
            prepare(&t)
        }
        ["prepare", triple] => prepare(triple),
        ["rwclassic", triple] => rwclassic(triple, &root().join("target/rwclassic")),
        ["rwclassic", triple, out] => rwclassic(triple, Path::new(out)),
        ["dmg", app] => dmg(Path::new(app)),
        ["dmg"] => dmg(&root().join(format!(
            "target/{UNIVERSAL}/release/bundle/macos/RockWheel.app"
        ))),
        _ => die(
            "usage: cargo xtask record-patcher <dir> | prepare [<triple>] | rwclassic <triple> [<out>] | dmg [<app>] | build [--local] <tauri build args> \
             | check-built <app> [--local] | updater-archive <app> [<out>] | updater-sign <file> \
             | latest-json --tag <tag> [--mac <file>] [--windows <file>] [--linux-x86_64 <file>] …",
        ),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn a(v: &[&str]) -> Vec<String> {
        v.iter().map(|s| s.to_string()).collect()
    }

    fn conf(key: &str) -> serde_json::Value {
        serde_json::json!({ "plugins": { "updater": { "pubkey": key, "endpoints": ["https://github.com/ssarkisy/RockWheel/releases/latest/download/latest.json"] } } })
    }

    /// The release path takes a real build only: never the test feature,
    /// the test configuration, an http updater or the test key; and the
    /// placeholder key only for a local build
    #[test]
    fn a_release_build_carries_nothing_of_a_test_build() {
        let real = conf("dW50cnVzdGVkIGNvbW1lbnQ6IG1pbmlzaWduIHB1YmxpYyBrZXk");
        let release = a(&["--target", "universal-apple-darwin", "--config", "app/tauri.bundle.json", "--bundles", "app"]);
        let release_refusals = |args: &[String], key: bool, conf: &serde_json::Value, local: bool| release_refusals(args, key, false, conf, &[], local);
        assert_eq!(release_refusals(&release, false, &real, false), Vec::<String>::new());
        for bad in [
            a(&["--features", "test-release-source"]),
            a(&["--features=rockwheel-installer/test-release-source"]),
            a(&["--config", "app/tauri.bundle.json", "--config", "app/tauri.test.json"]),
            a(&["--config", r#"{"plugins":{"updater":{"dangerousInsecureTransportProtocol":true}}}"#]),
            a(&["-c", r#"{"plugins":{"updater":{"endpoints":["http://127.0.0.1:8765/latest.json"]}}}"#]),
            a(&["--config", "no-such-file.json"]),
            // the review's: cargo's own flags after --, a joined -c, a debug build
            a(&["--config", "app/tauri.bundle.json", "--", "--all-features"]),
            a(&["-capp/tauri.test.json"]),
            a(&["-c={\"identifier\":\"io.github.ssarkisy.rockwheel-installer.test\"}"]),
            a(&["--debug"]),
        ] {
            assert!(!release_refusals(&bad, false, &real, false).is_empty(), "{bad:?}");
            assert!(!release_refusals(&bad, false, &real, true).is_empty(), "local: {bad:?}");
        }
        assert!(!release_refusals(&release, true, &real, false).is_empty(), "the test key");
        assert!(!release_refusals(&release, true, &real, true).is_empty(), "the test key, local");
        // the placeholder: refused, but for a local build
        let placeholder = conf(&format!("{PUBKEY_PLACEHOLDER}: the release key's public key goes here"));
        assert!(release_refusals(&release, false, &placeholder, false).iter().any(|w| w.contains("placeholder")));
        assert_eq!(release_refusals(&release, false, &placeholder, true), Vec::<String>::new());
        // the repository's own configuration, with the release key, passes
        let ours: serde_json::Value = serde_json::from_str(&fs::read_to_string(root().join("app/tauri.conf.json")).unwrap()).unwrap();
        assert_eq!(release_refusals(&release, false, &ours, false), Vec::<String>::new());
        assert_eq!(release_refusals(&release, false, &ours, true), Vec::<String>::new());
        // the test configuration in the repository is refused as such
        assert!(!release_refusals(&a(&["--config", "app/tauri.test.json"]), false, &ours, true).is_empty());
        // what Tauri merges by itself: TAURI_CONFIG, a platform configuration
        assert!(!super::release_refusals(&release, false, true, &real, &[], false).is_empty(), "TAURI_CONFIG");
        let win = serde_json::json!({ "plugins": { "updater": { "endpoints": ["http://127.0.0.1:8765/latest.json"] } } });
        assert!(!super::release_refusals(&release, false, false, &real, &[("app/tauri.windows.conf.json".into(), win)], false).is_empty());
        // the repository's own platform configurations pass
        for t in ["universal-apple-darwin", "x86_64-pc-windows-gnu"] {
            assert_eq!(super::release_refusals(&release, false, false, &real, &platform_confs(t), false), Vec::<String>::new(), "{t}");
        }
        assert_eq!(target_arg(&a(&["--target", "x86_64-pc-windows-gnu"])).as_deref(), Some("x86_64-pc-windows-gnu"));
        assert_eq!(target_arg(&a(&["--target=universal-apple-darwin"])).as_deref(), Some("universal-apple-darwin"));
        assert_eq!(target_arg(&a(&["--bundles", "app"])), None);
        // an http endpoint in tauri.conf.json itself
        let mut http = real.clone();
        http["plugins"]["updater"]["endpoints"] = serde_json::json!(["http://example.org/latest.json"]);
        assert!(!release_refusals(&release, false, &http, false).is_empty());
    }

    /// The built app's binary: a test build's marks, or the placeholder key
    /// outside a local build, are refused
    #[test]
    fn a_built_bundle_carries_nothing_of_a_test_build() {
        let release = b"...releases/latest/download/latest.json...io.github.ssarkisy.rockwheel-installer...".to_vec();
        assert!(bundle_refusals(&release, false).is_empty());
        for bad in [
            &b"io.github.ssarkisy.rockwheel-installer.test"[..],
            b"http://127.0.0.1:8765/releases/latest/download/latest.json",
            b"RW_TEST_AUTO_UPDATE",
            b"RW_TEST_RELEASES",
        ] {
            let mut b = release.clone();
            b.extend_from_slice(bad);
            assert!(!bundle_refusals(&b, false).is_empty(), "{}", String::from_utf8_lossy(bad));
            assert!(!bundle_refusals(&b, true).is_empty(), "local: {}", String::from_utf8_lossy(bad));
        }
        let mut key = release.clone();
        key.extend_from_slice(PUBKEY_PLACEHOLDER.as_bytes());
        assert!(!bundle_refusals(&key, false).is_empty());
        assert!(bundle_refusals(&key, true).is_empty());
    }

    #[test]
    fn remaps_take_the_home_folder_out() {
        assert_eq!(remap_flags(Some("/Users/alex"), None), vec!["--remap-path-prefix=/Users/alex=~"]);
        assert_eq!(remap_flags(Some("/Users/alex/"), Some("/Users/alex/.cargo")), vec!["--remap-path-prefix=/Users/alex=~"]);
        assert_eq!(
            remap_flags(Some(r"C:\Users\Bob"), Some(r"D:\cargo")),
            vec![r"--remap-path-prefix=C:\Users\Bob=~", r"--remap-path-prefix=D:\cargo=/cargo-home"]
        );
        assert_eq!(remap_flags(None, None), Vec::<String>::new());
        assert_eq!(remap_flags(Some("/"), None), Vec::<String>::new());
    }

    /// The version a signature names, which the updater holds latest.json to
    #[test]
    fn a_signature_s_version() {
        // a .sig as `cargo tauri signer sign --app-version 1.0.1` writes it
        let text = "untrusted comment: signature from tauri secret key\nRUQf\ntrusted comment: timestamp:1795048809\tfile:RockWheel-mac.app.tar.gz\tversion:1.0.1\nsig\n";
        let b64 = encode(text.as_bytes());
        assert_eq!(base64_decode(&b64).as_deref(), Some(text.as_bytes()));
        assert_eq!(signed_version(&b64).as_deref(), Some("1.0.1"));
        let older = encode(b"untrusted comment: x\nRUQf\ntrusted comment: timestamp:1\tfile:a.tar.gz\nsig\n");
        assert_eq!(signed_version(&older), None);
        assert_eq!(signed_version("not base64!"), None);
    }

    fn encode(b: &[u8]) -> String {
        const A: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        let mut s = String::new();
        for c in b.chunks(3) {
            let n = (c[0] as u32) << 16 | (*c.get(1).unwrap_or(&0) as u32) << 8 | *c.get(2).unwrap_or(&0) as u32;
            for i in 0..4 {
                if i <= c.len() {
                    s.push(A[(n >> (18 - 6 * i) & 63) as usize] as char);
                } else {
                    s.push('=');
                }
            }
        }
        s
    }

    #[test]
    fn latest_json_in_tauri_s_static_format() {
        assert_eq!(rfc3339(0), "1970-01-01T00:00:00Z");
        assert_eq!(rfc3339(1_794_960_000 + 3_661), "2026-11-18T01:01:01Z");
        assert_eq!(rfc3339(951_782_400), "2000-02-29T00:00:00Z");
        let j = latest_json("1.0.1", "", "2026-11-18T00:00:00Z", RELEASES, "v2.0.1", Some(("RockWheel-mac.app.tar.gz", "MACSIG")), Some(("RockWheel-windows-setup.exe", "WINSIG")), Some(("RockWheel-linux-x86_64.AppImage", "LINSIG")));
        assert_eq!(j["version"], "1.0.1");
        let mac = "https://github.com/ssarkisy/RockWheel/releases/download/v2.0.1/RockWheel-mac.app.tar.gz";
        for p in ["darwin-aarch64", "darwin-x86_64"] {
            assert_eq!(j["platforms"][p]["url"], mac);
            assert_eq!(j["platforms"][p]["signature"], "MACSIG");
        }
        assert_eq!(j["platforms"]["windows-x86_64"]["url"], "https://github.com/ssarkisy/RockWheel/releases/download/v2.0.1/RockWheel-windows-setup.exe");
        assert_eq!(j["platforms"]["windows-x86_64"]["signature"], "WINSIG");
        assert_eq!(j["platforms"]["linux-x86_64"]["url"], "https://github.com/ssarkisy/RockWheel/releases/download/v2.0.1/RockWheel-linux-x86_64.AppImage");
        assert_eq!(j["platforms"]["linux-x86_64"]["signature"], "LINSIG");
        // no other Linux key: an aarch64 Linux app asks for linux-aarch64 and finds nothing
        assert_eq!(j["platforms"].as_object().unwrap().len(), 4);
        let only = latest_json("1.0.2-test", "n", "x", "http://127.0.0.1:8765/", "v9", Some(("a.tar.gz", "S")), None, None);
        assert_eq!(only["platforms"]["darwin-aarch64"]["url"], "http://127.0.0.1:8765/releases/download/v9/a.tar.gz");
        assert!(only["platforms"].get("windows-x86_64").is_none());
        assert!(only["platforms"].get("linux-x86_64").is_none());
        let linux = latest_json("1.1.0", "", "x", RELEASES, "v2.2.0", None, None, Some(("RockWheel-linux-x86_64.AppImage", "L")));
        assert_eq!(linux["platforms"].as_object().unwrap().keys().collect::<Vec<_>>(), ["linux-x86_64"]);
    }

    /// The names install.sh and install.ps1 download (C6), each from the
    /// build the Linux workflow lists in SHA256SUMS-linux; a glibc build has
    /// no release name
    #[test]
    fn rwclassic_s_release_names() {
        assert_eq!(rwclassic_name(UNIVERSAL), Some("rwclassic"));
        assert_eq!(rwclassic_name("x86_64-pc-windows-gnu"), Some("rwclassic.exe"));
        assert_eq!(rwclassic_name("x86_64-unknown-linux-gnu"), None);
        assert_eq!(rwclassic_name("aarch64-unknown-linux-gnu"), None);
        let workflow = fs::read_to_string(root().join(".github/workflows/linux.yml")).unwrap();
        assert!(workflow.contains("cargo xtask rwclassic \"${{ matrix.arch }}-unknown-linux-musl\" out"));
        let mut listed = vec![];
        for arch in ["x86_64", "aarch64"] {
            let name = format!("rwclassic-linux-{arch}");
            assert_eq!(rwclassic_name(&format!("{arch}-unknown-linux-musl")), Some(name.as_str()));
            assert!(workflow.contains(&format!("arch: {arch}")));
            listed.push(format!("ipodpatcher-linux-{arch}"));
        }
        listed.extend(["rwclassic-linux-x86_64".into(), "rwclassic-linux-aarch64".into()]);
        assert!(workflow.contains(&format!("sha256sum {} > SHA256SUMS-linux", listed.join(" "))));
    }
}
