/* Shared by all ProUI landing templates. No library.
   data-lines        a headline whose lines rise out of a mask, one after another
   data-in           a block that rises and fades in once ("scale", "blur", "left", "right" for another way in)
   data-group="70"   children with data-in follow each other, 70 ms apart
   data-drift=".12"  moves slower than the page (parallax); negative = faster
   data-pin          a tall section with a sticky child; gets --p from 0 to 1 and data-step on the way through
   data-head         a header that steps aside on the way down and gets .is-on after the first screen
   data-menu         opens <dialog class="sheet" id="menu">; every link in it closes it */
(() => {
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches; root.classList.add('js');
  const seen = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add('seen'); seen.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px', threshold: .01 });
  for (const g of document.querySelectorAll('[data-group]')) [...g.querySelectorAll('[data-in]')].forEach((x, i) => x.style.setProperty('--d', `${i * +g.dataset.group}ms`));
  document.querySelectorAll('[data-in]').forEach((x) => seen.observe(x));
  const cut = (h) => { // every word is wrapped once; words on the same line share a delay
    if (!h.words) { const walk = (n) => { for (const c of [...n.childNodes]) if (c.nodeType === 3) { const f = document.createDocumentFragment(); for (const t of c.data.split(/(\s+)/)) if (!t.trim()) f.append(t ? ' ' : ''); else { const a = document.createElement('span'), b = document.createElement('span'); a.className = 'ln'; b.className = 'wd'; b.textContent = t; a.append(b); f.append(a); } c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c); }; walk(h); h.words = [...h.querySelectorAll('.ln')]; }
    let top = null, line = -1; for (const w of h.words) { if (top === null || w.offsetTop > top + 4) { line++; top = w.offsetTop; } w.firstChild.style.setProperty('--d', `${line * 90 + (+h.dataset.lines || 0)}ms`); } h.classList.add('cut'); };
  const heads = [...document.querySelectorAll('[data-lines]')], go = () => heads.forEach((h) => { cut(h); seen.observe(h); }); Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1200))]).then(go);
  const drift = [...document.querySelectorAll('[data-drift]')], pins = [...document.querySelectorAll('[data-pin]')], head = document.querySelector('[data-head]'); let y0 = scrollY, due = false;
  const move = () => { due = false; const y = scrollY, H = innerHeight;
    if (head) { head.classList.toggle('is-on', y > H * .12); if (Math.abs(y - y0) > 6) { head.classList.toggle('is-away', y > y0 && y > H * .6 && !head.contains(document.activeElement)); y0 = y; } }
    if (!still) for (const x of drift) { const r = (x.parentElement || x).getBoundingClientRect(); if (r.bottom > -200 && r.top < H + 200) x.style.translate = `0 ${((r.top + r.height / 2 - H / 2) * -x.dataset.drift).toFixed(1)}px`; }
    for (const s of pins) { const r = s.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - H))), n = +s.dataset.pin || 1, k = Math.min(n - 1, Math.floor(p * n)); s.style.setProperty('--p', p.toFixed(4)); if (s.dataset.step !== String(k)) { s.dataset.step = k; s.querySelectorAll('[data-at]').forEach((x) => { const on = +x.dataset.at === k; x.classList.toggle('now', on); x.classList.toggle('past', +x.dataset.at < k); }); } } };
  const ask = () => { if (!due) { due = true; requestAnimationFrame(move); } }; addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); move();
  const menu = document.getElementById('menu'); document.querySelectorAll('[data-menu]').forEach((b) => b.addEventListener('click', () => { menu.showModal(); b.setAttribute('aria-expanded', 'true'); })); menu?.addEventListener('close', () => document.querySelector('[data-menu]')?.setAttribute('aria-expanded', 'false')); menu?.addEventListener('click', (e) => { if (e.target.closest('a, .x')) menu.close(); });
  document.querySelectorAll('.qa').forEach((q) => q.addEventListener('toggle', (e) => { if (e.target.open) q.querySelectorAll('details[open]').forEach((d) => { if (d !== e.target) d.open = false; }); }, true));
})();
