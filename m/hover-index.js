PUI("hover-index",Object.assign({"html":"<section class=\"xfx-hi\" data-xfx-hi><ul class=\"xfx-hi-list\"><li class=\"xfx-hi-row\" data-img=\"img/plate-1.webp\"><a href=\"#\">Hlína <small>Ceramics</small></a></li><li class=\"xfx-hi-row\" data-img=\"img/plate-2.webp\"><a href=\"#\">Nordlys <small>Hotel</small></a></li><li class=\"xfx-hi-row\" data-img=\"img/plate-3.webp\"><a href=\"#\">Ferro <small>Records</small></a></li><li class=\"xfx-hi-row\" data-img=\"img/plate-4.webp\"><a href=\"#\">Mosaic <small>Museum</small></a></li><li class=\"xfx-hi-row\" data-img=\"img/plate-5.webp\"><a href=\"#\">Ostra <small>Bar</small></a></li></ul></section>","css":":host{--font-display:\"Big Shoulders\",var(--font-body)}\n/* ProUI fx: hover index. A lens follows the pointer down a list; rows light up by distance; a fixed card wipes in the photo. */\n.xfx-hi { position: relative; background: var(--ink, #0d0d0d); color: var(--paper, #f2f1ee); padding: clamp(24px, 5cqw, 72px); }\n.xfx-hi-list { list-style: none; margin: 0; padding: 0; }\n.xfx-hi-row a { display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; color: inherit; text-decoration: none; border-top: 1px solid color-mix(in oklab, currentColor 14%, transparent);\n  font: 500 clamp(26px, 4.6cqw, 64px)/1 var(--font-display, system-ui); letter-spacing: -.035em; opacity: var(--o, 1); transition: opacity .12s linear; }\n.xfx-hi-row small { font: 400 13px/1 var(--font-body, system-ui); letter-spacing: 0; align-self: center; opacity: .7; }\n.xfx-hi-card { position: fixed; right: 24px; bottom: 24px; width: min(30cqw, 380px); aspect-ratio: 4 / 5; border-radius: 10px; overflow: hidden; pointer-events: none; opacity: 0; transform: translateY(14px) scale(.96); transition: opacity .45s var(--ease-land, ease-out), transform .7s var(--ease-land, ease-out); z-index: 5; }\n.xfx-hi.is-active .xfx-hi-card { opacity: 1; transform: none; }\n.xfx-hi-card img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; will-change: clip-path, transform; }\n@media (hover: none), (max-width: 760px) { .xfx-hi-card { display: none; } .xfx-hi-row a { --o: 1; } }\n","play":"","scroll":false,"tap":0,"hand":"li:nth-child(1), li:nth-child(3), li:nth-child(5), out","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: hover index. Original ProUI code. Keyboard focus moves the lens like the pointer.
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
      if (card.children.length === 1) return;
      // the new picture always covers the old one, which gives way a little and stays until it is hidden completely
      const under = im.previousElementSibling; im.animate([{ clipPath: dir > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 760, easing: 'cubic-bezier(.3, 0, .1, 1)' }).finished.then(() => { while (im.previousElementSibling) im.previousElementSibling.remove(); }, () => {});
      under.animate([{ transform: 'none' }, { transform: `translateY(${dir * -9}%) scale(1.04)` }], { duration: 760, easing: 'cubic-bezier(.3, 0, .1, 1)', fill: 'forwards' }); im.animate([{ transform: `translateY(${dir * 9}%) scale(1.04)` }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.3, 0, .1, 1)' });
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

}
}}));