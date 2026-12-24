// The window's own i18n.js, run on every catalog (app/tests/i18n.rs runs
// this with deno when deno is installed, and skips it otherwise):
// - every message formats in every language with sample arguments, with no
//   braces left over;
// - every plural has each category Intl.PluralRules (CLDR, through the
//   runtime's ICU) lists for its language;
// - a system's language tags pick the catalogs they should;
// - the formatter's corners: an unknown or inherited select value, a missing
//   count, a value with "$&" in it, a missing message.
//   deno run --allow-read=<app/ui> app/tests/i18n-check.js <app/ui>
const ui = Deno.args[0];
globalThis.document = { createElement: () => ({}), head: { append() {} } };
const load = (p) => (0, eval)(Deno.readTextFileSync(`${ui}/${p}`));
(0, eval)(Deno.readTextFileSync(`${ui}/i18n.js`) + "\nglobalThis.I18N = I18N;");
load("i18n/args.js");
for (const [tag] of I18N.LANGS) load(`i18n/${tag}.js`);
let problems = 0;
const bad = (m) => {
  problems++;
  console.log("PROBLEM", m);
};
const sample = {
  mb: 50, n: 3, size: "30.0 GB", free: "11.4 GB", target: "ipodnano2g", to: "1.4.1", from: "1.4.0", version: "1.4.1", latest: "1.4.1",
  error: "x", number: "0x60", name: "Rockbox bootloader v4.0", offset: "0x4800", length: "0x742b14", entry: "0x736000", done: 2, total: 365,
  by: "Finder", games: "Bubbles and Space Rocks", folders: 6, playlists: 14, language: "English (UK)", system: "macOS", short_mb: 12, model: "photo", has: "1.0", needs: "1.2.1", pid: "401", status: "403",
};
function walk(o, path, f) {
  if (typeof o === "function") return f(path, o);
  if (Array.isArray(o)) return o.forEach((x, i) => f(`${path}[${i}]`, () => x));
  if (o && typeof o === "object") for (const k of Object.keys(o)) walk(o[k], path ? `${path}.${k}` : k, f);
  else f(path, () => o);
}
const counts = [0, 1, 2, 3, 5, 11, 21, 22, 101, 1000000];
for (const [tag, , dir] of I18N.LANGS) {
  const S = I18N.strings(tag);
  walk(S, "", (path, fn) => {
    const sets = [[sample], Object.values(sample), [1, 1], [0, null], [21, 101], ...counts.map((n) => [n, n])];
    for (const args of sets) {
      let out;
      try {
        out = fn(...args);
      } catch (e) {
        bad(`${tag} ${path}: throws ${e}`);
        return;
      }
      if (typeof out !== "string") return;
      if (/[{}]/.test(out)) bad(`${tag} ${path}: braces left: ${out}`);
      if (/\bundefined\b|\bnull\b|NaN/.test(out)) bad(`${tag} ${path}: ${out}`);
    }
  });
  // the raw catalog's plurals against Intl's categories
  const cats = new Intl.PluralRules(tag).resolvedOptions().pluralCategories;
  const raw = JSON.stringify(I18N.catalogs[tag]);
  for (const m of raw.matchAll(/\{(\w+), plural,((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g)) {
    for (const c of cats) if (!new RegExp(`\\b${c}\\s*\\{`).test(m[2])) bad(`${tag}: a plural over ${m[1]} lacks ${c}`);
  }
  const want = ["ar", "he"].includes(tag) ? "rtl" : "ltr";
  if (dir !== want || I18N.dir(tag) !== want) bad(`${tag}: direction ${dir}, want ${want}`);
  console.log(tag, problems === 0 ? "ok" : "PROBLEMS", "| categories", cats.join(" "));
}

// matching: a system's tag to the catalog it should pick: the first of the
// listed ones the build has (null when it has none of them)
const have = new Set(I18N.LANGS.map((l) => l[0]));
const wants = {
  "ru-RU": "ru", ru: "ru", "en-AU": "en-GB", "en-GB": "en-GB", "en-US": "en-US", en: "en-US", "en-Latn-US": "en-US", "en-001": "en-GB",
  "de-AT": "de", "de-CH": "de", "ja-JP": "ja", "he-IL": "he", iw: "he", "iw-IL": "he", "ar-EG": "ar", "th-TH": "th", "fi-FI": "fi",
  "zh-Hans-CN": "zh-Hans", "zh-Hans": "zh-Hans", "zh-CN": "zh-Hans", "zh-SG": "zh-Hans", zh: "zh-Hans", "zh-Hant-TW": "zh-Hant",
  "zh-Hant-HK": "zh-Hant", "zh-TW": "zh-Hant", "zh-HK": "zh-Hant", "zh-MO": "zh-Hant", "zh-Hans-HK": "zh-Hans", zh_TW: "zh-Hant",
  "pt-BR": "pt-BR", pt: "pt-BR", "pt-PT": "pt-PT", "pt-AO": "pt-PT", "nb-NO": "nb", no: "nb", "no-NO": "nb", "nn-NO": "nn",
  "nl-NL": "nl", "nl-BE": ["nl-BE", "nl"], "ro-RO": "ro", "ro-MD": "ro", mo: "ro", "mo-MD": "ro", fil: "tl", "fil-PH": "tl", "tl-PH": "tl",
  "sr-Cyrl-RS": "sr", "sr-Latn-RS": "sr", "es-419": "es", "es-MX": "es", "fr-CA": "fr", "ca-ES": "ca", "eu-ES": "eu", "gl-ES": "gl",
  "ko-KR": "ko", "uk-UA": "uk", "sv-SE": "sv", "hi-IN": "hi", "x-unknown": null, "": null, "fa-IR": null,
};
for (const [p, t] of Object.entries(wants)) {
  const expect = [t].flat().find((x) => x && have.has(x)) || null;
  if (I18N.matchOne(p) !== expect) bad(`match ${p}: ${I18N.matchOne(p)}, want ${expect}`);
}
if (I18N.match(["fa-IR", "de-DE"]) !== "de") bad("match takes the first one with a catalog");
if (I18N.match(["fa-IR"]) !== "en-GB") bad("English (UK) when nothing matches");

// the formatter's corners
const f = (text, values) => I18N.format(text, values, "en-GB");
const corner = [
  [f("{by, select, none {nobody} other {{by} has it}}", { by: "constructor" }), "constructor has it"],
  [f("{by, select, none {nobody} other {{by} has it}}", { by: "toString" }), "toString has it"],
  [f("{by, select, none {nobody} other {{by} has it}}", {}), "nobody"],
  [f("{n, plural, one {# file} other {# files}}", {}), " files"],
  [f("{n, plural, one {# file} other {# files}}", { n: null }), " files"],
  [f("{n, plural, =0 {none} one {# file} other {# files}}", { n: 0 }), "none"],
  [f("{n, plural, one {# file} other {# files}}", { n: 1000000 }), "1,000,000 files"],
  [f("{a} and {b}", { a: "$&$1", b: "x" }), "$&$1 and x"],
  [f("{n, plural, other {# for $&}}", { n: 2 }), "2 for $&"],
  [f("{n, plural, one {# file} other {# files}}", { n: "$&" }), "$& files"],
];
for (const [got, want] of corner) if (got !== want) bad(`format: ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
// numbers grouped as the iPod's firmware writes them (each catalog's
// digitGroup), whatever the runtime's ICU knows of the language
const nums = [
  ["ru", 5677, "5677"], ["ru", 12345, "12\u00a0345"], ["uk", 9999, "9999"], ["uk", 10000, "10\u00a0000"],
  ["fr", 5677, "5677"], ["fr", 1234567, "1\u00a0234\u00a0567"], ["en-GB", 5677, "5,677"], ["de", 5677, "5.677"],
  ["pl", 5677, "5677"], ["pl", 12345, "12\u00a0345"], ["ru", 1.5, "1,5"], ["ru", -5677, "-5677"],
  ["eo", 5677, "5\u00a0677"], ["eu", 5677, "5.677"], ["gl", 5677, "5.677"], ["is", 5677, "5.677"], ["nn", 5677, "5\u00a0677"],
  ["es", 5677, "5677"], ["es", 12345, "12.345"], ["sv", 1234, "1\u00a0234"], ["ja", 999, "999"], ["zh-Hans", 13967, "13,967"],
];
for (const [tag, n, want] of nums) if (I18N.number(n, tag) !== want) bad(`number ${tag} ${n}: ${JSON.stringify(I18N.number(n, tag))}, want ${JSON.stringify(want)}`);
// every catalog's digitGroup reads, and says the same of 1234 and 12345 as
// it formats them
for (const [tag] of I18N.LANGS) {
  const g = I18N.catalogs[tag].digitGroup;
  const got = `${I18N.number(1234, tag)} ${I18N.number(12345, tag)}`;
  if (got !== g) bad(`${tag}: digitGroup ${JSON.stringify(g)} formats as ${JSON.stringify(got)}`);
}
// a language without the data groups as Intl does
if (I18N.number(5677, "xx-test") !== new Intl.NumberFormat("xx-test").format(5677)) bad("number without digitGroup");
const fmt = (tag, text, values) => I18N.format(text, values, tag);
if (fmt("ru", "{n, plural, other {# обложек}}", { n: 5677 }) !== "5677 обложек") bad("ru plural number");
if (fmt("fr", "{n} pochettes", { n: 12345 }) !== "12\u00a0345 pochettes") bad("fr argument number");
if (I18N.number(30.5, "ru", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) !== "30,5") bad("ru decimals");
// a message a catalog lacks falls back to English (UK)
I18N.add("xx-test", { checkButton: "Prüfen" });
const X = I18N.strings("xx-test");
if (X.checkButton !== "Prüfen" || X.fromFolder !== I18N.strings("en-GB").fromFolder) bad("fallback to English (UK)");

// a few renderings, for the log
const R = I18N.strings("ru"), A = I18N.strings("ar");
console.log(R.options.folders.done(1, 1), "|", R.options.folders.done(3, 22), "|", R.options.folders.done(5, 5));
console.log(A.options.folders.done(2, 2), "|", A.run.filesOf(4, 11), "|", A.bytes(51988));
console.log(problems === 0 ? "ALL OK" : `${problems} PROBLEMS`);
if (problems) Deno.exit(1);
