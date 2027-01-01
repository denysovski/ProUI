// ProUI fx: orbit gallery. Original ProUI code.
// <section class="xfx-og" data-xfx-og data-turns="0.75" data-flex="1"><div class="xfx-og-stage"><h2 class="xfx-og-title">Selected work</h2>
//   <a class="xfx-og-item" href="/p/1"><img src="1.jpg" alt="…"></a>…</div></section>
// Scroll turns the ring; drag adds to it and keeps momentum. Fast turns stretch the shapes, the photos counter-stretch.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const root of document.querySelectorAll('[data-xfx-og]')) {
    const stage = root.querySelector('.xfx-og-stage'), items = [...root.querySelectorAll('.xfx-og-item')], n = items.length;
    const turns = +(root.dataset.turns || .75), flex = reduce ? 0 : +(root.dataset.flex ?? 1);
    items.forEach((it, i) => it.style.setProperty('--round', `${32 + ((i * 37) % 18)}% ${40 + ((i * 53) % 16)}% ${36 + ((i * 29) % 20)}% ${42 + ((i * 17) % 14)}%`)); // fixed irregularity
    let drag = 0, vel = 0, last = 0, stretch = 0, down = null, frame = 0;
    const radius = () => { const w = stage.clientWidth, h = stage.clientHeight; return Math.max(Math.min(w, h) * .38, w < 640 ? w * .55 : 0); };
    const angle = () => { const r = root.getBoundingClientRect(), t = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); return t * turns * Math.PI * 2 + drag; };
    const tick = () => {
      const a = angle(), speed = a - last; last = a;
      if (!down) { drag += vel; vel *= .95; }
      stretch += (Math.min(.35, Math.abs(speed) * 6 * flex) - stretch) * .18;           // spring toward speed-based stretch
      const R = radius();
      items.forEach((it, i) => {
        const t = a + (i / n) * Math.PI * 2, x = Math.cos(t) * R, y = Math.sin(t) * R * .62, tan = t + Math.PI / 2;
        it.style.transform = `translate(${x}px, ${y}px) rotate(${tan}rad) scale(${1 + stretch}, ${1 - stretch * .5}) rotate(${-tan}rad)`;
        it.firstElementChild.style.transform = `rotate(${tan}rad) scale(${1 / (1 + stretch)}, ${1 / (1 - stretch * .5)}) rotate(${-tan}rad)`;
      });
      frame = requestAnimationFrame(tick);
    };
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !frame) frame = requestAnimationFrame(tick); else if (!e.isIntersecting) { cancelAnimationFrame(frame); frame = 0; } }).observe(stage);
    if (root.dataset.drag === 'false') continue;
    stage.addEventListener('pointerdown', (e) => { down = { x: e.clientX }; vel = 0; });
    addEventListener('pointermove', (e) => { if (!down) return; const d = (e.clientX - down.x) / 300; drag += d; vel = d; down.x = e.clientX; });
    addEventListener('pointerup', () => (down = null));
    stage.addEventListener('click', (e) => { if (Math.abs(vel) > .01) e.preventDefault(); }, true);
  }
})();
