PUI("card-expand",Object.assign({"html":"<section class=\"full\"><h2>Until now</h2></section><section class=\"xfx-cexpand full\" data-xfx-cexpand style=\"background:#1667ff;color:#fff\"><h2 data-rise>From here on, everything is different.</h2></section>","css":":host{--font-display:\"Fraunces\",var(--font-body)}\n/* ProUI fx: card expand. The next section arrives as an inset rounded card and grows to the full width of the\n   screen as it scrolls in, squaring its corners; its headline rises once it is almost full. */\n.xfx-cexpand { clip-path: inset(0 calc(var(--inset, 6cqw) * (1 - var(--p, 0))) round calc(32px * (1 - var(--p, 0)))); }\n.xfx-cexpand [data-rise] { opacity: var(--rise, 0); transform: translateY(calc((1 - var(--rise, 0)) * 24px)); }\n@media (prefers-reduced-motion: reduce) { .xfx-cexpand { clip-path: none; } .xfx-cexpand [data-rise] { opacity: 1; transform: none; } }\n","play":"scroll","scroll":true,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: card expand. Usage: <section class="xfx-cexpand" data-xfx-cexpand style="--inset: 5vw"> <h2 data-rise>…</h2> …</section>
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const el of document.querySelectorAll('[data-xfx-cexpand]')) {
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = el.proRect().top;
      const p = Math.min(1, Math.max(0, 1 - top / (window.innerHeight * .9)));
      el.style.setProperty('--p', p.toFixed(4));
      el.style.setProperty('--rise', Math.min(1, Math.max(0, (p - .75) / .25)).toFixed(3));
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    update();
  }
})();

}
}}));