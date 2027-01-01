// ProUI fx: glass tabs. <div class="xfx-gt" role="tablist" aria-label="Rooms"><button role="tab" aria-controls="p1">Pool</button>…</div>
// Panels are found by aria-controls. Arrow keys, Home and End move. Fires "gt:change" with { index }.
for (const box of document.querySelectorAll('.xfx-gt')) {
  const tabs = [...box.querySelectorAll('[role="tab"]')], g = box.insertBefore(Object.assign(document.createElement('span'), { className: 'xfx-gt-glass' }), box.firstChild); let now = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')); g.setAttribute('aria-hidden', 'true');
  const place = () => { const t = tabs[now]; g.style.setProperty('--gt-l', `${t.offsetLeft}px`); g.style.setProperty('--gt-r', `${box.clientWidth - t.offsetLeft - t.offsetWidth}px`); };
  const set = (i, tell = true) => { g.className = `xfx-gt-glass ${i > now ? 'to-right' : 'to-left'}`; now = i; tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; const p = document.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = k !== i; }); place(); if (tell) box.dispatchEvent(new CustomEvent('gt:change', { bubbles: true, detail: { index: i } })); };
  tabs.forEach((t, i) => t.addEventListener('click', () => i !== now && set(i))); box.addEventListener('keydown', (e) => { const to = { ArrowRight: now + 1, ArrowLeft: now - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (to === undefined) return; e.preventDefault(); set((to + tabs.length) % tabs.length); tabs[now].focus(); });
  set(now, false); new ResizeObserver(place).observe(box);
}
