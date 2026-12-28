# Scripts

[Back to ProUI](../README.md) · [Rulebooks](../rules/README.md) · [Effects catalogues](../motion/effects/README.md#catalogues)

**Small Node scripts (Node 18 or newer), no dependencies except Playwright for `proui-verify.mjs`.** They lead the work step by step and check a website for slop, broken layout, weak contrast and security holes.

- [proui.mjs](proui.mjs): **start here.** Leads the agent through [the chain](../workflow/README.md): prints the current step, refuses to skip, wants proof; `find`, `rules` and `read` open the right file
- [proui-verify.mjs](proui-verify.mjs): opens every page in a real browser at six widths and fails on overflow, broken or blurry images, unreadable text over photos, cut text, small targets, layout jumps and errors; needs Playwright
- [load-test.mjs](load-test.mjs): more and more people use your own site at once until it stops being good; shows the slowest page and what failed ([code/production/SCALE.md](../code/production/SCALE.md))
- [proui-scan.mjs](proui-scan.mjs): scans a website project for slop patterns and hard-rule violations
- [proui-security-scan.mjs](proui-security-scan.mjs): scans a project, its Git history and its build output for the code patterns behind the attacks in [`code/security/`](../code/security/README.md)
- [proui-cut-text.js](proui-cut-text.js): runs in the browser (console or Playwright) and lists every letter, digit or word that is clipped by a box or the window edge (`TY-28`, [code/production/CUT-TEXT.md](../code/production/CUT-TEXT.md))
- [proui-contrast.mjs](proui-contrast.mjs): checks every text and UI colour pair of a palette or stylesheet: WCAG 2.2 ratio, AA and AAA, APCA advice and the nearest passing colour ([look/colors/contrast.md](../look/colors/contrast.md))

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
[code/security/CHECKLIST.md](../code/security/CHECKLIST.md).
