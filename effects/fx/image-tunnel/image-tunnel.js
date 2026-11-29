// ProUI fx: image tunnel. Project images sit on the walls of a square tunnel; scrolling flies the camera through it.
// Usage: <section class="xfx-itunnel" data-xfx-itunnel><div class="xfx-itunnel-view"><div class="xfx-itunnel-world">
//          <a href="/work/a"><img src="a.jpg" alt="Project A"></a> … (8 to 24 links) </div></div></section>
// The links stay in the page in order, so keyboard and screen readers get a normal list.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const sec of document.querySelectorAll('[data-xfx-itunnel]')) {
    const world = sec.querySelector('.xfx-itunnel-world'), items = [...world.children];
    const depth = 520;                                   // px between two images along the tunnel
    items.forEach((el, i) => {
      const wall = i % 4, side = ['left', 'top', 'right', 'bottom'][wall];
      el.dataset.wall = side;
      el.style.setProperty('--z', `${-i * depth / 2 - 300}px`);
      el.style.setProperty('--shift', `${((i * 37) % 60) - 30}%`);
    });
    sec.style.setProperty('--xfx-itunnel-len', Math.max(2, items.length * .35).toFixed(1));
    if (reduce) continue;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = sec.getBoundingClientRect(), t = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      world.style.setProperty('--cam', `${t * (items.length * depth / 2 + 200)}px`);
    };
    addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    update();
  }
})();
