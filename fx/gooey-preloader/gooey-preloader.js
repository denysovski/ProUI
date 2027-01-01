// ProUI fx: gooey preloader. Original ProUI code (an idea seen on annnimate.com, rebuilt without GSAP).
// <div class="xfx-gp" data-xfx-gp data-min="1600" data-blobs="6" data-photo="hero.jpg"><span class="xfx-gp-logo">Studio</span></div>
// Waits for window load and a minimum time, then dispatches 'xfx:loaded' on document for the page's own entrance.
(() => {
  const el = document.querySelector('[data-xfx-gp]'); if (!el) return;
  const done = () => { el.remove(); document.dispatchEvent(new Event('xfx:loaded')); };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
  if (!document.getElementById('xfx-goo')) document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="xfx-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"/></filter></svg>');
  el.setAttribute('aria-hidden', 'true'); document.documentElement.style.overflow = 'hidden';
  const n = +(el.dataset.blobs || 6), min = +(el.dataset.min || 1600), t0 = performance.now();
  const goo = Object.assign(document.createElement('div'), { className: 'xfx-gp-goo' });
  const count = Object.assign(document.createElement('div'), { className: 'xfx-gp-count', textContent: '0' });
  const disc = Object.assign(document.createElement('div'), { className: 'xfx-gp-disc' });
  if (el.dataset.photo) disc.style.backgroundImage = `url("${el.dataset.photo}")`;
  el.prepend(goo); el.append(count); el.append(disc);
  const blobs = Array.from({ length: n }, (_, i) => {
    const b = Object.assign(document.createElement('i'), { className: 'xfx-gp-blob' });
    const s = 9 + (i % 3) * 4; b.style.width = b.style.height = s + 'vmin'; goo.append(b);
    const a = (i / n) * Math.PI * 2, r = 30 + (i % 2) * 10;
    // swirl in on a spiral, then merge in the centre
    b.animate([
      { transform: `rotate(${a}rad) translateX(${r}vmin) rotate(${-a}rad)` },
      { transform: `rotate(${a + 2.2}rad) translateX(${r * .45}vmin) rotate(${-a - 2.2}rad)`, offset: .6 },
      { transform: 'none', width: '34vmin', height: '34vmin' }], { duration: 1500, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' });
    return b;
  });
  // counter in four beats with rests
  const beats = [0, 26, 58, 81, 100]; beats.slice(1).forEach((v, i) => setTimeout(() => (count.textContent = v), 320 * (i + 1)));
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true }));
  loaded.then(() => new Promise((r) => setTimeout(r, Math.max(0, min - (performance.now() - t0))))).then(async () => {
    goo.style.filter = 'none'; blobs.forEach((b) => (b.style.opacity = 0));
    disc.style.scale = 1;
    el.querySelector('.xfx-gp-logo')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'forwards' });
    await new Promise((r) => setTimeout(r, 380));
    const cover = Math.hypot(innerWidth, innerHeight) / (Math.min(innerWidth, innerHeight) * .34) + .1;
    count.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });
    el.querySelector('.xfx-gp-logo')?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });
    await disc.animate([{ scale: 1 }, { scale: cover }], { duration: 900, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).finished;
    el.style.background = 'transparent';
    await el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: 'forwards' }).finished;
    document.documentElement.style.overflow = ''; done();
  });
})();
