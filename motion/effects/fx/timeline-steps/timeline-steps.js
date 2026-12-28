// ProUI fx: timeline steps. Original ProUI code. Scroll picks the active step; the wipe runs on its own clock.
// <section class="xfx-ts" data-xfx-ts><div class="xfx-ts-frame"><img src="1.jpg" alt="…" style="--focus:30% 40%">…</div>
//   <div class="xfx-ts-steps"><article class="xfx-ts-step"><h3>Brief</h3><p>…</p></article>…</div></section>
(() => {
  for (const root of document.querySelectorAll('[data-xfx-ts]')) {
    const imgs = [...root.querySelectorAll('.xfx-ts-frame img')], steps = [...root.querySelectorAll('.xfx-ts-step')];
    let cur = -1;
    const set = (i) => {
      if (i === cur) return; const back = i < cur; cur = i;
      steps.forEach((s, j) => s.classList.toggle('is-on', j === i));
      imgs.forEach((im, j) => { im.classList.toggle('is-off', back && j > i); im.classList.toggle('is-on', j <= i); im.style.zIndex = j; });
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && set(steps.indexOf(e.target))), { rootMargin: '-50% 0px -50% 0px' });
    steps.forEach((s) => io.observe(s)); set(0);
  }
})();
