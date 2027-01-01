// ProUI fx: word split. Usage:
// <section class="xfx-wsplit" data-xfx-wsplit><div class="xfx-wsplit-stage"><span class="xfx-wsplit-word">Made</span><div class="xfx-wsplit-media"><img …><p>Optional words that arrive at the end</p></div><span class="xfx-wsplit-word">here</span></div></section>
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const root of document.querySelectorAll('[data-xfx-wsplit]')) { let frame = 0; const [one, two] = root.querySelectorAll('.xfx-wsplit-word'), soft = (t) => t * t * (3 - 2 * t);
    const update = () => { frame = 0; const r = root.getBoundingClientRect(), t = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); root.style.setProperty('--p', soft(Math.min(1, t / .8)).toFixed(4)); root.style.setProperty('--mid', `${(two.offsetWidth - one.offsetWidth) / 2}px`); /* two words of different length: the panel still ends in the middle */ root.style.setProperty('--in', soft(Math.min(1, Math.max(0, (t - .72) / .24))).toFixed(3)); };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true }); update(); }
})();
