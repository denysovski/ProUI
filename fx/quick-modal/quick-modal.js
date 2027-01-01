// ProUI fx: fast-exit modal. <button data-open="ask">…</button> <dialog id="ask" data-xfx-modal aria-labelledby="ask-t">… <button data-close>Cancel</button></dialog>
// Escape, a tap outside and [data-close] all close it; the browser returns the focus to the button.
document.addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]'); if (o) { const h = document.documentElement; h.toggleAttribute('data-bar', innerWidth > h.clientWidth); return document.getElementById(o.dataset.open)?.showModal(); }
  if (e.target.closest('[data-close]')) return e.target.closest('dialog')?.close();
  if (e.target.matches('dialog[data-xfx-modal]')) { const r = e.target.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close(); }
});
