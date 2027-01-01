PUI("dock-menu",Object.assign({"html":"<div data-xfx-recede><header class=\"pg-hero\" style=\"background-image:url('img/plate-1.webp')\"><h1>Studio set</h1></header><section class=\"pg-txt\"><p>We make things that are used every day, so we look at the small parts for longer than anybody asks us to.</p><p>The material, the edge, the sound it makes when you put it down.</p></section><section class=\"pg-two\"><img src=\"img/plate-2.webp\" alt=\"\"><img src=\"img/plate-3.webp\" alt=\"\"></section><section class=\"pg-txt\"><p>Come by. The door is open from nine, and there is always coffee.</p></section></div><div class=\"xfx-dock\" data-xfx-dock><div class=\"xfx-dock-panel\" id=\"dock-panel\"><div class=\"xfx-dock-content\"><p class=\"xfx-dock-label\">Menu</p><ul><li><a href=\"#\">Homepage</a></li><li><a href=\"#\">Works</a></li><li><a href=\"#\">Services</a></li><li><a href=\"#\">Contact</a></li></ul><hr class=\"xfx-dock-rule\"><p class=\"xfx-dock-label\">Social</p><ul><li><a href=\"#\">Instagram</a></li><li><a href=\"#\">LinkedIn</a></li></ul><a class=\"xfx-dock-cta\" href=\"#\">Pitchdeck</a></div></div><button class=\"xfx-dock-bar\" aria-expanded=\"false\" aria-controls=\"dock-panel\" aria-label=\"Open menu\">Menu<span class=\"xfx-dock-lines\" aria-hidden=\"true\"><i></i><i></i><i></i></span><span class=\"xfx-dock-pill\" aria-hidden=\"true\"><span>Homepage</span><span>Close</span></span></button></div>","css":"\n/* ProUI fx: dock menu. A dark pill at the bottom centre that grows upward into a frosted panel while the\n   page behind recedes (scale .976 under a 35 % veil). Idea from unanim.studio, rebuilt from scratch. Nothing is blurred and nothing but\n   transform, opacity and the clip moves, so it stays smooth on a slow phone too: the panel leads, the links land a beat later. */\n.xfx-dock { --dock-w: 266px; --dock-h: 48px; --panel-w: 285px; --panel-h: 460px;\n  --sheet: var(--ease-lead, cubic-bezier(.2,0,0,1)); --rise: var(--ease-land, cubic-bezier(.19,1,.22,1)); --shut: var(--ease-leave, cubic-bezier(.4,0,.2,1));\n  position: fixed; left: 50%; bottom: 20px; z-index: 60; width: var(--dock-w); translate: -50% 0; color: #fff; font: 500 14px/1 var(--font-body, system-ui, sans-serif); }\n.xfx-dock-bar { position: relative; z-index: 2; display: flex; align-items: center; width: 100%; height: var(--dock-h); padding: 0 6px 0 22px;\n  border: 0; border-radius: 99px; background: var(--dock-bar, #28282c); color: inherit; font: inherit; cursor: pointer; transition: transform .12s var(--ease-land, cubic-bezier(.23,1,.32,1)); }\n.xfx-dock-bar:active { transform: scale(.97); }\n.xfx-dock-bar:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }\n.xfx-dock-lines { position: relative; width: 20px; height: 11px; margin-left: auto; margin-right: 14px; transition: transform .6s var(--rise); }\n.xfx-dock-lines i { position: absolute; left: 0; width: 100%; height: 1.2px; background: currentColor; transition: transform .5s var(--rise), opacity .2s; }\n.xfx-dock-lines i:nth-child(1) { top: 0; } .xfx-dock-lines i:nth-child(2) { top: 5px; } .xfx-dock-lines i:nth-child(3) { top: 10px; }\n.xfx-dock-pill { position: relative; overflow: hidden; height: 34px; min-width: 88px; padding: 0 14px; border-radius: 99px; background: #fff; color: #111; }\n.xfx-dock-pill span { position: absolute; inset: 0; display: grid; place-items: center; transition: transform .5s var(--rise); }\n.xfx-dock-pill span + span { transform: translateY(100%); }\n.xfx-dock.is-open .xfx-dock-lines { transform: rotate(90deg); }\n.xfx-dock.is-open .xfx-dock-lines i:nth-child(1) { transform: translateY(5px) rotate(45deg) scaleX(.8); }\n.xfx-dock.is-open .xfx-dock-lines i:nth-child(2) { opacity: 0; transform: scaleX(0); }\n.xfx-dock.is-open .xfx-dock-lines i:nth-child(3) { transform: translateY(-5px) rotate(-45deg) scaleX(.8); }\n.xfx-dock.is-open .xfx-dock-pill span:first-child { transform: translateY(-100%); }\n.xfx-dock.is-open .xfx-dock-pill span + span { transform: none; }\n\n.xfx-dock-panel { position: absolute; left: -3px; bottom: -3px; z-index: 1; width: var(--panel-w); height: var(--panel-h); padding: 22px 22px calc(var(--dock-h) + 30px);\n  border-radius: 20px 20px 29px 29px; background: var(--dock-panel, #18181b); will-change: clip-path;\n  clip-path: inset(calc(100% - var(--dock-h) - 6px) 0 0 round 20px 20px 29px 29px); visibility: hidden;\n  transition: clip-path .34s var(--shut), visibility 0s linear .34s; }\n.xfx-dock.is-open .xfx-dock-panel { clip-path: inset(0 round 20px 20px 29px 29px); visibility: visible; transition: clip-path var(--t-signature, .65s) var(--sheet), visibility 0s; }\n.xfx-dock-label { margin: 0 0 14px; font-size: 12px; font-weight: 400; opacity: .6; }\n.xfx-dock-panel ul { margin: 0 0 22px; padding: 0; list-style: none; }\n.xfx-dock-panel a { display: inline-block; padding: 3px 0; color: inherit; text-decoration: none; font-size: 17px; line-height: 1.05;\n  opacity: 0; transform: translateY(14px); transition: opacity .14s var(--shut), transform 0s .34s; }\n.xfx-dock.is-open .xfx-dock-panel a { opacity: 1; transform: none; transition: opacity var(--t-land, 1s) var(--rise), transform var(--t-land, 1s) var(--rise); transition-delay: calc(var(--beat, .12s) + var(--i, 0) * 40ms); }\n.xfx-dock-panel a:focus-visible { outline: 0; text-decoration: underline; text-underline-offset: 4px; }\n.xfx-dock-panel .xfx-dock-cta:focus-visible { box-shadow: 0 0 0 2px var(--dock-panel, #18181b), 0 0 0 4px #fff; text-decoration: none; }\n.xfx-dock-rule { height: 0; margin: 0 0 18px; border: 0; border-top: 1px solid #ffffff2e; }\n.xfx-dock-panel .xfx-dock-cta { position: absolute; left: 22px; right: 22px; bottom: calc(var(--dock-h) + 22px); display: grid; place-items: center; height: 44px; padding: 0; border-radius: 99px; background: #fff; color: #111; font-size: 16px; }\n\n/* the page behind: wrap it in [data-xfx-recede] */\n[data-xfx-recede] { transition: scale .34s var(--ease-leave, cubic-bezier(.4,0,.2,1)); transform-origin: 50% 50cqh; }\n.body.xfx-dock-open [data-xfx-recede] { scale: .976; will-change: scale; transition: scale var(--t-signature, .65s) var(--ease-lead, cubic-bezier(.2,0,0,1)); }\n.xfx-dock-veil { position: fixed; inset: 0; z-index: 55; background: rgba(0,0,0,.35); opacity: 0; pointer-events: none; transition: opacity .34s; }\n.body.xfx-dock-open .xfx-dock-veil { opacity: 1; pointer-events: auto; transition: opacity .64s; }\n.body.xfx-dock-open { background: #0c0c0c; }\n\n@container (max-width: 767px) {\n  .xfx-dock { --dock-w: calc(100cqw - 24px); --panel-w: calc(100cqw - 18px); bottom: 12px; }\n  .xfx-dock-panel { height: auto; min-height: 372px; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .xfx-dock *, .xfx-dock-panel, [data-xfx-recede], .xfx-dock-veil { transition-duration: .01s !important; transition-delay: 0s !important; }\n  .body.xfx-dock-open [data-xfx-recede] { scale: none; }\n}\n","play":"","scroll":false,"tap":[[".xfx-dock-bar"],2600],"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: dock menu. Markup:
// <div class="xfx-dock" data-xfx-dock>
//   <div class="xfx-dock-panel" id="dock-panel"><div class="xfx-dock-content">
//     <p class="xfx-dock-label">Menu</p><ul><li><a href="/">Homepage</a></li>…</ul><hr class="xfx-dock-rule">
//     <p class="xfx-dock-label">Social</p><ul>…</ul><a class="xfx-dock-cta" href="/deck.pdf">Pitchdeck</a></div></div>
//   <button class="xfx-dock-bar" aria-expanded="false" aria-controls="dock-panel">Menu
//     <span class="xfx-dock-lines" aria-hidden="true"><i></i><i></i><i></i></span>
//     <span class="xfx-dock-pill" aria-hidden="true"><span>Homepage</span><span>Close</span></span></button>
// </div>
// Wrap the rest of the page in <div data-xfx-recede>. Escape closes, focus stays inside while open.
(() => {
  for (const dock of document.querySelectorAll('[data-xfx-dock]')) {
    const bar = dock.querySelector('.xfx-dock-bar');
    const panel = dock.querySelector('.xfx-dock-panel');
    const veil = document.createElement('div');
    veil.className = 'xfx-dock-veil';
    document.body.append(veil);
    const links = [...panel.querySelectorAll('a')];
    links.forEach((a, i) => a.style.setProperty('--i', i));
    panel.inert = true;
    const page = document.querySelector('[data-xfx-recede]');
    panel.tabIndex = -1; panel.style.outline = '0';
    const set = (open, byKey) => {
      if (open && page) page.style.transformOrigin = `50% ${window.scrollY - page.offsetTop + window.innerHeight / 2}px`;
      dock.classList.toggle('is-open', open);
      document.documentElement.classList.toggle('xfx-dock-open', open);
      bar.setAttribute('aria-expanded', String(open));
      bar.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      panel.inert = !open;
      if (open) (byKey ? links[0] : panel).focus({ preventScroll: true }); // at once, never in the middle of the movement; the ring only for the keyboard
    };
    bar.addEventListener('click', (e) => set(!dock.classList.contains('is-open'), e.isTrusted && e.detail === 0));
    veil.addEventListener('click', () => set(false));
    links.forEach((a) => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', (e) => {
      if (!dock.classList.contains('is-open')) return;
      if (e.key === 'Escape') { set(false); bar.focus(); }
      if (e.key === 'Tab') {
        const f = [...links, bar];
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
  }
})();

}
}}));