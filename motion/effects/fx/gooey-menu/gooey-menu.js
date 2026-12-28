// ProUI fx: gooey menu. Original ProUI code.
// <div class="xfx-gm" data-xfx-gm data-pattern="arc|line|grid|radial" data-radius="96">
//   <button class="xfx-gm-toggle" aria-expanded="false" aria-label="Actions">+svg</button>
//   <a class="xfx-gm-item" href="/call" aria-label="Call">svg</a>…</div>
(() => {
  const goo = () => document.getElementById('xfx-goo') || document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="xfx-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"/></filter></svg>');
  for (const root of document.querySelectorAll('[data-xfx-gm]')) {
    goo();
    const toggle = root.querySelector('.xfx-gm-toggle'), items = [...root.querySelectorAll('.xfx-gm-item')];
    const layer = Object.assign(document.createElement('div'), { className: 'xfx-gm-goo' });
    const blobs = [...items, toggle].map(() => layer.appendChild(document.createElement('i'))); root.prepend(layer);
    const R = +(root.dataset.radius || 92), pattern = root.dataset.pattern || 'arc', n = items.length;
    const spot = (i) => {
      if (pattern === 'line') return [0, -(i + 1) * (R * .72)];
      if (pattern === 'grid') { const c = 2; return [-(i % c) * 66, -(Math.floor(i / c) + 1) * 66]; }
      const span = pattern === 'radial' ? Math.PI * 2 : Math.PI / 2, a = pattern === 'radial' ? (i / n) * span : Math.PI + (i / Math.max(1, n - 1)) * span;
      return [Math.cos(a) * R, Math.sin(a) * R];
    };
    const set = (open) => {
      root.classList.toggle('is-open', open); toggle.setAttribute('aria-expanded', String(open));
      items.forEach((it, i) => {
        const [x, y] = open ? spot(i) : [0, 0], d = `${(open ? i : n - i) * 0.04}s`;
        it.style.transform = blobs[i].style.transform = `translate(${x}px, ${y}px)`;
        it.style.setProperty('--d', d); blobs[i].style.setProperty('--d', d); it.tabIndex = open ? 0 : -1;
      });
    };
    toggle.onclick = () => set(!root.classList.contains('is-open'));
    root.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); toggle.focus(); } });
    document.addEventListener('click', (e) => { if (!root.contains(e.target)) set(false); });
    set(false);
  }
})();
