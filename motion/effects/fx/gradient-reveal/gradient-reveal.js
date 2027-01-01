// ProUI fx: gradient reveal. Original ProUI code, plain 2D canvas.
// <section class="xfx-gr" data-xfx-gr data-from="#f2f1ea" data-mid="#9fd48a" data-core="#0f2a1d" data-bands="9" data-lean="1">
//   <canvas aria-hidden="true"></canvas><div class="xfx-gr-after"><h2>Next section</h2></div></section>
// Every band is the same hill drawn smaller, so bands are thick at the peak and tight at the base.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  for (const root of document.querySelectorAll('[data-xfx-gr]')) {
    const cv = root.querySelector('canvas'), cx = cv.getContext('2d');
    const from = hex(root.dataset.from || '#f2f1ea'), mid = hex(root.dataset.mid || '#9fd48a'), core = hex(root.dataset.core || '#0f2a1d');
    const bands = +(root.dataset.bands || 9), leanOn = root.dataset.lean !== '0';
    let w, h, lean = 0, leanT = 0, frame = 0, visible = false;
    const size = () => { const d = .4; /* it is blurred, so fewer points look the same and cost a sixth */ w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; cx.setTransform(d, 0, 0, d, 0, 0); };
    const hill = (cxp, base, height, width, flat) => {      // a smooth hill: a cosine bump with flattened shoulders
      cx.beginPath(); cx.moveTo(0, h + 2);
      for (let x = 0; x <= w; x += 8) { const u = (x - cxp) / width; const y = Math.abs(u) >= 1 ? 0 : Math.pow((Math.cos(u * Math.PI) + 1) / 2, 1 - flat * .8); cx.lineTo(x, base - y * height); }
      cx.lineTo(w, h + 2); cx.closePath(); cx.fill();
    };
    const draw = () => {
      frame = 0; lean += (leanT - lean) * .08;
      const r = root.getBoundingClientRect(), t = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      const p = Math.min(1, t / .8), grow = p * p * (3 - 2 * p);
      cx.clearRect(0, 0, w, h);
      const peakX = w / 2 + lean * w * .08 * (1 - grow), height = h * (.25 + grow * 2.2), width = w * (.45 + grow * 1.4);
      cx.filter = `blur(${(4 + grow * 30) * .4}px)`;
      for (let b = 0; b < bands; b++) {
        const k = b / (bands - 1), col = k < .5 ? mix(from, mid, k * 2) : mix(mid, core, (k - .5) * 2);
        cx.fillStyle = `rgb(${col})`; const s = 1 - k * .82;
        hill(peakX, h + 10, height * s, width * (0.55 + s * .45), grow);
      }
      cx.filter = 'none';
      root.classList.toggle('is-full', t > .82);
      if (visible && Math.abs(leanT - lean) > .001) frame = requestAnimationFrame(draw);
    };
    const kick = () => { if (visible && !frame) frame = requestAnimationFrame(draw); };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(root);
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', () => { size(); kick(); });
    if (leanOn) root.addEventListener('pointermove', (e) => { leanT = (e.clientX / innerWidth - .5) * 2; kick(); });
    size(); draw();
  }
})();
