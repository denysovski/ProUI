PUI("image-tabs",Object.assign({"html":"<div style=\"padding:32px\"><div class=\"xfx-it\" data-xfx-it><div class=\"xfx-it-frame\"><img src=\"img/plate-1.webp\" alt=\"\"><img src=\"img/plate-2.webp\" alt=\"\"><img src=\"img/plate-3.webp\" alt=\"\"></div><div><div role=\"tablist\" aria-label=\"Services\"><button role=\"tab\">Stone</button><button role=\"tab\">Chrome</button><button role=\"tab\">Silk</button></div><div role=\"tabpanel\"><h3>Black stone, cut once.</h3><p>It wears away a little with every touch.</p></div><div role=\"tabpanel\"><h3>A drop of chrome.</h3><p>It shows the room it stands in.</p></div><div role=\"tabpanel\"><h3>Silk in the dark.</h3><p>One lamp and a long exposure.</p></div></div></div></div>","css":":host{--font-display:\"Newsreader\",var(--font-body)}\n/* ProUI fx: image tabs. The frame pulls back, hard-cuts at full speed, and the next shot drifts in from 110 %. */\n.xfx-it { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: clamp(20px, 4cqw, 64px); align-items: center; }\n.xfx-it-frame { position: relative; aspect-ratio: 4 / 5; overflow: hidden; border-radius: var(--radius, 14px); background: var(--surface, #ddd); }\n.xfx-it-frame img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; visibility: hidden; }\n.xfx-it-frame img.is-on { visibility: visible; }\n.xfx-it [role=\"tablist\"] { display: flex; gap: 18px; margin-bottom: 26px; flex-wrap: wrap; }\n.xfx-it [role=\"tab\"] { background: none; border: 0; padding: 4px 0; font: 500 15px/1 var(--font-body, system-ui); color: color-mix(in oklab, currentColor 45%, transparent); cursor: pointer; border-bottom: 1px solid transparent; }\n.xfx-it [role=\"tab\"][aria-selected=\"true\"] { color: inherit; border-color: currentColor; }\n.xfx-it [role=\"tabpanel\"][hidden] { display: none; }\n.xfx-it-line { display: block; overflow: clip; }\n.xfx-it-line > span { display: inline-block; }\n@container (max-width: 760px) { .xfx-it { grid-template-columns: 1fr; } .xfx-it-frame { aspect-ratio: 4 / 3; } }\n\n.xfx-it-frame{aspect-ratio:auto!important;height:calc(100cqh - 64px);max-height:560px}.xfx-it h3{margin:0 0 8px;font-size:34px}.xfx-it p{margin:0;font-size:18px;color:var(--mute)}.xfx-it [role=tab]{font-size:18px!important}","play":"","scroll":false,"tap":[["[role=tab]:nth-child(2)","[role=tab]:nth-child(3)","[role=tab]:nth-child(1)"],2100],"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: image tabs. Original ProUI code.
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

}
}}));