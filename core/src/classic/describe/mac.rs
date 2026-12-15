//! ipodvpd.c's mac_open and mac_inquiry: SCSITaskDeviceInterface with
//! exclusive access while the pages are read. No privilege is needed.

use super::{cdb, ALLOC};
use std::ffi::{c_char, c_void};
use std::io;
use std::ptr::{null, null_mut};

type CFTypeRef = *const c_void;
type IoObject = u32;

#[repr(C)]
#[derive(Clone, Copy)]
struct CFUUIDBytes {
    b: [u8; 16],
}

/// IOCFPlugInInterface's IUnknown part
#[repr(C)]
struct PlugInVtbl {
    _reserved: *const c_void,
    query_interface: unsafe extern "C" fn(*mut c_void, CFUUIDBytes, *mut *mut c_void) -> i32,
    add_ref: *const c_void,
    release: *const c_void,
}

/// SCSITaskDeviceInterface (SCSITaskLib.h)
#[repr(C)]
struct DeviceVtbl {
    _reserved: *const c_void,
    query_interface: *const c_void,
    add_ref: *const c_void,
    release: unsafe extern "C" fn(*mut c_void) -> u32,
    version: u16,
    revision: u16,
    is_exclusive_available: *const c_void,
    add_dispatcher: *const c_void,
    remove_dispatcher: *const c_void,
    obtain_exclusive: unsafe extern "C" fn(*mut c_void) -> i32,
    release_exclusive: unsafe extern "C" fn(*mut c_void) -> i32,
    create_task: unsafe extern "C" fn(*mut c_void) -> *mut *const TaskVtbl,
}

#[repr(C)]
struct Range {
    address: u64,
    length: u64,
}

/// SCSITaskInterface, up to ExecuteTaskSync
#[repr(C)]
struct TaskVtbl {
    _reserved: *const c_void,
    query_interface: *const c_void,
    add_ref: *const c_void,
    release: unsafe extern "C" fn(*mut c_void) -> u32,
    version: u16,
    revision: u16,
    is_active: *const c_void,
    set_attribute: *const c_void,
    get_attribute: *const c_void,
    set_cdb: unsafe extern "C" fn(*mut c_void, *const u8, u8) -> i32,
    get_cdb_size: *const c_void,
    get_cdb: *const c_void,
    set_sg: unsafe extern "C" fn(*mut c_void, *const Range, u8, u64, u8) -> i32,
    set_timeout: unsafe extern "C" fn(*mut c_void, u32) -> i32,
    get_timeout: *const c_void,
    set_callback: *const c_void,
    execute_async: *const c_void,
    execute_sync: unsafe extern "C" fn(*mut c_void, *mut [u8; 18], *mut u32, *mut u64) -> i32,
}

#[link(name = "IOKit", kind = "framework")]
extern "C" {
    fn IOServiceGetMatchingServices(main_port: u32, matching: *mut c_void, iter: *mut IoObject) -> i32;
    fn IOIteratorNext(iter: IoObject) -> IoObject;
    fn IOObjectRelease(o: IoObject) -> i32;
    fn IOCreatePlugInInterfaceForService(service: IoObject, plugin: CFTypeRef, iface: CFTypeRef, out: *mut c_void, score: *mut i32) -> i32;
    fn IODestroyPlugInInterface(iface: *mut *const PlugInVtbl) -> i32;
}

#[link(name = "CoreFoundation", kind = "framework")]
extern "C" {
    static kCFTypeDictionaryKeyCallBacks: c_void;
    static kCFTypeDictionaryValueCallBacks: c_void;
    fn CFDictionaryCreateMutable(alloc: CFTypeRef, capacity: isize, keys: *const c_void, values: *const c_void) -> *mut c_void;
    fn CFDictionarySetValue(d: *mut c_void, key: CFTypeRef, value: CFTypeRef);
    fn CFStringCreateWithCString(alloc: CFTypeRef, s: *const c_char, enc: u32) -> CFTypeRef;
    fn CFRelease(cf: CFTypeRef);
    #[allow(clippy::too_many_arguments)]
    fn CFUUIDGetConstantUUIDWithBytes(
        alloc: CFTypeRef,
        b0: u8, b1: u8, b2: u8, b3: u8, b4: u8, b5: u8, b6: u8, b7: u8,
        b8: u8, b9: u8, b10: u8, b11: u8, b12: u8, b13: u8, b14: u8, b15: u8,
    ) -> CFTypeRef;
    fn CFUUIDGetUUIDBytes(uuid: CFTypeRef) -> CFUUIDBytes;
}

const UTF8: u32 = 0x0800_0100;
/// kSCSIDataTransfer_FromTargetToInitiator (IOKit/scsi/SCSITask.h): INQUIRY's
/// data comes from the iPod
const FROM_TARGET_TO_INITIATOR: u8 = 2;
/// kIOSCSITaskDeviceUserClientTypeID, kIOCFPlugInInterfaceID, kIOSCSITaskDeviceInterfaceID
const USER_CLIENT: [u8; 16] = [0x7d, 0x66, 0x67, 0x8e, 0x08, 0xa2, 0x11, 0xd5, 0xa1, 0xb8, 0x00, 0x30, 0x65, 0x7d, 0x05, 0x2a];
const PLUGIN: [u8; 16] = [0xc2, 0x44, 0xe8, 0x58, 0x10, 0x9c, 0x11, 0xd4, 0x91, 0xd4, 0x00, 0x50, 0xe4, 0xc6, 0x42, 0x6f];
const DEVICE: [u8; 16] = [0x1b, 0xbc, 0x41, 0x32, 0x08, 0xa5, 0x11, 0xd5, 0x90, 0xed, 0x00, 0x30, 0x65, 0x7d, 0x05, 0x2a];

fn uuid(b: [u8; 16]) -> CFTypeRef {
    // SAFETY: a constant UUID, owned by CoreFoundation
    unsafe { CFUUIDGetConstantUUIDWithBytes(null(), b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7], b[8], b[9], b[10], b[11], b[12], b[13], b[14], b[15]) }
}

fn cfstr(s: &std::ffi::CStr) -> CFTypeRef {
    // SAFETY: a NUL-terminated string
    unsafe { CFStringCreateWithCString(null(), s.as_ptr(), UTF8) }
}

/// The iPods Apple's driver offers: none, one or several
fn ipods() -> Vec<IoObject> {
    // SAFETY: CF dictionaries made, filled and handed to the matching call,
    // which consumes `outer`; the strings are released after
    unsafe {
        let outer = CFDictionaryCreateMutable(null(), 0, &kCFTypeDictionaryKeyCallBacks, &kCFTypeDictionaryValueCallBacks);
        let inner = CFDictionaryCreateMutable(null(), 0, &kCFTypeDictionaryKeyCallBacks, &kCFTypeDictionaryValueCallBacks);
        if outer.is_null() || inner.is_null() {
            return Vec::new();
        }
        let (cat, ipod, key) = (cfstr(c"SCSITaskDeviceCategory"), cfstr(c"iPodUserClientDevice"), cfstr(c"IOPropertyMatch"));
        CFDictionarySetValue(inner, cat, ipod);
        CFDictionarySetValue(outer, key, inner);
        for s in [cat, ipod, key, inner as CFTypeRef] {
            CFRelease(s);
        }
        let mut it: IoObject = 0;
        if IOServiceGetMatchingServices(0, outer, &mut it) != 0 || it == 0 {
            return Vec::new();
        }
        let mut v = Vec::new();
        loop {
            let o = IOIteratorNext(it);
            if o == 0 {
                break;
            }
            v.push(o);
        }
        IOObjectRelease(it);
        v
    }
}

/// How many iPods Apple's driver offers now (reads the registry only)
pub fn count() -> usize {
    let v = ipods();
    for o in &v {
        // SAFETY: entries from ipods()
        unsafe { IOObjectRelease(*o) };
    }
    v.len()
}

/// The XML of the one iPod there
pub fn read() -> Result<Vec<u8>, String> {
    let found = ipods();
    let one = match found.as_slice() {
        [o] => *o,
        f => {
            for o in f {
                // SAFETY: entries from ipods()
                unsafe { IOObjectRelease(*o) };
            }
            return Err(if f.is_empty() { "no iPod's description to read".into() } else { "more than one iPod".into() });
        }
    };
    let mut plugin: *mut *const PlugInVtbl = null_mut();
    let mut score = 0;
    // SAFETY: a live registry entry, released right after
    let kr = unsafe {
        let kr = IOCreatePlugInInterfaceForService(one, uuid(USER_CLIENT), uuid(PLUGIN), (&mut plugin as *mut *mut *const PlugInVtbl).cast(), &mut score);
        IOObjectRelease(one);
        kr
    };
    if kr != 0 || plugin.is_null() {
        return Err(format!("the iPod's SCSI device can't be opened ({kr:#x})"));
    }
    let mut dev: *mut c_void = null_mut();
    // SAFETY: the plug-in's QueryInterface
    let hr = unsafe { ((**plugin).query_interface)(plugin.cast(), CFUUIDGetUUIDBytes(uuid(DEVICE)), &mut dev) };
    if hr != 0 || dev.is_null() {
        // SAFETY: the plug-in made above
        unsafe { IODestroyPlugInInterface(plugin) };
        return Err("the iPod's SCSI device has no task interface".into());
    }
    let dev = dev as *mut *const DeviceVtbl;
    // SAFETY: a SCSITaskDeviceInterface; released with the plug-in below
    let r = unsafe {
        let kr = ((**dev).obtain_exclusive)(dev.cast());
        let r = if kr != 0 {
            Err(format!("the iPod is busy ({kr:#x}): quit Finder's sync or other iPod programs"))
        } else {
            let r = super::collect(&mut |page, buf| inquiry(dev, page, buf));
            ((**dev).release_exclusive)(dev.cast());
            r
        };
        ((**dev).release)(dev.cast());
        IODestroyPlugInInterface(plugin);
        r
    };
    r
}

fn inquiry(dev: *mut *const DeviceVtbl, page: u8, buf: &mut [u8; ALLOC]) -> io::Result<usize> {
    // SAFETY: an open device interface with exclusive access; the task is
    // released here, the buffer outlives it
    unsafe {
        let task = ((**dev).create_task)(dev.cast());
        if task.is_null() {
            return Err(io::Error::other("no SCSI task"));
        }
        let t = &**task;
        let c = cdb(page);
        let range = Range { address: buf.as_mut_ptr() as u64, length: ALLOC as u64 };
        let (mut sense, mut status, mut count) = ([0u8; 18], 0xffu32, 0u64);
        let ok = (t.set_cdb)(task.cast(), c.as_ptr(), 6) == 0
            && (t.set_sg)(task.cast(), &range, 1, ALLOC as u64, FROM_TARGET_TO_INITIATOR) == 0
            && (t.set_timeout)(task.cast(), 10_000) == 0
            && (t.execute_sync)(task.cast(), &mut sense, &mut status, &mut count) == 0
            && status == 0;
        (t.release)(task.cast());
        if ok {
            Ok((count as usize).min(ALLOC))
        } else {
            Err(io::Error::other(format!("INQUIRY status {status:#x}")))
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::sync::atomic::Ordering::SeqCst;
    use std::sync::atomic::{AtomicPtr, AtomicU64, AtomicU8};

    #[test]
    fn the_vtables() {
        let p = std::mem::size_of::<usize>();
        assert_eq!(std::mem::offset_of!(DeviceVtbl, obtain_exclusive), 8 * p);
        assert_eq!(std::mem::offset_of!(DeviceVtbl, create_task), 10 * p);
        assert_eq!(std::mem::offset_of!(TaskVtbl, set_cdb), 8 * p);
        assert_eq!(std::mem::offset_of!(TaskVtbl, set_sg), 11 * p);
        assert_eq!(std::mem::offset_of!(TaskVtbl, execute_sync), 16 * p);
    }

    // the fake task's record of what inquiry() gave it
    static TASK: AtomicPtr<*const TaskVtbl> = AtomicPtr::new(null_mut());
    static DIRECTION: AtomicU8 = AtomicU8::new(0xff);
    static TRANSFER: AtomicU64 = AtomicU64::new(0);

    unsafe extern "C" fn done(_: *mut c_void) -> i32 {
        0
    }
    unsafe extern "C" fn release(_: *mut c_void) -> u32 {
        0
    }
    unsafe extern "C" fn create_task(_: *mut c_void) -> *mut *const TaskVtbl {
        TASK.load(SeqCst)
    }
    unsafe extern "C" fn set_cdb(_: *mut c_void, _: *const u8, _: u8) -> i32 {
        0
    }
    unsafe extern "C" fn set_sg(_: *mut c_void, _: *const Range, _: u8, count: u64, direction: u8) -> i32 {
        TRANSFER.store(count, SeqCst);
        DIRECTION.store(direction, SeqCst);
        0
    }
    unsafe extern "C" fn set_timeout(_: *mut c_void, _: u32) -> i32 {
        0
    }
    unsafe extern "C" fn execute_sync(_: *mut c_void, _: *mut [u8; 18], status: *mut u32, count: *mut u64) -> i32 {
        *status = 0;
        *count = 36;
        0
    }

    /// SCSITask.h: NoDataTransfer 0, FromInitiatorToTarget 1, FromTargetToInitiator 2.
    /// inquiry() itself, on a fake device and task: the direction it gives
    #[test]
    fn inquiry_reads_from_the_ipod() {
        assert_eq!(FROM_TARGET_TO_INITIATOR, 2);
        let n = null::<c_void>();
        let tv = TaskVtbl {
            _reserved: n,
            query_interface: n,
            add_ref: n,
            release,
            version: 0,
            revision: 0,
            is_active: n,
            set_attribute: n,
            get_attribute: n,
            set_cdb,
            get_cdb_size: n,
            get_cdb: n,
            set_sg,
            set_timeout,
            get_timeout: n,
            set_callback: n,
            execute_async: n,
            execute_sync,
        };
        let mut task: *const TaskVtbl = &tv;
        TASK.store(&mut task, SeqCst);
        let dv = DeviceVtbl {
            _reserved: n,
            query_interface: n,
            add_ref: n,
            release,
            version: 0,
            revision: 0,
            is_exclusive_available: n,
            add_dispatcher: n,
            remove_dispatcher: n,
            obtain_exclusive: done,
            release_exclusive: done,
            create_task,
        };
        let mut dev: *const DeviceVtbl = &dv;
        let mut buf = [0u8; ALLOC];
        assert_eq!(inquiry(&mut dev, 0xc0, &mut buf).unwrap(), 36);
        assert_eq!(DIRECTION.load(SeqCst), FROM_TARGET_TO_INITIATOR);
        assert_eq!(TRANSFER.load(SeqCst), ALLOC as u64);
    }

    /// Reads the registry only: no iPod's SCSI device is opened by a test
    #[test]
    fn the_registry_reads() {
        let _ = count();
    }
}
