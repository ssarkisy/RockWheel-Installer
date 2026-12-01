// The window's languages (plan §11, question 13; round 3b).
//
// - A catalog per language, i18n/<tag>.js: I18N.add("<tag>", {…}), the same
//   keys as English's, nested as app.js reads them. A message is a string
//   with ICU-style arguments: {name}, {n, plural, one {…} other {…}} (CLDR
//   categories, `#` for the number, =0 for an exact one) and
//   {name, select, none {…} other {…}}; or {mac, windows} for a text per
//   system, with a linux one where Linux needs its own words (else the
//   Mac's); or a list of such strings. Nothing is put together from pieces.
//   Apostrophes are literal: there is no ICU quoting, so no message can
//   hold a literal {, } or plural #.
// - i18n/args.js names the arguments of the messages app.js calls as
//   functions, in their order: I18N.args({ "offers.update": ["from", "to"] }).
//   ["@"] means one object whose fields are the arguments.
// - The language: the person's choice in Options, remembered; else the
//   first of the system's preferred languages a catalog matches; else
//   English (UK), the catalogs' source.
"use strict";

const I18N = (() => {
  // tag, its own name, direction
  const LANGS = [
    ["ca", "Català", "ltr"],
    ["cs", "Čeština", "ltr"],
    ["da", "Dansk", "ltr"],
    ["de", "Deutsch", "ltr"],
    ["et", "Eesti", "ltr"],
    ["en-GB", "English (UK)", "ltr"],
    ["en-US", "English (US)", "ltr"],
    ["es", "Español", "ltr"],
    ["eo", "Esperanto", "ltr"],
    ["eu", "Euskara", "ltr"],
    ["fr", "Français", "ltr"],
    ["gl", "Galego", "ltr"],
    ["hr", "Hrvatski", "ltr"],
    ["is", "Íslenska", "ltr"],
    ["it", "Italiano", "ltr"],
    ["lv", "Latviešu", "ltr"],
    ["lt", "Lietuvių", "ltr"],
    ["hu", "Magyar", "ltr"],
    ["nl", "Nederlands", "ltr"],
    ["nl-BE", "Nederlands (België)", "ltr"],
    ["nb", "Norsk bokmål", "ltr"],
    ["nn", "Norsk nynorsk", "ltr"],
    ["pl", "Polski", "ltr"],
    ["pt-BR", "Português (Brasil)", "ltr"],
    ["pt-PT", "Português (Portugal)", "ltr"],
    ["ro", "Română", "ltr"],
    ["sk", "Slovenčina", "ltr"],
    ["sl", "Slovenščina", "ltr"],
    ["fi", "Suomi", "ltr"],
    ["sv", "Svenska", "ltr"],
    ["tl", "Tagalog", "ltr"],
    ["vi", "Tiếng Việt", "ltr"],
    ["tr", "Türkçe", "ltr"],
    ["el", "Ελληνικά", "ltr"],
    ["bg", "Български", "ltr"],
    ["ru", "Русский", "ltr"],
    ["sr", "Српски", "ltr"],
    ["uk", "Українська", "ltr"],
    ["he", "עברית", "rtl"],
    ["ar", "العربية", "rtl"],
    ["hi", "हिन्दी", "ltr"],
    ["th", "ไทย", "ltr"],
    ["ko", "한국어", "ltr"],
    ["ja", "日本語", "ltr"],
    ["zh-Hans", "简体中文", "ltr"],
    ["zh-Hant", "繁體中文", "ltr"],
  ];
  const SOURCE = "en-GB";
  const catalogs = {};
  let argNames = {};
  let current = SOURCE;

  function add(tag, messages) {
    catalogs[tag] = messages;
  }

  function args(table) {
    argNames = table;
  }

  // Other codes for a catalog's language: old ones (iw, mo, no) and the one
  // macOS and Windows give Tagalog (fil, Filipino)
  const ALIASES = { iw: "he", mo: "ro", no: "nb", fil: "tl" };
  // Chinese regions to their script, for tags without one (zh-TW, zh-CN)
  const HANT_REGIONS = ["tw", "hk", "mo"];

  function have(tag) {
    const lower = tag.toLowerCase();
    const l = LANGS.find(([t]) => t.toLowerCase() === lower);
    return l ? l[0] : null;
  }

  // A system tag ("ru-RU", "en-AU", "zh-Hans-CN") to a catalog: exact, then
  // cut back a subtag at a time ("zh-Hans-CN", "zh-Hans"). English and
  // Portuguese go by region: the US's and Brazil's for those and for the
  // bare language, the UK's and Portugal's for the rest. Chinese goes by
  // script, or by the script its region writes.
  function matchOne(pref) {
    let parts = String(pref).replace(/_/g, "-").split("-").filter(Boolean);
    if (!parts.length) return null;
    const alias = ALIASES[parts[0].toLowerCase()];
    if (alias) parts = [...alias.split("-"), ...parts.slice(1)];
    const lang = parts[0].toLowerCase();
    const rest = parts.slice(1).map((x) => x.toLowerCase());
    if (lang === "en") return have(rest.length === 0 || rest.includes("us") ? "en-US" : "en-GB");
    if (lang === "pt") return have(rest.length === 0 || rest.includes("br") ? "pt-BR" : "pt-PT");
    if (lang === "zh") {
      const script = rest.find((x) => x === "hans" || x === "hant") || (rest.some((x) => HANT_REGIONS.includes(x)) ? "hant" : "hans");
      return have(`zh-${script}`);
    }
    for (let n = parts.length; n >= 1; n--) {
      const t = have(parts.slice(0, n).join("-"));
      if (t) return t;
    }
    return null;
  }

  function match(prefs) {
    for (const p of prefs || []) {
      const t = matchOne(p);
      if (t) return t;
    }
    return SOURCE;
  }

  // ---------------------------------------------------------------- messages

  // Parses a message into parts: strings, {arg}, {arg, plural|select, …}
  function parse(text, pos = 0, depth = 0) {
    const parts = [];
    let buf = "";
    while (pos < text.length) {
      const c = text[pos];
      if (c === "{") {
        if (buf) parts.push(buf), (buf = "");
        const [node, next] = parseArg(text, pos + 1, depth);
        parts.push(node);
        pos = next;
      } else if (c === "}") {
        if (depth === 0) throw new Error(`unbalanced } at ${pos}`);
        break;
      } else {
        buf += c;
        pos++;
      }
    }
    if (buf) parts.push(buf);
    return [parts, pos];
  }

  function parseArg(text, pos, depth) {
    const end = text.slice(pos).search(/[,}]/);
    if (end < 0) throw new Error("unclosed {");
    const name = text.slice(pos, pos + end).trim();
    pos += end;
    if (text[pos] === "}") return [{ arg: name }, pos + 1];
    const m = /^,\s*(plural|select)\s*,/.exec(text.slice(pos));
    if (!m) throw new Error(`unknown argument form after ${name}`);
    const kind = m[1];
    pos += m[0].length;
    // no inherited names: a select value such as "constructor" finds nothing
    const branches = Object.create(null);
    for (;;) {
      while (/\s/.test(text[pos] || "")) pos++;
      if (text[pos] === "}") return [{ arg: name, kind, branches }, pos + 1];
      const sel = /^(=?[\w-]+)\s*\{/.exec(text.slice(pos));
      if (!sel) throw new Error(`bad branch in ${name}`);
      pos += sel[0].length;
      const [body, next] = parse(text, pos, depth + 1);
      if (text[next] !== "}") throw new Error(`unclosed branch in ${name}`);
      branches[sel[1]] = body;
      pos = next + 1;
    }
  }

  const parsed = new Map();
  function compiled(text) {
    let p = parsed.get(text);
    if (!p) {
      p = parse(text)[0];
      parsed.set(text, p);
    }
    return p;
  }

  // A number as RockWheel's firmware writes it in the language: its
  // digits, decimals and sign from Intl, its grouping from the catalog's
  // digitGroup, the firmware's LANG_DIGIT_GROUP ("1234 12 345": four digits
  // whole, then that separator; "1,234 12,345": grouped from four), not from
  // the system's ICU, which may not know the language (WebView2 and
  // Esperanto, say) or groups it otherwise (CLDR groups four digits in
  // Russian; the owner keeps them whole, as minimumGroupingDigits 2 would).
  // A language without it groups as Intl does.
  function grouping(locale) {
    const c = catalogs[locale];
    const m = c && typeof c.digitGroup === "string" ? /^\p{Nd}+(\P{Nd}*)\p{Nd}+ \p{Nd}+(\P{Nd}+)\p{Nd}+$/u.exec(c.digitGroup) : null;
    return m ? { four: m[1] !== "", sep: m[2] } : null;
  }
  function number(n, locale, options) {
    const g = grouping(locale);
    const opts = { ...(options || {}) };
    if (g) opts.useGrouping = false;
    let s;
    try {
      s = new Intl.NumberFormat(locale, opts).format(n);
    } catch {
      // the number as it is, to the digits asked
      s = opts.maximumFractionDigits == null ? String(n) : n.toFixed(opts.maximumFractionDigits);
    }
    if (!g) return s;
    // the whole part: the first run of digits
    return s.replace(/\p{Nd}+/u, (d) => {
      if (d.length < (g.four ? 4 : 5)) return d;
      let out = "";
      for (let i = d.length; i > 0; i -= 3) out = d.slice(Math.max(0, i - 3), i) + (out ? g.sep + out : "");
      return out;
    });
  }

  function render(parts, values, locale, hash) {
    let out = "";
    for (const p of parts) {
      if (typeof p === "string") {
        out += hash == null ? p : p.replace(/#/g, () => hash);
      } else if (!p.kind) {
        const v = values[p.arg];
        out += typeof v === "number" ? number(v, locale) : v == null ? "" : String(v);
      } else if (p.kind === "plural") {
        const v = values[p.arg];
        if (v == null) {
          // no count: "other", without a number
          out += render(p.branches.other || [], values, locale, "");
          continue;
        }
        const n = typeof v === "number" ? v : Number(v);
        let branch = Number.isFinite(n) ? p.branches[`=${n}`] : null;
        if (!branch && Number.isFinite(n)) {
          let cat = "other";
          try {
            cat = new Intl.PluralRules(locale).select(n);
          } catch {
            // an engine without the rules: "other"
          }
          branch = p.branches[cat];
        }
        branch = branch || p.branches.other || [];
        out += render(branch, values, locale, typeof v === "number" ? number(v, locale) : String(v));
      } else {
        const v = values[p.arg];
        const key = v == null || v === "" || v === false ? "none" : String(v);
        out += render(p.branches[key] || p.branches.other || [], values, locale, hash);
      }
    }
    return out;
  }

  function format(text, values, locale) {
    try {
      return render(compiled(text), values || {}, locale);
    } catch (e) {
      return text; // a broken message shows as written, not as nothing
    }
  }

  // ---------------------------------------------------------------- the strings

  // The catalog for `tag`, with English (UK) behind any key it lacks, built
  // into the shape app.js reads: strings, {mac, windows, linux}, lists, and
  // functions for the messages args.js names
  function strings(tag) {
    const locale = tag;
    const build = (src, base, path) => {
      if (Array.isArray(base)) {
        const list = Array.isArray(src) && src.length === base.length ? src : base;
        return list.map((t) => format(t, {}, locale));
      }
      if (base && typeof base === "object") {
        const o = {};
        for (const k of Object.keys(base)) {
          const sub = src && typeof src === "object" && !Array.isArray(src) ? src[k] : undefined;
          // {mac, windows, linux} take the arguments of the key that holds them
          const isPlatform = k === "mac" || k === "windows" || k === "linux";
          o[k] = build(sub, base[k], isPlatform ? path : path ? `${path}.${k}` : k);
        }
        return o;
      }
      const text = typeof src === "string" ? src : base;
      const names = argNames[path];
      if (!names) return format(text, {}, locale);
      return (...a) => {
        const values = names[0] === "@" ? a[0] || {} : Object.fromEntries(names.map((n, i) => [n, a[i]]));
        return format(text, values, locale);
      };
    };
    return build(catalogs[tag] || {}, catalogs[SOURCE], "");
  }

  // Loads a catalog's file once
  function load(tag) {
    if (catalogs[tag]) return Promise.resolve(tag);
    return new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = `i18n/${tag}.js`;
      s.onload = () => resolve(catalogs[tag] ? tag : SOURCE);
      s.onerror = () => resolve(SOURCE);
      document.head.append(s);
    });
  }

  function dir(tag) {
    const l = LANGS.find((x) => x[0] === tag);
    return l ? l[2] : "ltr";
  }

  return {
    LANGS,
    SOURCE,
    add,
    args,
    match,
    matchOne,
    format,
    number,
    strings,
    load,
    dir,
    get current() {
      return current;
    },
    set current(t) {
      current = t;
    },
    catalogs,
  };
})();
