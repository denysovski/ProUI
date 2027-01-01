[Security](README.md) · [Test levels](LEVELS.md) · [The 50](VIBE-CODED-50.md) · [Attack library](ATTACKS.md) · [Self-tests](PROBES.md) · [Report template](REPORT.md)

# Security checklist

The step [ready](../../workflow/10-ready.md) of the chain runs this list. Pick the level
from what the site does, run the scanner, go through every line, run the self-tests, and fill in
`proui/SECURITY.md` from [REPORT.md](REPORT.md). A site does not deploy with an open item marked **must**.

## 1. Pick the level

- **Only pages, maybe a contact form that sends an email**: **Basic**
- **Accounts, a database, saved forms, an API, uploads, payments, an admin area or an AI feature**: **Basic + Intermediate**
- **Health, finance, children's data, many personal records, or real money moving between users**: Basic + Intermediate, then a **professional review** before launch; say so in the handoff

The level also sets how deep the test goes (automated scan, code review, attacking your own site, professional
test): see [LEVELS.md](LEVELS.md) and write the chosen test level into the report (`SEC-54`).

## 2. Run the scanner

```bash
node <path-to-proui>/scripts/proui-security-scan.mjs .        # report
node <path-to-proui>/scripts/proui-security-scan.mjs . --ci   # exit 1 on a hard finding
```

It finds secrets in code and Git, public env variables with secret names, string-built SQL, raw HTML,
shell calls, prices, roles and models read from the request, redirects and fetches to request URLs, file
paths from input, open CORS, unverified tokens and webhooks. It cannot prove a site is safe: it points at
code to read.

## 3. Basic: every site

- **B1**: Check: HTTPS everywhere, HTTP redirects, HSTS · Must: must · Attack: `AT-55` · Rule: `SEC-01`
- **B2**: Check: Security headers: CSP, `frame-ancestors`, `nosniff`, Referrer-Policy, Permissions-Policy · Must: must · Attack: `AT-41`, `AT-55` · Rule: `SEC-02`, `SEC-03`
- **B3**: Check: No secret keys in client code or the build output; public keys restricted by domain · Must: must · Attack: `AT-60` · Rule: `SEC-04`, `SEC-21`
- **B4**: Check: `.env*` ignored, never in Git history; `.env.example` with names only · Must: must · Attack: `AT-61` · Rule: `SEC-34`
- **B5**: Check: No raw HTML from users or URLs; external links `rel="noopener"` · Must: must · Attack: `AT-03`, `AT-43` · Rule: `SEC-06`, `SEC-16`
- **B6**: Check: Forms validated on the server, honeypot and rate limit, no line breaks in header fields · Must: must · Attack: `AT-06`, `AT-71` · Rule: `SEC-05`, `SEC-08`
- **B7**: Check: `npm audit` without high or critical issues; lockfile committed · Must: must · Attack: `AT-62` · Rule: `SEC-14`
- **B8**: Check: Third-party scripts few, pinned, with SRI; none on payment pages · Must: should · Attack: `AT-45` · Rule: `SEC-13`
- **B9**: Check: Error pages without stack traces; no debug routes, dotfiles or backups served · Must: must · Attack: `AT-14`, `AT-54` · Rule: `SEC-15`, `SEC-24`
- **B10**: Check: `/.well-known/security.txt` with a contact · Must: should · Rule: `PE-24`
- **B11**: Check: Only the data the site needs; nothing personal in URLs or logs · Must: must · Attack: `AT-63` · Rule: `SEC-17`, `SEC-26`

## 4. Intermediate: sites with data, accounts, money or AI

- **I1**: Check: Every database access parameterised; no raw-query helpers with interpolation · Must: must · Attack: `AT-01`, `AT-02` · Rule: `SEC-07`
- **I2**: Check: Every request body validated by a schema with allow-listed fields · Must: must · Attack: `AT-12` · Rule: `SEC-05`, `SEC-29`
- **I3**: Check: Every private object filtered by its owner; two-account test passes · Must: must · Attack: `AT-10` · Rule: `SEC-27`
- **I4**: Check: Every admin page and route checks the role on the server · Must: must · Attack: `AT-11` · Rule: `SEC-28`
- **I5**: Check: Sign-in by a proven library; rate limits; same message for unknown accounts; codes limited to 5 attempts · Must: must · Attack: `AT-20`–`AT-23` · Rule: `SEC-10`, `SEC-19`, `SEC-22`
- **I6**: Check: Session cookies `HttpOnly`, `Secure`, `SameSite`; new ID at sign-in; CSRF protection on state changes · Must: must · Attack: `AT-24`, `AT-40` · Rule: `SEC-09`
- **I7**: Check: Prices, discounts, shipping and totals computed on the server; quantities 1 to a maximum · Must: must · Attack: `AT-30`, `AT-31` · Rule: `SEC-30`
- **I8**: Check: Orders paid only from a verified webhook; amounts checked; events handled once · Must: must · Attack: `AT-32`, `AT-34` · Rule: `SEC-20`
- **I9**: Check: Coupons, gift cards, stock and credits used atomically; idempotency keys on payments · Must: must · Attack: `AT-33` · Rule: `SEC-31`
- **I10**: Check: Uploads type-checked by content, size-limited, renamed, re-encoded, served from a separate domain · Must: must · Attack: `AT-50` · Rule: `SEC-11`
- **I11**: Check: No file paths, shell commands, redirects or server fetches built from input · Must: must · Attack: `AT-04`, `AT-42`, `AT-51`, `AT-52` · Rule: `SEC-35`–`SEC-37`
- **I12**: Check: CORS limited to known origins · Must: must · Attack: `AT-44` · Rule: `SEC-12`
- **I13**: Check: Budgets and alerts on every paid API; per-user limits; model, tokens and tool calls fixed on the server · Must: must · Attack: `AT-70`, `AT-83` · Rule: `SEC-32`
- **I14**: Check: AI features: nothing secret in prompts, side effects confirmed, output sanitised, per-user context · Must: must · Attack: `AT-80`–`AT-82` · Rule: `SEC-33`
- **I15**: Check: Database row-level security or an equivalent second wall on multi-user data · Must: should · Attack: `AT-10` · Rule: `SEC-27`
- **I16**: Check: Staff accounts with two-factor sign-in; admin actions logged · Must: should · Attack: `AT-11` · Rule: `SEC-28`
- **I17**: Check: Backups exist and a restore was tried once · Must: must · Rule: `SEC-51`
- **I18**: Check: Source maps, debug pages and preview deployments not public · Must: must · Attack: `AT-14`, `AT-54` · Rule: `SEC-41`, `SEC-42`
- **I19**: Check: No default or shared passwords; signing secrets long, random and different per environment · Must: must · Attack: `AT-13`, `AT-20` · Rule: `SEC-43`, `SEC-44`
- **I20**: Check: Multi-tenant apps filter every query by tenant; the database user is not the owner · Must: must · Attack: `AT-10`, `AT-01` · Rule: `SEC-45`, `SEC-46`
- **I21**: Check: AI tools run with the signed-in user's permissions, never an admin key · Must: must · Attack: `AT-81` · Rule: `SEC-47`
- **I22**: Check: Sensitive fields encrypted; internal dashboards behind sign-in; no secrets in build logs · Must: must · Attack: `AT-63`, `AT-11` · Rule: `SEC-48`, `SEC-52`, `SEC-53`
- **I23**: Check: Audit log for sign-in, role, payment and delete actions; alerts on errors and spikes · Must: should · Rule: `SEC-49`, `SEC-50`
- **I24**: Check: Speed-ups kept their lock: batches have a maximum and an owner check on every row, shared caches hold nothing personal, no secret is zipped next to typed text, `Server-Timing` not public · Must: must · Attack: `AT-10`, `AT-12` · Rule: `SEC-55`, `PF-36`
- **I25**: Check: Email, password, data download and deleting ask for the password again on the server; a new email waits for its link and the old one gets a message; people see their sessions and can end them all · Must: must · Attack: `AT-24` · Rule: `SEC-56`, `SEC-57`
- **I26**: Check: [The 50](VIBE-CODED-50.md) gone through line by line · Must: must · Rule: `SEC-54`

## 5. Self-tests

Run the tests in [PROBES.md](PROBES.md) that apply, **against your own local or staging site only**, and
paste the results into the report.

## 6. Report

Fill in `proui/SECURITY.md` from [REPORT.md](REPORT.md): the level, scanner output, each line passed,
failed or not applicable, what was fixed, and what the owner must still do (rotate keys, turn on provider
budgets, book a professional review).
