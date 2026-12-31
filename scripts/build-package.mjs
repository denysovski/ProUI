#!/usr/bin/env node
// Builds the marketplace package (dist/proui-<version>.zip) from the tracked files.
// The owner's personal files (look/style/MY-STYLE.md, look/style/PINS.md) stay out of the package,
// and every reference to them is removed so an agent never looks for a file that is not there.
// Notes about building this repository are removed too, because the build scripts are not in the package.
// Usage: node scripts/build-package.mjs [version] [--from <folder>]   (--from: an already merged copy of the skill)
import { execSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, rmSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const version = process.argv[2] || 'local';
const from = process.argv.includes('--from') ? process.argv[process.argv.indexOf('--from') + 1] : null;
const out = join(root, 'dist', `proui-${version}`);
const zip = join(root, 'dist', `proui-${version}.zip`);

const PRIVATE = ['look/style/MY-STYLE.md', 'look/style/PINS.md', 'look/references/pins.md'];
// Left out: pictures, demos, and the JSON the readable lists are built from. Marketplaces cut packages at about 1 MB,
// and an agent never needs both versions.
const SKIP = /^(\.github\/|dist\/|showcase\/|assets\/|look\/typography\/specimens\/|CHANGELOG\.md$|scripts\/build-[a-z]+\.mjs$|rules\/[^/]+\/rulebook\.json$|motion\/effects\/catalog\/[^/]+\.json$|motion\/effects\/fx\/[^/]+\.html$|look\/references\/pins\.md$|\.gitignore$)|\.(png|jpe?g|gif|webp|mp4|woff2?|wav|mp3)$/;

// [file, exact text, replacement]; every edit must apply, so a changed source file fails loudly.
const EDITS = [
  ['SKILL.md', ' For the owner of this repository (denysovski), read `look/style/MY-STYLE.md` as well.', ''],
  ['MAP.md', '- **Building for the repository owner (denysovski)**: `look/style/MY-STYLE.md`, `look/style/PINS.md`\n', ''],
  ['look/style/README.md', '- [MY-STYLE.md](MY-STYLE.md): personal: my taste, measured from my Pinterest board\n', ''],
  ['look/style/README.md', '- [PINS.md](PINS.md): personal: links to my pins, sorted by theme\n', ''],
  ['look/style/STYLES.md', 'built from my Pinterest board (`PINS.md`) and my own projects.', 'built from studied references and real projects.'],
  ['look/inspiration/site-studies/details-so.md', ' (`look/style/MY-STYLE.md`)', ''],
  ['look/references/README.md', "- Pinterest board `web-design`: all 878 loadable pins viewed and measured (see `look/style/MY-STYLE.md`, with links\n  to example pins by theme). The pin images are not copied here because most were made by other designers.\n", ''],
  ['MAP.md', '- **Fresh visual references: latest pins, 58 studied templates**: `look/references/pins.md`, `look/references/lexington.md`', '- **Fresh visual references: 58 studied templates**: `look/references/lexington.md`'],
  ['look/references/README.md', '- [pins.md](pins.md): the latest 150 Pinterest pins with links and what each shows\n', ''],
  ['look/references/modern-look.md', ' · [Latest 150 pins](pins.md)', ''],
  ['look/references/swiss-modern.md', ' · [Latest pins](pins.md)', ''],
  ['workflow/PRACTICE.md', ' are [pins](../look/references/pins.md) and the', ' are the'],
  ['NOTICE', '\nPinterest pins listed in look/style/PINS.md belong to their authors and are linked only.\n', ''],
];

const base = from || root;
const files = execSync(from ? "find . -type f | sed 's#^./##'" : 'git ls-files', { cwd: base, encoding: 'utf8' })
  .split('\n').filter(Boolean)
  .filter((f) => !PRIVATE.includes(f) && !SKIP.test(f));

rmSync(out, { recursive: true, force: true });
rmSync(zip, { force: true });
for (const f of files) {
  mkdirSync(dirname(join(out, f)), { recursive: true });
  copyFileSync(join(base, f), join(out, f));
}

for (const [file, from, to] of EDITS) {
  const p = existsSync(join(out, file)) ? join(out, file) : join(out, dirname(file), 'README.md'); // merged folders
  const text = readFileSync(p, 'utf8');
  if (!text.includes(from)) throw new Error(`Package edit did not apply in ${file}: ${from.slice(0, 60)}`);
  writeFileSync(p, text.replace(from, to));
}

// Building notes: every generated page has one at its end, three pages explain the build.
const NOTES = [/\n+---\n+<sub>Generated [^\n]*<\/sub>\n*(?=\n|$)/g, /<sub>Generated [^\n]*build-[a-z]+\.mjs[^\n]*<\/sub>\n*/g, /\n*Each catalogue is generated from its `\.json` file by `scripts\/build-effects\.mjs`\.\n/g,
  /\n*The `\.json` files are the source; `node scripts\/build-effects\.mjs` writes the `\.md` pages\.\n/g, /\n## Adding or changing a rule\n[\s\S]*?IDs are never reused or renumbered\.\n(?:\nBefore adding one,[^\n]*\n)?/g];
for (const f of files.filter((n) => n.endsWith('.md'))) {
  const p = join(out, f), text = readFileSync(p, 'utf8'); let t = text; for (const n of NOTES) t = t.replace(n, '\n');
  if (t !== text) writeFileSync(p, t.trimEnd() + '\n');
}
const refuse = (what, cmd) => { const r = execSync(`${cmd} || true`, { cwd: out, encoding: 'utf8' }).trim(); if (r) throw new Error(`${what}:\n${r}`); };
refuse('Build scripts are mentioned but not in the package', 'grep -rnIE "build-(rulebooks|effects|package)\\.mjs|rulebook\\.json" .');
refuse('Something in the package downloads code', 'grep -rnIE "raw\\.githubusercontent|curl [^|]*(-o|-O|\\| *(ba|z)?sh)|wget " . | grep -v "/dev/null"');

const left = execSync(`grep -rnI -e "MY-STYLE" -e "PINS\\.md" -e "own board" -e "Pinterest board" . || true`, { cwd: out, encoding: 'utf8' }).trim();
if (left) throw new Error(`Private files are still referenced in the package:\n${left}`);
if (!existsSync(join(out, 'SKILL.md'))) throw new Error('SKILL.md missing from package');

execSync(`zip -qr "${zip}" .`, { cwd: out });
console.log(`${files.length} files packaged, private references removed: ${zip}`);
