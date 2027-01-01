PUI("hide-header",Object.assign({"html":"<header class=\"xfx-hide-header bar\" data-xfx-hide-header data-threshold=\"30\"><b>Hollow</b><nav><a href=\"#\">Shop</a><a href=\"#\">Stories</a><a href=\"#\">Visit</a></nav></header><header class=\"pg-hero\" style=\"background-image:url('img/plate-1.webp')\"><h1>Made to be used</h1></header><section class=\"pg-txt\" style=\"padding-bottom:22cqh\"><p>We make things that are used every day, so we look at the small parts for longer than anybody asks us to.</p></section>","css":":host{--font-display:\"Gloock\",var(--font-body)}\n/* ProUI fx: hide header. Gone at once on the way down, back a little softer on the way up, always shown near the top. */\n.xfx-hide-header { position: sticky; top: 0; z-index: 50; transition: transform .42s var(--ease-land, cubic-bezier(.16,1,.3,1)); will-change: transform; } .xfx-hide-header.is-hidden { transform: translate3d(0, -101%, 0); transition: transform .24s cubic-bezier(.4, 0, .6, 1); } .xfx-hide-header:has(:focus-visible) { transform: none; }\n@media (prefers-reduced-motion: reduce) { .xfx-hide-header { transition: none !important; } }\n","play":"updown","scroll":true,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: hide header. Usage: <header class="xfx-hide-header" data-xfx-hide-header data-threshold="60">…</header>
(() => {
  for (const h of document.querySelectorAll('[data-xfx-hide-header]')) {
    const threshold = parseFloat(h.dataset.threshold || '60');
    let last = window.scrollY, frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY, d = y - last;
      if (Math.abs(d) < 2) return;
      h.classList.toggle('is-hidden', d > 0 && y > threshold && !document.documentElement.matches('[data-menu-open]'));
      last = y;
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
  }
})();

}
}}));