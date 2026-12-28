// ProUI cut-text check (TY-28): lists every piece of text on the page whose letters are clipped.
// Paste into the browser console on any page, or inject it with Playwright (see code/production/CUT-TEXT.md).
// It returns an array of findings and logs them as a table. No dependencies.
//
// A finding is text that is partly hidden by:
//   - an ancestor that clips (overflow other than visible, or a clip-path), e.g. a glyph cut by tight tracking,
//     a descender cut by a line-height mask, a word cut by a fixed-width box;
//   - the edge of the window, when the page itself cannot scroll sideways to it.
// Not a finding: text that is entirely outside a clipping box (the next card of a sideways scroller, a hidden slide),
// text hidden on purpose (aria-hidden, visibility hidden, opacity 0), and anything inside [data-proui-cut-ok].
// Run it at 360, 390, 768, 1024, 1440 and 1920 px wide, and once at 200 % zoom, after every intro has finished.
(() => {
  const findings = [];
  const vw = document.documentElement.clientWidth;
  const pageScrollsX = document.documentElement.scrollWidth > vw + 1;
  const clipsText = (cs) => /(hidden|clip|scroll|auto)/.test(cs.overflowX + ' ' + cs.overflowY) || cs.clipPath !== 'none';
  const hidden = (el) => {
    for (let p = el; p; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return true;
      if (p.getAttribute && (p.getAttribute('aria-hidden') === 'true' || p.hasAttribute('data-proui-cut-ok'))) return true;
      const r = p.getBoundingClientRect(); if (r.width <= 1 || r.height <= 1) return true; // visually hidden (screen-reader text)
    }
    return false;
  };
  const label = (el) => (el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : ''));
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    const text = node.textContent.trim(), el = node.parentElement;
    if (!text || !el || hidden(el)) continue;
    const range = document.createRange(); range.selectNodeContents(node);
    for (const b of range.getClientRects()) {
      if (b.width < 1 || b.height < 1) continue;
      const cs = getComputedStyle(el), fs = parseFloat(cs.fontSize) || 16;
      // glyphs reach past their advance box: more with tight tracking, italics and large display sizes
      const ls = parseFloat(cs.letterSpacing) || 0, ink = Math.max(0, -ls) + fs * (cs.fontStyle === 'italic' ? .12 : .03);
      const box = { l: b.left, r: b.right + ink, t: b.top, b: b.bottom };
      // the text box is the font's full ascent and descent, taller than the letters: with tight line height it
      // overhangs its line box without any letter being cut, so allow for that difference vertically
      const lh = parseFloat(cs.lineHeight) || fs * 1.2, vt = Math.max(0, (b.height - lh) / 2) + fs * .08;
      let cut = null, sideways = false; // sideways: inside a row that scrolls or slides sideways, where peeking is by design
      for (let p = el; p && p !== document.documentElement; p = p.parentElement) {
        const pcs = getComputedStyle(p);
        if (/(scroll|auto)/.test(pcs.overflowX) && p.scrollWidth > p.clientWidth + 1) sideways = true;
        if (p.getBoundingClientRect().width > innerWidth + 1) sideways = true; // a track wider than the window: it slides sideways
        if (!clipsText(pcs)) continue;
        const k = p.getBoundingClientRect();
        const seenY = Math.min(b.bottom, k.bottom) - Math.max(b.top, k.top);
        const outside = box.r <= k.left || box.l >= k.right || seenY < b.height * .25;
        if (outside) break; // off-stage: a scroller item, a slide, or a line still waiting below its reveal mask
        const scrollsX = /(scroll|auto)/.test(pcs.overflowX) && p.scrollWidth > p.clientWidth + 1;
        const scrollsY = /(scroll|auto)/.test(pcs.overflowY) && p.scrollHeight > p.clientHeight + 1;
        const side = (!scrollsX && !sideways && (box.l < k.left - 1.5 ? 'left' : box.r > k.right + 1.5 ? 'right' : '')) ||
          (!scrollsY && (b.top < k.top - vt ? 'top' : b.bottom > k.bottom + vt ? 'bottom' : ''));
        if (side) { cut = { by: label(p), side, px: Math.round(side === 'left' ? k.left - box.l : side === 'right' ? box.r - k.right : side === 'top' ? k.top - b.top : b.bottom - k.bottom) }; break; }
      }
      if (!cut && !pageScrollsX && !sideways && getComputedStyle(el).position !== 'fixed') {
        if (box.r > vw + .5 && box.l < vw) cut = { by: 'window', side: 'right', px: Math.round(box.r - vw) };
        else if (box.l < -.5 && box.r > 0) cut = { by: 'window', side: 'left', px: Math.round(-box.l) };
      }
      if (cut) { findings.push({ text: text.slice(0, 40), element: label(el), ...cut }); break; }
    }
  }
  if (findings.length) console.table(findings); else console.log('ProUI TY-28: no cut-off text at ' + vw + ' px');
  return findings;
})();
