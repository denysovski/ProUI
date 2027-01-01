// ProUI fx: filling accordion. Original ProUI code, one small canvas per open answer, no library. Real buttons with aria-expanded and regions.
// <div class="xfx-ga" data-xfx-ga><div class="xfx-ga-item"><button class="xfx-ga-q"><span>Question?</span><span>+</span></button><div class="xfx-ga-a"><div><p>Answer.</p></div></div></div>…</div>
// Colours: data-water="#1667ff #0b3fae" on the .xfx-ga. The water comes in from the right without a visible source, levels out and goes on moving by itself, a little more under the pointer. It rests when it is closed or off the screen.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, soft = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  document.querySelectorAll('[data-xfx-ga]').forEach((root) => { const [top, deep] = (root.dataset.water || '#1f6dff #0b3fae').split(' ');
    root.querySelectorAll('.xfx-ga-item').forEach((item, k) => {
      const q = item.querySelector('.xfx-ga-q'), a = item.querySelector('.xfx-ga-a'), text = a.firstElementChild, cv = document.createElement('canvas'), g = cv.getContext('2d'); a.prepend(cv); cv.setAttribute('aria-hidden', 'true'); a.id ||= `ga-${k}-${Math.random().toString(36).slice(2, 6)}`; q.setAttribute('aria-controls', a.id); q.setAttribute('aria-expanded', 'false'); a.setAttribute('role', 'region'); text.inert = true;
      let W = 0, H = 0, D = 1, open = false, over = false, seen = true, fill = 0, t = 0, swell = 0, raf = 0, last = 0;
      const size = () => { W = a.clientWidth; H = text.offsetHeight; D = Math.min(2, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D; };
      // fill runs from 0 to 1.6: the right side starts first, the left one follows 0.6 later
      const line = (x, back) => { const u = 1 - x / W, up = soft((fill - u * .6) / 1), wave = (Math.sin(x * .017 + t * 1.25 + back * 2) + .55 * Math.sin(x * .031 - t * 1.7 + back)) * swell; return H - (H - 13) * up + wave * Math.min(1, up * 3) - back * 5 * up; };
      const draw = () => { g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); if (fill <= 0) return; for (const back of [1, 0]) { g.beginPath(); g.moveTo(0, H + 2); for (let x = 0; x <= W + 6; x += 6) g.lineTo(x, line(x, back)); g.lineTo(W + 6, H + 2); g.closePath(); if (back) { g.globalAlpha = .38; g.fillStyle = top; } else { const c = g.createLinearGradient(0, 0, 0, H); c.addColorStop(0, top); c.addColorStop(1, deep); g.globalAlpha = 1; g.fillStyle = c; } g.fill(); } g.globalAlpha = 1; };
      const loop = (n) => { const dt = Math.min(.04, last ? (n - last) / 1000 : .016); last = n; t += dt; fill = open ? Math.min(1.6, fill + dt / 1.05) : Math.max(0, fill - dt / .3); const goal = fill < 1.6 && open ? 5 : over ? 3.6 : 2; swell += (goal - swell) * (1 - Math.exp(-dt * 2.2)); item.classList.toggle('is-wet', open && fill > .95); draw(); raf = (open && seen) || fill > 0 && !open ? requestAnimationFrame(loop) : 0; if (!raf) last = 0; }, wake = () => { if (!raf && !still) raf = requestAnimationFrame(loop); };
      q.addEventListener('click', () => { open = !open; item.classList.toggle('is-open', open); q.setAttribute('aria-expanded', open); text.inert = !open; size(); a.style.height = open ? `${H}px` : '0px'; if (still) { fill = open ? 1.6 : 0; item.classList.toggle('is-wet', open); draw(); } wake(); });
      item.addEventListener('pointerenter', () => { over = true; }); item.addEventListener('pointerleave', () => { over = false; }); new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && open) wake(); }).observe(item);
      new ResizeObserver(() => { if (!open || text.offsetHeight === H && a.clientWidth === W) return; size(); a.style.height = `${H}px`; draw(); }).observe(text);
    }); });
})();
