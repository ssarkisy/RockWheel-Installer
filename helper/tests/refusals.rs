//! The helper binary refuses before it looks at any disk: wrong arguments,
//! or a working directory that isn't a launch folder. These runs never reach
//! discovery or a device, so they are safe with any disk connected.

use std::path::Path;
use std::process::Command;

fn helper(args: &[&str], cwd: &Path) -> (i32, String) {
    let out = Command::new(env!("CARGO_BIN_EXE_rw-helper"))
        .args(args)
        .current_dir(cwd)
        .output()
        .expect("run rw-helper");
    (out.status.code().unwrap_or(-1), String::from_utf8_lossy(&out.stderr).into_owned())
}

fn scratch(name: &str) -> std::path::PathBuf {
    let d = std::env::temp_dir().join(format!("rw-helper-test-{}-{name}", std::process::id()));
    let _ = std::fs::remove_dir_all(&d);
    std::fs::create_dir_all(&d).unwrap();
    d
}

#[test]
fn bad_arguments_exit_2_and_write_nothing() {
    let dir = scratch("args").join("rw-run-0123456789abcdef");
    std::fs::create_dir_all(&dir).unwrap();
    let disk = if cfg!(windows) { "PhysicalDrive2" } else { "disk4" };
    let cases: Vec<Vec<&str>> = vec![
        vec![],
        vec!["inspect"],
        vec!["delete-bootloader", disk],
        vec!["add-bootloader", "/dev/disk4"],
        vec!["add-bootloader", disk, "bootloader.ipod"],
        vec!["inspect", "/dev/disk4"],
        vec!["inspect", "disk4s2"],
        vec!["inspect", r"\\.\PhysicalDrive2"],
        vec!["inspect", "../../etc"],
        vec!["inspect", disk, "/tmp/out.json"],
        vec!["inspect", disk, "--verbose"],
    ];
    for args in cases {
        let (code, err) = helper(&args, &dir);
        assert_eq!(code, 2, "{args:?}: {err}");
        assert!(!dir.join("result.json").exists());
    }
    std::fs::remove_dir_all(dir.parent().unwrap()).unwrap();
}

#[test]
fn outside_a_launch_folder_exit_3() {
    let dir = scratch("cwd");
    let disk = if cfg!(windows) { "PhysicalDrive2" } else { "disk4" };
    let (code, err) = helper(&["inspect", disk], &dir);
    assert_eq!(code, 3, "{err}");
    assert!(err.contains("launch folder"), "{err}");
    let (code, err) = helper(&["add-bootloader", disk, "0a1b2c3d"], &dir);
    assert_eq!(code, 3, "{err}");
    // anything at all in the launch folder: a planted link, say
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        let planted = dir.join("rw-run-00000000000000bb");
        std::fs::create_dir_all(&planted).unwrap();
        // not writable by others whatever the umask (Ubuntu's is 002), so
        // that only what is in it is refused
        std::fs::set_permissions(&planted, std::fs::Permissions::from_mode(0o755)).unwrap();
        std::os::unix::fs::symlink("/etc/hosts", planted.join("backup.json.tmp")).unwrap();
        let (code, err) = helper(&["add-bootloader", disk, "0a1b2c3d"], &planted);
        assert_eq!(code, 3, "{err}");
        assert!(err.contains("isn't empty"), "{err}");
    }
    // a launch folder with a result already in it isn't fresh
    let used = dir.join("rw-run-fedcba9876543210");
    std::fs::create_dir_all(&used).unwrap();
    std::fs::write(used.join("result.json"), "{}").unwrap();
    let (code, err) = helper(&["inspect", disk], &used);
    assert_eq!(code, 3, "{err}");
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        let open = dir.join("rw-run-00000000000000aa");
        std::fs::create_dir_all(&open).unwrap();
        std::fs::set_permissions(&open, std::fs::Permissions::from_mode(0o777)).unwrap();
        let (code, err) = helper(&["inspect", disk], &open);
        assert_eq!(code, 3, "{err}");
        assert!(err.contains("writable by others"), "{err}");
    }
    std::fs::remove_dir_all(&dir).unwrap();
}
