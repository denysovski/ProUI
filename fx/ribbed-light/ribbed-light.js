// ProUI fx: ribbed light. No library, no WebGL, no endless loop.
// <canvas class="xfx-light" data-xfx-light="arc" data-stops="#060709 #0A2A78 #1667FF #A5CCFF #F1F4F8" aria-hidden="true"></canvas>
//   data-xfx-light  arc, wave, crown, horizon, rise, rings      data-ribs  how many, otherwise by the width
//   data-down       -.5 to .5, moves the light down the picture
//   data-dim        0 to 1, how bright it may get (text on it: .5 or less)      data-rise  it rises once when it is first seen
// xfxLight(canvas, { shape: 'wave' }) draws it again with something changed.
(() => {
  const gauss = (d, s) => Math.exp(-(d / s) * (d / s)), AT = [0, .26, .56, .84, 1], still = matchMedia('(prefers-reduced-motion: reduce)');
  const SHAPES = {
    arc: (x, y) => { const d = y - (.66 + 1.1 * (x - .5) ** 2); return gauss(d, d < 0 ? .13 : .24); }, wave: (x, y) => { const d = y - (.56 + .17 * Math.sin(x * 6.6 + .6)); return gauss(d, d < 0 ? .11 : .2); },
    crown: (x, y) => { const d = y - (.42 + .5 * (x - .5) ** 2); return gauss(d, d < 0 ? .08 : .15); }, horizon: (x, y) => { const d = y - (.9 + .5 * (x - .5) ** 2); return gauss(d, d < 0 ? .1 : .24); },
    rise: (x, y) => { const d = y - (1.08 - .72 * x ** 1.6); return gauss(d, d < 0 ? .16 : .3) * (.25 + .75 * x); }, rings: (x, y, a) => { const r = Math.hypot((x - .5) * a, y - .56); return (.5 + .5 * Math.cos(r * 44)) ** 2 * gauss(r, .42); },
  };
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), pals = new Map();
  /* 1024 ready colours, one whole pixel each */ const palette = (key) => { if (pals.has(key)) return pals.get(key); const c = key.split(/\s+/).map(hex), p = new Uint32Array(1024); for (let i = 0; i < 1024; i++) { const t = i / 1023; let k = 0; while (k < 3 && t > AT[k + 1]) k++; const f = (t - AT[k]) / (AT[k + 1] - AT[k]), m = (j) => Math.round(c[k][j] + (c[k + 1][j] - c[k][j]) * f); p[i] = 255 << 24 | m(2) << 16 | m(1) << 8 | m(0); } pals.set(key, p); return p; };
  const draw = (cv) => { const o = cv.dataset, a = cv.clientWidth / cv.clientHeight; if (!a || !isFinite(a)) return; const w = Math.min(1000, Math.round(cv.clientWidth)), h = Math.min(220, Math.round(cv.clientHeight)); /* the picture is soft: a thousand points across and 220 down are enough for any screen */ if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const n = +o.ribs || Math.max(8, Math.round(a * 22)), f = SHAPES[o.xfxLight] || SHAPES.arc, pal = palette((o.stops || '#060709 #0A2A78 #1667FF #A5CCFF #F1F4F8').trim()), dim = +(o.dim || 1), img = new ImageData(w, h), px = new Uint32Array(img.data.buffer), shift = +(o.down || 0); let z = 1;
    for (let i = 0; i < w; i++) { const r = i / w * n, k = Math.floor(r), u = r - k, x = (k + .5 + (u - .5) * 3.2) / n, shade = Math.sin(Math.PI * u ** .62) ** 1.25, lit = (.12 + .88 * shade) * dim * 1023, low = .035 * shade * dim * 1023; for (let j = 0; j < h; j++) { z = z * 16807 % 2147483647; /* a little noise, against bands */ const q = f(x, j / h - shift, a) * lit + low + z % 9 - 4 | 0; px[j * w + i] = pal[q < 0 ? 0 : q > 1023 ? 1023 : q]; } } cv.getContext('2d').putImageData(img, 0, 0); };
  window.xfxLight = (cv, more = {}) => { if (more.shape) cv.dataset.xfxLight = more.shape; draw(cv); };
  for (const cv of document.querySelectorAll('canvas[data-xfx-light]')) { let wide = 0, tall = 0, near = false; const size = () => { if (!near) return; const h = Math.min(220, cv.clientHeight); if (!cv.clientWidth || cv.clientWidth === wide && h === tall) return; wide = cv.clientWidth; tall = h; draw(cv); }; new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); near = true; size(); } }, { rootMargin: '400px' }).observe(cv); new ResizeObserver(size).observe(cv);
    if (!('rise' in cv.dataset) || still.matches) continue; /* it is drawn once; only the finished picture rises */ const up = cv.animate([{ transform: 'translateY(46%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1400, easing: 'cubic-bezier(.19, 1, .22, 1)', fill: 'backwards' }); up.pause(); new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); up.play(); } }).observe(cv.parentElement); }
})();
