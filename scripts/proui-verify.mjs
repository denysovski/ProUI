#!/usr/bin/env node
// ProUI verify: opens the real site in a real browser and proves the things agents skip.
//
//   node scripts/proui-verify.mjs http://localhost:3000 [--pages /,/pricing]   (without --pages it follows the site's own links)
//                                       [--src .] [--out proui/verify] [--quick]
//
// Every page is opened at 360, 390, 768, 1024, 1440 and 1920 px, scrolled to the end and checked for:
//   overflow     something sticks out sideways (LY-19, LY-23)
//   images       broken, stretched, blurry, too heavy, or without reserved space (IM, PF)
//   readable     text over photos, video and gradients, measured on the real pixels behind the letters (CL-09, AX-05)
//   cut text     letters clipped by a box or the window (TY-28)
//   touch        targets under 24 px (AX), form text under 16 px that makes iPhones zoom in
//   jumps        layout shift over 0.1, content that never appears after its scroll animation
//   errors       console errors and failed requests
//   slow         text sent without compression (PF-17, not on localhost), the slowest answer of your own server (PF-40)
// Writes report.json, report.md and a screenshot of every page and width. Exit code 1 when a hard problem is left.
// Needs Playwright:  playwright@1.66.1 from npm, with its Chromium. Ask the person before you install it; many agent workspaces have it already.
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : args[i + 1]; };
const HERE = dirname(fileURLToPath(import.meta.url));

// a fingerprint of the source, so an old report cannot vouch for newer code
const SKIP = /^(node_modules|\.git|\.next|\.nuxt|\.svelte-kit|\.astro|\.vercel|\.netlify|\.claude|dist|build|out|coverage|proui|\.cache|\.turbo)$/;
export function fingerprint(root = '.') {
  const h = createHash('sha256');
  const walk = (d) => { for (const n of readdirSync(d).sort()) { if (SKIP.test(n)) continue; const p = join(d, n), s = statSync(p); if (s.isDirectory()) walk(p); else if (/^\.(html?|css|scss|sass|less|m?[jt]sx?|vue|svelte|astro|mdx?|json|svg|php|liquid)$/.test(extname(n)) && !/lock/.test(n) && !/\.md$/.test(n)) h.update(p).update(readFileSync(p)); } };
  walk(root); return h.digest('hex').slice(0, 16);
}

async function playwright() {
  const tries = [process.cwd(), HERE]; try { tries.push(join(execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(), 'x')); } catch { /* no npm */ }
  for (const t of tries) for (const m of ['playwright', 'playwright-core', '@playwright/test']) { try { const lib = await import(pathToFileURL(createRequire(join(t, 'x.js')).resolve(m)).href); return lib.chromium || lib.default.chromium; } catch { /* next */ } }
  console.error('Playwright is missing. It is Microsoft\'s free browser tool (npm package playwright, checked with 1.66.1). Ask the person before installing it, then see https://playwright.dev/docs/intro. Without it, open the pages by hand at 360, 390, 768, 1024, 1440 and 1920 px and say that you did.'); process.exit(3);
}

// ---- runs inside the page ----
const inspect = (w) => {
  const hard = [], warn = [], name = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const seen = (e) => e.checkVisibility ? e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) : e.offsetParent !== null;
  const ok = (e, id) => e.closest(`[data-proui-ok~="${id}"]`), vw = document.documentElement.clientWidth;
  // sideways
  const scroller = (e) => { for (let p = e.parentElement; p && p !== document.documentElement; p = p.parentElement) if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(p).overflowX)) return true; return false; };
  if (document.documentElement.scrollWidth > vw + 1) {
    const who = [...document.body.querySelectorAll('*')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > vw + 1 || r.left < -1) && !scroller(e); }).slice(0, 5).map(name);
    hard.push({ check: 'overflow', what: `page is ${document.documentElement.scrollWidth - vw} px wider than the window`, where: who.join(', ') });
  }
  // images
  for (const im of document.images) {
    const r = im.getBoundingClientRect(); if (!r.width || !r.height || !seen(im) || ok(im, 'images')) continue; const src = (im.currentSrc || im.src).slice(0, 110), svg = /\.svg|image\/svg/.test(src);
    if (!im.complete || !im.naturalWidth) { hard.push({ check: 'images', what: 'does not load', where: src || name(im) }); continue; }
    const cs = getComputedStyle(im), box = im.clientWidth && im.clientHeight ? im.clientWidth / im.clientHeight : 0, nat = im.naturalWidth / im.naturalHeight, cover = /cover/.test(cs.objectFit), need = cover ? Math.max(im.clientWidth, im.clientHeight * nat) : /contain|scale-down/.test(cs.objectFit) ? Math.min(im.clientWidth, im.clientHeight * nat) : im.clientWidth;
    if (/fill/.test(cs.objectFit) && box && Math.abs(box / nat - 1) > 0.04) hard.push({ check: 'images', what: `stretched (${nat.toFixed(2)} shown as ${box.toFixed(2)}); use object-fit: cover`, where: src });
    if (!svg && need > 60 && im.naturalWidth < need * 0.85) hard.push({ check: 'images', what: `blurry: ${im.naturalWidth} px file shown ${Math.round(need)} px wide`, where: src });
    if (!svg && im.naturalWidth > need * 3.2 && im.naturalWidth > 900) warn.push({ check: 'images', what: `${im.naturalWidth} px file for a ${Math.round(need)} px place; add srcset`, where: src });
    if (!im.hasAttribute('alt')) hard.push({ check: 'images', what: 'no alt text', where: src });
    if (!(im.getAttribute('width') && im.getAttribute('height')) && cs.aspectRatio === 'auto' && !/absolute|fixed/.test(cs.position)) warn.push({ check: 'images', what: 'no width and height, the page jumps when it loads', where: src });
  }
  // touch
  if (w <= 430) for (const e of document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=tab], summary')) {
    if (!seen(e) || ok(e, 'touch')) continue; const r = e.getBoundingClientRect(), cs = getComputedStyle(e); if (r.width < 2) continue;
    if (cs.opacity !== '0' && /^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) && !/checkbox|radio|range|color|file|submit|button/.test(e.type) && parseFloat(cs.fontSize) < 16) hard.push({ check: 'touch', what: `field text is ${cs.fontSize}, iPhones zoom the page in under 16 px`, where: name(e) });
    if (cs.display === 'inline' && e.closest('p, li, dd, td, figcaption, label, small')) continue; const lab = e.closest('label')?.getBoundingClientRect(), W = Math.max(r.width, lab?.width || 0), H = Math.max(r.height, lab?.height || 0);
    if (Math.min(W, H) < 24) (Math.min(W, H) < 18 ? hard : warn).push({ check: 'touch', what: `target is ${Math.round(W)} × ${Math.round(H)} px`, where: name(e) + ' ' + (e.innerText || e.ariaLabel || '').trim().slice(0, 24) }); else if (Math.min(W, H) < 40) warn.push({ check: 'touch', what: `target is ${Math.round(W)} × ${Math.round(H)} px, aim for 44`, where: name(e) + ' ' + (e.innerText || e.ariaLabel || '').trim().slice(0, 24) });
  }
  // the text of the page: small, or still invisible after the whole page was scrolled
  const texts = []; const it = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = it.nextNode());) {
    const e = n.parentElement, t = n.textContent.trim(); if (t.length < 2 || !e || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION|TITLE|TEXT|TSPAN)$/i.test(e.tagName) || !e.checkVisibility?.({ checkVisibilityCSS: true })) continue;
    let op = 1; for (let p = e; p; p = p.parentElement) op *= parseFloat(getComputedStyle(p).opacity); const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect(); if (r.width < 3 || r.height < 3 || e.closest('[aria-hidden=true]')) continue;
    const mx = r.left + r.width / 2, my = r.top + Math.min(r.height / 2, 14); if (mx > 0 && mx < vw && my > 0 && my < innerHeight) { const over = document.elementFromPoint(mx, my); if (over && !e.contains(over) && !over.contains(e)) continue; } // right now under a fixed header or a panel
    const cs = getComputedStyle(e), size = parseFloat(cs.fontSize);
    if (op < 0.05) { if (!ok(e, 'reveal') && !e.closest('dialog, [popover], [role=menu], [role=tooltip], [aria-live], [inert]')) warn.push({ check: 'jumps', what: 'still invisible after scrolling the whole page', where: name(e) + ' "' + t.slice(0, 30) + '"' }); continue; }
    if (size < 11.5) warn.push({ check: 'readable', what: `text is ${cs.fontSize}`, where: name(e) + ' "' + t.slice(0, 24) + '"' });
    if (/text/.test(cs.webkitBackgroundClip || cs.backgroundClip) || cs.mixBlendMode !== 'normal' || ok(e, 'contrast') || e.closest('[disabled], [aria-disabled=true]')) continue;
    const m = cs.color.match(/[\d.]+/g)?.map(Number); if (!m || !/^rgb/.test(cs.color)) continue; const a = (m[3] ?? 1) * op; if (a < 0.05) continue;
    texts.push({ t: t.slice(0, 36), n: name(e), c: m.slice(0, 3), a, big: size >= 24 || (size >= 18.66 && +cs.fontWeight >= 700), x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height });
  }
  if (!document.documentElement.lang) hard.push({ check: 'errors', what: 'html has no lang', where: 'html' }); if (document.querySelectorAll('h1').length !== 1) warn.push({ check: 'errors', what: `${document.querySelectorAll('h1').length} h1 headings`, where: 'page' });
  return { hard, warn, texts, cls: window.__cls || 0 };
};
// contrast on the pixels: the page is photographed with its letters made transparent, then every line of text is compared with what lies behind it
const measure = async ({ shot, texts, k }) => {
  const im = new Image(); im.src = 'data:image/png;base64,' + shot; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); const out = [];
  const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), lum = (r, gg, b) => 0.2126 * lin(r) + 0.7152 * lin(gg) + 0.0722 * lin(b);
  for (const t of texts) {
    const x = Math.max(0, Math.round(t.x * k)), y = Math.max(0, Math.round(t.y * k)), w = Math.min(im.width - x, Math.round(t.w * k)), h = Math.min(im.height - y, Math.round(t.h * k)); if (w < 2 || h < 2) continue;
    const d = g.getImageData(x, y, w, h).data, rs = [], step = Math.max(1, Math.floor((w * h) / 900));
    for (let i = 0; i < w * h; i += step) { const r = d[i * 4], gg = d[i * 4 + 1], b = d[i * 4 + 2], L = lum(r, gg, b), T = lum(t.c[0] * t.a + r * (1 - t.a), t.c[1] * t.a + gg * (1 - t.a), t.c[2] * t.a + b * (1 - t.a)); rs.push((Math.max(L, T) + 0.05) / (Math.min(L, T) + 0.05)); }
    rs.sort((p, q) => p - q); const worst = rs[Math.floor(rs.length * 0.15)], need = t.big ? 3 : 4.5; if (worst < need - 0.05) out.push({ hard: worst < need * 0.82, check: 'readable', what: `contrast ${worst.toFixed(1)} behind the letters, needs ${need}`, where: `${t.n} "${t.t}"` });
  }
  return out;
};

async function main() {
  const base = args.find((a) => /^https?:/.test(a)); if (!base) { console.error('Usage: node proui-verify.mjs <url> [--pages /,/about] [--src .] [--out proui/verify] [--quick]'); process.exit(3); }
  let pages = (opt('pages', '') || '').split(',').filter(Boolean); const widths = args.includes('--quick') ? [390, 1440] : [360, 390, 768, 1024, 1440, 1920], out = resolve(opt('out', 'proui/verify')), src = opt('src', '.'); mkdirSync(out, { recursive: true });
  const cut = readFileSync(join(HERE, 'proui-cut-text.js'), 'utf8'), chromium = await playwright(), b = await chromium.launch(), tool = await (await b.newContext()).newPage(), rows = [];
  if (!pages.length) { // no list given: start at the home page and follow the site's own links, at most 25 pages
    const root = new URL(base.endsWith('/') ? base : base + '/'), pg = await (await b.newContext()).newPage(), found = ['']; for (let i = 0; i < found.length && found.length < 25; i++) { try { await pg.goto(new URL(found[i], root).href, { waitUntil: 'load', timeout: 30000 }); await pg.waitForTimeout(400); for (const h of await pg.evaluate(() => [...document.querySelectorAll('a[href]')].filter((x) => !x.hasAttribute('download') && !/logout|signout|odhlasit/i.test(x.href)).map((x) => x.href))) { const u = new URL(h); if (u.origin !== root.origin || !u.pathname.startsWith(root.pathname) || /\.(pdf|zip|png|jpe?g|webp|svg|mp4|xml|txt|csv|ics)$/i.test(u.pathname)) continue; const q = u.pathname.slice(root.pathname.length); if (!found.includes(q) && found.length < 25) found.push(q); } } catch { /* reported below */ } }
    pages = found.map((x) => '/' + x); await pg.context().close(); console.log('Pages found: ' + pages.join(', '));
  }
  for (const path of pages) for (const w of widths) {
    const url = new URL(path.replace(/^\//, ''), base.endsWith('/') ? base : base + '/').href, h = w < 700 ? 844 : w < 1100 ? 1024 : 900;
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 1100, isMobile: w < 700 }), pg = await ctx.newPage(), add = (hard, list) => list.forEach((x) => rows.push({ level: hard ? 'hard' : 'warn', page: path, width: w, ...x }));
    const errs = new Map(); const err = (what, where, hard = true) => errs.set(what + where, { check: 'errors', what, where, hard });
    pg.on('pageerror', (e) => err(String(e).slice(0, 140), 'script')); pg.on('console', (m) => m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text()) && err(m.text().slice(0, 140), 'console'));
    let shell = false; pg.on('response', (r) => { if (r.status() === 404 && r.request().isNavigationRequest() && r.frame() === pg.mainFrame()) shell = true; }); pg.on('response', (r) => r.status() >= 400 && !(r.request().isNavigationRequest() && r.status() === 404) && err('HTTP ' + r.status(), r.url().slice(0, 110), new URL(r.url()).host === new URL(base).host)); pg.on('requestfailed', (r) => !/ERR_ABORTED/.test(r.failure()?.errorText || '') && err(r.failure()?.errorText || 'failed', r.url().slice(0, 110), new URL(r.url()).host === new URL(base).host));
    const local = /^(localhost|127\.|\[::1\]|0\.0\.0\.0)|\.(localhost|test)$/.test(new URL(base).hostname), late = { ms: 0 }; if (w === widths[0]) pg.on('requestfinished', async (q) => { try {
      const r = await q.response(), hd = r.headers(), u = new URL(q.url()); if (u.host !== new URL(base).host) return; const t = q.timing(), ms = Math.round(t.responseStart - t.requestStart); if (ms > late.ms) Object.assign(late, { ms, u: u.pathname });
      if (!local && r.status() === 200 && /^(text\/|application\/(json|javascript|xml|ld\+json)|image\/svg)/.test(hd['content-type'] || '') && !hd['content-encoding']) { const n = +hd['content-length'] || (await r.body()).length; if (n > 1400) add(false, [{ check: 'slow', what: `${Math.round(n / 1024)} kB of text sent without compression (PF-17)`, where: u.pathname.slice(0, 110) }]); }
    } catch { /* the page moved on */ } });
    await pg.addInitScript(() => { window.__cls = 0; try { new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift', buffered: true }); } catch { /* old browser */ } });
    try { await pg.goto(url, { waitUntil: 'load', timeout: 45000 }); } catch (e) { add(true, [{ check: 'errors', what: 'page does not open: ' + String(e).slice(0, 90), where: url }]); await ctx.close(); continue; }
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(1200); await pg.screenshot({ path: join(out, `${path.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home'}-${w}-first.jpg`), type: 'jpeg', quality: 72 });
    // like a person: scroll to the end so everything lazy loads and every reveal runs, then back up
    await pg.evaluate(async () => { const s = (y) => window.scrollTo({ top: y, behavior: 'instant' }); for (let y = 0; y < Math.min(document.documentElement.scrollHeight, 30000); y += innerHeight * 0.6) { s(y); await new Promise((r) => setTimeout(r, 130)); } await new Promise((r) => setTimeout(r, 700)); }); const tall = await pg.evaluate(() => Math.min(document.documentElement.scrollHeight, 16000)); await pg.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await pg.waitForTimeout(900);
    if (shell) { const own = await pg.evaluate(() => !/404|not found|nenalezen/i.test(document.title + ' ' + (document.querySelector('h1')?.innerText || ''))); add(!own, [{ check: 'errors', what: own ? 'answers 404 but shows a page (single-page fallback); search engines will drop it' : 'link to a page that does not exist', where: url }]); }
    const r = await pg.evaluate(inspect, w); add(true, r.hard); add(false, r.warn); if (r.cls > 0.1) add(true, [{ check: 'jumps', what: `layout shift ${r.cls.toFixed(2)}, the limit is 0.1`, where: 'page' }]);
    const clipped = await pg.evaluate(cut.trim().replace(/;$/, '')); add(true, (clipped || []).slice(0, 12).map((c) => ({ check: 'cut text', what: `"${c.text}" is cut ${c.px} px on the ${c.side} by ${c.by}`, where: c.element })));
    await pg.screenshot({ path: join(out, `${path.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home'}-${w}-full.jpg`), type: 'jpeg', quality: 60, fullPage: true, clip: { x: 0, y: 0, width: w, height: tall } }).catch(() => {});
    // contrast is measured in windows, because pinned sections and parallax only look right where the reader is
    if ([390, 1440].includes(w)) for (const at of [0, 0.25, 0.5, 0.75, 1]) {
      await pg.evaluate((p) => window.scrollTo({ top: p * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' }), at); await pg.waitForTimeout(700); const now = await pg.evaluate(inspect, w), sy = await pg.evaluate(() => scrollY);
      const vis = now.texts.map((t) => ({ ...t, y: t.y - sy })).filter((t) => t.y >= 0 && t.y + t.h <= h && t.x >= 0); const st = await pg.addStyleTag({ content: '*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important;transition:none!important}' }); await pg.waitForTimeout(60);
      const shot = (await pg.screenshot({ type: 'png' })).toString('base64'); await st.evaluate((e) => e.remove()); const bad = await tool.evaluate(measure, { shot, texts: vis, k: 1 }); for (const x of bad) add(x.hard, [{ check: x.check, what: x.what, where: x.where }]);
    }
    if (late.ms > 800) add(false, [{ check: 'slow', what: `the server thinks for ${late.ms} ms; measure its steps and fix the biggest (PF-40)`, where: late.u }]);
    errs.forEach((x) => add(x.hard, [{ check: x.check, what: x.what, where: x.where }])); await ctx.close(); process.stdout.write('.');
  }
  await b.close();
  // the same problem at several widths is one problem
  const m = new Map(); for (const r of rows) { const key = [r.level, r.page, r.check, r.where, r.what.replace(/[\d.]+/g, '#')].join('|'); const x = m.get(key); x ? x.widths.add(r.width) : m.set(key, { ...r, widths: new Set([r.width]) }); }
  const all = [...m.values()].map(({ width, ...r }) => ({ ...r, widths: [...r.widths] })), hard = all.filter((r) => r.level === 'hard'), warn = all.filter((r) => r.level === 'warn');
  const report = { url: base, pages, widths, time: new Date().toISOString(), fingerprint: fingerprint(src), quick: args.includes('--quick'), hard: hard.length, warn: warn.length, findings: [...hard, ...warn] }; writeFileSync(join(out, 'report.json'), JSON.stringify(report, null, 1));
  const line = (r) => `- **${r.check}** ${r.page} at ${r.widths.join(', ')} px: ${r.what} (${r.where})`; writeFileSync(join(out, 'report.md'), `# ProUI verify\n\n${base}, ${report.time}\n\n## Must be fixed: ${hard.length}\n\n${hard.map(line).join('\n') || 'Nothing.'}\n\n## Look at: ${warn.length}\n\n${warn.map(line).join('\n') || 'Nothing.'}\n`);
  console.log(`\n${pages.length} page(s), ${widths.length} widths: ${hard.length} must be fixed, ${warn.length} to look at\n`); hard.slice(0, 40).forEach((r) => console.log(line(r))); if (warn.length) console.log('\nLook at:'); warn.slice(0, 15).forEach((r) => console.log(line(r)));
  console.log(`\nScreenshots and report.md are in ${out}. Open the screenshots: a script cannot see an ugly page.`); process.exit(hard.length ? 1 : 0);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
