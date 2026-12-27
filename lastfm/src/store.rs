//! Where the Last.fm session is kept: the macOS Keychain, the Windows
//! Credential Manager, or memory (tests). The session key never goes into a
//! file of ours, a log or a report.

use crate::api::Session;
use crate::listenbrainz::LbSession;
use std::sync::Mutex;

/// The Keychain service and the Credential Manager target
pub const SERVICE: &str = "io.github.ssarkisy.rockwheel-installer.lastfm";
/// ListenBrainz's Keychain service and Credential Manager target
pub const LB_SERVICE: &str = "io.github.ssarkisy.rockwheel-installer.listenbrainz";

pub trait SessionStore {
    fn load(&self) -> Result<Option<Session>, String>;
    fn save(&self, s: &Session) -> Result<(), String>;
    fn clear(&self) -> Result<(), String>;
}

#[cfg_attr(not(any(target_os = "macos", windows)), allow(dead_code))]
fn to_blob(s: &Session) -> Vec<u8> {
    serde_json::to_vec(s).expect("a session serialises")
}

#[cfg_attr(not(any(target_os = "macos", windows)), allow(dead_code))]
fn from_blob(b: &[u8]) -> Result<Session, String> {
    serde_json::from_slice(b).map_err(|_| "the stored Last.fm session is unreadable".to_string())
}

/// For tests and dry runs
#[derive(Default)]
pub struct MemoryStore(Mutex<Option<Session>>);

impl SessionStore for MemoryStore {
    fn load(&self) -> Result<Option<Session>, String> {
        Ok(self.0.lock().unwrap().clone())
    }
    fn save(&self, s: &Session) -> Result<(), String> {
        *self.0.lock().unwrap() = Some(s.clone());
        Ok(())
    }
    fn clear(&self) -> Result<(), String> {
        *self.0.lock().unwrap() = None;
        Ok(())
    }
}

/// The store of this system
pub fn system_store() -> Box<dyn SessionStore> {
    #[cfg(target_os = "macos")]
    return Box::new(keychain::Keychain);
    #[cfg(windows)]
    return Box::new(credman::CredentialManager);
    #[cfg(not(any(target_os = "macos", windows)))]
    return Box::new(Unsupported);
}

pub trait LbSessionStore {
    fn load(&self) -> Result<Option<LbSession>, String>;
    fn save(&self, s: &LbSession) -> Result<(), String>;
    fn clear(&self) -> Result<(), String>;
}

#[derive(Default)]
pub struct MemoryLbStore(Mutex<Option<LbSession>>);

impl LbSessionStore for MemoryLbStore {
    fn load(&self) -> Result<Option<LbSession>, String> {
        Ok(self.0.lock().unwrap().clone())
    }
    fn save(&self, s: &LbSession) -> Result<(), String> {
        *self.0.lock().unwrap() = Some(s.clone());
        Ok(())
    }
    fn clear(&self) -> Result<(), String> {
        *self.0.lock().unwrap() = None;
        Ok(())
    }
}

pub fn lb_system_store() -> Box<dyn LbSessionStore> {
    #[cfg(target_os = "macos")]
    return Box::new(keychain::LbKeychain);
    #[cfg(windows)]
    return Box::new(credman::LbCredentialManager);
    #[cfg(not(any(target_os = "macos", windows)))]
    return Box::new(LinuxFileLbStore);
}

#[cfg(not(any(target_os = "macos", windows)))]
struct LinuxFileLbStore;

#[cfg(not(any(target_os = "macos", windows)))]
impl LinuxFileLbStore {
    fn path() -> Result<std::path::PathBuf, String> {
        crate::default_data_dir()
            .map(|d| d.join("listenbrainz-credentials.json"))
            .ok_or_else(|| "no data folder for this user".into())
    }
}

#[cfg(not(any(target_os = "macos", windows)))]
impl LbSessionStore for LinuxFileLbStore {
    fn load(&self) -> Result<Option<LbSession>, String> {
        let p = Self::path()?;
        match std::fs::read(&p) {
            Ok(b) => serde_json::from_slice(&b)
                .map(Some)
                .map_err(|_| "the stored ListenBrainz token is unreadable".into()),
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(None),
            Err(e) => Err(format!("{}: {e}", p.display())),
        }
    }
    fn save(&self, s: &LbSession) -> Result<(), String> {
        let p = Self::path()?;
        if let Some(dir) = p.parent() {
            std::fs::create_dir_all(dir).map_err(|e| format!("{}: {e}", dir.display()))?;
        }
        let bytes = serde_json::to_vec(s).expect("a ListenBrainz session serialises");
        crate::fsutil::replace_file(&p, &bytes).map_err(|e| format!("{}: {e}", p.display()))?;
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            let _ = std::fs::set_permissions(&p, std::fs::Permissions::from_mode(0o600));
        }
        Ok(())
    }
    fn clear(&self) -> Result<(), String> {
        let p = Self::path()?;
        match std::fs::remove_file(&p) {
            Ok(()) => Ok(()),
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(()),
            Err(e) => Err(format!("{}: {e}", p.display())),
        }
    }
}

#[cfg(not(any(target_os = "macos", windows)))]
struct Unsupported;

#[cfg(not(any(target_os = "macos", windows)))]
impl SessionStore for Unsupported {
    fn load(&self) -> Result<Option<Session>, String> {
        Err("no session store on this system".into())
    }
    fn save(&self, _: &Session) -> Result<(), String> {
        Err("no session store on this system".into())
    }
    fn clear(&self) -> Result<(), String> {
        Ok(())
    }
}

#[cfg(target_os = "macos")]
pub mod keychain {
    //! A generic password in the login keychain: service [`SERVICE`],
    //! account "session", the session as JSON. macOS ties access to the
    //! program that created the item: a differently signed build asks the
    //! person once.
    use super::*;
    use security_framework::passwords::{
        delete_generic_password, get_generic_password, set_generic_password,
    };

    const ACCOUNT: &str = "session";
    /// errSecItemNotFound
    const NOT_FOUND: i32 = -25300;

    pub struct Keychain;

    impl SessionStore for Keychain {
        fn load(&self) -> Result<Option<Session>, String> {
            match get_generic_password(SERVICE, ACCOUNT) {
                Ok(b) => from_blob(&b).map(Some),
                Err(e) if e.code() == NOT_FOUND => Ok(None),
                Err(e) => Err(format!("Keychain: {e}")),
            }
        }
        fn save(&self, s: &Session) -> Result<(), String> {
            set_generic_password(SERVICE, ACCOUNT, &to_blob(s)).map_err(|e| format!("Keychain: {e}"))
        }
        fn clear(&self) -> Result<(), String> {
            match delete_generic_password(SERVICE, ACCOUNT) {
                Ok(()) => Ok(()),
                Err(e) if e.code() == NOT_FOUND => Ok(()),
                Err(e) => Err(format!("Keychain: {e}")),
            }
        }
    }

    pub struct LbKeychain;

    impl LbSessionStore for LbKeychain {
        fn load(&self) -> Result<Option<LbSession>, String> {
            match get_generic_password(LB_SERVICE, ACCOUNT) {
                Ok(b) => serde_json::from_slice(&b)
                    .map(Some)
                    .map_err(|_| "the stored ListenBrainz token is unreadable".into()),
                Err(e) if e.code() == NOT_FOUND => Ok(None),
                Err(e) => Err(format!("Keychain: {e}")),
            }
        }
        fn save(&self, s: &LbSession) -> Result<(), String> {
            let blob = serde_json::to_vec(s).expect("a ListenBrainz session serialises");
            set_generic_password(LB_SERVICE, ACCOUNT, &blob).map_err(|e| format!("Keychain: {e}"))
        }
        fn clear(&self) -> Result<(), String> {
            match delete_generic_password(LB_SERVICE, ACCOUNT) {
                Ok(()) => Ok(()),
                Err(e) if e.code() == NOT_FOUND => Ok(()),
                Err(e) => Err(format!("Keychain: {e}")),
            }
        }
    }
}

#[cfg(windows)]
pub mod credman {
    //! A generic credential, target [`SERVICE`], kept on this computer for
    //! this Windows user (`CRED_PERSIST_LOCAL_MACHINE`, not roamed). The
    //! user-name field shows the Last.fm name in Credential Manager.
    use super::*;
    use windows_sys::Win32::Foundation::{GetLastError, ERROR_NOT_FOUND};
    use windows_sys::Win32::Security::Credentials::{
        CredDeleteW, CredFree, CredReadW, CredWriteW, CREDENTIALW, CRED_PERSIST_LOCAL_MACHINE,
        CRED_TYPE_GENERIC,
    };

    pub struct CredentialManager;

    fn wide(s: &str) -> Vec<u16> {
        s.encode_utf16().chain(std::iter::once(0)).collect()
    }

    impl SessionStore for CredentialManager {
        fn load(&self) -> Result<Option<Session>, String> {
            let target = wide(SERVICE);
            let mut cred: *mut CREDENTIALW = std::ptr::null_mut();
            // SAFETY: target is NUL-terminated; on success cred points to a
            // block that CredFree releases, read before it is freed
            unsafe {
                if CredReadW(target.as_ptr(), CRED_TYPE_GENERIC, 0, &mut cred) == 0 {
                    let err = GetLastError();
                    return if err == ERROR_NOT_FOUND {
                        Ok(None)
                    } else {
                        Err(format!("Credential Manager: error {err}"))
                    };
                }
                let c = &*cred;
                let blob = if c.CredentialBlob.is_null() {
                    Vec::new()
                } else {
                    std::slice::from_raw_parts(c.CredentialBlob, c.CredentialBlobSize as usize)
                        .to_vec()
                };
                CredFree(cred as *const _);
                from_blob(&blob).map(Some)
            }
        }

        fn save(&self, s: &Session) -> Result<(), String> {
            let mut target = wide(SERVICE);
            let mut user = wide(&s.name);
            let mut blob = to_blob(s);
            let cred = CREDENTIALW {
                Type: CRED_TYPE_GENERIC,
                TargetName: target.as_mut_ptr(),
                CredentialBlobSize: blob.len() as u32,
                CredentialBlob: blob.as_mut_ptr(),
                Persist: CRED_PERSIST_LOCAL_MACHINE,
                UserName: user.as_mut_ptr(),
                ..Default::default()
            };
            // SAFETY: every pointer refers to a live buffer above
            if unsafe { CredWriteW(&cred, 0) } == 0 {
                return Err(format!("Credential Manager: error {}", unsafe { GetLastError() }));
            }
            Ok(())
        }

        fn clear(&self) -> Result<(), String> {
            clear_target(SERVICE)
        }
    }

    pub struct LbCredentialManager;

    impl LbSessionStore for LbCredentialManager {
        fn load(&self) -> Result<Option<LbSession>, String> {
            match read_target(LB_SERVICE)? {
                Some(b) => serde_json::from_slice(&b)
                    .map(Some)
                    .map_err(|_| "the stored ListenBrainz token is unreadable".into()),
                None => Ok(None),
            }
        }
        fn save(&self, s: &LbSession) -> Result<(), String> {
            let blob = serde_json::to_vec(s).expect("a ListenBrainz session serialises");
            write_target(LB_SERVICE, &s.name, &blob)
        }
        fn clear(&self) -> Result<(), String> {
            clear_target(LB_SERVICE)
        }
    }

    fn read_target(service: &str) -> Result<Option<Vec<u8>>, String> {
        let target = wide(service);
        let mut cred: *mut CREDENTIALW = std::ptr::null_mut();
        unsafe {
            if CredReadW(target.as_ptr(), CRED_TYPE_GENERIC, 0, &mut cred) == 0 {
                let err = GetLastError();
                return if err == ERROR_NOT_FOUND {
                    Ok(None)
                } else {
                    Err(format!("Credential Manager: error {err}"))
                };
            }
            let c = &*cred;
            let blob = if c.CredentialBlob.is_null() {
                Vec::new()
            } else {
                std::slice::from_raw_parts(c.CredentialBlob, c.CredentialBlobSize as usize).to_vec()
            };
            CredFree(cred as *const _);
            Ok(Some(blob))
        }
    }

    fn write_target(service: &str, user_name: &str, blob: &[u8]) -> Result<(), String> {
        let mut target = wide(service);
        let mut user = wide(user_name);
        let mut blob = blob.to_vec();
        let cred = CREDENTIALW {
            Type: CRED_TYPE_GENERIC,
            TargetName: target.as_mut_ptr(),
            CredentialBlobSize: blob.len() as u32,
            CredentialBlob: blob.as_mut_ptr(),
            Persist: CRED_PERSIST_LOCAL_MACHINE,
            UserName: user.as_mut_ptr(),
            ..Default::default()
        };
        if unsafe { CredWriteW(&cred, 0) } == 0 {
            return Err(format!("Credential Manager: error {}", unsafe { GetLastError() }));
        }
        Ok(())
    }

    fn clear_target(service: &str) -> Result<(), String> {
        let target = wide(service);
        if unsafe { CredDeleteW(target.as_ptr(), CRED_TYPE_GENERIC, 0) } == 0 {
            let err = unsafe { GetLastError() };
            if err != ERROR_NOT_FOUND {
                return Err(format!("Credential Manager: error {err}"));
            }
        }
        Ok(())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn memory_store_round_trip() {
        let m = MemoryStore::default();
        assert_eq!(m.load().unwrap(), None);
        let s = Session { name: "someone".into(), key: "k".into() };
        m.save(&s).unwrap();
        assert_eq!(m.load().unwrap(), Some(s));
        m.clear().unwrap();
        assert_eq!(m.load().unwrap(), None);
    }

    #[test]
    fn blob_round_trip() {
        let s = Session { name: "Ä".into(), key: "k\"".into() };
        assert_eq!(from_blob(&to_blob(&s)).unwrap(), s);
        assert!(from_blob(b"garbage").is_err());
    }
}
