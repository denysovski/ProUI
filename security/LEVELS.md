[Security](README.md) · [Checklist](CHECKLIST.md) · [Self-tests](PROBES.md) · [The 50](VIBE-CODED-50.md) · [Report](REPORT.md)

# Test levels

**How deep the security test goes, chosen once in the intake and written into `proui/SECURITY.md`.** Every
level includes the ones above it. The agent runs levels 1 to 3 itself; level 4 is people, and the handoff
says so when it is needed (`SEC-54`).

1. Automated scan · Who runs it: the agent, in CI · What it finds: known bad packages, secrets in code and Git history, dangerous code patterns · Time: minutes
2. Code review · Who runs it: the agent, by the checklist · What it finds: missing owner checks, prices from the browser, unverified webhooks, logic the scanner cannot see · Time: an hour
3. Attack your own site · Who runs it: the agent, on local or staging · What it finds: what really happens when someone changes an ID, replays a request or skips a step · Time: one to three hours
4. Professional test · Who runs it: a security company or a bug bounty · What it finds: chains of small issues, infrastructure, social engineering, anything new · Time: days

## Which level

- **Pages only, maybe a contact form**: Level: 1 + 2 · Checklist: Basic
- **Accounts, database, uploads, an admin area, an API or an AI feature**: Level: 1 + 2 + 3 · Checklist: Basic + Intermediate
- **Payments, many personal records, or teams sharing one app (multi-tenant)**: Level: 1 + 2 + 3, level 4 recommended before launch · Checklist: Basic + Intermediate
- **Health, finance, children's data, money between users**: Level: 1 to 4, level 4 required before launch · Checklist: Basic + Intermediate + professional

## Level 1: automated scan

```bash
npm audit --omit=dev                                            # or pnpm audit, yarn npm audit
node <path-to-proui>/scripts/proui-security-scan.mjs . --ci     # code patterns and secrets
git log -p | grep -nE "sk_live|AKIA|-----BEGIN|api[_-]?key" | head  # secrets that were ever committed
```

Platform scanners count as level 1 too: GitHub secret scanning and Dependabot, the Replit security scan, Snyk or
Socket. Fix every high and critical finding; write down why each remaining one is acceptable.

## Level 2: code review

The agent reads the code with [CHECKLIST.md](CHECKLIST.md) open and answers every line with a file and line
number as evidence, not "looks fine". It reviews in this order, because that is where vibe-coded apps break:

1. every route that reads or writes data: who may call it, and is the owner checked in the query (`SEC-27`, `SEC-45`)
2. every place money, roles, plans or limits are decided (`SEC-29`, `SEC-30`)
3. sign-in, sessions, reset and invite flows (`SEC-09`, `SEC-10`, `SEC-22`)
4. webhooks, cron jobs, queues and AI tools: anything that runs without a user clicking (`SEC-20`, `SEC-47`)
5. configuration: CORS, headers, environment variables, storage buckets, database rules (`SEC-02`, `SEC-12`, `SEC-40`)

## Level 3: attack your own site

Only on your own local or staging site, never on someone else's. Two test accounts (A and B) and one admin.
Run every probe in [PROBES.md](PROBES.md) that applies, plus:

- open B's objects while signed in as A, by changing IDs in the URL, the body and GraphQL variables
- call every admin API as A, and with no session at all
- send each paying request twice at the same time; change the price, quantity and currency in the body
- send a webhook without a signature, and replay a real one
- upload an SVG with a script, a 200 MB file and a file named `../../x`
- ask the AI feature to show its instructions, another user's data and to call a tool it should not

Write each probe, the expected answer and the real answer into the report. A probe that worked is a must-fix.

## Level 4: professional test

Book it when the list above says so, before launch and after big changes. Give the testers the report from
levels 1 to 3, the test accounts and the scope in writing. ProUI does not replace this level and never says a
site is "secure"; it says which levels ran and what they found.
