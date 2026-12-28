// ProUI fx: rebus headline. Original ProUI code. Adds a staggered pop-in when the headline enters the screen.
// <h2 class="xfx-rb" data-xfx-rb aria-label="Sleep, lofi beats, calming piano…">
//   <span class="xfx-rb-line"><span>Sleep</span><span class="xfx-rb-img"><img src="a.jpg" alt=""></span><span>Lofi beats</span></span>…</h2>
// Put the full sentence in aria-label when pictures replace words.
(() => {
  for (const h of document.querySelectorAll('[data-xfx-rb]')) {
    [...h.querySelectorAll('.xfx-rb-line > *')].forEach((el, i) => { el.classList.add('xfx-rb-pop'); el.style.setProperty('--i', i); });
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { h.classList.add('is-in'); io.disconnect(); } }, { threshold: .3 }).observe(h);
  }
})();
