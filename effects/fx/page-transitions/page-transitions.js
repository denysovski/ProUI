// ProUI fx: cover page transitions (wipe, columns, smoke) and title rise. Original ProUI code.
// <html data-xfx-pt="wipe|columns|smoke"> on every page. Same-origin links only; new tabs, downloads,
// hashes and modified clicks navigate normally. The cover takes under 900 ms in total (MO-11).
(() => {
  const html = document.documentElement, kind = html.dataset.xfxPt, KEY = 'xfx-pt';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Split titles into lines so each line can rise (one span per word group keeps wrapping natural).
  for (const t of document.querySelectorAll('[data-xfx-pt-title]')) if (!t.dataset.split) {
    t.dataset.split = '1'; t.replaceChildren(...t.textContent.trim().split(/\s+/).flatMap((w, i) => { const s = document.createElement('span'); s.style.display = 'inline-block'; s.style.setProperty('--i', i); s.textContent = w; return i ? [' ', s] : [s]; }));
  }
  const arrive = () => { html.classList.add('xfx-pt-arrive'); setTimeout(() => html.classList.remove('xfx-pt-arrive'), 1600); };
  const make = () => {
    if (kind === 'smoke') return Object.assign(document.createElement('div'), { className: 'xfx-pt-smoke' });
    const c = Object.assign(document.createElement('div'), { className: 'xfx-pt-cover' });
    c.replaceChildren(...Array.from({ length: kind === 'columns' ? (innerWidth < 640 ? 3 : 5) : 1 }, () => document.createElement('i')));
    return c;
  };
  const ease = 'cubic-bezier(.7,0,.2,1)';
  const cover = (c, x, y) => {
    if (kind === 'smoke') {
      const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 80;
      c.style.setProperty('--x', x + 'px'); c.style.setProperty('--y', y + 'px');
      return c.animate([{ '--r': '0px' }, { '--r': R + 'px' }], { duration: 650, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'both' }).finished;
    }
    const bars = [...c.children];
    return Promise.all(bars.map((b, i) => b.animate(kind === 'columns'
      ? [{ transform: 'translateY(100%)' }, { transform: 'none' }]
      : [{ transform: 'translateX(-100%)' }, { transform: 'none' }], { duration: 420, delay: i * 55, easing: ease, fill: 'both' }).finished));
  };
  const uncover = (c) => {
    if (kind === 'smoke') return c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'both' }).finished;
    const bars = [...c.children];
    return Promise.all(bars.map((b, i) => b.animate(kind === 'columns'
      ? [{ transform: 'none' }, { transform: 'translateY(-100%)' }]
      : [{ transform: 'none' }, { transform: 'translateX(100%)' }], { duration: 520, delay: i * 55, easing: ease, fill: 'both' }).finished));
  };
  if (window.CSS && CSS.registerProperty) try { CSS.registerProperty({ name: '--r', syntax: '<length>', inherits: false, initialValue: '0px' }); } catch {}
  // Arrival: uncover if we came from a cover transition.
  if (kind && !reduce && sessionStorage.getItem(KEY)) {
    sessionStorage.removeItem(KEY);
    const c = make(); document.body.append(c);
    if (kind === 'smoke') c.style.setProperty('--r', '4000px'); else [...c.children].forEach((b) => (b.style.transform = 'none'));
    arrive(); uncover(c).then(() => c.remove());
  } else if (document.querySelector('[data-xfx-pt-title]')) arrive();
  if (!kind || reduce) return;
  document.addEventListener('click', async (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || a.target === '_blank' || a.hasAttribute('download') || (url.pathname === location.pathname && url.hash)) return;
    e.preventDefault();
    const c = make(); document.body.append(c);
    await cover(c, e.clientX, e.clientY);
    sessionStorage.setItem(KEY, '1'); location.href = url.href;
  });
  addEventListener('pageshow', (e) => { if (e.persisted) document.querySelectorAll('.xfx-pt-cover,.xfx-pt-smoke').forEach((c) => c.remove()); });
})();
