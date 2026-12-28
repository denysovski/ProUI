// ProUI fx: morphing accordion. Original ProUI code. Real buttons with aria-expanded and regions.
// <div class="xfx-ga" data-xfx-ga><div class="xfx-ga-item"><button class="xfx-ga-q"><span>Question?</span><span>+</span></button>
//   <div class="xfx-ga-a"><div><p>Answer.</p></div></div></div>…</div>
(() => {
  if (!document.getElementById('xfx-goo')) document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="xfx-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"/></filter></svg>');
  document.querySelectorAll('[data-xfx-ga] .xfx-ga-item').forEach((item, n) => {
    const q = item.querySelector('.xfx-ga-q'), a = item.querySelector('.xfx-ga-a');
    item.insertAdjacentHTML('afterbegin', '<div class="xfx-ga-bg" aria-hidden="true"><i></i><i></i></div>');
    const bg = item.querySelector('.xfx-ga-bg i:last-child');
    a.id ||= `ga-${n}`; q.setAttribute('aria-controls', a.id); q.setAttribute('aria-expanded', 'false'); a.setAttribute('role', 'region');
    q.onclick = () => {
      const open = !item.classList.contains('is-open'), h = a.firstElementChild.offsetHeight;
      item.classList.toggle('is-open', open); q.setAttribute('aria-expanded', String(open));
      a.style.height = (open ? h : 0) + 'px'; bg.style.setProperty('--h', h - 8 + 'px');
    };
    new ResizeObserver(() => { if (item.classList.contains('is-open')) { const h = a.firstElementChild.offsetHeight; a.style.height = h + 'px'; bg.style.setProperty('--h', h - 8 + 'px'); } }).observe(a.firstElementChild);
  });
})();
