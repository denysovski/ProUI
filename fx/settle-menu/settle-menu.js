// ProUI fx: settle menu. Original ProUI code. Opens and closes; the movement itself is in the CSS, so it can turn round half way.
// <nav class="xfx-settle" aria-label="Main">
//   <div class="xfx-settle-box">
//     <div class="xfx-settle-in" id="menu"><ul class="xfx-settle-main"><li><a href="/">Home</a></li>…</ul><ul class="xfx-settle-side"><li><a>…</a></li></ul></div>
//     <div class="xfx-settle-bar"><a class="xfx-settle-brand" href="/">Studio</a><button type="button" aria-controls="menu" aria-expanded="false" data-open="Menu" data-close="Close">Menu</button></div>
//   </div>
// </nav>
(() => {
  document.querySelectorAll('.xfx-settle').forEach((nav) => {
    const b = nav.querySelector('button'), box = nav.querySelector('.xfx-settle-in'); nav.querySelectorAll('.xfx-settle-in li').forEach((li, i) => li.style.setProperty('--i', i));
    const set = (open) => { nav.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open); b.textContent = open ? b.dataset.close || 'Close' : b.dataset.open || 'Menu'; box.inert = !open; };
    set(false); b.addEventListener('click', () => set(!nav.classList.contains('is-open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); b.focus(); } });
    document.addEventListener('pointerdown', (e) => { if (!nav.contains(e.target)) set(false); });
    box.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  });
})();
