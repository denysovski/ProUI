// ProUI fx: loaders. <span class="xfx-dots" data-order="sweep | spiral | ripple | rain | wave | clock | close | snake" role="status" aria-label="Loading"></span>
//                    <span class="xfx-load" data-kind="ring | bars | bounce | orbit | echo | tile" role="status" aria-label="Loading"></span>
(() => {
  const spiral = [0, 1, 2, 3, 11, 12, 13, 4, 10, 15, 14, 5, 9, 8, 7, 6], rain = [3, 9, 1, 6, 5, 11, 3, 8, 7, 13, 5, 10, 9, 15, 7, 12];
  const order = { sweep: (x, y) => (x + y) / 9, spiral: (x, y) => spiral[y * 4 + x] / 16, ripple: (x, y) => Math.hypot(x - 1.5, y - 1.5) / 4, rain: (x, y) => rain[y * 4 + x] / 16, wave: (x, y) => x / 7 + Math.abs(y - 1.5) / 14, clock: (x, y) => Math.atan2(y - 1.5, x - 1.5) / 6.2832 + .5, close: (x, y) => .6 - Math.hypot(x - 1.5, y - 1.5) / 4, snake: (x, y) => (y * 4 + (y % 2 ? 3 - x : x)) / 16 };
  document.querySelectorAll('.xfx-dots').forEach((el) => { const f = order[el.dataset.order] || order.sweep; for (let k = 0; k < 16; k++) { const i = document.createElement('i'); i.style.setProperty('--d', f(k % 4, k >> 2).toFixed(3)); el.append(i); } });
  const count = { bars: 5, bounce: 3, orbit: 3, echo: 3, tile: 1 }; document.querySelectorAll('.xfx-load').forEach((el) => { if (el.dataset.kind === 'ring') { el.innerHTML = '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12"/><circle cx="14" cy="14" r="12" pathLength="76"/></svg>'; return; } el.innerHTML = Array.from({ length: count[el.dataset.kind] || 3 }, (_, i) => `<i style="--i:${i}"></i>`).join(''); });
})();
