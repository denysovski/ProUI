// ProUI fx: morph. Original ProUI code. FLIP (first, last, invert, play) with the Web Animations API.
// window.xfxFlip(elements, change): measures, runs change(), animates every element from its old box to its new one.
// Elements with the same data-flip-id inside a trigger and a dialog travel between them.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = 'cubic-bezier(.3,.9,.2,1)';
  const flip = (els, change, dur = 520) => {
    const first = new Map(els.map((e) => [e, e.getBoundingClientRect()])); change();
    if (reduce) return Promise.resolve();
    return Promise.all(els.map((e) => {
      const a = first.get(e), b = e.getBoundingClientRect(); if (!b.width || !a.width) return;
      return e.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, transformOrigin: '0 0' },
        { transform: 'none', transformOrigin: '0 0' }], { duration: dur, easing: ease }).finished;
    }));
  };
  window.xfxFlip = flip;
  // Morphing dialog: <button data-xfx-md="#d1"><img data-flip-id="img"><h3 data-flip-id="title"></button>
  //                  <dialog id="d1" class="xfx-md"><div class="xfx-md-sheet"><img data-flip-id="img"><h3 data-flip-id="title">…</div></dialog>
  const pairs = (t, d) => [...d.querySelectorAll('[data-flip-id]')].map((el) => [t.querySelector(`[data-flip-id="${el.dataset.flipId}"]`), el]).filter((p) => p[0]);
  const travel = (from, to, dur = 560) => {
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    if (reduce || !a.width || !b.width) return;
    to.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: dur, easing: ease });
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-xfx-md]'); if (!t) return;
    const d = document.querySelector(t.dataset.xfxMd); if (!d) return;
    d.showModal(); const ps = pairs(t, d);
    ps.forEach(([a, b]) => travel(a, b));
    if (!reduce) [...d.querySelectorAll('.xfx-md-sheet > *:not([data-flip-id])')].forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: 160 + i * 40, easing: ease, fill: 'backwards' }));
    if (!reduce) d.querySelector('.xfx-md-sheet').animate([{ clipPath: 'inset(20% 10% round 22px)', opacity: .6 }, { clipPath: 'inset(0 round 22px)', opacity: 1 }], { duration: 480, easing: ease });
    d.addEventListener('close', () => t.focus(), { once: true });
  });
  document.addEventListener('click', (e) => { if (e.target.matches('dialog.xfx-md')) e.target.close(); });     // backdrop click
  // Morphing list: a clicked row grows into a detail panel; its parts travel to their new places.
  document.addEventListener('click', (e) => {
    const row = e.target.closest('.xfx-ml-row'); if (!row || e.target.closest('a,button:not(.xfx-ml-row)')) return;
    const list = row.parentElement, rows = [...list.children], parts = [...rows.flatMap((r) => [...r.querySelectorAll('[data-flip-id]')]), ...rows];
    flip(parts, () => { const open = !row.classList.contains('is-open'); rows.forEach((r) => r.classList.remove('is-open')); row.classList.toggle('is-open', open); row.setAttribute('aria-expanded', String(open)); });
  });
  // Bento focus: clicking a small tile grows it into the big slot; the others re-settle.
  document.addEventListener('click', (e) => {
    const tile = e.target.closest('.xfx-bf > *'); if (!tile || tile.classList.contains('is-big')) return;
    const grid = tile.parentElement, tiles = [...grid.children], big = grid.querySelector('.is-big');
    flip(tiles, () => { big?.classList.remove('is-big'); tile.classList.add('is-big'); if (big) grid.insertBefore(tile, big); else grid.prepend(tile); });
  });
})();
