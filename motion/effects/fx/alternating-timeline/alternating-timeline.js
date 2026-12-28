// ProUI fx: alternating timeline. Original ProUI code.
// <ol class="xfx-at" data-xfx-at data-draw="0.6"><li class="xfx-at-item"><div class="xfx-at-text"><h3>2019</h3><p>…</p></div>
//   <figure class="xfx-at-media"><img src="…" alt="…"></figure></li>…</ol>
// data-draw: where on the screen the line head sits (0 top, 1 bottom).
(() => {
  for (const root of document.querySelectorAll('[data-xfx-at]')) {
    const items = [...root.querySelectorAll('.xfx-at-item')], draw = +(root.dataset.draw || .6);
    const head = Object.assign(document.createElement('span'), { className: 'xfx-at-head' }); root.prepend(head);
    items.forEach((it) => it.append(Object.assign(document.createElement('span'), { className: 'xfx-at-dot' })));
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = root.getBoundingClientRect(), y = innerHeight * draw - r.top;            // line head inside the list
      root.style.setProperty('--p', Math.max(0, Math.min(1, y / r.height)).toFixed(4));
      for (const it of items) {
        const c = it.offsetTop + it.offsetHeight / 2, on = y >= c - it.offsetHeight * .25;
        // on phones wait until the whole photo is on screen
        const m = it.querySelector('.xfx-at-media'), full = !m || innerWidth > 760 || m.getBoundingClientRect().bottom < innerHeight;
        if (on && full && !it.classList.contains('is-on')) it.classList.remove('is-back'), it.classList.add('is-on');
        if (!on && it.classList.contains('is-on')) it.classList.add('is-back'), it.classList.remove('is-on');
      }
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', update); update();
  }
})();
