PUI("recede-hero",Object.assign({"html":"<div data-xfx-recede><section class=\"xfx-recede\" data-xfx-recede-hero style=\"color:#fff\"><img class=\"xfx-recede-media\" src=\"img/plate-1.webp\" alt=\"\"><div class=\"xfx-recede-shade\"></div><h1 class=\"onpic\">Out in the field</h1></section><section class=\"full\" style=\"background:#f1f1f3;color:#111\"><h2>We go there in the evening.</h2></section></div>","css":":host{--font-display:\"Bodoni Moda\",var(--font-body)}\n/* ProUI fx: recede hero. The hero sinks at .15 of the scroll, its image drifts inside it, and a black shade\n   grows while the next (light) section slides over it. Measured on unanim.studio, rebuilt from scratch. */\n.xfx-recede { position: relative; z-index: 0; overflow: hidden; min-height: 100cqh; will-change: transform; }\n.xfx-recede-media { position: absolute; inset: -8% 0 0; width: 100%; height: 108%; object-fit: cover; transform: translateY(var(--xfx-img, -7%)); }\n.xfx-recede-shade { position: absolute; inset: 0; z-index: 2; background: #000; opacity: var(--xfx-shade, 0); pointer-events: none; }\n.xfx-recede > :where(:not(.xfx-recede-media, .xfx-recede-shade)) { position: relative; z-index: 1; }\n.xfx-recede + * { position: relative; z-index: 1; background: var(--bg, #fff); }\n","play":"scroll","scroll":true,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: recede hero. Usage:
// <section class="xfx-recede" data-xfx-recede-hero data-speed=".15" data-shade=".78">
//   <img class="xfx-recede-media" src="team.jpg" alt="…"><div class="xfx-recede-shade"></div> <h1>…</h1></section>
// <section>next, light section</section>
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const hero of document.querySelectorAll('[data-xfx-recede-hero]')) {
    const speed = parseFloat(hero.dataset.speed || '.15');
    const maxShade = parseFloat(hero.dataset.shade || '.78');
    let start = 0, frame = 0;
    const measure = () => { hero.style.transform = ''; start = hero.proRect().top + window.scrollY; update(); };
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY - start);
      const p = Math.min(1, y / hero.offsetHeight);
      if (!reduce) {
        hero.style.transform = `translate3d(0, ${(Math.min(y, hero.offsetHeight) * speed).toFixed(1)}px, 0)`;
        hero.style.setProperty('--xfx-img', `${(-7 + 7.5 * p).toFixed(2)}%`);
      }
      hero.style.setProperty('--xfx-shade', (p * maxShade).toFixed(3));
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', measure);
    measure();
  }
})();

}
}}));