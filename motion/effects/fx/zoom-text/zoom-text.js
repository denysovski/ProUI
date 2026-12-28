// ProUI fx: zoom through text. Original ProUI code.
// <section class="xfx-zt" data-xfx-zt data-gap="2" data-next="0.85"><div class="xfx-zt-stage"><h2 class="xfx-zt-word">Studio</h2>
//   <div class="xfx-zt-next"><p>The next section</p></div></div></section>
// data-gap: fly between letter n and n+1 (0-based). data-next: progress at which the next section fades in.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const root of document.querySelectorAll('[data-xfx-zt]')) {
    const word = root.querySelector('.xfx-zt-word'), text = word.textContent, gap = +(root.dataset.gap ?? Math.floor(text.length / 2) - 1), next = +(root.dataset.next || .85);
    word.setAttribute('aria-label', text);
    word.replaceChildren(...[...text].map((c) => { const s = document.createElement('span'); s.setAttribute('aria-hidden', 'true'); s.textContent = c; return s; }));
    const origin = () => { const a = word.children[gap].getBoundingClientRect(), b = word.children[gap + 1].getBoundingClientRect(), w = word.getBoundingClientRect();
      word.style.transformOrigin = `${(a.right + b.left) / 2 - w.left}px ${w.height * .55}px`; };
    let frame = 0;
    const update = () => {
      frame = 0; const r = root.getBoundingClientRect(), t = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      const e = t * t * t;                                                    // slow start, then rush through the gap
      word.style.transform = `scale(${1 + e * 80})`;
      root.classList.toggle('is-through', t >= next);
    };
    origin(); word.style.transform = 'none';
    addEventListener('resize', () => { word.style.transform = 'none'; origin(); update(); });
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true }); update();
  }
})();
