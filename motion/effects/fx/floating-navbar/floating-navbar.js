// ProUI fx: floating navbar. Original ProUI code.
// <header class="xfx-fn" data-xfx-fn data-threshold="120" data-hide-in="#work"><nav class="xfx-fn-bar" aria-label="Main">
//   <a class="xfx-fn-brand" href="/">S<span class="rest">tudio Nord</span></a><div class="xfx-fn-links">…</div><a class="btn" href="/contact">Contact</a></nav></header>
// data-hide-in: optional selector of a section where the bar hides on the way down and returns on the way up.
(() => {
  for (const el of document.querySelectorAll('[data-xfx-fn]')) {
    const th = +(el.dataset.threshold || 120), zone = el.dataset.hideIn && document.querySelector(el.dataset.hideIn);
    let last = scrollY, frame = 0;
    const update = () => {
      frame = 0; const y = scrollY, down = y > last; last = y;
      el.classList.toggle('is-docked', y > th);
      if (zone) { const r = zone.getBoundingClientRect(); el.classList.toggle('is-hidden', down && r.top < 80 && r.bottom > 80); }
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    el.addEventListener('focusin', () => el.classList.remove('is-hidden'));
    update();
  }
})();
