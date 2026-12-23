use super::*;
use std::collections::VecDeque;
use std::sync::atomic::{AtomicBool, Ordering};

#[test]
fn partitions() {
    assert!(is_partition_of("disk4s2", "disk4"));
    for (p, d) in [("disk4s", "disk4"), ("disk44s2", "disk4"), ("disk4s2", "disk44"), ("disk4", "disk4"), ("disk4s2/..", "disk4"), ("/dev/disk4s2", "disk4")] {
        assert!(!is_partition_of(p, d), "{p} {d}");
    }
}

#[test]
fn info_plist() {
    // the keys diskutil prints, written by hand
    let p = br#"<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
<key>DeviceIdentifier</key><string>disk4s2</string>
<key>MountPoint</key><string>/Volumes/IPOD</string>
<key>ParentWholeDisk</key><string>disk4</string>
<key>PartitionMapPartitionOffset</key><integer>201842688</integer>
<key>Size</key><integer>79826485248</integer>
<key>TotalSize</key><integer>79825436672</integer>
<key>VolumeUUID</key><string>0E239BC6-F960-3107-89CF-1C97F78BB46B</string>
</dict></plist>"#;
    let i = parse_info(p).unwrap();
    assert_eq!(i.mount, Some(PathBuf::from("/Volumes/IPOD")));
    assert_eq!(i.parent.as_deref(), Some("disk4"));
    assert_eq!(i.device.as_deref(), Some("disk4s2"));
    assert_eq!((i.offset, i.size), (Some(201_842_688), Some(79_826_485_248)));
    assert!(i.uuid.is_some());
    let unmounted = br#"<plist version="1.0"><dict><key>MountPoint</key><string></string></dict></plist>"#;
    assert_eq!(parse_info(unmounted).unwrap().mount, None);
}

#[test]
fn diskutil_s_words_for_a_missing_disk() {
    // as diskutil 26.6 prints them (the disk image check below)
    assert!(not_found("Could not find disk: disk4s2"));
    assert!(not_found("Failed to find disk disk4s2"));
    assert!(!not_found("Volume IPOD on disk4s2 failed to unmount: dissented by PID 515 (/usr/bin/foo)"));
}

const UUID: &str = "0E239BC6-F960-3107-89CF-1C97F78BB46B";
const OFFSET: u64 = 201_842_688;
const SIZE: u64 = 79_826_485_248;

fn usb(serial: &str) -> Usb {
    Usb { vid: 0x05ac, pid: 0x1261, serial: Some(serial.into()), inquiry: Some(("Apple".into(), "iPod Classic".into())) }
}

fn ipod_whole() -> Whole {
    Whole { bytes: Some(80_026_361_856), usb: Some(usb("000A27001A2B3C4D")) }
}

fn part(device: &str, uuid: &str, mount: Option<&str>) -> PartInfo {
    PartInfo {
        device: Some(device.into()),
        mount: mount.map(PathBuf::from),
        uuid: Some(uuid.into()),
        parent: Some(device[..device.rfind('s').unwrap()].to_string()),
        offset: Some(OFFSET),
        size: Some(SIZE),
    }
}

/// What happens at a pause, in order
enum Event {
    /// The disk drops off the bus: its partitions go
    Drop(&'static str),
    /// A disk appears with this partition, mounted or not
    Appear(Box<(PartInfo, Whole)>),
    /// The partition's disk drops and another disk takes its number
    Swap(Box<(PartInfo, Whole)>),
    /// The system mounts this partition by itself
    Mounted(&'static str),
    Nothing,
}

/// The system as the remount sees it: disks, their volumes and diskutil's
/// answers, with a clock and what happens at each pause
struct Fake {
    parts: Vec<PartInfo>,
    wholes: Vec<(String, Whole)>,
    /// The next unmounts refused with these words
    refuse: VecDeque<String>,
    /// The next mounts refused
    mount_refusals: u32,
    /// The next `info` calls fail
    info_errors: u32,
    /// The next `whole` calls find nothing
    whole_unreadable: u32,
    /// The disk drops right after a successful unmount
    drop_at_unmount: Option<&'static str>,
    at_pause: VecDeque<Event>,
    /// Stop is pressed during this pause (counted from 1)
    stop_at: Option<u32>,
    /// How long each diskutil call takes
    cost: Duration,
    /// How long a mount takes beside that
    mount_cost: Duration,
    clock: Duration,
    pauses: u32,
    calls: Vec<String>,
}

impl Fake {
    fn new() -> Fake {
        Fake {
            parts: vec![part("disk4s2", UUID, Some("/Volumes/IPOD"))],
            wholes: vec![("disk4".into(), ipod_whole())],
            refuse: VecDeque::new(),
            mount_refusals: 0,
            info_errors: 0,
            whole_unreadable: 0,
            drop_at_unmount: None,
            at_pause: VecDeque::new(),
            stop_at: None,
            cost: Duration::ZERO,
            mount_cost: Duration::ZERO,
            clock: Duration::ZERO,
            pauses: 0,
            calls: Vec::new(),
        }
    }

    fn find(&mut self, device: &str) -> Option<&mut PartInfo> {
        self.parts.iter_mut().find(|p| p.device.as_deref() == Some(device))
    }

    fn drop_disk(&mut self, disk: &str) {
        self.parts.retain(|p| p.parent.as_deref() != Some(disk));
        self.wholes.retain(|(d, _)| d != disk);
    }

    fn call(&mut self, c: String) {
        self.clock += self.cost;
        self.calls.push(c);
    }

    fn mounted_by_the_app(&self) -> Vec<&str> {
        self.calls.iter().filter_map(|c| c.strip_prefix("mount ")).collect()
    }

    fn unmounts(&self) -> usize {
        self.calls.iter().filter(|c| c.starts_with("unmount ")).count()
    }
}

impl Disks for Fake {
    fn unmount(&mut self, partition: &str) -> Result<(), String> {
        self.call(format!("unmount {partition}"));
        if let Some(t) = self.refuse.pop_front() {
            return Err(t);
        }
        match self.find(partition) {
            None => Err(format!("Unmount failed for {partition}")),
            Some(p) if p.mount.is_none() => Err(format!("{partition} was already unmounted")),
            Some(p) => {
                p.mount = None;
                if let Some(d) = self.drop_at_unmount.take() {
                    self.drop_disk(d);
                }
                Ok(())
            }
        }
    }
    fn mount(&mut self, partition: &str) -> Result<(), String> {
        self.call(format!("mount {partition}"));
        self.clock += self.mount_cost;
        if self.mount_refusals > 0 {
            self.mount_refusals -= 1;
            return Err(format!("Volume on {partition} failed to mount"));
        }
        match self.find(partition) {
            None => Err(format!("Failed to find disk {partition}")),
            Some(p) => {
                p.mount.get_or_insert_with(|| PathBuf::from("/Volumes/IPOD 1"));
                Ok(())
            }
        }
    }
    fn info(&mut self, spec: &str) -> Result<Option<PartInfo>, String> {
        self.call(format!("info {spec}"));
        if self.info_errors > 0 {
            self.info_errors -= 1;
            return Err("diskutil: timed out waiting for DiskArbitration".into());
        }
        Ok(self.parts.iter().find(|p| p.device.as_deref() == Some(spec) || p.uuid.as_deref() == Some(spec)).cloned())
    }
    fn whole(&mut self, disk: &str) -> Option<Whole> {
        self.call(format!("whole {disk}"));
        if self.whole_unreadable > 0 {
            self.whole_unreadable -= 1;
            return None;
        }
        self.wholes.iter().find(|(d, _)| d == disk).map(|(_, w)| w.clone())
    }
    fn now(&mut self) -> Duration {
        self.clock
    }
    fn pause(&mut self, stop: &AtomicBool) {
        self.pauses += 1;
        self.clock += PAUSE;
        if self.stop_at == Some(self.pauses) {
            stop.store(true, Ordering::SeqCst);
        }
        match self.at_pause.pop_front() {
            Some(Event::Drop(d)) => self.drop_disk(d),
            Some(Event::Appear(b)) => {
                let (p, w) = *b;
                self.wholes.push((p.parent.clone().unwrap(), w));
                self.parts.push(p);
            }
            Some(Event::Swap(b)) => {
                let (p, w) = *b;
                let disk = p.parent.clone().unwrap();
                self.drop_disk(&disk);
                self.wholes.push((disk, w));
                self.parts.push(p);
            }
            Some(Event::Mounted(d)) => {
                self.find(d).unwrap().mount = Some(PathBuf::from("/Volumes/IPOD"));
            }
            Some(Event::Nothing) | None => {}
        }
    }
}

fn appear(p: PartInfo, w: Whole) -> Event {
    Event::Appear(Box::new((p, w)))
}

fn opened(sys: &mut Fake) -> MacVolume {
    MacVolume::with(sys, "disk4", "disk4s2").unwrap()
}

/// A run nobody stops
static RUN: AtomicBool = AtomicBool::new(false);

fn reload(v: &mut MacVolume, sys: &mut Fake) -> Result<(), ReloadError> {
    v.reload_with(sys, &RUN).map_err(|e| ReloadError::of(&e).cloned().unwrap_or_else(|| panic!("untyped: {e}")))
}

#[test]
fn an_ordinary_remount_mounts_the_same_partition_again() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    reload(&mut v, &mut sys).unwrap();
    assert_eq!(sys.mounted_by_the_app(), ["disk4s2"]);
    assert_eq!(sys.pauses, 0);
    assert_eq!(v.mount_point(), std::path::Path::new("/Volumes/IPOD 1"));
    assert_eq!(v.moved_to(), None);
}

#[test]
fn an_unmount_refused_for_a_moment_is_tried_again() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    let mds = "Volume IPOD on disk4s2 failed to unmount: dissented by PID 311 (/System/Library/Frameworks/CoreServices.framework/Frameworks/Metadata.framework/Versions/A/Support/mds_stores)";
    sys.refuse.extend([mds.to_string(), mds.to_string()]);
    reload(&mut v, &mut sys).unwrap();
    assert_eq!(sys.pauses, 2);
    assert_eq!(sys.mounted_by_the_app(), ["disk4s2"]);
}

#[test]
fn a_named_holder_that_keeps_the_volume_is_the_dissenter() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    let held = "Volume IPOD on disk4s2 failed to unmount: dissented by PID 515 (/Applications/Foo (Beta).app/Contents/MacOS/Foo)\nDissenter parent PPID 1 (/sbin/launchd)";
    sys.refuse.extend(std::iter::repeat_n(held.to_string(), 100));
    let e = reload(&mut v, &mut sys).unwrap_err();
    assert!(matches!(&e, ReloadError::Dissenter { by, .. } if by == "Foo (Beta)"), "{e}");
    // tried again for UNMOUNT_WAIT, a pause apart
    assert_eq!(sys.clock, UNMOUNT_WAIT);
    assert_eq!(sys.unmounts(), 6);
    assert!(sys.mounted_by_the_app().is_empty());
}

#[test]
fn a_refusal_that_names_nobody_is_busy() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.refuse.extend(std::iter::repeat_n("Volume IPOD on disk4s2 failed to unmount: Resource busy".to_string(), 100));
    let e = reload(&mut v, &mut sys).unwrap_err();
    assert!(matches!(e, ReloadError::Busy(_)), "{e}");
}

/// diskutil can't say whose the partition is now: the refusal is reported,
/// not tried again on a partition that may be another disk's
#[test]
fn an_info_error_ends_the_unmount_tries() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.refuse.push_back("Volume IPOD on disk4s2 failed to unmount: dissented by PID 515 (/usr/local/bin/foo)".into());
    sys.info_errors = 1;
    let e = reload(&mut v, &mut sys).unwrap_err();
    assert!(matches!(&e, ReloadError::Dissenter { by, .. } if by == "foo"), "{e}");
    assert_eq!(sys.unmounts(), 1);
}

/// The disk reset while the unmount was refused, and another disk took
/// its number: that disk's volume is never unmounted
#[test]
fn a_refused_unmount_isnt_tried_on_another_disk() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.refuse.push_back("Volume IPOD on disk4s2 failed to unmount: Resource busy".into());
    let other = part("disk4s2", "5D1C4AB0-9E1F-3C6B-A2B2-6B7E1C0F2A11", Some("/Volumes/OTHER"));
    let other_whole = Whole { bytes: Some(64_000_000_000), usb: Some(usb("OTHER")) };
    sys.at_pause.extend([Event::Swap(Box::new((other, other_whole))), appear(part("disk6s2", UUID, None), ipod_whole())]);
    reload(&mut v, &mut sys).unwrap();
    assert_eq!(sys.unmounts(), 1);
    assert_eq!(sys.mounted_by_the_app(), ["disk6s2"]);
    assert!(sys.find("disk4s2").unwrap().mount.is_some());
    assert_eq!(v.moved_to(), Some("disk6"));
}

#[test]
fn a_volume_unmounted_meanwhile_isnt_a_refusal() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.find("disk4s2").unwrap().mount = None;
    reload(&mut v, &mut sys).unwrap();
    assert_eq!(sys.mounted_by_the_app(), ["disk4s2"]);
}

/// A USB reset at the unmount: the disk drops and comes back under another
/// number, where the system mounts it by itself
#[test]
fn a_disk_back_under_another_number_is_followed_when_it_is_the_ipod() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.drop_at_unmount = Some("disk4");
    sys.at_pause.extend([Event::Nothing, Event::Nothing, appear(part("disk5s2", UUID, Some("/Volumes/IPOD")), ipod_whole())]);
    reload(&mut v, &mut sys).unwrap();
    assert_eq!(v.moved_to(), Some("disk5"));
    assert_eq!(v.mount_point(), std::path::Path::new("/Volumes/IPOD"));
    // the vanished partition is never mounted: nothing was there to mount
    assert!(sys.mounted_by_the_app().is_empty());
    assert_eq!(sys.pauses, 3);
}

#[test]
fn a_disk_back_unmounted_is_mounted_by_the_app() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.drop_at_unmount = Some("disk4");
    sys.at_pause.extend([appear(part("disk5s2", UUID, None), ipod_whole())]);
    reload(&mut v, &mut sys).unwrap();
    assert_eq!(sys.mounted_by_the_app(), ["disk5s2"]);
    assert_eq!(v.moved_to(), Some("disk5"));
}

/// Back before the I/O Registry has its disk: looked for again until it can
/// be told
#[test]
fn a_disk_back_before_it_can_be_read_is_waited_for() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.drop_at_unmount = Some("disk4");
    sys.whole_unreadable = 2;
    sys.at_pause.extend([appear(part("disk5s2", UUID, Some("/Volumes/IPOD")), ipod_whole())]);
    reload(&mut v, &mut sys).unwrap();
    assert_eq!(v.moved_to(), Some("disk5"));
    assert_eq!(sys.pauses, 3);
}

/// The iPod's number taken by another disk meanwhile: that disk's volume is
/// never mounted or read, and the iPod is found where it came back
#[test]
fn another_disk_under_the_ipod_s_old_number_is_left_alone() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.drop_at_unmount = Some("disk4");
    let mut other = part("disk4s2", "5D1C4AB0-9E1F-3C6B-A2B2-6B7E1C0F2A11", None);
    other.offset = Some(OFFSET);
    let other_whole = Whole { bytes: Some(64_000_000_000), usb: Some(usb("OTHER")) };
    sys.at_pause.extend([appear(other, other_whole), appear(part("disk6s2", UUID, None), ipod_whole())]);
    reload(&mut v, &mut sys).unwrap();
    assert_eq!(sys.mounted_by_the_app(), ["disk6s2"]);
    assert_eq!(v.moved_to(), Some("disk6"));
}

#[test]
fn a_volume_that_doesnt_come_back_didnt_mount_again() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.drop_at_unmount = Some("disk4");
    let e = reload(&mut v, &mut sys).unwrap_err();
    assert!(matches!(&e, ReloadError::NotMounted(t) if t.ends_with("isn't there (after 40 s)")), "{e}");
    assert_eq!(sys.clock, DEADLINE);
    assert!(sys.mounted_by_the_app().is_empty());
}

#[test]
fn a_mount_refused_once_is_sent_again() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.mount_refusals = 1;
    reload(&mut v, &mut sys).unwrap();
    assert_eq!(sys.mounted_by_the_app(), ["disk4s2", "disk4s2"]);
}

/// Each send may run a repair: after MOUNT_SENDS refusals the volume is
/// only looked for, and the system may still mount it
#[test]
fn a_mount_refused_again_isnt_sent_more_but_the_volume_is_waited_for() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.mount_refusals = u32::MAX;
    sys.at_pause.extend([Event::Nothing, Event::Nothing, Event::Nothing, Event::Mounted("disk4s2")]);
    reload(&mut v, &mut sys).unwrap();
    assert_eq!(sys.mounted_by_the_app().len(), MOUNT_SENDS as usize);
    assert_eq!(sys.pauses, 4);
}

/// The mount refused because the disk is resetting; it drops, then comes
/// back under another number, mounted by the system
#[test]
fn a_disk_that_resets_at_the_mount_is_followed() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.mount_refusals = 1;
    sys.at_pause.extend([Event::Drop("disk4"), Event::Nothing, appear(part("disk5s2", UUID, Some("/Volumes/IPOD")), ipod_whole())]);
    reload(&mut v, &mut sys).unwrap();
    assert_eq!(sys.mounted_by_the_app(), ["disk4s2"]);
    assert_eq!(v.moved_to(), Some("disk5"));
}

#[test]
fn a_mount_that_never_takes_didnt_mount_again() {
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.mount_refusals = u32::MAX;
    let e = reload(&mut v, &mut sys).unwrap_err();
    assert!(matches!(&e, ReloadError::NotMounted(t) if t.contains("failed to mount") && t.ends_with("(after 40 s)")), "{e}");
    assert_eq!(sys.mounted_by_the_app().len(), MOUNT_SENDS as usize);
}

/// Every diskutil call slow (a repair at each mount, a DiskArbitration
/// client that doesn't answer): the remount ends within its deadline and
/// one call, and the detail says how long it took
#[test]
fn slow_diskutil_calls_end_within_the_deadline() {
    let named = "Volume IPOD on disk4s2 failed to unmount: dissented by PID 515 (/usr/local/bin/foo)";
    for cost in [Duration::from_secs(5), Duration::from_secs(20)] {
        // every call fails
        let mut sys = Fake::new();
        let mut v = opened(&mut sys);
        sys.cost = cost;
        sys.refuse.extend(std::iter::repeat_n("diskutil: timed out waiting for DiskArbitration".to_string(), 100));
        sys.info_errors = u32::MAX;
        let e = reload(&mut v, &mut sys).unwrap_err();
        assert!(matches!(e, ReloadError::Busy(_)), "{e}");
        assert!(sys.clock <= DEADLINE + cost, "{:?}", sys.clock);

        // an unmount refused, slowly, by a named holder
        let mut sys = Fake::new();
        let mut v = opened(&mut sys);
        sys.cost = cost;
        sys.refuse.extend(std::iter::repeat_n(named.to_string(), 100));
        let e = reload(&mut v, &mut sys).unwrap_err();
        assert!(matches!(e, ReloadError::Dissenter { .. }), "{e}");
        assert!(sys.clock <= UNMOUNT_WAIT + 2 * cost, "{:?}", sys.clock);

        // unmounted, then each mount refused after a long repair
        let mut sys = Fake::new();
        let mut v = opened(&mut sys);
        sys.cost = cost;
        sys.mount_refusals = u32::MAX;
        let e = reload(&mut v, &mut sys).unwrap_err();
        let took = format!("(after {} s)", sys.clock.as_secs());
        assert!(matches!(&e, ReloadError::NotMounted(t) if t.ends_with(&took)), "{e} {took}");
        assert!(sys.clock <= DEADLINE + cost, "{:?}", sys.clock);
        assert!(sys.mounted_by_the_app().len() <= MOUNT_SENDS as usize);

        // unmounted, then diskutil stops answering
        let mut sys = Fake::new();
        let mut v = opened(&mut sys);
        sys.cost = cost;
        sys.drop_at_unmount = Some("disk4");
        sys.info_errors = u32::MAX;
        let e = reload(&mut v, &mut sys).unwrap_err();
        assert!(matches!(e, ReloadError::NotMounted(_)), "{e}");
        assert!(sys.clock <= DEADLINE + cost, "{:?}", sys.clock);
    }
}

/// A mount that takes longer than the deadline and works (a 1 TB volume, a
/// repair) is a remount, not a failure
#[test]
fn a_mount_past_the_deadline_that_works_is_kept() {
    for cost in [Duration::ZERO, Duration::from_secs(3)] {
        let mut sys = Fake::new();
        let mut v = opened(&mut sys);
        sys.cost = cost;
        sys.mount_cost = DEADLINE + Duration::from_secs(50);
        reload(&mut v, &mut sys).unwrap();
        assert_eq!(v.mount_point(), std::path::Path::new("/Volumes/IPOD 1"));
        assert_eq!(sys.mounted_by_the_app(), ["disk4s2"]);
    }

    // refused after as long, it ends there
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.mount_cost = DEADLINE + Duration::from_secs(50);
    sys.mount_refusals = u32::MAX;
    let e = reload(&mut v, &mut sys).unwrap_err();
    assert!(matches!(&e, ReloadError::NotMounted(t) if t.contains("failed to mount")), "{e}");
    assert_eq!(sys.mounted_by_the_app().len(), 1);
}

#[test]
fn stop_ends_the_wait() {
    // waiting for the volume
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.drop_at_unmount = Some("disk4");
    sys.stop_at = Some(3);
    let stop = AtomicBool::new(false);
    let e = v.reload_with(&mut sys, &stop).unwrap_err();
    assert!(matches!(ReloadError::of(&e), Some(ReloadError::Stopped)), "{e}");
    assert_eq!(sys.pauses, 3);
    // trying the unmount again
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    sys.refuse.extend(std::iter::repeat_n("Volume IPOD on disk4s2 failed to unmount: Resource busy".to_string(), 100));
    sys.stop_at = Some(2);
    let stop = AtomicBool::new(false);
    let e = v.reload_with(&mut sys, &stop).unwrap_err();
    assert!(matches!(ReloadError::of(&e), Some(ReloadError::Stopped)), "{e}");
    assert_eq!(sys.unmounts(), 2);
    // stopped already: nothing unmounted
    let mut sys = Fake::new();
    let mut v = opened(&mut sys);
    let e = v.reload_with(&mut sys, &AtomicBool::new(true)).unwrap_err();
    assert!(matches!(ReloadError::of(&e), Some(ReloadError::Stopped)), "{e}");
    assert_eq!(sys.unmounts(), 0);
    assert!(sys.find("disk4s2").unwrap().mount.is_some());
}

/// The same UUID elsewhere is not enough: the USB device, the disk's size
/// and the volume's place and size must be the iPod's
#[test]
fn the_ipod_s_uuid_on_another_disk_is_another_disk() {
    let other_device = Whole { usb: Some(usb("FFFFFFFFFFFFFFFF")), ..ipod_whole() };
    let other_size = Whole { bytes: Some(1), ..ipod_whole() };
    let no_usb = Whole { usb: None, ..ipod_whole() };
    let mut moved = part("disk5s2", UUID, Some("/Volumes/IPOD"));
    moved.offset = Some(OFFSET + 4096);
    for (p, w) in [
        (part("disk5s2", UUID, Some("/Volumes/IPOD")), other_device),
        (part("disk5s2", UUID, Some("/Volumes/IPOD")), other_size),
        (part("disk5s2", UUID, Some("/Volumes/IPOD")), no_usb),
        (moved, ipod_whole()),
    ] {
        let mut sys = Fake::new();
        let mut v = opened(&mut sys);
        sys.drop_at_unmount = Some("disk4");
        sys.at_pause.push_back(appear(p, w));
        let e = reload(&mut v, &mut sys).unwrap_err();
        assert!(matches!(e, ReloadError::OtherDisk(_)), "{e}");
        assert!(sys.mounted_by_the_app().is_empty());
        assert_eq!(v.moved_to(), None);
    }
}

/// Opened without all of its identity (no USB device, disk size or place):
/// back elsewhere, it is most likely the iPod but can't be confirmed, so it
/// didn't mount again, and isn't mounted
#[test]
fn an_ipod_opened_without_its_whole_identity_isnt_called_another_disk() {
    let starts: [fn(&mut Fake); 4] = [
        |s| s.wholes[0].1.usb = None,
        |s| s.wholes[0].1.bytes = None,
        |s| s.wholes.clear(),
        |s| s.parts[0].offset = None,
    ];
    for start in starts {
        let mut sys = Fake::new();
        start(&mut sys);
        let mut v = opened(&mut sys);
        sys.drop_at_unmount = Some("disk4");
        sys.at_pause.push_back(appear(part("disk5s2", UUID, None), ipod_whole()));
        let e = reload(&mut v, &mut sys).unwrap_err();
        assert!(matches!(&e, ReloadError::NotMounted(t) if t.contains("wasn't fully identified")), "{e}");
        assert!(sys.mounted_by_the_app().is_empty());
        assert_eq!(v.moved_to(), None);
    }
}

/// The check's second remount, after a rewrite, from the disk the first one
/// followed: still compared with the identity the iPod had when opened
#[test]
fn a_second_remount_from_a_moved_disk_compares_with_the_first_identity() {
    let moved = || {
        let mut sys = Fake::new();
        let mut v = opened(&mut sys);
        sys.drop_at_unmount = Some("disk4");
        sys.at_pause.push_back(appear(part("disk5s2", UUID, Some("/Volumes/IPOD")), ipod_whole()));
        reload(&mut v, &mut sys).unwrap();
        assert_eq!(v.moved_to(), Some("disk5"));
        (sys, v)
    };
    let (mut sys, mut v) = moved();
    sys.drop_at_unmount = Some("disk5");
    sys.at_pause.push_back(appear(part("disk6s2", UUID, None), ipod_whole()));
    reload(&mut v, &mut sys).unwrap();
    assert!(sys.calls.contains(&"unmount disk5s2".to_string()));
    assert_eq!(sys.mounted_by_the_app(), ["disk6s2"]);
    assert_eq!(v.moved_to(), Some("disk6"));

    let (mut sys, mut v) = moved();
    sys.drop_at_unmount = Some("disk5");
    sys.at_pause.push_back(appear(part("disk6s2", UUID, None), Whole { usb: Some(usb("OTHER")), ..ipod_whole() }));
    let e = reload(&mut v, &mut sys).unwrap_err();
    assert!(matches!(e, ReloadError::OtherDisk(_)), "{e}");
    assert!(sys.mounted_by_the_app().is_empty());
}

/// A volume without a UUID can't be told anywhere else: only its own
/// partition counts, as before
#[test]
fn without_a_uuid_only_the_same_partition_counts() {
    let mut sys = Fake::new();
    sys.parts[0].uuid = None;
    let mut v = opened(&mut sys);
    reload(&mut v, &mut sys).unwrap();
    let mut sys = Fake::new();
    sys.parts[0].uuid = None;
    let mut v = opened(&mut sys);
    sys.drop_at_unmount = Some("disk4");
    let mut back = part("disk5s2", UUID, Some("/Volumes/IPOD"));
    back.uuid = None;
    sys.at_pause.push_back(appear(back, ipod_whole()));
    let e = reload(&mut v, &mut sys).unwrap_err();
    assert!(matches!(e, ReloadError::NotMounted(_)), "{e}");
}

/// The rules on the real diskutil, on FAT32 disk images (no USB device:
/// the images' paths stand for one). macOS only, with
/// RW_MAC_IMAGE_TESTS=1: it attaches and detaches images.
mod images {
    use super::super::*;
    use std::path::Path;
    use std::sync::atomic::AtomicBool;

    struct Image {
        disk: String,
    }

    impl Drop for Image {
        fn drop(&mut self) {
            let _ = Command::new("/usr/bin/hdiutil").args(["detach", "-force", &self.disk]).output();
        }
    }

    fn make(dir: &Path, name: &str) -> PathBuf {
        let p = dir.join(format!("{name}.dmg"));
        let out = Command::new("/usr/bin/hdiutil")
            .args(["create", "-size", "40m", "-layout", "MBRSPUD", "-fs", "MS-DOS FAT32", "-volname", name])
            .arg(&p)
            .output()
            .unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        p
    }

    fn attach(img: &Path) -> Image {
        let out = Command::new("/usr/bin/hdiutil").args(["attach", "-nobrowse"]).arg(img).output().unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        let text = String::from_utf8_lossy(&out.stdout);
        let disk = text.lines().next().unwrap().split_whitespace().next().unwrap().trim_start_matches("/dev/").to_string();
        Image { disk }
    }

    /// What the unmount does next: the images it detached and attached
    type Replug = Box<dyn FnOnce() -> Vec<(Image, String)>>;

    /// diskutil, with an image's name as its disk's USB serial number, the
    /// disk dropped and attached again right after the unmount when asked,
    /// and short pauses
    struct Images {
        real: Diskutil,
        names: Vec<(String, String)>,
        replug: Option<Replug>,
        held: Vec<Image>,
    }

    impl Disks for Images {
        fn unmount(&mut self, partition: &str) -> Result<(), String> {
            self.real.unmount(partition)?;
            if let Some(f) = self.replug.take() {
                for (img, name) in f() {
                    self.names.push((img.disk.clone(), name));
                    self.held.push(img);
                }
            }
            Ok(())
        }
        fn mount(&mut self, partition: &str) -> Result<(), String> {
            self.real.mount(partition)
        }
        fn info(&mut self, spec: &str) -> Result<Option<PartInfo>, String> {
            self.real.info(spec)
        }
        fn whole(&mut self, disk: &str) -> Option<Whole> {
            let name = self.names.iter().rev().find(|(d, _)| d == disk)?.1.clone();
            let bytes = self.real.info(disk).ok()??.size;
            Some(Whole { bytes, usb: Some(Usb { vid: 0, pid: 0, serial: Some(name), inquiry: None }) })
        }
        fn now(&mut self) -> Duration {
            self.real.now()
        }
        fn pause(&mut self, _stop: &AtomicBool) {
            std::thread::sleep(Duration::from_millis(200));
        }
    }

    fn enabled() -> bool {
        std::env::var_os("RW_MAC_IMAGE_TESTS").is_some()
    }

    #[test]
    #[ignore = "attaches disk images (RW_MAC_IMAGE_TESTS=1)"]
    fn remount_on_disk_images() {
        if !enabled() {
            return;
        }
        let dir = crate::testvol::scratch("mac-remount");
        let ours = make(&dir, "RWOURS");
        let other = make(&dir, "RWOTHER");

        // 1. the ordinary remount, with a file held open by another
        // process for a second: tried again, then the same partition
        let img = attach(&ours);
        let part = format!("{}s1", img.disk);
        let run = AtomicBool::new(false);
        let mut sys = Images { real: Diskutil::new(), names: vec![(img.disk.clone(), "ours".into())], replug: None, held: Vec::new() };
        let mut v = MacVolume::with(&mut sys, &img.disk, &part).unwrap();
        let mount = v.mount_point().to_path_buf();
        std::fs::write(mount.join("held.txt"), b"x").unwrap();
        let mut holder = Command::new("/bin/sh").arg("-c").arg("exec 3<\"$0\"; sleep 1").arg(mount.join("held.txt")).spawn().unwrap();
        std::thread::sleep(Duration::from_millis(300));
        v.reload_with(&mut sys, &run).unwrap();
        holder.wait().unwrap();
        assert_eq!(v.moved_to(), None);
        assert!(v.mount_point().join("held.txt").exists());

        // 2. held for longer than the tries: the holder is named
        let mut holder = Command::new("/bin/sh").arg("-c").arg("exec 3<\"$0\"; exec sleep 60").arg(v.mount_point().join("held.txt")).spawn().unwrap();
        std::thread::sleep(Duration::from_millis(300));
        let e = v.reload_with(&mut sys, &run).unwrap_err();
        holder.kill().unwrap();
        holder.wait().unwrap();
        assert!(matches!(ReloadError::of(&e), Some(ReloadError::Dissenter { by, .. }) if by == "sleep"), "{e}");

        // 3. the disk detached at the unmount, another image attached under
        // its number and ours under a new one: followed, the other one
        // never mounted by the remount
        let old = img.disk.clone();
        let (o, p) = (other.clone(), ours.clone());
        let mut img = Some(img);
        sys.replug = Some(Box::new(move || {
            drop(img.take());
            let a = attach(&o);
            let _ = Command::new("/usr/sbin/diskutil").args(["unmount", &format!("{}s1", a.disk)]).output();
            let b = attach(&p);
            vec![(a, "other".into()), (b, "ours".into())]
        }));
        v.reload_with(&mut sys, &run).unwrap();
        let now = v.moved_to().expect("another number").to_string();
        assert_ne!(now, old);
        assert!(v.mount_point().join("held.txt").exists());
        let other_disk = sys.names.iter().find(|(_, n)| n == "other").unwrap().0.clone();
        if other_disk != old {
            eprintln!("the other image is {other_disk}, not under the old number {old}");
        }
        let i = Diskutil::new().info(&format!("{other_disk}s1")).unwrap().unwrap();
        assert_eq!(i.mount, None, "the other disk's volume wasn't mounted");

        // 4. gone for good: didn't mount again
        let gone = std::mem::take(&mut sys.held);
        sys.replug = Some(Box::new(move || {
            drop(gone);
            Vec::new()
        }));
        let e = v.reload_with(&mut sys, &run).unwrap_err();
        assert!(matches!(ReloadError::of(&e), Some(ReloadError::NotMounted(_))), "{e}");
        let _ = std::fs::remove_dir_all(&dir);
    }
}
