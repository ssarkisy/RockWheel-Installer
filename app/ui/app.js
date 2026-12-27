// The window: the main screen (the iPod's state, polled; the latest release,
// when the window opens and by Try Again; Check iPod), the Options column (the
// extra games for the next run, playlist folders, the iPod's covers and Make Covers for its
// sideloaded songs, Install from a Folder…), and an install or update told by
// the backend's "install" events:
// progress, done, an error with its report, or the Full Disk Access screen.
// Every text comes from the language's catalog (i18n.js), as S.
"use strict";

let S = I18N.strings(I18N.SOURCE);
const $ = (id) => document.getElementById(id);
const invoke = (cmd, args) => window.__TAURI__.core.invoke(cmd, args);
const listen = (name, f) => window.__TAURI__.event.listen(name, f);
const POLL_MS = 3000;

let latest = null; // the Latest the backend returned
let latestState = "checking"; // then "ok" or "error"
let latestError = null; // why there is none: release.rs's Failed, or words
let platform = "mac";
let busy = false; // Check iPod is reading
let lastKey = "";
let view = null; // the last StateView
let note = ""; // a one-time line under the versions, by its key ("cancelledNote")

// The Options column's games, the switch and the list's ticks, for the iPod
// they were set for: kept in the window until a run takes them to the iPod,
// or another iPod is connected
let games = null; // { key, on, ticked: Set of the games' plugin names }
let bringing = false; // playlist folders are being read and written
// Make Covers is making the sideloaded songs' covers: its last progress,
// and whether Stop was asked
let covering = null; // { progress, stopping }
let coversAnswer = null; // the last run's end, for a change of language
// The Covers card's reading of the iPod shown: { key, state } (state null:
// not read whole); whether one is under way, with a fresh one asked after
// it; and a fresh one asked while none could start
let coversSeen = null;
let coversReading = false;
let coversAgain = false;
let coversFresh = false;
let ejecting = false; // the iPod is being ejected: nothing polls or writes
let appUpdate = null; // { version }: a newer app, from the launch's check
let appUpdating = null; // the app's update under way: { pct }, or "installing"
let appUpdateNote = ""; // why the update didn't go: busy, moveFirst or failed
let appUpdateError = ""; // the updater's own words for it, under Details
let ejectNote = null; // { key, text }: a refused eject's words, for that iPod
let ejected = null; // the last eject worked ("rockwheel", "plain"): said until an iPod shows again
let ejectAsked = false; // Eject's refresh before it ejects

// the run in progress or just ended
let run = null; // { tag, folder, games, version, finishing, checkOnly, fromFolder, erase }
// the conversion screen's iPod (a Mac-formatted one, on a Mac): the disk and
// size it shows, and the release it would install
let erasing = null; // { disk, bytes, id, tag }
let lastFailure = null;
let fdaRun = null; // the run the Full Disk Access screen came from, for Try Again

const per = (table) => (typeof table === "string" ? table : table[platform] || table.mac);
// The system's: Linux has the Windows layout and switches, its own words
// where the catalogs give them, and no Last.fm helper or playlist folders yet
function setPlatform(p) {
  if (!p || p === platform) return;
  platform = p;
  document.body.classList.toggle("windows", platform !== "mac");
  document.body.classList.toggle("linux", platform === "linux");
  renderOptions();
}
// a message, or a per-system one, with its arguments when it takes some
const val = (x, arg) => {
  const v = typeof x === "function" ? x : per(x);
  return typeof v === "function" ? v(arg) : v;
};
// A size in GB, one decimal below 100, in the language's digits
function gb(b) {
  if (b == null) return null;
  const digits = b >= 100e9 ? 0 : 1;
  const n = I18N.number(b / 1e9, I18N.current, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  // isolated (U+2068…U+2069), so that "30.0 GB" stays one piece inside a
  // right-to-left sentence
  return `\u2068${S.gb(n)}\u2069`;
}
const mb = (b) => Math.round(b / 1e6);
const hex = (n) => (n == null ? "?" : "0x" + n.toString(16));

function dateText(iso) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat(I18N.current, { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
  } catch {
    return "";
  }
}

function show(id, on) {
  $(id).hidden = !on;
}

function setText(id, text) {
  $(id).textContent = text || "";
}

function screen(name) {
  for (const s of ["main", "run", "done", "error", "fda", "erase", "dfu", "remove"]) show(`screen-${s}`, s === name);
  // the Options column stays: what waits for a run follows it
  renderOptions();
  renderListenbrainz();
  if (!$("ahead").hidden) renderAhead();
  markOverflow();
}

// A line above a screen's bottom part while its content is taller than the
// window and scrolls under it
function markOverflow() {
  if (!document.querySelectorAll) return;
  requestAnimationFrame(() => {
    for (const sc of document.querySelectorAll(".body > .scroll")) {
      const bottom = sc.parentElement.querySelector(":scope > .bottom");
      if (bottom) bottom.classList.toggle("over", sc.scrollHeight > sc.clientHeight + 1);
    }
  });
}

// ---------------------------------------------------------------- main screen

// A test build's release address (the test-release-source feature), for
// its yellow line; null in a real build
let testBase = null;

// The test build's line says where its releases come from, and that its
// server doesn't answer when it doesn't; English, for testing only
function testBanner() {
  if (!testBase) return;
  setText(
    "test-banner",
    latestState === "error" ? `Test build: the release server at ${testBase} doesn’t answer` : `Test build: releases from ${testBase}, not GitHub`
  );
  show("test-banner", true);
}

function renderLatest() {
  testBanner();
  const v = latest && latest.release;
  const known = latestState === "ok" && !!v;
  setText("ver-latest", known ? v.version || v.tag : latestState === "error" ? S.latestOffline : S.latestChecking);
  // a version reads left to right in Arabic and Hebrew; "Checking…" doesn't
  $("ver-latest").classList.toggle("code", known);
  setText("ver-latest-date", known ? dateText(v.published_at) : "");
}

// The drawings (index.html's symbols), with their size in px
const PICS = {
  video: [36, 60],
  photo: [36, 60],
  classic: [36, 60]
};
// getmodel's number (Check iPod) and rockbox-info.txt's Target, to a drawing.
// The owner chose three: the Photo/Color, the Video and the classic (Rockbox's
// ipod6g). The 4G, 3G and 1G/2G take the Photo's (the same body and 2-inch
// screen); the mini and the nanos take the Video's, the neutral one.
const BY_NUMBER = { 0x01: "photo", 0x02: "photo", 0x50: "photo", 0x60: "photo", 0xb0: "video", 0x40: "video", 0x70: "video", 0xc0: "video", 0x100: "video" };
const BY_TARGET = {
  ipod1g2g: "photo", ipod3g: "photo", ipod4g: "photo", ipod4gray: "photo", ipodcolor: "photo",
  ipodvideo: "video", ipodmini1g: "video", ipodmini2g: "video", ipodnano1g: "video", ipodnano2g: "video", ipodnano3g: "video", ipodnano4g: "video",
  ipod6g: "classic",
};
let checkedModel = null; // { disk, number } from the last Check iPod of this iPod
// A table's own entry for a key from the iPod or the disk, never one an
// object inherits ("constructor", "__proto__"). Object.hasOwn would need
// Safari 15.4, and macOS 11's WebKit can be older.
const own = (table, key) => (key != null && Object.prototype.hasOwnProperty.call(table, key) ? table[key] : undefined);

// What the window knows of the model: Check iPod's answer for this disk,
// else the iPod's SysInfoExtended, else the model RockWheel takes it for
// (its firmware's target, SysInfo), else another player's target on the
// volume; the Video by default
function modelPic(st) {
  if (st && st.ipod && checkedModel && checkedModel.disk === st.ipod.disk && own(BY_NUMBER, checkedModel.number)) {
    return own(BY_NUMBER, checkedModel.number);
  }
  if (st && st.ipod && view && view.state === st && own(PICS, view.model)) return view.model;
  if (st && st.ipod && view && view.state === st && own(PICS, view.ipod_model)) return view.ipod_model;
  if (st && st.installed && st.installed.kind === "other_model" && own(BY_TARGET, st.installed.target)) return own(BY_TARGET, st.installed.target);
  return "video";
}

function devicePic(key, id = "device-pic") {
  const svg = $(id).querySelector("svg");
  const pic = own(PICS, key) ? key : "video";
  const [w, h] = PICS[pic];
  svg.setAttribute("width", w);
  svg.setAttribute("height", h);
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.querySelector("use").setAttribute("href", `#ipod-${pic}`);
}

function deviceCard(ipod) {
  $("device").classList.toggle("absent", !ipod);
  show("eject", !!ipod);
  $("eject").disabled = !canEject();
  devicePic(modelPic(view && view.state));
  show("dot", !!ipod);
  // a name from the iPod keeps its own direction; the catalog's take the window's
  $("device-name").dir = "";
  if (!ipod) {
    setText("device-name", S.noDevice);
    setText("device-meta", "");
    return;
  }
  // the name Finder or iTunes gave it, else its volume's, else "iPod"
  const named = (view && view.state && view.state.ipod === ipod && view.name) || ipod.volume_name;
  $("device-name").dir = named ? "auto" : "";
  setText("device-name", named || S.deviceName);
  setText("device-meta", metaOf(ipod));
}

// The card's second line: the disk's size, and its free space
function metaOf(ipod) {
  const size = gb(ipod.disk_bytes);
  return size ? S.deviceMeta(size, gb(ipod.free_bytes)) : "";
}

function message(head, text) {
  show("message", !!head);
  setText("message-head", head);
  setText("message-text", text);
}

// [value, kind, small, a code (a version), not words]
function versionCell(v, kindText) {
  if (v && v.kind === "development") return [v.raw, S.kindDev, true, true];
  return [v ? v.version : S.versionUnknown, kindText, false, !!v];
}

function installedCell(installed) {
  switch (installed.kind) {
    case "stock_only":
      return [S.noRockWheel, S.kindStock, false, false];
    case "rockwheel":
      return versionCell(installed.version, S.kindRockWheel);
    case "rockbox":
      return versionCell(installed.version, S.kindRockbox);
    case "unfinished": {
      const [v, , small, code] = versionCell(installed.version, "");
      return [installed.version ? v : S.versionUnknown, S.kindUnfinished, small, code];
    }
    case "other_model":
      return ["—", S.kindOther(installed.target), false, true];
    default:
      return ["?", "", false, true];
  }
}

// The latest release's firmware for this iPod's model (rockbox.zip for the
// Video, rockbox-ipodcolor.zip for the photo), if it has one
function releaseAsset() {
  const rel = latest && latest.release;
  const name = (view && view.firmware_zip) || "rockbox.zip";
  return rel && Array.isArray(rel.assets) ? rel.assets.find((a) => a && a.name === name) : undefined;
}

// An offer of the latest release, whose files have no firmware for this
// iPod's model (a release before 2.0 has none for the photo). A release
// that lists no files at all says nothing either way.
function noBuild(offer) {
  const rel = latest && latest.release;
  const listed = !!(rel && Array.isArray(rel.assets) && rel.assets.length > 0);
  return !!(listed && offer && ["install", "update", "up_to_date"].includes(offer.kind) && !releaseAsset());
}

function offerText(offer, installed) {
  if (installed && installed.kind === "unreadable") return per(S.cantReadText);
  if (!offer) return "";
  const o = S.offers;
  if (noBuild(offer)) return o.no_build(latest.release.version || latest.release.tag);
  switch (offer.kind) {
    case "install":
      return installed.kind === "rockbox" ? o.rockbox : o.install(offer.to);
    case "update":
      return o.update(offer.from, offer.to);
    case "up_to_date":
      return o.up_to_date(offer.version);
    case "newer":
      return o.newer(offer.version, offer.latest);
    case "development_build":
      return o.development_build;
    case "unknown_version":
      return o.unknown_version;
    case "not_supported":
      return o.not_supported;
    case "finish":
      return o.finish(offer.to);
    default:
      return "";
  }
}

// What the big button does for an offer: [label, start arguments, secondary]
function goFor(offer) {
  const tag = latest && latest.release && latest.release.tag;
  if (!offer || noBuild(offer)) return null;
  switch (offer.kind) {
    case "install":
      return tag ? [S.go.install(offer.to), { tag }, false] : null;
    case "update":
      return tag ? [S.go.update(offer.to), { tag }, false] : null;
    case "up_to_date":
      return tag ? [S.go.reinstall(offer.version), { tag }, true] : null;
    case "finish":
      // a folder's run is finished from the folder: Install from a Folder…
      return offer.tag ? [S.go.finish(offer.to), { tag: offer.tag, finishing: true }, false] : null;
    default:
      return null;
  }
}

// A Mac-formatted iPod, on a Mac, or a classic to format again on any
// system: the button that leads to the conversion, when the latest release
// is known and has RockWheel for this iPod
function eraseOffer() {
  const rel = latest && latest.release;
  if ((platform !== "mac" && !(view && view.classic)) || !rel || !rel.tag) return null;
  if (Array.isArray(rel.assets) && rel.assets.length > 0 && !releaseAsset()) return null;
  return [S.go.erase, { tag: rel.tag }, false];
}

// ---------------------------------------------------------------- the conversion

const eraseTyped = () => $("erase-word").value.trim() === "ERASE";

// The classic's actions that erase: its Mac format, or a FAT32 that isn't
// where Apple puts it
const CLASSIC_ERASES = ["convert_and_install", "reformat"];

// The iPod shown is one the conversion's screen is for
function erasable(v) {
  const st = v && v.state;
  if (!st || !st.ipod) return false;
  if (v.classic) return CLASSIC_ERASES.includes(v.classic.action);
  return st.kind === "mac_formatted" && !v.not_supported;
}

function showErase(afterFda) {
  const st = view && view.state;
  const go = eraseOffer();
  if (!erasable(view) || !go || run || busy || bringing || covering || ejecting) return;
  // its id: the ERASE holds for this iPod only, whatever its disk
  erasing = { disk: st.ipod.disk, bytes: st.ipod.disk_bytes ?? null, id: eraseId(view), tag: go[1].tag, afterFda: !!afterFda };
  $("erase-word").value = "";
  renderErase();
  screen("erase");
  $("erase-word").focus();
}

// the iPod's id for the ERASE: a classic's, or a Mac-formatted Video's
function eraseId(v) {
  return (v && ((v.classic && v.classic.id) || v.ipod_id)) || null;
}

function renderErase() {
  const st = view && view.state;
  if (!erasing || !st || !st.ipod) return;
  const E = S.erase;
  const named = (view.name || st.ipod.volume_name || "").trim();
  devicePic(modelPic(st), "erase-pic");
  $("erase-name").dir = named ? "auto" : "";
  setText("erase-name", named || S.deviceName);
  setText("erase-meta", metaOf(st.ipod));
  setText("erase-head", E.head);
  setText("erase-text", E.text(named || null));
  const model = ["photo", "classic"].includes(view.ipod_model) ? view.ipod_model : "video";
  $("erase-steps").replaceChildren(
    ...[...per(E.steps), E.stays(model)].map((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      return li;
    })
  );
  setText("erase-label", E.label);
  setText("erase-note", per(E.note));
  setText("erase-cancel", E.cancel);
  setText("erase-go", E.button);
  $("erase-go").disabled = !eraseTyped();
  markOverflow();
}

function eraseGo() {
  const e = erasing;
  if (!e || !eraseTyped()) return;
  const word = $("erase-word").value;
  erasing = null;
  $("erase-word").value = "";
  start({ tag: e.tag, erase: { disk: e.disk, bytes: e.bytes, word, id: e.id }, afterFda: e.afterFda, classic: !!(view && view.classic) });
}

// The conversion's screen again, after a failure or Full Disk Access: the
// iPod read again first, so the card shows the one connected now. After
// Full Disk Access the run may fall back to the helper (prepare.rs).
async function eraseAgain(afterFda) {
  lastFailure = null;
  screen("main");
  await refresh(true);
  if (erasable(view)) showErase(afterFda);
}

function eraseCancel() {
  erasing = null;
  $("erase-word").value = "";
  screen("main");
  if (view) render(view);
}

// A classic whose run can't simply copy files: what the main screen says
// instead of the versions ([head, text]), or null
function classicMessage(v) {
  const c = v.classic;
  if (!c || !v.state.ipod) return null;
  switch (c.action) {
    case "convert_and_install":
      return [per(S.macHead), own(S.classicMacText, platform) || per(S.macText)];
    case "reformat":
      return c.layout === "unfinished" ? [S.unfinishedHead, S.unfinishedText] : [S.misplacedHead, S.misplacedText];
    case "needs_disk_mode":
      return [S.diskModeHead, S.diskModeText];
    // mounted where RockWheel can't use it: not a missing volume (C7 amendment 17)
    case "unreadable":
      return [S.errors.unreadable.head, per(c.remount ? S.classicRemountText : S.cantReadText)];
    case "refuse":
      return c.layout === "other" ? [S.errors.convert_refused.head, S.errors.convert_refused.text] : [S.noVolumeHead, per(S.noVolumeText)];
    default:
      return null;
  }
}

// A classic whose music volume a run can mount again as this user (C7
// amendment 15): it starts, mounts it again, then does what the volume holds
function remountGo(v) {
  const c = v.classic;
  const rel = latest && latest.release;
  if (!c || c.action !== "unreadable" || !c.remount || !rel || !rel.tag) return null;
  if (Array.isArray(rel.assets) && rel.assets.length > 0 && !releaseAsset()) return null;
  // the run then installs or updates, by what the volume holds
  return [S.go.remount, { tag: rel.tag }, false];
}

// The iPod's next step starts from the latest release, and none is known: the
// main button asks for it again, and the line under the message says why
function awaitsRelease(v) {
  if (latest && latest.release) return false;
  const c = v.classic;
  if (erasable(v)) return platform === "mac" || !!c;
  return !!c && v.state.kind === "one" && c.action === "unreadable" && !!c.remount;
}

function noReleaseText() {
  if (latestState !== "error") return "";
  const e = latestError || {};
  if (e.kind === "answered") return S.noRelease.answered(String(e.status));
  if (e.kind === "unreachable") return navigator.onLine === false ? S.noRelease.offline : S.noRelease.unreachable;
  return S.failed(e.error || String(latestError));
}

function askAgain() {
  if (latestState === "checking") return;
  latestState = "checking";
  ejectNote = null; // its line is the answer's now
  render(view);
  loadLatest();
}

// The main button's [label, run, secondary]: the erase's, the offer's, or
// a classic's whose volume is mounted again first
function goOf(v) {
  if (erasable(v)) return eraseOffer();
  if (v.state.kind !== "one") return null;
  return classicMessage(v) ? remountGo(v) : goFor(v.offer);
}

function render(v) {
  view = v;
  const st = v.state;
  let canCheck = false;
  let text = "";
  show("versions", false);
  const classicSays = classicMessage(v);
  switch (classicSays ? "classic" : st.kind) {
    case "classic":
      deviceCard(st.ipod);
      message(classicSays[0], classicSays[1]);
      canCheck = true;
      break;
    case "no_ipod":
      deviceCard(null);
      // just ejected: what happens next, until an iPod shows again
      if (ejected) message(per(S.eject.head), ejected === "rockwheel" ? S.eject.text : S.eject.textPlain);
      else message(S.connectHead, per(S.connectText));
      break;
    case "more_than_one":
      deviceCard(null);
      message(S.moreHead, S.moreText(st.count));
      break;
    case "mac_formatted":
      deviceCard(st.ipod);
      // on a Mac the button leads to the conversion's screen; Windows says
      // to restore it in iTunes. Another iPod than the two: not supported.
      if (v.not_supported) message(S.errors.not_supported.head, S.errors.not_supported.text);
      else message(per(S.macHead), per(S.macText));
      canCheck = true;
      break;
    case "no_music_volume":
      deviceCard(st.ipod);
      if (v.not_supported) message(S.errors.not_supported.head, S.errors.not_supported.text);
      else message(S.noVolumeHead, per(S.noVolumeText));
      canCheck = true;
      break;
    case "one": {
      deviceCard(st.ipod);
      message("", "");
      const [value, kind, small, code] = installedCell(st.installed);
      setText("ver-on-label", S.onYourIpod);
      setText("ver-on", value);
      $("ver-on").classList.toggle("small", small);
      $("ver-on").classList.toggle("code", code);
      setText("ver-on-kind", kind);
      setText("ver-latest-label", st.installed.kind === "rockwheel" ? S.available : S.latest);
      renderLatest();
      show("versions", true);
      text = offerText(v.offer, st.installed);
      // over plain Rockbox on a classic: the P view's run replaces its
      // bootloader; Apple's disk mode offers that after the files
      if (v.classic && v.classic.action === "over_rockbox" && text) {
        text = `${text} ${v.classic.view === "physical" ? S.bootloaderReplace : S.bootloaderReplaceLater}`;
      }
      canCheck = true;
      break;
    }
  }
  const waits = awaitsRelease(v);
  if (waits) text = noReleaseText();
  if (st.kind !== "no_ipod") ejected = null;
  // an eject that was refused, for this iPod: what holds it
  const refused = ejectNote && st.ipod && ejectNote.key === ipodKey(st) ? ejectNote.text : "";
  const noteEl = $("note");
  noteEl.classList.toggle("warn", !!refused || (st.kind === "one" && ["unreadable", "unfinished"].includes(st.installed.kind)));
  noteEl.textContent = refused || (note && per(S[note])) || text;
  // a change the next run makes: games added, or games there taken off
  const change = gamesPending();
  show("games-note", !!change);
  setText("games-note", change);

  const go = goOf(v);
  const goBtn = $("go");
  const asking = waits && latestState === "checking";
  show("go", !!go || waits);
  if (go || waits) {
    goBtn.textContent = go ? go[0] : asking ? S.latestChecking : S.fda.again;
    goBtn.classList.toggle("sec", !!go && go[2]);
    goBtn.disabled = asking || busy || bringing || !!covering || ejecting || !!appUpdating;
  }
  // a classic's update and Check iPod ask no password
  const hint = go ? (erasable(v) ? S.eraseHint : v.classic ? "" : per(S.goNote)) : canCheck && !v.classic && !waits ? per(S.passwordNote) : "";
  setText("hint", hint);
  renderLinks(v, classicSays);
  // the download's size, only when the button would download that release:
  // a development build, or no button, is offered nothing to download
  const rel = latest && latest.release;
  const asset = releaseAsset();
  const downloads = go && rel && go[1].tag === rel.tag && asset && asset.size;
  setText("foot-left", downloads ? S.download(Math.round(asset.size / 1e6)) : "");
  const btn = $("check");
  btn.disabled = busy || !canCheck || bringing || !!covering || ejecting || !!appUpdating;
  btn.textContent = busy ? S.checking : S.checkButton;
  // Send Logs: a RockWheel iPod's, while nothing else reads or writes it
  show("send-logs", rockWheelOn(optionsIpod()));
  $("send-logs").disabled = !canSendLogs();
  $("from-folder").disabled = busy || bringing || !!covering || ejecting || !!appUpdating || st.kind !== "one";
  // the conversion's screen is for the iPod it showed, as it was
  if (erasing && !(erasable(v) && st.ipod.disk === erasing.disk && (st.ipod.disk_bytes ?? null) === erasing.bytes && eraseId(v) === erasing.id)) {
    erasing = null;
    if (!$("screen-erase").hidden) screen("main");
  }
  if (erasing) renderErase();
  // a different iPod (or none): old results no longer apply
  const key = st.ipod ? st.ipod.disk : st.kind;
  if (key !== lastKey) {
    show("result", false);
    forgetOptionsAnswers();
  }
  lastKey = key;
  renderOptions();
  renderAppUpdate();
  markOverflow();
}

async function refresh(reread) {
  if (run || ejecting) return;
  try {
    const v = await invoke("ipod_state", {
      latest: (latest && latest.release && latest.release.version) || null,
      reread: !!reread,
    });
    setPlatform(v.platform);
    if (!run && !ejecting) render(v);
    readCovers(false);
  } catch (e) {
    deviceCard(null);
    // Linux without udisks2: the app can't find the iPod at all
    if (String(e) === "no_udisks") message(S.errors.no_udisks.head, S.errors.no_udisks.text);
    else message(S.searching, String(e));
  }
}

async function loadLatest() {
  try {
    latest = await invoke("latest_release");
    latestState = "ok";
  } catch (e) {
    latestState = "error";
    latestError = e;
  }
  renderLatest();
  refresh(false);
  if (!appUpdate) checkAppUpdate();
}

// ------------------------------------------------------------- the app's own update

// After the latest release, at launch and by Try Again: a newer app, or nothing
// (offline and any failure say nothing either)
async function checkAppUpdate() {
  try {
    // Try Again may have a second check beside a slow first one: the one that
    // finds nothing doesn't take back what the other found
    appUpdate = (await invoke("app_update_check")) || appUpdate;
  } catch {
    // no newer app known of
  }
  renderAppUpdate();
}

// The footer's line: the newer app and Update, the download's progress,
// or why it didn't go; "Checks for new versions" otherwise
function renderAppUpdate() {
  const has = !!appUpdate;
  show("foot-right", !has);
  show("app-update", has);
  if (!has) return;
  const u = S.appUpdate;
  const pct = (n) => I18N.number(n, I18N.current);
  setText(
    "app-update-text",
    (appUpdateNote && u[appUpdateNote]) ||
      (appUpdating === "installing" ? u.installing : appUpdating ? u.downloading(pct(appUpdating.pct)) : u.available(appUpdate.version))
  );
  setText("app-update-go", u.button);
  show("app-update-act", !appUpdating);
  show("app-update-why", !!appUpdateError && !appUpdating);
  setText("app-update-why-label", S.details);
  setText("app-update-error", appUpdateError);
  // never while something has the iPod: the backend refuses then too
  $("app-update-go").disabled = busy || !!run || bringing || !!covering || ejecting;
}

async function updateApp() {
  if (!appUpdate || appUpdating) return;
  appUpdating = { pct: 0 };
  appUpdateNote = "";
  appUpdateError = "";
  renderAppUpdate();
  refresh(false);
  try {
    // the app starts again once it is installed
    await invoke("app_update_install");
  } catch (e) {
    const why = String(e);
    appUpdating = null;
    const known = why === "busy" || why === "move_first";
    appUpdateNote = why === "busy" ? "busy" : why === "move_first" ? "moveFirst" : "failed";
    appUpdateError = known ? "" : why;
    renderAppUpdate();
    refresh(false);
  }
}

function row(dl, label, value, bad) {
  if (value == null || value === "") return;
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = value;
  if (bad) dd.className = "bad";
  dl.append(dt, dd);
}

// Stage 0's check results, with the bootloader never "Not installed" unless
// the disk was read and said so
function bootloaderText(s) {
  if (s.has_bootloader === true) return S.bootloaderYes(s.bootloader_bytes ?? "?", s.bootloader_known);
  if (s.has_bootloader === false) return S.bootloaderNo;
  return S.bootloaderUnknown;
}

let lastResult = null; // the check result shown, for a change of language

function showResult(res) {
  lastResult = res;
  const dl = $("result-rows");
  dl.replaceChildren();
  setText("result-head", S.resultHead);
  setText("result-raw-label", S.resultRaw);
  const r = S.rows;
  if (res.kind === "cancelled") {
    // Linux adds how to set a password (a new Steam Deck's account has none)
    row(dl, "", per(S.cancelled));
    show("result-details", false);
  } else if (res.kind === "failed") {
    row(dl, "", S.failed(res.error), true);
    show("result-details", false);
  } else if (res.kind === "refused") {
    const t = S.errors[res.code] || S.errors.generic;
    row(dl, "", t.head, true);
    // a disk not laid out as an iPod Video's or photo's: what to do about it
    // Linux: polkit couldn't ask, refused the password, or udisks2 isn't there
    if (["not_supported", "not_supported_layout", "restore_ipod", "no_password", "not_allowed", "no_udisks"].includes(res.code)) row(dl, "", per(t.text));
    show("result-details", false);
  } else if (res.kind === "unreadable") {
    // a classic's volume this user can't read: as the main screen says it
    row(dl, "", S.errors.unreadable.head, true);
    row(dl, "", per(res.remount ? S.classicRemountText : S.cantReadText));
    show("result-details", false);
  } else if (res.kind === "needs_full_disk_access") {
    fdaScreen(null);
    return;
  } else {
    const s = res.summary;
    if (s.model_number != null && view && view.state.ipod) {
      checkedModel = { disk: view.state.ipod.disk, number: s.model_number };
      deviceCard(view.state.ipod);
    }
    row(dl, r.refused, s.refused, true);
    const model =
      s.model_number == null ? (s.model === "classic" ? S.modelClassic : s.model) : s.model_number === 0xb0 ? S.modelVideo : s.model_number === 0x60 ? S.modelPhoto : S.modelOther(hex(s.model_number));
    row(dl, r.model, model, s.supported === false);
    row(dl, r.format, s.format === "winpod" ? S.formatWin : s.format === "macpod" ? S.formatMac : s.format);
    row(dl, r.bootloader, bootloaderText(s), s.has_bootloader == null);
    if (s.fw_partition_bytes != null) row(dl, r.partition, S.bytes(s.fw_partition_bytes));
    if (s.sector_size != null) row(dl, r.sector, S.bytes(s.sector_size));
    if (s.osos_dev_offset != null) row(dl, r.osos, S.osos(hex(s.osos_dev_offset), hex(s.osos_len), hex(s.osos_entry_offset)));
    if (s.next_dev_offset != null) row(dl, r.next, hex(s.next_dev_offset));
    if (s.gap_after_osos != null) row(dl, r.gap, S.bytes(s.gap_after_osos), s.gap_after_osos < 0);
    if (s.max_bootloader_without_move != null) row(dl, r.maxBoot, S.bytes(s.max_bootloader_without_move));
    row(dl, r.method, s.method && (own(S.methods, s.method) || s.method));
    row(dl, r.patcherError, s.patcher_error, true);
    row(dl, r.directError, s.direct_error, true);
    setText("result-raw", res.report);
    show("result-details", true);
  }
  show("result", true);
  markOverflow();
}

async function check(afterFda) {
  if (busy || run || bringing || covering || ejecting) return;
  busy = true;
  note = "";
  $("check").disabled = true;
  $("check").textContent = S.checking;
  try {
    showResult(await invoke("check_ipod", { afterFda: !!afterFda }));
  } catch (e) {
    showResult({ kind: "failed", error: String(e) });
  } finally {
    busy = false;
    refresh(false);
  }
}

// ---------------------------------------------------------------- options

// One iPod as the main screen sees it: its disk, its card's name and size,
// and on Windows its volume's serial. Connected again under another disk
// number, it starts from what the iPod has.
function ipodKey(st) {
  const i = st && st.ipod;
  return i ? [i.disk, i.volume_name || "", i.disk_bytes || "", i.volume_serial ?? ""].join("|") : null;
}

// The one iPod whose state the main screen shows, with a volume to read
function optionsIpod() {
  const st = view && view.state;
  return st && st.kind === "one" && !view.not_supported && !["unreadable", "other_model"].includes(st.installed.kind) ? st : null;
}

// The extra games the list shows, by their plugins' names, and the
// firmware's own, named under it (the backend's rw_core::games)
function extraGames() {
  return (view && Array.isArray(view.extra_games) && view.extra_games) || [];
}
function builtInGames() {
  return (view && Array.isArray(view.built_in_games) && view.built_in_games) || [];
}

// A game's name in the language, as the iPod's Extras › Games shows it
function gameName(g) {
  const names = S.options.games.names;
  return (names && typeof names[g] === "string" && names[g]) || g;
}

// The order of the iPod's Extras › Games: strnatcasecmp on the names'
// UTF-8 bytes (firmware/common/strnatcmp.c). Runs of digits go by value,
// ASCII letters without case, and other bytes as they are, so Latin names
// come before Cyrillic ones.
function natCompare(x, y) {
  const enc = new TextEncoder();
  const a = enc.encode(x);
  const b = enc.encode(y);
  const at = (s, i) => (i < s.length ? s[i] : 0);
  const digit = (c) => c >= 48 && c <= 57;
  const lower = (c) => (c >= 65 && c <= 90 ? c + 32 : c);
  // two runs of digits from i: by value (the longer run wins, else the
  // first difference), or digit by digit when one starts with 0
  const runs = (i, fractional) => {
    let bias = 0;
    for (;; i++) {
      const ca = at(a, i);
      const cb = at(b, i);
      if (!digit(ca) && !digit(cb)) return bias;
      if (!digit(ca)) return -1;
      if (!digit(cb)) return 1;
      if (ca !== cb) {
        if (fractional) return ca < cb ? -1 : 1;
        if (!bias) bias = ca < cb ? -1 : 1;
      }
    }
  };
  for (let i = 0; ; i++) {
    let ca = at(a, i);
    let cb = at(b, i);
    if (digit(ca) && digit(cb)) {
      const r = runs(i, ca === 48 || cb === 48);
      if (r) return r;
    }
    if (!ca && !cb) return 0;
    // a dot before any other character, as the firmware sorts
    if (ca === 46) ca = 1;
    if (cb === 46) cb = 1;
    ca = lower(ca);
    cb = lower(cb);
    if (ca !== cb) return ca < cb ? -1 : 1;
  }
}

// Names as a list in the language, "A, B and C": Intl.ListFormat, or
// commas where the engine has none (Safari before 14.1: macOS 11.0 to
// 11.2) or doesn't know the language. Each name is isolated
// (U+2068…U+2069), so that it stays one piece in right-to-left text.
function joinNames(names) {
  const items = names.map((n) => `\u2068${n}\u2069`);
  try {
    if (typeof Intl.ListFormat === "function" && Intl.ListFormat.supportedLocalesOf([I18N.current]).length) {
      return new Intl.ListFormat(I18N.current, { style: "long", type: "conjunction" }).format(items);
    }
  } catch {
    // the commas below
  }
  return items.join(", ");
}

// The games the iPod keeps, of the list's: all of them, the ones its
// choice names, or none (view.games: rw_core::games::GamesFound)
function gamesOnIpod() {
  const g = view && view.games;
  const list = extraGames();
  if (g && g.kind === "added") return new Set(list);
  if (g && g.kind === "selected" && Array.isArray(g.games)) return new Set(g.games.filter((x) => list.includes(x)));
  return new Set();
}

// The iPod's choice in the form a run is told it; null when nobody chose
function ipodChoice() {
  const g = view && view.games;
  if (!g || g.kind === "not_chosen") return null;
  if (g.kind === "added") return "add";
  if (g.kind === "declined") return "remove";
  return extraGames().filter((x) => (g.games || []).includes(x));
}

// The latest release has extra games for this iPod's model: false only when
// it lists its files and they have none for it (a release before 2.0 has
// none for the photo)
function releaseHasGames() {
  const rel = latest && latest.release;
  if (!rel || !Array.isArray(rel.assets) || rel.assets.length === 0) return true;
  const name = (view && view.games_zip) || "rockbox-games.zip";
  return rel.assets.some((a) => a && a.name === name);
}

// The switch and the ticks for the current iPod: the person's, or else the
// iPod's. Off, every game stays ticked for when it is turned on.
function gamesNow() {
  const st = optionsIpod();
  if (games && st && games.key === ipodKey(st)) return games;
  const kind = view && view.games && view.games.kind;
  return { on: kind === "added" || kind === "selected", ticked: kind === "selected" ? gamesOnIpod() : new Set(extraGames()) };
}

// A switch and ticks as a run is told them: "add" with every game of the
// list ticked (a game new in the release comes on too), "remove" with the
// switch off or none ticked, or else the ticked games
function choiceOf(g) {
  const list = extraGames();
  const ticked = list.filter((x) => g.on && g.ticked.has(x));
  return ticked.length === 0 ? "remove" : ticked.length === list.length ? "add" : ticked;
}

function sameChoice(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x) => b.includes(x));
  return a === b;
}

// What a run is told: the person's choice when it differs from what the
// iPod has (or the iPod has none); otherwise null, and the backend keeps
// the iPod's
function gamesChoice() {
  const st = optionsIpod();
  if (!games || !st || games.key !== ipodKey(st)) return null;
  const want = choiceOf(games);
  return sameChoice(want, ipodChoice()) ? null : want;
}

// The main screen's line: what the next run adds and takes off
function gamesPending() {
  const want = gamesChoice();
  if (want == null) return "";
  const G = S.options.games;
  const shown = shownGames();
  const had = gamesOnIpod();
  const will = new Set(want === "add" ? shown : want === "remove" ? [] : want);
  const added = shown.filter((g) => will.has(g) && !had.has(g));
  const dropped = shown.filter((g) => had.has(g) && !will.has(g));
  if (want === "add" && had.size === 0) return G.pendingOn;
  if (want === "remove" && dropped.length === shown.length) return G.pendingOff;
  const line = [];
  if (added.length) line.push(G.pendingAdd(added.length, joinNames(added.map(gameName))));
  if (dropped.length) line.push(G.pendingDrop(dropped.length, joinNames(dropped.map(gameName))));
  return line.join(" ");
}

// The list's games in the iPod's order of their names in the language
function shownGames() {
  return extraGames()
    .slice()
    .sort((x, y) => natCompare(gameName(x), gameName(y)));
}

function toggleGames() {
  const st = optionsIpod();
  if (!st) return;
  const now = gamesNow();
  // turned on, every game is ticked
  games = { key: ipodKey(st), on: !now.on, ticked: new Set(extraGames()) };
  renderOptions();
  if (view) render(view);
}

function tickGame(g, on) {
  const st = optionsIpod();
  if (!st) return;
  const ticked = new Set(gamesNow().ticked);
  if (on) ticked.add(g);
  else ticked.delete(g);
  games = { key: ipodKey(st), on: true, ticked };
  renderOptions();
  if (view) render(view);
}

// The list's checkboxes in two columns read downwards: made again only
// when its games or the language change (renderOptions runs at every
// poll), their ticks and state set in place
function renderGamesList(ticked, disabled) {
  const list = $("games-list");
  const shown = shownGames();
  const built = `${I18N.current}|${shown.join(",")}`;
  if (list.dataset.built !== built) {
    list.dataset.built = built;
    list.style.gridTemplateRows = `repeat(${Math.max(1, Math.ceil(shown.length / 2))}, auto)`;
    list.replaceChildren(
      ...shown.map((g) => {
        const label = document.createElement("label");
        const box = document.createElement("input");
        box.type = "checkbox";
        box.dataset.game = g;
        box.addEventListener("change", () => tickGame(g, box.checked));
        const name = document.createElement("span");
        name.textContent = gameName(g);
        label.append(box, name);
        return label;
      })
    );
  }
  list.classList.toggle("disabled", disabled);
  for (const box of list.querySelectorAll("input")) {
    box.checked = ticked.has(box.dataset.game);
    box.disabled = disabled;
  }
}

function renderOptions() {
  const o = S.options;
  setText("options-title", o.head);
  // During an install or update the column stays in view: what writes to
  // the iPod or starts a run waits for it to end (the games switch is the
  // run's own choice); the language and Last.fm's account and switches stay
  const st = optionsIpod();

  setText("games-title", o.games.title);
  setText("games-text", o.games.text);
  const sw = $("games-switch");
  const noGames = !!st && !releaseHasGames();
  sw.disabled = !st || bringing || noGames || !!run;
  const now = gamesNow();
  const on = !!st && now.on;
  sw.setAttribute("aria-checked", on ? "true" : "false");
  // on: each game with its tick, and the firmware's own, always there
  show("games-list", on);
  show("games-always", on);
  if (on) {
    renderGamesList(now.ticked, sw.disabled);
    setText("games-always", o.games.always(joinNames(builtInGames().map(gameName))));
  }
  show("games-hint", !st || noGames);
  setText("games-hint", !st ? o.games.noIpod : noGames ? o.games.noGames : "");

  // not on Linux: no Music or iTunes to read, no Last.fm helper yet
  show("folders-opt", platform !== "linux");
  show("lastfm-opt", platform !== "linux");
  renderListenbrainz();

  const f = o.folders;
  setText("folders-title", f.title);
  setText("folders-text", per(f.text));
  setText("folders-more", per(f.more));
  setText("folders-hint", per(f.hint));
  const go = $("folders-go");
  const hasRockWheel = !!st && ["rockwheel", "unfinished"].includes(st.installed.kind);
  go.textContent = per(f.go);
  go.disabled = busy || bringing || !!run || !!covering || ejecting || !!appUpdating || !hasRockWheel;
  const status = $("folders-status");
  if (bringing) {
    status.className = "status";
    status.textContent = per(f.reading);
    status.title = "";
  } else if (!status.dataset.kept) {
    // the last result stays until another iPod is connected
    status.className = "status";
    status.textContent = st && !hasRockWheel ? f.needsRockWheel : "";
    status.title = "";
  }

  renderLastfm();

  renderExtCovers(hasRockWheel);
  renderDamaged(hasRockWheel);

  // the language: automatic (the system's), or one by its own name
  setText("lang-title", o.language.title);
  const sel = $("lang-select");
  const chosen = savedLanguage();
  const auto = I18N.LANGS.find((l) => l[0] === I18N.match(systemLangs));
  const items = [["auto", o.language.automatic(auto ? auto[1] : "English")], ...I18N.LANGS.map((l) => [l[0], l[1]])];
  // not at every poll: an open list would be rebuilt under the pointer
  const built = `${I18N.current}|${chosen}|${items[0][1]}`;
  if (sel.dataset.built !== built) {
    sel.dataset.built = built;
    sel.replaceChildren(
      ...items.map(([value, label]) => {
        const opt = document.createElement("option");
        opt.value = value;
        opt.textContent = label;
        // each language's name in its own script and direction
        const l = I18N.LANGS.find((x) => x[0] === value);
        if (l) {
          opt.lang = l[0];
          opt.dir = l[2];
        }
        opt.selected = value === chosen;
        return opt;
      })
    );
  }

  $("from-folder").disabled = busy || bringing || !!run || !!covering || ejecting || !!appUpdating || !(view && view.state.kind === "one");
  for (const id of ["folders-eject", "extcovers-eject"]) {
    setText(id, S.eject.button);
    $(id).disabled = !canEject();
  }
}

// What the window can eject: the iPod it shows, while nothing reads or
// writes it (Check iPod, an install or update, covers, playlist folders)
function canEject() {
  const st = view && view.state;
  return !!(st && st.ipod) && ["one", "mac_formatted", "no_music_volume"].includes(st.kind) && !busy && !run && !bringing && !covering && !ejecting && !ejectAsked && !appUpdating;
}

// An eject's answer in words
function ejectWords(res) {
  const E = S.eject;
  if (res.kind === "ejected") return per(E.head);
  if (res.kind === "busy") return res.by ? per(E.busy)(res.by, res.pid == null ? "none" : String(res.pid)) : per(E.busyUnknown);
  return per(E.failed)(res.detail || "");
}

// Eject, from the card (⏏), a done screen, or the column after covers or
// playlist folders. The backend lets the Last.fm helper's send finish and
// holds the next one off, then ejects the whole disk.
async function ejectIpod(from) {
  if (!canEject() || ejectAsked) return;
  // the iPod discovery shows now: one unplugged and connected again since
  // the last poll is another disk, and that one is ejected
  ejectAsked = true;
  try {
    await refresh(true);
  } finally {
    ejectAsked = false;
  }
  if (!canEject()) {
    if (from === "done") gone();
    return;
  }
  const st = view.state;
  const key = ipodKey(st);
  // what to say afterwards: RockWheel's library comes in as it starts
  const withRockWheel = from === "done" || (st.kind === "one" && ["rockwheel", "unfinished"].includes(st.installed.kind));
  ejecting = true;
  ejectNote = null;
  render(view);
  if (from === "done") {
    setText("done-eject", per(S.eject.ejecting));
    $("done-eject").disabled = true;
  }
  let res;
  try {
    res = await invoke("eject_ipod", { disk: st.ipod.disk });
  } catch (e) {
    // gone since the poll: nothing was ejected, and there is no iPod
    res = String(e) === "not_connected" ? { kind: "gone" } : { kind: "failed", detail: String(e) };
  }
  ejecting = false;
  if (res.kind === "ejected") ejected = withRockWheel ? "rockwheel" : "plain";
  else if (res.kind !== "gone") ejectNote = { key, text: ejectWords(res) };
  if (from === "done") {
    if (res.kind === "gone") gone();
    else {
      setText("done-sub", res.kind === "ejected" ? per(S.done.ejected) : ejectWords(res));
      show("done-eject", res.kind !== "ejected");
      setText("done-eject", S.eject.button);
      $("done-eject").disabled = false;
    }
  }
  await refresh(true);
  if (view) render(view);
}

// The done screen's Eject found no iPod: it says so, and offers nothing
function gone() {
  setText("done-sub", S.noDevice);
  show("done-eject", false);
}

// Another iPod (or none): the playlist folders' and the covers' last answers
// were about the one before
function forgetOptionsAnswers() {
  const status = $("folders-status");
  if (!bringing) {
    status.textContent = "";
    delete status.dataset.kept;
    show("folders-open", false);
  }
  if (!covering) coversAnswer = null;
  coversSeen = null;
  // the logs and the report were that iPod's; a zip already saved stays
  damagedSeen = null;
  reportOpen = {};
  closeReport(false);
  if (!$("logs").hidden) show("logs", false);
  show("folders-eject", false);
  show("extcovers-eject", false);
}

async function bringFolders() {
  if (busy || bringing || run || covering || ejecting) return;
  bringing = true;
  const status = $("folders-status");
  show("folders-open", false);
  renderOptions();
  if (view) render(view);
  let res;
  try {
    res = await invoke("bring_folders");
  } catch (e) {
    res = { kind: "failed", code: "generic", detail: String(e) };
  }
  bringing = false;
  foldersAnswer = res;
  foldersStatus(res);
  $("folders-status").dataset.kept = "1";
  renderOptions();
  if (view) render(view);
}

let foldersAnswer = null; // the last Bring Over's answer, for a change of language

// ---------------------------------------------------------------- covers:
// the iPod's in one line, read from its files (rw_core::covers::state); and
// Make Covers for its sideloaded songs, made on the computer and taken by the
// iPod at its next Updating Library (rw_core::covers), a run of its own

// The card's reading of the iPod shown, with RockWheel, asked at each poll:
// the backend reads again once its files have changed and settled, and at
// once when fresh (the first reading of an iPod, not one kept from when it
// was connected before; after Make Covers; the window come to the front).
// None starts while anything else reads or writes the iPod (Check iPod, an
// install, Make Covers, Bring Over, an eject): a fresh one asked then waits
// for the next poll.
async function readCovers(fresh) {
  const st = optionsIpod();
  const key = st && ["rockwheel", "unfinished"].includes(st.installed.kind) ? ipodKey(st) : null;
  if (!key) {
    if (coversSeen) {
      coversSeen = null;
      renderOptions();
    }
    readDamaged(false);
    return;
  }
  const want = !!fresh || coversFresh || !coversSeen || coversSeen.key !== key;
  if (coversReading) {
    coversAgain = coversAgain || want;
    return;
  }
  if (busy || run || covering || bringing || ejecting || ejectAsked) {
    coversFresh = coversFresh || want;
    return;
  }
  coversFresh = false;
  coversReading = true;
  let state = null;
  try {
    state = (await invoke("covers_state", { fresh: want })) || null;
  } catch {
    state = null;
  }
  coversReading = false;
  // still the iPod it was read for
  const now = optionsIpod();
  if (now && ipodKey(now) === key) {
    coversSeen = { key, state };
    renderOptions();
    // the report takes this reading's pictures and songs
    readDamaged(want);
  }
  if (coversAgain) {
    coversAgain = false;
    readCovers(true);
  }
}

// The line for the card's state, with its look: something to do, or all there
function coversLine(s) {
  const l = S.options.covers.line;
  switch (s.kind) {
    case "awaiting_sync":
      return [l.awaitingSync, "warn"];
    case "waiting":
      return [l.waiting(s.n), "warn"];
    case "cant_show":
      return [l.cantShow(s.n), "warn"];
    case "no_artwork":
      return [val(l.noArtwork, s.n), ""];
    case "blurry":
      return [l.blurry, ""];
    case "all_fine":
      return [l.allFine, "ok"];
    default:
      // no song at all: nothing to say
      return null;
  }
}

function renderExtCovers(hasRockWheel) {
  const o = S.options.covers;
  const c = S.options.extcovers;
  setText("covers-title", o.title);
  const st = optionsIpod();
  const seen = coversSeen && st && coversSeen.key === ipodKey(st) ? coversSeen.state : null;
  const said = seen && seen.status ? coversLine(seen.status) : null;
  const line = $("covers-line");
  line.hidden = !said;
  line.className = said && said[1] ? `s covers-line ${said[1]}` : "s covers-line";
  line.textContent = said ? said[0] : "";
  // Make Covers for the sideloaded songs found; none found, no button, and
  // where the covers come from (an iPod of no song at all: no claim)
  const n = seen ? seen.sideloaded : null;
  const button = !!covering || n !== 0;
  const empty = !!seen && !!seen.status && seen.status.kind === "empty";
  setText("extcovers-text", button || empty ? o.synced : o.allSynced);
  setText("extcovers-hint", button ? c.hint : "");
  show("extcovers-hint", button);
  const go = $("extcovers-go");
  const p = covering && covering.progress;
  show("extcovers-go", button);
  go.textContent = covering ? c.stop : n ? o.goCount(n) : o.go;
  // Stop can't take effect once the file is being written
  go.disabled = covering ? covering.stopping || (!!p && p.phase === "writing") : busy || bringing || !!run || ejecting || !!appUpdating || !hasRockWheel;
  const bar = $("extcovers-bar");
  bar.hidden = !(p && p.total > 0);
  if (!bar.hidden) $("extcovers-bar-fill").style.width = `${Math.min(1, p.done / p.total) * 100}%`;
  const status = $("extcovers-status");
  status.title = "";
  // after covers were made, the iPod can be ejected from here
  const eject = !covering && !!coversAnswer && coversAnswer.kind === "done";
  show("extcovers-eject", eject);
  show("extcovers-act", button || eject);
  if (covering) {
    status.className = "status";
    status.textContent = covering.stopping ? c.stopping : coversProgress(p);
  } else if (coversAnswer) {
    coversStatus(coversAnswer);
  } else {
    status.className = "status";
    status.textContent = st && !hasRockWheel ? c.needsRockWheel : "";
  }
}

function coversProgress(p) {
  const c = S.options.extcovers;
  if (!p || (p.phase === "reading" && !p.total)) return c.reading;
  if (p.phase === "reading") return c.readingCount({ done: p.done, total: p.total });
  if (p.phase === "making") return c.making({ done: p.done, total: p.total });
  return c.writing;
}

// a run's end in words: what went, what didn't and why
function coversStatus(res) {
  const status = $("extcovers-status");
  const c = S.options.extcovers;
  const f = S.options.folders;
  // what was left out, and why: as another's ends, or unreadable here
  const aside = [...(res.clashing ? [c.clashing(res.clashing)] : []), ...(res.undecodable ? [c.undecodable(res.undecodable)] : [])];
  let cls = "status";
  let text;
  if (res.kind === "done") {
    cls = "status ok";
    text = [c.done(res.made), ...(res.left_out ? [c.leftOut(res.left_out)] : []), ...aside, c.eject].join(" ");
  } else if (res.kind === "nothing") {
    // none sideloaded after all: the card says where the covers come from
    if (!res.songs) text = "";
    else if (!res.with_picture) text = c.noPictures;
    else if (aside.length) text = [...aside, ...(res.known ? [c.knownRest] : [])].join(" ");
    else text = res.known ? c.allKnown : c.unreadable;
  } else if (res.kind === "no_room") {
    cls = "status bad";
    text = c.noRoom;
  } else if (res.kind === "stopped") {
    text = c.stopped;
  } else {
    cls = "status bad";
    // the iPod's connection as Bring Over says it; the rest the covers' own
    const ipod = ["no_ipod", "more_than_one", "mac_formatted", "no_volume"].includes(res.code);
    if (ipod) text = per(own(f.errors, res.code));
    else if (res.code === "no_rockwheel") text = c.needsRockWheel;
    else text = own(c.errors, res.code) || f.errors.generic;
    status.title = res.detail || "";
  }
  status.className = cls;
  status.textContent = text;
}

async function extCovers() {
  if (covering) {
    covering.stopping = true;
    renderOptions();
    try {
      await invoke("stop_covers");
    } catch {
      // the run ends by itself
    }
    return;
  }
  if (busy || bringing || run || ejecting) return;
  covering = { progress: null, stopping: false };
  coversAnswer = null;
  renderOptions();
  if (view) render(view);
  try {
    await invoke("start_covers");
  } catch (e) {
    onCovers({ kind: "failed", code: "generic", detail: String(e) });
  }
}

function onCovers(e) {
  if (!covering) return;
  if (e.kind === "progress") {
    covering.progress = e;
  } else {
    covering = null;
    coversAnswer = e;
  }
  renderOptions();
  if (view) render(view);
  // what the iPod has now (the app's covers waiting for it, or no songs):
  // the iPod's state read again, then the card's, fresh
  if (e.kind !== "progress") {
    coversFresh = true;
    refresh(true);
  }
}

function foldersStatus(res) {
  const status = $("folders-status");
  const f = S.options.folders;
  // after the folders went over, the iPod can be ejected from here
  show("folders-eject", res.kind === "done");
  if (res.kind === "done") {
    status.className = "status ok";
    status.textContent = f.done(res.folders, res.playlists);
  } else if (res.kind === "no_folders") {
    status.className = "status";
    status.textContent = per(f.none);
  } else {
    status.className = "status bad";
    // a volume this user can't read is not one without RockWheel
    status.textContent = per(res.code === "cant_read" ? S.cantReadText : own(f.errors, res.code) || f.errors.generic);
    status.title = res.detail || "";
    show("folders-open", platform === "mac" && res.code === "not_allowed");
    setText("folders-open", f.openAutomation);
  }
}

// ---------------------------------------------------------------- a run

function stepEl(name) {
  return document.querySelector(`#steps li[data-step="${name}"]`);
}

function setStep(name, state, title, m) {
  const li = stepEl(name);
  const ic = li.querySelector(".ic");
  ic.className = "ic " + (state === "done" ? "done" : state === "now" ? "now" : "todo");
  ic.textContent = state === "done" ? "✓" : "";
  li.classList.toggle("wait", state === "todo");
  if (title != null) li.querySelector(".t").textContent = title;
  if (m != null) li.querySelector(".m").textContent = m;
  if (state !== "now") li.querySelector(".bar2").hidden = true;
  if (state !== "todo") li.hidden = false;
}

function setBar(name, frac) {
  const bar = stepEl(name).querySelector(".bar2");
  bar.hidden = false;
  bar.querySelector("i").style.width = `${Math.max(0, Math.min(1, frac)) * 100}%`;
}

function runHead() {
  if (!run.version) return run.fromFolder ? S.run.headFolder : S.run.headUpdate(run.tag || "");
  return run.finishing ? S.run.headFinish(run.version) : S.run.headUpdate(run.version);
}

function startScreen() {
  const v = run.version || (run.tag ? run.tag.replace(/^v/, "") : "");
  setText("run-head", runHead());
  setText("run-sub", S.run.sub);
  setText("run-note", "");
  setStep("files", "now", run.fromFolder ? S.run.files.nowFolder : S.run.files.now(v), "");
  setStep("ipod", "todo", S.run.ipod.now, "");
  setStep("erase", "todo", S.run.erase.now, "");
  stepEl("erase").hidden = !run.erase;
  setStep("prepare", "todo", S.run.prepare.now, "");
  // a conversion is a first install: its bootloader comes after it (a
  // classic's, through its update mode after the run)
  stepEl("prepare").hidden = !run.erase || run.classic;
  setStep("copy", "todo", S.run.copy(v), "");
  setStep("check", "todo", S.run.check, "");
  setStep("eject", "todo", per(S.run.eject), "");
  const stop = $("stop");
  stop.textContent = S.run.stop;
  stop.disabled = false;
  screen("run");
}

async function start(args) {
  if (run || bringing || covering || ejecting) return;
  note = "";
  run = {
    tag: args.tag || null,
    folder: args.folder || null,
    // the switch's choice for this iPod; Continue and Try Again keep the run's
    games: "games" in args ? args.games : gamesChoice(),
    finishing: !!args.finishing,
    checkOnly: !!args.checkOnly,
    afterFda: !!args.afterFda,
    fromFolder: !!args.folder,
    // the conversion's: the iPod ERASE was typed for, and the word
    erase: args.erase || null,
    // Apple's version the person read on the classic (versionAsk)
    confirmed: args.confirmed || null,
    classic: !!(args.classic || (view && view.classic)),
    version: null,
  };
  startScreen();
  try {
    await invoke("start_install", {
      tag: run.tag,
      folder: run.folder,
      games: run.games,
      checkOnly: run.checkOnly,
      afterFda: run.afterFda,
      erase: run.erase,
      confirmed: run.confirmed,
    });
  } catch (e) {
    failScreen({ step: "files", code: "generic", detail: String(e), can_continue: false, report: String(e) });
  }
}

function onEvent(e) {
  if (!run) return;
  const v = run.version || "";
  switch (e.kind) {
    case "begin":
      run.version = e.version;
      run.model = e.model;
      setText("run-head", runHead());
      setStep("copy", null, S.run.copy(e.version));
      break;
    case "step":
      if (e.step === "files" && e.state === "done") {
        setStep("files", "done", run.fromFolder ? S.run.files.doneFolder : S.run.files.done, "");
      } else if (e.step === "ipod") {
        if (e.state === "now") setStep("ipod", "now", S.run.ipod.now, per(S.run.ipod.nowNote));
        else setStep("ipod", "done", S.run.ipod.done, S.run.ipod.doneNote(run.model || "video"));
      } else if (e.step === "erase") {
        if (e.state === "now") {
          setStep("ipod", "done", null, S.run.erase.checked(run.model || "video"));
          setStep("erase", "now", S.run.erase.now, S.run.erase.nowNote);
          // an erase can't stop half way
          $("stop").disabled = true;
        } else {
          setStep("erase", "done", S.run.erase.done, "");
          $("stop").disabled = false;
        }
      } else if (e.step === "prepare") {
        if (e.state === "now") {
          setStep("ipod", "done", null, S.run.ipod.doneNoteFirst(run.model || "video"));
          setStep("prepare", "now", S.run.prepare.now, per(S.run.prepare.nowNote));
        } else {
          setStep("prepare", "done", S.run.prepare.done, S.run.prepare.doneNote);
        }
      } else if (e.step === "copy") {
        setStep("copy", e.state, S.run.copy(v));
      } else if (e.step === "check") {
        setStep("check", e.state, S.run.check);
      } else if (e.step === "eject") {
        setStep("eject", e.state, per(S.run.eject));
        $("stop").disabled = true;
      }
      break;
    case "progress": {
      const frac = e.total ? e.done / e.total : 0;
      setBar(e.step, frac);
      const li = stepEl(e.step).querySelector(".m");
      if (e.step === "files" || e.step === "erase") li.textContent = e.total ? S.run.mbOf(mb(e.done), mb(e.total)) : "";
      else li.textContent = S.run.filesOf(e.files_done, e.files_total);
      break;
    }
    case "done":
      doneScreen(e);
      break;
    case "cancelled":
      endRun();
      note = "cancelledNote";
      screen("main");
      refresh(true);
      break;
    case "needs_full_disk_access":
      fdaScreen(endRun());
      break;
    case "stopped":
      stoppedScreen(e);
      break;
    case "failed":
      failScreen(e);
      break;
  }
}

function endRun() {
  const r = run;
  run = null;
  return r;
}

// `afterDfu`: the classic's bootloader went in after the run, and the iPod
// is connected again
function doneScreen(e, afterDfu) {
  const r = endRun();
  // the choice is on the iPod now: the switch reads it from there
  games = null;
  // a classic's install finishes with its bootloader, through its update mode
  if (e.dfu === "required" && !afterDfu) return dfuScreen({ kind: "install", tag: r && r.tag, folder: r && r.folder, done: e });
  setText("done-head", S.done.head(e.version));
  const ej = afterDfu ? null : e.ejected;
  setText(
    "done-sub",
    // not ejected: what holds it, as the Eject iPod button beside Done says
    !ej ? "" : ej.kind === "ejected" ? per(S.done.ejected) : ejectWords(ej)
  );
  // the run's own eject didn't take: the person's, from here
  show("done-eject", !ej || ej.kind !== "ejected");
  setText("done-eject", S.eject.button);
  $("done-eject").disabled = false;
  const extra = [];
  if (e.first_install) {
    show("done-next", false);
    const ol = $("done-steps");
    // a converted iPod: step 2's sync brings its music back
    const steps = per(S.done.firstSteps).slice();
    if (e.converted && platform === "mac") steps[1] = S.done.convertedStep;
    ol.replaceChildren(
      ...steps.map((t) => {
        const li = document.createElement("li");
        li.textContent = t;
        return li;
      })
    );
    show("done-steps", true);
    extra.push(S.done.firstNote(e.model || "video"));
    // Apple's disk mode, with no DFU required: the NOR there can't be seen
    if (e.bootloader_unseen) extra.push(S.done.bootloaderIfApple);
  } else {
    show("done-next", true);
    show("done-steps", false);
    // Apple's disk mode doesn't show the bootloader: no promise that the
    // iPod restarts into RockWheel, and how to put the bootloader in
    // over Rockbox's files, Rockbox's bootloader may start them now
    const unseen = e.over_rockbox ? S.done.rockboxBootloaderStays : S.done.bootloaderIfApple;
    setText("done-next", e.bootloader_unseen ? unseen : S.done.next(e.version));
  }
  if (e.games_missing) extra.push(S.done.gamesMissing);
  if (e.rewritten > 0) extra.push(S.done.rewritten(e.rewritten));
  if (e.dfu === "offered" && !e.bootloader_unseen) extra.push(S.done.bootloaderOffered);
  // Apple's disk mode, and the iPod's own description wasn't read: what
  // Finder is told instead (C7 amendment 12)
  if (e.description_unread) extra.push(per(e.description_unsaved ? S.done.descriptionUnsaved : S.done.descriptionUnread));
  if (e.model === "classic") extra.push(per(S.done.classicNote));
  show("done-extra", extra.length > 0);
  setText("done-extra", extra.join(" "));
  // the bootloader offered after an update: from the same files
  doneDfu = (e.dfu === "offered" || e.bootloader_unseen) && r ? { tag: r.tag, folder: r.folder } : null;
  show("done-dfu", !!doneDfu);
  setText("done-dfu", S.reinstall.button);
  setText("done-ok", S.done.button);
  screen("done");
}

let doneDfu = null; // the done screen's Reinstall Bootloader…: the run's files

// A done screen of its own: the classic's bootloader reinstalled, or
// RockWheel removed (`ej`: the removal's eject)
function doneSimple(head, next, ej) {
  setText("done-head", head);
  setText("done-sub", ej ? (ej.kind === "ejected" ? per(S.done.ejected) : ejectWords(ej)) : "");
  show("done-eject", !ej || ej.kind !== "ejected");
  setText("done-eject", S.eject.button);
  $("done-eject").disabled = false;
  show("done-next", !!next);
  setText("done-next", next || "");
  show("done-steps", false);
  show("done-extra", false);
  doneDfu = null;
  show("done-dfu", false);
  setText("done-ok", S.done.button);
  screen("done");
}

// The error screen; Continue starts the same run again (only the check, when
// that is what failed)
// The conversion's own failures: their texts say what the iPod is
const ERASE_OWN = [
  "erase_failed", "erase_half", "format_failed", "erase_not_seen", "convert_refused",
  "classic_erase_failed", "classic_unfinished", "classic_damaged", "classic_not_seen",
];
// The texts (by their code) that say nothing was changed, copied, or that
// the iPod is as it was: after an erase they would be untrue
const SAYS_UNCHANGED = [
  "no_room", "damaged", "unknown_bootloader", "no_build", "archive", "mac_formatted", "not_supported", "old_firmware",
  "not_allowed", "no_bootloader_file", "restore_ipod", "not_supported_layout", "prepare_refused", "backup", "backup_room",
  "unmount", "rolled_back", "fda_refused", "prepare_failed", "check_unknown", "check_failed",
];

// A failure's text once the iPod is erased: its own, with "Nothing was
// changed." (its last sentence) turned into the erased one; a text that says
// so otherwise gives way to the iPod's state; any other keeps its words and
// gains the erased sentence. The conversion's own and Stop's say theirs.
function erasedText(e, text) {
  if (ERASE_OWN.includes(e.code) || e.code === "restore_failed") return text;
  if (!text) return S.errors.afterErase;
  const nc = S.errors.nothingChanged;
  // sentences join with a space, but not after a CJK full stop
  const join = (a, b) => `${a}${/[。．]$/.test(a) ? "" : " "}${b}`;
  if (nc && text.endsWith(nc)) return join(text.slice(0, text.length - nc.length).trimEnd(), S.errors.erasedNote);
  if (SAYS_UNCHANGED.includes(e.code)) return S.errors.afterErase;
  return join(text, S.errors.erasedNote);
}

// The texts of a failure's code; the classic's own screens' where the
// main screen has them
function failTexts(code) {
  if (code === "version_unknown") return S.versionAsk;
  if (code === "disk_mode") return { head: S.diskModeHead, text: S.diskModeText };
  // the check's remount: what failed (flow.rs remount_failure)
  if (code === "remount_lost") return { head: S.errors.remount.head, text: S.errors.remount.lost };
  if (code === "remount_other") return { head: S.errors.remount.head, text: S.errors.remount.otherDisk };
  if (code === "remount_busy") return { head: S.errors.remount.head, text: S.errors.remount.busy };
  return S.errors[code] || S.errors.generic;
}

// `dfuOf`: the update mode's attempt the version gate stopped (its kind and
// files, and the run's Done it finishes)
function failScreen(e, dfuOf = null) {
  const r = endRun() || (dfuOf ? { classic: true } : {});
  lastFailure = { e, run: r, dfu: dfuOf };
  const t = failTexts(e.code);
  // Stop, or a password dialog cancelled, after the erase (flow.rs)
  const head = e.code === "stopped" ? S.stopped.head : e.code === "cancelled" ? S.errors.cancelledHead : val(t.head, e);
  setText("err-head", head);
  let text = val(t.text, e);
  // a classic's Apple software comes before RockWheel's bootloader
  if (e.code === "old_firmware" && r.classic) text = `${text} ${S.errors.old_firmware.classicWhy}`;
  setText("err-text", e.erased ? erasedText(e, ["stopped", "cancelled"].includes(e.code) ? "" : text) : text);
  setText("err-details-label", S.details);
  setText("err-detail", e.detail || "");
  show("err-details", !!e.detail);
  const copy = $("err-copy");
  copy.textContent = S.copyReport;
  copy.disabled = !e.report;
  setText("err-back", S.back);
  // erased: Continue installs on the iPod as it is now
  show("err-continue", !!e.can_continue || (!!e.erased && !ERASE_OWN.includes(e.code)) || e.code === "version_unknown");
  setText("err-continue", e.code === "version_unknown" ? S.versionAsk.yes(e) : S.continueButton);
  screen("error");
}

function stoppedScreen(e) {
  const r = endRun() || {};
  lastFailure = { e: { can_continue: e.unfinished, step: e.step }, run: r };
  setText("err-head", S.stopped.head);
  setText("err-text", e.unfinished ? S.stopped.text : S.stopped.textEarly);
  show("err-details", false);
  $("err-copy").disabled = true;
  setText("err-copy", S.copyReport);
  setText("err-back", S.back);
  show("err-continue", !!e.unfinished);
  setText("err-continue", S.finishButton);
  screen("error");
}

function fdaScreen(fromRun) {
  fdaRun = fromRun;
  setText("fda-head", S.fda.head);
  setText("fda-text", S.fda.text);
  const ol = $("fda-steps");
  ol.replaceChildren(
    ...S.fda.steps.map((s) => {
      const li = document.createElement("li");
      li.textContent = s;
      return li;
    })
  );
  setText("fda-note", S.fda.note);
  setText("fda-open", S.fda.open);
  setText("fda-again", S.fda.again);
  setText("fda-back", S.back);
  screen("fda");
}

async function copyReport(text = lastFailure && lastFailure.e && lastFailure.e.report, b = $("err-copy")) {
  if (!text) return;
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    // older WebViews: a selected text area and the copy command
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.append(ta);
    ta.select();
    ok = document.execCommand("copy");
    ta.remove();
  }
  if (ok) {
    b.textContent = S.copied;
    setTimeout(() => (b.textContent = S.copyReport), 1500);
  }
}

// ------------------------------------------------- the classic's update mode

// The DFU screen's attempt: what it sends, from which files, the run's Done
// it finishes (null from a link), the attempts so far, and where the last
// one is ("starting", "asking", "not_ejected", "waiting", "seen",
// "sending", "sent", "left", "ended")
let dfu = null; // { kind, tag, folder, done, confirmed, tries, phase, end, ejected, tones }
const DFU_TRIES = 3;

// `confirmed`: Apple's version the person read on the classic for the gate
function dfuScreen(d) {
  dfu = { kind: d.kind, tag: d.tag || null, folder: d.folder || null, done: d.done || null, confirmed: d.confirmed || null, tries: 0, phase: "starting", end: null, ejected: null, tones: null };
  screen("dfu");
  dfuStart();
}

async function dfuStart() {
  if (!dfu) return;
  dfu.tries += 1;
  Object.assign(dfu, { phase: "starting", end: null, ejected: null, tones: null });
  renderDfu();
  try {
    await invoke("start_dfu", { tag: dfu.tag, folder: dfu.folder, uninstall: dfu.kind === "uninstall", confirmed: dfu.confirmed });
  } catch (e) {
    onDfu({ kind: "ended", outcome: "not_run", retry: true, report: String(e) });
  }
}

function onDfu(e) {
  if (!dfu) return;
  // the version gate in Apple's disk mode (C7 amendment 16): its screen, as
  // a first install's; It Says … starts the attempt again, told
  if (e.kind === "gate") {
    const d = dfu;
    dfu = null;
    return failScreen({ step: "ipod", code: e.code, has: e.has, needs: e.needs, can_continue: false }, { kind: d.kind, tag: d.tag, folder: d.folder, done: d.done });
  }
  if (e.kind === "not_ejected") {
    // nothing was sent: this attempt doesn't count
    dfu.tries -= 1;
    Object.assign(dfu, { phase: "not_ejected", ejected: e.ejected });
  } else if (e.kind === "ended") {
    if (e.outcome === "installed" || e.outcome === "removed") return dfuDone();
    if (e.outcome === "cancelled") return dfuClose();
    Object.assign(dfu, { phase: "ended", end: e });
  } else {
    dfu.phase = e.kind;
  }
  renderDfu();
}

// An ended attempt's words: C8's code, its system's text
function dfuOutcome(end) {
  const D = S.dfu;
  if (end.outcome === "refused") return dfu.tones === 2 ? D.refusedTwo : dfu.tones === 1 ? D.refusedOne : D.refused;
  const t = own(D.outcomes, ["send_failed", "not_run"].includes(end.outcome) ? "not_sent" : end.outcome);
  return t ? per(t) : D.outcomes.not_sent;
}

function renderDfu() {
  if (!dfu) return;
  const D = S.dfu;
  const removing = dfu.kind === "uninstall";
  setText("dfu-head", D.head);
  setText("dfu-why", removing ? D.whyRemove : D.why);
  $("dfu-steps").replaceChildren(
    ...D.steps.map((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      return li;
    })
  );
  const end = dfu.end;
  const status = {
    asking: D.linuxAsk,
    not_ejected: dfu.ejected && ejectWords(dfu.ejected),
    waiting: D.waiting,
    seen: D.release,
    sending: removing ? D.sendingRemove : D.sending,
    sent: D.listen,
    left: D.restarting,
    ended: end && dfuOutcome(end),
  }[dfu.phase];
  setText("dfu-status", status || "");
  $("dfu-status").classList.toggle("warn", dfu.phase === "ended" || dfu.phase === "not_ejected");
  // refused: one low tone or two tell a failed check from a full memory
  const asking = !!(end && end.outcome === "refused" && dfu.tones == null);
  show("dfu-one", asking);
  show("dfu-two", asking);
  setText("dfu-one", D.oneTone);
  setText("dfu-two", D.twoTones);
  const again = dfu.phase === "not_ejected" || !!(end && (end.retry || (end.outcome === "refused" && dfu.tones === 1)) && dfu.tries < DFU_TRIES);
  show("dfu-again", again);
  setText("dfu-again", S.fda.again);
  show("dfu-copy", !!(end && end.report));
  setText("dfu-copy", S.copyReport);
  // until the send, Cancel stops the watch; afterwards the iPod is on its own
  const watching = ["starting", "asking", "waiting", "seen"].includes(dfu.phase);
  setText("dfu-cancel", watching ? S.erase.cancel : S.back);
  $("dfu-cancel").disabled = ["sending", "sent", "left"].includes(dfu.phase);
  markOverflow();
}

function dfuDone() {
  const d = dfu;
  dfu = null;
  if (d.kind === "uninstall") doneSimple(S.remove.done, S.remove.doneText, null);
  else if (d.done) doneScreen(d.done, true);
  else doneSimple(S.dfu.done, "", null);
}

async function dfuCancel() {
  if (!dfu) return;
  if (["starting", "asking", "waiting", "seen"].includes(dfu.phase)) {
    try {
      await invoke("stop_install");
    } catch {
      // the attempt ends by itself
    }
    return;
  }
  dfuClose();
}

function dfuClose() {
  dfu = null;
  backToMain();
}

// ---------------------------------------------------- Remove RockWheel…

function showRemove() {
  const st = view && view.state;
  if (!st || st.kind !== "one" || !rockWheelOn(st) || run || busy || bringing || covering || ejecting) return;
  setText("remove-head", S.remove.head);
  setText("remove-text", per(S.remove.text));
  setText("remove-cancel", S.erase.cancel);
  setText("remove-go", S.remove.go);
  $("remove-go").disabled = false;
  screen("remove");
}

// The classic's through its update mode, with the latest release's images;
// the Video's and the photo's by the disk
async function removeGo() {
  const rel = latest && latest.release;
  if (view && view.classic) {
    if (!rel || !rel.tag) return;
    return dfuScreen({ kind: "uninstall", tag: rel.tag });
  }
  $("remove-go").disabled = true;
  try {
    await invoke("start_remove");
  } catch (e) {
    onRemove({ outcome: "failed", detail: String(e), report: String(e) });
  }
}

// The removal's codes, as the error screen's
const REMOVE_CODES = { nothing: "remove_nothing", unchanged: "remove_failed", damaged: "remove_damaged", failed: "remove_failed" };

function onRemove(e) {
  if (e.outcome === "removed") return doneSimple(S.remove.done, S.remove.doneText, e.ejected);
  if (e.outcome === "cancelled") {
    note = "cancelledNote";
    return backToMain();
  }
  const code = own(REMOVE_CODES, e.outcome) || e.outcome;
  failScreen({ step: "remove", code, detail: e.detail, by: e.by, can_continue: false, report: e.report });
}

// The main screen's links under the button: Remove RockWheel… and, on a
// classic with RockWheel, Reinstall Bootloader…
function renderLinks(v, classicSays) {
  const st = v.state;
  const free = !busy && !bringing && !covering && !ejecting && !appUpdating;
  const has = !classicSays && st.kind === "one" && rockWheelOn(st) && !v.not_supported;
  const rel = latest && latest.release;
  // the classic's images come with a release
  const classicReady = !v.classic || !!(rel && rel.tag && releaseAsset());
  show("remove-open", has && classicReady);
  setText("remove-open", S.remove.button);
  $("remove-open").disabled = !free;
  show("reinstall-open", has && !!v.classic && classicReady);
  setText("reinstall-open", S.reinstall.button);
  $("reinstall-open").disabled = !free;
}

function reinstallGo() {
  const rel = latest && latest.release;
  if (!view || !view.classic || !rel || !rel.tag || run || busy) return;
  dfuScreen({ kind: "install", tag: rel.tag });
}

function backToMain() {
  lastFailure = null;
  screen("main");
  refresh(true);
}

async function fromFolder() {
  if (run || busy || bringing || covering || ejecting) return;
  let folder = null;
  try {
    folder = await invoke("pick_folder");
  } catch {
    folder = null;
  }
  if (folder) start({ folder });
}

async function showAbout() {
  setText("about-title", S.aboutText.title);
  setText("about-licence", S.aboutText.licence);
  setText("about-network", S.aboutText.network);
  setText("about-close", S.aboutText.close);
  try {
    const a = await invoke("about");
    setText("about-version", S.aboutText.line(S.aboutText.version(a.version), a.system));
  } catch {
    setText("about-version", "");
  }
  show("about", true);
}

// ---------------------------------------------------------------- Send Logs
// The iPod's own logs (rw_core::logs): read by their names for the sheet,
// shown as they go, then zipped into Downloads and handed to the mail program
// or a GitHub issue, which the person sends. A RockWheel iPod's only.

let logsView = null; // the last logs_preview answer
let logsError = ""; // why there is none: busy, read, no_ipod
let logsTab = 0; // the file the preview shows
let logsHide = true; // names and paths left out
let logsBusy = false; // reading, or saving and handing over
let sentView = null; // the last logs_send answer
let sheetFrom = null; // the button a sheet returns the focus to

function rockWheelOn(st) {
  return !!st && ["rockwheel", "unfinished"].includes(st.installed.kind);
}

// Send Logs is offered for the RockWheel iPod shown, while nothing else
// reads or writes it
function canSendLogs() {
  return rockWheelOn(optionsIpod()) && !busy && !run && !bringing && !covering && !ejecting && !ejectAsked && !appUpdating;
}

// A size as the Finder shows a small one: KB under a megabyte, else MB with
// one decimal, in the language's digits
function sizeText(b) {
  const L = S.logs;
  if (b < 1e6) return L.kb(I18N.number(Math.max(1, Math.round(b / 1e3)), I18N.current));
  return L.mb(I18N.number(b / 1e6, I18N.current, { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

// what each file holds
const LOG_WHAT = { "health.log": "health", "crash.log": "crash", "accessory.log": "accessory", "drive.txt": "drive" };

function logWhat(name) {
  const W = S.logs.what;
  const own = LOG_WHAT[name];
  if (own) return W[own];
  const of = name.replace(".old.", ".");
  return LOG_WHAT[of] ? W.older(of) : "";
}

function renderLogs() {
  const L = S.logs;
  setText("logs-title", L.head);
  setText("logs-sub", L.sub);
  const v = logsView;
  const read = v ? v.files.filter((f) => !f.too_big) : [];
  show("logs-files", !!v && v.files.length > 0);
  show("logs-hide-row", read.length > 0);
  show("logs-note-field", read.length > 0);
  show("logs-preview", read.length > 0);
  const status = $("logs-status");
  status.className = "status";
  if (!v) {
    status.textContent = logsError ? (logsError === "busy" ? L.busy : L.readFailed) : L.reading;
    if (logsError) status.className = "status bad";
  } else if (!read.length) {
    status.textContent = L.none;
  } else {
    status.textContent = sentView && sentView.error ? L.saveFailed : "";
    if (sentView && sentView.error) status.className = "status bad";
  }
  if (v) {
    const rows = v.files.map((f) => {
      const r = el("div", "f");
      r.append(el("span", "n", f.name), el("span", "w", f.too_big ? L.tooBig : logWhat(f.name)), el("span", "z", sizeText(f.size)));
      return r;
    });
    if (read.length) {
      const sum = el("div", "f sum");
      sum.append(el("span", "w", v.zip_name), el("span", "z", L.about(sizeText(logsHide ? v.zip_hidden : v.zip_raw))));
      rows.push(sum);
    }
    $("logs-files").replaceChildren(...rows);
  }
  setText("logs-hide-label", L.hide);
  setText("logs-hide-text", v ? L.named(v.named_lines) : "");
  setText("logs-hide-car", v && v.car_lines ? L.car : "");
  // the preview then shows the email's text, not the issue's
  setText("logs-hide-github", v && !logsHide ? L.githubHides : "");
  $("logs-hide").setAttribute("aria-checked", logsHide ? "true" : "false");
  $("logs-hide").disabled = logsBusy;
  setText("logs-note-label", L.note);
  setText("logs-note-public", L.notePublic);
  $("logs-note").placeholder = L.placeholder;
  setText("logs-preview-label", L.preview);
  if (v && read.length) {
    logsTab = Math.min(logsTab, read.length - 1);
    $("logs-tabs").replaceChildren(
      ...read.map((f, i) => {
        const b = el("button", i === logsTab ? "on" : "", f.name);
        b.type = "button";
        b.setAttribute("aria-pressed", i === logsTab ? "true" : "false");
        b.addEventListener("click", () => {
          logsTab = i;
          renderLogs();
        });
        return b;
      })
    );
    const pre = $("logs-text");
    if (logsHide) {
      pre.replaceChildren(...v.hidden[logsTab].parts.map((p) => (p.m ? el("mark", "", p.t) : document.createTextNode(p.t))));
    } else {
      pre.textContent = v.raw[logsTab];
    }
    setText("logs-legend", logsHide ? L.legend : L.legendRaw);
  }
  setText("logs-ways", L.ways);
  setText("logs-cancel", L.cancel);
  setText("logs-github", L.github);
  setText("logs-email", L.email);
  const off = logsBusy || !read.length;
  $("logs-github").disabled = off;
  $("logs-email").disabled = off;
}

async function openLogs(from) {
  if (!canSendLogs() || !$("logs").hidden) return;
  closeReport(false);
  sheetFrom = from || $("send-logs");
  logsView = null;
  logsError = "";
  logsTab = 0;
  logsHide = true;
  sentView = null;
  $("logs-note").value = "";
  $("logs-preview").open = false;
  logsBusy = true;
  renderLogs();
  show("logs", true);
  $("logs-cancel").focus();
  try {
    logsView = await invoke("logs_preview");
  } catch (e) {
    logsError = String(e);
  }
  logsBusy = false;
  if (!$("logs").hidden) renderLogs();
}

function closeLogs() {
  show("logs", false);
  if (sheetFrom && !sheetFrom.hidden) sheetFrom.focus();
}

async function sendLogs(how) {
  if (logsBusy || !logsView) return;
  logsBusy = true;
  sentView = null;
  renderLogs();
  let res = null;
  try {
    res = await invoke("logs_send", { how, hide: logsHide, note: $("logs-note").value });
  } catch (e) {
    sentView = { error: String(e) };
  }
  logsBusy = false;
  // no result, or the mail program's message closed unsent: the sheet again
  if (!res || res.way === "cancelled") return renderLogs();
  sentView = res;
  show("logs", false);
  renderSent();
  show("sent", true);
  $("sent-done").focus();
}

// The zip's name in its own type inside the sentence
function withZip(id, message, zip) {
  const mark = "\u0001";
  const [before, after] = message(mark).split(mark);
  $(id).replaceChildren(document.createTextNode(before || ""), el("span", "zipname", zip), document.createTextNode(after || ""));
}

function renderSent() {
  const r = sentView;
  if (!r || r.error) return;
  const M = S.logs.mail;
  const I = S.logs.issue;
  const issue = r.way === "issue" || r.way === "no_browser";
  setText("sent-title", issue ? I.head : M.head);
  withZip("sent-saved", (zip) => S.logs.saved({ zip, hidden: r.hidden ? "yes" : "no" }), r.zip);
  const steps = $("sent-steps");
  steps.hidden = r.way !== "issue";
  steps.replaceChildren(...(r.way === "issue" ? I.steps.map((s) => el("li", "", s)) : []));
  const notice = $("sent-notice");
  notice.className = issue ? "notice warn" : "notice";
  setText("sent-mark", issue ? "!" : "i");
  const address = "s.sarkisian@mail.com";
  let text, n1, n2;
  if (r.way === "issue") [text, n1, n2] = [I.opened, I.publicHead, I.public];
  else if (r.way === "no_browser") [text, n1, n2] = [I.noBrowser("github.com/ssarkisy/RockWheel/issues"), I.publicHead, I.public];
  else if (r.way === "attached") [text, n1, n2] = [per(M.composed), M.ifMissing, M.anyAccount(address)];
  else if (r.way === "maybe") [text, n1, n2] = [M.composedNote, M.ifMissing, M.anyAccount(address)];
  else if (r.way === "mailto") [text, n1, n2] = [M.composedNote, M.dragIn, M.anyAccount(address)];
  else [text, n1, n2] = [M.noApp(address), "", ""];
  setText("sent-text", text);
  setText("sent-n1", n1);
  setText("sent-n2", n2);
  notice.hidden = !n1 && !n2;
  setText("sent-reveal", per(S.showIn));
  setText("sent-done", S.logs.done);
}

function closeSent() {
  show("sent", false);
  if (sheetFrom && !sheetFrom.hidden) sheetFrom.focus();
}

// ------------------------------------------------- Options › Damaged files

// The report of the iPod shown (logs.rs damaged_state), asked after each
// reading of the Covers card, whose pictures and songs it takes: { key, report }
let damagedSeen = null;
let damagedReading = false;
// which lists and folders of the report are open, by their place
let reportOpen = {};
const SHOWN = 5;

async function readDamaged(fresh) {
  const st = optionsIpod();
  const key = rockWheelOn(st) ? ipodKey(st) : null;
  if (!key) {
    if (damagedSeen) {
      damagedSeen = null;
      renderOptions();
    }
    return;
  }
  if (damagedReading || busy || run || covering || bringing || ejecting || ejectAsked) return;
  damagedReading = true;
  let report = null;
  try {
    report = (await invoke("damaged_state", { fresh: !!fresh || !damagedSeen || damagedSeen.key !== key })) || null;
  } catch {
    report = null;
  }
  damagedReading = false;
  const now = optionsIpod();
  if (now && ipodKey(now) === key) {
    if (!damagedSeen || damagedSeen.key !== key) reportOpen = {};
    damagedSeen = { key, report };
    renderOptions();
    if (!$("report").hidden) renderReport();
  }
}

function damagedReport() {
  const st = optionsIpod();
  return damagedSeen && st && damagedSeen.key === ipodKey(st) ? damagedSeen.report : null;
}

const groupOf = (r, kind) => (r ? r.groups.find((g) => g.kind === kind) : null);
const totalOf = (r, kind) => (groupOf(r, kind) || { total: 0 }).total;

function renderDamaged(hasRw) {
  const D = S.options.damaged;
  const r = damagedReport();
  show("damaged-opt", hasRw && !!r);
  if (!r) return;
  setText("damaged-title", D.title);
  const songs = totalOf(r, "left_out") + totalOf(r, "not_played") + totalOf(r, "froze");
  const albums = totalOf(r, "noise");
  const pictures = totalOf(r, "pictures");
  let line = D.none;
  if (songs && albums) line = D.both({ songs, albums });
  else if (songs) line = D.songs(songs);
  else if (albums) line = D.albums(albums);
  else if (pictures) line = D.pictures(pictures);
  const lineEl = $("damaged-line");
  lineEl.textContent = line;
  lineEl.className = `s dmg-line ${songs || albums || pictures ? "warn" : "ok"}`;
  setText("damaged-review", D.review);
  show("damaged-act", r.groups.length > 0 || r.unplugged > 0);
  setText("damaged-under", per(D.under));
}

// "24 November", and the year when it isn't this one
function dayText(iso) {
  if (!iso) return "";
  try {
    const d = new Date(`${iso}T12:00:00`);
    const opts = { day: "numeric", month: "long" };
    if (d.getFullYear() !== new Date().getFullYear()) opts.year = "numeric";
    return new Intl.DateTimeFormat(I18N.current, opts).format(d);
  } catch {
    return iso;
  }
}

const pathText = (parts) => (parts || []).join(" › ");
const meta = (...parts) => parts.filter((p) => p);

// a row's second line: its parts each isolated, so that on a right-to-left
// page a Latin path and a number keep their places
function metaLine(parts) {
  const line = el("div", "mt");
  parts.forEach((p, i) => {
    if (i) line.append(" · ");
    line.append(el("span", "", p));
  });
  return line;
}

function revealButton(path) {
  const b = el("button", "link", per(S.showIn));
  b.type = "button";
  b.addEventListener("click", () => invoke("logs_reveal", { what: path }).catch(() => {}));
  return b;
}

// a file's row: its name, and what the report knows of it
function itemRow(g, item, sub) {
  const R = S.report;
  const row = el("div", sub ? "dmg-row sub" : "dmg-row");
  if (!sub && g.clusters) row.append(el("span", "chev"));
  const what = el("div", "what");
  // a synced song with its artist, as in the album rows
  const name = item.format ? R.frozeFile({ format: item.format, size: sizeText(item.bytes || 0) }) : item.synced && item.artist && !sub ? `${item.name} — ${item.artist}` : item.name;
  what.append(el("div", "nm", name));
  const how = item.how ? R.how(item.how) : "";
  const now = item.now ? R.now(item.now) : "";
  const size = item.bytes != null && !item.format && !item.synced && ["left_out", "froze"].includes(g.kind) ? sizeText(item.bytes) : "";
  let m;
  if (item.synced) m = meta(sub ? "" : R.synced, how, dayText(item.date));
  else if (item.picture) m = meta(pathText(item.parent), R.picture(item.picture));
  else if (sub) m = meta(how, dayText(item.date), now);
  else m = meta(pathText(item.parent), sub ? "" : size, how, dayText(item.date), now);
  if (m.length) what.append(metaLine(m));
  row.append(what);
  if (sub && size) row.append(el("span", "n", size));
  if (item.reveal) row.append(revealButton(item.reveal));
  return row;
}

// "Show 13 More Songs": the group's kind of file
function moreText(kind, n) {
  const R = S.report.more;
  if (kind === "noise") return R.albums(n);
  if (kind === "pictures") return R.pictures(n);
  if (kind === "froze") return R.files(n);
  return R.songs(n);
}

function moreRow(text, open, inTree) {
  const row = el("div", inTree ? "dmg-row more sub" : "dmg-row more");
  const b = el("button", "link", text);
  b.type = "button";
  b.addEventListener("click", () => {
    open();
    renderReport();
  });
  row.append(b);
  return row;
}

const countOf = (row) => (row.t === "file" ? 1 : row.items.length);

// a folder's or an album's row, which opens in place to its files
function clusterRows(g, row, key) {
  const R = S.report;
  const open = !!reportOpen[key];
  const head = el("div", "dmg-row");
  const chev = el("button", "chev", open ? "▼" : "▶");
  chev.type = "button";
  chev.setAttribute("aria-expanded", open ? "true" : "false");
  const what = el("div", "what");
  const n = row.items.length;
  let name, m;
  if (row.t === "album") {
    name = row.artist ? `${row.album} — ${row.artist}` : row.album;
    m = [R.syncedSongs(n)];
  } else {
    name = row.name;
    const count = g.kind === "left_out" && !damagedReport().listed ? R.songsNamed(n) : row.of == null ? R.songs(n) : row.of <= n ? R.allOf(n) : R.ofIts({ n, total: row.of });
    m = meta(pathText(row.parent), count);
  }
  chev.setAttribute("aria-label", name);
  what.append(el("div", "nm", name), metaLine(m));
  head.append(chev, what);
  if (row.t === "folder") head.append(revealButton(row.reveal));
  chev.addEventListener("click", () => {
    reportOpen[key] = !open;
    renderReport();
  });
  const out = [head];
  if (open) {
    const all = !!reportOpen[`${key}+`];
    const items = all ? row.items : row.items.slice(0, SHOWN);
    out.push(...items.map((it) => itemRow(g, it, true)));
    if (!all && row.items.length > SHOWN) out.push(moreRow(moreText(g.kind, row.items.length - SHOWN), () => (reportOpen[`${key}+`] = true), true));
  }
  return out;
}

function listOf(g) {
  const list = el("div", g.clusters ? "dmg-list tree" : "dmg-list");
  const all = !!reportOpen[g.kind];
  const rows = all ? g.rows : g.rows.slice(0, SHOWN);
  rows.forEach((row, i) => {
    if (row.t === "file") list.append(itemRow(g, row.item, false));
    else list.append(...clusterRows(g, row, `${g.kind}/${i}`));
  });
  if (!all && g.rows.length > SHOWN) {
    const hidden = g.rows.slice(SHOWN).reduce((s, r) => s + countOf(r), 0);
    list.append(moreRow(moreText(g.kind, hidden), () => (reportOpen[g.kind] = true), false));
  }
  return list;
}

// where the iPod named only some, or the list was cut
function namedLine(r, g) {
  const R = S.report.named;
  if (g.kind === "not_played") return g.unnamed_plays ? R.plays(g.unnamed_plays) : "";
  if (g.named >= g.total) return "";
  if (g.kind === "noise") return R.albums({ n: g.named, total: g.total });
  if (g.kind === "left_out" && !r.listed) return R.some({ n: g.named, total: g.total });
  if (r.listed && ["left_out", "froze"].includes(g.kind)) return R.list({ n: g.named, total: g.total });
  return "";
}

// "synced", "sideloaded" or "both" (also for a group that names none)
function songsOf(g) {
  const synced = g.rows.some((r) => r.t === "album" || (r.t === "file" && r.item.synced));
  const sideloaded = g.rows.some((r) => r.t === "folder" || (r.t === "file" && !r.item.synced));
  return synced === sideloaded ? "both" : synced ? "synced" : "sideloaded";
}

function groupBox(r, g) {
  const G = S.report.groups[g.kind];
  const box = el("div", "dmg-group");
  const head = el("div", "dmg-head");
  head.append(el("span", "t", G.title), el("span", "c", I18N.number(g.total, I18N.current)));
  box.append(head, el("div", "s", G.text(g.total)));
  if (g.rows.length) box.append(listOf(g));
  const named = namedLine(r, g);
  if (named) box.append(el("p", "dmg-named", named));
  // not_played's advice is for what it lists: synced songs, sideloaded files, or both
  let say = per(G.advice);
  if (typeof say === "function") say = say(songsOf(g));
  const advice = el("p", "advice", say);
  if (g.kind === "cant_show") {
    // the card's own button, which makes covers for every sideloaded song
    const st = optionsIpod();
    const seen = coversSeen && st && coversSeen.key === ipodKey(st) ? coversSeen.state : null;
    const n = seen ? seen.sideloaded : 0;
    const go = el("button", "link", n ? S.options.covers.goCount(n) : S.options.covers.go);
    go.type = "button";
    go.disabled = !!covering || busy || bringing || !!run || ejecting || !!appUpdating;
    go.addEventListener("click", () => {
      closeReport(false);
      extCovers();
      $("extcovers-go").focus();
    });
    advice.append(" ", go);
  }
  box.append(advice);
  return box;
}

function renderReport() {
  const R = S.report;
  const r = damagedReport();
  setText("report-title", R.head);
  setText("report-send", S.sendLogs);
  setText("report-done", S.logs.done);
  $("report-send").disabled = !canSendLogs();
  if (!r) {
    setText("report-sub", "");
    $("report-groups").replaceChildren();
    $("report-foot").replaceChildren();
    return;
  }
  setText("report-sub", R.sub({ since: r.since ? dayText(r.since) : "none" }));
  const boxes = r.groups.map((g) => groupBox(r, g));
  if (!boxes.length) boxes.push(el("p", "dmg-none", S.options.damaged.none));
  $("report-groups").replaceChildren(...boxes);
  const foot = [];
  if (r.unplugged) foot.push(el("p", "", R.unplugged(r.unplugged)));
  foot.push(el("p", "", R.limits));
  $("report-foot").replaceChildren(...foot);
}

function openReport() {
  if (!damagedReport()) return;
  sheetFrom = $("damaged-review");
  renderReport();
  show("report", true);
  $("report-done").focus();
}

function closeReport(refocus = true) {
  if ($("report").hidden) return;
  show("report", false);
  if (refocus && sheetFrom && !sheetFrom.hidden) sheetFrom.focus();
}

// ---------------------------------------------------------------- language

const LANG_KEY = "rockwheel.language"; // "auto", or a catalog's tag
let systemLangs = [];

// "auto", or a language this build has: one saved by another build that
// this one hasn't is Automatic, as the picker then shows
function savedLanguage() {
  let v = null;
  try {
    v = localStorage.getItem(LANG_KEY);
  } catch {
    // nothing kept
  }
  return v && I18N.LANGS.some((l) => l[0] === v) ? v : "auto";
}

function saveLanguage(v) {
  try {
    localStorage.setItem(LANG_KEY, v);
  } catch {
    // remembered for this session only
  }
}

// ---------------------------------------------------------------- Last.fm

// Options › Last.fm. The helper (agent/) sends; the window shows its state
// (lastfm_state), signs in and out through it, and sets its switches.
let lf = null; // the last lastfm_state answer
let lfSigning = false; // a sign-in waits for the browser
let lfPage = null; // Last.fm's page for that sign-in
let lfError = ""; // the last sign-in's or switch's failure
let lfBusy = false; // a switch is being applied
let lfAside = false; // "Set Them Aside" runs

async function refreshLastfm() {
  if (platform === "linux") return;
  try {
    lf = await invoke("lastfm_state");
  } catch {
    lf = null;
  }
  renderLastfm();
  if (!$("ahead").hidden) renderAhead();
}

// "today at 15:40", in the window's language and the computer's zone
function lfWhen(at) {
  const d = new Date(at * 1000);
  const now = new Date();
  const midnight = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round((midnight(now) - midnight(d)) / 86400000);
  const loc = I18N.current;
  const time = new Intl.DateTimeFormat(loc, { hour: "numeric", minute: "2-digit" }).format(d);
  const date = new Intl.DateTimeFormat(loc, { day: "numeric", month: "long" }).format(d);
  const day = days === 0 ? "today" : days === 1 ? "yesterday" : "earlier";
  return S.lastfm.agent.when({ day, time, date });
}

// The last send, as the helper's menu says it
function lfLast(l) {
  const a = S.lastfm.agent;
  const t = {
    not_signed_in: a.notSignedIn,
    sign_in_again: a.signInAgain,
    no_api_account: a.noApi,
    network: a.network,
    daily_limit: a.dailyLimit,
  }[l.trouble];
  if (t) return t;
  if (l.trouble === "failed") return S.lastfm.failed(l.detail || "");
  if (l.nothing_new) return a.allSent({ when: lfWhen(l.at) });
  return l.accepted > 0 ? a.sent({ n: l.accepted, when: lfWhen(l.at) }) : a.nothing({ when: lfWhen(l.at) });
}

// A switch's failure in the person's words
function lfFailure(e) {
  const t = String(e);
  if (t === "misplaced") return S.lastfm.moveFirst;
  if (t.startsWith("login: ")) return S.lastfm.loginFailed(t.slice(7));
  return S.lastfm.failed(t);
}

function renderLastfm() {
  const L = S.lastfm;
  setText("lastfm-title", L.send);
  setText("lastfm-text", per(L.text));
  const sw = $("lastfm-switch");
  const usable = !!lf && lf.available && lf.api;
  const on = !!lf && lf.enabled && !!lf.account;
  // from a disk image or outside Applications it can only be turned off
  sw.disabled = !usable || lfBusy || lfSigning || (!!lf && lf.misplaced && !on);
  sw.setAttribute("aria-checked", on || lfSigning ? "true" : "false");
  const hint = !lf ? "" : !usable ? L.agent.noApi : lf.misplaced ? [L.moveFirst, lfError].filter(Boolean).join(" ") : lfError;
  setText("lastfm-hint", hint);
  show("lastfm-hint", !!hint);

  show("lastfm-wait", lfSigning);
  setText("lastfm-page", L.openPage);
  setText("lastfm-cancel", L.cancel);
  $("lastfm-page").disabled = !lfPage;
  if (lfSigning) {
    setText("lastfm-status", L.signingIn);
    $("lastfm-status").className = "status";
  }

  show("lastfm-on", on && !lfSigning);
  if (on) {
    setText("lastfm-account", L.signedIn(lf.account));
    setText("lastfm-signout", L.signOut);
    setText("lastfm-login-label", L.atLogin);
    setText("lastfm-notify-label", L.notify);
    $("lastfm-login").setAttribute("aria-checked", lf.at_login ? "true" : "false");
    $("lastfm-notify").setAttribute("aria-checked", lf.notify ? "true" : "false");
    for (const id of ["lastfm-login", "lastfm-notify", "lastfm-signout"]) $(id).disabled = lfBusy;
  }
  // on here and off in the system: the line under the switch, until the
  // helper sees them on again
  const off = !!(on && lf.notify && lf.notifications_off);
  show("lastfm-notify-off", off);
  if (off) {
    setText("lastfm-notify-off-text", lf.notifications_off === "preferences" ? L.notifyOffOld : L.notifyOff);
    setText("lastfm-notify-open", lf.notifications_off === "preferences" ? L.notifyOpenOld : L.notifyOpen);
  }

  // what happened last, and the one thing to do about it
  let status = "";
  let act = null;
  if (lf && lf.misplaced) {
    // the hint says why; nothing starts from here until it is moved
    act = ["move", L.move];
  } else if (!lfSigning && on) {
    const l = lf.last;
    if (!lf.running && lf.stopped) {
      status = L.stopped;
      act = ["start", L.start];
    } else if (lf.sending) {
      status = L.agent.sending;
    } else if (l && l.at) {
      const lines = [lfLast(l)];
      if (l.log_kept) lines.push(L.logKept);
      if (l.ahead && l.ahead.length) lines.push(L.ahead(l.ahead.length));
      else if (l.waiting > 0) lines.push(L.waitingPlays(l.waiting));
      if (l.too_old > 0) lines.push(L.tooOld(l.too_old));
      status = lines.join("\n");
      if (l.trouble === "sign_in_again" || l.trouble === "not_signed_in") act = ["signin", L.signInAgain];
      else if (l.ahead && l.ahead.length) act = ["review", L.review];
    } else {
      status = S.lastfm.agent.waiting;
    }
  }
  if (!lfSigning) {
    setText("lastfm-status", status);
    $("lastfm-status").className = "status";
  }
  show("lastfm-acts", !!act);
  if (act) {
    const b = $("lastfm-act");
    b.dataset.act = act[0];
    b.textContent = act[1];
    // moving the app quits this copy: never during an install or update
    b.disabled = lfBusy || (act[0] === "move" && !!run);
  }
}

async function lfSet(args) {
  lfBusy = true;
  lfError = "";
  renderLastfm();
  try {
    await invoke("lastfm_set", args);
  } catch (e) {
    lfError = lfFailure(e);
  }
  lfBusy = false;
  await refreshLastfm();
}

async function lfSignIn() {
  lfSigning = true;
  lfPage = null;
  lfError = "";
  renderLastfm();
  let name = null;
  try {
    name = await invoke("lastfm_sign_in");
  } catch (e) {
    if (String(e) !== "cancelled") lfError = S.lastfm.signInFailed(String(e));
  }
  lfSigning = false;
  lfPage = null;
  if (name) {
    // signed in: sending on, with its start at login
    await lfSet({ enabled: true });
  } else {
    await refreshLastfm();
  }
}

async function lfToggle() {
  if (!lf || lfBusy || lfSigning) return;
  const on = lf.enabled && !!lf.account;
  if (on) return lfSet({ enabled: false });
  if (!lf.account) return lfSignIn();
  return lfSet({ enabled: true });
}

async function lfAct() {
  const what = $("lastfm-act").dataset.act;
  if (what === "start") {
    lfBusy = true;
    renderLastfm();
    try {
      await invoke("lastfm_start");
    } catch (e) {
      lfError = lfFailure(e);
    }
    lfBusy = false;
    await refreshLastfm();
  } else if (what === "signin") {
    await lfSignIn();
  } else if (what === "review") {
    openAhead();
  } else if (what === "move") {
    lfBusy = true;
    lfError = "";
    renderLastfm();
    try {
      // on success this copy quits and the moved one opens
      await invoke("lastfm_move_to_applications");
    } catch (e) {
      // a refusal by macOS's App Management, or a copy that isn't this
      // person's to replace: what to do instead
      const why = String(e);
      lfError = why === "app_management" ? S.lastfm.moveDenied : why === "not_yours" ? S.lastfm.moveNotYours : S.lastfm.moveFailed(why);
    }
    lfBusy = false;
    await refreshLastfm();
  }
}

// ---- plays logged far ahead: each one's time beside the computer's

let aheadService = "lastfm"; // "lastfm" or "listenbrainz"

function aheadSource() {
  return aheadService === "listenbrainz" ? lb : lf;
}

function renderAhead() {
  const A = S.lastfm.aheadSheet;
  const src = aheadSource();
  const l = src && src.last;
  const plays = (l && l.ahead) || [];
  const loc = I18N.current;
  const full = new Intl.DateTimeFormat(loc, { dateStyle: "medium", timeStyle: "short" });
  const zone = (l && l.zone) || Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  setText("ahead-title", A.head);
  setText("ahead-text", A.text(full.format(new Date((src ? src.now : Date.now() / 1000) * 1000)), zone));
  setText("ahead-logged", A.logged);
  setText("ahead-song", A.song);
  $("ahead-rows").replaceChildren(
    ...plays.map((p) => {
      const tr = document.createElement("tr");
      const t = document.createElement("td");
      t.textContent = full.format(new Date(p.utc * 1000));
      const song = document.createElement("td");
      song.textContent = `${p.artist} – ${p.title}`;
      song.dir = "auto";
      tr.append(t, song);
      return tr;
    })
  );
  setText("ahead-note", A.note);
  setText("ahead-keep", A.keep);
  setText("ahead-aside", A.setAside);
  // setting them aside sends from the iPod now: after an install or update
  // and not while playlist folders are being written to it
  $("ahead-aside").disabled = lfAside || !plays.length || !!run || bringing;
  $("ahead-keep").disabled = lfAside;
}

function openAhead(service = "lastfm") {
  aheadService = service;
  setText("ahead-status", "");
  renderAhead();
  show("ahead", true);
  $("ahead-keep").focus();
}

function closeAhead() {
  show("ahead", false);
  $(aheadService === "listenbrainz" ? "lb-act" : "lastfm-act").focus();
}

async function setAside() {
  lfAside = true;
  setText("ahead-status", "");
  renderAhead();
  const src = aheadSource();
  const ipodName = (src && src.last && src.last.ipod) || "";
  let res = null;
  try {
    res =
      aheadService === "listenbrainz"
        ? await invoke("listenbrainz_send_now", { discardAhead: true, ipod: ipodName })
        : await invoke("lastfm_set_aside", { ipod: ipodName });
  } catch (e) {
    setText("ahead-status", S.lastfm.failed(String(e)));
  }
  lfAside = false;
  await Promise.all([refreshLastfm(), refreshListenbrainz()]);
  if (res && res.ipod === false) setText("ahead-status", S.lastfm.aheadSheet.needsIpod);
  else if (res && res.busy) setText("ahead-status", S.lastfm.agent.sending);
  else if (res) closeAhead();
  else renderAhead();
}

// ------------------------------------------------------------ ListenBrainz

let lb = null;
let lbFormOpen = false;
let lbTokenVisible = false;
let lbBusy = false;
let lbSendingNow = false;
let lbImporting = false;
let lbImportCount = 0;
let lbImportMsg = "";
let lbImportOk = false;
let lbError = "";
let lbFormError = "";

async function refreshListenbrainz() {
  try {
    lb = await invoke("listenbrainz_state");
  } catch {
    lb = null;
  }
  renderListenbrainz();
  if (!$("ahead").hidden && aheadService === "listenbrainz") renderAhead();
}

function lbServerHost(url) {
  if (!url || url === "https://api.listenbrainz.org") return "";
  try {
    return new URL(url).host || url;
  } catch {
    return url;
  }
}

function lbLastText(l) {
  const a = S.lastfm.agent;
  const B = S.listenbrainz;
  if (l.trouble === "not_signed_in" || l.trouble === "sign_in_again") return B.tokenRequired;
  if (l.trouble === "network") return a.network.replace("Last.fm", "ListenBrainz");
  if (l.trouble === "failed") return B.failed(l.detail || "");
  if (l.nothing_new) return a.allSent({ when: lfWhen(l.at) });
  return l.accepted > 0 ? a.sent({ n: l.accepted, when: lfWhen(l.at) }) : a.nothing({ when: lfWhen(l.at) });
}

function renderListenbrainz() {
  if (!S || !S.listenbrainz) return;
  const B = S.listenbrainz;
  const L = S.lastfm;
  setText("lb-title", B.send);
  setText("lb-text", per(B.text));

  const sw = $("lb-switch");
  const usable = !!lb && lb.available;
  const signedIn = !!lb && !!lb.account;
  const on = usable && signedIn && (lb.auto_send ? lb.enabled : true);
  sw.disabled = !usable || lbBusy || lbImporting || (!!lb && lb.auto_send && lb.misplaced && !on);
  sw.setAttribute("aria-checked", on || lbFormOpen ? "true" : "false");

  const hint = !lb ? "" : lb.auto_send && lb.misplaced ? [L.moveFirst, lbError].filter(Boolean).join(" ") : lbError;
  setText("lb-hint", hint);
  show("lb-hint", !!hint);

  show("lb-form", lbFormOpen);
  if (lbFormOpen) {
    setText("lb-token-label", B.tokenLabel);
    setText("lb-token-help", B.tokenHelp);
    setText("lb-open-settings", B.openSettings);
    setText("lb-token-toggle", lbTokenVisible ? B.hideToken : B.showToken);
    $("lb-token-toggle").setAttribute("aria-pressed", lbTokenVisible ? "true" : "false");
    $("lb-token").type = lbTokenVisible ? "text" : "password";
    setText("lb-url-label", B.serverLabel);
    setText("lb-save", lbBusy ? B.saving : B.save);
    setText("lb-cancel", B.cancel);
    setText("lb-form-error", lbFormError);
    for (const id of ["lb-token", "lb-url", "lb-save", "lb-cancel", "lb-token-toggle", "lb-open-settings"]) {
      $(id).disabled = lbBusy;
    }
  }

  show("lb-on", signedIn && !lbFormOpen);
  if (signedIn && !lbFormOpen) {
    const host = lbServerHost(lb.api_url);
    setText("lb-account", host ? B.signedInAt(lb.account, host) : B.signedIn(lb.account));
    setText("lb-signout", B.signOut);
    $("lb-signout").disabled = lbBusy || lbImporting;
    show("lb-login-row", lb.auto_send && lb.enabled);
    show("lb-notify-row", lb.auto_send && lb.enabled);
    if (lb.auto_send && lb.enabled) {
      setText("lb-login-label", L.atLogin);
      setText("lb-notify-label", L.notify);
      $("lb-login").setAttribute("aria-checked", lb.at_login ? "true" : "false");
      $("lb-notify").setAttribute("aria-checked", lb.notify ? "true" : "false");
      $("lb-login").disabled = lbBusy;
      $("lb-notify").disabled = lbBusy;
    }
  }

  let status = "";
  let act = null;
  if (lb && lb.auto_send && lb.misplaced) {
    act = ["move", L.move];
  } else if (!lbFormOpen && signedIn && (on || !lb.auto_send)) {
    const l = lb.last;
    if (lb.auto_send && lb.enabled && !lb.running && lb.stopped) {
      status = L.stopped;
      act = ["start", L.start];
    } else if (lbSendingNow || (lb.auto_send && lb.sending)) {
      status = B.sending;
    } else if (l && l.at) {
      const lines = [lbLastText(l)];
      if (l.log_kept) lines.push(L.logKept);
      if (l.ahead && l.ahead.length) lines.push(L.ahead(l.ahead.length));
      else if (l.waiting > 0) lines.push(L.waitingPlays(l.waiting));
      status = lines.join("\n");
      if (l.trouble === "sign_in_again" || l.trouble === "not_signed_in") act = ["signin", L.signInAgain];
      else if (l.ahead && l.ahead.length) act = ["review", L.review];
    } else if (lb.auto_send && lb.enabled) {
      status = L.agent.waiting;
    }
  }
  setText("lb-status", status);
  $("lb-status").className = "status";

  const st = optionsIpod();
  const hasRockWheel = !!st && ["rockwheel", "unfinished"].includes(st.installed.kind);
  const ipodBusy = busy || bringing || !!run || !!covering || ejecting || !!appUpdating;
  const showTools = signedIn && !lbFormOpen;
  show("lb-act", !!act);
  if (act) {
    const b = $("lb-act");
    b.dataset.act = act[0];
    b.textContent = act[1];
    b.disabled = lbBusy || (act[0] === "move" && !!run);
  }
  show("lb-send-now", showTools);
  show("lb-import", showTools);
  show("lb-acts", !!act || showTools);
  if (showTools) {
    setText("lb-send-now", B.sendNow);
    $("lb-send-now").disabled = lbBusy || lbSendingNow || lbImporting || ipodBusy || !hasRockWheel;
    setText("lb-import", lbImporting ? (lbImportCount > 0 ? B.importingCount(lbImportCount) : B.importing) : B.importButton);
    $("lb-import").disabled = lbBusy || lbSendingNow || lbImporting || ipodBusy || !hasRockWheel;
  }

  const impText = lbImporting
    ? lbImportCount > 0
      ? B.importingCount(lbImportCount)
      : B.importing
    : signedIn && !hasRockWheel && !lbImportMsg
    ? B.needsIpod
    : lbImportMsg;
  setText("lb-import-status", impText);
  $("lb-import-status").className = lbImportMsg ? (lbImportOk ? "status ok" : "status bad") : "status";
}

function lbOpenForm() {
  lbFormOpen = true;
  lbTokenVisible = false;
  lbFormError = "";
  lbError = "";
  $("lb-token").value = "";
  $("lb-token").removeAttribute("aria-invalid");
  $("lb-url").removeAttribute("aria-invalid");
  $("lb-url").value = lb && lb.api_url && lb.api_url !== "https://api.listenbrainz.org" ? lb.api_url : "";
  renderListenbrainz();
  $("lb-token").focus();
}

function lbCloseForm() {
  lbFormOpen = false;
  lbFormError = "";
  $("lb-token").value = "";
  $("lb-token").removeAttribute("aria-invalid");
  $("lb-url").removeAttribute("aria-invalid");
  renderListenbrainz();
  $("lb-switch").focus();
}

function lbValidateUrlField() {
  const raw = $("lb-url").value.trim();
  if (!raw) {
    $("lb-url").removeAttribute("aria-invalid");
    return true;
  }
  const ok = /^https?:\/\/[^\s/?#]+/i.test(raw);
  if (!ok) {
    $("lb-url").setAttribute("aria-invalid", "true");
    lbFormError = S.listenbrainz.serverInvalid;
    setText("lb-form-error", lbFormError);
  } else {
    $("lb-url").removeAttribute("aria-invalid");
  }
  return ok;
}

async function lbSet(args) {
  lbBusy = true;
  lbError = "";
  renderListenbrainz();
  try {
    await invoke("listenbrainz_set", args);
  } catch (e) {
    lbError = lfFailure(e);
  }
  lbBusy = false;
  await Promise.all([refreshListenbrainz(), refreshLastfm()]);
}

async function lbToggle() {
  if (!lb || lbBusy || lbImporting) return;
  if (lbFormOpen) return lbCloseForm();
  if (!lb.account) return lbOpenForm();
  if (!lb.auto_send) {
    // Linux: no background agent; switch signs out or opens token setup
    lbBusy = true;
    renderListenbrainz();
    try {
      await invoke("listenbrainz_sign_out");
    } catch (e) {
      lbError = S.listenbrainz.failed(String(e));
    }
    lbBusy = false;
    return refreshListenbrainz();
  }
  return lbSet({ enabled: !lb.enabled });
}

async function lbSubmitForm(e) {
  e.preventDefault();
  if (lbBusy) return;
  const token = $("lb-token").value.trim();
  if (!token) {
    $("lb-token").setAttribute("aria-invalid", "true");
    lbFormError = S.listenbrainz.tokenRequired;
    setText("lb-form-error", lbFormError);
    $("lb-token").focus();
    return;
  }
  if (!lbValidateUrlField()) {
    $("lb-url").focus();
    return;
  }
  const apiUrl = $("lb-url").value.trim();
  lbBusy = true;
  lbFormError = "";
  renderListenbrainz();
  let ok = false;
  try {
    await invoke("listenbrainz_sign_in", { token, apiUrl: apiUrl || null });
    ok = true;
  } catch (err) {
    lbFormError = S.listenbrainz.signInFailed(String(err));
    $("lb-token").setAttribute("aria-invalid", "true");
  }
  lbBusy = false;
  if (ok) {
    $("lb-token").value = "";
    lbFormOpen = false;
    if (lb && lb.auto_send) {
      await lbSet({ enabled: true });
    } else {
      await refreshListenbrainz();
    }
  } else {
    renderListenbrainz();
    $("lb-token").focus();
  }
}

async function lbSendNow() {
  if (lbBusy || lbSendingNow || lbImporting) return;
  lbSendingNow = true;
  lbError = "";
  renderListenbrainz();
  try {
    const res = await invoke("listenbrainz_send_now", {});
    if (res && res.ipod === false) lbError = S.listenbrainz.needsIpod;
    else if (res && res.busy) lbError = S.lastfm.agent.busy;
  } catch (e) {
    lbError = S.listenbrainz.failed(String(e));
  }
  lbSendingNow = false;
  await refreshListenbrainz();
}

async function lbImportHistory() {
  if (lbBusy || lbSendingNow || lbImporting) return;
  lbImporting = true;
  lbImportCount = 0;
  lbImportMsg = "";
  lbImportOk = false;
  renderListenbrainz();
  try {
    const res = await invoke("listenbrainz_import_history");
    if (res && res.ipod === false) {
      lbImportMsg = S.listenbrainz.needsIpod;
    } else if (res && res.busy) {
      lbImportMsg = S.lastfm.agent.busy;
    } else if (res) {
      lbImportOk = true;
      lbImportMsg = res.imported > 0 ? S.listenbrainz.imported(res.imported, res.tracks) : S.listenbrainz.importedEmpty;
    }
  } catch (e) {
    lbImportMsg = S.listenbrainz.importFailed(String(e));
  }
  lbImporting = false;
  await refreshListenbrainz();
}

async function lbAct() {
  const what = $("lb-act").dataset.act;
  if (what === "start") {
    lbBusy = true;
    renderListenbrainz();
    try {
      await invoke("lastfm_start");
    } catch (e) {
      lbError = lfFailure(e);
    }
    lbBusy = false;
    await Promise.all([refreshListenbrainz(), refreshLastfm()]);
  } else if (what === "signin") {
    lbOpenForm();
  } else if (what === "review") {
    openAhead("listenbrainz");
  } else if (what === "move") {
    lfAct();
  }
}

// The texts that don't depend on a screen's state
function relabel() {
  setText("foot-right", S.footChecks);
  renderAppUpdate();
  setText("check", busy ? S.checking : S.checkButton);
  setText("from-folder", S.fromFolder);
  setText("about-open", S.about);
  setText("send-logs", S.sendLogs);
  $("eject").setAttribute("aria-label", S.eject.label);
  $("eject").title = S.eject.label;
}

// Loads and shows a language: the choice, or the system's, or English
let langRequest = 0;

async function applyLanguage(choice) {
  const mine = ++langRequest;
  const want = choice && choice !== "auto" ? choice : I18N.match(systemLangs);
  const tag = await I18N.load(want);
  await I18N.load(I18N.SOURCE);
  // a later choice came while this one loaded: that one applies
  if (mine !== langRequest) return;
  I18N.current = tag;
  S = I18N.strings(tag);
  document.documentElement.lang = tag;
  document.documentElement.dir = I18N.dir(tag);
  relabel();
  // the Rust side's own texts: the password dialog, the folder picker
  invoke("set_texts", { texts: S.system }).catch(() => {});
  // the Last.fm helper's menu and notifications, in this language
  const raw = (I18N.catalogs[tag] && I18N.catalogs[tag].lastfm) || I18N.catalogs[I18N.SOURCE].lastfm;
  if (platform !== "linux") invoke("lastfm_texts", { language: tag, texts: raw.agent }).catch(() => {});
  if (view && !run) render(view);
  else if (!view) message(S.searching, "");
  if (dfu) renderDfu();
  if (!$("screen-remove").hidden) showRemove();
  renderLatest();
  if (lastResult && !$("result").hidden && lastResult.kind !== "needs_full_disk_access") showResult(lastResult);
  if (foldersAnswer && $("folders-status").dataset.kept && !bringing) foldersStatus(foldersAnswer);
  renderOptions();
  renderListenbrainz();
  if (!$("ahead").hidden) renderAhead();
  if (!$("logs").hidden) renderLogs();
  if (!$("sent").hidden) renderSent();
  if (!$("report").hidden) renderReport();
}

async function chooseLanguage(choice) {
  saveLanguage(choice);
  await applyLanguage(choice);
}

// ---------------------------------------------------------------- wiring

relabel();
$("check").addEventListener("click", () => check(false));
$("from-folder").addEventListener("click", fromFolder);
$("go").addEventListener("click", () => {
  if (view && awaitsRelease(view)) return askAgain();
  if (erasable(view)) return showErase(false);
  const go = view && goOf(view);
  if (go && !busy) start(go[1]);
});
$("erase-word").addEventListener("input", () => {
  $("erase-go").disabled = !eraseTyped();
});
$("erase-word").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && eraseTyped()) eraseGo();
});
$("screen-erase").addEventListener("keydown", (e) => {
  if (e.key === "Escape") eraseCancel();
});
$("erase-go").addEventListener("click", eraseGo);
$("erase-cancel").addEventListener("click", eraseCancel);
$("stop").addEventListener("click", async () => {
  $("stop").disabled = true;
  setText("run-note", S.run.stopping);
  try {
    await invoke("stop_install");
  } catch {
    // the run ends by itself
  }
});
$("done-ok").addEventListener("click", backToMain);
$("done-dfu").addEventListener("click", () => {
  const d = doneDfu;
  if (d) dfuScreen({ kind: "install", tag: d.tag, folder: d.folder });
});
$("dfu-again").addEventListener("click", dfuStart);
$("dfu-cancel").addEventListener("click", dfuCancel);
$("dfu-copy").addEventListener("click", () => copyReport(dfu && dfu.end && dfu.end.report, $("dfu-copy")));
$("dfu-one").addEventListener("click", () => {
  if (dfu) dfu.tones = 1;
  renderDfu();
});
$("dfu-two").addEventListener("click", () => {
  if (dfu) dfu.tones = 2;
  renderDfu();
});
$("remove-open").addEventListener("click", showRemove);
$("reinstall-open").addEventListener("click", reinstallGo);
$("remove-cancel").addEventListener("click", backToMain);
$("remove-go").addEventListener("click", removeGo);
$("err-back").addEventListener("click", backToMain);
$("err-copy").addEventListener("click", () => copyReport());
$("err-continue").addEventListener("click", () => {
  const f = lastFailure;
  if (!f || !f.run) return backToMain();
  const r = f.run;
  // the update mode's attempt the gate stopped: the same attempt, told
  if (f.dfu && f.e && f.e.code === "version_unknown") return dfuScreen({ ...f.dfu, confirmed: f.e.needs });
  if (f.dfu) return backToMain();
  // the person read Apple's version on the classic: the same run, told
  if (f.e && f.e.code === "version_unknown") {
    return start({ tag: r.tag, folder: r.folder, games: r.games ?? null, finishing: r.finishing, afterFda: r.afterFda, erase: r.erase, confirmed: f.e.needs, classic: true });
  }
  // a conversion that didn't begin writing starts again from its screen:
  // the iPod's card as it is now, and ERASE typed again
  if (r.erase && !(f.e && f.e.erased)) return eraseAgain(r.afterFda);
  const pastFiles = f.e && ["copy", "check"].includes(f.e.step);
  start({
    tag: r.tag,
    folder: r.folder,
    games: r.games ?? null,
    finishing: r.finishing || pastFiles,
    checkOnly: !!(f.e && f.e.check_only),
    // never an erase: a conversion that began writing left a FAT32 iPod, a
    // first install from here
  });
});
$("fda-back").addEventListener("click", backToMain);
$("fda-again").addEventListener("click", () => {
  const r = fdaRun;
  fdaRun = null;
  if (r && r.erase) {
    eraseAgain(true);
  } else if (r) {
    start({ tag: r.tag, folder: r.folder, games: r.games ?? null, finishing: r.finishing, afterFda: true });
  } else {
    screen("main");
    check(true);
  }
});
$("fda-open").addEventListener("click", () => invoke("open_privacy_settings").catch(() => {}));
$("about-open").addEventListener("click", showAbout);
$("extcovers-go").addEventListener("click", extCovers);
$("eject").addEventListener("click", () => ejectIpod("card"));
$("done-eject").addEventListener("click", () => ejectIpod("done"));
$("folders-eject").addEventListener("click", () => ejectIpod("folders"));
$("extcovers-eject").addEventListener("click", () => ejectIpod("covers"));
$("games-switch").addEventListener("click", toggleGames);
$("lang-select").addEventListener("change", (e) => chooseLanguage(e.target.value));
$("folders-go").addEventListener("click", bringFolders);
$("folders-open").addEventListener("click", () => invoke("open_privacy_settings", { pane: "automation" }).catch(() => {}));
$("about-close").addEventListener("click", () => show("about", false));
$("lastfm-switch").addEventListener("click", lfToggle);
$("lastfm-login").addEventListener("click", () => lf && lfSet({ atLogin: !lf.at_login }));
$("lastfm-notify").addEventListener("click", () => lf && lfSet({ notify: !lf.notify }));
$("lastfm-signout").addEventListener("click", async () => {
  lfBusy = true;
  renderLastfm();
  try {
    await invoke("lastfm_sign_out");
  } catch (e) {
    lfError = lfFailure(e);
  }
  lfBusy = false;
  await refreshLastfm();
});
$("lastfm-cancel").addEventListener("click", () => invoke("lastfm_cancel_sign_in").catch(() => {}));
$("lastfm-notify-open").addEventListener("click", () => invoke("open_notification_settings").catch(() => {}));
$("lastfm-page").addEventListener("click", () => lfPage && invoke("lastfm_open_page", { url: lfPage }).catch(() => {}));
$("lastfm-act").addEventListener("click", lfAct);
$("lb-switch").addEventListener("click", lbToggle);
$("lb-form").addEventListener("submit", lbSubmitForm);
$("lb-form").addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !e.isComposing) lbCloseForm();
});
$("lb-token").addEventListener("input", () => {
  $("lb-token").removeAttribute("aria-invalid");
  if (lbFormError) {
    lbFormError = "";
    setText("lb-form-error", "");
  }
});
$("lb-url").addEventListener("input", () => {
  $("lb-url").removeAttribute("aria-invalid");
  if (lbFormError) {
    lbFormError = "";
    setText("lb-form-error", "");
  }
});
$("lb-url").addEventListener("blur", () => {
  if ($("lb-url").value.trim()) lbValidateUrlField();
});
$("lb-token-toggle").addEventListener("click", () => {
  lbTokenVisible = !lbTokenVisible;
  renderListenbrainz();
  $("lb-token").focus();
});
$("lb-open-settings").addEventListener("click", () => {
  invoke("listenbrainz_open_settings", { apiUrl: $("lb-url").value.trim() || null }).catch(() => {});
});
$("lb-cancel").addEventListener("click", lbCloseForm);
$("lb-signout").addEventListener("click", async () => {
  lbBusy = true;
  lbImportMsg = "";
  renderListenbrainz();
  try {
    await invoke("listenbrainz_sign_out");
  } catch (e) {
    lbError = S.listenbrainz.failed(String(e));
  }
  lbBusy = false;
  await Promise.all([refreshListenbrainz(), refreshLastfm()]);
});
$("lb-login").addEventListener("click", () => lb && lbSet({ atLogin: !lb.at_login }));
$("lb-notify").addEventListener("click", () => lb && lbSet({ notify: !lb.notify }));
$("lb-act").addEventListener("click", lbAct);
$("lb-send-now").addEventListener("click", lbSendNow);
$("lb-import").addEventListener("click", lbImportHistory);
$("ahead-keep").addEventListener("click", closeAhead);
$("ahead-aside").addEventListener("click", setAside);
$("ahead").addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAhead();
});
$("send-logs").addEventListener("click", () => openLogs($("send-logs")));
$("logs-cancel").addEventListener("click", closeLogs);
$("logs-email").addEventListener("click", () => sendLogs("email"));
$("logs-github").addEventListener("click", () => sendLogs("github"));
$("logs-hide").addEventListener("click", () => {
  if (logsBusy) return;
  logsHide = !logsHide;
  renderLogs();
});
$("logs").addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLogs();
});
$("sent-done").addEventListener("click", closeSent);
$("sent-reveal").addEventListener("click", () => invoke("logs_reveal", { what: "zip" }).catch(() => {}));
$("sent").addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSent();
});
$("damaged-review").addEventListener("click", openReport);
$("report-done").addEventListener("click", () => closeReport());
$("report-send").addEventListener("click", () => openLogs($("damaged-review")));
$("report").addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeReport();
});
// Help › Send iPod Logs… (a Mac's menu bar)
listen("send-logs", () => openLogs($("send-logs")));
listen("lastfm-page", (ev) => {
  lfPage = ev.payload;
  renderLastfm();
});
listen("listenbrainz-import", (ev) => {
  if (!lbImporting) return;
  lbImportCount = Number(ev.payload) || 0;
  renderListenbrainz();
});

listen("install", (ev) => onEvent(ev.payload));
listen("dfu", (ev) => onDfu(ev.payload));
listen("remove", (ev) => onRemove(ev.payload));
listen("app-update", (ev) => {
  const p = ev.payload || {};
  if (!appUpdating) return;
  appUpdating = p.kind === "installing" ? "installing" : { pct: p.total ? Math.min(100, Math.floor((p.done * 100) / p.total)) : 0 };
  renderAppUpdate();
});
$("app-update-go").addEventListener("click", updateApp);
listen("covers", (ev) => onCovers(ev.payload));
window.addEventListener("resize", markOverflow);
// a Details opened or closed changes the height
document.addEventListener("toggle", markOverflow, true);
deviceCard(null);
message(S.searching, "");
screen("main");
(async () => {
  try {
    systemLangs = (await invoke("system_languages")) || [];
  } catch {
    systemLangs = [];
  }
  if (!systemLangs.length && typeof navigator !== "undefined") systemLangs = navigator.languages || [navigator.language];
  // the system first, so that the first screen has its words and options
  try {
    setPlatform((await invoke("about")).platform);
  } catch {
    // the first poll says
  }
  try {
    await applyLanguage(savedLanguage());
  } finally {
    document.body.classList.remove("booting");
  }
  try {
    testBase = (await invoke("test_source")) || null;
  } catch {
    // an older backend: a real build
  }
  testBanner();
  refresh(false);
  loadLatest();
  refreshLastfm();
  refreshListenbrainz();
})();
setInterval(() => {
  if (!busy && !run && document.visibilityState === "visible") refresh(false);
  // the column shows Last.fm's and ListenBrainz's state all the time
  if (document.visibilityState === "visible") {
    refreshLastfm();
    refreshListenbrainz();
  }
}, POLL_MS);
window.addEventListener("focus", () => {
  if (!busy && !run) refresh(false);
  // songs may have been copied onto the iPod meanwhile
  readCovers(true);
});
