//! The window's own app.js in deno, on a stand-in page and backend. Skipped
//! when deno isn't installed.

/// With no latest release known, a screen whose next step needs it says why
/// and has Try Again (app/tests/no-release-check.js)
#[test]
fn no_release_says_why_and_tries_again() {
    let dir = env!("CARGO_MANIFEST_DIR");
    let deno = std::env::var("DENO").unwrap_or_else(|_| "deno".into());
    let ui = format!("{dir}/ui");
    let run = std::process::Command::new(&deno)
        .args(["run", "--quiet", "--no-prompt", &format!("--allow-read={ui}")])
        .arg(format!("{dir}/tests/no-release-check.js"))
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
