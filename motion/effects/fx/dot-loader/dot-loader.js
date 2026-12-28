// ProUI fx: dot matrix loaders. <span class="xfx-dots" data-order="sweep | spiral | ripple | rain" role="status" aria-label="Loading"></span>
(() => {
  const spiral = [0, 1, 2, 3, 11, 12, 13, 4, 10, 15, 14, 5, 9, 8, 7, 6], rain = [3, 9, 1, 6, 5, 11, 3, 8, 7, 13, 5, 10, 9, 15, 7, 12];
  const order = { sweep: (x, y) => (x + y) / 7, spiral: (x, y) => spiral[y * 4 + x] / 16, ripple: (x, y) => Math.hypot(x - 1.5, y - 1.5) / 3, rain: (x, y) => rain[y * 4 + x] / 16 };
  document.querySelectorAll('.xfx-dots').forEach((el) => { const f = order[el.dataset.order] || order.sweep; for (let k = 0; k < 16; k++) { const i = document.createElement('i'); i.style.setProperty('--d', f(k % 4, k >> 2).toFixed(3)); el.append(i); } });
})();
