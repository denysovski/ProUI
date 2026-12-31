#!/usr/bin/env node
// Every link and every path in the guides leads to something that exists. Runs on every push.
// Usage: node scripts/check-links.mjs [folder]
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

const root = process.argv[2] || '.', bad = [], files = [];
const walk = (d) => { for (const n of readdirSync(join(root, d))) { if (/^(\.git|node_modules|dist|_site|showcase)$/.test(n)) continue; const p = join(d, n); statSync(join(root, p)).isDirectory() ? walk(p) : files.push(p); } };
walk('.');
// showcase/ is a site of its own; showcase/build.mjs checks it
const top = new Set(readdirSync(root).filter((n) => statSync(join(root, n)).isDirectory() && !n.startsWith('.')));
const merged = (p) => { const d = dirname(p), r = join(root, d, 'README.md'); return existsSync(r) && readFileSync(r, 'utf8').includes(`\n## ${p.slice(d.length + 1)}`); }; // files folded into their folder's README
const has = (p) => existsSync(join(root, p)) || merged(p) || merged(dirname(p) + '/' + p.split('/').pop());
for (const f of files) {
  if (!/\.(md|html|css)$/.test(f) || f === 'CHANGELOG.md') continue;
  const text = readFileSync(join(root, f), 'utf8'), prose = text.replace(/```[\s\S]*?```/g, ''), heads = (p) => new Set((readFileSync(join(root, p), 'utf8').match(/^#+ .*$/gm) || []).map((h) => h.replace(/^#+ /, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-')));
  const links = f.endsWith('.md') ? [...prose.replace(/`[^`\n]*`/g, '').matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]) : [...text.matchAll(/(?:src|href)="([^"]+)"|url\(["']?([^"')]+)["']?\)/g)].map((m) => m[1] || m[2]);
  for (const l of links) {
    if (/^([a-z]+:|\/\/|\/|\$|\{|<|%)/i.test(l) || l.includes('<')) continue; const [p, frag] = l.split('#'), to = p ? normalize(join(dirname(f), p.split('?')[0])) : f;
    if (!has(to.replace(/\/$/, ''))) bad.push(`${f}: ${l}`);
    else if (f.endsWith('.md') && frag && to.endsWith('.md') && existsSync(join(root, to)) && !heads(to).has(decodeURIComponent(frag))) bad.push(`${f}: ${l} (no such heading)`);
  }
  if (f.endsWith('.md')) for (const [, p] of prose.matchAll(/`(?:node |python3 )?([\w./-]+\/[\w./-]*)`/g)) if (top.has(p.split('/')[0]) && p !== 'motion/react' && !has(p.replace(/\/$/, ''))) bad.push(`${f}: \`${p}\``);
}
if (bad.length) { console.error(bad.join('\n') + `\n${bad.length} paths lead nowhere.`); process.exit(1); }
console.log('Every path in the guides exists.');
