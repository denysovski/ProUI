# Instant recipes

[Recipes](README.md) · [Instant Feedback Rulebook](../../rules/instant/README.md) · [fx: press and skeleton](../../motion/effects/fx/README.md)

**Code for an app that never makes people wait: pressed states, optimistic actions, an offline queue and
instant navigation.** Each recipe names the rules it implements. Adapt names and endpoints; keep the behaviour.

## 1. Pressed state on every control (`IN-01`, `IN-02`)

```css
button, [role="button"], a.btn { transition: transform .16s cubic-bezier(.2,.8,.2,1); touch-action: manipulation; }
button:active, [role="button"]:active, a.btn:active { transform: scale(.97); transition-duration: 0s; }
@media (prefers-reduced-motion: reduce) { button:active { transform: none; filter: brightness(.94); } }
```

The press shows in the same frame as the touch; the release eases back. `touch-action: manipulation` removes the
double-tap zoom delay on phones. For long lists, use [`motion/effects/fx/press`](../../motion/effects/fx/press/) which sets the state on
`pointerdown` instead of waiting for `:active`.

## 2. Optimistic action with rollback (`IN-05`, `ST-17`, `IN-23`)

```js
// Show the result now, send in the background, roll back with a message if it fails.
export async function optimistic({ apply, undo, send, message = 'That did not save. Try again.' }) {
  apply();
  try {
    const res = await send(crypto.randomUUID());   // idempotency key: the server ignores a repeat
    if (!res.ok) throw new Error(String(res.status));
  } catch (err) {
    undo();
    toast(message, { action: 'Retry', onAction: () => optimistic({ apply, undo, send, message }) });
  }
}

// Like button
likeBtn.onclick = () => optimistic({
  apply: () => setLiked(true),
  undo: () => setLiked(false),
  send: (key) => fetch(`/api/posts/${id}/like`, { method: 'POST', headers: { 'Idempotency-Key': key } }),
});
```

Use it for likes, saves, toggles, renames, reordering, moving to a folder, marking as read. Do not use it for
payments, deleting other people's data or anything that cannot be undone: those show progress on the button (`IN-06`).

## 3. Offline queue (`IN-08`, `IN-09`)

Work done without a connection is saved on the device and sent when the connection is back. Nothing is lost
when the tab closes.

```js
// queue.js: IndexedDB-backed outbox. Every item has an idempotency key so a resend is safe.
const DB = 'proui-outbox';
const open = () => new Promise((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore('q', { keyPath: 'key' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const tx = async (mode, fn) => { const db = await open(); return new Promise((ok, no) => { const t = db.transaction('q', mode); const out = fn(t.objectStore('q')); t.oncomplete = () => ok(out?.result ?? out); t.onerror = () => no(t.error); }); };

export async function send(url, body, method = 'POST') {
  const item = { key: crypto.randomUUID(), url, method, body, at: Date.now() };
  await tx('readwrite', (s) => s.put(item));          // saved before anything else happens
  flush();                                            // try now; if offline it waits
  return item.key;
}

let flushing = false;
export async function flush() {
  if (flushing || !navigator.onLine) return; flushing = true;
  try {
    const items = await tx('readonly', (s) => s.getAll());
    for (const it of items.sort((a, b) => a.at - b.at)) {      // keep the order people did things in
      const res = await fetch(it.url, { method: it.method, headers: { 'Content-Type': 'application/json', 'Idempotency-Key': it.key }, body: JSON.stringify(it.body) }).catch(() => null);
      if (!res) break;                                          // still offline: stop, try later
      if (res.ok || (res.status >= 400 && res.status < 500 && res.status !== 408 && res.status !== 429)) await tx('readwrite', (s) => s.delete(it.key));
      if (!res.ok) notifyFailed(it, res.status);                // 4xx: tell the person, do not retry forever
    }
  } finally { flushing = false; updateBanner(); }
}

addEventListener('online', flush);
addEventListener('offline', updateBanner);
setInterval(flush, 30_000);
```

```js
// Offline banner (IN-09): calm, says what still works, disappears when back online.
async function updateBanner() {
  const pending = (await tx('readonly', (s) => s.count())) || 0;
  banner.hidden = navigator.onLine && pending === 0;
  banner.textContent = navigator.onLine ? `Sending ${pending} change${pending === 1 ? '' : 's'}…`
    : `You're offline. Changes are saved on this device and will send when you're back.`;
}
```

Server side: store each `Idempotency-Key` for 24 hours and return the first answer for a repeat, so a resend never
creates two orders or two messages (`SEC-31`). With a service worker, Background Sync can call `flush` even after
the tab is closed; the `online` event is the fallback for browsers without it.

## 4. App shell that opens instantly (`IN-04`, `IN-10`)

Cache the shell (HTML, CSS, JS, fonts, icons) with a service worker and show the last data from the cache while
the new data loads (`IN-07`, [`motion/effects/fx/skeleton`](../../motion/effects/fx/skeleton/)). Workbox or the framework's PWA
plugin does this in a few lines; the rule is what matters: the second visit opens with content, not a spinner.

```js
// sw.js, the minimum: cache-first for the shell, network-first for data
const SHELL = 'shell-v1', FILES = ['/', '/app.css', '/app.js', '/fonts/body.woff2'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES))));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith('/api/')) return;                          // data: let the app cache what is safe
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
```

Never cache private API answers in a shared cache, and clear device caches at sign-out.

## 5. Instant navigation (`IN-15`)

```html
<!-- Prefetch likely next pages when the link is visible or hovered (Chrome, Edge; others ignore it) -->
<script type="speculationrules">
{ "prefetch": [{ "where": { "href_matches": "/*" }, "eagerness": "moderate" }] }
</script>
```

Frameworks: Next.js and Nuxt prefetch `<Link>` in view; SvelteKit uses `data-sveltekit-preload-data="hover"`.
Pair with the View Transitions API so the page change animates in under 300 ms instead of flashing white.

## 6. Buttons that show their work (`IN-06`, `IN-23`)

```js
async function submitting(button, work) {
  if (button.dataset.busy) return;                          // a second tap does nothing
  button.dataset.busy = ''; button.setAttribute('aria-busy', 'true');
  const label = button.textContent; button.textContent = 'Sending…';
  try { await work(); button.textContent = 'Sent'; }
  catch { button.textContent = label; showError('Could not send. Check your connection and try again.'); }
  finally { delete button.dataset.busy; button.removeAttribute('aria-busy'); setTimeout(() => (button.textContent = label), 1600); }
}
```

The button keeps its width while the label changes (`min-width` or a fixed grid cell), so nothing jumps (`LY-17`).
