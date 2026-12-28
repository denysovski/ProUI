// ProUI fx: image handoff. Original ProUI code. Scroll moves only the edges of a rounded window (clip-path);
// the photo inside scales on its own so the subject stays in frame. The landing spot is a real empty block
// ([data-xfx-ih-slot]) in the next section's layout, so it adapts to every screen.
// <section class="xfx-ih" data-xfx-ih><div class="xfx-ih-stage"><div class="xfx-ih-hero">…hero…</div>
//   <div class="xfx-ih-photo"><img src="photo.jpg" alt="…"></div>
//   <div class="xfx-ih-next"><div class="xfx-ih-copy">…</div><div class="xfx-ih-slot" data-xfx-ih-slot></div><div class="xfx-ih-copy right">…</div></div></div></section>
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lerp = (a, b, t) => a + (b - a) * t, ease = (t) => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  for (const root of document.querySelectorAll('[data-xfx-ih]')) {
    const stage = root.querySelector('.xfx-ih-stage'), photo = root.querySelector('.xfx-ih-photo'), img = photo.querySelector('img'), slot = root.querySelector('[data-xfx-ih-slot]');
    const gap = parseFloat(getComputedStyle(root).getPropertyValue('--gap')) || 12, R = parseFloat(getComputedStyle(root).getPropertyValue('--r')) || 24;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = root.getBoundingClientRect(), t = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      const W = stage.clientWidth, H = stage.clientHeight, s = slot.getBoundingClientRect(), st = stage.getBoundingClientRect();
      let top, right, bottom, left, rad, zoom;
      if (t < .4) { const k = ease(t / .4); top = lerp(H, gap, k); left = right = bottom = gap; rad = R; zoom = lerp(1.25, 1.06, k); }      // rises, pushing the seam up
      else if (t < .55) { const k = ease((t - .4) / .15); top = left = right = bottom = lerp(gap, 0, k); rad = lerp(R, 0, k); zoom = lerp(1.06, 1, k); } // fills the frame
      else { const k = ease(Math.min(1, (t - .55) / .4)); top = lerp(0, s.top - st.top, k); left = lerp(0, s.left - st.left, k); right = lerp(0, st.right - s.right, k); bottom = lerp(0, st.bottom - s.bottom, k); rad = lerp(0, R * .6, k); zoom = 1; } // lands in the slot
      photo.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${rad}px)`;
      img.style.transform = `scale(${zoom})`;
      root.classList.toggle('is-landed', t > .9);
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', update); update();
  }
})();
