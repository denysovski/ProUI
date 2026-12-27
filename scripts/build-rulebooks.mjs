#!/usr/bin/env node
// Builds the rulebook READMEs from their data files.
//
//   rules/<rulebook>/rulebook.json   the source of truth for one rulebook (edit this)
//   rules/<rulebook>/README.md       generated: the readable rulebook with Do and Don't lists
//   rules/README.md                  generated: the index of every rulebook
//
// Usage:
//   node scripts/build-rulebooks.mjs           write the READMEs
//   node scripts/build-rulebooks.mjs --check   fail if a README is out of date or the data is invalid
//
// No dependencies; Node 18+. Run from the repository root.

import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const CHECK = process.argv.includes('--check');
const ROOT = 'rules';
const errors = [];

const books = readdirSync(ROOT)
  .filter((d) => existsSync(join(ROOT, d, 'rulebook.json')))
  .map((d) => JSON.parse(readFileSync(join(ROOT, d, 'rulebook.json'), 'utf8')))
  .sort((a, b) => a.order - b.order);

// ---------- validation ----------
const allIds = new Map();
for (const b of books) {
  if (!/^[A-Z]{2,3}$/.test(b.prefix)) errors.push(`${b.folder}: bad prefix ${b.prefix}`);
  // numbers run without a gap; a number that is missing among the rules has to say in "merged" which rule took it over
  const have = new Set([...b.rules.map((r) => r.id), ...Object.keys(b.merged || {})]);
  for (let i = 1; i <= have.size; i++) { const id = `${b.prefix}-${String(i).padStart(2, '0')}`; if (!have.has(id)) errors.push(`${b.folder}: ${id} is neither a rule nor merged`); }
  if (have.size !== b.rules.length + Object.keys(b.merged || {}).length) errors.push(`${b.folder}: an id is both a rule and merged, or used twice`);
  b.rules.forEach((r, i) => {
    if (i && r.id <= b.rules[i - 1].id) errors.push(`${b.folder}: ${r.id} is out of order`);
    if (!['do', 'dont'].includes(r.kind)) errors.push(`${r.id}: kind must be "do" or "dont"`);
    if (r.level && !['soft', 'hard'].includes(r.level)) errors.push(`${r.id}: level must be "soft" or "hard"`);
    if (!r.title || !r.text) errors.push(`${r.id}: title and text are required`);
    if (allIds.has(r.id)) errors.push(`duplicate id ${r.id}`);
    allIds.set(r.id, r);
  });
}
for (const b of books) for (const [old, to] of Object.entries(b.merged || {})) if (!allIds.has(to)) errors.push(`${old} is merged into ${to}, which does not exist`);
for (const b of books) for (const id of b.related || []) if (!allIds.has(id)) errors.push(`${b.folder}: related ${id} does not exist`);

// every `XX-00` reference in Markdown and JSON text must exist
function scanRefs(dir) {
  for (const name of readdirSync(dir)) {
    if (['.git', 'node_modules'].includes(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) scanRefs(p);
    else if (/\.(md|json)$/.test(name)) {
      for (const m of readFileSync(p, 'utf8').matchAll(/`([A-Z]{2,3})-(\d{2})`/g)) {
        const id = `${m[1]}-${m[2]}`;
        const to = books.find((b) => b.prefix === m[1])?.merged?.[id];
        if (to && !p.startsWith('rules') && name !== 'CHANGELOG.md') errors.push(`${p}: ${id} was merged, write ${to}`);
        if (!to && books.some((b) => b.prefix === m[1]) && !allIds.has(id)) errors.push(`${p}: reference to missing rule ${id}`);
      }
    }
  }
}
scanRefs('.');

// ---------- rendering ----------
const label = (r) => (r.level === 'hard' ? ' <sub>HARD RULE</sub>' : r.level === 'soft' ? ' <sub>SOFT</sub>' : '');
const row = (r) => `- \`${r.id}\` **${r.title}.**${label(r)} ${r.text}`;
const NOTE = '<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>';

function renderBook(b) {
  const dos = b.rules.filter((r) => r.kind === 'do');
  const donts = b.rules.filter((r) => r.kind === 'dont');
  const i = books.indexOf(b);
  const prev = books[(i - 1 + books.length) % books.length];
  const next = books[(i + 1) % books.length];
  const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const out = [];
  out.push(`<img src="cover.jpg" alt="${b.name}: ${b.summary.replace(/"/g, "'")}" width="100%">`, '');
  out.push(`[All rulebooks](../README.md) · Prefix \`${b.prefix}\` · ${b.category} · ${count(b.rules.length, 'rule', 'rules')}`, '');
  out.push(`**${b.summary}**`, '');
  if (b.prefix === 'SL') {
    out.push('> [!IMPORTANT]', '> Every rule here is a **don\'t**. Rules marked SOFT are allowed only as a deliberate, sparing part of a brand or a chosen style. Rules marked HARD RULE can never be switched back on.', '');
  }
  const ex = (dos[0] || donts[0]).id;
  const last = b.rules[Math.min(4, b.rules.length - 1)].id;
  out.push('```text', `Apply the ${b.name} (${b.prefix}) to this page.`, `Review this page against ${b.rules[0].id} to ${last}.`, `Why does ${ex} matter here?`, '```', '');
  if (dos.length) {
    out.push(`## Do · ${dos.length}`, '', 'What a finished, professional site does.', '', ...dos.map(row), '');
  }
  if (donts.length) {
    out.push(`## Don't · ${donts.length}`, '', 'What never ships.', '', ...donts.map(row), '');
  }
  if (b.related?.length) {
    out.push('## Related anti-slop rules', '', 'Don\'ts from the [Anti-Slop Rulebook](../anti-slop/README.md) that belong to this subject.', '',
      ...b.related.map((id) => `- \`${id}\` ${allIds.get(id)?.title || ''}`), '');
  }
  const merged = Object.entries(b.merged || {});
  if (merged.length) out.push('## Kept in one place', '', 'These numbers said the same as another rule. They still work in prompts and lead to the rule that holds now; check it together with this rulebook.', '',
    ...merged.map(([old, to]) => `- \`${old}\` → \`${to}\` ${allIds.get(to)?.title || ''}`), '');
  if (b.check?.length) out.push('## How to check', '', ...b.check.map((c) => `- ${c}`), '');
  if (b.sources?.length) out.push('## Sources', '', ...b.sources.map((s) => `- [${s.title}](${s.url})`), '');
  out.push('---', '', `Previous: [${prev.name}](../${prev.folder.split('/').pop()}/README.md) · Next: [${next.name}](../${next.folder.split('/').pop()}/README.md)`, '', NOTE, '');
  return out.join('\n');
}

function renderIndex() {
  const cats = [...new Set(books.map((b) => b.category))];
  const out = [];
  const total = [...allIds.values()].length;
  out.push(`<img src="cover.jpg" alt="Rulebooks: ${books.length} rulebooks of Do and Don't rules that keep a site looking designed, not generated" width="100%">`, '');
  out.push(`[Back to ProUI](../README.md) · ${books.length} rulebooks · ${total} rules`, '');
  out.push('**Every rule ProUI applies, sorted by subject.** Each rulebook is a short list of Do and Don\'t rules with a fixed ID, so you can name a rule in a prompt, switch it off for one project, or point at it in a review.', '');
  out.push('## How rules are named', '', 'Every rule has an ID made of a **prefix** and a **number**:', '', '```text',
    'SEO-05',
    '│   └─ number: the rule\'s place in its rulebook. It never changes once given,',
    '│      so prompts, reviews and commits can refer to it. It is not a priority.',
    '└──── prefix: the rulebook (SEO = SEO Rulebook, ST = States Rulebook, SL = Anti-Slop)',
    '```', '');
  out.push('Each rule is either a **Do** (positive: what to do) or a **Don\'t** (negative: what never ships). Some carry a label:', '',
    '- **SOFT**: allowed only as a deliberate, sparing part of a brand or a chosen style',
    '- **HARD RULE**: can never be switched back on, whatever the prompt says', '');
  for (const c of cats) {
    out.push(`## ${c}`, '');
    for (const b of books.filter((x) => x.category === c)) out.push(`- [${b.name}](${b.folder}/README.md) \`${b.prefix}\`, ${b.rules.length} rules: ${b.summary}`);
    out.push('');
  }
  const hard = [...allIds.values()].filter((r) => r.level === 'hard');
  out.push('## Hard rules', '', ...hard.map((r) => `- \`${r.id}\` ${r.title}`), '');
  out.push('## Which rulebooks lead in each mode', '',
    '- [Persuade](../modes/persuade.md): Anti-Slop, Craft, Typography, Colour, Copy, Psychology, Commerce. Then everything else.',
    '- [Operate](../modes/operate.md): Dashboards, Components, Forms, States, Instant Feedback, Accessibility. Then everything else; Gradients rarely apply.',
    '- [Read](../modes/read.md): Typography, Layout, Navigation, Accessibility, SEO. Then everything else.',
    '- [Experience](../modes/experience.md): Anti-Slop, Effects, Motion, Images, Performance, Accessibility. Then everything else.', '');
  out.push('## Adding or changing a rule', '', '```bash',
    '# 1. edit the rulebook data',
    'rules/<rulebook>/rulebook.json   # add an object to "rules" with the next free id',
    '',
    '# 2. rebuild the READMEs',
    'node scripts/build-rulebooks.mjs',
    '',
    '# 3. validate (also runs in CI)',
    'node scripts/build-rulebooks.mjs --check', '```', '');
  out.push('A rule object:', '', '```json', JSON.stringify({ id: 'SEO-30', kind: 'do', title: 'Short title', text: 'One or two sentences: what to do and why.', level: 'soft' }, null, 2), '```', '');
  out.push('`kind` is `do` or `dont`; `level` is optional (`soft` or `hard`). IDs are never reused or renumbered.', '',
    'Before adding one, look whether another rulebook already says it (`node scripts/proui.mjs find <word>`). When two rules say the same, one keeps the text and the other number goes to `"merged": { "OLD-01": "NEW-02" }` of its rulebook.', '');
  out.push('---', '', NOTE.replace('`rulebook.json`', 'the `rulebook.json` files'), '');
  return out.join('\n');
}

const outputs = new Map();
for (const b of books) outputs.set(join(ROOT, b.folder, 'README.md'), renderBook(b));
outputs.set(join(ROOT, 'README.md'), renderIndex());

if (CHECK) {
  for (const [p, content] of outputs) {
    if (!existsSync(p) || readFileSync(p, 'utf8') !== content) errors.push(`${p} is out of date: run node scripts/build-rulebooks.mjs`);
  }
} else {
  for (const [p, content] of outputs) writeFileSync(p, content);
}

const dos = [...allIds.values()].filter((r) => r.kind === 'do').length;
console.log(`${books.length} rulebooks, ${allIds.size} rules (${dos} do, ${allIds.size - dos} don't)`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(CHECK ? 'Rulebooks valid and up to date.' : 'Rulebook READMEs written.');
