// ProUI fx: staggered fade-in for answers and long replies.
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
