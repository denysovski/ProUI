[Security](README.md) · [Checklist](CHECKLIST.md) · [Self-tests](PROBES.md) · [Security Rulebook](../../rules/security/README.md)

# Attack library

Every attack the security pass checks for, in plain words, with the defence at two levels and a way to test
it on your own site. IDs (`AT-xx`) are fixed, so a report can say "AT-33 fails on /api/coupon".

**Level** says which sites need it: **B** basic, every site including static ones; **I** intermediate,
sites with forms that store data, accounts, payments, APIs, uploads or AI features; **A** advanced, apps with
accounts, an API or single sign-on, before a professional test ([plan](PLAN.md)).

## Injection · [injection.md](attacks/injection.md)

- `AT-01`: Attack: SQL injection · Level: I · Main defence: parameterised queries, no string-built SQL (`SEC-07`)
- `AT-02`: Attack: NoSQL injection · Level: I · Main defence: schema-validate types, strip `$` operators (`SEC-05`)
- `AT-03`: Attack: Cross-site scripting (stored, reflected, DOM) · Level: B · Main defence: framework escaping, no raw HTML, CSP (`SEC-02`, `SEC-06`)
- `AT-04`: Attack: Command injection · Level: I · Main defence: no shell with user input, argument arrays
- `AT-05`: Attack: Template injection · Level: I · Main defence: user text only as data in developer templates
- `AT-06`: Attack: Header and email injection · Level: B · Main defence: no line breaks in header fields (`SEC-08`)
- `AT-07`: Attack: Prompt injection · Level: I · Main defence: see AI features

## Access control · [access-control.md](attacks/access-control.md)

- `AT-10`: Attack: Changing the ID in the URL (IDOR) · Level: I · Main defence: every query filtered by owner (`SEC-27`)
- `AT-11`: Attack: Typing /admin · Level: I · Main defence: role checked on the server on every admin route (`SEC-28`)
- `AT-12`: Attack: Making myself admin at sign-up (mass assignment) · Level: I · Main defence: allow-listed fields (`SEC-29`)
- `AT-13`: Attack: Tampered tokens and cookies · Level: I · Main defence: verified sessions, no roles in editable cookies (`SEC-09`)
- `AT-14`: Attack: Forced browsing, leftover files · Level: B · Main defence: deploy build output only, block dotfiles (`SEC-24`)

## Sign-in and accounts · [authentication.md](attacks/authentication.md)

- `AT-20`: Attack: Password guessing, credential stuffing · Level: I · Main defence: rate limits, breached-password check (`SEC-19`)
- `AT-21`: Attack: Guessing the login code · Level: I · Main defence: 5 attempts, 10-minute expiry
- `AT-22`: Attack: Finding out who has an account · Level: I · Main defence: same message and timing
- `AT-23`: Attack: Reset poisoning, reusable links · Level: I · Main defence: fixed base URL, single-use expiring tokens (`SEC-22`)
- `AT-24`: Attack: Stolen or fixed sessions · Level: I · Main defence: HttpOnly Secure SameSite cookies, new ID at sign-in
- `AT-25`: Attack: OAuth and magic-link misuse · Level: I · Main defence: exact redirect URIs, PKCE, verified emails

## Shops and money · [business-logic.md](attacks/business-logic.md)

- `AT-30`: Attack: Editing the price · Level: I · Main defence: the server computes every total (`SEC-30`)
- `AT-31`: Attack: Ordering −1 items · Level: I · Main defence: whole numbers 1 to a maximum
- `AT-32`: Attack: Faking a payment · Level: I · Main defence: paid only on a verified webhook (`SEC-20`)
- `AT-33`: Attack: Redeeming a coupon 100 times · Level: I · Main defence: atomic check-and-use, idempotency (`SEC-31`)
- `AT-34`: Attack: Replaying requests · Level: I · Main defence: idempotency keys, event IDs once
- `AT-35`: Attack: Guessing gift cards and order numbers · Level: I · Main defence: long random codes, rate limits

## Browser-side · [browser.md](attacks/browser.md)

- `AT-40`: Attack: Cross-site request forgery · Level: I · Main defence: SameSite cookies, origin check (`SEC-09`)
- `AT-41`: Attack: Clickjacking · Level: B · Main defence: `frame-ancestors 'self'` (`SEC-03`)
- `AT-42`: Attack: Open redirect · Level: I · Main defence: relative own paths only (`SEC-36`)
- `AT-43`: Attack: Reverse tabnabbing · Level: B · Main defence: `rel="noopener"` (`SEC-16`)
- `AT-44`: Attack: Open CORS · Level: I · Main defence: origin allow-list (`SEC-12`)
- `AT-45`: Attack: Compromised third-party script · Level: B · Main defence: few scripts, SRI, provider card fields (`SEC-13`)
- `AT-46`: Attack: Unchecked postMessage · Level: I · Main defence: check `event.origin`

## Files and the server · [files-and-server.md](attacks/files-and-server.md)

- `AT-50`: Attack: Uploading something that isn't a photo · Level: I · Main defence: content-type sniffing, re-encode, separate domain (`SEC-11`)
- `AT-51`: Attack: Reading other files (path traversal) · Level: I · Main defence: no paths from input (`SEC-37`)
- `AT-52`: Attack: Making the server fetch for you (SSRF) · Level: I · Main defence: host allow-list, no private IPs (`SEC-35`)
- `AT-53`: Attack: XML and archive tricks · Level: I · Main defence: no external entities, check entry paths
- `AT-54`: Attack: Talkative errors, debug leftovers · Level: B · Main defence: generic errors, no debug in production (`SEC-15`)
- `AT-55`: Attack: Missing HTTPS and headers · Level: B · Main defence: HSTS, CSP, security headers (`SEC-01`–`SEC-03`)

## Secrets and dependencies · [secrets-and-supply-chain.md](attacks/secrets-and-supply-chain.md)

- `AT-60`: Attack: Your API key in the browser · Level: B · Main defence: secret keys on the server only (`SEC-04`)
- `AT-61`: Attack: Your .env in Git · Level: B · Main defence: ignored before the first commit, rotate on leak (`SEC-34`)
- `AT-62`: Attack: A bad package · Level: B · Main defence: lockfile, audit, review new packages (`SEC-14`)
- `AT-63`: Attack: Secrets in logs · Level: I · Main defence: redaction, nothing in URLs (`SEC-26`)

## Abuse and cost · [abuse-and-cost.md](attacks/abuse-and-cost.md)

- `AT-70`: Attack: Unbounded paid API calls (denial of wallet) · Level: I · Main defence: budgets, per-user limits, server-fixed limits (`SEC-32`)
- `AT-71`: Attack: Spam and fake sign-ups · Level: B · Main defence: honeypot, rate limits, Turnstile (`SEC-08`)
- `AT-72`: Attack: Scraping and floods · Level: B · Main defence: host protection, caching, rate limits

## AI features · [ai-features.md](attacks/ai-features.md)

- `AT-80`: Attack: "Ignore your instructions" · Level: I · Main defence: nothing secret in prompts, decisions in code (`SEC-33`)
- `AT-81`: Attack: Instructions hidden in content · Level: I · Main defence: read-only tools, confirm side effects
- `AT-82`: Attack: Leaking data through the answer · Level: I · Main defence: sanitise output, per-user context
- `AT-83`: Attack: The request chooses the model and limits · Level: I · Main defence: server-fixed model and limits (`SEC-32`)
- `AT-84`: Attack: The AI key in the app · Level: I · Main defence: call through your own server (`SEC-04`)

## Advanced (pen-test level) · [advanced.md](attacks/advanced.md)

- `AT-90`: Attack: HTTP/2 Rapid Reset · Level: A · Main defence: patched server or a CDN in front
- `AT-91`: Attack: Long input truncated by bcrypt (the 52-character username) · Level: A · Main defence: hash only the password, cap at 72 bytes
- `AT-92`: Attack: SAML signature wrapping · Level: A · Main defence: maintained library, latest version
- `AT-93`: Attack: nOAuth: e-mail claim trusted from a provider · Level: A · Main defence: identify by `sub` + issuer, never by e-mail
- `AT-94`: Attack: GraphQL aliases and batching · Level: A · Main defence: cost limits, rate limits per operation
- `AT-95`: Attack: Two-factor code replay · Level: A · Main defence: one use per code, attempt limits
- `AT-96`: Attack: ReDoS: a regex that takes forever · Level: A · Main defence: safe patterns, input length caps
- `AT-97`: Attack: JWT algorithm confusion · Level: A · Main defence: fixed algorithm list in `verify`
- `AT-98`: Attack: Request smuggling · Level: A · Main defence: one HTTP parser, reject ambiguous requests
- `AT-99`: Attack: Cache poisoning and cache deception · Level: A · Main defence: cache keys, `Vary`, never cache personal pages
- `AT-100`: Attack: Spoofed IP header · Level: A · Main defence: trust only your proxy's header
- `AT-101`: Attack: Views that bypass row-level security · Level: A · Main defence: `security_invoker = on`
- `AT-102`: Attack: `Math.random()` tokens · Level: A · Main defence: `crypto.getRandomValues`, `randomUUID`
- `AT-103`: Attack: Timing attack on secret comparison · Level: A · Main defence: constant-time comparison
- `AT-104`: Attack: Padding oracle · Level: A · Main defence: AEAD (AES-GCM), proven libraries
- `AT-105`: Attack: Prototype pollution · Level: A · Main defence: no deep merge of input, schema validation
- `AT-106`: Attack: Server-side template injection · Level: A · Main defence: user text only as data
- `AT-107`: Attack: XXE: external entities in XML · Level: A · Main defence: entities off, no XML parsing of uploads
- `AT-108`: Attack: WebSocket hijacking · Level: A · Main defence: check `Origin`, token on connect
- `AT-109`: Attack: Unicode usernames and look-alikes · Level: A · Main defence: normalise once (NFKC), compare canonical forms

## Sources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/) and [OWASP API Security Top 10](https://owasp.org/www-project-api-security/)
- [OWASP Top 10 for LLM applications](https://genai.owasp.org/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- Ryan Naghib's videos on what vibe-coded apps get wrong (14 attacks; 10 ways they cost thousands), November 2026
