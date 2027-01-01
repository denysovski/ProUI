PUI("alternating-timeline",Object.assign({"html":"<div style=\"padding:12cqh 40px 30cqh\"><ol class=\"xfx-at\" data-xfx-at style=\"list-style:none;margin:0;padding:0\"><li class=\"xfx-at-item\"><div class=\"xfx-at-text\"><h3>The first room</h3><p>Two people and a borrowed table.</p></div><figure class=\"xfx-at-media\" style=\"margin:0\"><img src=\"img/plate-1.webp\" alt=\"\"></figure></li><li class=\"xfx-at-item\"><div class=\"xfx-at-text\"><h3>The first museum</h3><p>Forty posters in one winter.</p></div><figure class=\"xfx-at-media\" style=\"margin:0\"><img src=\"img/plate-2.webp\" alt=\"\"></figure></li><li class=\"xfx-at-item\"><div class=\"xfx-at-text\"><h3>Two cities</h3><p>Twelve people, one kitchen.</p></div><figure class=\"xfx-at-media\" style=\"margin:0\"><img src=\"img/plate-3.webp\" alt=\"\"></figure></li></ol></div>","css":":host{--font-display:\"Gloock\",var(--font-body)}\n/* Calm expo-out by default (MO-13). For a rare playful moment, set --xfx-ease to a spring with a little overshoot. */\n/* ProUI fx: alternating timeline. Only the centre line follows scroll; each entry plays its own reveal once reached. */\n.xfx-at { position: relative; display: grid; gap: clamp(48px, 9cqw, 120px); padding: 40px 0; --line: color-mix(in oklab, currentColor 18%, transparent); }\n.xfx-at::before, .xfx-at-head { content: \"\"; position: absolute; left: 50%; top: 0; bottom: 0; width: 1px; background: var(--line); }\n.xfx-at-head { background: currentColor; transform-origin: top; transform: scaleY(var(--p, 0)); bottom: 0; }\n.xfx-at-item { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 8cqw, 120px); align-items: center; }\n.xfx-at-item:nth-child(even of .xfx-at-item) .xfx-at-text { order: 2; }\n.xfx-at-dot { position: absolute; left: 50%; top: 50%; width: 11px; height: 11px; margin: -5.5px 0 0 -5.5px; border-radius: 50%; background: var(--bg, #fff); border: 1px solid currentColor; transition: transform .5s var(--xfx-ease, cubic-bezier(.16, 1, .3, 1)), background .3s; }\n.xfx-at-item.is-on .xfx-at-dot { transform: scale(1.9); background: currentColor; box-shadow: 0 0 0 4px var(--bg, #fff), 0 0 0 5px currentColor; }\n.xfx-at-text > * { opacity: 0; transform: translateY(24px); transition: opacity .6s, transform .8s cubic-bezier(.2,.8,.2,1); }\n.xfx-at-text > *:nth-child(2) { transition-delay: .08s; } .xfx-at-text > *:nth-child(3) { transition-delay: .16s; }\n.xfx-at-media { clip-path: inset(0 0 100% 0 round var(--radius, 12px)); transition: clip-path 1s var(--ease-lead, cubic-bezier(.7,0,.2,1)); aspect-ratio: 4 / 3; overflow: hidden; border-radius: var(--radius, 12px); }\n.xfx-at-media img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.12); transition: transform 1.4s cubic-bezier(.2,.8,.2,1); }\n.xfx-at-item.is-on .xfx-at-text > * { opacity: 1; transform: none; }\n.xfx-at-item.is-on .xfx-at-media { clip-path: inset(0 0 0 0 round var(--radius, 12px)); }\n.xfx-at-item.is-on .xfx-at-media img { transform: none; }\n/* leaving upward: reverse faster */\n.xfx-at-item.is-back .xfx-at-text > *, .xfx-at-item.is-back .xfx-at-media { transition-duration: .35s; transition-delay: 0s; }\n@container (max-width: 760px) {\n  .xfx-at::before, .xfx-at-head, .xfx-at-dot { left: 8px; }\n  .xfx-at-item { grid-template-columns: 1fr; padding-left: 36px; gap: 18px; }\n  .xfx-at-item .xfx-at-text { order: 0 !important; }\n  .xfx-at-dot { top: 6px; }\n}\n@media (prefers-reduced-motion: reduce) { .xfx-at-text > *, .xfx-at-media, .xfx-at-media img { opacity: 1 !important; transform: none !important; clip-path: none !important; transition: none !important; } }\n","play":"scroll","scroll":true,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: alternating timeline. Original ProUI code.
// <ol class="xfx-at" data-xfx-at data-draw="0.6"><li class="xfx-at-item"><div class="xfx-at-text"><h3>2019</h3><p>…</p></div>
//   <figure class="xfx-at-media"><img src="…" alt="…"></figure></li>…</ol>
// data-draw: where on the screen the line head sits (0 top, 1 bottom).
(() => {
  for (const root of document.querySelectorAll('[data-xfx-at]')) {
    const items = [...root.querySelectorAll('.xfx-at-item')], draw = +(root.dataset.draw || .6);
    const head = Object.assign(document.createElement('span'), { className: 'xfx-at-head' }); root.prepend(head);
    items.forEach((it) => it.append(Object.assign(document.createElement('span'), { className: 'xfx-at-dot' })));
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = root.proRect(), y = window.innerHeight * draw - r.top;            // line head inside the list
      root.style.setProperty('--p', Math.max(0, Math.min(1, y / r.height)).toFixed(4));
      for (const it of items) {
        const c = it.offsetTop + it.offsetHeight / 2, on = y >= c - it.offsetHeight * .25;
        // on phones wait until the whole photo is on screen
        const m = it.querySelector('.xfx-at-media'), full = !m || window.innerWidth > 760 || m.proRect().bottom < window.innerHeight;
        if (on && full && !it.classList.contains('is-on')) it.classList.remove('is-back'), it.classList.add('is-on');
        if (!on && it.classList.contains('is-on')) it.classList.add('is-back'), it.classList.remove('is-on');
      }
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', update); update();
  }
})();

}
}}));