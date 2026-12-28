// ProUI fx: traveling tooltip. <div data-xfx-tips><button data-tip="Copy link">Copy</button> <button data-tip="Share with team">Share</button></div>
// Opens after 350 ms on the first button, at once on the next ones. Stays inside the window (IX-29). Works on keyboard focus; Escape hides it.
(() => {
  const tip = Object.assign(document.createElement('div'), { className: 'xfx-tip', id: 'xfx-tip' }); tip.setAttribute('role', 'tooltip'); document.body.append(tip);
  let t, on = null;
  const show = (b) => {
    const was = on; on = b; b.setAttribute('aria-describedby', 'xfx-tip'); was?.removeAttribute('aria-describedby'); if (was === b) b.setAttribute('aria-describedby', 'xfx-tip');
    const old = tip.offsetWidth; tip.removeAttribute('data-move'); tip.style.width = 'auto'; tip.textContent = b.dataset.tip; const w = Math.ceil(tip.getBoundingClientRect().width), h = tip.offsetHeight, r = b.getBoundingClientRect();
    const x = Math.min(innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2)), y = r.top - h - 10 < 8 ? r.bottom + 10 : r.top - h - 10;
    if (was && tip.hasAttribute('data-show')) { tip.style.width = old + 'px'; tip.offsetWidth; tip.setAttribute('data-move', ''); }
    tip.style.boxSizing = 'border-box'; tip.style.width = w + 'px'; tip.style.transform = `translate(${x}px, ${y}px)`; tip.setAttribute('data-show', '');
  };
  const hide = () => { clearTimeout(t); on?.removeAttribute('aria-describedby'); on = null; tip.removeAttribute('data-show'); };
  const over = (e) => { const b = e.target.closest?.('[data-xfx-tips] [data-tip]'); clearTimeout(t); if (!b) { if (on) t = setTimeout(hide, 90); return; } on || e.type === 'focusin' ? show(b) : (t = setTimeout(show, 350, b)); };
  addEventListener('pointerover', (e) => e.pointerType !== 'touch' && over(e)); addEventListener('focusin', over); addEventListener('focusout', hide); addEventListener('scroll', hide, { passive: true, capture: true }); addEventListener('keydown', (e) => e.key === 'Escape' && hide());
})();
