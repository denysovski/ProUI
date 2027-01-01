PUI("blur-lines",Object.assign({"html":"<div class=\"mid\"><h2 class=\"stmt\" data-xfx-lines style=\"text-align:center;text-wrap:balance;max-width:22ch;font-size:clamp(30px,6.6cqw,58px)\">Guided by a clear point of view, small companies stand out and stay that way.</h2></div>","css":":host{--font-display:\"Newsreader\",var(--font-body)}\n/* ProUI fx: blur lines. Text comes into focus word by word: from a real blur, half a line lower, each line a beat after the one above. Blocks with data-xfx-blur-in come through the blur as a whole. */\n[data-xfx-lines] .xfx-word { display: inline-block; text-indent: 0; } .xfx-lines-ready [data-xfx-lines] .xfx-word, .xfx-lines-ready [data-xfx-blur-in] { opacity: 0; filter: blur(16px); transform: translateY(.55em); transition: opacity .3s var(--ease-leave, ease), filter .3s var(--ease-leave, ease), transform 0s .3s; }\n/* hidden only once the script runs, so the text is never lost without JS (SL-72) */\n.xfx-lines-ready [data-xfx-lines].is-in .xfx-word, .xfx-lines-ready [data-xfx-blur-in].is-in { opacity: 1; filter: blur(0); transform: none; transition: opacity 1s var(--ease-land, cubic-bezier(.19,1,.22,1)), filter 1.1s var(--ease-land, cubic-bezier(.19,1,.22,1)), transform 1.2s var(--ease-land, cubic-bezier(.19,1,.22,1)); transition-delay: calc(var(--line, 0) * 150ms + var(--n, 0) * 45ms + var(--i, 0) * 80ms); }\n@media (prefers-reduced-motion: reduce) { [data-xfx-lines] .xfx-word, [data-xfx-blur-in] { transition: none !important; opacity: 1 !important; filter: none !important; transform: none !important; } }\n","play":"","scroll":false,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{window.demo=async w=>{const h=document.querySelector("h2"),T=["Good work is quiet at first, and then you cannot stop looking at it.","Guided by a clear point of view, small companies stand out and stay that way."];for(let i=0;;i++){await w(4200);await xfxLines(h,T[i%2])}}
}
{// ProUI fx: blur lines. Usage: <h2 data-xfx-lines>Guided by our vision…</h2>, <p data-xfx-blur-in>…</p>
// xfxLines(el) plays it again, xfxLines(el, 'New text') with other words. Words are wrapped once; line numbers are measured after fonts load and again on resize.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('xfx-lines-ready');
  const targets = [...document.querySelectorAll('[data-xfx-lines]')], split = (el, text) => { text = text.trim().replace(/\s+/g, ' '); el.setAttribute('aria-label', text); if (!/^H[1-6]$/.test(el.tagName)) el.setAttribute('role', 'text'); el.textContent = ''; text.split(' ').forEach((w, i, all) => { const s = document.createElement('span'); s.className = 'xfx-word'; s.textContent = w; s.setAttribute('aria-hidden', 'true'); el.append(s, i < all.length - 1 ? ' ' : ''); }); };
  for (const el of targets) split(el, el.textContent);
  window.xfxLines = async (el, text) => { el.classList.remove('is-in'); await new Promise((r) => setTimeout(r, 320)); if (text) split(el, text); measure(); void el.offsetWidth; el.classList.add('is-in'); };
  const measure = () => {
    for (const el of targets) {
      let line = -1, top = null, n = 0;
      for (const w of el.querySelectorAll('.xfx-word')) {
        if (w.offsetTop !== top) { top = w.offsetTop; line += 1; n = 0; }
        w.style.setProperty('--line', line); w.style.setProperty('--n', n++);
      }
    }
  };
  (document.fonts?.ready || Promise.resolve()).then(measure);
  addEventListener('resize', measure);
  document.querySelectorAll('[data-xfx-blur-in]').forEach((el, i) => el.style.setProperty('--i', el.dataset.i ?? i % 4));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('[data-xfx-lines], [data-xfx-blur-in]').forEach((el) => io.observe(el));
})();

}
}}));