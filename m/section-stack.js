PUI("section-stack",Object.assign({"html":"<main class=\"xfx-sstack\" data-xfx-sstack><section class=\"full\" style=\"background:#f1f1f3;color:#111\"><h2>Listen</h2></section><section class=\"full\" style=\"background:#18191c;color:#fff\"><h2>Draw</h2></section><section class=\"full\" style=\"background:#1667ff;color:#fff\"><h2>Build</h2></section></main>","css":":host{--font-display:\"Anton\",var(--font-body)}\n/* ProUI fx: stack scroll. Cards stick one after another; the covered card shrinks and dims. */\n.xfx-stack { --xfx-stack-top: 12cqh; --xfx-stack-step: 14px; list-style: none; margin: 0; padding: 0 0 20cqh; }\n.xfx-stack > li {\n  position: sticky; top: calc(var(--xfx-stack-top) + var(--i, 0) * var(--xfx-stack-step));\n  height: 70cqh; margin-bottom: 12cqh; border-radius: 24px; overflow: hidden;\n  transform-origin: 50% 0; will-change: transform;\n  transform: scale(var(--s, 1)); filter: brightness(var(--d, 1));\n}\n.xfx-stack > li:last-child { margin-bottom: 0; }\n.xfx-stack img { width: 100%; height: 100%; object-fit: cover; display: block; }\n@media (prefers-reduced-motion: reduce) { .xfx-stack > li { position: relative; top: 0; transform: none; filter: none; } }\n\n/* Whole sections: each one holds while the next slides over it; the covered one scales to 0.94, rounds its corners and dims. */\n.xfx-sstack > * { position: sticky; top: 0; min-height: 100cqh; transform-origin: 50% 0; overflow: clip;\n  scale: var(--s, 1); border-radius: var(--r, 0); filter: brightness(var(--b, 1)); }\n@media (prefers-reduced-motion: reduce) { .xfx-sstack > * { position: relative; scale: none; filter: none; border-radius: 0; } }\n","play":"scroll","scroll":true,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: stack scroll. Usage: <ol class="xfx-stack" data-xfx-stack> <li>…</li> … </ol>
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
        const a = card.proRect(), b = next.proRect();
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
    secs.forEach((s) => { if (s.offsetHeight > window.innerHeight) s.style.top = `${window.innerHeight - s.offsetHeight}px`; });
    let frame = 0;
    const update = () => {
      frame = 0;
      secs.forEach((s, i) => {
        const next = secs[i + 1];
        if (!next) return;
        const p = Math.min(1, Math.max(0, 1 - next.proRect().top / window.innerHeight));
        s.style.setProperty('--s', (1 - .06 * p).toFixed(4));
        s.style.setProperty('--r', `${(p * 28).toFixed(1)}px`);
        s.style.setProperty('--b', (1 - .45 * p).toFixed(3));
      });
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    update();
  }
})();

}
}}));