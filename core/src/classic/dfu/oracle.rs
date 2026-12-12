//! The sender against mks5lboot's own: utils/mks5lboot/ipoddfu.c from a
//! Rockbox tree (RW_MKS5LBOOT_DIR, read only, compiled in the temporary
//! directory) runs on the same image against core/oracle/dfu's fake device,
//! which answers as the mock does; both byte streams must be the same.

use super::mock::*;
use super::*;
use std::path::{Path, PathBuf};
use std::process::Command;

fn mks5lboot_dir() -> Option<PathBuf> {
    let d = PathBuf::from(std::env::var_os("RW_MKS5LBOOT_DIR")?);
    assert!(d.join("ipoddfu.c").is_file(), "RW_MKS5LBOOT_DIR: no ipoddfu.c in {}", d.display());
    Some(d)
}

fn build(src: &Path, out: &Path) -> PathBuf {
    let here = Path::new(env!("CARGO_MANIFEST_DIR")).join("oracle/dfu");
    let bin = out.join("ipoddfu-oracle");
    let st = Command::new("cc")
        .args(["-std=gnu99", "-O1", "-w", "-DUSE_LIBUSBAPI", "-I"])
        .arg(&here)
        .arg("-I")
        .arg(src)
        .arg("-o")
        .arg(&bin)
        .arg(here.join("main.c"))
        .arg(here.join("fake-libusb.c"))
        .arg(src.join("ipoddfu.c"))
        .args(["-framework", "IOKit", "-framework", "CoreFoundation"])
        .status()
        .expect("cc");
    assert!(st.success(), "compiling ipoddfu.c failed");
    bin
}

#[test]
fn the_byte_stream_is_ipoddfu_c_s() {
    let Some(src) = mks5lboot_dir() else { return };
    let dir = crate::testvol::scratch("dfu-oracle");
    let bin = build(&src, &dir);
    for (len, busy) in [(108_496usize, None), (20_481, Some((3u16, 7u32))), (4096, None)] {
        let img = image(len, len as u32);
        let file = dir.join("image.dfu");
        std::fs::write(&file, &img).unwrap();
        let log = dir.join("stream.bin");
        let mut c = Command::new(&bin);
        c.arg(&file).env("ORACLE_LOG", &log);
        if let Some((b, ms)) = busy {
            c.env("ORACLE_BUSY_BLOCK", b.to_string()).env("ORACLE_BUSY_MS", ms.to_string());
        }
        let out = c.output().unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        let theirs = std::fs::read(&log).unwrap();
        let mut d = Device::new(busy.map_or(Quirk::None, |(b, ms)| Quirk::Busy(b, ms)));
        send(&mut d, &with_trailer(&img), &mut |_| {}).unwrap();
        assert_eq!(theirs.len(), d.stream.len(), "{len}");
        assert!(theirs == d.stream, "{len}: the streams differ");
    }
    std::fs::remove_dir_all(&dir).unwrap();
}
