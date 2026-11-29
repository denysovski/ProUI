// ProUI fx: genie scroll. The section pinches toward a point and slides into it as you scroll past.
// Usage: <div class="xfx-genie" data-xfx-genie data-target="50"><section class="xfx-genie-card">…</section></div>
// data-target: horizontal position of the point in percent (50 = centre).
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const wrap of document.querySelectorAll('[data-xfx-genie]')) {
    const card = wrap.querySelector('.xfx-genie-card'), tx = +(wrap.dataset.target || 50);
    let frame = 0;
    const ease = (t) => t * t * (3 - 2 * t);
    const update = () => {
      frame = 0;
      const r = wrap.getBoundingClientRect(), t = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      const a = ease(Math.min(1, t * 2)), b = ease(Math.max(0, t * 2 - 1));   // pinch, then slide in
      const bl = tx * a, br = 100 - (100 - tx) * a;                           // bottom corners move to the target
      card.style.clipPath = `polygon(${(tx * b * .9).toFixed(2)}% ${(b * 100).toFixed(2)}%, ${(100 - (100 - tx) * b * .9).toFixed(2)}% ${(b * 100).toFixed(2)}%, ${br.toFixed(2)}% 100%, ${bl.toFixed(2)}% 100%)`;
      card.style.transform = `translateY(${(b * 18).toFixed(2)}%) scale(${(1 - b * .35).toFixed(3)})`;
      card.style.opacity = (1 - Math.max(0, b - .8) * 5).toFixed(3);
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    update();
  }
})();
