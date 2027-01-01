PUI("coverflow",Object.assign({"html":"<div style=\"min-height:100cqh;display:grid;align-content:center;overflow:hidden\"><div class=\"xfx-coverflow\" style=\"min-width:0;--xfx-cf-card:min(56cqw,39cqh,360px)\" data-xfx-coverflow><ul class=\"xfx-coverflow-track\" aria-label=\"Gallery\"><li><img src=\"img/plate-1.webp\" alt=\"\"></li><li><img src=\"img/plate-2.webp\" alt=\"\"></li><li><img src=\"img/plate-3.webp\" alt=\"\"></li><li><img src=\"img/plate-4.webp\" alt=\"\"></li><li><img src=\"img/plate-5.webp\" alt=\"\"></li><li><img src=\"img/plate-6.webp\" alt=\"\"></li></ul><div class=\"xfx-coverflow-nav\"><button data-prev aria-label=\"Previous\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M14.5 5.5L8 12l6.5 6.5\"/></svg></button><button data-next aria-label=\"Next\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9.5 5.5L16 12l-6.5 6.5\"/></svg></button></div></div></div>","css":"\n/* ProUI fx: coverflow. A native scroll-snap carousel; JS only adds the 3D tilt.\n   Works with touch, trackpad, keyboard (buttons) and without JS. */\n.xfx-coverflow { --xfx-cf-card: min(56cqw, 360px); --xfx-cf-tilt: 42deg; position: relative; }\n.xfx-coverflow-track {\n  display: flex; gap: 0; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;\n  padding: 72px calc(50% - var(--xfx-cf-card) / 2); perspective: 1200px; list-style: none; margin: 0;\n}\n.xfx-coverflow-track::-webkit-scrollbar { display: none; }\n.xfx-coverflow-track > li {\n  flex: 0 0 var(--xfx-cf-card); scroll-snap-align: center; transform-style: preserve-3d;\n  transform: rotateY(var(--ry, 0deg)) translateZ(var(--tz, 0px)) scale(var(--sc, 1));\n  z-index: var(--z, 1); opacity: var(--o, 1); will-change: transform; backface-visibility: hidden;\n}\n.xfx-coverflow-track img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 18px; display: block; outline: 1px solid transparent; }\n.xfx-coverflow-nav { display: flex; justify-content: center; gap: 12px; }\n.xfx-coverflow-nav button { display: grid; place-items: center; width: 52px; height: 52px; padding: 0; border: 2px solid currentColor; border-radius: 50%; background: none; color: inherit; cursor: pointer; transition: background-color .3s, color .3s; } .xfx-coverflow-nav svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; } .xfx-coverflow-nav button:is(:hover, .hov) { background: currentColor; } .xfx-coverflow-nav button:is(:hover, .hov) svg { filter: invert(1); }\n@media (prefers-reduced-motion: reduce) { .xfx-coverflow-track > li { transform: none; opacity: 1; } .xfx-coverflow-track { scroll-behavior: auto; } }\n\n.xfx-coverflow-track{padding-block:64px 52px!important}","play":"","scroll":false,"tap":[["[data-next]","[data-next]","[data-next]","[data-prev]","[data-prev]","[data-prev]"],1300],"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: coverflow. Usage: <div class="xfx-coverflow" data-xfx-coverflow> <ul class="xfx-coverflow-track">…</ul>
//   <div class="xfx-coverflow-nav"><button data-prev aria-label="Previous">←</button><button data-next aria-label="Next">→</button></div></div>
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const root of document.querySelectorAll('[data-xfx-coverflow]')) {
    const track = root.querySelector('.xfx-coverflow-track');
    const items = [...track.children];
    const tilt = parseFloat(getComputedStyle(root).getPropertyValue('--xfx-cf-tilt')) || 42;
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = track.scrollLeft + track.clientWidth / 2;
      items.forEach((el) => {
        const c = el.offsetLeft + el.offsetWidth / 2;
        const d = Math.max(-2, Math.min(2, (c - mid) / el.offsetWidth)); // -2..2 cards from centre
        const a = Math.abs(d);
        el.style.setProperty('--ry', `${-Math.sign(d) * Math.min(1, a) * tilt}deg`);
        el.style.setProperty('--tz', `${-a * 120}px`);
        el.style.setProperty('--sc', (1 - Math.min(a, 1) * .12).toFixed(3));
        el.style.setProperty('--o', (1 - Math.max(0, a - 1) * .6).toFixed(3));
        el.style.setProperty('--z', String(10 - Math.round(a * 3)));
        el.setAttribute('aria-current', a < .5 ? 'true' : 'false');
      });
    };
    if (!reduce) { track.addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true }); addEventListener('resize', update); update(); }
    const step = (dir) => track.scrollBy({ left: dir * items[0].offsetWidth, behavior: reduce ? 'auto' : 'smooth' });
    root.querySelector('[data-prev]')?.addEventListener('click', () => step(-1));
    root.querySelector('[data-next]')?.addEventListener('click', () => step(1));
    track.setAttribute('tabindex', '0');
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } });
  }
})();

}
}}));