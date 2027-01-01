PUI("filter-swap",Object.assign({"html":"<div style=\"padding:24px\"><div class=\"chips\"><button data-xfx-filter-btn=\"*\" aria-pressed=\"true\">All</button><button data-xfx-filter-btn=\"blue\" aria-pressed=\"false\">Blue</button><button data-xfx-filter-btn=\"grey\" aria-pressed=\"false\">Grey</button><button data-xfx-filter-btn=\"black\" aria-pressed=\"false\">Black</button></div><ul class=\"xfx-filter pics\" data-xfx-filter><li data-tags=\"blue\"><img src=\"img/plate-1.webp\" alt=\"\"></li><li data-tags=\"grey\"><img src=\"img/plate-2.webp\" alt=\"\"></li><li data-tags=\"black\"><img src=\"img/plate-3.webp\" alt=\"\"></li><li data-tags=\"blue\"><img src=\"img/plate-4.webp\" alt=\"\"></li><li data-tags=\"blue\"><img src=\"img/plate-5.webp\" alt=\"\"></li><li data-tags=\"grey\"><img src=\"img/plate-6.webp\" alt=\"\"></li><li data-tags=\"blue\"><img src=\"img/plate-7.webp\" alt=\"\"></li><li data-tags=\"grey\"><img src=\"img/plate-8.webp\" alt=\"\"></li></ul></div>","css":"\n/* ProUI fx: filter swap. The one transition for filtering a grid or list (rule MO-29).\n   The shown items fade out and drop 14 px, the set swaps after 260 ms, then the new items fade in\n   rising 14 px, 45 ms apart. Nothing grows, scales, clips or shuffles.\n   Markup: <ul class=\"xfx-filter\" data-xfx-filter> <li data-tags=\"web print\">…</li> … </ul>\n           <button data-xfx-filter-btn=\"web\" aria-pressed=\"false\">Web</button> (value \"*\" shows all) */\n.xfx-filter > * {\n  transition: opacity 450ms var(--ease-land, cubic-bezier(0.22, 1, 0.36, 1)), transform 600ms var(--ease-land, cubic-bezier(0.22, 1, 0.36, 1));\n}\n.xfx-filter > .is-out {\n  opacity: 0;\n  transform: translateY(14px);\n}\n.xfx-filter > [hidden] {\n  display: none;\n}\n@media (prefers-reduced-motion: reduce) {\n  .xfx-filter > * {\n    transition: none;\n  }\n}\n","play":"","scroll":false,"tap":[[".chips button:nth-child(2)",".chips button:nth-child(3)",".chips button:nth-child(4)",".chips button:nth-child(1)"],1800],"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: filter swap. Usage: see filter-swap.css. Buttons carry data-xfx-filter-btn="<tag>" ("*" = all),
// items carry data-tags="<tag> <tag>". One list per page by default; pass a root to filterSwap() for more.
// Timing: out 450/600 ms, swap at 260 ms, in with a 45 ms stagger (React or Vue: same classes, same timings).
(() => {
  const OUT = 260, STEP = 45;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function filterSwap(list = document.querySelector('[data-xfx-filter]'), buttons = document.querySelectorAll('[data-xfx-filter-btn]')) {
    if (!list) return;
    const items = [...list.children];
    let current = null, timer = 0;
    const match = (el, f) => f === '*' || (' ' + (el.dataset.tags || '') + ' ').includes(' ' + f + ' ');
    function apply(f) {
      if (f === current) return;
      current = f;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.xfxFilterBtn === f)));
      clearTimeout(timer);
      const show = items.filter((el) => match(el, f));
      if (reduce()) { items.forEach((el) => { el.hidden = !match(el, f); el.classList.remove('is-out'); }); return; }
      items.forEach((el) => { if (!el.hidden) el.classList.add('is-out'); });   // 1. the shown set fades out
      timer = setTimeout(() => {                                                // 2. swap
        items.forEach((el) => { el.hidden = !match(el, f); });
        show.forEach((el, i) => {                                               // 3. new set rises in, one by one
          el.classList.add('is-out');
          requestAnimationFrame(() => setTimeout(() => el.classList.remove('is-out'), i * STEP));
        });
      }, OUT);
    }
    buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.xfxFilterBtn)));
    const first = [...buttons].find((b) => b.getAttribute('aria-pressed') === 'true');
    apply(first ? first.dataset.xfxFilterBtn : '*');
  }
  window.filterSwap = filterSwap;
  filterSwap();
})();

}
}}));