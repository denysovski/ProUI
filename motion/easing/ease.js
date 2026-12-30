// ProUI easing: the Settle model for JavaScript. The same numbers as ease.css. No dependencies.
//   CSS / WAAPI   el.animate(frames, { duration: tempo.move, easing: css('land') })
//   GSAP          gsap.to(el, { x: 40, duration: tempo.signature / 1000, ease: fn('lead') })
//   Motion        <motion.div transition={{ duration: tempo.move / 1000, ease: curves.land }} />
export const curves = { lead: [.2, 0, 0, 1], follow: [.3, .65, .05, 1], land: [.19, 1, .22, 1], leave: [.4, 0, .2, 1] };
export const tempo = { tap: 120, quick: 200, move: 380, signature: 650, land: 1000, out: 300, beat: 120, step: 60 };
export const still = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const css = (name) => `cubic-bezier(${curves[name].join(', ')})`;

// the curve as a function 0..1 -> 0..1, for GSAP, canvas and WebGL
export const fn = (name) => {
  const [a, b, c, d] = curves[name], at = (p, q, t) => 3 * (1 - t) ** 2 * t * p + 3 * (1 - t) * t * t * q + t ** 3;
  return (x) => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (at(a, c, m) < x) lo = m; else hi = m; } return at(b, d, (lo + hi) / 2); };
};
// a spring that never swings past its goal
export const spring = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - (1 + 8 * x) * Math.exp(-8 * x));

// one movement in two sides: settle(panel, { width: ['240px', '480px'], height: ['56px', '560px'] })
// the first property leads, the next ones follow a beat later. Returns the animations, so they can be reversed or cancelled.
export const settle = (el, sides, { duration = tempo.signature, beat = duration * .18 } = {}) => Object.entries(sides).map(([prop, [from, to]], i) =>
  el.animate({ [prop]: [from, to] }, { duration: still() ? 1 : duration, delay: still() ? 0 : i * beat, easing: css(i ? 'follow' : 'lead'), fill: 'both' }));
// start time of the n-th thing inside
export const landAt = (i, beat = tempo.beat, step = tempo.step) => (still() ? 0 : beat * 2 + Math.min(i, 6) * step);
