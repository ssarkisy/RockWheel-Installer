//! The window's catalogs (app/ui/i18n/<tag>.js): every language has every
//! English (UK) message, of the same shape, with the same arguments; every
//! plural has each CLDR category its language needs; every select has the
//! same choices; and every message parses. args.js names only messages that
//! exist, with the arguments they use. Each catalog is in the bundles
//! (app/i18n-bundle.json): its InfoPlist.strings and its setup language.
//! With deno installed, i18n.js itself runs on every catalog
//! (app/tests/i18n-check.js).

use serde_json::Value;
use std::collections::{BTreeMap, BTreeSet};
use std::path::Path;

const DIR: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/ui/i18n");
const SOURCE: &str = "en-GB";

/// CLDR's cardinal plural categories (CLDR 46, as deno's ICU and macOS's
/// JavaScriptCore give them) for the catalogs' languages; "other" is always
/// needed. A runtime with older rules may ask for one not listed here
/// (Hebrew's former "many"), or lack one listed (Spanish's "many", for a
/// million): i18n.js then takes "other".
fn categories(tag: &str) -> &'static [&'static str] {
    match tag.split('-').next().unwrap() {
        "en" | "de" | "fi" | "nl" | "sv" | "da" | "nb" | "nn" | "eo" | "et" | "gl" | "el" | "eu" | "hu" | "bg" | "tr" | "is" | "hi" | "tl" => {
            &["one", "other"]
        }
        "es" | "it" | "pt" | "ca" | "fr" => &["one", "many", "other"],
        "ru" | "uk" | "pl" | "cs" | "sk" | "lt" => &["one", "few", "many", "other"],
        "hr" | "sr" | "ro" => &["one", "few", "other"],
        "sl" => &["one", "two", "few", "other"],
        "lv" => &["zero", "one", "other"],
        "ja" | "ko" | "zh" | "th" | "vi" => &["other"],
        "ar" => &["zero", "one", "two", "few", "many", "other"],
        "he" => &["one", "two", "other"],
        other => panic!("no plural categories listed for {other}: add them from CLDR"),
    }
}

const HEAD: &str = "// RockWheel's window in {tag}: its catalog (i18n.js explains the format).\n\
// The object given to I18N.add is strict JSON: the tests read it as such.\n\
\"use strict\";\nI18N.add(\"{tag}\", ";

/// A catalog file: its tag, from its name, and its messages. The file is
/// exactly catalogs.py's template, the header, `I18N.add("<tag>", ` and
/// `);`, around one JSON object: it is loaded as a script, so nothing else
/// may be in it.
fn catalog(path: &Path) -> (String, Value) {
    let text = std::fs::read_to_string(path).unwrap();
    let tag = path.file_stem().unwrap().to_str().unwrap().to_string();
    let head = HEAD.replace("{tag}", &tag);
    let body = text
        .strip_prefix(&head)
        .and_then(|t| t.strip_suffix(");\n"))
        .unwrap_or_else(|| panic!("{}: not the catalog template (header, I18N.add(\"{tag}\", {{…}});)", path.display()));
    let v: Value = serde_json::from_str(body).unwrap_or_else(|e| panic!("{}: {e}", path.display()));
    assert!(v.is_object(), "{}: not an object", path.display());
    (tag, v)
}

fn catalogs() -> BTreeMap<String, Value> {
    let mut out = BTreeMap::new();
    for e in std::fs::read_dir(DIR).unwrap() {
        let p = e.unwrap().path();
        let name = p.file_name().unwrap().to_str().unwrap().to_string();
        if name == "args.js" || !name.ends_with(".js") {
            continue;
        }
        let (tag, v) = catalog(&p);
        out.insert(tag, v);
    }
    out
}

/// A parsed message: the arguments it names, and each plural or select
/// with its selectors
#[derive(Default, Debug)]
struct Shape {
    args: BTreeSet<String>,
    plurals: Vec<(String, BTreeSet<String>)>,
    selects: Vec<(String, BTreeSet<String>)>,
}

fn parse(text: &str, shape: &mut Shape) -> Result<(), String> {
    let b: Vec<char> = text.chars().collect();
    let end = message(&b, 0, 0, shape)?;
    if end != b.len() {
        return Err(format!("unbalanced at {end}"));
    }
    Ok(())
}

fn message(b: &[char], mut i: usize, depth: usize, shape: &mut Shape) -> Result<usize, String> {
    while i < b.len() {
        match b[i] {
            '{' => i = argument(b, i + 1, depth, shape)?,
            '}' if depth > 0 => return Ok(i),
            '}' => return Err(format!("stray }} at {i}")),
            _ => i += 1,
        }
    }
    if depth > 0 {
        return Err("unclosed branch".into());
    }
    Ok(i)
}

fn argument(b: &[char], mut i: usize, depth: usize, shape: &mut Shape) -> Result<usize, String> {
    let start = i;
    while i < b.len() && b[i] != ',' && b[i] != '}' {
        i += 1;
    }
    if i >= b.len() {
        return Err("unclosed {".into());
    }
    let name: String = b[start..i].iter().collect::<String>().trim().to_string();
    if name.is_empty() || !name.chars().all(|c| c.is_ascii_alphanumeric() || c == '_') {
        return Err(format!("bad argument name {name:?}"));
    }
    shape.args.insert(name.clone());
    if b[i] == '}' {
        return Ok(i + 1);
    }
    i += 1;
    let ks = i;
    while i < b.len() && b[i] != ',' {
        i += 1;
    }
    let kind: String = b[ks..i].iter().collect::<String>().trim().to_string();
    if kind != "plural" && kind != "select" {
        return Err(format!("{name}: unknown kind {kind:?}"));
    }
    i += 1;
    let mut selectors = BTreeSet::new();
    loop {
        while i < b.len() && b[i].is_whitespace() {
            i += 1;
        }
        if i >= b.len() {
            return Err(format!("{name}: unclosed"));
        }
        if b[i] == '}' {
            break;
        }
        let ss = i;
        while i < b.len() && b[i] != '{' && !b[i].is_whitespace() {
            i += 1;
        }
        let sel: String = b[ss..i].iter().collect();
        while i < b.len() && b[i].is_whitespace() {
            i += 1;
        }
        // as i18n.js reads a selector: =?[\w-]+
        let word = sel.strip_prefix('=').unwrap_or(&sel);
        if i >= b.len() || b[i] != '{' || word.is_empty() || !word.chars().all(|c| c.is_ascii_alphanumeric() || c == '_' || c == '-') {
            return Err(format!("{name}: bad branch {sel:?}"));
        }
        if !selectors.insert(sel.clone()) {
            return Err(format!("{name}: branch {sel} twice"));
        }
        i = message(b, i + 1, depth + 1, shape)?;
        i += 1; // the branch's }
    }
    if kind == "plural" {
        shape.plurals.push((name, selectors));
    } else {
        shape.selects.push((name, selectors));
    }
    Ok(i + 1)
}

fn walk<'a>(path: String, v: &'a Value, out: &mut BTreeMap<String, &'a Value>) {
    match v {
        Value::Object(m) => {
            for (k, x) in m {
                walk(if path.is_empty() { k.clone() } else { format!("{path}.{k}") }, x, out);
            }
        }
        _ => {
            out.insert(path, v);
        }
    }
}

fn leaves(v: &Value) -> BTreeMap<String, &Value> {
    let mut out = BTreeMap::new();
    walk(String::new(), v, &mut out);
    out
}

fn strings_of(v: &Value) -> Vec<&str> {
    match v {
        Value::String(s) => vec![s.as_str()],
        Value::Array(a) => a.iter().map(|x| x.as_str().expect("a list holds strings")).collect(),
        _ => panic!("a message is a string or a list"),
    }
}

#[test]
fn every_language_has_every_message_with_its_arguments_and_plurals() {
    let all = catalogs();
    let source = leaves(&all[SOURCE]);
    assert!(all.len() >= 2, "{:?}", all.keys());
    let mut problems = Vec::new();
    for (tag, cat) in &all {
        let these = leaves(cat);
        for k in source.keys() {
            if !these.contains_key(k) {
                problems.push(format!("{tag}: {k} is missing"));
            }
        }
        for k in these.keys() {
            if !source.contains_key(k) {
                problems.push(format!("{tag}: {k} isn't an English (UK) message"));
            }
        }
        for (k, v) in &these {
            let Some(src) = source.get(k) else { continue };
            let (a, b) = (strings_of(src), strings_of(v));
            if a.len() != b.len() {
                problems.push(format!("{tag}: {k} has {} items, English {}", b.len(), a.len()));
                continue;
            }
            for (sa, sb) in a.iter().zip(&b) {
                let (mut ea, mut eb) = (Shape::default(), Shape::default());
                if let Err(e) = parse(sa, &mut ea) {
                    problems.push(format!("en-GB: {k}: {e}"));
                }
                if let Err(e) = parse(sb, &mut eb) {
                    problems.push(format!("{tag}: {k}: {e}"));
                    continue;
                }
                if ea.args != eb.args {
                    problems.push(format!("{tag}: {k}: arguments {:?}, English {:?}", eb.args, ea.args));
                }
                // each plural has its language's categories (exact =N may be added)
                for (name, sel) in &eb.plurals {
                    for c in categories(tag) {
                        if !sel.contains(*c) {
                            problems.push(format!("{tag}: {k}: plural {name} lacks {c}"));
                        }
                    }
                    for s in sel {
                        if !s.starts_with('=') && !["zero", "one", "two", "few", "many", "other"].contains(&s.as_str()) {
                            problems.push(format!("{tag}: {k}: plural {name} has an unknown category {s}"));
                        }
                    }
                }
                let plural_args = |s: &Shape| s.plurals.iter().map(|p| p.0.clone()).collect::<BTreeSet<_>>();
                if plural_args(&ea) != plural_args(&eb) {
                    problems.push(format!("{tag}: {k}: plurals over {:?}, English {:?}", plural_args(&eb), plural_args(&ea)));
                }
                let sel_of = |s: &Shape| s.selects.iter().map(|p| (p.0.clone(), p.1.clone())).collect::<BTreeSet<_>>();
                if sel_of(&ea) != sel_of(&eb) {
                    problems.push(format!("{tag}: {k}: selects {:?}, English {:?}", sel_of(&eb), sel_of(&ea)));
                }
            }
        }
    }
    assert!(problems.is_empty(), "{} problems:\n{}", problems.len(), problems.join("\n"));
}

#[test]
fn args_name_existing_messages_and_their_arguments() {
    let text = std::fs::read_to_string(format!("{DIR}/args.js")).unwrap();
    let open = text.find("I18N.args(").unwrap() + 10;
    let close = text.rfind(')').unwrap();
    let args: BTreeMap<String, Vec<String>> = serde_json::from_str(&text[open..close]).unwrap();
    let cat = &catalogs()[SOURCE];
    let source = leaves(cat);
    for (path, names) in &args {
        // a message, or a {mac, windows, linux} set of them
        let targets: Vec<&Value> = match source.get(path) {
            Some(v) => vec![v],
            None => ["mac", "windows", "linux"].iter().filter_map(|p| source.get(&format!("{path}.{p}")).copied()).collect(),
        };
        assert!(!targets.is_empty(), "args.js names {path}, which isn't a message");
        for v in targets {
            for s in strings_of(v) {
                let mut sh = Shape::default();
                parse(s, &mut sh).unwrap();
                if names.first().map(String::as_str) != Some("@") {
                    let listed: BTreeSet<String> = names.iter().cloned().collect();
                    assert!(sh.args.is_subset(&listed), "{path}: uses {:?}, args.js lists {listed:?}", sh.args);
                }
            }
        }
    }
    // and every message with arguments is in args.js
    for (path, v) in &source {
        for s in strings_of(v) {
            let mut sh = Shape::default();
            parse(s, &mut sh).unwrap();
            let base = path.strip_suffix(".mac").or_else(|| path.strip_suffix(".windows")).or_else(|| path.strip_suffix(".linux")).unwrap_or(path);
            assert!(sh.args.is_empty() || args.contains_key(base), "{path} has arguments {:?} but args.js doesn't list it", sh.args);
        }
    }
}

/// The games' names, from the firmware's .lang files: one for each game the
/// core knows, the extra ones the window lists and the firmware's own it
/// names under them, and nothing else
#[test]
fn the_games_names_are_the_cores() {
    let want: BTreeSet<String> =
        rw_core::games::EXTRA.iter().map(|k| k.name).chain(rw_core::games::BUILT_IN.iter().copied()).map(String::from).collect();
    for (tag, cat) in catalogs() {
        let names = cat["options"]["games"]["names"].as_object().unwrap_or_else(|| panic!("{tag}: no options.games.names"));
        assert_eq!(names.keys().cloned().collect::<BTreeSet<_>>(), want, "{tag}");
        for (k, v) in names {
            let ok = v.as_str().is_some_and(|s| !s.trim().is_empty() && s.trim() == s && !s.contains(['{', '}', '#']));
            assert!(ok, "{tag}: {k} {v}");
        }
    }
}

#[test]
fn the_language_list_is_the_catalogs() {
    let js = std::fs::read_to_string(concat!(env!("CARGO_MANIFEST_DIR"), "/ui/i18n.js")).unwrap();
    let start = js.find("const LANGS = [").unwrap();
    let end = start + js[start..].find("];").unwrap();
    let listed: BTreeSet<String> = js[start..end]
        .lines()
        .filter_map(|l| l.trim().strip_prefix("[\"").and_then(|r| r.split('"').next()).map(str::to_string))
        .collect();
    let files: BTreeSet<String> = catalogs().keys().cloned().collect();
    assert_eq!(listed, files, "i18n.js's LANGS and the catalog files");
}

#[test]
fn the_parser_refuses_broken_messages() {
    for bad in [
        "{",
        "}",
        "{n, plural, one {x}",
        "{n, plural, one x}",
        "{n, choose, a {b}}",
        "{n, plural, one {a} one {b}}",
        "{}",
        // i18n.js throws on these selectors, and would show the braces
        "{n, plural, =1.5 {a} other {b}}",
        "{n, plural, o.e {a} other {b}}",
        "{n, plural, = {a} other {b}}",
    ] {
        assert!(parse(bad, &mut Shape::default()).is_err(), "{bad}");
    }
    let mut s = Shape::default();
    parse("{a, select, none {{b}} other {{b} · {c}}}", &mut s).unwrap();
    assert_eq!(s.args, ["a", "b", "c"].iter().map(|x| x.to_string()).collect());
}

fn app_file(rel: &str) -> String {
    let path = format!("{}/{rel}", env!("CARGO_MANIFEST_DIR"));
    std::fs::read_to_string(&path).unwrap_or_else(|e| panic!("{path}: {e}"))
}

/// app/i18n-bundle.json: each catalog's .lproj and NSIS language
fn bundle() -> (BTreeMap<String, String>, BTreeMap<String, Option<String>>) {
    let v: Value = serde_json::from_str(&app_file("i18n-bundle.json")).unwrap();
    let lproj = serde_json::from_value(v["lproj"].clone()).unwrap();
    let nsis = serde_json::from_value(v["nsis"].clone()).unwrap();
    (lproj, nsis)
}

/// macOS's own texts per language (scripts/make-infoplist-strings.py), one
/// .lproj for every catalog and no other: what the catalogs say, and in the
/// bundle
#[test]
fn infoplist_strings_follow_the_catalogs() {
    let all = catalogs();
    let (lproj, _) = bundle();
    for k in lproj.keys() {
        assert!(all.contains_key(k), "i18n-bundle.json's lproj names {k}, which has no catalog");
    }
    let conf: Value = serde_json::from_str(&app_file("tauri.conf.json")).unwrap();
    let files = conf["bundle"]["macOS"]["files"].as_object().unwrap();
    let mut want = BTreeSet::new();
    for (tag, cat) in &all {
        let dir = lproj.get(tag).cloned().unwrap_or_else(|| tag.clone());
        let rel = format!("macos/{dir}.lproj/InfoPlist.strings");
        let text = app_file(&rel);
        for (key, field) in [("NSAppleEventsUsageDescription", "plist_apple_events"), ("NSRemovableVolumesUsageDescription", "plist_removable_volumes")] {
            let want = cat["system"][field].as_str().unwrap().replace('\\', "\\\\").replace('"', "\\\"");
            assert!(text.contains(&format!("\"{key}\" = \"{want}\";")), "{rel}: {key} isn't the catalog's; run scripts/make-infoplist-strings.py");
        }
        let entry = format!("Resources/{dir}.lproj/InfoPlist.strings");
        assert_eq!(files.get(&entry).and_then(Value::as_str), Some(rel.as_str()), "tauri.conf.json doesn't bundle {dir}.lproj: run scripts/make-infoplist-strings.py");
        want.insert(entry);
    }
    let have: BTreeSet<String> = files.keys().cloned().collect();
    assert_eq!(have, want, "tauri.conf.json bundles .lproj folders of no catalog");
    let dirs: BTreeSet<String> = std::fs::read_dir(format!("{}/macos", env!("CARGO_MANIFEST_DIR")))
        .unwrap()
        .filter_map(|e| e.ok()?.file_name().into_string().ok())
        .filter(|n| n.ends_with(".lproj"))
        .map(|n| format!("Resources/{n}/InfoPlist.strings"))
        .collect();
    assert_eq!(dirs, want, "app/macos has .lproj folders of no catalog");
}

/// Every catalog has its setup language (or none, said so), and the setup
/// has exactly those
#[test]
fn setup_languages_follow_the_catalogs() {
    let all = catalogs();
    let (_, nsis) = bundle();
    let tags: BTreeSet<&String> = all.keys().collect();
    let mapped: BTreeSet<&String> = nsis.keys().collect();
    assert_eq!(mapped, tags, "i18n-bundle.json's nsis has an entry for each catalog and no other");
    let conf: Value = serde_json::from_str(&app_file("tauri.conf.json")).unwrap();
    let list: Vec<String> =
        conf["bundle"]["windows"]["nsis"]["languages"].as_array().unwrap().iter().map(|l| l.as_str().unwrap().to_string()).collect();
    // the first is the setup's language where the system's matches none
    assert_eq!(list.first().map(String::as_str), Some("English"), "the setup's first language");
    let have: BTreeSet<String> = list.into_iter().collect();
    let want: BTreeSet<String> = nsis.values().flatten().cloned().collect();
    assert_eq!(have, want, "tauri.conf.json's NSIS languages: run scripts/make-infoplist-strings.py");
}

/// The English the Rust side shows before the window's first set_texts is
/// the English (UK) catalog's
#[test]
fn rust_defaults_are_the_catalogs_english() {
    let system = catalogs()[SOURCE]["system"].clone();
    let mut seen = 0;
    for file in ["main.rs", "elevate.rs", "prepare.rs", "flow.rs", "flow/classic.rs", "remove.rs"] {
        let src = app_file(&format!("src/{file}"));
        let consts: BTreeMap<String, String> = src
            .lines()
            .filter_map(|l| {
                let l = l.trim().strip_prefix("const ")?;
                let (name, rest) = l.split_once(": &str = \"")?;
                Some((name.to_string(), rest.strip_suffix("\";")?.to_string()))
            })
            .collect();
        let mut rest = src.as_str();
        while let Some(at) = rest.find("text(\"") {
            rest = &rest[at + 6..];
            let key = &rest[..rest.find('"').unwrap()];
            let after = rest[key.len() + 1..].trim_start().strip_prefix(',').unwrap().trim_start();
            let default = match after.strip_prefix('"') {
                Some(lit) => lit[..lit.find('"').unwrap()].to_string(),
                None => {
                    let name: String = after.chars().take_while(|c| c.is_ascii_alphanumeric() || *c == '_').collect();
                    consts.get(&name).cloned().unwrap_or_else(|| panic!("{file}: {key}'s default {name} isn't a const here"))
                }
            };
            assert_eq!(Some(default.as_str()), system[key].as_str(), "{file}: {key}'s English default");
            seen += 1;
        }
    }
    assert!(seen >= 11, "{seen} defaults found");
}

/// The window's "system" texts are the ones texts.rs takes (but the two
/// InfoPlist.strings questions, which go into the bundle), and the menu's
/// English defaults are the English (UK) catalog's
#[test]
fn texts_rs_takes_the_catalogs_system_texts() {
    let src = app_file("src/texts.rs");
    let block = |start: &str| {
        let at = src.find(start).unwrap_or_else(|| panic!("texts.rs: {start}"));
        src[at..at + src[at..].find("];").unwrap()].to_string()
    };
    let quoted = |text: &str| text.split('"').skip(1).step_by(2).map(str::to_string).collect::<Vec<_>>();
    let mut taken: BTreeSet<String> = quoted(&block("pub const KEYS: &[&str] = &[")).into_iter().collect();
    let menu = quoted(&block("pub const MENU: &[(&str, &str)] = &["));
    let system = catalogs()[SOURCE]["system"].as_object().unwrap().clone();
    for pair in menu.chunks(2) {
        assert_eq!(system.get(&pair[0]).and_then(Value::as_str), Some(pair[1].as_str()), "texts.rs MENU: {}", pair[0]);
        taken.insert(pair[0].clone());
    }
    let want: BTreeSet<String> = system.keys().filter(|k| !k.starts_with("plist_")).cloned().collect();
    assert_eq!(taken, want, "texts.rs's KEYS and MENU, and the catalogs' system texts");
}

/// i18n.js itself on every catalog, with deno (app/tests/i18n-check.js);
/// skipped when deno isn't installed
#[test]
fn i18n_js_formats_every_message() {
    let dir = env!("CARGO_MANIFEST_DIR");
    let deno = std::env::var("DENO").unwrap_or_else(|_| "deno".into());
    let ui = format!("{dir}/ui");
    let run = std::process::Command::new(&deno)
        .args(["run", "--quiet", "--no-prompt", &format!("--allow-read={ui}")])
        .arg(format!("{dir}/tests/i18n-check.js"))
        .arg(&ui)
        .output();
    let out = match run {
        Ok(o) => o,
        Err(e) => {
            eprintln!("skipped: deno ({deno}) can't be run: {e}");
            return;
        }
    };
    let text = format!("{}{}", String::from_utf8_lossy(&out.stdout), String::from_utf8_lossy(&out.stderr));
    assert!(out.status.success() && text.contains("ALL OK"), "{text}");
}

/// Every language of the Windows setup has Tauri's own strings: a file Tauri
/// 2.10 wires in, or one of ours with all of its 27 strings. Tauri ships a
/// Hebrew.nsh without wiring it, and a language with no file only warns at
/// build time.
#[test]
fn setup_languages_have_tauri_strings() {
    const WIRED: [&str; 22] = [
        "Arabic", "Bulgarian", "Dutch", "English", "German", "Italian", "Japanese", "Korean", "PortugueseBR", "Russian", "TradChinese",
        "SimpChinese", "French", "Spanish", "SpanishInternational", "Persian", "Turkish", "Swedish", "Portuguese", "Ukrainian", "Norwegian",
        "Vietnamese",
    ];
    const KEYS: [&str; 27] = [
        "addOrReinstall", "alreadyInstalled", "alreadyInstalledLong", "appRunning", "appRunningOkKill", "chooseMaintenanceOption",
        "chooseHowToInstall", "createDesktop", "dontUninstall", "dontUninstallDowngrade", "failedToKillApp", "installingWebview2",
        "newerVersionInstalled", "older", "olderOrUnknownVersionInstalled", "silentDowngrades", "unableToUninstall", "uninstallApp",
        "uninstallBeforeInstalling", "unknown", "webview2AbortError", "webview2DownloadError", "webview2DownloadSuccess",
        "webview2Downloading", "webview2InstallError", "webview2InstallSuccess", "deleteAppData",
    ];
    let dir = env!("CARGO_MANIFEST_DIR");
    let conf: Value = serde_json::from_str(&std::fs::read_to_string(format!("{dir}/tauri.conf.json")).unwrap()).unwrap();
    let nsis = &conf["bundle"]["windows"]["nsis"];
    let custom = nsis["customLanguageFiles"].as_object().unwrap();
    for lang in nsis["languages"].as_array().unwrap().iter().map(|l| l.as_str().unwrap()) {
        let Some(file) = custom.get(lang) else {
            assert!(WIRED.contains(&lang), "the setup's {lang} has no Tauri strings: add app/nsis/{lang}.nsh to customLanguageFiles");
            continue;
        };
        let path = format!("{dir}/{}", file.as_str().unwrap());
        let text = std::fs::read_to_string(&path).unwrap_or_else(|e| panic!("{path}: {e}"));
        let id = format!("${{LANG_{}}}", lang.to_uppercase());
        let mut found: Vec<&str> = Vec::new();
        for line in text.lines().filter(|l| !l.trim().is_empty() && !l.trim_start().starts_with(';')) {
            let mut words = line.split_whitespace();
            assert_eq!(words.next(), Some("LangString"), "{path}: {line}");
            let key = words.next().unwrap();
            assert_eq!(words.next(), Some(id.as_str()), "{path}: {key} isn't for {lang}");
            found.push(key);
        }
        let mut want = KEYS.to_vec();
        want.sort_unstable();
        found.sort_unstable();
        assert_eq!(found, want, "{path}: not Tauri's 27 strings");
    }
}

/// The Last.fm helper's own English (agent/src/texts.rs), used until the
/// window has written its language's texts, is the catalog's
/// `lastfm.agent`, key for key
#[test]
fn the_helper_s_english_is_the_catalogs() {
    let agent = catalogs()[SOURCE]["lastfm"]["agent"].clone();
    let catalog: BTreeMap<String, String> = agent
        .as_object()
        .unwrap()
        .iter()
        .map(|(k, v)| (k.clone(), v.as_str().unwrap().to_string()))
        .collect();
    let builtin: BTreeMap<String, String> =
        rw_agent::texts::ENGLISH.iter().map(|(k, v)| (k.to_string(), v.to_string())).collect();
    assert_eq!(builtin, catalog);
}
