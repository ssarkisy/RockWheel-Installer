//! What the helper does, apart from its icon: find the connected RockWheel
//! iPods, send their logs, and decide when to look again. The loop takes
//! its scanning, sending and clock from outside, so the tests run it
//! without an iPod, a network or real time.

use crate::files::{self, AheadPlay, LastSend, Settings, Trouble};
use rw_lastfm::api::{ApiConfig, Client, UreqTransport};
use rw_lastfm::ledger::DeviceId;
use rw_lastfm::listenbrainz::{self, is_official_server, ledger_account, LbClient, LISTEN_MIN_TS};
use rw_lastfm::log::LOG_NAME;
use rw_lastfm::send::{self, NoHooks, Options, Report, Retry, Stop};
use rw_lastfm::store::{lb_system_store, system_store};
use rw_lastfm::time::{now, system_zone, MAX_AGE_SECS};
use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::sync::mpsc::{Receiver, RecvTimeoutError};
use std::time::Duration;

/// After a mount, the volume settles (Finder, Spotlight, the dircache's
/// own first reads) before its log is read
pub const SETTLE: Duration = Duration::from_secs(3);
/// A send that left plays unanswered or unsent tries again after this,
/// while the iPod stays connected
pub const RETRY_SECS: i64 = 10 * 60;
/// Another run holds the data folder (the window's "Set them aside", or
/// the installer at work): look again after this
pub const BUSY_SECS: i64 = 60;
/// How often the loop looks at the settings and the last result again
pub const TICK: Duration = Duration::from_secs(2);

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Ipod {
    /// The music volume: `/Volumes/IPOD`, `E:\`
    pub volume: PathBuf,
    /// Its name, as Finder or File Explorer shows it
    pub name: String,
    /// Names its archive folder: the serial number from its description, or
    /// the volume's name. The ledger doesn't depend on it.
    pub device: DeviceId,
}

/// What the log at a volume holds for sending
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Plays {
    /// An `L` line as rw-lastfm reads it (an artist may start with `#`; a
    /// title may be `L`)
    Some,
    /// Read, and no `L` line (or no log at all)
    None,
    /// The log is there and couldn't be read just now: the system's words
    /// for why, and whether it refused (on a Mac: the helper not allowed
    /// removable volumes, which a new build has to be allowed again)
    Unreadable { error: String, denied: bool },
}

pub fn plays_in(volume: &Path) -> Plays {
    match std::fs::read(volume.join(LOG_NAME)) {
        Ok(bytes) if rw_lastfm::log::parse(&bytes).plays.iter().any(|p| p.rating == rw_lastfm::log::Rating::L) => Plays::Some,
        Ok(_) => Plays::None,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Plays::None,
        Err(e) => Plays::Unreadable { denied: e.kind() == std::io::ErrorKind::PermissionDenied, error: e.to_string() },
    }
}

/// Whether the log at `volume` has a play to send
pub fn has_plays(volume: &Path) -> bool {
    plays_in(volume) == Plays::Some
}

/// The connected iPods with RockWheel on them
pub fn connected() -> Vec<Ipod> {
    let Ok(disks) = rw_core::discover::find_ipods() else { return Vec::new() };
    disks
        .into_iter()
        .filter_map(|d| {
            let volume = d.mount_point?;
            // RockWheel's, by the app's one rule; one that can't be read isn't
            if !matches!(rw_core::state::rockwheel_sign(&rw_core::volume::DirVolume::new(&volume)), Ok(Some(_))) {
                return None;
            }
            let name = d.volume_name.unwrap_or_else(|| "iPod".into());
            let device = match rw_core::sysinfo::read_serial(&volume) {
                Some(s) => DeviceId(format!("serial:{s}")),
                None => DeviceId(format!("volume:{name}")),
            };
            Some(Ipod { volume, name, device })
        })
        .collect()
}

/// A send's result: what to show, or that another run has the data folder
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Sent {
    Done(LastSend),
    Busy,
}

fn trouble(t: Trouble, detail: impl Into<String>, ipod: &Ipod) -> Sent {
    Sent::Done(LastSend { at: now(), ipod: ipod.name.clone(), trouble: Some(t), detail: detail.into(), ..LastSend::default() })
}

/// One send of one iPod's log to Last.fm, ListenBrainz, or both, according to
/// the enabled switches in `agent.json`. When both services are on, each sends
/// its plays into the shared ledger and `/.scrobbler.log` is emptied only once
/// both accounts have settled every play.
pub fn send_one(ipod: &Ipod, data: &Path, discard_ahead: bool) -> Sent {
    let s = files::settings(data);
    let (mut want_lf, mut want_lb) = (s.enabled, s.listenbrainz_enabled);
    if !want_lf && !want_lb {
        // Called from CLI `send-now` while neither switch is saved yet: pick whichever has an account
        want_lf = files::account(data).is_some() || files::lb_account(data).is_none();
        want_lb = files::lb_account(data).is_some();
    }
    send_selected(ipod, data, discard_ahead, want_lf, want_lb)
}

/// Sends `ipod`'s log to ListenBrainz explicitly (e.g. "Send Now" on the
/// ListenBrainz card), preserving `/.scrobbler.log` if Last.fm is also enabled
/// and still has unsettled plays.
pub fn send_listenbrainz_one(ipod: &Ipod, data: &Path, discard_ahead: bool) -> Sent {
    let s = files::settings(data);
    send_selected(ipod, data, discard_ahead, false, true).map_saved_if_also_lastfm(ipod, data, s.enabled)
}

impl Sent {
    fn map_saved_if_also_lastfm(self, _ipod: &Ipod, _data: &Path, _lf_enabled: bool) -> Sent {
        self
    }
}

fn send_selected(ipod: &Ipod, data: &Path, discard_ahead: bool, want_lf: bool, want_lb: bool) -> Sent {
    // Check lock first: a busy folder isn't worth a Keychain read
    match rw_lastfm::fsutil::RunLock::acquire(data) {
        Ok(lock) => drop(lock),
        Err(e) if e.kind() == std::io::ErrorKind::WouldBlock => return Sent::Busy,
        Err(e) => return trouble(Trouble::Failed, e.to_string(), ipod),
    }
    let also_lf_account = if !want_lf && files::settings(data).enabled {
        files::account(data).map(|a| a.name)
    } else {
        None
    };
    let keep_log = (want_lf && want_lb) || also_lf_account.is_some();
    let zone = system_zone();
    let opts = Options {
        volume: &ipod.volume,
        device: &ipod.device,
        data_dir: data,
        zone: zone.as_ref().ok(),
        clock: &now,
        dry_run: false,
        account: None,
        discard_ahead,
        retry: Retry::default(),
        sleep: &std::thread::sleep,
        hooks: &NoHooks,
    };
    let transport = UreqTransport::new();

    enum StepErr {
        Busy,
        Trouble(Trouble, String),
    }

    let mut lf_res: Option<(LastSend, Option<String>)> = None;
    if want_lf {
        let sent = (|| -> Result<(LastSend, Option<String>), StepErr> {
            let cfg = ApiConfig::from_env().map_err(|e| StepErr::Trouble(Trouble::NoApiAccount, e))?;
            let session = match system_store().load() {
                Ok(Some(s)) => s,
                Ok(None) => return Err(StepErr::Trouble(Trouble::NotSignedIn, String::new())),
                Err(e) => return Err(StepErr::Trouble(Trouble::Failed, e)),
            };
            let client = Client::new(&cfg, &transport);
            let run_res = if keep_log {
                send::run_keeping_log(&opts, Some((&client, &session)))
            } else {
                send::run(&opts, Some((&client, &session)))
            };
            match run_res {
                Ok(r) => {
                    files::log(
                        data,
                        &format!(
                            "lastfm run: {} plays, {} accepted, {} batches, {} retries, stop {:?}, warnings {:?}",
                            r.plays, r.accepted, r.batches, r.retries, r.stop, r.warnings
                        ),
                    );
                    Ok((summary(&r, &ipod.name, now(), discard_ahead), Some(session.name)))
                }
                Err(e) if e.contains(rw_lastfm::fsutil::BUSY) => Err(StepErr::Busy),
                Err(e) => Err(StepErr::Trouble(Trouble::Failed, e)),
            }
        })();
        match sent {
            Ok(pair) => lf_res = Some(pair),
            Err(StepErr::Busy) => return Sent::Busy,
            Err(StepErr::Trouble(t, msg)) => {
                if let Sent::Done(err_send) = trouble(t, msg, ipod) {
                    lf_res = Some((err_send, None));
                }
            }
        }
    }

    let mut lb_res: Option<(LastSend, Option<(String, i64)>)> = None;
    if want_lb {
        let sent = (|| -> Result<(LastSend, Option<(String, i64)>), StepErr> {
            let session = match lb_system_store().load() {
                Ok(Some(s)) => s,
                Ok(None) => return Err(StepErr::Trouble(Trouble::NotSignedIn, String::new())),
                Err(e) => return Err(StepErr::Trouble(Trouble::Failed, e)),
            };
            let client = LbClient::new(&session.api_url, &transport)
                .map_err(|e| StepErr::Trouble(Trouble::Failed, e))?;
            match listenbrainz::send_log(&opts, Some((&client, &session)), keep_log) {
                Ok(r) => {
                    files::log(
                        data,
                        &format!(
                            "listenbrainz run: {} plays, {} accepted, {} batches, {} retries, stop {:?}, warnings {:?}",
                            r.plays, r.accepted, r.batches, r.retries, r.stop, r.warnings
                        ),
                    );
                    let acc = ledger_account(&client.api_url, &session.name);
                    let min_ts = if is_official_server(&client.api_url) { LISTEN_MIN_TS } else { 1 };
                    Ok((summary(&r, &ipod.name, now(), discard_ahead), Some((acc, min_ts))))
                }
                Err(e) if e.contains(rw_lastfm::fsutil::BUSY) => Err(StepErr::Busy),
                Err(e) => Err(StepErr::Trouble(Trouble::Failed, e)),
            }
        })();
        match sent {
            Ok(pair) => lb_res = Some(pair),
            Err(StepErr::Busy) => return Sent::Busy,
            Err(StepErr::Trouble(t, msg)) => {
                if let Sent::Done(err_send) = trouble(t, msg, ipod) {
                    lb_res = Some((err_send, None));
                }
            }
        }
    }

    if keep_log {
        let lf_acc = lf_res.as_ref().and_then(|(_, a)| a.as_deref()).or(also_lf_account.as_deref());
        let lb_acc = lb_res.as_ref().and_then(|(_, a)| a.as_ref());
        if let (Some(lf_name), Some((lb_key, min_ts))) = (lf_acc, lb_acc) {
            match send::settle_and_empty_log(
                &opts,
                &[
                    (lf_name, 1, Some(MAX_AGE_SECS), true),
                    (lb_key.as_str(), *min_ts, None, false),
                ],
            ) {
                Ok((emptied, kept, _)) => {
                    if !emptied {
                        if let Some((l, _)) = lf_res.as_mut() {
                            if l.accepted > 0 {
                                l.log_kept = kept.clone();
                            }
                        }
                        if let Some((l, _)) = lb_res.as_mut() {
                            if l.accepted > 0 {
                                l.log_kept = kept;
                            }
                        }
                    }
                }
                Err(e) if e.contains(rw_lastfm::fsutil::BUSY) => return Sent::Busy,
                Err(e) => files::log(data, &format!("settle_and_empty_log: {e}")),
            }
        }
    }

    if let Some((ref l, _)) = lf_res {
        let _ = files::save_last_send(data, l);
    }
    if let Some((ref l, _)) = lb_res {
        let _ = files::save_lb_last_send(data, l);
    }

    match (lf_res.map(|x| x.0), lb_res.map(|x| x.0)) {
        (Some(lf), None) => Sent::Done(lf),
        (None, Some(lb)) => Sent::Done(lb),
        (Some(mut lf), Some(lb)) => {
            lf.accepted = lf.accepted.max(lb.accepted);
            lf.waiting = lf.waiting.max(lb.waiting);
            lf.again = lf.again || lb.again;
            if lf.trouble.is_none() {
                lf.trouble = lb.trouble;
                lf.detail = lb.detail;
            }
            if lf.ahead.is_empty() {
                lf.ahead = lb.ahead;
            }
            Sent::Done(lf)
        }
        (None, None) => trouble(Trouble::NotSignedIn, "", ipod),
    }
}

/// What the window and the menu show of a run's report. `discard_ahead`:
/// the run set the far-ahead plays aside, so none of them waits any more.
pub fn summary(r: &Report, ipod: &str, at: i64, discard_ahead: bool) -> LastSend {
    let (trouble, detail) = match &r.stop {
        None => (None, String::new()),
        Some(Stop::SignInAgain(d)) => (Some(Trouble::SignInAgain), d.clone()),
        Some(Stop::Network(d)) | Some(Stop::NoAnswer(d)) => (Some(Trouble::Network), d.clone()),
        Some(Stop::DailyLimit) => (Some(Trouble::DailyLimit), String::new()),
        Some(Stop::ApiAccount(d)) | Some(Stop::Refused(d)) => (Some(Trouble::Failed), d.clone()),
    };
    LastSend {
        at,
        ipod: ipod.to_string(),
        accepted: r.accepted,
        waiting: r.in_future + r.no_zone + r.uncertain + r.unsent,
        too_old: r.too_old,
        // again in 10 minutes only what a retry can settle: unanswered
        // batches, a network trouble, plays left without a stop. A revoked
        // session, the daily limit or a refusal wait for the next connection.
        again: r.uncertain > 0 || trouble == Some(Trouble::Network) || (r.unsent > 0 && trouble.is_none()),
        nothing_new: false,
        trouble,
        detail,
        ahead: if discard_ahead {
            Vec::new()
        } else {
            r.clock_ahead_plays
                .iter()
                .map(|p| AheadPlay { artist: p.artist.clone(), title: p.title.clone(), utc: p.utc })
                .collect()
        },
        zone: r.zone.clone(),
        log_kept: if r.log_found && !r.log_emptied && r.accepted + r.found > 0 { r.log_kept.clone() } else { None },
    }
}

/// What the loop is told
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Cmd {
    /// A disk was mounted or went away
    Disks,
    /// The menu's Send Now
    SendNow,
    /// The menu's Quit
    Quit,
    /// Nothing but a look at the settings and the clock (the tests' tick)
    Wake,
}

/// What the icon shows
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Shown {
    pub sending: bool,
    /// Send Now has an iPod to send
    pub ipod: bool,
    pub last: Option<LastSend>,
    pub settings: Settings,
    /// A connected iPod's log the system doesn't let the helper read (a
    /// Mac's privacy settings): the menu says where to allow it
    pub denied: bool,
}

/// What the loop tells the icon
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Update {
    Show(Shown),
    /// A notification: an automatic send's result, when the settings want
    /// them
    Notify(String),
    /// Send Now's result, always: a notification, or an alert where
    /// notifications aren't shown
    Answer(String),
    /// Sending was turned off in the window: the helper ends
    Quit,
}

/// The loop's surroundings
pub struct World<'a> {
    pub data: &'a Path,
    pub scan: &'a dyn Fn() -> Vec<Ipod>,
    pub plays: &'a dyn Fn(&Ipod) -> Plays,
    pub send: &'a dyn Fn(&Ipod) -> Sent,
    pub clock: &'a dyn Fn() -> i64,
    pub settle: &'a dyn Fn(),
    pub tick: Duration,
    /// A moment in a language's time formats (the system's), for the
    /// notification that answers Send Now
    pub when: &'a dyn Fn(i64, &str) -> crate::texts::When,
    /// This helper: another build's window may ask it to make way
    pub me: &'a files::Helper,
    /// Called at the start of every turn of the loop: nothing in the
    /// helper; the tests feed their next command here, one per turn
    pub turn: &'a dyn Fn(),
}

/// The helper's loop: runs until Quit, the channel closing, or sending
/// being turned off. Sends each connected RockWheel iPod's log once it has
/// plays, again after [`RETRY_SECS`] while plays wait for an answer.
pub fn run(world: &World, rx: &Receiver<Cmd>, tell: &dyn Fn(Update)) {
    let mut st = State { shown: None, retry_at: HashMap::new(), stamp: (None, None), denied: Default::default() };
    // whatever is connected at the start counts as just mounted
    let mut pending = Some(false);
    loop {
        (world.turn)();
        let settings = files::settings(world.data);
        if !settings.any_enabled() {
            files::log(world.data, "sending was turned off: the helper ends");
            tell(Update::Quit);
            return;
        }
        if files::quit_requested(world.data, world.me) {
            files::log(world.data, "another build's window started its own helper: this one ends");
            let _ = files::clear_quit_request(world.data);
            tell(Update::Quit);
            return;
        }
        let sent = match pending.take() {
            Some(forced) => pass(world, &mut st, forced, tell),
            None => {
                refresh(world, &mut st, None, tell);
                false
            }
        };
        let now = (world.clock)();
        let due = st.retry_at.values().copied().min();
        let wait = match due {
            // at once only after a pass that sent: one that didn't waits a
            // tick, so the loop never spins (review 1, B1)
            Some(t) if t <= now => {
                pending = Some(false);
                if sent {
                    Duration::ZERO
                } else {
                    world.tick
                }
            }
            Some(t) => world.tick.min(Duration::from_secs((t - now) as u64)),
            None => world.tick,
        };
        match rx.recv_timeout(wait) {
            Ok(Cmd::Disks) => {
                files::log(world.data, "a disk came or went");
                (world.settle)();
                pending = Some(false);
                // a mount brings several events: one look for all of them
                loop {
                    match rx.try_recv() {
                        Ok(Cmd::Disks) => {}
                        Ok(Cmd::SendNow) => pending = Some(true),
                        Ok(Cmd::Quit) => return,
                        Ok(Cmd::Wake) => {}
                        Err(_) => break,
                    }
                }
            }
            Ok(Cmd::SendNow) => pending = Some(true),
            Ok(Cmd::Quit) | Err(RecvTimeoutError::Disconnected) => return,
            Ok(Cmd::Wake) => {}
            Err(RecvTimeoutError::Timeout) => {}
        }
    }
}

struct State {
    shown: Option<Shown>,
    /// Per volume: when to send again
    retry_at: HashMap<PathBuf, i64>,
    stamp: (Option<std::time::SystemTime>, Option<std::time::SystemTime>),
    /// The volumes whose log the system refused the last time it was read
    denied: std::collections::HashSet<PathBuf>,
}

/// Show what changed: the settings, the last result (a run from the window
/// writes it too), whether an iPod is there
fn refresh(world: &World, st: &mut State, ipod: Option<bool>, tell: &dyn Fn(Update)) {
    let stamp = (files::last_send_stamp(world.data), files::lb_last_send_stamp(world.data));
    let mut next = st.shown.clone().unwrap_or(Shown {
        sending: false,
        ipod: false,
        last: None,
        settings: Settings::default(),
        denied: false,
    });
    next.settings = files::settings(world.data);
    // the privacy settings' refusal is a Mac's to tell; elsewhere a refused
    // read is as any other, tried again
    next.denied = cfg!(target_os = "macos") && !st.denied.is_empty();
    if st.shown.is_none() || stamp != st.stamp {
        let lf_last = next.settings.enabled.then(|| files::last_send(world.data)).flatten();
        let lb_last = next.settings.listenbrainz_enabled.then(|| files::lb_last_send(world.data)).flatten();
        next.last = match (lf_last, lb_last) {
            (Some(a), Some(b)) => Some(if b.at > a.at { b } else { a }),
            (Some(a), None) => Some(a),
            (None, Some(b)) => Some(b),
            (None, None) => files::last_send(world.data).or_else(|| files::lb_last_send(world.data)),
        };
        st.stamp = stamp;
    }
    if let Some(i) = ipod {
        next.ipod = i;
    }
    if st.shown.as_ref() != Some(&next) {
        st.shown = Some(next.clone());
        tell(Update::Show(next));
    }
}

/// Look at the connected iPods and send what is due. `forced`: Send Now,
/// which sends every connected iPod's log at once. Whether it sent.
fn pass(world: &World, st: &mut State, forced: bool, tell: &dyn Fn(Update)) -> bool {
    let mut sent_any = false;
    // Send Now shows that it works from the first moment
    if forced {
        set_sending(world, st, true, tell);
    }
    let ipods = (world.scan)();
    let now = (world.clock)();
    let names: Vec<&str> = ipods.iter().map(|i| i.name.as_str()).collect();
    files::log(world.data, &format!("{} RockWheel iPod(s) {names:?}{}", ipods.len(), if forced { ", Send Now" } else { "" }));
    if forced && ipods.is_empty() {
        // unplugged since the menu opened
        tell(Update::Answer(texts(world).get("noIpod")));
    }
    // forget the iPods that went away
    st.retry_at.retain(|v, _| ipods.iter().any(|i| &i.volume == v));
    st.denied.retain(|v| ipods.iter().any(|i| &i.volume == v));
    refresh(world, st, Some(!ipods.is_empty()), tell);
    for ipod in &ipods {
        let due = st.retry_at.get(&ipod.volume).is_none_or(|t| *t <= now);
        if !(forced || due) {
            continue;
        }
        let plays = (world.plays)(ipod);
        if let Plays::Unreadable { error, denied } = &plays {
            // read again later, as a retry would: nothing is parked on a
            // passing read error (review r2, R2-4)
            files::log(world.data, &format!("{}'s log couldn't be read just now: {error}", ipod.name));
            st.retry_at.insert(ipod.volume.clone(), now + RETRY_SECS);
            if *denied {
                st.denied.insert(ipod.volume.clone());
            } else {
                st.denied.remove(&ipod.volume);
            }
            refresh(world, st, None, tell);
            if forced {
                let advice = *denied && cfg!(target_os = "macos");
                tell(Update::Answer(texts(world).get(if advice { crate::texts::not_allowed_key() } else { "unreadable" })));
            }
            continue;
        }
        if st.denied.remove(&ipod.volume) {
            refresh(world, st, None, tell);
        }
        if plays == Plays::None {
            // nothing to send until it is connected again: a retry that
            // finds the log emptied by another run doesn't come back
            st.retry_at.insert(ipod.volume.clone(), i64::MAX);
            if forced {
                // Send Now always answers: here, that nothing waits
                files::log(world.data, &format!("Send Now: nothing new in {}'s log", ipod.name));
                let l = LastSend { at: (world.clock)(), ipod: ipod.name.clone(), nothing_new: true, ..LastSend::default() };
                let cur = files::settings(world.data);
                if cur.enabled || !cur.listenbrainz_enabled {
                    let _ = files::save_last_send(world.data, &l);
                }
                if cur.listenbrainz_enabled {
                    let _ = files::save_lb_last_send(world.data, &l);
                }
                notify(world, &l, true, tell);
                refresh(world, st, None, tell);
            }
            continue;
        }
        set_sending(world, st, true, tell);
        let sent = (world.send)(ipod);
        sent_any = true;
        set_sending(world, st, false, tell);
        match sent {
            Sent::Busy => {
                files::log(world.data, "the data folder is busy: again in a minute");
                st.retry_at.insert(ipod.volume.clone(), now + BUSY_SECS);
                if forced {
                    tell(Update::Answer(texts(world).get("busy")));
                }
            }
            Sent::Done(l) => {
                files::log(
                    world.data,
                    &format!(
                        "sent {}: {} accepted, {} waiting, {} too old, {} far ahead, trouble {:?} {}",
                        l.ipod, l.accepted, l.waiting, l.too_old, l.ahead.len(), l.trouble, l.detail
                    ),
                );
                if l.again {
                    st.retry_at.insert(ipod.volume.clone(), (world.clock)() + RETRY_SECS);
                } else {
                    // nothing to send until it is connected again
                    st.retry_at.insert(ipod.volume.clone(), i64::MAX);
                }
                let cur = files::settings(world.data);
                if cur.enabled && files::last_send(world.data).is_none() {
                    let _ = files::save_last_send(world.data, &l);
                }
                if cur.listenbrainz_enabled && files::lb_last_send(world.data).is_none() {
                    let _ = files::save_lb_last_send(world.data, &l);
                }
                notify(world, &l, forced, tell);
                refresh(world, st, None, tell);
            }
        }
    }
    if forced {
        set_sending(world, st, false, tell);
    }
    sent_any
}

/// The sending state in the menu, and in the shared files for the window
fn set_sending(world: &World, st: &mut State, on: bool, tell: &dyn Fn(Update)) {
    let _ = files::set_sending(world.data, on);
    if let Some(s) = st.shown.as_mut() {
        if s.sending != on {
            s.sending = on;
            tell(Update::Show(s.clone()));
        }
    }
}

fn texts(world: &World) -> crate::texts::Texts {
    crate::texts::Texts::new(&files::settings(world.data))
}

/// After an automatic send, a notification when the settings want them.
/// Send Now always answers, whatever the settings: the menu closes when it
/// is chosen, so its first line isn't seen.
fn notify(world: &World, l: &LastSend, forced: bool, tell: &dyn Fn(Update)) {
    let s = files::settings(world.data);
    let t = crate::texts::Texts::new(&s);
    let text = if l.trouble == Some(Trouble::SignInAgain) {
        Some(t.get("notifySignIn"))
    } else if l.accepted > 0 {
        Some(t.format("notifySent", &[("n", l.accepted.into())]))
    } else if l.nothing_new {
        Some(t.get("notifyAllSent"))
    } else if forced {
        // the trouble, or "nothing new to send", as the menu says it
        Some(t.status(false, false, Some(l), &|at| (world.when)(at, t.tag())))
    } else {
        None
    };
    match text {
        Some(text) if forced => tell(Update::Answer(text)),
        Some(text) if s.notify => tell(Update::Notify(text)),
        _ => {}
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::files::tests::scratch;
    use std::cell::{Cell, RefCell};
    use std::sync::mpsc::channel;

    fn ipod(v: &str) -> Ipod {
        Ipod { volume: PathBuf::from(v), name: "Sergei's iPod".into(), device: DeviceId("serial:X".into()) }
    }

    struct Fake {
        clock: Cell<i64>,
        ipods: RefCell<Vec<Ipod>>,
        sends: RefCell<Vec<PathBuf>>,
        answers: RefCell<Vec<Sent>>,
        plays: Cell<bool>,
        scans: Cell<usize>,
        /// After a send: the log is emptied by another run
        empties_after_send: Cell<bool>,
        /// The log can't be read
        unreadable: Cell<bool>,
        /// ... as the system refuses it
        denied: Cell<bool>,
        /// The next this many reads of the log fail
        unreadable_reads: Cell<usize>,
    }

    impl Fake {
        fn new() -> Fake {
            Fake {
                clock: Cell::new(1_800_000_000),
                ipods: RefCell::new(vec![]),
                sends: RefCell::new(vec![]),
                answers: RefCell::new(vec![]),
                plays: Cell::new(true),
                scans: Cell::new(0),
                empties_after_send: Cell::new(false),
                unreadable: Cell::new(false),
                denied: Cell::new(false),
                unreadable_reads: Cell::new(0),
            }
        }
    }

    fn me() -> files::Helper {
        files::Helper { exe: "/test/rw-lastfm-agent".into(), version: "0".into(), api: true, build: "t".into() }
    }

    fn done(accepted: usize, again: bool) -> Sent {
        Sent::Done(LastSend { at: 1, accepted, again, ..LastSend::default() })
    }

    /// Runs the loop over `cmds` (None: a tick), then Quit, one command
    /// queued per turn of the loop, so a disk event's drain finds nothing
    /// more and the pass after it runs; nothing depends on wall time; the
    /// clock moves `step` seconds per reading. Returns what it told.
    fn drive(f: &Fake, data: &Path, cmds: Vec<Option<Cmd>>, step: i64) -> Vec<Update> {
        let (tx, rx) = channel();
        let feed = RefCell::new(cmds.into_iter().map(|c| c.unwrap_or(Cmd::Wake)).chain(std::iter::once(Cmd::Quit)));
        let turn = || {
            if let Some(c) = feed.borrow_mut().next() {
                tx.send(c).unwrap();
            }
        };
        let told = RefCell::new(Vec::new());
        let scan = || {
            f.scans.set(f.scans.get() + 1);
            f.ipods.borrow().clone()
        };
        let has = |_: &Ipod| {
            let unreadable = || Plays::Unreadable {
                error: if f.denied.get() { "Operation not permitted (os error 1)" } else { "Input/output error (os error 5)" }.into(),
                denied: f.denied.get(),
            };
            if f.unreadable_reads.get() > 0 {
                f.unreadable_reads.set(f.unreadable_reads.get() - 1);
                return unreadable();
            }
            if f.unreadable.get() {
                unreadable()
            } else if f.plays.get() {
                Plays::Some
            } else {
                Plays::None
            }
        };
        let send = |i: &Ipod| {
            f.sends.borrow_mut().push(i.volume.clone());
            if f.empties_after_send.get() {
                f.plays.set(false);
            }
            let mut a = f.answers.borrow_mut();
            if a.is_empty() { done(0, false) } else { a.remove(0) }
        };
        let clock = || f.clock.get();
        let settle = || {};
        let when = |_: i64, _: &str| crate::texts::When { day: crate::texts::Day::Today, time: "15:40".into(), date: String::new() };
        let world = World {
            data,
            scan: &scan,
            plays: &has,
            send: &send,
            clock: &clock,
            settle: &settle,
            tick: Duration::from_millis(1),
            when: &when,
            me: &me(),
            turn: &turn,
        };
        let tell = |u: Update| {
            told.borrow_mut().push(u);
        };
        // the clock moves with the loop's own readings of it
        let tick_clock = || {
            f.clock.set(f.clock.get() + step);
            f.clock.get()
        };
        let world = World { clock: &tick_clock, ..world };
        run(&world, &rx, &tell);
        told.into_inner()
    }

    fn enabled(name: &str) -> PathBuf {
        let d = scratch(name);
        files::save_settings(&d, &Settings { enabled: true, ..Settings::default() }).unwrap();
        d
    }

    #[test]
    fn sends_a_connected_ipod_once() {
        let d = enabled("once");
        let f = Fake::new();
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        f.answers.borrow_mut().push(done(12, false));
        let told = drive(&f, &d, vec![Some(Cmd::Disks), Some(Cmd::Disks), None], 1);
        assert_eq!(f.sends.borrow().len(), 1, "mount events after the send don't send again");
        assert_eq!(files::last_send(&d).unwrap().accepted, 12);
        assert!(told.iter().any(|u| matches!(u, Update::Notify(t) if t == "Sent 12 plays to Last.fm")), "{told:?}");
        assert!(told.iter().any(|u| matches!(u, Update::Show(s) if s.sending)));
        let last_shown = told.iter().rev().find_map(|u| match u { Update::Show(s) => Some(s.clone()), _ => None }).unwrap();
        assert!(!last_shown.sending && last_shown.ipod);
    }

    #[test]
    fn send_now_sends_again() {
        let d = enabled("now");
        let f = Fake::new();
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        drive(&f, &d, vec![Some(Cmd::SendNow), None], 1);
        assert_eq!(f.sends.borrow().len(), 2, "the first look, then Send Now");
    }

    #[test]
    fn an_empty_log_is_not_sent() {
        let d = enabled("empty");
        let f = Fake::new();
        f.plays.set(false);
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        let told = drive(&f, &d, vec![Some(Cmd::Disks)], 1);
        assert!(f.sends.borrow().is_empty());
        assert_eq!(files::last_send(&d), None, "a mount with nothing new leaves the last result as it was");
        assert!(!told.iter().any(|u| matches!(u, Update::Notify(_))));
    }

    /// The owner's r2 ask: Send Now with nothing new says so, in the menu
    /// and in a notification, and shows the sending state while it looks
    #[test]
    fn send_now_with_nothing_new_says_so() {
        let d = enabled("nothing-new");
        let f = Fake::new();
        f.plays.set(false);
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        let told = drive(&f, &d, vec![Some(Cmd::SendNow)], 1);
        assert!(f.sends.borrow().is_empty(), "nothing goes to Last.fm");
        let l = files::last_send(&d).expect("the check is the last result");
        assert!(l.nothing_new && l.at > 0 && l.accepted == 0 && l.ok(), "{l:?}");
        assert!(
            told.iter().any(|u| matches!(u, Update::Answer(t) if t == "No new plays: everything is already sent to Last.fm")),
            "{told:?}"
        );
        let shown: Vec<&Shown> = told.iter().filter_map(|u| match u { Update::Show(s) => Some(s), _ => None }).collect();
        assert!(shown.iter().any(|s| s.sending), "the sending state while it looks");
        let last = shown.last().unwrap();
        assert!(!last.sending && last.last.as_ref().is_some_and(|l| l.nothing_new));
        assert!(!files::sending(&d), "the window's marker is gone afterwards");
        let t = crate::texts::Texts::new(&last.settings);
        let when = |_: i64| crate::texts::When { day: crate::texts::Day::Today, time: "15:40".into(), date: String::new() };
        assert_eq!(t.status(false, false, last.last.as_ref(), &when), "No new plays: everything is already sent (checked today at 15:40)");
    }

    /// Send Now that sent nothing for another reason tells what the menu says
    #[test]
    fn send_now_tells_a_trouble_too() {
        let d = enabled("now-trouble");
        let f = Fake::new();
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        f.answers.borrow_mut().push(done(0, false));
        f.answers.borrow_mut().push(Sent::Done(LastSend { at: 1, trouble: Some(Trouble::Network), ..LastSend::default() }));
        let told = drive(&f, &d, vec![Some(Cmd::SendNow)], 1);
        let answers: Vec<&String> = told.iter().filter_map(|u| match u { Update::Answer(t) => Some(t), _ => None }).collect();
        // the first look tells nothing (nothing came of it); Send Now's does
        assert_eq!(answers, ["Couldn’t reach Last.fm: trying again later"], "{told:?}");
        assert!(!told.iter().any(|u| matches!(u, Update::Notify(_))));
    }

    /// Send Now answers with notifications turned off too, and when another
    /// run has the folder
    #[test]
    fn send_now_answers_whatever_the_settings() {
        let d = scratch("now-quiet");
        files::save_settings(&d, &Settings { enabled: true, notify: false, ..Settings::default() }).unwrap();
        let f = Fake::new();
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        f.answers.borrow_mut().push(done(0, false));
        f.answers.borrow_mut().push(done(4, false));
        f.answers.borrow_mut().push(Sent::Busy);
        let told = drive(&f, &d, vec![Some(Cmd::SendNow), Some(Cmd::SendNow)], 1);
        let answers: Vec<&String> = told.iter().filter_map(|u| match u { Update::Answer(t) => Some(t), _ => None }).collect();
        assert_eq!(answers, ["Sent 4 plays to Last.fm", "RockWheel is busy with the iPod: try again in a minute"], "{told:?}");
        assert!(!told.iter().any(|u| matches!(u, Update::Notify(_))), "automatic sends stay quiet");
    }

    #[test]
    fn send_now_without_an_ipod_says_so() {
        let d = enabled("now-none");
        let f = Fake::new();
        let told = drive(&f, &d, vec![Some(Cmd::SendNow)], 1);
        assert!(told.iter().any(|u| matches!(u, Update::Answer(t) if t == "No RockWheel iPod is connected")), "{told:?}");
    }

    #[test]
    fn unanswered_plays_are_sent_again_later() {
        let d = enabled("retry");
        let f = Fake::new();
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        f.answers.borrow_mut().push(done(3, true));
        // each tick moves the clock 5 minutes: the retry comes two ticks on
        drive(&f, &d, vec![None, None, None, None], 300);
        assert_eq!(f.sends.borrow().len(), 2, "{:?}", f.sends.borrow());
    }

    #[test]
    fn a_busy_folder_is_tried_again_soon() {
        let d = enabled("busy");
        let f = Fake::new();
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        f.answers.borrow_mut().push(Sent::Busy);
        drive(&f, &d, vec![None, None, None], 40);
        assert_eq!(f.sends.borrow().len(), 2);
        assert_eq!(files::last_send(&d).unwrap().accepted, 0);
    }

    #[test]
    fn turning_sending_off_ends_the_helper() {
        let d = scratch("off");
        let f = Fake::new();
        let told = drive(&f, &d, vec![], 1);
        assert_eq!(told, vec![Update::Quit]);
    }

    #[test]
    fn no_notification_when_turned_off() {
        let d = scratch("quiet");
        files::save_settings(&d, &Settings { enabled: true, notify: false, ..Settings::default() }).unwrap();
        let f = Fake::new();
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        f.answers.borrow_mut().push(done(5, false));
        let told = drive(&f, &d, vec![None], 1);
        assert!(!told.iter().any(|u| matches!(u, Update::Notify(_))));
    }

    /// Review 1, B1 (probe P1): a retry falls due after another run emptied
    /// the log; the loop looks once and waits, it doesn't spin
    #[test]
    fn a_due_retry_with_an_emptied_log_does_not_spin() {
        let d = enabled("no-spin");
        let f = Fake::new();
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        f.answers.borrow_mut().push(done(3, true));
        f.empties_after_send.set(true);
        // the clock moves 5 minutes per reading: the retry falls due at once;
        // then it stays parked over 40 more turns
        drive(&f, &d, vec![None; 40], 300);
        assert_eq!(f.sends.borrow().len(), 1);
        assert!(f.scans.get() <= 3, "{} scans: the iPod is parked, not looked at every turn", f.scans.get());
    }

    /// Review r2, R2-4: a log that can't be read for a moment keeps the
    /// retry, and is sent once it reads again
    #[test]
    fn an_unreadable_log_is_tried_again_later() {
        let d = enabled("unreadable");
        let f = Fake::new();
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        f.unreadable.set(true);
        let told = drive(&f, &d, vec![Some(Cmd::SendNow)], 1);
        assert!(f.sends.borrow().is_empty());
        assert!(told.iter().any(|u| matches!(u, Update::Answer(t) if t == "The iPod’s log couldn’t be read: try again in a moment")), "{told:?}");
    }

    /// The owner's run of r4: a log the system refuses (a new build not yet
    /// allowed removable volumes) is logged with the system's words; on a
    /// Mac the menu says where to allow it, until the log reads again
    #[test]
    fn a_refused_log_says_where_to_allow_it() {
        let d = enabled("refused");
        let f = Fake::new();
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        f.unreadable.set(true);
        f.denied.set(true);
        let told = drive(&f, &d, vec![Some(Cmd::SendNow)], 1);
        assert!(f.sends.borrow().is_empty());
        let log = std::fs::read_to_string(d.join("agent.log")).unwrap();
        assert!(log.contains("'s log couldn't be read just now: Operation not permitted (os error 1)"), "{log}");
        let shown_denied = told.iter().any(|u| matches!(u, Update::Show(s) if s.denied));
        // System Settings' pane or System Preferences', as this macOS has it
        let advised = told.iter().any(|u| matches!(u, Update::Answer(t) if t.contains("Files and Folders › RockWheel Last.fm › Removable Volumes")));
        assert_eq!(shown_denied, cfg!(target_os = "macos"), "{told:?}");
        assert_eq!(advised, cfg!(target_os = "macos"), "{told:?}");
        // allowed: the log reads again, and the line goes
        f.unreadable.set(false);
        f.denied.set(false);
        let told = drive(&f, &d, vec![Some(Cmd::SendNow)], 1);
        assert!(!f.sends.borrow().is_empty(), "sent once it reads");
        assert!(!told.iter().any(|u| matches!(u, Update::Show(s) if s.denied)), "{told:?}");
    }

    /// Review r3, R3-T1 (probe R3-P6): in one run, the first read of the log
    /// fails, then it reads again: the 10-minute retry sends it. Parking an
    /// unreadable log like an empty one would send nothing here.
    #[test]
    fn an_unreadable_log_is_sent_by_the_retry_in_the_same_run() {
        let d = enabled("unreadable-retry");
        let f = Fake::new();
        f.ipods.borrow_mut().push(ipod("/Volumes/IPOD"));
        f.unreadable_reads.set(1);
        // 5 minutes per reading of the clock: the retry falls due on its own
        drive(&f, &d, vec![None; 10], 300);
        assert_eq!(f.sends.borrow().len(), 1, "sent once the log read again");
    }

    fn report() -> Report {
        Report {
            log_found: true,
            plays: 3,
            accepted: 2,
            clock_ahead: true,
            clock_ahead_plays: vec![rw_lastfm::send::Preview { line_no: 3, artist: "A".into(), title: "T".into(), utc: 2_000_000_000 }],
            ..Report::default()
        }
    }

    /// Review 1, B2: after Set Them Aside none of the plays waits any more
    #[test]
    fn set_aside_plays_are_not_listed_as_waiting() {
        let r = Report { discarded: 1, log_emptied: true, ..report() };
        assert!(summary(&r, "iPod", 1, true).ahead.is_empty());
        assert_eq!(summary(&report(), "iPod", 1, false).ahead.len(), 1);
    }

    /// Review 1, L1: no 10-minute retries for what a retry can't settle
    #[test]
    fn stops_a_retry_cannot_fix_wait_for_the_next_connection() {
        let stopped = |stop: Stop| Report { unsent: 5, stop: Some(stop), ..Report::default() };
        assert!(!summary(&stopped(Stop::SignInAgain("9".into())), "iPod", 1, false).again);
        assert!(!summary(&stopped(Stop::DailyLimit), "iPod", 1, false).again);
        assert!(!summary(&stopped(Stop::Refused("6".into())), "iPod", 1, false).again);
        assert!(summary(&stopped(Stop::Network("down".into())), "iPod", 1, false).again);
        assert!(summary(&Report { uncertain: 1, ..Report::default() }, "iPod", 1, false).again);
        assert!(summary(&Report { unsent: 1, ..Report::default() }, "iPod", 1, false).again);
    }

    /// Review 1, L10: plays that went from a log that couldn't be emptied
    #[test]
    fn a_kept_log_is_told() {
        let r = Report { log_kept: Some("read-only volume".into()), ..report() };
        assert_eq!(summary(&r, "iPod", 1, false).log_kept.as_deref(), Some("read-only volume"));
        let fine = Report { log_emptied: true, ..report() };
        assert_eq!(summary(&fine, "iPod", 1, false).log_kept, None);
    }

    #[test]
    fn a_log_s_plays() {
        let d = scratch("plays");
        assert_eq!(plays_in(&d), Plays::None, "no log");
        std::fs::create_dir_all(d.join(LOG_NAME)).unwrap();
        assert!(matches!(plays_in(&d), Plays::Unreadable { denied: false, .. }), "a log that can't be read");
        std::fs::remove_dir(d.join(LOG_NAME)).unwrap();
        assert!(!has_plays(&d));
        std::fs::write(d.join(LOG_NAME), "#AUDIOSCROBBLER/1.1\n#TZ/UNKNOWN\n#CLIENT/Rockbox ipodvideo $Revision$\n").unwrap();
        assert!(!has_plays(&d));
        std::fs::write(d.join(LOG_NAME), "#AUDIOSCROBBLER/1.1\nA\tB\tC\t1\t200\tS\t1700000000\t\n").unwrap();
        assert!(!has_plays(&d), "a skip isn't sent");
        std::fs::write(d.join(LOG_NAME), "#AUDIOSCROBBLER/1.1\nA\tB\tC\t1\t200\tL\t1700000000\t\n").unwrap();
        assert!(has_plays(&d));
        // review 1, L2: as rw-lastfm reads the log
        std::fs::write(d.join(LOG_NAME), "#AUDIOSCROBBLER/1.1\n#1 Hits\tB\tC\t1\t200\tL\t1700000000\t\n").unwrap();
        assert!(has_plays(&d), "an artist starting with #");
        std::fs::write(d.join(LOG_NAME), "#AUDIOSCROBBLER/1.1\nA\tL\tL\t1\t200\tS\t1700000000\t\n").unwrap();
        assert!(!has_plays(&d), "a skip titled L");
    }
}
