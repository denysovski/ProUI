// ProUI fx: bubble tabs. Original ProUI code. WAI tabs pattern (arrows, Home, End).
// <div class="xfx-bt" data-xfx-bt><div role="tablist" aria-label="Topics"></div><div class="xfx-bt-stage" role="tabpanel"></div>
//   <template data-tab="Design"><span data-key="type" data-size="1.3">Type</span><span data-key="p1" data-size="1"><img src="a.jpg" alt=""></span>…</template>…</div>
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Deterministic packing: start on a spiral, pull to the centre (weaker along the long axis), push overlaps apart.
  const pack = (items, W, H, gap = 8) => {
    const base = Math.min(W, H) / (Math.sqrt(items.length) * 2.3);
    const ps = items.map((it, i) => { const a = i * 2.39996, r = 8 * Math.sqrt(i + 1); return { k: it.k, r: base * it.s, x: W / 2 + Math.cos(a) * r * 6, y: H / 2 + Math.sin(a) * r * 6 }; });
    const wide = W / H, kx = wide > 1 ? .012 / wide : .012, ky = wide > 1 ? .012 : .012 * wide;
    for (let step = 0; step < 260; step++) {
      for (const p of ps) { p.x += (W / 2 - p.x) * kx; p.y += (H / 2 - p.y) * ky; }
      for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
        const a = ps[i], b = ps[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, min = a.r + b.r + gap;
        if (d < min) { const push = (min - d) / 2, ux = dx / d, uy = dy / d; a.x -= ux * push; a.y -= uy * push; b.x += ux * push; b.y += uy * push; }
      }
      for (const p of ps) { p.x = Math.max(p.r, Math.min(W - p.r, p.x)); p.y = Math.max(p.r, Math.min(H - p.r, p.y)); }
    }
    return new Map(ps.map((p) => [p.k, p]));
  };
  for (const root of document.querySelectorAll('[data-xfx-bt]')) {
    const list = root.querySelector('[role="tablist"]'), stage = root.querySelector('.xfx-bt-stage');
    const tabs = [...root.querySelectorAll('template[data-tab]')];
    const live = new Map(); let current = -1;
    tabs.forEach((t, i) => {
      const b = Object.assign(document.createElement('button'), { textContent: t.dataset.tab, role: 'tab', id: `${stage.id || 'bt'}-t${i}` });
      b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', 'false'); b.tabIndex = -1;
      b.onclick = () => show(i); list.append(b);
    });
    list.addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      let n = k ? (current + k + tabs.length) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
      if (n < 0) return; e.preventDefault(); show(n); list.children[n].focus();
    });
    const show = (i) => {
      if (i === current) return; current = i;
      [...list.children].forEach((b, j) => { b.setAttribute('aria-selected', String(j === i)); b.tabIndex = j === i ? 0 : -1; });
      stage.setAttribute('aria-labelledby', list.children[i].id);
      const items = [...tabs[i].content.children].map((c) => ({ k: c.dataset.key, s: +(c.dataset.size || 1), node: c }));
      const pos = pack(items, stage.clientWidth, stage.clientHeight);
      const dur = reduce ? 0 : 700;
      for (const [k, el] of live) if (!pos.has(k)) {          // only in the old set: pop out
        live.delete(k); el.animate([{ scale: 1 }, { scale: 0 }], { duration: dur * .5, easing: 'ease-in', fill: 'forwards' }).finished.then(() => el.remove());
      }
      items.forEach((it, n) => {
        const p = pos.get(it.k), size = p.r * 2, to = `translate(${p.x - p.r}px, ${p.y - p.r}px)`;
        let el = live.get(it.k);
        if (el) {                                              // shared: glide on a shallow arc and resize
          const from = el.style.transform, mid = from.replace(/translate\(([^,]+), ([^)]+)\)/, (_, x, y) => `translate(${x}, calc(${y} - 18px))`);
          el.animate([{ transform: from, width: el.style.width, height: el.style.height }, { transform: mid, offset: .3 }, { transform: to, width: size + 'px', height: size + 'px' }],
            { duration: dur, delay: n * 18, easing: 'cubic-bezier(.5,0,.2,1)' });
        } else {                                               // new: grow in from the centre
          el = document.createElement('div'); el.className = 'xfx-bt-c'; el.append(...[...it.node.cloneNode(true).childNodes]);
          if (!el.querySelector('img')) el.setAttribute('role', 'listitem'); stage.append(el); live.set(it.k, el);
          el.animate([{ scale: 0 }, { scale: 1 }], { duration: dur, delay: dur * .25 + n * 25, easing: 'cubic-bezier(.3,1.4,.5,1)', fill: 'backwards' });
        }
        el.style.width = el.style.height = size + 'px'; el.style.transform = to;
      });
    };
    show(0);
    let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { const c = current; current = -1; show(c); }, 200); });
  }
})();
