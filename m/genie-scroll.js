PUI("genie-scroll",Object.assign({"html":"<section class=\"full\"><h2>Scroll on</h2></section><div class=\"xfx-genie\" data-xfx-genie data-target=\"50\"><section class=\"xfx-genie-card full\" style=\"background:#1667ff;color:#fff\"><h2>This chapter folds away</h2></section></div><section class=\"full\"><h2>And the next one is here</h2></section>","css":":host{--font-display:\"Unbounded\",var(--font-body)}\n/* ProUI fx: genie scroll */\n.xfx-genie { height: 220cqh; position: relative; }\n.xfx-genie-card { position: sticky; top: 0; height: 100cqh; transform-origin: 50% 100%; will-change: clip-path, transform; }\n@media (prefers-reduced-motion: reduce) { .xfx-genie { height: auto; } .xfx-genie-card { position: static; height: auto; min-height: 100cqh; } }\n","play":"scroll","scroll":true,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: genie scroll. The section pinches toward a point and slides into it as you scroll past.
// Usage: <div class="xfx-genie" data-xfx-genie data-target="50"><section class="xfx-genie-card">…</section></div>
// data-target: horizontal position of the point in percent (50 = centre).
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const wrap of document.querySelectorAll('[data-xfx-genie]')) {
    const card = wrap.querySelector('.xfx-genie-card'), tx = +(wrap.dataset.target || 50);
    let frame = 0;
    const ease = (t) => t * t * (3 - 2 * t);
    const update = () => {
      frame = 0;
      const r = wrap.proRect(), t = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      const a = ease(Math.min(1, t * 2)), b = ease(Math.max(0, t * 2 - 1));   // pinch, then slide in
      const bl = tx * a, br = 100 - (100 - tx) * a;                           // bottom corners move to the target
      card.style.clipPath = `polygon(${(tx * b * .9).toFixed(2)}% ${(b * 100).toFixed(2)}%, ${(100 - (100 - tx) * b * .9).toFixed(2)}% ${(b * 100).toFixed(2)}%, ${br.toFixed(2)}% 100%, ${bl.toFixed(2)}% 100%)`;
      card.style.transform = `translateY(${(b * 18).toFixed(2)}%) scale(${(1 - b * .35).toFixed(3)})`;
      card.style.opacity = (1 - Math.max(0, b - .8) * 5).toFixed(3);
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    update();
  }
})();

}
}}));