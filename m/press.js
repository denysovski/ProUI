PUI("press",Object.assign({"html":"<div class=\"mid\" data-xfx-press-all style=\"grid-auto-flow:column;gap:12px\"><button class=\"btn big\" data-xfx-press>Press and hold</button><button class=\"btn big line\" data-xfx-press data-xfx-toggle aria-pressed=\"false\">Save <span data-count>41</span></button></div>","css":"\n/* ProUI fx: press feedback (IN-02). Instant on press, a short ease back on release. */\n[data-xfx-press], .body[data-xfx-press-all] :is(button, [role=\"button\"], a.btn) { transition: transform .18s cubic-bezier(.2, .8, .2, 1), filter .18s; touch-action: manipulation; -webkit-tap-highlight-color: transparent; }\n[data-pressed] { transform: scale(.97); filter: brightness(.94); transition-duration: 0s; }\n[data-xfx-toggle][aria-pressed=\"true\"] { color: var(--accent, #ff5a1f); }\n.xfx-toast { position: fixed; left: 50%; bottom: 24px; translate: -50% 16px; opacity: 0; margin: 0; padding: 10px 16px; border-radius: 10px; background: var(--text, #111); color: var(--bg, #fff); font: 500 14px/1.3 var(--font-body, system-ui); transition: opacity .2s, translate .2s; pointer-events: none; }\n.xfx-toast[data-show] { opacity: 1; translate: -50% 0; }\n@media (prefers-reduced-motion: reduce) { [data-pressed] { transform: none; } }\n","play":"","scroll":false,"tap":[[".line"],1600],"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: press feedback and optimistic toggles (IN-01, IN-02, IN-05).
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

}
}}));