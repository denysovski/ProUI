PUI("roll-link",Object.assign({"html":"<nav class=\"big-links\" aria-label=\"Main\"><a class=\"xfx-roll\" data-xfx-roll href=\"#\">Projects</a><a class=\"xfx-roll\" data-xfx-roll href=\"#\">About us</a><a class=\"xfx-roll\" data-xfx-roll href=\"#\">Say hello</a></nav>","css":":host{--font-display:\"Instrument Serif\",var(--font-body)}\n/* ProUI fx: roll link. Letters roll up one after another on hover or focus; a copy rolls in from below. */\n.xfx-roll { display: inline-flex; overflow: hidden; line-height: 1.2; text-decoration: none; color: inherit; vertical-align: bottom; }\n.xfx-roll .xfx-roll-char { display: inline-block; position: relative; white-space: pre;\n  transition: transform .45s cubic-bezier(.65, 0, .35, 1); transition-delay: calc(var(--ci) * 18ms); }\n.xfx-roll .xfx-roll-char::after { content: attr(data-c); position: absolute; left: 0; top: 100%; }\n.xfx-roll:is(:is(:hover, .hov), :focus-visible) .xfx-roll-char { transform: translateY(-100%); }\n@media (prefers-reduced-motion: reduce) { .xfx-roll .xfx-roll-char { transition: none; } .xfx-roll:is(:is(:hover, .hov), :focus-visible) .xfx-roll-char { transform: none; } .xfx-roll:is(:is(:hover, .hov), :focus-visible) { text-decoration: underline; } }\n","play":"","scroll":false,"tap":0,"hand":".big-links a:nth-child(1), .big-links a:nth-child(2), .big-links a:nth-child(3), out","reload":0,"z":1.6,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: roll link. Usage: <a class="xfx-roll" data-xfx-roll href="/work">Work</a>
// Splits the label into letters for the animation and keeps the real text for screen readers.
(() => {
  for (const el of document.querySelectorAll('[data-xfx-roll]')) {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', el.getAttribute('aria-label') || text);
    el.textContent = '';
    [...text].forEach((c, i) => {
      const s = document.createElement('span');
      s.className = 'xfx-roll-char'; s.textContent = c; s.dataset.c = c; s.style.setProperty('--ci', i);
      s.setAttribute('aria-hidden', 'true');
      el.append(s);
    });
  }
})();

}
}}));