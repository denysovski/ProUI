// ProUI fx: 3D tunnel vision. A canvas tunnel of rings that the page flies through as you scroll.
// Usage: <section class="xfx-tunnel" data-xfx-tunnel data-shape="square" data-length="3"><canvas></canvas>
//          <div class="xfx-tunnel-copy"><h2>Real heading</h2></div></section>
// data-shape: "round" or "square". data-length: pinned length in screen heights. Colours from --text and --accent.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const sec of document.querySelectorAll('[data-xfx-tunnel]')) {
    const cv = sec.querySelector('canvas'), cx = cv.getContext('2d');
    const square = sec.dataset.shape === 'square', len = +(sec.dataset.length || 3);
    sec.style.setProperty('--xfx-tunnel-len', len);
    cv.setAttribute('aria-hidden', 'true');
    const css = getComputedStyle(sec), ink = css.getPropertyValue('--text').trim() || '#f2f2f2', acc = css.getPropertyValue('--accent').trim() || '#ff5a1f';
    const N = 28, GAP = 1;      // rings and the depth between them
    let w = 0, h = 0, z = 0, visible = false, frame = 0;
    const size = () => { const dpr = Math.min(devicePixelRatio, 1.5); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const draw = () => {
      frame = 0; cx.clearRect(0, 0, w, h);
      const f = Math.min(w, h) * .9;
      for (let i = N; i >= 0; i--) {
        const d = i * GAP - (z % GAP);                 // depth of this ring in front of the camera
        if (d <= .05) continue;
        const s = f / d, a = Math.max(0, 1 - d / (N * GAP));   // projected size and fog
        const rot = (z * .08 + i * .06);
        cx.save(); cx.translate(w / 2, h / 2); cx.rotate(square ? rot * .3 : 0);
        cx.globalAlpha = a; cx.lineWidth = Math.max(.6, 2.2 / d);
        cx.strokeStyle = (Math.floor(z / GAP) + i) % 7 === 0 ? acc : ink;
        cx.beginPath();
        if (square) cx.rect(-s / 2, -s / 2, s, s); else cx.arc(0, 0, s / 2, 0, Math.PI * 2);
        cx.stroke(); cx.restore();
      }
    };
    const onScroll = () => {
      const r = sec.getBoundingClientRect(), total = r.height - innerHeight;
      const t = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      z = t * N * GAP * .9; if (visible && !frame) frame = requestAnimationFrame(draw);
    };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) onScroll(); }).observe(sec);
    addEventListener('resize', () => { size(); draw(); });
    size(); if (reduce) { z = GAP * 3; draw(); continue; }
    addEventListener('scroll', onScroll, { passive: true }); onScroll(); draw();
  }
})();
