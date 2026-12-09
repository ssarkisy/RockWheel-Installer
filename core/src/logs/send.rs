//! What Send Logs hands to the system, built as data: an email to RockWheel's
//! author with the zip attached, or a GitHub issue the person finishes. The
//! app passes these to Mail (NSSharingService), to the Windows mail program
//! (MAPISendMailW), to xdg-email, or opens a mailto: or https: address; the
//! person sends it. Nothing here sends anything.

use std::ffi::OsString;
use std::path::{Path, PathBuf};

/// The address the hang screen gives
pub const ADDRESS: &str = "s.sarkisian@mail.com";
/// A new issue of the public repository
pub const ISSUES: &str = "https://github.com/ssarkisy/RockWheel/issues/new";
/// The issue's text at most, before it goes into the address: a long
/// address is cut by some browsers
pub const ISSUE_BODY_MAX: usize = 2048;
/// A mailto: address at most, the note cut to fit: Windows hands a mail
/// program about 2,048 characters of one (Internet Explorer's 2,083 is the
/// limit Outlook's handler keeps), and other clients cut long ones too
pub const MAILTO_MAX: usize = 2000;

/// What the message says of the iPod and this computer
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct Facts {
    /// "iPod Video" or "iPod photo"
    pub model: Option<String>,
    /// RockWheel's version on the iPod
    pub firmware: Option<String>,
    /// this app's
    pub app: String,
    /// as [`crate::report::system`] says it: "macOS 15.1 (aarch64)"
    pub system: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Email {
    pub to: String,
    pub subject: String,
    pub body: String,
    pub attachment: PathBuf,
    /// the note the body begins with, for a mailto: that cuts it
    note: String,
}

/// The facts' lines, the same in the email and the issue
fn facts_text(f: &Facts) -> String {
    let mut s = String::new();
    s += &format!("iPod: {}\n", f.model.as_deref().unwrap_or("unknown"));
    s += &format!("RockWheel on the iPod: {}\n", f.firmware.as_deref().unwrap_or("unknown"));
    s += &format!("RockWheel app: {} ({})\n", f.app, f.system);
    s
}

/// The person's note, its line ends as LF and trimmed
fn clean(note: &str) -> String {
    note.replace("\r\n", "\n").replace('\r', "\n").trim().to_string()
}

/// The subject: the note's first line, cut at 60 characters
fn subject(note: &str) -> String {
    let first = note.lines().map(str::trim).find(|l| !l.is_empty()).unwrap_or("");
    if first.is_empty() {
        return "RockWheel logs".to_string();
    }
    let cut: String = first.chars().take(60).collect();
    let more = if first.chars().count() > 60 { "…" } else { "" };
    format!("RockWheel logs: {cut}{more}")
}

/// The email with the zip at `zip`; `hidden` says the zip has names and
/// paths left out
pub fn email(note: &str, facts: &Facts, zip: &Path, hidden: bool) -> Email {
    let note = clean(note);
    let mut body = String::new();
    if !note.is_empty() {
        body += &note;
        body += "\n\n";
    }
    body += &facts_text(facts);
    let name = zip.file_name().map(|n| n.to_string_lossy().into_owned()).unwrap_or_default();
    let how = if hidden { "song names and paths left out" } else { "as the iPod wrote them" };
    body += &format!("Logs: {name}, {how}\n");
    Email { to: ADDRESS.to_string(), subject: subject(&note), body, attachment: zip.to_path_buf(), note }
}

/// The longest start of `text` whose `make` fits `max` bytes, "…" ending
/// one cut; None when even "…" alone doesn't
fn cut_to_fit(text: &str, max: usize, make: impl Fn(&str) -> usize) -> Option<String> {
    if make(text) <= max {
        return Some(text.to_string());
    }
    // the characters' ends; the longer a start, the longer `make`'s
    let ends: Vec<usize> = text.char_indices().map(|(i, _)| i).skip(1).collect();
    let (mut lo, mut hi) = (0, ends.len());
    let fits = |k: usize| {
        let s = format!("{}…", &text[..if k == 0 { 0 } else { ends[k - 1] }]);
        (make(&s) <= max).then_some(s)
    };
    let mut best = fits(0)?;
    while lo < hi {
        let mid = (lo + hi).div_ceil(2);
        match fits(mid) {
            Some(s) => {
                best = s;
                lo = mid;
            }
            None => hi = mid - 1,
        }
    }
    Some(best)
}

/// RFC 3986's unreserved characters kept, the rest as %XX of their UTF-8
fn pct(s: &str) -> String {
    let mut out = String::with_capacity(s.len() * 3);
    for &b in s.as_bytes() {
        if b.is_ascii_alphanumeric() || matches!(b, b'-' | b'.' | b'_' | b'~') {
            out.push(b as char);
        } else {
            out += &format!("%{b:02X}");
        }
    }
    out
}

/// The email as a mailto: address, without its zip, which a mailto: can't
/// carry (RFC 6068: line ends as CRLF): at most [`MAILTO_MAX`] characters,
/// the note cut to fit as the issue's is. A Cyrillic note of 4,000
/// characters would be some 24,000.
pub fn mailto(e: &Email) -> String {
    let rest = e.body.strip_prefix(e.note.as_str()).unwrap_or(&e.body);
    let make = |note: &str| format!("mailto:{}?subject={}&body={}", e.to, pct(&e.subject), pct(&format!("{note}{rest}").replace('\n', "\r\n")));
    match cut_to_fit(&e.note, MAILTO_MAX, |n| make(n).len()) {
        Some(note) => make(&note),
        // the facts alone too long, which they never are: the body without
        // the note, the subject still with its first 60 characters, and
        // the address, which may still be over MAILTO_MAX
        None => make(""),
    }
}

/// xdg-email's arguments for the email (Linux): the mail program it finds
/// opens it, the zip attached where that program takes --attach. For
/// Thunderbird, xdg-email puts the subject and the body between
/// apostrophes in its -compose string, where one of the note's would end
/// them: the note's are the typographic one, which looks the same. (One in
/// the Downloads folder's path still loses the attachment there: the screen
/// says to drag the zip in then.)
pub fn xdg_email_args(e: &Email) -> Vec<OsString> {
    let safe = |s: &str| s.replace('\'', "\u{2019}");
    vec![
        "--utf8".into(),
        "--subject".into(),
        safe(&e.subject).into(),
        "--body".into(),
        safe(&e.body).into(),
        "--attach".into(),
        e.attachment.clone().into_os_string(),
        e.to.clone().into(),
    ]
}

/// MAPISendMailW's strings (Windows), each UTF-16 ending in a NUL; the
/// app's call points the message's records at them
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Mapi {
    pub recipient: Vec<u16>,
    /// "SMTP:" and the address
    pub address: Vec<u16>,
    pub subject: Vec<u16>,
    pub body: Vec<u16>,
    /// the zip's full path, and its name as the message shows it
    pub path: Vec<u16>,
    pub file_name: Vec<u16>,
}

fn wide(s: &str) -> Vec<u16> {
    s.encode_utf16().chain(std::iter::once(0)).collect()
}

/// The email's strings for MAPISendMailW; None for a NUL in one of them,
/// which would cut it
pub fn mapi(e: &Email) -> Option<Mapi> {
    let path = e.attachment.to_str()?;
    let name = e.attachment.file_name()?.to_str()?;
    let body = e.body.replace('\n', "\r\n");
    let all = [e.to.as_str(), e.subject.as_str(), body.as_str(), path];
    if all.iter().any(|s| s.contains('\0')) {
        return None;
    }
    Some(Mapi {
        recipient: wide("RockWheel"),
        address: wide(&format!("SMTP:{}", e.to)),
        subject: wide(&e.subject),
        body: wide(&body),
        path: wide(path),
        file_name: wide(name),
    })
}

/// A new issue's address with its title and text filled in: the note
/// (cut to fit [`ISSUE_BODY_MAX`]) and the facts. The zip isn't in it: the
/// person drags it in.
pub fn issue_url(note: &str, facts: &Facts) -> String {
    let note = clean(note);
    let facts = facts_text(facts);
    let tail = format!("\n{facts}");
    // the note, a line between, the facts
    let room = ISSUE_BODY_MAX.saturating_sub(tail.len() + 1);
    let mut text = String::new();
    for c in note.chars() {
        if text.len() + c.len_utf8() + "…".len() > room {
            text.push('…');
            break;
        }
        text.push(c);
    }
    let body = if text.is_empty() { facts } else { format!("{text}\n{tail}") };
    let title = subject(&note);
    let title = title.strip_prefix("RockWheel logs: ").unwrap_or("Logs from my iPod");
    format!("{ISSUES}?title={}&body={}", pct(title), pct(&body))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn facts() -> Facts {
        Facts { model: Some("iPod Video (5G)".into()), firmware: Some("2.3.0".into()), app: "1.4.0".into(), system: "macOS 15.1".into() }
    }

    fn query(url: &str, key: &str) -> String {
        let q = url.split_once('?').unwrap().1;
        let v = q.split('&').find_map(|kv| kv.strip_prefix(&format!("{key}="))).unwrap();
        // undo pct()
        let b = v.as_bytes();
        let mut out = Vec::new();
        let mut i = 0;
        while i < b.len() {
            if b[i] == b'%' {
                out.push(u8::from_str_radix(&v[i + 1..i + 3], 16).unwrap());
                i += 3;
            } else {
                out.push(b[i]);
                i += 1;
            }
        }
        String::from_utf8(out).unwrap()
    }

    #[test]
    fn the_email_and_its_hand_offs() {
        let zip = Path::new("/Users/someone/Downloads/RockWheel-logs-2026-12-08.zip");
        let e = email("  It froze on the second song.\r\nThen it restarted.  ", &facts(), zip, true);
        assert_eq!(e.to, "s.sarkisian@mail.com");
        assert_eq!(e.subject, "RockWheel logs: It froze on the second song.");
        assert_eq!(
            e.body,
            "It froze on the second song.\nThen it restarted.\n\niPod: iPod Video (5G)\nRockWheel on the iPod: 2.3.0\n\
             RockWheel app: 1.4.0 (macOS 15.1)\nLogs: RockWheel-logs-2026-12-08.zip, song names and paths left out\n"
        );
        // the zip's folder isn't in the text
        assert!(!e.body.contains("someone") && !e.body.contains("Downloads"));
        let m = mailto(&e);
        assert!(m.starts_with("mailto:s.sarkisian@mail.com?subject=RockWheel%20logs%3A%20It%20froze"));
        assert_eq!(query(&m, "body"), e.body.replace('\n', "\r\n"));
        assert!(!m.contains(' ') && !m.contains('\n'));
        let args = xdg_email_args(&e);
        assert_eq!(args[0], "--utf8");
        assert_eq!(args[6], zip.as_os_str());
        assert_eq!(args.last().unwrap(), "s.sarkisian@mail.com");
        let w = mapi(&e).unwrap();
        assert_eq!(String::from_utf16(&w.address[..w.address.len() - 1]).unwrap(), "SMTP:s.sarkisian@mail.com");
        assert_eq!(String::from_utf16(&w.file_name[..w.file_name.len() - 1]).unwrap(), "RockWheel-logs-2026-12-08.zip");
        assert!(String::from_utf16(&w.body).unwrap().contains("restarted.\r\n\r\niPod"));
        assert!([&w.recipient, &w.address, &w.subject, &w.body, &w.path, &w.file_name].iter().all(|s| s.last() == Some(&0)));
        // no note: a plain subject
        let e = email("", &facts(), zip, false);
        assert_eq!(e.subject, "RockWheel logs");
        assert!(e.body.starts_with("iPod: iPod Video (5G)\n") && e.body.ends_with("as the iPod wrote them\n"));
        let long = "x".repeat(70);
        assert_eq!(email(&long, &facts(), zip, true).subject, format!("RockWheel logs: {}…", "x".repeat(60)));
        assert_eq!(mapi(&email("a\0b", &facts(), zip, true)), None);
    }

    #[test]
    fn a_long_note_s_mailto_is_cut() {
        let zip = Path::new("/Users/someone/Downloads/RockWheel-logs-2026-12-08.zip");
        // 4,000 Cyrillic characters over two lines: some 24,000 as an address
        let long = format!("{}\n{}", "ж".repeat(2000), "щ".repeat(1999));
        let e = email(&long, &facts(), zip, true);
        let m = mailto(&e);
        assert!(m.len() <= MAILTO_MAX, "{}", m.len());
        let body = query(&m, "body");
        // the note's start, cut by a whole character, then the facts whole
        assert!(body.starts_with("жжж") && body.contains("ж…\r\n\r\niPod: iPod Video (5G)\r\n"), "{body}");
        assert!(body.ends_with("Logs: RockWheel-logs-2026-12-08.zip, song names and paths left out\r\n"));
        // the longest that fits: one more character wouldn't
        let kept = body.find('…').unwrap();
        let one_more = format!("{}ж…{}", &body[..kept], &body[kept + "…".len()..]);
        let longer = format!("mailto:{}?subject={}&body={}", e.to, pct(&e.subject), pct(&one_more));
        assert!(longer.len() > MAILTO_MAX);
        // the subject is the note's first 60 characters, as before
        assert_eq!(query(&m, "subject"), format!("RockWheel logs: {}…", "ж".repeat(60)));
        // a short one, whole
        let e = email("It froze", &facts(), zip, true);
        assert!(query(&mailto(&e), "body").starts_with("It froze\r\n\r\niPod"));
        // no note
        let e = email("", &facts(), zip, true);
        assert!(query(&mailto(&e), "body").starts_with("iPod: "));
        // the facts alone too long, which they never are: the note left
        // out, never whole
        let big = Facts { system: "x".repeat(MAILTO_MAX), ..facts() };
        let e = email("A private note", &big, zip, true);
        let body = query(&mailto(&e), "body");
        assert!(body.starts_with("\r\n\r\niPod: ") && !body.contains("private"), "{body}");
    }

    #[test]
    fn xdg_email_s_text_without_apostrophes() {
        let zip = Path::new("/home/someone/Downloads/RockWheel-logs-2026-12-08.zip");
        let e = email("It doesn't play, then it's stuck, again", &facts(), zip, true);
        let args = xdg_email_args(&e);
        let text: Vec<String> = args.iter().map(|a| a.to_string_lossy().into_owned()).collect();
        assert_eq!(text[2], "RockWheel logs: It doesn\u{2019}t play, then it\u{2019}s stuck, again");
        assert!(text[4].starts_with("It doesn\u{2019}t play, then it\u{2019}s stuck, again\n\n"));
        assert!(text.iter().all(|a| !a.contains('\'')));
        // the mail and the other hand-offs keep the note as it was
        assert!(e.body.starts_with("It doesn't play"));
    }

    #[test]
    fn the_issue_fits_its_address() {
        let url = issue_url("Covers look like noise", &facts());
        assert!(url.starts_with("https://github.com/ssarkisy/RockWheel/issues/new?title=Covers%20look%20like%20noise&body="));
        let body = query(&url, "body");
        assert!(body.starts_with("Covers look like noise\n\niPod: iPod Video (5G)\n"));
        assert!(body.contains("RockWheel on the iPod: 2.3.0\nRockWheel app: 1.4.0 (macOS 15.1)\n"));
        // the text is the person's note and the facts, nothing of the logs
        assert!(!body.contains("/Music") && !body.contains(".zip\n"));
        let long = "ж".repeat(3000);
        let body = query(&issue_url(&long, &facts()), "body");
        assert!(body.len() <= ISSUE_BODY_MAX, "{}", body.len());
        assert!(body.contains("ж…\n") && body.contains("RockWheel app: 1.4.0"));
        assert_eq!(query(&issue_url("", &facts()), "title"), "Logs from my iPod");
    }
}
