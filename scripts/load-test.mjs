#!/usr/bin/env node
// Load test without a library: more and more people use your site, and you see where it starts to hurt.
//   node scripts/load-test.mjs http://localhost:3000/ /api/feed /search?q=boots
//   --users 10,50,100,250   people at once in each stage      --seconds 10   length of a stage
//   --pause 1000            how long a person reads (ms)      --slow 800     a p95 above this is a failure (ms)
//   --header "Cookie: …"    repeat for more headers           --json out.json
// It runs against this computer and private networks. A public address must agree first: it has to serve the word "allow"
// at /.well-known/load-test.txt, which only its owner can do. Never test a site that is not yours, and tell your host first.
import { writeFileSync } from 'node:fs';
import { performance } from 'node:perf_hooks';

const args = process.argv.slice(2), opt = { users: '10,50,100,250', seconds: '10', pause: '1000', slow: '800' }, headers = { 'user-agent': 'ProUI load test' }, paths = []; let base;
for (let i = 0; i < args.length; i++) { const a = args[i]; if (a === '--header') { const h = args[++i], k = h.indexOf(':'); headers[h.slice(0, k).trim()] = h.slice(k + 1).trim(); } else if (a.startsWith('--')) opt[a.slice(2)] = args[++i]; else if (!base) base = new URL(a); else paths.push(a); }
if (!base) { console.log('Usage: node scripts/load-test.mjs http://localhost:3000/ [/more /paths] [--users 10,50,100] [--seconds 10] [--slow 800]'); process.exit(2); }
paths.unshift(base.pathname + base.search);
const near = /^(localhost|.*\.localhost|.*\.test|127\.\d+\.\d+\.\d+|\[::1\]|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/.test(base.hostname);
if (!near) { const ok = await fetch(new URL('/.well-known/load-test.txt', base), { redirect: 'error' }).then(async (r) => r.ok && (await r.text()).trim() === 'allow').catch(() => false); if (!ok) { console.error(`${base.hostname} did not agree to a load test. If it is yours, serve the word "allow" at ${base.origin}/.well-known/load-test.txt, better on staging than on the live site.`); process.exit(2); } }

const at = (v, p) => v.length ? v[Math.min(v.length - 1, Math.ceil(v.length * p) - 1)] : 0, ms = (n) => n >= 1000 ? `${(n / 1000).toFixed(1)} s` : `${Math.round(n)} ms`, wait = (t) => new Promise((r) => setTimeout(r, t)), out = []; let broke = null;
async function stage(users) {
  const end = performance.now() + opt.seconds * 1000, log = [];
  const person = async (n) => { await wait(Math.random() * Math.min(1000, opt.seconds * 200)); for (let i = n; performance.now() < end; i++) { const p = paths[i % paths.length], t0 = performance.now(); let status; try { const r = await fetch(new URL(p, base), { headers, signal: AbortSignal.timeout(15000) }); await r.arrayBuffer(); status = r.status; } catch (e) { status = e.name === 'TimeoutError' ? 'timeout' : 'no answer'; } log.push({ p, status, t: performance.now() - t0 }); await wait(opt.pause * (.5 + Math.random())); } };
  await Promise.all(Array.from({ length: users }, (_, n) => person(n))); return log;
}
console.log(`${base.origin}: ${paths.join(', ')}\n`);
for (const users of opt.users.split(',').map(Number)) {
  const log = await stage(users), t = log.map((x) => x.t).sort((a, z) => a - z), bad = log.filter((x) => typeof x.status === 'string' || x.status >= 500 || x.status === 429), rate = bad.length / log.length, r = { users, requests: log.length, perSecond: +(log.length / opt.seconds).toFixed(1), p50: at(t, .5), p95: at(t, .95), p99: at(t, .99), failed: bad.length, why: {} };
  for (const x of bad) r.why[x.status] = (r.why[x.status] || 0) + 1; r.slowest = paths.map((p) => { const v = log.filter((x) => x.p === p).map((x) => x.t).sort((a, z) => a - z); return { path: p, p95: at(v, .95) }; }).sort((a, z) => z.p95 - a.p95); out.push(r);
  console.log(`${String(users).padStart(5)} people   ${String(r.perSecond).padStart(6)} requests a second   half under ${ms(r.p50)}, 95 % under ${ms(r.p95)}, 99 % under ${ms(r.p99)}   ${bad.length ? `${bad.length} failed (${Object.entries(r.why).map(([k, v]) => `${k}: ${v}`).join(', ')})` : 'none failed'}`); if (paths.length > 1) console.log(`                slowest: ${r.slowest[0].path}, ${ms(r.slowest[0].p95)}`);
  if (rate > .01 || r.p95 > +opt.slow) { broke = r; console.log(`\nIt stops being good at ${users} people: ${rate > .01 ? `${(rate * 100).toFixed(1)} % of requests failed` : `95 % of requests need up to ${ms(r.p95)}, the limit is ${ms(+opt.slow)}`}.\nLook there first: ${r.slowest[0].path}. Then caching, an index, or a job for slow work (code/production/SCALE.md).`); break; }
}
if (!broke) console.log(`\nGood up to ${out.at(-1).users} people at once.`); if (opt.json) writeFileSync(opt.json, JSON.stringify(out, null, 2)); process.exit(broke ? 1 : 0);
