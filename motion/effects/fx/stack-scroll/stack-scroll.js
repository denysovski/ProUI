// ProUI fx: stack scroll. Usage: <ol class="xfx-stack" data-xfx-stack> <li>…</li> … </ol>
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const list of document.querySelectorAll('[data-xfx-stack]')) {
    const cards = [...list.children];
    const minScale = parseFloat(list.dataset.minScale || '0.88');
    cards.forEach((c, i) => c.style.setProperty('--i', i));
    let frame = 0;
    const update = () => {
      frame = 0;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        // progress: how far the next card has travelled over this one (0..1)
        const a = card.getBoundingClientRect(), b = next.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
        const depth = cards.length - 1 - i;
        card.style.setProperty('--s', (1 - (1 - minScale) * p * Math.min(1, depth / 2 + .5)).toFixed(4));
        card.style.setProperty('--d', (1 - .35 * p).toFixed(3));
      });
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { addEventListener('scroll', onScroll, { passive: true }); update(); }
      else removeEventListener('scroll', onScroll);
    });
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    io.observe(list);
  }
})();

// Whole sections instead of cards: <main class="xfx-sstack" data-xfx-sstack><section>…</section><section>…</section></main>
// Sections taller than the screen still work: they stick only once their bottom reaches the bottom.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const root of document.querySelectorAll('[data-xfx-sstack]')) {
    const secs = [...root.children];
    secs.forEach((s) => { if (s.offsetHeight > innerHeight) s.style.top = `${innerHeight - s.offsetHeight}px`; });
    let frame = 0;
    const update = () => {
      frame = 0;
      secs.forEach((s, i) => {
        const next = secs[i + 1];
        if (!next) return;
        const p = Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / innerHeight));
        s.style.setProperty('--s', (1 - .06 * p).toFixed(4));
        s.style.setProperty('--r', `${(p * 28).toFixed(1)}px`);
        s.style.setProperty('--b', (1 - .45 * p).toFixed(3));
      });
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    update();
  }
})();
