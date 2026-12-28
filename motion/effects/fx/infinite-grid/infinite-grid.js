// ProUI fx: infinite draggable grid. Original ProUI code.
// <div class="xfx-ig" data-xfx-ig data-cols="5" tabindex="0" aria-label="Gallery, drag or use arrow keys">
//   <a class="xfx-ig-tile" href="/p/1"><img src="1.jpg" alt="…"></a>… (at least cols × 3 tiles)</div>
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const root of document.querySelectorAll('[data-xfx-ig]')) {
    const tiles = [...root.querySelectorAll('.xfx-ig-tile')], cols = +(root.dataset.cols || 5), rows = Math.ceil(tiles.length / cols), gap = 18;
    let x = 0, y = 0, vx = 0, vy = 0, drag = null, frame = 0, moved = 0;
    const size = () => { const r = tiles[0].getBoundingClientRect(); return [r.width + gap, r.height + gap]; };
    const render = () => {
      const [cw, ch] = size(), W = cols * cw, H = rows * ch;
      tiles.forEach((t, i) => {
        const c = i % cols, r = Math.floor(i / cols), stagger = (c % 2) * ch * .4;
        let px = ((c * cw + x) % W + W) % W - cw, py = ((r * ch + stagger + y) % H + H) % H - ch;
        t.style.transform = `translate(${px}px, ${py}px)`;
      });
    };
    const loop = () => {
      if (!drag) { x += vx; y += vy; vx *= .94; vy *= .94; }
      render();
      frame = drag || Math.abs(vx) + Math.abs(vy) > .05 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!frame) frame = requestAnimationFrame(loop); };
    root.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; moved = 0; vx = vy = 0; root.setPointerCapture(e.pointerId); root.classList.add('is-dragging'); kick(); });
    root.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; x += dx; y += dy; vx = dx; vy = dy; moved += Math.abs(dx) + Math.abs(dy); drag = { x: e.clientX, y: e.clientY }; });
    const end = () => { drag = null; root.classList.remove('is-dragging'); if (reduce) vx = vy = 0; kick(); };
    root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);
    root.addEventListener('click', (e) => { if (moved > 6) e.preventDefault(); }, true);            // a drag is not a click
    // Only sideways wheel (trackpads, shift+wheel) pans; vertical wheel keeps scrolling the page.
    root.addEventListener('wheel', (e) => { const dx = e.deltaX || (e.shiftKey ? e.deltaY : 0); if (!dx) return; e.preventDefault(); x -= dx; render(); }, { passive: false });
    root.addEventListener('keydown', (e) => { const k = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!k) return; e.preventDefault(); vx = k[0] * 14; vy = k[1] * 14; kick(); });
    root.addEventListener('focusin', (e) => {                                                     // bring a focused tile into view
      const t = e.target.closest('.xfx-ig-tile'); if (!t) return; const r = t.getBoundingClientRect(), R = root.getBoundingClientRect();
      x += R.left + R.width / 2 - (r.left + r.width / 2); y += R.top + R.height / 2 - (r.top + r.height / 2); render();
    });
    addEventListener('resize', render); render();
  }
})();
