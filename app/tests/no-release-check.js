// The window's own app.js on its main screen while no release is known
// (app/tests/window.rs runs this with deno when deno is installed, and
// skips it otherwise): an iPod whose next step needs the release says why
// there is none and has Try Again, which asks once more. The page and the
// backend are stand-ins; the texts are the English (UK) catalog's.
//   deno run --allow-read=<app/ui> app/tests/no-release-check.js <app/ui>
const ui = Deno.args[0];
const read = (p) => Deno.readTextFileSync(`${ui}/${p}`);
let problems = 0;
const bad = (m) => {
  problems++;
  console.log("PROBLEM", m);
};

// An element: what app.js sets, and its listeners. `hidden` starts as in
// index.html.
const html = read("index.html");
function element(id) {
  const names = new Set();
  const own = {
    id, hidden: new RegExp(`id="${id}"[^>]*\\bhidden\\b`).test(html), disabled: false, textContent: "", value: "", dataset: {}, style: {},
    scrollHeight: 0, clientHeight: 0, children: [], listeners: {},
    classList: {
      toggle: (c, on) => (on === undefined ? !names.has(c) : on) ? names.add(c) : names.delete(c),
      add: (c) => names.add(c), remove: (c) => names.delete(c), contains: (c) => names.has(c),
    },
    addEventListener: (name, f) => (own.listeners[name] = f),
    click: () => !own.disabled && own.listeners.click && own.listeners.click({ target: own }),
    append() {}, replaceChildren() {}, setAttribute() {}, removeAttribute() {}, focus() {}, remove() {},
    querySelector: () => element(""), querySelectorAll: () => [],
  };
  return own;
}

const settle = () => new Promise((r) => setTimeout(r, 5));
// A window opened on this iPod; `answers` holds latest_release's, one per
// request: a value, an Error's `reason`, or a promise
async function open(state, answers, online = true) {
  const els = {};
  const calls = [];
  const document = {
    getElementById: (id) => (els[id] ??= element(id)), createElement: () => element(""), createTextNode: () => element(""),
    querySelector: () => element(""), querySelectorAll: () => [], addEventListener() {},
    body: element("body"), documentElement: element("html"), head: element("head"), visibilityState: "visible",
  };
  const invoke = async (cmd, args) => {
    calls.push([cmd, args]);
    if (cmd === "about") return { platform: state.platform };
    if (cmd === "system_languages") return ["en-GB"];
    if (cmd === "ipod_state") return structuredClone(state);
    if (cmd === "latest_release") {
      const a = await answers.shift();
      if (a && "reason" in a) throw a.reason;
      return a;
    }
    if (cmd === "test_source" || cmd === "app_update_check") return null;
    throw "not in this test";
  };
  const window = { __TAURI__: { core: { invoke }, event: { listen() {} } }, addEventListener() {} };
  const parts = ["i18n.js", "i18n/args.js", "i18n/en-GB.js", "app.js"].map(read).join("\n;\n");
  new Function("window", "document", "navigator", "localStorage", "requestAnimationFrame", "setInterval", `${parts}\n;`)(
    window, document, { onLine: online, languages: ["en-GB"] }, { getItem: () => null, setItem() {} }, () => {}, () => {}
  );
  await settle();
  return {
    settle,
    $: document.getElementById,
    asked: () => calls.filter(([c]) => c === "latest_release").length,
    ran: () => calls.filter(([c]) => c === "start_install").length,
    // what the main screen's bottom says
    shown: () => {
      const go = els.go;
      return { note: els.note.textContent, hint: els.hint.textContent, go: go.hidden ? null : go.textContent, disabled: !go.hidden && go.disabled };
    },
  };
}
const same = (what, got, want) => {
  if (JSON.stringify(got) !== JSON.stringify(want)) bad(`${what}: ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
};

const ipod = { disk: "disk4", disk_bytes: 80e9, volume_name: "iPod", mount_point: null };
const mac = (platform) => ({ platform, state: { kind: "mac_formatted", ipod }, ipod_id: "x", firmware_zip: "rockbox.zip", ipod_model: "video", extra_games: [] });
const classic = (action, more = {}) => ({
  platform: "mac", state: { kind: action === "convert_and_install" ? "mac_formatted" : "one", ipod, installed: { kind: "stock" } },
  firmware_zip: "rockbox-ipod6g.zip", ipod_model: "classic", extra_games: [], classic: { action, id: "x", view: "window", layout: "ok", ...more },
});
const release = { release: { tag: "v3.0.1", version: "3.0.1", assets: [{ name: "rockbox.zip", size: 5e7 }, { name: "rockbox-ipod6g.zip", size: 5e7 }] } };
const down = { reason: { kind: "unreachable", error: "dns error" } };
const ERASE = "Nothing is erased until you type ERASE on the next screen.";
const again = (note) => ({ note, hint: "", go: "Try Again", disabled: false });
const checking = { note: "", hint: "", go: "Checking…", disabled: true };
const OFFLINE = "This computer is offline, so RockWheel can’t be downloaded. Check the internet connection and try again.";
const UNREACHABLE = "GitHub couldn’t be reached, so RockWheel can’t be downloaded. Check the internet connection and try again.";

// each reason, in its words
let w = await open(mac("mac"), [down], false);
same("offline", w.shown(), again(OFFLINE));
w = await open(mac("mac"), [down]);
same("GitHub not reached", w.shown(), again(UNREACHABLE));
w = await open(mac("mac"), [{ reason: { kind: "answered", status: 403 } }]);
same("GitHub's error", w.shown(), again("GitHub answered with an error (HTTP 403), so RockWheel can’t be downloaded. Try again later."));
// an answer came, so the computer isn't offline, whatever the system says
w = await open(mac("mac"), [{ reason: { kind: "answered", status: 502 } }], false);
same("GitHub's error, said offline", w.shown(), again("GitHub answered with an error (HTTP 502), so RockWheel can’t be downloaded. Try again later."));
w = await open(mac("mac"), [{ reason: { kind: "other", error: "release JSON: x" } }]);
same("another failure", w.shown(), again("Checking failed: release JSON: x"));
w = await open(mac("mac"), [{ reason: "a panic" }]);
same("a failure in words", w.shown(), again("Checking failed: a panic"));

// the first request under way, then Try Again: once more, and its answer
let first, second;
w = await open(mac("mac"), [new Promise((r) => (first = r)), new Promise((r) => (second = r)), release]);
same("the first check", w.shown(), checking);
first(down);
await w.settle();
same("it failed", w.shown(), again(UNREACHABLE));
w.$("go").click();
same("asked again", w.shown(), checking);
w.$("go").listeners.click();
await w.settle();
same("one request at a time", w.asked(), 2);
second(down);
await w.settle();
same("it failed again", w.shown(), again(UNREACHABLE));
w.$("go").click();
await w.settle();
same("the release is there", w.shown(), { note: "", hint: ERASE, go: "Erase and Install RockWheel…", disabled: false });
same("a retry starts no run", w.ran(), 0);
w.$("go").click();
same("then the ERASE screen", [w.$("screen-main").hidden, w.$("screen-erase").hidden], [true, false]);

// a classic's screens that wait for the release too
for (const v of [classic("convert_and_install"), classic("reformat"), classic("unreadable", { remount: true })]) {
  w = await open(v, [down, release]);
  same(`a classic: ${v.classic.action}`, w.shown(), again(UNREACHABLE));
  w.$("go").click();
  await w.settle();
  same(`a classic after it: ${v.classic.action}`, [w.shown().note, w.shown().go === "Try Again", w.shown().disabled], ["", false, false]);
  same(`no run: ${v.classic.action}`, w.ran(), 0);
}

// no button where the release would change nothing
for (const [what, v] of [
  ["Windows", mac("windows")], ["Linux", mac("linux")], ["not supported", { ...mac("mac"), not_supported: true }],
  ["disk mode first", classic("needs_disk_mode")], ["another's volume", classic("unreadable")], ["no iPod", { platform: "mac", state: { kind: "no_ipod" }, extra_games: [] }],
]) {
  w = await open(v, [down]);
  same(what, [w.shown().note, w.shown().go], ["", null]);
}

console.log(problems === 0 ? "ALL OK" : `${problems} PROBLEMS`);
Deno.exit(problems ? 1 : 0);
