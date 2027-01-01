PUI("word-stream",Object.assign({"html":"<div class=\"mid\"><p id=\"w\" style=\"font-family:var(--font-display);font-size:19px;line-height:1.5;max-width:30ch;min-height:190px;margin:0\"></p></div>","css":":host{--font-display:\"JetBrains Mono\",var(--font-body)}\n/* ProUI fx: staggered fade-in. An answer appears word by word, each word fading in. */\n.xfx-word { animation: xfx-word .38s ease-out both; animation-delay: calc(var(--i, 0) * 26ms); } @keyframes xfx-word { from { opacity: 0; filter: blur(3px); } }\n@media (prefers-reduced-motion: reduce) { .xfx-word { animation: none; } }\n","play":"","scroll":false,"tap":0,"hand":"","reload":0,"z":1.25,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){const w=document.getElementById("w");
{addEventListener("load",()=>{const T="Your invoice is ready. The client gets a payment code they can scan, and you get a message the moment the money lands.";xfxWords(w,T);window.demo=async t=>{for(;;){await t(4600);xfxWords(w,T)}}})
}
{// ProUI fx: staggered fade-in for answers and long replies.
// Whole text:  xfxWords(el, 'The full answer…')      Streamed text:  const add = xfxWords(el); add('The '); add('answer'); add.done();
// Screen readers get the finished text once, not every word (AX).
window.xfxWords = (el, text) => {
  el.textContent = ''; el.setAttribute('aria-busy', 'true'); let rest = '', i = 0, last = 0;
  const put = (w) => { const s = document.createElement('span'); s.className = 'xfx-word'; const now = performance.now(); if (now - last > 120) i = 0; last = now; s.style.setProperty('--i', i++); s.textContent = w; el.append(s); };
  const add = (chunk) => { rest += chunk; const parts = rest.split(/(?<=\s)/); rest = /\s$/.test(rest) ? '' : parts.pop(); parts.forEach(put); };
  add.done = () => { if (rest) put(rest); rest = ''; el.removeAttribute('aria-busy'); };
  if (text) { add(text); add.done(); }
  return add;
};

}
}}));