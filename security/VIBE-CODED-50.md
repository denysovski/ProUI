[Security](README.md) · [Checklist](CHECKLIST.md) · [Test levels](LEVELS.md) · [Attack library](ATTACKS.md)

# The 50 vibe-coded vulnerabilities

**The fifty holes that show up again and again in apps built fast with AI, and where ProUI stops each one.**
Every line points to the rule the agent follows while building, the attack page that explains it, and the test
level that catches it if the rule was missed (1 scan, 2 code review, 3 self-test, see [LEVELS.md](LEVELS.md)).

## Secrets and configuration

| # | Vulnerability | Rule | Attack | Caught at |
| --- | --- | --- | --- | --- |
| 1 | API keys in front-end code or `NEXT_PUBLIC_` / `VITE_` variables | `SEC-04` | `AT-60` | 1 |
| 2 | `.env` committed to Git, now or in history | `SEC-34` | `AT-61` | 1 |
| 3 | AI provider key called from the browser | `SEC-04`, `SEC-33` | `AT-84` | 1 |
| 4 | Keys with more power than the job needs (service role key in the app) | `SEC-21` | `AT-60` | 2 |
| 5 | Weak or default JWT and session signing secrets | `SEC-44` | `AT-13` | 2 |
| 6 | Default admin passwords and shared test accounts left in production | `SEC-43` | `AT-20` | 2 |
| 7 | Secrets printed in build logs and CI output | `SEC-53` | `AT-63` | 1 |
| 8 | Source maps and debug pages served in production | `SEC-41` | `AT-54` | 1 |
| 9 | Staging and preview deployments open to anyone, with real data | `SEC-42` | `AT-14` | 3 |
| 10 | Internal dashboards (database, queues, admin tools) without sign-in | `SEC-52` | `AT-11` | 3 |

## Access control

| # | Vulnerability | Rule | Attack | Caught at |
| --- | --- | --- | --- | --- |
| 11 | Changing the ID in the URL shows someone else's data (IDOR) | `SEC-27` | `AT-10` | 3 |
| 12 | Admin pages hidden in the menu but not checked on the server | `SEC-28` | `AT-11` | 2 |
| 13 | Auth checked only in the browser or middleware, not in the API route | `SEC-28` | `AT-11` | 2 |
| 14 | Sign-up or profile update accepts `role: "admin"` (mass assignment) | `SEC-29` | `AT-12` | 2 |
| 15 | Supabase row-level security off, or Firebase rules `allow read, write: if true` | `SEC-27` | `AT-10` | 1 |
| 16 | One customer's query returns another company's rows (no tenant filter) | `SEC-45` | `AT-10` | 3 |
| 17 | Public storage buckets with private files | `SEC-40` | `AT-14` | 1 |
| 18 | The app connects to the database as the owner or superuser | `SEC-46` | `AT-01` | 2 |
| 19 | Signed tokens not verified, or `alg: none` accepted | `SEC-10` | `AT-13` | 1 |
| 20 | AI agent tools that act with admin rights instead of the user's | `SEC-47` | `AT-81` | 3 |

## Input and output

| # | Vulnerability | Rule | Attack | Caught at |
| --- | --- | --- | --- | --- |
| 21 | SQL built by joining strings | `SEC-07` | `AT-01` | 1 |
| 22 | NoSQL queries built from request objects | `SEC-07` | `AT-02` | 2 |
| 23 | User text rendered as HTML (`dangerouslySetInnerHTML`, `v-html`, `innerHTML`) | `SEC-06` | `AT-03` | 1 |
| 24 | No server-side validation; the form checks are the only checks | `SEC-05` | `AT-12` | 2 |
| 25 | Shell commands and file paths built from input | `SEC-37` | `AT-04`, `AT-51` | 1 |
| 26 | Server fetches any URL the user sends (SSRF) | `SEC-35` | `AT-52` | 2 |
| 27 | Redirects to any URL in `?next=` | `SEC-36` | `AT-42` | 1 |
| 28 | Uploads trusted by file name: SVG with scripts, huge files, executables | `SEC-11` | `AT-50` | 3 |
| 29 | Prompt injection through user content or fetched pages | `SEC-33` | `AT-80`, `AT-81` | 3 |
| 30 | Stack traces and SQL errors shown to visitors | `SEC-15` | `AT-54` | 3 |

## Sign-in and sessions

| # | Vulnerability | Rule | Attack | Caught at |
| --- | --- | --- | --- | --- |
| 31 | No rate limit on sign-in, codes and password reset | `SEC-19` | `AT-20`, `AT-21` | 3 |
| 32 | "No account with this email" tells attackers who is a customer | `SEC-10` | `AT-22` | 3 |
| 33 | Reset links that never expire or work twice | `SEC-22` | `AT-23` | 3 |
| 34 | Session tokens in `localStorage` | `SEC-38` | `AT-24` | 1 |
| 35 | Cookies without `HttpOnly`, `Secure`, `SameSite` | `SEC-09` | `AT-24` | 1 |
| 36 | Email not verified before it unlocks anything | `SEC-39` | `AT-25` | 2 |
| 37 | Hand-written password hashing or encryption | `SEC-25` | `AT-20` | 2 |
| 38 | No CSRF protection on cookie-based forms | `SEC-09` | `AT-40` | 2 |

## Money and logic

| # | Vulnerability | Rule | Attack | Caught at |
| --- | --- | --- | --- | --- |
| 39 | Price, discount or total taken from the browser | `SEC-30` | `AT-30` | 1 |
| 40 | Negative or huge quantities accepted | `SEC-30` | `AT-31` | 3 |
| 41 | Orders marked paid from the success page instead of a verified webhook | `SEC-20` | `AT-32` | 2 |
| 42 | Coupons, credits and stock used twice by sending two requests at once | `SEC-31` | `AT-33` | 3 |
| 43 | Paid AI, maps or SMS APIs with no budget or per-user limit (denial of wallet) | `SEC-32` | `AT-70` | 2 |
| 44 | The request chooses the AI model, token limit or tools | `SEC-32` | `AT-83` | 1 |

## Browser and infrastructure

| # | Vulnerability | Rule | Attack | Caught at |
| --- | --- | --- | --- | --- |
| 45 | `Access-Control-Allow-Origin: *` with credentials | `SEC-12` | `AT-44` | 1 |
| 46 | No CSP, no `frame-ancestors`, no HTTPS redirect | `SEC-02`, `SEC-03`, `SEC-01` | `AT-41`, `AT-55` | 1 |
| 47 | Outdated or typo-squatted packages, scripts from random CDNs | `SEC-13`, `SEC-14` | `AT-45`, `AT-62` | 1 |
| 48 | Personal data in logs, URLs and analytics; sensitive fields not encrypted | `SEC-26`, `SEC-48` | `AT-63` | 2 |
| 49 | No audit log and no alerts, so nobody notices an attack | `SEC-49`, `SEC-50` | | 2 |
| 50 | No backups, or backups never restored | `SEC-51` | | 2 |

## Use

Run the list at the security pass after [CHECKLIST.md](CHECKLIST.md). For a pages-only site, lines 1, 2, 8, 23, 27,
46 and 47 apply; for anything with accounts or money, all fifty do. Copy the table into `proui/SECURITY.md` and mark
each line *done*, *not applicable* (with the reason) or *open*. An open line in the first five groups blocks launch.
