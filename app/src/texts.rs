//! The few texts the app's Rust side shows the person itself, in the
//! window's language: the password dialog's prompts, the folder picker's
//! title, the question before another firmware's `.rockbox` is renamed
//! (flow.rs) and the Mac's menu bar. The window sends them with each change of language
//! (`set_texts`); until it has, or for a key it didn't send, the English
//! default is used. Errors' details and Copy Report stay English: they are
//! technical, for an issue.

use std::collections::HashMap;
use std::sync::Mutex;

static TEXTS: Mutex<Option<HashMap<String, String>>> = Mutex::new(None);

/// The keys the window may set; anything else is ignored
pub const KEYS: &[&str] = &[
    "prompt_check",
    "prompt_install",
    "prompt_prepare",
    "prompt_convert",
    "prompt_admin_read",
    "prompt_admin_convert",
    "prompt_admin_prepare",
    "prompt_remove",
    "picker_title",
    "aside_title",
    "aside_text",
    "aside_rename",
    "aside_cancel",
];

/// The Mac's menu bar (menu.rs): (key, English)
pub const MENU: &[(&str, &str)] = &[
    ("menu_about", "About RockWheel"),
    ("menu_services", "Services"),
    ("menu_hide", "Hide RockWheel"),
    ("menu_hide_others", "Hide Others"),
    ("menu_show_all", "Show All"),
    ("menu_quit", "Quit RockWheel"),
    ("menu_file", "File"),
    ("menu_close_window", "Close Window"),
    ("menu_edit", "Edit"),
    ("menu_undo", "Undo"),
    ("menu_redo", "Redo"),
    ("menu_cut", "Cut"),
    ("menu_copy", "Copy"),
    ("menu_paste", "Paste"),
    ("menu_select_all", "Select All"),
    ("menu_view", "View"),
    ("menu_fullscreen", "Enter Full Screen"),
    ("menu_window", "Window"),
    ("menu_minimize", "Minimise"),
    ("menu_zoom", "Zoom"),
    ("menu_help", "Help"),
    ("menu_send_logs", "Send iPod Logs…"),
];

/// A text by its key, or `default` (English)
pub fn text(key: &str, default: &str) -> String {
    let guard = TEXTS.lock().unwrap_or_else(|p| p.into_inner());
    guard
        .as_ref()
        .and_then(|m| m.get(key))
        .filter(|s| !s.trim().is_empty())
        .cloned()
        .unwrap_or_else(|| default.to_string())
}

/// From the window: only the known keys, each at most 300 characters and
/// without control characters (they go into a system dialog)
pub fn set(texts: HashMap<String, String>) {
    let clean: HashMap<String, String> = texts
        .into_iter()
        .filter(|(k, v)| {
            (KEYS.contains(&k.as_str()) || MENU.iter().any(|(m, _)| m == k)) && v.chars().count() <= 300 && !v.chars().any(char::is_control)
        })
        .collect();
    *TEXTS.lock().unwrap_or_else(|p| p.into_inner()) = Some(clean);
}

/// The system's preferred languages, most preferred first, as BCP 47 tags
/// ("ru-RU", "zh-Hans-CN"): the window picks its catalog from them
pub fn system_languages() -> Vec<String> {
    #[cfg(target_os = "macos")]
    {
        use core_foundation::array::CFArray;
        use core_foundation::base::TCFType;
        use core_foundation::string::CFString;
        // SAFETY: a Copy function: we own the array it returns, wrapped once
        let langs: CFArray<CFString> = unsafe {
            let r = core_foundation_sys::locale::CFLocaleCopyPreferredLanguages();
            if r.is_null() {
                return Vec::new();
            }
            CFArray::wrap_under_create_rule(r)
        };
        langs.iter().map(|s| s.to_string()).collect()
    }
    #[cfg(windows)]
    {
        use windows_sys::Win32::Globalization::{GetUserPreferredUILanguages, MUI_LANGUAGE_NAME};
        let mut count = 0u32;
        let mut len = 0u32;
        // SAFETY: the first call only measures; the second fills a buffer of that size
        unsafe {
            if GetUserPreferredUILanguages(MUI_LANGUAGE_NAME, &mut count, std::ptr::null_mut(), &mut len) == 0 || len == 0 {
                return Vec::new();
            }
            let mut buf = vec![0u16; len as usize];
            if GetUserPreferredUILanguages(MUI_LANGUAGE_NAME, &mut count, buf.as_mut_ptr(), &mut len) == 0 {
                return Vec::new();
            }
            buf.split(|&c| c == 0).filter(|s| !s.is_empty()).map(String::from_utf16_lossy).collect()
        }
    }
    #[cfg(not(any(target_os = "macos", windows)))]
    {
        let var = |k: &str| std::env::var(k).ok();
        locale_tags(var("LANGUAGE").as_deref(), var("LC_ALL").as_deref(), var("LC_MESSAGES").as_deref(), var("LANG").as_deref())
    }
}

/// Linux's languages, as gettext reads them for messages: the locale is
/// LC_ALL, else LC_MESSAGES, else LANG; LANGUAGE, a list by preference
/// (`ru:en_GB`), goes before it unless the locale is C or POSIX, where
/// gettext ignores it. Each becomes a BCP 47 tag: `ru_RU.UTF-8` is `ru-RU`,
/// `sr_RS@latin` `sr-Latn-RS`; C and POSIX are no language.
#[cfg_attr(any(target_os = "macos", windows), allow(dead_code))]
pub fn locale_tags(language: Option<&str>, lc_all: Option<&str>, lc_messages: Option<&str>, lang: Option<&str>) -> Vec<String> {
    fn set(v: Option<&str>) -> Option<&str> {
        v.map(str::trim).filter(|v| !v.is_empty())
    }
    let locale = set(lc_all).or(set(lc_messages)).or(set(lang));
    let plain = |l: &str| {
        let base = l.split(['.', '@']).next().unwrap_or("");
        base == "C" || base == "POSIX"
    };
    let mut out: Vec<String> = Vec::new();
    let mut add = |l: &str| {
        if let Some(t) = locale_tag(l) {
            if !out.contains(&t) {
                out.push(t);
            }
        }
    };
    if let Some(loc) = locale.filter(|l| !plain(l)) {
        for l in set(language).unwrap_or("").split(':') {
            add(l);
        }
        add(loc);
    }
    out
}

/// One POSIX locale name (`language[_territory][.codeset][@modifier]`) as a tag
#[cfg_attr(any(target_os = "macos", windows), allow(dead_code))]
fn locale_tag(l: &str) -> Option<String> {
    let (rest, modifier) = match l.split_once('@') {
        Some((r, m)) => (r, Some(m)),
        None => (l, None),
    };
    let name = rest.split('.').next().unwrap_or("");
    let (lang, region) = match name.split_once('_') {
        Some((a, b)) => (a, Some(b)),
        None => (name, None),
    };
    let ok = |s: &str, n: std::ops::RangeInclusive<usize>| n.contains(&s.len()) && s.bytes().all(|b| b.is_ascii_alphanumeric());
    if !ok(lang, 2..=3) || lang == "C" || region.is_some_and(|r| !ok(r, 2..=3)) {
        return None;
    }
    let mut tag = lang.to_ascii_lowercase();
    match modifier {
        Some("latin") => tag.push_str("-Latn"),
        Some("cyrillic") => tag.push_str("-Cyrl"),
        _ => {}
    }
    if let Some(r) = region {
        tag.push('-');
        tag.push_str(&r.to_ascii_uppercase());
    }
    Some(tag)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn known_keys_only_and_english_by_default() {
        assert_eq!(text("prompt_check", "English"), "English");
        let mut m = HashMap::new();
        m.insert("prompt_check".to_string(), "RockWheel хочет прочитать диск iPod.".to_string());
        m.insert("other".to_string(), "x".to_string());
        m.insert("picker_title".to_string(), "two\nlines".to_string());
        m.insert("prompt_install".to_string(), "  ".to_string());
        set(m);
        assert_eq!(text("prompt_check", "English"), "RockWheel хочет прочитать диск iPod.");
        assert_eq!(text("other", "English"), "English");
        assert_eq!(text("picker_title", "English"), "English", "a control character refuses it");
        assert_eq!(text("prompt_install", "English"), "English", "blank is no text");
        let mut m = HashMap::new();
        m.insert("menu_quit".to_string(), "RockWheel beenden".to_string());
        set(m);
        assert_eq!(text("menu_quit", "Quit RockWheel"), "RockWheel beenden", "a menu text");
        set(HashMap::new());
    }

    #[test]
    fn linux_languages_as_gettext_reads_them() {
        let t = |language, all, msgs, lang| locale_tags(language, all, msgs, lang);
        assert_eq!(t(None, None, None, Some("ru_RU.UTF-8")), ["ru-RU"]);
        assert_eq!(t(Some("de:en_GB"), None, None, Some("de_DE.UTF-8")), ["de", "en-GB", "de-DE"]);
        // LC_ALL before LC_MESSAGES before LANG
        assert_eq!(t(None, Some("fr_FR.UTF-8"), Some("es_ES.UTF-8"), Some("it_IT.UTF-8")), ["fr-FR"]);
        assert_eq!(t(None, Some(""), Some("es_ES.UTF-8"), Some("it_IT.UTF-8")), ["es-ES"]);
        // the C locale: LANGUAGE ignored, no language at all
        assert!(t(Some("ru"), None, None, Some("C.UTF-8")).is_empty());
        assert!(t(Some("ru"), Some("POSIX"), None, Some("ru_RU.UTF-8")).is_empty());
        assert!(t(Some("ru"), None, None, None).is_empty());
        // scripts, Chinese regions, odd entries skipped
        assert_eq!(t(None, None, None, Some("sr_RS@latin")), ["sr-Latn-RS"]);
        assert_eq!(t(None, None, None, Some("zh_TW.UTF-8")), ["zh-TW"]);
        assert_eq!(t(Some("pt_BR::x_y_z:nb"), None, None, Some("pt_BR.UTF-8")), ["pt-BR", "nb"]);
        assert_eq!(t(None, None, None, Some("ca_ES.UTF-8@valencia")), ["ca-ES"]);
        assert!(t(None, None, None, Some("../../etc")).is_empty());
    }

    #[test]
    fn the_systems_languages_are_tags() {
        for l in system_languages() {
            assert!(!l.is_empty() && l.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_'), "{l}");
        }
    }
}
