PUI("horizontal-case",Object.assign({"html":"<section class=\"xfx-hc\" data-xfx-hc><div class=\"xfx-hc-stage\"><div class=\"xfx-hc-track\"><div class=\"xfx-hc-panel text\"><h2 class=\"stmt\">Kalt, a jar you keep.</h2><p>Two winters, one shape.</p></div><div class=\"xfx-hc-panel\" style=\"--h:62cqh;--ar:1\"><figure><img src=\"img/plate-1.webp\" alt=\"\"></figure></div><div class=\"xfx-hc-panel\" style=\"--h:44cqh;--ar:4/3\"><figure><img src=\"img/plate-2.webp\" alt=\"\"></figure></div><div class=\"xfx-hc-panel text\"><p>The lid took eleven tries.</p></div><div class=\"xfx-hc-panel\" style=\"--h:56cqh;--ar:1\"><figure><img src=\"img/plate-3.webp\" alt=\"\"></figure></div><div class=\"xfx-hc-panel text\"><blockquote>It finally feels like one object.</blockquote></div></div></div></section>","css":":host{--font-display:\"Instrument Serif\",var(--font-body)}\n/* ProUI fx: horizontal case study. Vertical scroll walks sideways through a magazine strip; on phones it stacks. */\n.xfx-hc { position: relative; height: var(--len, 400cqh); }\n.xfx-hc-stage { position: sticky; top: 0; height: 100cqh; overflow: hidden; }\n.xfx-hc-track { display: flex; align-items: flex-start; gap: clamp(24px, 4cqw, 64px); height: 100%; padding: 12cqh clamp(20px, 5cqw, 72px) 0; width: max-content; will-change: transform; }\n.xfx-hc-panel { flex: none; }\n.xfx-hc-panel.text { width: min(32cqw, 420px); }\n.xfx-hc-panel figure { margin: 0; overflow: hidden; border-radius: 6px; height: var(--h, 52cqh); aspect-ratio: var(--ar, 4 / 5); clip-path: inset(100% 0 0 0); transition: clip-path 1s var(--ease-lead, cubic-bezier(.7,0,.2,1)); }\n.xfx-hc-panel img { width: 115%; height: 100%; object-fit: cover; transform: translateX(var(--px, 0)) scale(1.12); transition: scale 1.4s; }\n.xfx-hc-panel.is-in figure { clip-path: inset(0 0 0 0); }\n.xfx-hc-panel.is-in img { transform: translateX(var(--px, 0)) scale(1); }\n.xfx-hc-panel .line { display: block; overflow: clip; } .xfx-hc-panel .line > span { display: inline-block; transform: translateY(105%); transition: transform .8s cubic-bezier(.2,.8,.2,1); transition-delay: calc(var(--i, 0) * 70ms); }\n.xfx-hc-panel.is-in .line > span { transform: none; }\n.xfx-hc-progress { position: absolute; left: clamp(20px, 5cqw, 72px); right: clamp(20px, 5cqw, 72px); bottom: 28px; display: flex; align-items: center; gap: 16px; font: 500 13px/1 var(--font-body, system-ui); font-variant-numeric: tabular-nums; }\n.xfx-hc-progress i { flex: 1; height: 1px; background: color-mix(in oklab, currentColor 20%, transparent); position: relative; }\n.xfx-hc-progress i::after { content: \"\"; position: absolute; inset: 0; background: currentColor; transform-origin: left; transform: scaleX(var(--p, 0)); }\n@container (max-width: 760px), (prefers-reduced-motion: reduce) {\n  .xfx-hc { height: auto; } .xfx-hc-stage { position: relative; height: auto; } .xfx-hc-track { flex-direction: column; width: auto; padding-top: 48px; transform: none !important; }\n  .xfx-hc-panel.text { width: auto; } .xfx-hc-panel figure { height: auto; width: 100%; } .xfx-hc-progress { display: none; }\n}\n","play":"scroll","scroll":true,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: horizontal case study. Original ProUI code.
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
      const r = root.proRect(), t = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const dist = track.scrollWidth - window.innerWidth; track.style.transform = `translateX(${-t * dist}px)`;
      bar.style.setProperty('--p', t); let cur = 0;
      panels.forEach((p, i) => {
        const b = p.proRect();
        if (b.left < window.innerWidth * .85) { p.classList.add('is-in'); cur = i; }                     // each panel reveals once
        const img = p.querySelector('img'); if (img) img.style.setProperty('--px', `${((b.left + b.width / 2) / window.innerWidth - .5) * -6}%`); // slower parallax
      });
      bar.firstElementChild.textContent = String(cur + 1).padStart(2, '0');
    };
    root.style.setProperty('--len', `${Math.max(250, panels.length * 55)}svh`);
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', update); mq.addEventListener('change', update); update();
  }
})();

}
}}));