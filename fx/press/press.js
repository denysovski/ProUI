// ProUI fx: press feedback and optimistic toggles (IN-01, IN-02, IN-05).
// Every element with [data-xfx-press] (or every button and [role=button] when the page has <body data-xfx-press-all>)
// gets a pressed state the moment the finger or mouse goes down, before any work runs.
// Optimistic toggle: <button data-xfx-toggle aria-pressed="false" data-endpoint="/api/like/42">Like <span data-count>12</span></button>
// The change shows at once; the request runs in the background and rolls back with a message if it fails.
(() => {
  const all = document.body.hasAttribute('data-xfx-press-all');
  const pressable = (el) => el.closest(all ? '[data-xfx-press],button,[role="button"],a.btn' : '[data-xfx-press]');
  const down = (e) => { const el = pressable(e.target); if (el && !el.disabled) el.dataset.pressed = ''; };
  const up = () => document.querySelectorAll('[data-pressed]').forEach((el) => el.removeAttribute('data-pressed'));
  addEventListener('pointerdown', down, { passive: true });
  addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') down(e); });
  for (const t of ['pointerup', 'pointercancel', 'keyup', 'blur']) addEventListener(t, up, { passive: true });

  const say = (text) => { let live = document.getElementById('xfx-live'); if (!live) { live = Object.assign(document.createElement('p'), { id: 'xfx-live', className: 'xfx-toast' }); live.setAttribute('role', 'status'); document.body.append(live); } live.textContent = text; live.dataset.show = ''; clearTimeout(live.t); live.t = setTimeout(() => delete live.dataset.show, 3200); };
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-xfx-toggle]'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true', count = b.querySelector('[data-count]');
    const apply = (state) => { b.setAttribute('aria-pressed', String(state)); if (count) count.textContent = String(+count.textContent + (state ? 1 : -1)); };
    apply(on);                                                  // optimistic: show it now
    if (!b.dataset.endpoint) return;
    try {
      const r = await fetch(b.dataset.endpoint, { method: on ? 'POST' : 'DELETE', headers: { 'Idempotency-Key': crypto.randomUUID() } });
      if (!r.ok) throw new Error(r.status);
    } catch { apply(!on); say('That did not save. Check your connection and try again.'); }
  });
})();
