#!/usr/bin/env node
// ProUI contrast checker. No dependencies (Node 18+).
//
// Checks text and UI colour pairs before a palette is chosen, so every combination a site will use is readable.
// WCAG 2.2 contrast ratio is the gate (it is the legal standard); APCA Lc is shown as advice, because it accounts
// for font size and weight and is stricter about thin, light type.
//
//   node scripts/proui-contrast.mjs "#6b6b6b" "#f5f3ee"                 one pair (text, background)
//   node scripts/proui-contrast.mjs "#6b6b6b" "#f5f3ee" --size 14 --weight 400
//   node scripts/proui-contrast.mjs contrast.json                        a palette with named pairs, both themes
//   node scripts/proui-contrast.mjs src/styles.css                       custom properties from :root and dark blocks
//   add --json for tools, --ci to exit with 1 when a pair fails
//
// See look/colors/contrast.md for the workflow and the JSON format.

import { readFileSync } from 'node:fs';

// ---------- colour parsing ----------
const NAMED = { white: '#ffffff', black: '#000000', transparent: '#00000000' };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const num = (s, scale = 1) => (String(s).trim().endsWith('%') ? parseFloat(s) / 100 : parseFloat(s) / scale);

function parseColour(input, vars = {}, depth = 0) {
  let s = String(input).trim().toLowerCase();
  const v = s.match(/^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/);
  if (v) {
    if (depth > 10) throw new Error(`Circular variable ${v[1]}`);
    const val = vars[v[1]] ?? v[2];
    if (val == null) throw new Error(`Unknown variable ${v[1]}`);
    return parseColour(val, vars, depth + 1);
  }
  if (vars[s]) return parseColour(vars[s], vars, depth + 1);
  if (NAMED[s]) s = NAMED[s];
  let m = s.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    if (![6, 8].includes(h.length)) throw new Error(`Bad hex ${input}`);
    const n = (i) => parseInt(h.slice(i, i + 2), 16) / 255;
    return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) : 1 };
  }
  m = s.match(/^(rgba?|hsla?|oklch|oklab)\((.+)\)$/);
  if (!m) throw new Error(`Cannot read colour "${input}"`);
  const [body, alphaPart] = m[2].split('/');
  const p = body.replace(/,/g, ' ').trim().split(/\s+/);
  let a = alphaPart != null ? num(alphaPart) : p[3] != null ? num(p[3]) : 1;
  if (m[1].startsWith('rgb')) return { r: num(p[0], 255), g: num(p[1], 255), b: num(p[2], 255), a };
  if (m[1].startsWith('hsl')) {
    const h = parseFloat(p[0]) / 360, sat = num(p[1], 100), l = num(p[2], 100);
    const f = (n) => { const k = (n + h * 12) % 12, aa = sat * Math.min(l, 1 - l); return l - aa * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
    return { r: f(0), g: f(8), b: f(4), a };
  }
  if (m[1] === 'oklch') {
    const L = num(p[0]), C = parseFloat(p[1]), H = (parseFloat(p[2]) || 0) * Math.PI / 180;
    return { ...oklabToSrgb(L, C * Math.cos(H), C * Math.sin(H)), a };
  }
  return { ...oklabToSrgb(num(p[0]), parseFloat(p[1]), parseFloat(p[2])), a };
}

// ---------- colour spaces ----------
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function oklabToSrgb(L, A, B) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return {
    r: clamp(toGam(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s)),
    g: clamp(toGam(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s)),
    b: clamp(toGam(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)),
  };
}
function srgbToOklch({ r, g, b }) {
  const [R, G, Bl] = [r, g, b].map(toLin);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * Bl);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * Bl);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * Bl);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L, C: Math.hypot(A, B), H: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 };
}
const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
const hex = ({ r, g, b }) => '#' + [r, g, b].map((c) => Math.round(clamp(c) * 255).toString(16).padStart(2, '0')).join('');

// ---------- WCAG 2.2 ----------
const lum = ({ r, g, b }) => 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// ---------- APCA-W3 0.1.9 (advisory) ----------
function apca(txt, bg) {
  const Y = ({ r, g, b }) => { let y = 0.2126729 * r ** 2.4 + 0.7151522 * g ** 2.4 + 0.072175 * b ** 2.4; return y > 0.022 ? y : y + (0.022 - y) ** 1.414; };
  const yt = Y(txt), yb = Y(bg);
  if (Math.abs(yb - yt) < 0.0005) return 0;
  let out;
  if (yb > yt) { const s = (yb ** 0.56 - yt ** 0.57) * 1.14; out = s < 0.1 ? 0 : s - 0.027; }
  else { const s = (yb ** 0.65 - yt ** 0.62) * 1.14; out = s > -0.1 ? 0 : s + 0.027; }
  return out * 100;
}
// Minimum APCA Lc for readable text by size and weight (simplified from the APCA "bronze" guidance).
function apcaNeed(size, weight, use) {
  if (['ui', 'icon', 'border', 'focus'].includes(use)) return 45;
  if (use === 'decorative' || use === 'disabled') return 0;
  const bold = weight >= 600;
  if (size >= 36 || (bold && size >= 24)) return 45;
  if (size >= 24 || (bold && size >= 18)) return 60;
  if (size >= 16) return weight <= 300 ? 90 : 75;
  return 90;
}

// ---------- requirements ----------
function need({ size = 16, weight = 400, use = 'body' }) {
  if (use === 'decorative' || use === 'disabled') return { aa: 1, aaa: 1, kind: use };
  if (use === 'ui' || use === 'icon' || use === 'border' || use === 'focus') return { aa: 3, aaa: 3, kind: 'non-text (UI, icons, borders, focus)' };
  const large = size >= 24 || (weight >= 700 && size >= 18.66);
  return large ? { aa: 3, aaa: 4.5, kind: 'large text' } : { aa: 4.5, aaa: 7, kind: 'text' };
}

// Suggest the closest passing text colour: keep the hue, move OKLCH lightness as little as possible (either way),
// and only drop chroma when the hue cannot get there at full strength.
function fix(fg, bg, target) {
  const o = srgbToOklch(fg), h = (o.H * Math.PI) / 180;
  let best = null;
  for (const k of [1, 0.6, 0.3, 0]) {
    for (const dir of [-1, 1]) {
      for (let L = o.L; L >= 0 && L <= 1.0001; L += dir * 0.005) {
        const c = oklabToSrgb(Math.min(L, 1), o.C * k * Math.cos(h), o.C * k * Math.sin(h));
        if (ratio(c, bg) >= target) {
          const d = Math.abs(L - o.L) + (1 - k) * 0.5;
          if (!best || d < best.d) best = { d, hex: hex(c), oklch: `oklch(${(Math.min(L, 1) * 100).toFixed(1)}% ${(o.C * k).toFixed(3)} ${o.H.toFixed(1)})`, ratio: ratio(c, bg) };
          break;
        }
      }
    }
    if (best) break;
  }
  return best;
}

function check(pair, vars) {
  const bg = parseColour(pair.bg, vars);
  const bgSolid = bg.a < 1 ? over(bg, parseColour(pair.under ?? '#ffffff', vars)) : bg;
  const fgRaw = parseColour(pair.fg, vars), fg = fgRaw.a < 1 ? over(fgRaw, bgSolid) : fgRaw;
  const n = need(pair), r = ratio(fg, bgSolid), lc = apca(fg, bgSolid), lcNeed = apcaNeed(pair.size ?? 16, pair.weight ?? 400, pair.use ?? 'body');
  const res = {
    name: pair.name ?? `${pair.fg} on ${pair.bg}`, theme: pair.theme, fg: hex(fg), bg: hex(bgSolid), kind: n.kind,
    size: pair.size ?? 16, weight: pair.weight ?? 400, ratio: +r.toFixed(2), aa: r >= n.aa, aaa: r >= n.aaa,
    apca: +lc.toFixed(1), apcaOk: Math.abs(lc) >= lcNeed, apcaNeed: lcNeed,
  };
  if (!res.aa) res.fix = fix(fg, bgSolid, n.aa);
  return res;
}

// ---------- inputs ----------
function cssVars(css) {
  const themes = { light: {}, dark: {} };
  const take = (block, into) => { for (const m of block.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)) into[m[1]] = m[2].trim(); };
  for (const m of css.matchAll(/(:root|html)\s*\{([^}]*)\}/g)) take(m[2], themes.light);
  for (const m of css.matchAll(/(?:\[data-theme=["']?dark["']?\]|\.dark|\.theme-dark)[^{]*\{([^}]*)\}/g)) take(m[1], themes.dark);
  const media = css.match(/@media\s*\(prefers-color-scheme:\s*dark\)\s*\{([\s\S]*?)\}\s*\}/);
  if (media) for (const m of media[1].matchAll(/(:root|html)\s*\{([^}]*)/g)) take(m[2], themes.dark);
  if (!Object.keys(themes.dark).length) delete themes.dark;
  else themes.dark = { ...themes.light, ...themes.dark };
  return themes;
}
const isColour = (v, vars) => { try { parseColour(v, vars); return true; } catch { return false; } };
function guessPairs(vars) {
  const names = Object.keys(vars).filter((k) => isColour(vars[k], vars));
  const bgs = names.filter((k) => /(^--(bg|background|paper|surface|canvas|base|night|carbon|panel|card))|(-bg$)/.test(k) && !/(ink|text|dim|muted|line|border|fg)/.test(k));
  const fgs = names.filter((k) => /(text|ink|fg|foreground|muted|dim|accent|link|heading|on-|primary|danger|success|warning)/.test(k) && !bgs.includes(k));
  const pairs = [];
  for (const f of fgs) for (const b of bgs) pairs.push({ fg: `var(${f})`, bg: `var(${b})`, name: `${f} on ${b}`, use: /muted|dim/.test(f) ? 'body' : 'body' });
  return pairs;
}

function run() {
  const args = process.argv.slice(2), flag = (f) => args.includes(f);
  const opt = (f, d) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : d; };
  const pos = args.filter((a, i) => !a.startsWith('--') && !['--size', '--weight', '--use'].includes(args[i - 1]));
  let results = [];
  if (pos.length === 2) {
    results.push(check({ fg: pos[0], bg: pos[1], size: +opt('--size', 16), weight: +opt('--weight', 400), use: opt('--use', 'body') }, {}));
  } else if (pos.length === 1 && pos[0].endsWith('.json')) {
    const d = JSON.parse(readFileSync(pos[0], 'utf8'));
    for (const [theme, vars] of Object.entries(d.themes ?? { default: d.colors ?? {} })) {
      const v = Object.fromEntries(Object.entries(vars).map(([k, val]) => [k.startsWith('--') ? k : `--${k}`, val]));
      for (const p of d.pairs) {
        const ref = (x) => (v[`--${x}`] ? `var(--${x})` : x);
        results.push(check({ ...p, fg: ref(p.fg), bg: ref(p.bg), under: p.under ? ref(p.under) : undefined, theme, name: p.name ?? `${p.fg} on ${p.bg}` }, v));
      }
    }
  } else if (pos.length === 1) {
    const themes = cssVars(readFileSync(pos[0], 'utf8'));
    for (const [theme, vars] of Object.entries(themes)) for (const p of guessPairs(vars)) results.push(check({ ...p, theme }, vars));
    if (!results.length) { console.error('No colour custom properties found. Use a JSON file (see look/colors/contrast.md).'); process.exit(2); }
    if (!flag('--json')) console.log('Pairs guessed from token names (every text-like token on every background-like token). For the pairs you really use, write a JSON file: look/colors/contrast.md.');
  } else {
    console.log(readFileSync(new URL(import.meta.url)).toString().split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n'));
    process.exit(0);
  }

  const fails = results.filter((r) => !r.aa);
  if (flag('--json')) console.log(JSON.stringify({ results, fails: fails.length }, null, 2));
  else {
    let theme;
    for (const r of results) {
      if (r.theme !== theme) { theme = r.theme; if (theme) console.log(`\n${theme.toUpperCase()}`); }
      const mark = r.aa ? (r.aaa ? 'AAA ' : 'AA  ') : 'FAIL';
      const ap = r.apcaOk ? '' : `   APCA Lc ${Math.abs(r.apca)} < ${r.apcaNeed} for ${r.size}px/${r.weight}`;
      console.log(`${mark}  ${r.ratio.toFixed(2).padStart(5)}:1  ${r.name}  (${r.fg} on ${r.bg}, ${r.kind})${ap}`);
      if (r.fix) console.log(`      fix: ${r.fix.hex}  ${r.fix.oklch}  → ${r.fix.ratio.toFixed(2)}:1`);
    }
    console.log(`\n${results.length} pairs, ${fails.length} failing WCAG 2.2 AA, ${results.filter((r) => !r.apcaOk).length} below the APCA advice.`);
  }
  if (flag('--ci') && fails.length) process.exit(1);
}
run();
