PUI("travel-tip",Object.assign({"html":"<div class=\"mid\"><div data-xfx-tips><button type=\"button\" class=\"btn big\" data-tip=\"Copy link\">Copy</button> <button type=\"button\" class=\"btn big\" data-tip=\"Share with the team\">Share</button> <button type=\"button\" class=\"btn big\" data-tip=\"More options\">More</button></div></div>","css":"\n/* ProUI fx: traveling tooltip. One tooltip for the whole group; it slides to the button you are on and changes its words. */\n.xfx-tip { position: fixed; left: 0; top: 0; z-index: 90; margin: 0; padding: 8px 13px; border: 0; border-radius: 11px; background: var(--tip-bg, #fff); color: var(--tip-ink, #111); font-family: inherit; font-weight: 500; font-size: 14px; line-height: 1.25; white-space: nowrap; box-shadow: 0 6px 22px rgba(0,0,0,.14), 0 0 0 1px rgba(0,0,0,.05); pointer-events: none; opacity: 0; transition: opacity .14s; }\n.xfx-tip[data-show] { opacity: 1; } .xfx-tip[data-move] { transition: opacity .14s, transform .3s cubic-bezier(.2,.9,.25,1), width .3s cubic-bezier(.2,.9,.25,1); }\n@media (prefers-reduced-motion: reduce) { .xfx-tip[data-move] { transition: opacity .14s; } }\n","play":"","scroll":false,"tap":0,"hand":"button:nth-of-type(1), button:nth-of-type(2), button:nth-of-type(3), out","reload":0,"z":0,"rect":"1"},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx: traveling tooltip. <div data-xfx-tips><button data-tip="Copy link">Copy</button> <button data-tip="Share with team">Share</button></div>
// Opens after 350 ms on the first button, at once on the next ones. Stays inside the window (IX-29). Works on keyboard focus; Escape hides it.
(() => {
  const tip = Object.assign(document.createElement('div'), { className: 'xfx-tip', id: 'xfx-tip' }); tip.setAttribute('role', 'tooltip'); document.body.append(tip);
  let t, on = null;
  const show = (b) => {
    const was = on; on = b; b.setAttribute('aria-describedby', 'xfx-tip'); was?.removeAttribute('aria-describedby'); if (was === b) b.setAttribute('aria-describedby', 'xfx-tip');
    const old = tip.offsetWidth; tip.removeAttribute('data-move'); tip.style.width = 'auto'; tip.textContent = b.dataset.tip; const w = Math.ceil(tip.proRect().width), h = tip.offsetHeight, r = b.proRect();
    const x = Math.min(window.innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2)), y = r.top - h - 10 < 8 ? r.bottom + 10 : r.top - h - 10;
    if (was && tip.hasAttribute('data-show')) { tip.style.width = old + 'px'; tip.offsetWidth; tip.setAttribute('data-move', ''); }
    tip.style.boxSizing = 'border-box'; tip.style.width = w + 'px'; tip.style.transform = `translate(${x}px, ${y}px)`; tip.setAttribute('data-show', '');
  };
  const hide = () => { clearTimeout(t); on?.removeAttribute('aria-describedby'); on = null; tip.removeAttribute('data-show'); };
  const over = (e) => { const b = e.target.closest?.('[data-xfx-tips] [data-tip]'); clearTimeout(t); if (!b) { if (on) t = setTimeout(hide, 90); return; } on || e.type === 'focusin' ? show(b) : (t = setTimeout(show, 350, b)); };
  addEventListener('pointerover', (e) => e.pointerType !== 'touch' && over(e)); addEventListener('focusin', over); addEventListener('focusout', hide); addEventListener('scroll', hide, { passive: true, capture: true }); addEventListener('keydown', (e) => e.key === 'Escape' && hide());
})();

}
}}));