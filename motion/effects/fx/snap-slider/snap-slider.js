// ProUI fx: magnetic slider. <label class="xfx-snap"><input type="range" min="1" max="5" step="1" value="3" aria-label="Rooms"></label>
// While dragging, the knob follows the finger exactly; on release it glides to the closest whole step. Arrow keys work because it is a real input.
document.querySelectorAll('.xfx-snap').forEach((box) => {
  const inp = box.querySelector('input'), min = +inp.min || 0, max = +inp.max || 100, step = +inp.step || 1, n = Math.round((max - min) / step), bar = document.createElement('b');
  box.append(bar); for (let k = 0; k <= n && n <= 12; k++) { const dot = document.createElement('i'); dot.style.left = `calc(var(--h) / 2 + (100% - var(--h)) * ${k / n})`; box.append(dot); }
  const show = (p, glide) => { box.toggleAttribute('data-glide', !!glide); box.style.setProperty('--p', p); }, real = () => (inp.value - min) / (max - min);
  const at = (e) => { const r = box.getBoundingClientRect(), h = r.height; return Math.min(1, Math.max(0, (e.clientX - r.left - h / 2) / (r.width - h))); };
  let drag = false;
  const set = (p) => { const v = min + Math.round((p * (max - min)) / step) * step; if (+inp.value !== v) { inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); } };
  inp.addEventListener('pointerdown', (e) => { e.preventDefault(); inp.focus({ preventScroll: true }); drag = true; inp.setPointerCapture(e.pointerId); show(at(e), true); set(at(e)); });
  inp.addEventListener('pointermove', (e) => { if (drag) { show(at(e)); set(at(e)); } });
  const end = () => { if (drag) { drag = false; show(real(), true); inp.dispatchEvent(new Event('change', { bubbles: true })); } }; inp.addEventListener('pointerup', end); inp.addEventListener('pointercancel', end);
  inp.addEventListener('input', () => { if (!drag) show(real(), true); }); show(real());
});
