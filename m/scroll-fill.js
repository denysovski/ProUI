PUI("scroll-fill",Object.assign({"html":"<div style=\"height:45cqh\"></div><p class=\"stmt\" data-xfx-fill style=\"padding:0 40px\">The gap between how good your work is and how good it looks costs you a client every single week.</p><div style=\"height:42cqh\"></div>","css":":host{--font-display:\"Bricolage Grotesque\",var(--font-body)}\n/* ProUI fx: scroll fill. A statement fills from grey to ink word by word as it crosses the screen. */\n[data-xfx-fill] .xfx-fw { color: color-mix(in oklab, currentColor calc(18% + var(--f, 0) * 82%), transparent); transition: color .2s linear; }\n@media (prefers-reduced-motion: reduce) { [data-xfx-fill] .xfx-fw { color: inherit; } }\n","play":"scroll","scroll":true,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: scroll fill. Usage: <p data-xfx-fill>The gap between how good you are and how good you look…</p>
(() => {
  for (const el of document.querySelectorAll('[data-xfx-fill]')) {
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', words.join(' '));
    el.innerHTML = words.map((w) => `<span class="xfx-fw" aria-hidden="true">${w.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</span>`).join(' '); // proui-ignore SEC-06: words escaped
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) continue;
    const spans = [...el.children];
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.proRect();
      // 0 when the top enters at 85 % of the screen, 1 when the bottom reaches 40 %
      const t = Math.min(1, Math.max(0, (window.innerHeight * .85 - r.top) / (r.height + window.innerHeight * .45)));
      spans.forEach((s, i) => s.style.setProperty('--f', Math.min(1, Math.max(0, t * spans.length - i)).toFixed(3)));
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    update();
  }
})();

}
}}));