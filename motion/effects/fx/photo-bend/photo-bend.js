// ProUI fx: bending photo zoom. <button data-xfx-bend aria-label="Open the photo"><img src="small.jpg" data-full="large.jpg" alt="..."></button>
// An SVG clip path bends its long sides while the photo flies to the middle; the bend follows the speed, so it is gone when the photo lands.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, NS = 'http://www.w3.org/2000/svg';
  const ease = (t) => 1 - (1 - t) ** 4, mix = (a, b, t) => a + (b - a) * t;
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-xfx-bend]'); if (b) open(b); });
  function open(btn) {
    const img = btn.querySelector('img'), r = img.getBoundingClientRect(), ratio = img.naturalWidth / img.naturalHeight || r.width / r.height;
    const w = Math.min(innerWidth - 32, (innerHeight - 32) * ratio, 1400), to = { x: (innerWidth - w) / 2, y: (innerHeight - w / ratio) / 2, w, h: w / ratio }, from = { x: r.left, y: r.top, w: r.width, h: r.height };
    const d = Object.assign(document.createElement('dialog'), { className: 'xfx-bend' }), id = 'b' + Math.random().toString(36).slice(2);
    d.setAttribute('aria-label', img.alt || 'Photo');
    d.innerHTML = `<svg aria-hidden="true"><defs><clipPath id="${id}"><path/></clipPath></defs><image preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/></svg><button type="button" aria-label="Close">✕</button>`;
    document.body.append(d); d.showModal(); btn.style.visibility = 'hidden';
    const path = d.querySelector('path'), pic = d.querySelector('image'); pic.setAttribute('href', img.dataset.full || img.currentSrc || img.src);
    const paint = (t, bend) => {
      const x = mix(from.x, to.x, t), y = mix(from.y, to.y, t), W = mix(from.w, to.w, t), H = mix(from.h, to.h, t), c = 16, k = bend * Math.min(46, H * 0.12);
      path.setAttribute('d', `M${x + c} ${y}Q${x + W / 2} ${y + k} ${x + W - c} ${y}Q${x + W} ${y} ${x + W} ${y + c}L${x + W} ${y + H - c}Q${x + W} ${y + H} ${x + W - c} ${y + H}Q${x + W / 2} ${y + H + k} ${x + c} ${y + H}Q${x} ${y + H} ${x} ${y + H - c}L${x} ${y + c}Q${x} ${y} ${x + c} ${y}Z`);
      for (const [n, v] of [['x', x], ['y', y - Math.max(0, -k)], ['width', W], ['height', H + Math.abs(k)]]) pic.setAttribute(n, v);
      d.style.setProperty('--o', t);
    };
    const run = (dir, ms, done) => { const t0 = performance.now(); if (calm) { paint(dir > 0 ? 1 : 0, 0); return done?.(); } const step = (now) => { const p = Math.min(1, (now - t0) / ms), q = ease(p); paint(dir > 0 ? q : 1 - q, Math.sin(Math.PI * q) * dir); p < 1 ? requestAnimationFrame(step) : done?.(); }; step(t0); };
    let closing = false; const close = () => { if (closing) return; closing = true; run(-1, 380, () => { d.close(); d.remove(); btn.style.visibility = ''; btn.focus({ preventScroll: true }); }); };
    d.addEventListener('click', close); d.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    run(1, 620);
  }
})();
