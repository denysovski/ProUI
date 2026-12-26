#!/usr/bin/env node
// ProUI gates: the workflow as a chain of locked doors. A door opens only when the one before it is closed with proof.
//
//   node proui-gate.mjs init [full|small] [--hook]    start; --hook also stops Claude Code from finishing early
//   node proui-gate.mjs status                        where the work is
//   node proui-gate.mjs pass <gate> "what was done and how it was checked"
//   node proui-gate.mjs na <gate> "why it does not apply here"
//   node proui-gate.mjs ask <gate> "the question"     a checkpoint is waiting for the person (the only way to stop early)
//   node proui-gate.mjs check                         exit 0 only when every gate is closed and the report fits the current code
//
// State lives in proui/gates.json in the project. Never edit it by hand: a gate closed without its proof is a broken promise to the person.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fingerprint } from './proui-verify.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), DIR = 'proui', FILE = join(DIR, 'gates.json');
const text = (f) => (existsSync(join(DIR, f)) ? readFileSync(join(DIR, f), 'utf8') : ''), links = (s) => new Set(s.match(/https?:\/\/[^\s)>\]]+/g) || []).size;
const has = (f, n, what) => () => (text(f).trim().length >= n ? '' : `write ${DIR}/${f} first (${what})`);
const section = (name, min) => () => { const m = text('DECISIONS.md').split(/^## /m).find((s) => s.toLowerCase().startsWith(name.toLowerCase())); const filled = (m || '').split('\n').filter((l) => /^- .*:\s*\S/.test(l) || /^- \[x\]/i.test(l)).length; return filled >= min ? '' : `${DIR}/DECISIONS.md, section "${name}": ${filled} of at least ${min} lines are filled in`; };
const verified = (full) => () => {
  const f = join(DIR, 'verify', 'report.json'); if (!existsSync(f)) return 'run  node proui-verify.mjs <url> --pages <every page>  against the running site first';
  const r = JSON.parse(readFileSync(f, 'utf8')); if (full && (r.quick || r.widths.length < 6)) return 'the final check needs all six widths, run proui-verify without --quick';
  if (r.hard) return `${r.hard} problems must be fixed, see ${DIR}/verify/report.md`; if (r.fingerprint !== fingerprint('.')) return 'the code changed after the last proui-verify run; run it again'; return '';
};

const G = (id, does, read, proof) => ({ id, does, read, proof });
const FULL = [
  G('intake', 'ask the intake questions, write the answers', 'templates/workflow/INTAKE.md', section('Intake', 8)),
  G('brief', 'what the site is, for whom, the one main action', 'templates/workflow/BRIEF.md', has('BRIEF.md', 400, 'the filled-in brief')),
  G('research', 'open real references in a browser and look at them', 'workflow/WORKFLOW.md (Research), inspiration/sources.md', () => (links(text('RESEARCH.md')) >= 6 ? '' : `${DIR}/RESEARCH.md needs at least 6 references you really opened, each with a link and what to take from it (now ${links(text('RESEARCH.md'))})`)),
  G('direction', 'CHECKPOINT: the person picks the direction', 'templates/workflow/DIRECTIONS.md, style/STYLES.md', section('Direction', 1)),
  G('type-colour', 'CHECKPOINT: fonts and palette, contrast measured', 'blueprints/type-pairing.md, blueprints/colour-schemes.md, colors/contrast.md', section('Type and colour', 6)),
  G('outline', 'CHECKPOINT: pages and sections agreed', 'blueprints/', section('Outline', 4)),
  G('first-screen', 'CHECKPOINT: first screen built, verified at every width, shown', 'landing/HEROES.md', verified(false)),
  G('build', 'every page and every state built with real content', 'recipes/, effects/, blueprints/sections.md'),
  G('craft', 'pass: slop and craft', 'rules/anti-slop, rules/craft; run proui-scan.mjs'),
  G('type', 'pass: type, colour, gradients', 'rules/typography, rules/color, rules/gradients'),
  G('responsive', 'pass: layout at 360 to 1920 px, screenshots of every page opened and looked at', 'rules/layout, rules/structure, rules/platform', verified(true)),
  G('images', 'pass: images load, fit, stay sharp, never jump; navigation works', 'rules/images, rules/navigation'),
  G('copy', 'pass: words, and honest persuasion where the site sells', 'rules/copy, rules/psychology, rules/commerce'),
  G('components', 'pass: controls, forms, contact, hover by IX-34', 'rules/components, rules/forms, references/ui-laws.md'),
  G('states', 'pass: empty, loading, error, offline, no results', 'rules/states, rules/instant, blueprints/no-results.md'),
  G('real-life', 'pass: the thirteen interruptions tried one by one', 'production/REAL-LIFE.md, production/BREAK-TESTS.md'),
  G('motion', 'pass: motion and effects, smooth on a slow phone, calm with reduced motion', 'rules/motion, rules/effects'),
  G('access', 'pass: keyboard, screen reader, zoom', 'rules/accessibility'),
  G('found', 'pass: SEO, languages, speed measured', 'rules/seo, rules/localization, rules/performance'),
  G('safe', 'pass: code and security, scanners run', 'rules/code, rules/security, security/CHECKLIST.md'),
  G('launch', 'pass: legal, consent, 404, contact details, analytics', 'rules/launch, blueprints/legal-and-trust.md'),
  G('cleanup', 'pass: dead code and leftovers gone', 'production/CLEANUP.md'),
  G('final-check', 'the whole site verified again after the last change', 'SKILL.md (Final checklist)', verified(true)),
  G('deploy', 'on GitHub and live, the live address opened and checked', 'workflow/GITHUB.md'),
];
const SMALL = [G('change', 'the change is made; the rules that shaped it are named', 'the one or two rulebooks it touches'), G('final-check', 'the changed pages verified at every width', 'scripts/proui-verify.mjs', verified(false))];

const load = () => (existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : null), save = (s) => writeFileSync(FILE, JSON.stringify(s, null, 1)), list = (s) => (s.mode === 'small' ? SMALL : FULL);
const open = (s) => list(s).find((g) => !s.done[g.id]), stale = (s) => (!open(s) ? verified(s.mode !== 'small')() : '');
const next = (s) => { const g = open(s); return g ? `Next gate: ${g.id}. ${g.does[0].toUpperCase() + g.does.slice(1)}.\nRead: ${g.read}` : ''; };
const die = (m, c = 1) => { console.error(m); process.exit(c); };
const [cmd, a, ...rest] = process.argv.slice(2), note = rest.join(' ').trim(), st = load();

if (cmd === 'init') {
  if (st && !process.argv.includes('--force')) { console.log(`Already started (${st.mode}).\n${next(st)}`); process.exit(0); }
  mkdirSync(join(DIR, 'tools'), { recursive: true }); for (const f of ['proui-gate.mjs', 'proui-verify.mjs', 'proui-cut-text.js']) if (join(HERE, f) !== join(process.cwd(), DIR, 'tools', f)) copyFileSync(join(HERE, f), join(DIR, 'tools', f));
  const s = { mode: a === 'small' ? 'small' : 'full', started: new Date().toISOString(), done: {}, waiting: null, nudges: 0 }; save(s);
  if (process.argv.includes('--hook')) { mkdirSync('.claude', { recursive: true }); const f = '.claude/settings.json', c = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}; c.hooks ??= {}; c.hooks.Stop ??= []; if (!JSON.stringify(c.hooks.Stop).includes('proui-gate')) c.hooks.Stop.push({ hooks: [{ type: 'command', command: 'node "$CLAUDE_PROJECT_DIR/proui/tools/proui-gate.mjs" hook' }] }); writeFileSync(f, JSON.stringify(c, null, 2)); console.log('Hook added to .claude/settings.json: the session cannot finish while a gate is open.'); }
  console.log(`ProUI gates started (${s.mode}, ${list(s).length} gates).\n${next(s)}`); process.exit(0);
}
if (cmd === 'hook') { // Claude Code asks this before it stops: exit 2 sends the message back and the work goes on
  if (process.env.CLAUDE_PROJECT_DIR) process.chdir(process.env.CLAUDE_PROJECT_DIR); const s = load(); if (!s || s.waiting) process.exit(0); const g = open(s), old = stale(s); if (!g && !old) process.exit(0);
  const mark = g ? g.id : 'stale'; s.nudges = s.mark === mark ? s.nudges + 1 : 1; s.mark = mark; save(s); if (s.nudges > 4) process.exit(0); // no endless loop: after four tries the person sees where it is stuck
  die(`ProUI is not finished.\n${g ? next(s) : old}\nIf a decision belongs to the person, record it with: proui-gate.mjs ask ${mark} "question"`, 2);
}
if (!st) die('No gates here yet. Run: node proui-gate.mjs init');
const g = list(st).find((x) => x.id === a);
if (cmd === 'status') { for (const x of list(st)) { const d = st.done[x.id]; console.log(`${d ? (d.na ? 'n/a ' : 'done') : x === open(st) ? 'NOW ' : '    '}  ${x.id.padEnd(13)} ${d ? d.note : x.does}`); } if (st.waiting) console.log(`\nWaiting for the person: ${st.waiting.question}`); process.exit(0); }
if (cmd === 'ask') { if (!g) die(`Unknown gate ${a}`); st.waiting = { gate: a, question: note }; save(st); console.log('Recorded. Ask the person now and stop until they answer.'); process.exit(0); }
if (cmd === 'pass' || cmd === 'na') {
  if (!g) die(`Unknown gate "${a}". Gates: ${list(st).map((x) => x.id).join(', ')}`); const now = open(st);
  if (now && list(st).indexOf(g) > list(st).indexOf(now)) die(`LOCKED. "${g.id}" cannot be closed before "${now.id}".\n${next(st)}`);
  if (note.length < 40) die('Say what was done and how it was checked (at least a sentence). "Done" is not proof.');
  if (cmd === 'na' && g.proof) die(`"${g.id}" applies to every site and cannot be skipped.`); if (cmd === 'pass' && g.proof) { const why = g.proof(); if (why) die(`NOT YET. ${why}`); }
  st.done[g.id] = { note, na: cmd === 'na' || undefined, at: new Date().toISOString() }; if (st.waiting?.gate === g.id) st.waiting = null; st.nudges = 0; save(st); console.log(`Closed: ${g.id}\n${next(st) || 'All gates closed. Run: proui-gate.mjs check'}`); process.exit(0);
}
if (cmd === 'check') { const o = list(st).filter((x) => !st.done[x.id]); if (o.length) die(`NOT FINISHED. ${o.length} gates open: ${o.map((x) => x.id).join(', ')}\n${next(st)}`); const old = stale(st); if (old) die(`NOT FINISHED. ${old}`); console.log(`ALL ${list(st).length} GATES CLOSED, report matches the code (${statSync(join(DIR, 'verify', 'report.json')).mtime.toISOString()}).`); process.exit(0); }
die('Commands: init, status, pass, na, ask, check');
