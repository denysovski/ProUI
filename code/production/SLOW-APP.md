[Production](README.md) · [From one user to many](SCALE.md) · [Rules `PF`](../../rules/performance/README.md) · [Security checklist](../security/CHECKLIST.md)

# Slow, and you can't tell yet

The app is fast because you are the only one using it. Five mistakes that generated apps make almost every time, after a video by aimn.dev (December 2026). Every number below was measured here.

**The step [Ready](../../workflow/10-ready.md) asks for all five.** What is already right gets "n/a, because …".

## Nothing is zipped (`PF-17`)

- **What happens:** the server sends text in full size and everybody waits longer.
- **Fix:** Brotli or gzip for HTML, JSON, CSS, JS and SVG over about 1.4 kB. Vercel, Netlify, Cloudflare and GitHub Pages do it for files. **Your own server and your API usually don't.**
- **Measured:** 5 000 products as JSON: 1.25 MB, zipped 212 kB. On a weak phone network 2.5 s against 0.5 s.
- **Safe:** never zip an answer that holds a secret (a token) next to text the visitor typed; its size gives the secret away (BREACH). Photos, video and woff2 are zipped already.
- **Check:** `curl -sI -H "Accept-Encoding: br, gzip" <address>` shows `content-encoding`.

## It saves one by one (`PF-39`)

- **What happens:** a loop with `await` inside. A thousand rows are a thousand trips to the database, like paying for every item in the shop separately. With one user you never feel it.
- **Fix:** all rows in one request, one insert, one transaction. More than about 1 000: in batches.
- **Measured:** 1 000 rows, 2 ms on the way: one by one 4.3 s, in one go 6 ms.
- **Safe:** the server limits how many rows it takes, checks the shape **and the owner of every row**, and saves all or none (`SEC-55`).

```ts
// slow:  for (const x of items) await db.item.create({ data: x })
const Rows = z.array(Item).min(1).max(1000);                                   // the limit is part of the shape
const rows = Rows.parse(await req.json()).map((x) => ({ ...x, userId }));      // the owner comes from the session
await db.item.createMany({ data: rows });                                       // one trip, all or none
```

## One step is slow and everybody stands behind it (`PF-40`)

- **What happens:** ten things get "optimised", the one that takes 860 of 900 ms stays.
- **Fix:** measure where the time goes, repair only the biggest part, measure again. Often it is a big picture, one query without an index, or a foreign service. What can wait goes into a job (`PF-37`).

```js
export const step = async (name, work) => { const t = performance.now(); try { return await work(); } finally { marks().push(`${name};dur=${(performance.now() - t).toFixed(1)}`); } };
// Server-Timing: login;dur=60.0, page;dur=80.2, picture;dur=860.4      shown in DevTools, Network, Timing
```

- **Safe:** `Server-Timing` only outside production or for signed-in staff. It tells strangers what your server is made of.

## The button waits for the server (`IN-05`)

- **What happens:** somebody taps the heart and nothing moves until the answer comes. It feels broken.
- **Fix:** show it at once, send it behind, take it back with a short message when it failed.

```js
const was = liked; setLiked(!was);
try { await api.like(id, !was, { key }); } catch { setLiked(was); toast('Couldn\'t save it. Try again.'); }
```

- **Safe:** the screen only guesses, the server decides. Payment, deleting shared things, permissions and sign-in always wait. Send a key, so a second tap does not count twice (`SEC-31`).

## The same page is built again for everybody (`PF-13`)

- **What happens:** every visitor makes the server build a page that is always the same.
- **Fix:** build it once and hand it out; build it again when the content changes. In Next.js static pages with `revalidate`, elsewhere `Cache-Control: public, s-maxage=300, stale-while-revalidate=86400`.
- **Measured:** fifty people at once, a page that takes 300 ms: built once instead of fifty times.

```js
const kept = new Map();
export const once = (key, seconds, build) => {
  const hit = kept.get(key), now = Date.now(); if (hit && hit.until > now) return hit.page;     // also while it is still being built
  const page = build().catch((e) => { if (kept.get(key)?.page === page) kept.delete(key); throw e; });
  kept.set(key, { page, until: now + seconds * 1000 }); return page;
};
```

- **Safe:** never a page with a name, a cart or an account in it (`PF-36`, HARD RULE). Try it with two accounts.

## All five at once

```text
Go through code/production/SLOW-APP.md in this project. For each of the five: is it here, where (file and line),
what you changed, the number before and after. 1 zip what the server sends, 2 save in one go, 3 measure and fix only
the slowest step, 4 show it right away and take it back on error, 5 build the same page once.
Keep the "Safe" line of each one. Don't touch what is already right.
```
