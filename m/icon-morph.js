PUI("icon-morph",Object.assign({"html":"<div class=\"mid icons6\"><button data-xfx-icon=\"bookmark check\" aria-label=\"Save\"><svg viewBox=\"0 0 24 24\"><path/></svg></button><button data-xfx-icon=\"menu close\" aria-label=\"Menu\"><svg viewBox=\"0 0 24 24\"><path/></svg></button><button data-xfx-icon=\"play pause\" aria-label=\"Play\"><svg viewBox=\"0 0 24 24\"><path/></svg></button><button data-xfx-icon=\"copy check\" aria-label=\"Copy\"><svg viewBox=\"0 0 24 24\"><path/></svg></button><button data-xfx-icon=\"down up\" aria-label=\"Details\"><svg viewBox=\"0 0 24 24\"><path/></svg></button><button data-xfx-icon=\"plus close\" aria-label=\"Add\" data-xfx-feel=\"land\"><svg viewBox=\"0 0 24 24\"><path/></svg></button></div>","css":"\n/* ProUI fx: icon morph. The look of the icon button; the flow is in icon-morph.js. */\n[data-xfx-icon] { width: 48px; height: 48px; display: grid; place-items: center; border: 0; border-radius: 50%; background: var(--icon-bg, rgb(0 0 0 / .06)); color: inherit; cursor: pointer; transition: scale var(--t-tap, 120ms) var(--ease-lead, cubic-bezier(.2, 0, 0, 1)), background-color var(--t-quick, 200ms); }\n[data-xfx-icon] svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\n[data-xfx-icon]:active { scale: .94; }\n[data-xfx-icon]:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }\n@media (prefers-reduced-motion: reduce) { [data-xfx-icon] { transition: none; } }\n","play":"","scroll":false,"tap":[[".icons6 button:nth-child(1)",".icons6 button:nth-child(2)",".icons6 button:nth-child(3)",".icons6 button:nth-child(4)",".icons6 button:nth-child(5)",".icons6 button:nth-child(6)"],520],"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: icon morph. Original ProUI code. One icon flows into another instead of being swapped (MO-46).
// Three choices are enough: this icon, that icon, this feel.
//   <button data-xfx-icon="bookmark check" aria-pressed="false" aria-label="Save"><svg viewBox="0 0 24 24"><path/></svg></button>   press = the other icon
//   xfxIcon(svg, 'check')            to a named icon        xfxIcon(svg, 'M4 12l5 5L20 6')   to any path of your own
//   data-xfx-feel="land"             softer; "spring" (420 ms, no bounce) is the default
(() => {
  const ICONS = {
    bookmark: 'M7 4h10a1 1 0 0 1 1 1v15l-6-4.5L6 20V5a1 1 0 0 1 1-1z', check: 'M5 12.5l4.5 4.5L19 7.5', plus: 'M12 5v14 M5 12h14', close: 'M6 6l12 12 M6 18L18 6', menu: 'M4 8h16 M4 16h16',
    play: 'M8 5l11 7-11 7z', pause: 'M8 5v14 M16 5v14', down: 'M6 9l6 6 6-6', up: 'M6 15l6-6 6 6', copy: 'M9 9h10v10H9z M5 15V5h10', heart: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.400-7.5 10-7.500 10z',
  };
  const N = 48, FEEL = { spring: [420, (x) => 1 - (1 + 8 * x) * Math.exp(-8 * x)], land: [420, (x) => 1 - 2 ** (-9 * x)] }, probe = document.createElementNS('http://www.w3.org/2000/svg', 'path'), state = new WeakMap();
  const split = (d) => d.match(/[Mm][^Mm]*/g).map((s) => s.trim());
  const points = (d) => { probe.setAttribute('d', d); const l = probe.getTotalLength(); return Array.from({ length: N }, (_, i) => { const p = probe.getPointAtLength(l * i / (N - 1)); return [p.x, p.y]; }); };
  const middle = (pts) => { const c = pts.reduce((a, p) => [a[0] + p[0] / N, a[1] + p[1] / N], [0, 0]); return pts.map(() => c); };
  const line = (sets) => sets.map((pts) => 'M' + pts.map((p) => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('L')).join('');
  window.xfxIcon = (svg, to, feel = 'spring') => {
    const path = svg.querySelector('path'), d = ICONS[to] || to, now = state.get(path), from = now?.sets || (path.getAttribute('d') ? split(path.getAttribute('d')).map(points) : null), goal = split(d).map(points);
    if (now) cancelAnimationFrame(now.id); if (!from || matchMedia('(prefers-reduced-motion: reduce)').matches) { path.setAttribute('d', d); return; }
    const n = Math.max(from.length, goal.length), A = [], B = []; for (let i = 0; i < n; i++) { A.push(from[i] || middle(goal[i])); B.push(goal[i] || middle(from[i])); }
    // the direction of the line that travels less
    B.forEach((b, i) => { const way = (q) => q.reduce((s, p, j) => s + (p[0] - A[i][j][0]) ** 2 + (p[1] - A[i][j][1]) ** 2, 0), r = [...b].reverse(); if (way(r) < way(b)) B[i] = r; });
    const [ms, ease] = FEEL[feel] || FEEL.spring, t0 = performance.now(), s = { sets: A }; state.set(path, s);
    const tick = (t) => { const x = Math.max(0, Math.min(1, (t - t0) / ms)), k = ease(x); if (x === 1) { path.setAttribute('d', d); state.delete(path); return; }
      s.sets = A.map((a, i) => a.map((p, j) => [p[0] + (B[i][j][0] - p[0]) * k, p[1] + (B[i][j][1] - p[1]) * k])); path.setAttribute('d', line(s.sets)); s.id = requestAnimationFrame(tick); };
    s.id = requestAnimationFrame(tick);
  };
  window.xfxIcon.icons = ICONS;
  document.querySelectorAll('[data-xfx-icon]').forEach((b) => {
    const [a, z] = b.dataset.xfxIcon.split(' '), svg = b.querySelector('svg'), on = () => b.getAttribute('aria-pressed') === 'true'; svg.querySelector('path').setAttribute('d', ICONS[on() ? z : a]); svg.setAttribute('aria-hidden', 'true');
    b.addEventListener('click', () => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { svg.getAnimations().forEach((a) => a.cancel()); svg.animate([{ transform: 'none' }, { transform: 'scale(1.34) rotate(-12deg)', offset: .34, easing: 'cubic-bezier(.3, 0, .2, 1)' }, { transform: 'scale(.96) rotate(2deg)', offset: .74, easing: 'cubic-bezier(.3, 0, .2, 1)' }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.2, .7, .3, 1)' }); } /* it swells, leans and comes back */ const next = !on(); b.setAttribute('aria-pressed', next); window.xfxIcon(svg, next ? z : a, b.dataset.xfxFeel); });
  });
})();

}
}}));