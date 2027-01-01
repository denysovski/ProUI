// First script in every demo. Inside a tile of the gallery (window.name "tile") the gallery can hold the whole demo still: tilePlay(false) keeps the next frames and freezes CSS animations.
(() => {
  if (window.name !== 'tile') return; const root = document.documentElement, raf = window.requestAnimationFrame.bind(window), caf = window.cancelAnimationFrame.bind(window), held = new Map(); let on = true, id = 1e9;
  root.classList.add('tile'); Object.defineProperty(window, 'devicePixelRatio', { get: () => 1 }); // a tile is drawn smaller than it is, one point per pixel is plenty
  window.requestAnimationFrame = (f) => { if (on) return raf(f); held.set(++id, f); return id; }; window.cancelAnimationFrame = (n) => { if (!held.delete(n)) caf(n); };
  window.tileResting = () => !on; window.tilePlay = (v) => { if (v === on) return; on = v; root.classList.toggle('rest', !v); if (v) { const list = [...held.values()]; held.clear(); list.forEach((f) => raf(f)); } };
  for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) addEventListener(t, (e) => { if (!e.isTrusted) return; e.preventDefault(); e.stopImmediatePropagation(); if (t === 'click') parent.openDemo?.(window.frameElement); }, { capture: true }); // a press anywhere on a tile opens it
  addEventListener('wheel', (e) => { const p = window.frameElement?.parentElement; if (!p || e.ctrlKey) return; e.preventDefault(); p.dispatchEvent(new WheelEvent('wheel', { deltaX: e.deltaX, deltaY: e.deltaY, deltaMode: e.deltaMode, bubbles: true, cancelable: true })); }, { passive: false }); // the page scrolls on over a tile
})();
