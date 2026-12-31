#!/usr/bin/env node
// Builds the live gallery of ProUI. One demo = one small file in showcase/demos/. No packages.
//   node showcase/build.mjs [_site]
// A demo starts with a comment: title, group, say (one sentence), and what it needs:
//   fx      folders from motion/effects/fx/ whose CSS and JS it uses     page   a ready page from this repository instead of its own markup
//   size    small, normal, wide, tall                                    w      how wide the demo thinks its window is
//   play    scroll, updown, inner: moves by itself in the gallery        tap    selectors | ms: presses them one after another
//   hand    a pointer that shows it: "a" over a, "a!" press, "a!!" hold, "a>90,0" drag, "out" leaves
//   reload  ms: starts again                                             good   what it is for      prompt  otherwise taken from fx/PROMPTS.md
// "@sea" is a picture from showcase/img/. <script data-after> runs after the effect's own code. A file that is not in order.txt comes first in its group.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..'), out = process.argv[2] || join(root, '_site'), read = (p) => readFileSync(p, 'utf8'), esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const GROUPS = ['Navigation', 'App bars', 'Text', 'Buttons', 'Scroll', 'Photos', 'Glass and light', 'Lists and forms', 'Loading', 'Movement', 'Whole pages'], SITE = 'https://denysovski.github.io/ProUI/';
rmSync(out, { recursive: true, force: true }); mkdirSync(join(out, 'e'), { recursive: true });
for (const d of ['img', 'fonts']) cpSync(join(here, d), join(out, d), { recursive: true });
const fxDir = join(root, 'motion/effects/fx'); for (const d of readdirSync(fxDir)) if (statSync(join(fxDir, d)).isDirectory()) cpSync(join(fxDir, d), join(out, 'fx', d), { recursive: true });
cpSync(join(root, 'motion/easing/ease.css'), join(out, 'ease.css'));
const prompts = Object.fromEntries([...read(join(fxDir, 'PROMPTS.md')).matchAll(/^- \[`([\w-]+)`\]\([^)]*\): (.*)$/gm)].map((m) => [m[1], m[2]]));
const order = read(join(here, 'order.txt')).split('\n').filter(Boolean), pics = new Set(readdirSync(join(here, 'img')).map((f) => f.split('.')[0])), bad = [];
const pic = (s, up) => s.replace(/@([a-z]+)\b/g, (m, n) => (pics.has(n) ? `${up}img/${n}.webp` : m));
const stamp = createHash('sha1').update(readdirSync(join(here, 'shell')).map((f) => read(join(here, 'shell', f))).join('')).digest('hex').slice(0, 8);
const demos = readdirSync(join(here, 'demos')).filter((f) => f.endsWith('.html')).map((f) => {
  const slug = f.slice(0, -5), src = read(join(here, 'demos', f)), head = src.match(/^<!--\n([\s\S]*?)-->\n/); if (!head) { bad.push(`${f}: no description at the top`); return null; }
  const o = { slug, size: 'normal' }; for (const l of head[1].trim().split('\n')) { const i = l.indexOf(':'); o[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
  o.prompt ||= prompts[slug] || prompts[(o.fx || '').split(' ')[0]]; for (const k of ['title', 'group', 'say', 'good', 'prompt']) if (!o[k]) bad.push(`${f}: "${k}" is missing`); if (!GROUPS.includes(o.group)) bad.push(`${f}: unknown group "${o.group}"`);
  o.body = src.slice(head[0].length); return o; }).filter(Boolean);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
// ---------- ready pages, with their typefaces from here instead of from Google
const pageUrl = {}; const local = (html, up) => { const fam = html.match(/family=([\w+]+):/); html = html.replace(/<link rel="preconnect"[^>]*>/g, '').replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>/g, ''); if (!fam) return html; const n = fam[1].replace(/\+/g, ' '), file = n.toLowerCase().replace(/ /g, '-'); if (!existsSync(join(here, 'fonts', file + '.woff2'))) { console.error(`showcase/fonts/${file}.woff2 is missing`); process.exit(1); } return html.replace('</title>', `</title><style>@font-face{font-family:"${n}";src:url(${up}fonts/${file}.woff2) format("woff2");font-weight:100 900;font-display:swap}</style>`); };
for (const p of new Set(demos.map((d) => d.page).filter(Boolean))) { const dir = dirname(p); if (!existsSync(join(out, dir))) cpSync(join(root, dir), join(out, dir), { recursive: true, filter: (f) => !f.endsWith('.md') }); const up = '../'.repeat(dir.split('/').length); writeFileSync(join(out, p), local(read(join(root, p)), up).replaceAll('../../../motion/effects/fx/', up + 'fx/').replace('</body>', `<script src="${up}frame.js?${stamp}"></script></body>`)); pageUrl[p] = p; }
// ---------- one page for every demo
for (const d of demos) {
  if (d.page) { d.url = pageUrl[d.page]; continue; } d.url = `e/${d.slug}.html`; const fx = (d.fx || '').split(' ').filter(Boolean), after = []; let body = pic(d.body, '../').replaceAll('"../fx/', '"../fx/').replace(/<script data-after>[\s\S]*?<\/script>/g, (m) => { after.push(m.replace(' data-after', '')); return ''; });
  const css = fx.flatMap((n) => readdirSync(join(fxDir, n)).filter((f) => f.endsWith('.css')).map((f) => `<link rel="stylesheet" href="../fx/${n}/${f}">`)), js = d.module ? [] : fx.flatMap((n) => readdirSync(join(fxDir, n)).filter((f) => f.endsWith('.js')).map((f) => `<script src="../fx/${n}/${f}"></script>`));
  if (d.wait === 'fonts') { const s = body.match(/<script>([\s\S]*?)<\/script>/); body = body.replace(s[0], ''); const src = js.splice(0).map((t) => t.match(/src="([^"]+)/)[1]); js.push(`<script>document.fonts.load('600 40px Hanken').then(() => { ${s[1]}\nfor (const u of ${JSON.stringify(src)}) document.body.append(Object.assign(document.createElement('script'), { src: u })); })</script>`); }
  writeFileSync(join(out, d.url), `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(d.title)}, a ProUI demo</title><meta name="robots" content="noindex"><link rel="stylesheet" href="../ease.css"><link rel="stylesheet" href="../frame.css?${stamp}">${css.join('')}</head><body data-play="${d.play || ''}" data-tap="${esc(d.tap || '')}" data-reload="${d.reload || ''}" data-hand="${esc(d.hand || (d.fx === 'button-reactions' ? '.xb!, out' : ''))}">${body}${js.join('')}${after.join('')}<script src="../frame.js?${stamp}"></script></body></html>`);
}
// ---------- the gallery
const rank = (d) => { const i = order.indexOf(d.slug); return i < 0 ? -1 : i; }, id = (g) => g.toLowerCase().replace(/ /g, '-'), arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16 16 8M9 8h7v7"/></svg>';
const sections = GROUPS.map((g) => ({ g, list: demos.filter((d) => d.group === g).sort((a, b) => rank(a) - rank(b)) })).filter((s) => s.list.length);
const tile = (d) => `<li class="tile ${d.size}" id="t-${d.slug}" data-find="${esc(`${d.title} ${d.say} ${d.group} ${d.good}`.toLowerCase())}"><div class="stage${d.play || d.page ? ' closed' : ''}" data-src="${d.url}" data-w="${d.w || 380}"></div><a href="#${d.slug}">${esc(d.title)}${arrow}</a></li>`;
const data = Object.fromEntries(sections.flatMap((s) => s.list).map((d) => [d.slug, { title: d.title, say: d.say, good: d.good, prompt: d.prompt, url: d.url, group: d.group, scroll: !!(d.play || d.page) }]));
const html = read(join(here, 'shell/index.html')).replaceAll('{{v}}', stamp).replaceAll('{{site}}', SITE).replaceAll('{{nav}}', sections.map((s) => `<li><a href="#${id(s.g)}">${s.g}</a></li>`).join('')).replace('{{sections}}', () => sections.map((s) => `<section id="${id(s.g)}" aria-labelledby="h-${id(s.g)}"><h2 id="h-${id(s.g)}">${s.g}</h2><ul class="grid${s.g === 'Buttons' ? ' dense' : ''}">${s.list.map(tile).join('')}</ul></section>`).join('\n')).replace('{{data}}', () => JSON.stringify(data).replace(/</g, '\\u003c'));
writeFileSync(join(out, 'index.html'), html); for (const f of readdirSync(join(here, 'shell'))) if (f !== 'index.html') cpSync(join(here, 'shell', f), join(out, f)); writeFileSync(join(out, '.nojekyll'), '');
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`); writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}</loc></url></urlset>`);
console.log(`${demos.length} demos in ${out}`);
