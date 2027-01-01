PUI("morph",Object.assign({"html":"<div style=\"padding:24px\"><div class=\"xfx-bf\"><div class=\"bf-tile is-big\" style=\"background-image:url('img/plate-1.webp')\">One</div><div class=\"bf-tile\" style=\"background-image:url('img/plate-2.webp')\">Two</div><div class=\"bf-tile\" style=\"background-image:url('img/plate-3.webp')\">Three</div><div class=\"bf-tile\" style=\"background-image:url('img/plate-12.webp')\">Four</div><div class=\"bf-tile\" style=\"background-image:url('img/plate-5.webp')\">Five</div></div></div>","css":"\n/* ProUI fx: morph. Shared-element transitions without a library: morphing dialog, morphing list, bento focus. */\ndialog.xfx-md { border: 0; padding: 0; background: transparent; max-width: min(720px, calc(100cqw - 32px)); width: 100%; max-height: calc(100cqh - 32px); overflow: visible; }\ndialog.xfx-md::backdrop { background: rgb(0 0 0 / .45);  }\n.xfx-md-sheet { background: var(--surface, #fff); color: var(--text, #111); border-radius: 22px; overflow: auto; max-height: calc(100cqh - 32px); }\n.xfx-ml-row { cursor: pointer; }\n.xfx-ml-row .xfx-ml-detail { display: none; }\n.xfx-ml-row.is-open .xfx-ml-detail { display: block; }\n.xfx-bf { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-flow: dense; grid-auto-rows: clamp(120px, 14cqw, 190px); gap: 10px; }\n.xfx-bf > * { min-width: 0; min-height: 0; box-sizing: border-box; border-radius: 16px; overflow: hidden; cursor: pointer; position: relative; }\n.xfx-bf > .is-big { grid-column: span 2; grid-row: span 2; }\n@container (max-width: 640px) { .xfx-bf { grid-template-columns: repeat(2, minmax(0, 1fr)); } }\n\n.xfx-bf{height:calc(100cqh - 48px);max-height:640px;grid-auto-rows:minmax(0,1fr)!important}.bf-tile{aspect-ratio:auto!important;min-height:0!important}","play":"","scroll":false,"tap":[[".bf-tile:nth-child(2)",".bf-tile:nth-child(5)",".bf-tile:nth-child(3)",".bf-tile:nth-child(1)"],2400],"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: morph. Original ProUI code. FLIP (first, last, invert, play) with the Web Animations API.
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
  // Bento focus: a small tile grows into the large place, the large one goes back into the place that became free.
  document.addEventListener('click', (e) => {
    const tile = e.target.closest('.xfx-bf > *'); if (!tile || tile.classList.contains('is-big')) return;
    const grid = tile.parentElement, big = grid.querySelector('.is-big'), two = big ? [tile, big] : [tile], from = two.map((e) => e.getBoundingClientRect()), k = grid.getBoundingClientRect().width / grid.offsetWidth || 1;
    two.forEach((e) => e.getAnimations().filter((a) => a.id === 'bento').forEach((a) => a.cancel())); // a new press starts from where the tiles are right now
    if (big) { const mark = document.createComment(''); big.before(mark); tile.before(big); mark.replaceWith(tile); big.classList.remove('is-big'); } tile.classList.add('is-big'); if (reduce) return;
    two.forEach((e, i) => { const a = from[i], b = e.getBoundingClientRect(); e.style.zIndex = i ? 1 : 2; // real width and height, so neither the words nor the corners are ever stretched
      e.animate([{ width: `${a.width / k}px`, height: `${a.height / k}px`, transform: `translate(${(a.left - b.left) / k}px, ${(a.top - b.top) / k}px)` }, { width: `${b.width / k}px`, height: `${b.height / k}px`, transform: 'none' }], { duration: 950, delay: i * 50, fill: 'backwards', easing: 'cubic-bezier(.5, 0, .1, 1)', id: 'bento' }).finished.then(() => { e.style.zIndex = ''; }, () => {}); });
  });
})();

}
}}));