[Attack library](../ATTACKS.md) · [Security](../README.md) · [Test levels](../LEVELS.md) · [Plan](../PLAN.md)

# Advanced attacks (pen-test level)

**Twenty attacks a professional tester tries after the basics pass.** They are rarer than an open admin page or a
key in the JavaScript, but each has taken down or taken over real products. Most are fixed by a setting, a library
upgrade or one line of validation; the hard part is knowing they exist. Level **A** (advanced) means: check these
for any app with accounts, an API or single sign-on, and always before a professional test.

The list follows a post that collected twenty such attacks ([source](#sources)); the explanations, real cases,
checks and fixes are ProUI's, with the original reports linked.

- `AT-90`: Attack: HTTP/2 Rapid Reset · Who is affected: anyone serving HTTP/2 themselves · Main defence: patched server or a CDN in front · Scanner: no
- `AT-91`: Attack: Long input truncated by bcrypt (the 52-character username) · Who is affected: bcrypt over more than the password · Main defence: hash only the password, cap at 72 bytes · Scanner: yes
- `AT-92`: Attack: SAML signature wrapping · Who is affected: SAML single sign-on · Main defence: maintained library, latest version · Scanner: no
- `AT-93`: Attack: nOAuth: e-mail claim trusted from a provider · Who is affected: "Log in with Microsoft" and other OAuth · Main defence: identify by `sub` + issuer, never by e-mail · Scanner: yes
- `AT-94`: Attack: GraphQL aliases and batching · Who is affected: GraphQL APIs · Main defence: cost limits, rate limits per operation · Scanner: partly
- `AT-95`: Attack: Two-factor code replay · Who is affected: 2FA with codes · Main defence: one use per code, attempt limits · Scanner: no
- `AT-96`: Attack: ReDoS: a regex that takes forever · Who is affected: regex on user input · Main defence: safe patterns, input length caps · Scanner: partly
- `AT-97`: Attack: JWT algorithm confusion · Who is affected: self-verified JWTs · Main defence: fixed algorithm list in `verify` · Scanner: yes
- `AT-98`: Attack: Request smuggling · Who is affected: own proxies and servers · Main defence: one HTTP parser, reject ambiguous requests · Scanner: no
- `AT-99`: Attack: Cache poisoning and cache deception · Who is affected: sites behind a CDN · Main defence: cache keys, `Vary`, never cache personal pages · Scanner: partly
- `AT-100`: Attack: Spoofed IP header · Who is affected: rate limits, logs, allow-lists · Main defence: trust only your proxy's header · Scanner: yes
- `AT-101`: Attack: Views that bypass row-level security · Who is affected: Supabase and Postgres · Main defence: `security_invoker = on` · Scanner: yes
- `AT-102`: Attack: `Math.random()` tokens · Who is affected: any generated secret · Main defence: `crypto.getRandomValues`, `randomUUID` · Scanner: yes
- `AT-103`: Attack: Timing attack on secret comparison · Who is affected: API keys, webhooks, tokens · Main defence: constant-time comparison · Scanner: yes
- `AT-104`: Attack: Padding oracle · Who is affected: home-made encryption · Main defence: AEAD (AES-GCM), proven libraries · Scanner: yes
- `AT-105`: Attack: Prototype pollution · Who is affected: deep merge of user JSON · Main defence: no deep merge of input, schema validation · Scanner: yes
- `AT-106`: Attack: Server-side template injection · Who is affected: templates built from user text · Main defence: user text only as data · Scanner: existing `AT-05`
- `AT-107`: Attack: XXE: external entities in XML · Who is affected: XML, SVG, DOCX uploads · Main defence: entities off, no XML parsing of uploads · Scanner: existing `AT-53`
- `AT-108`: Attack: WebSocket hijacking · Who is affected: WebSockets with cookie auth · Main defence: check `Origin`, token on connect · Scanner: partly
- `AT-109`: Attack: Unicode usernames and look-alikes · Who is affected: sign-up, usernames, e-mail · Main defence: normalise once (NFKC), compare canonical forms · Scanner: partly

---

### AT-90 HTTP/2 Rapid Reset

**What happens.** A client opens HTTP/2 streams and cancels them immediately, thousands of times a second on one
connection. Each cancelled request still costs the server work, and the server falls over. It was used in record
DDoS attacks in 2023 (CVE-2023-44487).
**Who is affected.** Anyone running their own HTTP/2 server (Node, nginx, Go, Caddy, an old proxy) without a patch.
Sites behind Cloudflare, Vercel, Netlify or another large CDN were patched by the provider.
**Defend.** Keep the web server and proxy patched; put a CDN with DDoS protection in front; limit concurrent streams.
**Test.** Check the server version against the CVE advisory; never run a flood against production.

### AT-91 Long input truncated by bcrypt

**What happens.** bcrypt only reads the first 72 bytes. If code hashes more than the password (user ID + username +
password, or a long passphrase), everything after byte 72 is ignored, so a different password can match. In 2024
Okta disclosed that usernames of 52 characters or more could sign in with any password under certain conditions,
because a cache key was bcrypt over user ID + username + password.
**Defend.** Hash only the password; reject or pre-hash passwords longer than 72 bytes (or use Argon2id, which has no
such limit); never build cache or lookup keys with bcrypt (`SEC-48`).
**Test.** Sign up with a 73-character password and sign in with only its first 72 characters; it must fail.

### AT-92 SAML signature wrapping

**What happens.** The SAML response is signed, but the attacker adds a second, unsigned assertion; the library checks
the signature on one element and reads the user from another. Result: sign in as anyone. ruby-saml had a critical
case in 2024 (CVE-2024-45409) and another in 2025 from two XML parsers disagreeing.
**Defend.** Use a maintained SAML library or a provider (WorkOS, Auth0, Clerk), keep it on the latest version, reject
responses with more than one assertion, never write your own SAML parsing.
**Test.** Dependency audit for known SAML CVEs; SAML Raider (Burp) on staging.

### AT-93 nOAuth: trusting the e-mail claim

**What happens.** An app signs people in with an OAuth provider and finds the account by the `email` claim. Some
providers let anyone set an unverified e-mail on their own account (Microsoft Entra did, found by Descope in 2023),
so an attacker sets the victim's e-mail and is merged into the victim's account.
**Defend.** Identify users by the provider's stable `sub` (and `iss`/tenant), never by e-mail; only link accounts by
e-mail when the provider marks it verified (`email_verified`, Microsoft's `xms_edov`), and ask the user to confirm.
**Test.** Look at the callback code: what is the lookup key?

### AT-94 GraphQL aliases and batching

**What happens.** One GraphQL request can call the same mutation hundreds of times with aliases (`a1: login(...)`,
`a2: login(...)`), or send an array of operations. A rate limit that counts HTTP requests sees one request, while the
attacker tries hundreds of passwords or 2FA codes.
**Defend.** Limit query depth, cost and alias count; rate-limit per operation and per account, not per request;
turn off batching and introspection in production (`SEC-41`).
**Test.** Send one request with 100 aliased login attempts to staging; it must be refused.

### AT-95 Two-factor code replay

**What happens.** A one-time code still works a second time, keeps working after a newer one is sent, or can be tried
without limit, so six digits fall to brute force in minutes.
**Defend.** Mark each code used on success; only the latest code is valid; expire codes in minutes; lock after five
wrong tries and alert the user; bind the code to the session that asked for it (`SEC-10`).
**Test.** Use a code twice; try 20 wrong codes; use the code from another browser.

### AT-96 ReDoS: a regex that takes forever

**What happens.** A pattern like `^(a+)+$` or an e-mail regex with nested repeats takes exponential time on a crafted
string. One request blocks the Node event loop and the whole server stops answering.
**Defend.** Avoid nested quantifiers on input; cap input length before matching; use a safe engine (RE2) for
user-supplied patterns; prefer a library validator for e-mails and URLs.
**Test.** `npx recheck@4.6.2` or `safe-regex` over the code; time the regex with a 50 000-character input.

### AT-97 JWT algorithm confusion

**What happens.** The server verifies tokens with "whatever algorithm the token says". The attacker sends `alg:
none`, or switches RS256 to HS256 and signs with the *public* key as an HMAC secret, and the library accepts it.
**Defend.** Always pass a fixed list: `jwt.verify(token, key, { algorithms: ['RS256'] })`; separate keys per
algorithm; keep the library current (`SEC-09`, `SEC-10`).
**Test.** Send a token with `alg: none`, and one re-signed with HS256 using the public key.

### AT-98 Request smuggling

**What happens.** A front proxy and the app server disagree on where a request ends (`Content-Length` versus
`Transfer-Encoding`). The attacker hides a second request inside the first and it is answered as if it came from the
next visitor.
**Defend.** Use one well-maintained stack end to end, end-to-end HTTP/2 where possible, reject requests with both
headers or malformed chunking, keep proxies patched. Hosted platforms handle this for you.
**Test.** Burp's HTTP Request Smuggler extension against staging, only when you run your own proxy.

### AT-99 Cache poisoning and cache deception

**What happens.** Poisoning: an unkeyed header (`X-Forwarded-Host`) changes the page, the CDN caches the poisoned
version and serves it to everyone. Deception: `/account/settings.css` returns the private account page, and the CDN
caches it because it "looks like" a stylesheet.
**Defend.** `Cache-Control: private, no-store` on every personal page and API; never let request headers change cached
content unless they are in the cache key or `Vary`; serve 404 for unknown extensions on dynamic routes.
**Test.** Request `/account/x.css` logged in, then logged out from another browser; send `X-Forwarded-Host: evil.test`
and look for it in the response.

### AT-100 Spoofed IP header

**What happens.** The app reads the visitor's IP from `X-Forwarded-For` and takes the first value, which anyone can
set. Rate limits, bans, geo checks and audit logs all trust a value the attacker chose.
**Defend.** Take the IP from your host's trusted header (`CF-Connecting-IP`, `x-real-ip` set by Vercel) or configure
the framework's trusted proxy count; never trust the client-supplied left-most `X-Forwarded-For`.
**Test.** Send 100 login attempts with a different `X-Forwarded-For` each time; the rate limit must still apply.

### AT-101 Views that bypass row-level security

**What happens.** Row-level security protects the table, but a Postgres view runs with the rights of the user who
created it, usually an owner that bypasses RLS. Expose the view through Supabase's API and every row is public.
**Defend.** Create views `with (security_invoker = on)` (Postgres 15+) or keep them out of the exposed schema; never
expose materialized views with private data; run Supabase's Security Advisor (`SEC-27`, `SEC-46`).
**Test.** Query each view with the anon key and with a second test user (`PROBES.md`).

### AT-102 `Math.random()` tokens

**What happens.** Reset tokens, invite codes or session IDs made with `Math.random()` are predictable: the generator's
state can be recovered from a few outputs, and the next tokens guessed.
**Defend.** `crypto.randomUUID()` or `crypto.getRandomValues()` for anything secret, with at least 128 bits (`SEC-25`).
**Test.** The scanner flags it.

### AT-103 Timing attack on secret comparison

**What happens.** `if (token === expected)` stops at the first different character, so a request with the right first
character takes a few nanoseconds longer. Measured enough times over the network, the secret leaks character by
character.
**Defend.** Compare secrets, signatures and API keys with `crypto.timingSafeEqual` (Node) or `hmac.compare_digest`
(Python) after checking lengths; most webhook SDKs already do.
**Test.** The scanner flags plain comparisons of names like `signature`, `token`, `apiKey`, `secret`.

### AT-104 Padding oracle

**What happens.** Data encrypted with AES-CBC and decrypted on the server; the server answers differently for "bad
padding" and "bad data". From those answers an attacker decrypts and forges ciphertext without the key.
**Defend.** Do not write encryption code; use AES-GCM or a library like libsodium, and return the same error for every
failure (`SEC-25`).
**Test.** The scanner flags `aes-*-cbc` in code.

### AT-105 Prototype pollution

**What happens.** User JSON with `"__proto__": {"isAdmin": true}` is deep-merged into an object; every object in the
app now has `isAdmin`. In Node it can lead to privilege escalation or code execution.
**Defend.** Never deep-merge request bodies; validate with a schema (zod, valibot) that strips unknown keys; use
`Object.create(null)` or `Map` for lookups; keep lodash and merge helpers current.
**Test.** Send `{"__proto__":{"polluted":1}}` to every JSON endpoint on staging, then check `({}).polluted`.

### AT-106 Server-side template injection

Covered as [`AT-05`](injection.md#at-05-template-injection-ssti): user text goes into templates only as data, never as
template source.

### AT-107 XXE: external entities in XML

Covered as [`AT-53`](files-and-server.md): no external entities, no DTDs, and no server-side parsing of uploaded XML,
SVG or Office files unless a hardened parser is used.

### AT-108 WebSocket hijacking

**What happens.** A WebSocket authenticates with the session cookie and does not check where the connection comes
from. A malicious site opens a socket to your server from a visitor's browser, with their cookie, and reads their
messages (cross-site WebSocket hijacking).
**Defend.** Check the `Origin` header on the upgrade against an allow-list; authenticate with a short-lived token sent
after connecting, not only the cookie; `SameSite` cookies help.
**Test.** Open a socket to staging from a page on another origin; it must be refused.

### AT-109 Unicode usernames and look-alikes

**What happens.** Two different strings become the same after normalisation, or look identical. In 2013 Spotify found
that `ᴮᴵᴳᴮᴵᴿᴰ` normalised to `BIGBIRD` on sign-up and to `bigbird` on password reset, because their normalisation was
not idempotent; an attacker reset the real `bigbird` account's password. Look-alikes (Cyrillic `а` for Latin `a`) also
fake usernames and e-mails.
**Defend.** Normalise once, at the edge, with NFKC and case folding (RFC 8265 for usernames); store and compare the
canonical form; check that normalising twice gives the same result; restrict usernames to a safe set or flag mixed
scripts.
**Test.** Sign up as `ᴮᴵᴳᴮᴵᴿᴰ` and as `аdmin` (Cyrillic а) on staging; both must be refused or kept apart from the real
accounts, also through password reset.

## Sources

- Okta, [AD/LDAP Delegated Authentication: Username Above 52 Characters](https://trust.okta.com/security-advisories/okta-ad-ldap-delegated-authentication-username/) (2024).
- Spotify Engineering, [Creative usernames and Spotify account hijacking](https://engineering.atspotify.com/2013/6/creative-usernames) (2013).
- Descope, [nOAuth](https://descope.com/blog/post/noauth) (2023).
- Supabase, [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) and the [security definer view lint](https://supabase.github.io/splinter/0010_security_definer_view).
- CISA, [HTTP/2 Rapid Reset, CVE-2023-44487](https://www.cisa.gov/news-events/alerts/2023/10/10/http2-rapid-reset-vulnerability-cve-2023-44487).
- GitHub Security Lab, [Bypassing SAML SSO with parser differentials](https://github.blog/security/vulnerability-research/sign-in-as-anyone-bypassing-saml-sso-authentication-with-parser-differentials/) and NVD [CVE-2024-45409](https://nvd.nist.gov/vuln/detail/cve-2024-45409).
- PortSwigger Web Security Academy (request smuggling, cache poisoning, WebSockets, prototype pollution, JWT attacks, SSTI, XXE) for the test methods.
- The list of twenty itself comes from a short video ("20 pen-test level ways a stranger hacks your vibecoded app").
