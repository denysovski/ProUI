#!/usr/bin/env node
// ProUI, step by step. It prints the step the work is on, and gives out the next one only when this one is proven.
//
//   node proui.mjs start [small]             begin: makes a proui/ folder in the project, touches nothing else
//   node proui.mjs next                      print the current step
//   node proui.mjs rules SL TY               print rulebooks by prefix, or single rules: rules SL-17
//   node proui.mjs find <words>              which file in ProUI knows about it
//   node proui.mjs read <file>               print a ProUI file, also one that was merged into its folder's README.md
//   node proui.mjs done <step> "what was checked and how"
//   node proui.mjs ask <step> "question"     wait for the person (the only way to stop early)
//   node proui.mjs status | check            where the work is | exit 0 only when everything is closed and the report fits the code
//   node proui.mjs guard                     optional: shows a Claude Code hook that stops it from finishing early; written only with --agreed
//
// State lives in proui/steps.json of the project. Never edit it by hand.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fingerprint } from './proui-verify.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), DIR = 'proui', FILE = join(DIR, 'steps.json'), ME = `node ${DIR}/tools/proui.mjs`;
const read = (f) => (existsSync(join(DIR, f)) ? readFileSync(join(DIR, f), 'utf8') : '');
const brief = () => { const n = read('BRIEF.md').replace(/<!--[\s\S]*?-->/g, '').split('\n').filter((l) => /^[-*] .*:\s*\S/.test(l)).length; return n >= 6 ? '' : `${DIR}/BRIEF.md: ${n} of at least 6 lines filled in`; };
const section = (name, min) => () => { const part = read('DECISIONS.md').split(/^## /m).find((s) => s.toLowerCase().startsWith(name.toLowerCase())) || ''; const n = part.split('\n').filter((l) => /^- .*:\s*\S/.test(l) || /^- \[x\]/i.test(l)).length; return n >= min ? '' : `${DIR}/DECISIONS.md, "${name}": ${n} of at least ${min} lines filled in`; };
const refs = (n) => () => { const k = new Set(read('RESEARCH.md').match(/https?:\/\/[^\s)>\]]+/g) || []).size; return k >= n ? '' : `${DIR}/RESEARCH.md needs ${n} references you really opened, each with its link (now ${k})`; };
const verified = (full) => () => {
  const f = join(DIR, 'verify', 'report.json'); if (!existsSync(f)) return `run  node ${DIR}/tools/proui-verify.mjs <url>  against the running site first`;
  const r = JSON.parse(readFileSync(f, 'utf8')); if (full && (r.quick || r.widths.length < 6)) return 'this step needs all six widths: run proui-verify without --quick';
  if (r.hard) return `${r.hard} problems must be fixed, see ${DIR}/verify/report.md`; return r.fingerprint === fingerprint('.') ? '' : 'the code changed after the last proui-verify run: run it again';
};
const names = (list) => (note) => { const miss = list.split(' ').filter((p) => !new RegExp(`\\b${p}\\b`).test(note)); return miss.length ? `the note says nothing about ${miss.join(', ')}. Write what each rulebook changed, or "${miss[0]} n/a, because …"` : ''; };

// the easing model is in the code (MO-43): its names are declared somewhere and used, or the note says why not
const eased = (note) => { if (/MO-43 n\/a, \S{4,}/.test(note)) return ''; let def = 0, used = 0; const walk = (d) => { for (const n of readdirSync(d)) { if (/^(node_modules|\.git|\.next|dist|build|out|proui|\.\w+)$/.test(n)) continue; const p = join(d, n); if (statSync(p).isDirectory()) walk(p); else if (/\.(css|scss|html?|[mc]?[jt]sx?|vue|svelte|astro)$/.test(n)) { const t = readFileSync(p, 'utf8'); if (/--ease-lead\s*:/.test(t) && /--ease-land\s*:/.test(t)) { def++; if (/The Settle|Settle model/i.test(t)) continue; } used += (t.match(/var\(--ease-(lead|follow|land|leave|spring)|css\('(lead|follow|land|leave)'|ease-(lead|follow|land|leave|spring)\b(?!\s*:)/g) || []).length; } } }; walk('.');
  return def && used > 1 ? '' : `${def ? 'ease.css is there, but nothing moves by it' : 'the easing model is missing'}: copy motion/easing/ease.css and use its names (MO-43), or write "MO-43 n/a, because …"`; };

const FULL = [
  ['ask', '01-ask', section('Intake', 8), brief], ['look', '02-look', refs(6), section('Direction', 1)], ['system', '03-system', section('Type and colour', 6)], ['outline', '04-outline', section('Outline', 4)],
  ['first-screen', '05-first-screen', verified(false)], ['build', '06-build', eased],
  ['eyes', '07-eyes', names('SL DC TY CL GR LY PG PL EF IM NV'), verified(true)], ['words', '08-words', names('CP PS CM')], ['hands', '09-hands', names('IX FO DB ST IN MO AX')], ['ready', '10-ready', names('SEO LO PF CQ SEC PE')],
  ['last-look', '11-last-look', verified(true)], ['live', '12-live'],
], SMALL = [['change', 'small'], ['last-look', 'small', verified(false)]];

const load = () => (existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : null), save = (s) => writeFileSync(FILE, JSON.stringify(s, null, 1));
const list = (s) => (s.mode === 'small' ? SMALL : FULL), open = (s) => list(s).find(([id]) => !s.done[id]), stale = (s) => (open(s) ? '' : verified(s.mode !== 'small')());
const die = (m, code = 1) => { console.error(m); process.exit(code); };
const [cmd, a, ...rest] = process.argv.slice(2), st = load();
const home = () => [join(HERE, '..'), st?.home].find((d) => d && existsSync(join(d, 'SKILL.md')) && existsSync(join(d, 'rules'))) || die('ProUI itself is not on this computer. Open the skill (SKILL.md) and run the script from its scripts/ folder.');
const page = (s, [id, f]) => { const p = [join(HERE, '..', 'workflow', f + '.md'), join(HERE, 'steps', f + '.md')].find(existsSync), i = list(s).findIndex((x) => x[0] === id) + 1; const h = existsSync(join(HERE, '..', 'SKILL.md')) ? resolve(HERE, '..') : s.home; return `──── step ${i} of ${list(s).length}: ${id} ────\n\n${p ? readFileSync(p, 'utf8').trim() : 'workflow/' + f + '.md'}\n\n────\nProUI files are in ${h}; print one with:  ${ME} read <file>\nClose this step with:  ${ME} done ${id} "…"`; };
const now = (s) => { const o = open(s); return o ? page(s, o) : `Every step is closed. Now run:  ${ME} check`; };

if (!cmd || cmd === 'help') { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 15).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); process.exit(0); }
if (cmd === 'start') {
  if (st && !process.argv.includes('--again')) { console.log(`Already started (${st.mode}); --again begins anew.\n\n${now(st)}`); process.exit(0); }
  const tools = join(DIR, 'tools'); mkdirSync(join(tools, 'steps'), { recursive: true });
  for (const f of ['proui.mjs', 'proui-verify.mjs', 'proui-cut-text.js', 'proui-scan.mjs', 'proui-security-scan.mjs']) if (resolve(HERE, f) !== resolve(tools, f)) copyFileSync(join(HERE, f), join(tools, f));
  const w = join(HERE, '..', 'workflow'); if (existsSync(w)) for (const f of readdirSync(w).filter((x) => /^(\d\d-.*|small)\.md$/.test(x))) copyFileSync(join(w, f), join(tools, 'steps', f));
  const s = { mode: a === 'small' ? 'small' : 'full', home: existsSync(join(HERE, '..', 'SKILL.md')) ? resolve(HERE, '..') : st?.home, started: new Date().toISOString(), done: {}, waiting: null, nudges: 0 }; save(s);
  const tpl = join(HERE, '..', 'workflow', 'templates', 'workflow'); for (const f of s.mode === 'full' ? ['DECISIONS.md', 'BRIEF.md'] : []) if (existsSync(join(tpl, f)) && !existsSync(join(DIR, f))) { copyFileSync(join(tpl, f), join(DIR, f)); console.log(`Empty ${DIR}/${f} is ready to fill in.`); }
  console.log(now(s)); process.exit(0);
}
if (cmd === 'guard') { // optional, Claude Code only. It changes the person's settings, so it shows the change and writes only after their yes
  const f = '.claude/settings.json', had = existsSync(f) ? readFileSync(f, 'utf8') : '', c = had ? JSON.parse(had) : {}, mine = (h) => JSON.stringify(h).includes('tools/proui.mjs'), on = (c.hooks?.Stop || []).some(mine), yes = process.argv.includes('--agreed');
  if (a === 'off') { if (!on) die('The guard is not on.', 0); c.hooks.Stop = c.hooks.Stop.filter((h) => !mine(h)); if (!c.hooks.Stop.length) delete c.hooks.Stop; if (!Object.keys(c.hooks).length) delete c.hooks; writeFileSync(f, JSON.stringify(c, null, 2)); console.log(`Guard removed from ${f}.`); process.exit(0); }
  if (on) die('The guard is already on. Remove it with: guard off', 0); const add = { hooks: [{ type: 'command', command: 'node "$CLAUDE_PROJECT_DIR/proui/tools/proui.mjs" hook' }] };
  if (!yes) { console.log(`Nothing was changed. The guard would add this Stop hook to ${f}${had ? '' : ' (a new file)'}:\n\n${JSON.stringify({ hooks: { Stop: [add] } }, null, 2)}\n\nWhat it does: when Claude Code wants to finish while a step is open, it is sent back, four times at most.\nShow this to the person and ask. Only after their yes:  ${ME} guard --agreed      Later:  ${ME} guard off`); process.exit(0); }
  if (!st) die('Run start first.'); mkdirSync('.claude', { recursive: true }); c.hooks ??= {}; c.hooks.Stop ??= []; c.hooks.Stop.push(add); writeFileSync(f, JSON.stringify(c, null, 2)); console.log(`Guard added to ${f}. Remove it with:  ${ME} guard off`); process.exit(0);
}
if (cmd === 'rules') {
  const want = [a, ...rest].filter(Boolean).map((x) => x.toUpperCase()), root = join(home(), 'rules'), books = readdirSync(root).filter((d) => existsSync(join(root, d, 'README.md'))).map((d) => ({ d, t: readFileSync(join(root, d, 'README.md'), 'utf8') })).map((b) => ({ ...b, p: b.t.match(/Prefix `([A-Z]+)`/)?.[1], n: b.t.match(/^# (.*)$/m)?.[1] || b.d }));
  if (!want.length) { console.log(books.map((b) => `${(b.p || '').padEnd(4)} ${b.d}`).join('\n')); process.exit(0); }
  for (const p of want) {
    if (/-\d+$/.test(p)) { // one rule by its number; a merged number leads to the rule that took it over
      const line = (id) => books.map((b) => b.t.match(new RegExp(`^- \\\`${id}\\\` (\\*\\*|→ ).*$`, 'm'))?.[0]).find(Boolean); let l = line(p); if (!l) die(`No rule ${p}.`); console.log(l); const to = l.match(/→ `([A-Z]+-\d+)`/)?.[1]; if (to) console.log(line(to)); continue; }
    const b = books.find((x) => x.p === p); if (!b) die(`No rulebook ${p}. Without a prefix the command lists them all.`); console.log(`──── ${p}: rules/${b.d}/README.md ────\n${b.t.replace(/<img[^>]*>|<sub>Generated[\s\S]*$/g, '').replace(/^---[\s\S]*$/m, '').trim()}\n`); } process.exit(0);
}
if (cmd === 'find') {
  const words = [a, ...rest].filter(Boolean).map((w) => w.toLowerCase()); if (!words.length) die('find what?'); const root = home(), hits = [];
  const walk = (d) => { for (const n of readdirSync(d)) { if (/^(\.git|node_modules|assets|dist|CHANGELOG\.md|SKILL\.md|MAP\.md)$/.test(n) || (d === root && n === 'README.md')) continue; const p = join(d, n); if (statSync(p).isDirectory()) { walk(p); continue; } if (!n.endsWith('.md')) continue;
    const whole = relative(root, p), parts = readFileSync(p, 'utf8').split(/^(?=## \S+\.\w+$)/m); // a merged README counts as its files
    for (const part of parts) { const lines = part.split('\n'), sub = part.match(/^## (\S+\.\w+)\n/)?.[1], f = sub ? join(dirname(whole), sub) : whole, low = part.toLowerCase(); let head = '', best = null, score = 0; if (!words.every((w) => low.includes(w) || f.toLowerCase().includes(w))) continue;
      for (const l of sub ? lines.slice(1) : lines) { if (/^#+ /.test(l)) head = l.replace(/^#+ /, ''); const k = words.filter((w) => l.toLowerCase().includes(w)).length * (/^#/.test(l) ? 5 : 1); if (k > (best?.k || 0)) best = { k, head, l: l.replace(/[*`#]/g, '').trim() }; score += k; }
      hits.push({ f, best, score: (best?.k || 0) * 4 + Math.min(score, 20) + words.filter((w) => f.toLowerCase().includes(w)).length * 25 }); } } };
  walk(root); hits.sort((x, y) => y.score - x.score); console.log(hits.length ? hits.slice(0, 10).map((h) => `${h.f}${h.best?.head ? `  (${h.best.head})` : ''}\n    ${(h.best?.l || '').slice(0, 150)}`).join('\n') + `\n\nFiles are in ${resolve(root)}` : 'Nothing. Try one simpler English word.'); process.exit(0);
}
if (cmd === 'read') {
  // folders were grouped in 8.0; paths written down before that still open
  const WAS = { workflow: 'commands modes templates', pages: 'blueprints landing', look: 'style typography colors references inspiration', motion: 'effects sounds', code: 'recipes toolkit production security', grow: 'psychology seo analytics' };
  if (!a) die('read which file?'); const root = home(), f0 = a.replace(/^\.?\//, ''), group = Object.keys(WAS).find((g) => WAS[g].split(' ').includes(f0.split('/')[0])), f = group ? `${group}/${f0}` : f0, p = join(root, f); if (existsSync(p) && statSync(p).isFile()) { console.log(readFileSync(p, 'utf8')); process.exit(0); } if (existsSync(join(p, 'README.md'))) { console.log(readFileSync(join(p, 'README.md'), 'utf8')); process.exit(0); }
  for (let d = dirname(f); d !== '.'; d = dirname(d)) { const r = join(root, d, 'README.md'); if (!existsSync(r)) continue; const inside = relative(d, f).replace(/\\/g, '/'), part = readFileSync(r, 'utf8').split(/^## (?=\S+\.\w+$)/m).filter((x) => x.startsWith(inside)); if (part.length) { console.log(part.map((x) => '## ' + x).join('\n')); process.exit(0); } }
  die(`No ${f}. Try: find ${f.split('/').pop().replace(/\.\w+$/, '').replace(/-/g, ' ')}`);
}
if (cmd === 'hook') { // Claude Code asks before it stops: exit 2 sends the message back and the work goes on
  if (process.env.CLAUDE_PROJECT_DIR) process.chdir(process.env.CLAUDE_PROJECT_DIR); const s = load(); if (!s || s.waiting) process.exit(0); const o = open(s), old = stale(s); if (!o && !old) process.exit(0);
  const mark = o ? o[0] : 'stale'; s.nudges = s.mark === mark ? s.nudges + 1 : 1; s.mark = mark; save(s); if (s.nudges > 4) process.exit(0); // after four tries the person sees where it is stuck
  die(`ProUI is not finished. ${o ? `Open step: ${o[0]}. Read it with:  ${ME} next` : old}\nIf a decision belongs to the person:  ${ME} ask ${o ? o[0] : 'last-look'} "question"`, 2);
}
if (!st) die(`Nothing started in this folder. Run:  node ${relative('.', join(HERE, 'proui.mjs'))} start   (or: start small)`);
if (cmd === 'next') { console.log((st.waiting ? `Waiting for the person: ${st.waiting.question}\n\n` : '') + now(st)); process.exit(0); }
if (cmd === 'status') { for (const [id] of list(st)) console.log(`${st.done[id] ? 'done' : id === open(st)?.[0] ? 'NOW ' : '    '}  ${id.padEnd(13)} ${st.done[id]?.note || ''}`); if (st.waiting) console.log(`\nWaiting for the person: ${st.waiting.question}`); process.exit(0); }
const step = list(st).find(([id]) => id === a), note = rest.join(' ').trim();
if (cmd === 'ask') { if (!step || !note) die('ask <step> "question"'); st.waiting = { step: a, question: note }; save(st); console.log('Recorded. Ask the person now, and stop until they answer.'); process.exit(0); }
if (cmd === 'done') {
  if (!step) die(`Unknown step "${a}". Steps: ${list(st).map((x) => x[0]).join(', ')}`); const o = open(st);
  if (o && list(st).indexOf(step) > list(st).indexOf(o)) die(`LOCKED. "${a}" comes after "${o[0]}".\n\n${page(st, o)}`);
  if (note.length < 40) die('Say what was done and how it was checked, at least a sentence. "Done" is not proof.');
  const why = step.slice(2).map((proof) => proof(note)).filter(Boolean); if (why.length) die(`NOT YET.\n- ${why.join('\n- ')}`);
  st.done[a] = { note, at: new Date().toISOString() }; if (st.waiting?.step === a) st.waiting = null; st.nudges = 0; save(st); console.log(`Closed: ${a}\n\n${now(st)}`); process.exit(0);
}
if (cmd === 'check') { const o = list(st).filter(([id]) => !st.done[id]); if (o.length) die(`NOT FINISHED. Open: ${o.map((x) => x[0]).join(', ')}\nRead the current one with:  ${ME} next`); const old = stale(st); if (old) die(`NOT FINISHED. ${old}`); console.log(`ALL ${list(st).length} STEPS CLOSED, the report matches the code (${statSync(join(DIR, 'verify', 'report.json')).mtime.toISOString().slice(0, 16)}).`); process.exit(0); }
die('Commands: start, next, rules, find, read, done, ask, status, check');
