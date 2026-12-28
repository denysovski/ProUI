// ProUI fx: image tabs. Original ProUI code.
// <div class="xfx-it" data-xfx-it><div class="xfx-it-frame"><img …><img …></div>
//   <div><div role="tablist"><button role="tab">One</button>…</div><div role="tabpanel"><h3>…</h3><p>…</p></div>…</div></div>
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const root of document.querySelectorAll('[data-xfx-it]')) {
    const imgs = [...root.querySelectorAll('.xfx-it-frame img')], tabs = [...root.querySelectorAll('[role="tab"]')], panels = [...root.querySelectorAll('[role="tabpanel"]')];
    const frame = root.querySelector('.xfx-it-frame'); let cur = 0, anim;
    panels.forEach((p) => p.querySelectorAll('h2,h3,p,li').forEach((el) => { const o = document.createElement('span'), n = document.createElement('span'); o.className = 'xfx-it-line'; n.append(...el.childNodes); o.append(n); el.append(o); }));
    const set = (i) => {
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(j === i)); t.tabIndex = j === i ? 0 : -1; });
      panels.forEach((p, j) => (p.hidden = j !== i));
    };
    const go = async (i) => {
      if (i === cur) return; const from = cur; cur = i; set(i);
      const lines = panels[i].querySelectorAll('.xfx-it-line > span');
      if (reduce) { imgs[from].classList.remove('is-on'); imgs[i].classList.add('is-on'); return; }
      anim?.cancel();
      const scale = parseFloat(getComputedStyle(frame).scale) || 1;            // continue from where we are
      anim = frame.animate([{ scale }, { scale: .9 }], { duration: 260 * (scale - .9) / .1, easing: 'cubic-bezier(.6,0,1,.6)', fill: 'forwards' });
      await anim.finished.catch(() => {}); if (cur !== i) return;
      imgs.forEach((im, j) => im.classList.toggle('is-on', j === i));     // hard cut at full speed
      anim = frame.animate([{ scale: 1.1 }, { scale: 1 }], { duration: 900, easing: 'cubic-bezier(.1,.6,.2,1)', fill: 'forwards' });
      lines.forEach((l, n) => l.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }], { duration: 650, delay: 80 + n * 70, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
    };
    tabs.forEach((t, i) => { t.onclick = () => go(i); t.setAttribute('aria-controls', panels[i].id ||= `it-${Math.random().toString(36).slice(2, 7)}`); });
    root.querySelector('[role="tablist"]').addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
      e.preventDefault(); const n = (cur + k + tabs.length) % tabs.length; go(n); tabs[n].focus();
    });
    imgs[0]?.classList.add('is-on'); set(0);
  }
})();
