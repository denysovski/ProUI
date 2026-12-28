// ProUI fx: blurred page slide. <div data-xfx-steps><section id="pick">…<button data-go="amount"></section><section id="amount" hidden>…<button data-go="pick" data-back></section></div>
// Fires "xfx:step" with { id } so the address can be updated (NV-09).
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-go]'), box = b?.closest('[data-xfx-steps]'); if (!box) return;
  const now = [...box.children].find((x) => !x.hidden && !x.hasAttribute('data-out')), next = document.getElementById(b.dataset.go); if (!next || next === now) return;
  box.style.setProperty('--dir', b.hasAttribute('data-back') ? -1 : 1);
  now.setAttribute('data-out', ''); now.inert = true; next.hidden = false; next.inert = false; next.setAttribute('data-in', '');
  now.addEventListener('animationend', () => { now.hidden = true; now.removeAttribute('data-out'); }, { once: true });
  next.addEventListener('animationend', () => next.removeAttribute('data-in'), { once: true });
  (next.querySelector('h1,h2,h3,[data-focus]') || next).setAttribute('tabindex', '-1'); (next.querySelector('h1,h2,h3,[data-focus]') || next).focus({ preventScroll: true });
  box.dispatchEvent(new CustomEvent('xfx:step', { bubbles: true, detail: { id: next.id } }));
});
