// ProUI fx: gravity dissolve. When a photo is deleted it breaks into grains that fall faster and faster. Draw time under a second, then it is gone.
// await xfxDissolve(el)  → resolves when the element is empty; remove it (and offer Undo) afterwards. The picture must be same-origin or CORS-enabled.
window.xfxDissolve = async (el, { size = 5, ms = 900 } = {}) => {
  const img = el.matches('img') ? el : el.querySelector('img'), r = img.getBoundingClientRect();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !r.width) { el.style.opacity = 0; return; }
  const c = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio), W = r.width, H = r.height, drop = Math.min(420, innerHeight - r.top), pad = 40;
  c.width = (W + pad * 2) * dpr; c.height = (H + drop) * dpr; c.style.cssText = `position:fixed;left:${r.left - pad}px;top:${r.top}px;width:${W + pad * 2}px;height:${H + drop}px;pointer-events:none;z-index:95`;
  const src = document.createElement('canvas'); src.width = W; src.height = H; const s = src.getContext('2d'), k = Math.max(W / img.naturalWidth, H / img.naturalHeight); s.drawImage(img, (W - img.naturalWidth * k) / 2, (H - img.naturalHeight * k) / 2, img.naturalWidth * k, img.naturalHeight * k);
  let px; try { px = s.getImageData(0, 0, W, H).data; } catch { el.style.opacity = 0; return; }
  const bits = []; for (let y = 0; y < H; y += size) for (let x = 0; x < W; x += size) { const i = ((y | 0) * (W | 0) + (x | 0)) * 4; if (px[i + 3] > 20) bits.push([x + pad, y, `rgb(${px[i]},${px[i + 1]},${px[i + 2]})`, (1 - y / H) * 0.28 + Math.random() * 0.22, (Math.random() - 0.5) * 60, 0.7 + Math.random() * 0.6]); }
  document.body.append(c); el.style.visibility = 'hidden'; const g = c.getContext('2d'); g.scale(dpr, dpr);
  await new Promise((done) => { const t0 = performance.now(); const step = (now) => { const p = (now - t0) / ms; g.clearRect(0, 0, W + pad * 2, H + drop); for (const [x, y, col, wait, vx, m] of bits) { const t = Math.max(0, p - wait); if (t > 0.6) continue; g.globalAlpha = 1 - t / 0.6; g.fillStyle = col; g.fillRect(x + vx * t, y + t * t * 1500 * m, size, size); } p < 1.1 ? requestAnimationFrame(step) : done(); }; requestAnimationFrame(step); });
  c.remove();
};
