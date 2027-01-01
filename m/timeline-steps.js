PUI("timeline-steps",Object.assign({"html":"<div style=\"padding:10cqh 40px 20cqh\"><div class=\"xfx-ts\" data-xfx-ts><div class=\"xfx-ts-frame\"><img src=\"img/plate-1.webp\" alt=\"\"><img src=\"img/plate-2.webp\" alt=\"\"><img src=\"img/plate-3.webp\" alt=\"\"></div><div class=\"xfx-ts-steps\"><article class=\"xfx-ts-step\"><h3>Listen</h3><p>One workshop to agree what matters.</p></article><article class=\"xfx-ts-step\"><h3>Shape</h3><p>Directions as pictures, not decks.</p></article><article class=\"xfx-ts-step\"><h3>Build</h3><p>Real content, then the checks.</p></article></div></div></div>","css":":host{--font-display:\"Newsreader\",var(--font-body)}\n/* ProUI fx: timeline steps. A sticky photo frame beside the steps; each step wipes its photo in on a diagonal. */\n.xfx-ts { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 6cqw, 96px); }\n.xfx-ts-frame { position: sticky; top: max(24px, calc(50cqh - 30cqw)); height: min(70cqh, 60cqw); border-radius: var(--radius, 14px); overflow: hidden; background: var(--surface, #ddd); }\n.xfx-ts-frame img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: var(--focus, 50% 50%);\n  clip-path: polygon(0 0, 0 0, 0 0, 0 0); transform: scale(1.08); transition: clip-path .9s var(--ease-lead, cubic-bezier(.7,0,.2,1)), transform 1.2s cubic-bezier(.2,.8,.2,1); }\n.xfx-ts-frame img.is-on { clip-path: polygon(0 0, 200% 0, 0 200%, 0 0); transform: none; }\n.xfx-ts-frame img.is-off { transition-duration: .5s; }\n.xfx-ts-steps { display: grid; gap: var(--step-gap, 50cqh); padding: 25cqh 0; }\n.xfx-ts-step { opacity: .35; transition: opacity .4s; }\n.xfx-ts-step.is-on { opacity: 1; }\n@container (max-width: 760px) {\n  .xfx-ts { grid-template-columns: 1fr; }\n  .xfx-ts-frame { top: 64px; height: 42cqh; z-index: 1; }\n  .xfx-ts-steps { --step-gap: 40cqh; padding: 10cqh 0 30cqh; }\n}\n@media (prefers-reduced-motion: reduce) { .xfx-ts-frame img { transition: none; } }\n","play":"scroll","scroll":true,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: timeline steps. Original ProUI code. Scroll picks the active step; the wipe runs on its own clock.
// <section class="xfx-ts" data-xfx-ts><div class="xfx-ts-frame"><img src="1.jpg" alt="…" style="--focus:30% 40%">…</div>
//   <div class="xfx-ts-steps"><article class="xfx-ts-step"><h3>Brief</h3><p>…</p></article>…</div></section>
(() => {
  for (const root of document.querySelectorAll('[data-xfx-ts]')) {
    const imgs = [...root.querySelectorAll('.xfx-ts-frame img')], steps = [...root.querySelectorAll('.xfx-ts-step')];
    let cur = -1;
    const set = (i) => {
      if (i === cur) return; const back = i < cur; cur = i;
      steps.forEach((s, j) => s.classList.toggle('is-on', j === i));
      imgs.forEach((im, j) => { im.classList.toggle('is-off', back && j > i); im.classList.toggle('is-on', j <= i); im.style.zIndex = j; });
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && set(steps.indexOf(e.target))), { rootMargin: '-50% 0px -50% 0px' });
    steps.forEach((s) => io.observe(s)); set(0);
  }
})();

}
}}));