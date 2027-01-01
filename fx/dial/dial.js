// ProUI fx: dial (year dial and portrait ring). Original ProUI code.
// <section class="xfx-dl" data-xfx-dl data-mode="year|portrait"><div class="xfx-dl-stage"><div class="xfx-dl-name" aria-live="polite"></div>
//   <ul class="xfx-dl-ring"><li class="xfx-dl-item" data-name="January" data-bg="bg1.jpg"><div><img src="1.jpg" alt="…"><span>Jan</span></div></li>…</ul></div></section>
// Scroll steps one item at a time (snap); the ring lands with an elastic overshoot. Click an item to jump to it.
(() => {
  for (const root of document.querySelectorAll('[data-xfx-dl]')) {
    const ring = root.querySelector('.xfx-dl-ring'), items = [...ring.children], n = items.length, mode = root.dataset.mode || 'year';
    const name = root.querySelector('.xfx-dl-name'), stage = root.querySelector('.xfx-dl-stage');
    const bg = Object.assign(document.createElement('div'), { className: 'xfx-dl-bg' }); stage.prepend(bg);
    root.style.setProperty('--steps', n);
    const home = mode === 'year' ? Math.PI : -Math.PI / 2;                      // active slot: left or top
    const place = () => {
      const R = ring.clientWidth / 2 - 90;
      items.forEach((it, i) => { const a = (i / n) * Math.PI * 2; it.firstElementChild.style.left = `${Math.cos(a) * R}px`; it.firstElementChild.style.top = `${Math.sin(a) * R}px`; it.firstElementChild.style.rotate = '0deg'; });
      ring.querySelectorAll('.xfx-dl-tick').forEach((t) => t.remove());
      if (mode === 'year') for (let i = 0; i < n; i++) { const a = ((i + .5) / n) * Math.PI * 2, t = document.createElement('i'); t.className = 'xfx-dl-tick'; t.style.transform = `rotate(${a}rad) translateX(${R + 70}px) rotate(90deg)`; ring.append(t); }
    };
    let cur = -1;
    const set = (k) => {
      if (k === cur) return; cur = k;
      const rot = home - (k / n) * Math.PI * 2; ring.style.transform = `rotate(${rot}rad)`;
      items.forEach((it, i) => {
        const d = Math.min(Math.abs(i - k), n - Math.abs(i - k));
        it.classList.toggle('is-active', i === k); it.firstElementChild.style.setProperty('--o', i === k ? 1 : Math.max(.12, 1 - d * .28));
        it.firstElementChild.style.rotate = `${-rot}rad`;                        // labels and photos stay upright
      });
      if (name) name.textContent = items[k].dataset.name || '';
      if (items[k].dataset.bg) { const im = new Image(); im.alt = ''; im.src = items[k].dataset.bg; bg.replaceChildren(im); }
    };
    let frame = 0;
    const update = () => { frame = 0; const r = root.getBoundingClientRect(), t = Math.min(.999, Math.max(0, -r.top / (r.height - innerHeight))); set(Math.floor(t * n)); };
    items.forEach((it, i) => { it.tabIndex = 0; it.addEventListener('click', () => { const r = root.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (i + .5) / n * (r.height - innerHeight), behavior: 'smooth' }); }); it.addEventListener('keydown', (e) => e.key === 'Enter' && it.click()); });
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', () => { place(); const c = cur; cur = -1; set(Math.max(0, c)); });
    place(); update();
  }
})();
