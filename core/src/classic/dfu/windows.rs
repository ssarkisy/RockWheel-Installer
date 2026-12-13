//! Windows: the DFU device through Apple's DFU driver, which iTunes from
//! Apple installs (ipoddfu.c's winapi backend). Its interface is found by
//! GUID_AAPLDFU; a control request is one WriteFile of the setup packet
//! and the data, or one ReadFile of a buffer that starts with the setup
//! packet, on the interface's `\PIPE0`. WinUSB and Zadig are not used.

use super::{Control, OpenError, Setup, DFU_PID, PACKET, RECOVERY_PIDS};
use crate::discover::winparse::usb_product;
use std::io;
use std::ptr::{null, null_mut};
use windows_sys::core::GUID;
use windows_sys::Win32::Devices::DeviceAndDriverInstallation::{
    SetupDiDestroyDeviceInfoList, SetupDiEnumDeviceInfo, SetupDiEnumDeviceInterfaces, SetupDiGetClassDevsW,
    SetupDiGetDeviceInstanceIdW, SetupDiGetDeviceInterfaceDetailW, DIGCF_ALLCLASSES, DIGCF_DEVICEINTERFACE,
    DIGCF_PRESENT, HDEVINFO, SP_DEVICE_INTERFACE_DATA, SP_DEVICE_INTERFACE_DETAIL_DATA_W, SP_DEVINFO_DATA,
};
use windows_sys::Win32::Foundation::{
    CloseHandle, GetLastError, ERROR_ACCESS_DENIED, GENERIC_READ, GENERIC_WRITE, HANDLE, INVALID_HANDLE_VALUE,
};
use windows_sys::Win32::Storage::FileSystem::{CreateFileW, ReadFile, WriteFile, FILE_SHARE_READ, FILE_SHARE_WRITE, OPEN_EXISTING};
use windows_sys::Win32::System::IO::DeviceIoControl;

const GUID_AAPLDFU: GUID = GUID::from_u128(0xb8085869_feb9_404b_8cb1_1e5c14fa8c54);
/// ipoddfu.c's reset request to Apple's driver
const IOCTL_RESET: u32 = 0x0022_000c;

fn wide(s: &str) -> Vec<u16> {
    s.encode_utf16().chain(std::iter::once(0)).collect()
}

/// The product ID in an interface path, `\\?\USB#VID_05AC&PID_1223#…#{…}`,
/// read as a device ID
fn path_product(path: &str) -> Option<u16> {
    let p = path.strip_prefix(r"\\?\").or_else(|| path.strip_prefix(r"\\.\"))?;
    usb_product(&p.replace('#', "\\"))
}

/// The product IDs of Apple's present USB devices, from their instance IDs;
/// a list the system wouldn't give is an error, never no devices
fn apple_products() -> io::Result<Vec<u16>> {
    let usb = wide("USB");
    // SAFETY: no class GUID: every present device the USB enumerator has
    let set: HDEVINFO = unsafe { SetupDiGetClassDevsW(null(), usb.as_ptr(), null_mut(), DIGCF_PRESENT | DIGCF_ALLCLASSES) };
    if set == -1 {
        return Err(last("SetupDiGetClassDevs"));
    }
    let mut v = Vec::new();
    for i in 0..512 {
        // SAFETY: zeroed is the documented empty state, with cbSize set
        let mut info: SP_DEVINFO_DATA = unsafe { std::mem::zeroed() };
        info.cbSize = std::mem::size_of::<SP_DEVINFO_DATA>() as u32;
        // SAFETY: a live set and an output struct
        if unsafe { SetupDiEnumDeviceInfo(set, i, &mut info) } == 0 {
            break;
        }
        // MAX_DEVICE_ID_LEN is 200, with its NUL
        let mut id = [0u16; 201];
        // SAFETY: a buffer of the length given
        if unsafe { SetupDiGetDeviceInstanceIdW(set, &info, id.as_mut_ptr(), 200, null_mut()) } == 0 {
            continue;
        }
        let end = id.iter().position(|&c| c == 0).unwrap_or(id.len());
        if let Some(p) = usb_product(&String::from_utf16_lossy(&id[..end])) {
            v.push(p);
        }
    }
    // SAFETY: the set SetupDiGetClassDevsW gave
    unsafe { SetupDiDestroyDeviceInfoList(set) };
    Ok(v)
}

/// The paths of Apple's DFU driver's interfaces for 05ac:1223
fn dfu_paths() -> io::Result<Vec<String>> {
    // SAFETY: the interface class GUID; no enumerator or window
    let set: HDEVINFO = unsafe { SetupDiGetClassDevsW(&GUID_AAPLDFU, null(), null_mut(), DIGCF_PRESENT | DIGCF_DEVICEINTERFACE) };
    if set == -1 {
        return Err(last("SetupDiGetClassDevs"));
    }
    let mut v = Vec::new();
    for i in 0..16 {
        // SAFETY: zeroed is the documented empty state, with cbSize set
        let mut iface: SP_DEVICE_INTERFACE_DATA = unsafe { std::mem::zeroed() };
        iface.cbSize = std::mem::size_of::<SP_DEVICE_INTERFACE_DATA>() as u32;
        // SAFETY: a live set and an output struct
        if unsafe { SetupDiEnumDeviceInterfaces(set, null(), &GUID_AAPLDFU, i, &mut iface) } == 0 {
            break;
        }
        let mut need = 0u32;
        // SAFETY: asking the size only
        unsafe { SetupDiGetDeviceInterfaceDetailW(set, &iface, null_mut(), 0, &mut need, null_mut()) };
        if !(8..=4096).contains(&need) {
            continue;
        }
        // u32s: aligned for the struct
        let mut buf = vec![0u32; (need as usize).div_ceil(4)];
        let detail = buf.as_mut_ptr() as *mut SP_DEVICE_INTERFACE_DETAIL_DATA_W;
        // SAFETY: the buffer is at least `need` bytes and aligned
        unsafe { (*detail).cbSize = std::mem::size_of::<SP_DEVICE_INTERFACE_DETAIL_DATA_W>() as u32 };
        // SAFETY: a buffer of the size stated
        if unsafe { SetupDiGetDeviceInterfaceDetailW(set, &iface, detail, need, null_mut(), null_mut()) } == 0 {
            continue;
        }
        // SAFETY: DevicePath is NUL-terminated inside the buffer
        let path = unsafe {
            let p = std::ptr::addr_of!((*detail).DevicePath) as *const u16;
            let max = (need as usize - 4) / 2;
            let s = std::slice::from_raw_parts(p, max);
            String::from_utf16_lossy(&s[..s.iter().position(|&c| c == 0).unwrap_or(max)])
        };
        if path_product(&path) == Some(DFU_PID) {
            v.push(path);
        }
    }
    // SAFETY: the set SetupDiGetClassDevsW gave
    unsafe { SetupDiDestroyDeviceInfoList(set) };
    Ok(v)
}

/// (1223s, a 1223 without Apple's driver interface yet, Apple's recovery).
/// The device is listed before its driver has started: the session lets
/// that pass for Timers::driver_ms.
pub fn scan() -> io::Result<(usize, bool, Option<u16>)> {
    let products = apple_products()?;
    let dfu = products.iter().filter(|&&p| p == DFU_PID).count();
    let recovery = products.iter().copied().find(|p| RECOVERY_PIDS.contains(p));
    let without_driver = dfu > 0 && dfu_paths()?.is_empty();
    Ok((dfu, without_driver, recovery))
}

fn create(path: &str) -> Result<HANDLE, OpenError> {
    let w = wide(path);
    // SAFETY: a NUL-terminated path; no security attributes or template
    let h = unsafe {
        CreateFileW(w.as_ptr(), GENERIC_READ | GENERIC_WRITE, FILE_SHARE_READ | FILE_SHARE_WRITE, null(), OPEN_EXISTING, 0, null_mut())
    };
    if h == INVALID_HANDLE_VALUE || h.is_null() {
        // SAFETY: right after the failing call
        let e = unsafe { GetLastError() };
        return Err(if e == ERROR_ACCESS_DENIED {
            OpenError::Permission(format!("CreateFile: {e}"))
        } else {
            OpenError::Other(format!("CreateFile: {e}"))
        });
    }
    Ok(h)
}

pub struct Device {
    fh: HANDLE,
    ph: HANDLE,
}

/// The one 1223 with Apple's driver, opened
pub fn open() -> Result<Box<dyn Control>, OpenError> {
    let paths = dfu_paths().map_err(|e| OpenError::Other(e.to_string()))?;
    let path = match paths.as_slice() {
        [p] => p,
        [] if apple_products().is_ok_and(|p| p.contains(&DFU_PID)) => return Err(OpenError::DriverMissing),
        p => return Err(OpenError::Other(format!("{} DFU devices", p.len()))),
    };
    let fh = create(path)?;
    let ph = match create(&format!("{path}\\PIPE0")) {
        Ok(h) => h,
        Err(e) => {
            // SAFETY: the handle create gave
            unsafe { CloseHandle(fh) };
            return Err(e);
        }
    };
    Ok(Box::new(Device { fh, ph }))
}

fn last(what: &str) -> io::Error {
    io::Error::other(format!("{what}: {}", io::Error::last_os_error()))
}

impl Control for Device {
    fn request(&mut self, s: Setup, data: &mut [u8]) -> io::Result<()> {
        if data.len() > PACKET {
            return Err(io::Error::other("more than a packet"));
        }
        let mut buf = s.bytes().to_vec();
        let mut done = 0u32;
        if s.is_in() {
            buf.resize(8 + data.len(), 0);
            // SAFETY: a buffer of the length given; no overlapped I/O
            if unsafe { ReadFile(self.ph, buf.as_mut_ptr(), buf.len() as u32, &mut done, null_mut()) } == 0 {
                return Err(last("ReadFile"));
            }
            data.copy_from_slice(&buf[8..]);
        } else {
            buf.extend_from_slice(data);
            // SAFETY: a buffer of the length given; no overlapped I/O
            if unsafe { WriteFile(self.ph, buf.as_ptr(), buf.len() as u32, &mut done, null_mut()) } == 0 {
                return Err(last("WriteFile"));
            }
        }
        Ok(())
    }

    fn reset(&mut self) -> io::Result<()> {
        let mut got = 0u32;
        // SAFETY: no buffers; no overlapped I/O
        if unsafe { DeviceIoControl(self.fh, IOCTL_RESET, null(), 0, null_mut(), 0, &mut got, null_mut()) } == 0 {
            return Err(last("DeviceIoControl"));
        }
        Ok(())
    }
}

impl Drop for Device {
    fn drop(&mut self) {
        // SAFETY: the handles open created, closed once
        unsafe {
            CloseHandle(self.ph);
            CloseHandle(self.fh);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn interface_paths() {
        assert_eq!(path_product(r"\\?\USB#VID_05AC&PID_1223#000000000001#{b8085869-feb9-404b-8cb1-1e5c14fa8c54}"), Some(0x1223));
        assert_eq!(path_product(r"\\?\usb#vid_05ac&pid_1245#x#{b8085869-feb9-404b-8cb1-1e5c14fa8c54}"), Some(0x1245));
        assert_eq!(path_product(r"\\?\USB#VID_0781&PID_5567#x#{…}"), None);
        assert_eq!(path_product(r"USB#VID_05AC&PID_1223"), None);
    }
}
