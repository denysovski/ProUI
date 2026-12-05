// ProUI fx: linked panels. Original ProUI code. One goo-filtered layer draws the cards and the necks between them.
// <div class="xfx-lp" data-xfx-lp data-snap="70"><article class="xfx-lp-panel" tabindex="0"><h3>…</h3><p>…</p></article>…</div>
(() => {
  if (!document.getElementById('xfx-goo')) document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="xfx-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"/></filter></svg>');
  for (const root of document.querySelectorAll('[data-xfx-lp]')) {
    const panels = [...root.querySelectorAll('.xfx-lp-panel')], snap = +(root.dataset.snap || 70);
    const goo = Object.assign(document.createElement('div'), { className: 'xfx-lp-goo' }); root.prepend(goo);
    const shapes = panels.map(() => goo.appendChild(document.createElement('i'))), necks = panels.slice(1).map(() => goo.appendChild(document.createElement('b')));
    const off = panels.map(() => 0);
    const layout = () => panels.forEach((p, i) => {
      shapes[i].style.top = p.offsetTop + 40 + 'px'; shapes[i].style.height = p.offsetHeight + 'px';
      shapes[i].style.transform = p.style.transform = `translateY(${off[i]}px)`;
      if (i) { const a = panels[i - 1], top = a.offsetTop + a.offsetHeight + 40 - 10 + off[i - 1], bot = p.offsetTop + 40 + 10 + off[i];
        necks[i - 1].style.top = top + 'px'; necks[i - 1].style.height = Math.max(0, bot - top) + 'px'; necks[i - 1].style.width = `calc(var(--neck, 46%) * ${Math.max(.25, 1 - Math.max(0, bot - top - 40) / 160)})`; }
    });
    const hover = (k) => { panels.forEach((_, i) => (off[i] = k < 0 ? 0 : i < k ? -10 : i > k ? 10 : 0)); layout(); };
    panels.forEach((p, k) => {
      p.addEventListener('pointerenter', () => hover(k)); p.addEventListener('focus', () => hover(k));
      let start = null;
      p.addEventListener('pointerdown', (e) => { start = e.clientY; p.setPointerCapture(e.pointerId); });
      p.addEventListener('pointermove', (e) => {
        if (start === null) return; const d = e.clientY - start, pull = Math.sign(d) * Math.pow(Math.abs(d), .8);  // resistance
        off[k] = pull; layout();
        const n = d > 0 ? necks[k] : necks[k - 1]; if (n) n.classList.toggle('is-snapped', Math.abs(d) > snap);
      });
      p.addEventListener('pointerup', () => { start = null; off[k] = 0; layout(); setTimeout(() => necks.forEach((n) => n.classList.remove('is-snapped')), 420); });
    });
    root.addEventListener('pointerleave', () => hover(-1));
    new ResizeObserver(layout).observe(root); layout();
  }
})();
