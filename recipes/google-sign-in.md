[Recipes](RECIPES.md) · [Authentication attacks](../security/attacks/authentication.md) · [nOAuth, `AT-93`](../security/attacks/advanced.md#at-93-noauth-trusting-the-e-mail-claim)

# Sign in with Google, safely

**The safest password is the one you never store.** "Sign in with Google" (OAuth 2.0 with OpenID Connect) lets
people log in without a password on your site. Done right it removes password leaks, resets and stuffing. Done wrong
it is an account takeover: the classic mistake is finding the user by e-mail (`AT-93`, nOAuth).

## What the site needs from Google

Ask for as little as possible. For a login with a display name, the scopes are **`openid profile`**:

- **A stable user ID**: Claim: `sub` · Use it for: **the only key** for the account, together with the issuer
- **The name**: Claim: `name` (and `given_name`) · Use it for: a default display name the user can change
- **A photo**: Claim: `picture` · Use it for: optional avatar

Google has no nickname. Ask for it once, on the first sign-in, with the Google name pre-filled; the user can change
it. Leave out the `email` scope unless the site must send e-mails; if you ask for it, it is contact data, never the
account key.

## The rules

1. **The account key is `iss` + `sub`.** Never look up or merge accounts by e-mail. A user with the same e-mail from
   another provider is a different identity until the signed-in user links them on purpose.
2. **Everything on the server.** The browser only goes to Google and back; the code is exchanged for tokens on your
   server, and the client secret never ships to the browser (`SEC-04`).
3. **Authorization code flow with PKCE**, plus `state` (against forged callbacks) and `nonce` (against replayed ID
   tokens). Libraries do this for you; do not hand-roll it.
4. **Verify the ID token**: signature from Google's published keys, `iss` is `https://accounts.google.com`, `aud` is
   your client ID, `exp` is in the future, `nonce` matches. A library (`openid-client`, Auth.js, Lucia's Arctic,
   Supabase Auth, Clerk) does this.
5. **Exact redirect URIs** registered in Google Cloud Console; no wildcards, no open redirect after login (`SEC-36`).
6. **Your own session afterwards.** Issue an HttpOnly, Secure, SameSite=Lax cookie (`SEC-09`); do not keep Google's
   tokens in the browser, and discard them if you do not call Google APIs.
7. **Store the minimum**: `provider`, `sub`, display name, nickname, optional avatar URL. No access tokens unless you
   use Google APIs, then encrypted (`SEC-48`).
8. **Nickname rules**: unique, normalised once (NFKC, case-folded), a safe character set, look-alikes refused
   (`AT-109`).

## Data model

```sql
create table users (
  id          uuid primary key default gen_random_uuid(),
  nickname    text not null unique,          -- canonical form, checked on save
  display     text not null,                 -- from Google `name`, editable
  avatar_url  text,
  created_at  timestamptz not null default now()
);
create table identities (
  provider    text not null,                 -- 'google'
  subject     text not null,                 -- Google `sub`
  user_id     uuid not null references users(id) on delete cascade,
  primary key (provider, subject)            -- the only way to find an account
);
```

## Flow with Auth.js (Next.js)

```ts
// auth.ts
import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google({ authorization: { params: { scope: 'openid profile' } } })], // PKCE, state, nonce built in
  session: { strategy: 'database' },
  callbacks: {
    async signIn({ account, profile }) {
      if (account?.provider !== 'google' || !profile?.sub) return false;
      // find by ('google', profile.sub) ONLY; create the user on first sign-in with display = profile.name
      return true;
    },
  },
});
```

Auth.js links accounts by e-mail only when you turn on `allowDangerousEmailAccountLinking`; leave it off.

## Flow without a framework (`openid-client`)

```js
import * as oidc from 'openid-client';
const config = await oidc.discovery(new URL('https://accounts.google.com'), process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET);

// 1. /login: create verifier, state and nonce, keep them in a short-lived HttpOnly cookie, redirect
const verifier = oidc.randomPKCECodeVerifier(), state = oidc.randomState(), nonce = oidc.randomNonce();
const url = oidc.buildAuthorizationUrl(config, {
  redirect_uri: 'https://example.com/auth/callback', scope: 'openid profile',
  code_challenge: await oidc.calculatePKCECodeChallenge(verifier), code_challenge_method: 'S256', state, nonce,
});

// 2. /auth/callback: the library checks state, exchanges the code, verifies the ID token (iss, aud, exp, nonce)
const tokens = await oidc.authorizationCodeGrant(config, currentUrl, { pkceCodeVerifier: verifier, expectedState: state, expectedNonce: nonce });
const { sub, name, picture } = tokens.claims();
// find identity ('google', sub) or create user + identity, ask for a nickname, then set your own session cookie
```

## Checklist

- [ ] Scopes `openid profile` (add `email` only if you send mail)
- [ ] Accounts found by provider + `sub`, never by e-mail; no automatic linking
- [ ] Code exchange on the server, PKCE, `state`, `nonce`, ID token verified by a library
- [ ] Exact redirect URIs, no open redirect after login
- [ ] Own HttpOnly session cookie, Google tokens not kept in the browser
- [ ] Only `sub`, display name, nickname and avatar stored
- [ ] Nickname unique, normalised, look-alikes refused
- [ ] Sign-out ends your session; "Delete account" removes the user and the identity

## Sources

- Google Identity, [OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect) (scopes, claims, ID token validation).
- Descope, [nOAuth](https://descope.com/blog/post/noauth) (why the e-mail claim is not an identifier).
- OAuth 2.0 Security Best Current Practice, [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) (PKCE, exact redirect URIs).
