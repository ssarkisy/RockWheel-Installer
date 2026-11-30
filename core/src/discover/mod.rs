//! Finding iPod disks without administrator rights (plan §3.3 step 1)

pub mod linux;
pub mod mac;
#[cfg(windows)]
pub mod windows;
pub mod winparse;

use crate::state::{decide, read_installed, IpodDisk, IpodState};

/// The iPod-looking disks connected now
pub fn find_ipods() -> Result<Vec<IpodDisk>, String> {
    #[cfg(target_os = "macos")]
    {
        mac::find_ipods()
    }
    #[cfg(windows)]
    {
        windows::find_ipods()
    }
    #[cfg(all(target_os = "linux", feature = "udisks"))]
    {
        linux::find_ipods()
    }
    #[cfg(not(any(target_os = "macos", windows, all(target_os = "linux", feature = "udisks"))))]
    {
        Err("only macOS, Windows and Linux (with udisks2) are supported".into())
    }
}

/// The main screen's state now: the disks, and the volume of the one iPod
pub fn current_state() -> Result<IpodState, String> {
    Ok(decide(find_ipods()?, read_installed))
}

/// Free space on a mounted volume, as the user sees it
pub fn free_bytes(mount: &std::path::Path) -> Option<u64> {
    #[cfg(unix)]
    {
        use std::ffi::CString;
        use std::os::unix::ffi::OsStrExt;
        let c = CString::new(mount.as_os_str().as_bytes()).ok()?;
        let mut st: libc::statvfs = unsafe { std::mem::zeroed() };
        // SAFETY: a NUL-terminated path and a zeroed struct of the right type
        if unsafe { libc::statvfs(c.as_ptr(), &mut st) } != 0 {
            return None;
        }
        #[allow(clippy::unnecessary_cast)]
        Some(st.f_bavail as u64 * st.f_frsize as u64)
    }
    #[cfg(windows)]
    {
        windows::free_bytes(mount)
    }
    #[cfg(not(any(unix, windows)))]
    {
        let _ = mount;
        None
    }
}
