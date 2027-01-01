// ProUI fx: shape stretch. Original ProUI code.
// <div class="xfx-ss" data-xfx-ss style="--count:3"><figure class="xfx-ss-item" data-shape="plus|circle|octagon|diamond|rect" data-img="a.jpg" data-alt="…">
//   <figcaption class="xfx-ss-name">Name</figcaption></figure>…</div>
// Opens when the row is in view (scrolling back closes it, faster). The path is rebuilt every frame of the height change.
(() => {
  const roundPoly = (pts, r) => pts.map((p, i) => {                       // a polygon with rounded corners (quadratic curves)
    const a = pts[(i - 1 + pts.length) % pts.length], b = pts[(i + 1) % pts.length];
    const la = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1, lb = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1, rr = Math.min(r, la / 2, lb / 2);
    const s = [p[0] + (a[0] - p[0]) * rr / la, p[1] + (a[1] - p[1]) * rr / la], e = [p[0] + (b[0] - p[0]) * rr / lb, p[1] + (b[1] - p[1]) * rr / lb];
    return `${i ? 'L' : 'M'}${s[0]},${s[1]} Q${p[0]},${p[1]} ${e[0]},${e[1]}`;
  }).join(' ') + 'Z';
  const shape = (k, w, h, arm) => {
    const r = Math.min(w, h) * .08;
    if (k === 'circle') return roundPoly([[0, 0], [w, 0], [w, h], [0, h]], w / 2);                 // circle → capsule
    if (k === 'rect') return roundPoly([[0, 0], [w, 0], [w, h], [0, h]], r);
    if (k === 'diamond') return roundPoly([[w / 2, 0], [w, Math.min(h / 2, w / 2)], [w, h - Math.min(h / 2, w / 2)], [w / 2, h], [0, h - Math.min(h / 2, w / 2)], [0, Math.min(h / 2, w / 2)]], r);
    if (k === 'octagon') { const c = w * .29; return roundPoly([[c, 0], [w - c, 0], [w, c], [w, h - c], [w - c, h], [c, h], [0, h - c], [0, c]], r); }
    const a = w * arm, x0 = (w - a) / 2, y0 = (w - a) / 2;               // plus: arms slide out into notched ends
    return roundPoly([[x0, 0], [x0 + a, 0], [x0 + a, y0], [w, y0], [w, h - y0], [x0 + a, h - y0], [x0 + a, h], [x0, h], [x0, h - y0], [0, h - y0], [0, y0], [x0, y0]], r * .6);
  };
  let id = 0;
  for (const root of document.querySelectorAll('[data-xfx-ss]')) {
    const items = [...root.querySelectorAll('.xfx-ss-item')], arm = +(root.dataset.arm || .38);
    items.forEach((it) => {
      const cid = `xfx-ss-${id++}`;
      it.insertAdjacentHTML('afterbegin', `<svg aria-hidden="true"><defs><clipPath id="${cid}"><path/></clipPath></defs><g clip-path="url(#${cid})"><rect width="100%" height="100%" fill="var(--surface,#ddd)"/><image href="${it.dataset.img}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"/></g></svg>`);
      if (it.dataset.alt) it.setAttribute('aria-label', it.dataset.alt);
      const path = it.querySelector('path');
      const draw = () => path.setAttribute('d', shape(it.dataset.shape || 'plus', it.clientWidth, it.clientHeight, arm));
      new ResizeObserver(draw).observe(it); draw();
    });
    const stagger = +(root.dataset.stagger || 120);
    new IntersectionObserver(([e]) => items.forEach((it, i) => {
      clearTimeout(it._t);
      it._t = setTimeout(() => { it.classList.toggle('is-closing', !e.isIntersecting); it.classList.toggle('is-open', e.isIntersecting); }, e.isIntersecting ? i * stagger : 0);
    }), { threshold: .5 }).observe(root);
  }
})();
