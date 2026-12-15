//! macOS: the DFU device through IOKit's IOUSBDeviceInterface, as
//! ipoddfu.c's IOKit backend uses it (USBDeviceOpen, DeviceRequest,
//! ResetDevice). A user's process may: no password. The system's agent
//! (AMPDevicesAgent, through MobileDevice) loads Apple's recovery into a
//! 1223 once it has opened it. USBDeviceOpen is exclusive: while this
//! process holds the device the agent's open fails with
//! kIOReturnExclusiveAccess, and the agent waits for
//! kIOMessageServiceWasClosed to try again. The session holds the 1223
//! from its arrival, once the system's composite driver has set its
//! configuration, until the send has ended.

use super::{Bus, Control, OpenError, Setup, APPLE_VID, DFU_PID};
use std::ffi::{c_char, c_void, CStr};
use std::io;
use std::ptr::{null, null_mut};

type CFTypeRef = *const c_void;
type IoObject = u32;
type IoReturn = i32;

#[repr(C)]
#[derive(Clone, Copy)]
struct CFUUIDBytes {
    b: [u8; 16],
}

#[repr(C)]
struct DevRequest {
    request_type: u8,
    request: u8,
    value: u16,
    index: u16,
    length: u16,
    data: *mut c_void,
    done: u32,
}

/// IOCFPlugInInterface: IUnknown, then the plug-in's own (unused here)
#[repr(C)]
struct PlugInVtbl {
    _reserved: *const c_void,
    query_interface: unsafe extern "C" fn(*mut c_void, CFUUIDBytes, *mut *mut c_void) -> i32,
    add_ref: unsafe extern "C" fn(*mut c_void) -> u32,
    release: unsafe extern "C" fn(*mut c_void) -> u32,
}

/// IOUSBDeviceStruct100 (IOUSBLib.h), up to DeviceRequest
#[repr(C)]
struct DeviceVtbl {
    _reserved: *const c_void,
    query_interface: *const c_void,
    add_ref: *const c_void,
    release: unsafe extern "C" fn(*mut c_void) -> u32,
    create_async_event_source: *const c_void,
    get_async_event_source: *const c_void,
    create_async_port: *const c_void,
    get_async_port: *const c_void,
    open: unsafe extern "C" fn(*mut c_void) -> IoReturn,
    close: unsafe extern "C" fn(*mut c_void) -> IoReturn,
    get_class: *const c_void,
    get_subclass: *const c_void,
    get_protocol: *const c_void,
    get_vendor: unsafe extern "C" fn(*mut c_void, *mut u16) -> IoReturn,
    get_product: unsafe extern "C" fn(*mut c_void, *mut u16) -> IoReturn,
    get_release: *const c_void,
    get_address: *const c_void,
    get_bus_power: *const c_void,
    get_speed: *const c_void,
    get_configurations: *const c_void,
    get_location: *const c_void,
    get_config_descriptor: *const c_void,
    get_configuration: *const c_void,
    set_configuration: *const c_void,
    get_bus_frame: *const c_void,
    reset: unsafe extern "C" fn(*mut c_void) -> IoReturn,
    request: unsafe extern "C" fn(*mut c_void, *mut DevRequest) -> IoReturn,
}

#[link(name = "IOKit", kind = "framework")]
extern "C" {
    fn IOServiceMatching(name: *const c_char) -> *mut c_void;
    fn IOServiceGetMatchingServices(main_port: u32, matching: *mut c_void, iter: *mut IoObject) -> IoReturn;
    fn IOIteratorNext(iter: IoObject) -> IoObject;
    fn IOObjectRelease(o: IoObject) -> IoReturn;
    fn IORegistryEntryCreateCFProperty(entry: IoObject, key: CFTypeRef, alloc: CFTypeRef, options: u32) -> CFTypeRef;
    fn IOCreatePlugInInterfaceForService(service: IoObject, plugin: CFTypeRef, iface: CFTypeRef, out: *mut c_void, score: *mut i32) -> IoReturn;
}

#[link(name = "CoreFoundation", kind = "framework")]
extern "C" {
    fn CFStringCreateWithCString(alloc: CFTypeRef, s: *const c_char, enc: u32) -> CFTypeRef;
    fn CFGetTypeID(cf: CFTypeRef) -> usize;
    fn CFNumberGetTypeID() -> usize;
    fn CFNumberGetValue(n: CFTypeRef, ty: isize, out: *mut c_void) -> u8;
    fn CFStringGetTypeID() -> usize;
    fn CFStringGetCString(s: CFTypeRef, buf: *mut c_char, size: isize, enc: u32) -> u8;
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
const SINT32: isize = 3;

fn uuid(b: [u8; 16]) -> CFTypeRef {
    // SAFETY: a constant UUID, owned by CoreFoundation
    unsafe { CFUUIDGetConstantUUIDWithBytes(null(), b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7], b[8], b[9], b[10], b[11], b[12], b[13], b[14], b[15]) }
}

/// kIOUSBDeviceUserClientTypeID, kIOCFPlugInInterfaceID, kIOUSBDeviceInterfaceID (100)
const USER_CLIENT: [u8; 16] = [0x9d, 0xc7, 0xb7, 0x80, 0x9e, 0xc0, 0x11, 0xd4, 0xa5, 0x4f, 0x00, 0x0a, 0x27, 0x05, 0x28, 0x61];
const PLUGIN: [u8; 16] = [0xc2, 0x44, 0xe8, 0x58, 0x10, 0x9c, 0x11, 0xd4, 0x91, 0xd4, 0x00, 0x50, 0xe4, 0xc6, 0x42, 0x6f];
const DEVICE_100: [u8; 16] = [0x5c, 0x81, 0x87, 0xd0, 0x9e, 0xf3, 0x11, 0xd4, 0x8b, 0x45, 0x00, 0x0a, 0x27, 0x05, 0x28, 0x61];

/// The entry's property `key`, which the caller releases; null if none
fn property(entry: IoObject, key: &CStr) -> CFTypeRef {
    // SAFETY: a NUL-terminated key; the key's CF string is released here
    unsafe {
        let k = CFStringCreateWithCString(null(), key.as_ptr(), UTF8);
        if k.is_null() {
            return null();
        }
        let v = IORegistryEntryCreateCFProperty(entry, k, null(), 0);
        CFRelease(k);
        v
    }
}

fn number(entry: IoObject, key: &CStr) -> Option<i32> {
    let v = property(entry, key);
    if v.is_null() {
        return None;
    }
    let mut out = 0i32;
    // SAFETY: a CF object from property(), released here
    unsafe {
        let ok = CFGetTypeID(v) == CFNumberGetTypeID() && CFNumberGetValue(v, SINT32, (&mut out as *mut i32).cast()) != 0;
        CFRelease(v);
        ok.then_some(out)
    }
}

fn string(entry: IoObject, key: &CStr) -> Option<String> {
    let v = property(entry, key);
    if v.is_null() {
        return None;
    }
    let mut buf = [0 as c_char; 256];
    // SAFETY: a CF object from property(), released here; the buffer's size is passed
    unsafe {
        let ok = CFGetTypeID(v) == CFStringGetTypeID() && CFStringGetCString(v, buf.as_mut_ptr(), buf.len() as isize, UTF8) != 0;
        CFRelease(v);
        ok.then(|| CStr::from_ptr(buf.as_ptr()).to_string_lossy().into_owned())
    }
}

/// Each USB device's (vendor, product, registry entry); the caller
/// releases the entries it keeps
fn devices() -> io::Result<Vec<(u16, u16, IoObject)>> {
    let mut iter: IoObject = 0;
    // SAFETY: the matching dictionary is consumed by the call
    let kr = unsafe { IOServiceGetMatchingServices(0, IOServiceMatching(c"IOUSBHostDevice".as_ptr()), &mut iter) };
    if kr != 0 {
        return Err(io::Error::other(format!("IOServiceGetMatchingServices: {kr:#x}")));
    }
    let mut v = Vec::new();
    loop {
        // SAFETY: a live iterator
        let o = unsafe { IOIteratorNext(iter) };
        if o == 0 {
            break;
        }
        match (number(o, c"idVendor"), number(o, c"idProduct")) {
            (Some(vid), Some(pid)) => v.push((vid as u16, pid as u16, o)),
            _ => {
                // SAFETY: the entry IOIteratorNext gave
                unsafe { IOObjectRelease(o) };
            }
        }
    }
    // SAFETY: the iterator
    unsafe { IOObjectRelease(iter) };
    Ok(v)
}

fn release_all(v: &[(u16, u16, IoObject)]) {
    for (_, _, o) in v {
        // SAFETY: entries from devices()
        unsafe { IOObjectRelease(*o) };
    }
}

/// The 1223s, Apple's recovery and a classic's USB on the bus
pub fn scan() -> io::Result<Bus> {
    let d = devices()?;
    let apple: Vec<u16> = d.iter().filter(|(v, ..)| *v == APPLE_VID).map(|(_, p, _)| *p).collect();
    let unconfigured = d.iter().any(|&(v, p, o)| (v, p) == (APPLE_VID, DFU_PID) && number(o, c"kUSBCurrentConfiguration").unwrap_or(0) == 0);
    release_all(&d);
    Ok(Bus { dfu_unconfigured: unconfigured, ..Bus::of_apple(&apple, false) })
}

pub struct Device {
    dev: *mut *const DeviceVtbl,
}

/// The one 1223, opened for its control requests
pub fn open() -> Result<Box<dyn Control>, OpenError> {
    let d = devices().map_err(|e| OpenError::Other(e.to_string()))?;
    let found: Vec<IoObject> = d.iter().filter(|(v, p, _)| *v == APPLE_VID && *p == DFU_PID).map(|(.., o)| *o).collect();
    let r = match found.as_slice() {
        [o] => open_entry(*o),
        f => Err(OpenError::Other(format!("{} DFU devices", f.len()))),
    };
    release_all(&d);
    r
}

fn open_entry(o: IoObject) -> Result<Box<dyn Control>, OpenError> {
    let mut plugin: *mut *const PlugInVtbl = null_mut();
    let mut score = 0i32;
    // SAFETY: a live registry entry; the UUIDs are CoreFoundation's constants
    let kr = unsafe { IOCreatePlugInInterfaceForService(o, uuid(USER_CLIENT), uuid(PLUGIN), (&mut plugin as *mut *mut *const PlugInVtbl).cast(), &mut score) };
    if kr != 0 || plugin.is_null() {
        return Err(OpenError::Other(format!("IOCreatePlugInInterfaceForService: {kr:#x}")));
    }
    let mut dev: *mut c_void = null_mut();
    // SAFETY: a plug-in interface: its vtable's QueryInterface and Release
    let hr = unsafe {
        let vt = &**plugin;
        let hr = (vt.query_interface)(plugin.cast(), CFUUIDGetUUIDBytes(uuid(DEVICE_100)), &mut dev);
        (vt.release)(plugin.cast());
        hr
    };
    if hr != 0 || dev.is_null() {
        return Err(OpenError::Other(format!("QueryInterface: {hr:#x}")));
    }
    let dev = dev as *mut *const DeviceVtbl;
    // SAFETY: an IOUSBDeviceInterface from QueryInterface
    unsafe {
        let vt = &**dev;
        let (mut vid, mut pid) = (0u16, 0u16);
        (vt.get_vendor)(dev.cast(), &mut vid);
        (vt.get_product)(dev.cast(), &mut pid);
        if (vid, pid) != (APPLE_VID, DFU_PID) {
            (vt.release)(dev.cast());
            return Err(OpenError::Other(format!("{vid:04x}:{pid:04x} isn't the DFU device")));
        }
        let kr = (vt.open)(dev.cast());
        if kr != 0 {
            (vt.release)(dev.cast());
            // kIOReturnNotPrivileged, kIOReturnNotPermitted; kIOReturnExclusiveAccess
            return Err(match kr as u32 {
                0xe000_02c1 | 0xe000_02e2 => OpenError::Permission(format!("USBDeviceOpen: {kr:#x}")),
                0xe000_02c5 => OpenError::Other(format!("USBDeviceOpen: {kr:#x}, held by {}", string(o, c"UsbExclusiveOwner").as_deref().unwrap_or("another program"))),
                _ => OpenError::Other(format!("USBDeviceOpen: {kr:#x}")),
            });
        }
    }
    Ok(Box::new(Device { dev }))
}

impl Control for Device {
    fn request(&mut self, s: Setup, data: &mut [u8]) -> io::Result<()> {
        let mut r = DevRequest {
            request_type: s.request_type,
            request: s.request,
            value: s.value,
            index: s.index,
            length: s.length,
            data: if data.is_empty() { null_mut() } else { data.as_mut_ptr().cast() },
            done: 0,
        };
        // SAFETY: an open device interface; the request's buffer is `data`
        let kr = unsafe { ((**self.dev).request)(self.dev.cast(), &mut r) };
        if kr != 0 {
            return Err(io::Error::other(format!("DeviceRequest: {kr:#x}")));
        }
        if s.is_in() && (r.done as usize) < data.len() {
            return Err(io::Error::other(format!("{} of {} bytes", r.done, data.len())));
        }
        Ok(())
    }

    fn reset(&mut self) -> io::Result<()> {
        // SAFETY: an open device interface
        let kr = unsafe { ((**self.dev).reset)(self.dev.cast()) };
        if kr != 0 {
            return Err(io::Error::other(format!("ResetDevice: {kr:#x}")));
        }
        Ok(())
    }
}

impl Drop for Device {
    fn drop(&mut self) {
        // SAFETY: the interface opened in open_entry, closed and released once
        unsafe {
            ((**self.dev).close)(self.dev.cast());
            ((**self.dev).release)(self.dev.cast());
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    /// Reads the registry only: a test never opens a USB device
    #[test]
    fn the_registry_reads() {
        scan().unwrap();
    }

    #[test]
    fn the_vtable_s_layout() {
        // IOUSBDeviceStruct100: IUnknown's four, then DeviceRequest is the 27th
        assert_eq!(std::mem::offset_of!(DeviceVtbl, open), 8 * std::mem::size_of::<usize>());
        assert_eq!(std::mem::offset_of!(DeviceVtbl, reset), 25 * std::mem::size_of::<usize>());
        assert_eq!(std::mem::offset_of!(DeviceVtbl, request), 26 * std::mem::size_of::<usize>());
        assert_eq!(std::mem::size_of::<DevRequest>(), 24);
    }
}
