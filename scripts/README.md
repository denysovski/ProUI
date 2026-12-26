<img src="cover.jpg" alt="Scripts: the slop scanner and rulebook check running in a terminal" width="100%">

[Back to ProUI](../README.md) · [Rulebooks](../rules/README.md) · [Effects catalogues](../effects/README.md#catalogues)

**Small Node scripts (Node 18 or newer), no dependencies except Playwright for `proui-verify.mjs`.** One checks your website for slop; the others keep this repository consistent and build the marketplace package.

| Script | What it does |
| --- | --- |
| [proui-gate.mjs](proui-gate.mjs) | the workflow as locked doors: says which gate is next, refuses to skip, wants proof, and with `--hook` stops Claude Code from finishing early ([workflow/GATES.md](../workflow/GATES.md)) |
| [proui-verify.mjs](proui-verify.mjs) | opens every page in a real browser at six widths and fails on overflow, broken or blurry images, unreadable text over photos, cut text, small targets, layout jumps and errors; needs Playwright |
| [proui-scan.mjs](proui-scan.mjs) | scans a website project for slop patterns and hard-rule violations |
| [proui-security-scan.mjs](proui-security-scan.mjs) | scans a project, its Git history and its build output for the code patterns behind the attacks in [`security/`](../security/README.md) |
| [proui-cut-text.js](proui-cut-text.js) | runs in the browser (console or Playwright) and lists every letter, digit or word that is clipped by a box or the window edge (`TY-28`, [production/CUT-TEXT.md](../production/CUT-TEXT.md)) |
| [proui-contrast.mjs](proui-contrast.mjs) | checks every text and UI colour pair of a palette or stylesheet: WCAG 2.2 ratio, AA and AAA, APCA advice and the nearest passing colour ([colors/contrast.md](../colors/contrast.md)) |
| [build-rulebooks.mjs](build-rulebooks.mjs) | builds every rulebook README from its `rulebook.json`; `--check` validates IDs, references and freshness |
| [build-effects.mjs](build-effects.mjs) | builds the effect catalogues from their JSON; `--check` fails if one is out of date |
| [build-package.mjs](build-package.mjs) | builds the marketplace ZIP in `dist/` without the owner's personal files, and fails if any reference to them is left |

## Scan a project

```bash
node scripts/proui-scan.mjs ./src           # readable report
node scripts/proui-scan.mjs ./src --json    # for tools
node scripts/proui-scan.mjs ./src --ci      # exits with 1 when a hard rule is found
```

Silence a false positive with a comment on the same line:

```css
.timeline__marker { border-left: 4px solid var(--accent); } /* proui-ignore SL-49 */
```

## Scan a project for security problems

```bash
node scripts/proui-security-scan.mjs .                      # code and Git history
node scripts/proui-security-scan.mjs . --build .next        # also search the build output for keys
node scripts/proui-security-scan.mjs . --ci                 # exits with 1 on a hard finding
```

It finds secret keys (also with public build prefixes and in Git history), string-built SQL, shell
commands, mass assignment, prices, roles and AI models read from the request, open CORS, unverified JWTs
and webhooks, coupons used without an atomic check, raw HTML, open redirects, SSRF and path traversal. Each
finding names its `SEC` rule and `AT` attack. It cannot prove a site is safe: follow it with
[security/CHECKLIST.md](../security/CHECKLIST.md).

## Maintain the repository

```bash
node scripts/build-rulebooks.mjs            # after editing a rulebook.json
node scripts/build-effects.mjs              # after editing a catalogue .json
node scripts/build-rulebooks.mjs --check    # both checks also run in CI
node scripts/build-effects.mjs --check
node scripts/build-package.mjs 4.3.0        # marketplace ZIP
```
