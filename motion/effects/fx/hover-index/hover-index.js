// ProUI fx: hover index. Original ProUI code. Keyboard focus moves the lens like the pointer.
// <section class="xfx-hi" data-xfx-hi data-range="2" data-dim="0.2"><ul class="xfx-hi-list">
//   <li class="xfx-hi-row" data-img="a.jpg"><a href="/work/a">Project <small>Branding, 2026</small></a></li>…</ul></section>
(() => {
  if (matchMedia('(hover: none)').matches) return;
  for (const root of document.querySelectorAll('[data-xfx-hi]')) {
    const rows = [...root.querySelectorAll('.xfx-hi-row')], range = +(root.dataset.range || 2), dim = +(root.dataset.dim || .2), follow = +(root.dataset.follow || .18);
    const card = Object.assign(document.createElement('div'), { className: 'xfx-hi-card' }); card.setAttribute('aria-hidden', 'true'); root.append(card);
    let target = -1, lens = -1, shown = -1, frame = 0, inside = false;
    const show = (i, dir) => {
      if (i === shown || !rows[i]) return; shown = i;
      const im = Object.assign(new Image(), { src: rows[i].dataset.img, alt: '' }); card.append(im);
      im.animate([{ clipPath: dir > 0 ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], { duration: 520, easing: 'cubic-bezier(.7,0,.2,1)' })
        .finished.then(() => { while (card.children.length > 1) card.firstChild.remove(); });
    };
    const tick = () => {
      lens += (target - lens) * follow;
      rows.forEach((r, i) => r.firstElementChild.style.setProperty('--o', (dim + (1 - dim) * Math.max(0, 1 - Math.abs(i - lens) / range)).toFixed(3)));
      const i = Math.round(lens); if (i !== shown) show(i, i > shown ? 1 : -1);
      frame = inside && Math.abs(target - lens) > .002 ? requestAnimationFrame(tick) : 0;
    };
    const aim = (v) => { if (lens < 0) lens = v; target = v; root.classList.add('is-active'); inside = true; if (!frame) frame = requestAnimationFrame(tick); };
    root.addEventListener('pointermove', (e) => {
      const a = rows[0].getBoundingClientRect(), b = rows[rows.length - 1].getBoundingClientRect();
      aim(Math.max(0, Math.min(rows.length - 1, (e.clientY - a.top) / ((b.bottom - a.top) / rows.length) - .5)));
    });
    root.addEventListener('pointerleave', () => { inside = false; root.classList.remove('is-active'); rows.forEach((r) => r.firstElementChild.style.removeProperty('--o')); });
    rows.forEach((r, i) => r.addEventListener('focusin', () => aim(i)));
    root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) root.dispatchEvent(new Event('pointerleave')); });
  }
})();
