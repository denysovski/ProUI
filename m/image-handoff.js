PUI("image-handoff",Object.assign({"html":"<section class=\"xfx-ih\" data-xfx-ih><div class=\"xfx-ih-stage\"><div class=\"xfx-ih-hero\" style=\"display:grid;place-items:center\"><h2 class=\"stmt\">Chrome for ten</h2></div><div class=\"xfx-ih-photo\"><img src=\"img/plate-1.webp\" alt=\"\"></div><div class=\"xfx-ih-next\"><div class=\"xfx-ih-copy\"><h3>The panel lands here.</h3></div><div class=\"xfx-ih-slot\" data-xfx-ih-slot></div><div class=\"xfx-ih-copy right\"><p>In a real slot of the layout.</p></div></div></div></section>","css":":host{--font-display:\"Syne\",var(--font-body)}\n/* ProUI fx: image handoff. A photo card rises under the hero card, fills the frame, then lands in a slot of the next section. */\n.xfx-ih { position: relative; height: var(--len, 320cqh); }\n.xfx-ih-stage { position: sticky; top: 0; height: 100cqh; overflow: hidden; }\n.xfx-ih-hero { position: absolute; inset: var(--gap, 12px); border-radius: var(--r, 24px); overflow: hidden; background: var(--surface, #ddd); }\n.xfx-ih-photo { position: absolute; inset: 0; will-change: clip-path; }\n.xfx-ih-photo img { width: 100%; height: 100%; object-fit: cover; will-change: transform; }\n.xfx-ih-next { position: absolute; inset: 0; display: grid; grid-template-columns: 1fr minmax(0, var(--end, 46%)) 1fr; align-items: center; gap: clamp(16px, 3cqw, 40px); padding: 0 clamp(16px, 4cqw, 56px); pointer-events: none; }\n.xfx-ih-slot { aspect-ratio: 4 / 5; }\n.xfx-ih-copy { opacity: 0; transform: translateY(18px); transition: opacity .5s, transform .7s cubic-bezier(.2,.8,.2,1); pointer-events: auto; }\n.xfx-ih.is-landed .xfx-ih-copy { opacity: 1; transform: none; }\n.xfx-ih-copy.right { text-align: right; }\n@container (max-width: 760px) { .xfx-ih-next { grid-template-columns: 1fr; grid-template-rows: auto 1fr auto; padding-block: 72px; } .xfx-ih-copy.right { text-align: left; } }\n@media (prefers-reduced-motion: reduce) { .xfx-ih { height: auto; } .xfx-ih-stage { position: relative; height: auto; } .xfx-ih-photo { position: relative; clip-path: none !important; } .xfx-ih-copy { opacity: 1; transform: none; } }\n","play":"scroll","scroll":true,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: image handoff. Original ProUI code. Scroll moves only the edges of a rounded window (clip-path);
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
      const r = root.proRect(), t = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const W = stage.clientWidth, H = stage.clientHeight, s = slot.proRect(), st = stage.proRect();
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

}
}}));