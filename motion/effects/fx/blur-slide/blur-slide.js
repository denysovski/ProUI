// ProUI fx: blurred page slide. <div data-xfx-steps><section id="pick">…<button data-go="amount"></section><section id="amount" hidden>…<button data-go="pick" data-back></section></div>
// Fires "xfx:step" with { id } so the address can be updated (NV-09). A press during the movement simply turns it around.
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-go]'), box = b?.closest('[data-xfx-steps]'); if (!box) return;
  const now = [...box.children].find((x) => !x.hidden && !x.inert), next = document.getElementById(b.dataset.go); if (!next || next === now) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, dir = b.hasAttribute('data-back') ? -1 : 1, from = box.offsetHeight, go = (el, frames, duration, easing, delay = 0) => { const live = el.getAnimations().filter((a) => a.id === 'step'), s = getComputedStyle(el), at = { opacity: s.opacity, transform: s.transform, filter: s.filter }; if (live.length) frames[0] = at; const a = el.animate(frames, { duration: still ? 1 : duration, easing, delay: still ? 0 : delay, fill: 'both', id: 'step' }); live.forEach((x) => x.cancel()); return a; };
  const off = (d) => ({ opacity: 0, transform: `translateX(${d * 44}px)`, filter: 'blur(10px)' }), on = { opacity: 1, transform: 'translateX(0)', filter: 'blur(0px)' };
  next.hidden = false; next.inert = false; now.inert = true; const to = next.offsetHeight;
  box.getAnimations().forEach((a) => a.cancel()); box.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: still ? 1 : 620, easing: 'cubic-bezier(.2, 0, 0, 1)' });
  go(now, [on, off(-dir)], 300, 'cubic-bezier(.4, 0, .6, 1)').finished.then((a) => { now.hidden = true; a.cancel(); }, () => {});
  go(next, [off(dir), on], 620, 'cubic-bezier(.19, 1, .22, 1)', 90).finished.then((a) => a.cancel(), () => {});
  const h = next.querySelector('h1,h2,h3,[data-focus]') || next; h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
  box.dispatchEvent(new CustomEvent('xfx:step', { bubbles: true, detail: { id: next.id } }));
});
