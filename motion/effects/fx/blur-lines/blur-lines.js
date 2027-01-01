// ProUI fx: blur lines. Usage: <h2 data-xfx-lines>Guided by our vision…</h2>, <p data-xfx-blur-in>…</p>
// xfxLines(el) plays it again, xfxLines(el, 'New text') with other words. Words are wrapped once; line numbers are measured after fonts load and again on resize.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('xfx-lines-ready');
  const targets = [...document.querySelectorAll('[data-xfx-lines]')], split = (el, text) => { text = text.trim().replace(/\s+/g, ' '); el.setAttribute('aria-label', text); if (!/^H[1-6]$/.test(el.tagName)) el.setAttribute('role', 'text'); el.textContent = ''; text.split(' ').forEach((w, i, all) => { const s = document.createElement('span'); s.className = 'xfx-word'; s.textContent = w; s.setAttribute('aria-hidden', 'true'); el.append(s, i < all.length - 1 ? ' ' : ''); }); };
  for (const el of targets) split(el, el.textContent);
  window.xfxLines = async (el, text) => { el.classList.remove('is-in'); await new Promise((r) => setTimeout(r, 320)); if (text) split(el, text); measure(); void el.offsetWidth; el.classList.add('is-in'); };
  const measure = () => {
    for (const el of targets) {
      let line = -1, top = null, n = 0;
      for (const w of el.querySelectorAll('.xfx-word')) {
        if (w.offsetTop !== top) { top = w.offsetTop; line += 1; n = 0; }
        w.style.setProperty('--line', line); w.style.setProperty('--n', n++);
      }
    }
  };
  (document.fonts?.ready || Promise.resolve()).then(measure);
  addEventListener('resize', measure);
  document.querySelectorAll('[data-xfx-blur-in]').forEach((el, i) => el.style.setProperty('--i', el.dataset.i ?? i % 4));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('[data-xfx-lines], [data-xfx-blur-in]').forEach((el) => io.observe(el));
})();
