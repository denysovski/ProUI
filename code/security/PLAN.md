[Security](README.md) · [Advanced attacks](attacks/advanced.md) · [Test levels](LEVELS.md) · [Checklist](CHECKLIST.md)

# Security plan: from basic checks to pen-test level

ProUI's security pass catches the common holes of vibe-coded apps (`VIBE-CODED-50.md`). This plan raises it to what a
professional tester tries next ([advanced attacks](attacks/advanced.md), `AT-90` to `AT-109`), in four phases. Each
phase is done when its checks run in the workflow and their results are written into `proui/SECURITY.md`.

## Phase 1 · Done in 5.9.0

- [x] The twenty advanced attacks written up: what happens, a real case, who is affected, defence, test.
- [x] New level **A** (advanced) for apps with accounts, an API or single sign-on.
- [x] Static checks added to `proui-security-scan.mjs` for the patterns a scanner can see: JWT verify without a fixed
      algorithm list, account lookup by the OAuth e-mail claim, Auth.js dangerous e-mail linking, bcrypt over joined
      strings, trusted client IP headers, plain comparison of secrets, AES-CBC, deep merge of request bodies, Postgres
      views without `security_invoker`, WebSocket servers without an origin check.
- [x] Safe "Sign in with Google" recipe (`code/recipes/google-sign-in.md`): `openid profile` only, account key `iss` +
      `sub`, PKCE, `state`, `nonce`, verified ID token, no e-mail linking.

## Phase 2 · Config checks (next)

What only the deployed configuration shows; added to `PROBES.md` as `curl` tests against staging:

- [ ] Personal pages and APIs send `Cache-Control: private, no-store`; `/account/x.css` is not cached (`AT-99`).
- [ ] An unkeyed `X-Forwarded-Host` does not appear in any response (`AT-99`).
- [ ] 100 sign-in attempts with rotating `X-Forwarded-For` still hit the rate limit (`AT-100`).
- [ ] GraphQL: introspection off, one request with 100 aliased logins refused (`AT-94`).
- [ ] 2FA: a used code fails, the 6th wrong code locks (`AT-95`).
- [ ] WebSocket upgrade from another origin refused (`AT-108`).
- [ ] Supabase: every view and table queried with the anon key and a second test user (`AT-101`).
- [ ] Server version checked against CVE-2023-44487 when self-hosting HTTP/2 (`AT-90`).

## Phase 3 · Tests in the project

Small tests the agent writes into the project for apps with accounts, run in CI:

- [ ] A 73-byte password does not sign in with its first 72 bytes (`AT-91`).
- [ ] Tokens with `alg: none` and HS256-with-the-public-key are rejected (`AT-97`).
- [ ] `{"__proto__":{"polluted":1}}` to every JSON route leaves `({}).polluted` undefined (`AT-105`).
- [ ] Sign-up as `ᴮᴵᴳᴮᴵᴿᴰ` and Cyrillic `аdmin` cannot reach existing accounts, including through reset (`AT-109`).
- [ ] Every user-facing regex matches a 50 000-character input in under 50 ms (`AT-96`).

## Phase 4 · Tools and a professional test

- [ ] Optional dependency audit for SAML, JWT and merge libraries with known CVEs (`AT-92`, `AT-97`, `AT-105`).
- [ ] A staging run of OWASP ZAP or Burp (smuggling, cache, SAML Raider) before launch of anything with payments or
      SSO (`AT-92`, `AT-98`).
- [ ] Health, finance, children's data or money between users: a professional penetration test, as `LEVELS.md` says.

## How the workflow uses it

The security pass reads the level from the intake. **B** and **I** as before; **A** adds the advanced attacks:
run the scanner, go through phase 2 on staging, add the phase 3 tests, and list anything not checked in the report
as an open item, never as passed.
