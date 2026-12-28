// ProUI fx: horizontal case study. Original ProUI code.
// <section class="xfx-hc" data-xfx-hc><div class="xfx-hc-stage"><div class="xfx-hc-track">
//   <div class="xfx-hc-panel text"><h2>…</h2><p>…</p></div><div class="xfx-hc-panel" style="--h:60svh;--ar:3/4"><figure><img …></figure></div>…
// </div></div></section>
(() => {
  const mq = matchMedia('(max-width: 760px), (prefers-reduced-motion: reduce)');
  for (const root of document.querySelectorAll('[data-xfx-hc]')) {
    const track = root.querySelector('.xfx-hc-track'), panels = [...root.querySelectorAll('.xfx-hc-panel')];
    panels.forEach((p) => p.querySelectorAll('h2,h3,p,blockquote').forEach((el) => { el.replaceChildren(...el.textContent.trim().split(/(?<=[.,;:!?])\s+/).flatMap((s, i) => { const o = document.createElement('span'), n = document.createElement('span'); o.className = 'line'; o.style.setProperty('--i', i); n.textContent = s; o.append(n); return i ? [' ', o] : [o]; })); }));
    const bar = Object.assign(document.createElement('div'), { className: 'xfx-hc-progress', innerHTML: `<span>01</span><i></i><span>${String(panels.length).padStart(2, '0')}</span>` });
    root.querySelector('.xfx-hc-stage').append(bar);
    let frame = 0;
    const update = () => {
      frame = 0;
      if (mq.matches) { panels.forEach((p) => p.classList.add('is-in')); return; }
      const r = root.getBoundingClientRect(), t = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      const dist = track.scrollWidth - innerWidth; track.style.transform = `translateX(${-t * dist}px)`;
      bar.style.setProperty('--p', t); let cur = 0;
      panels.forEach((p, i) => {
        const b = p.getBoundingClientRect();
        if (b.left < innerWidth * .85) { p.classList.add('is-in'); cur = i; }                     // each panel reveals once
        const img = p.querySelector('img'); if (img) img.style.setProperty('--px', `${((b.left + b.width / 2) / innerWidth - .5) * -6}%`); // slower parallax
      });
      bar.firstElementChild.textContent = String(cur + 1).padStart(2, '0');
    };
    root.style.setProperty('--len', `${Math.max(250, panels.length * 55)}svh`);
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', update); mq.addEventListener('change', update); update();
  }
})();
