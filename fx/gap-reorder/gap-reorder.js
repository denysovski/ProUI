// ProUI fx: gap-opening reorder. <ul data-xfx-sort><li>Task <button data-grip aria-label="Move Task">⠿</button></li>…</ul>
// Pointer, touch and keyboard (arrow keys on the handle). Fires "xfx:sort" on the list after a change.
document.querySelectorAll('[data-xfx-sort]').forEach((list) => {
  const live = Object.assign(document.createElement('p'), { className: 'xfx-sr' }); live.setAttribute('role', 'status'); live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0'; list.after(live);
  const say = (li) => { live.textContent = `Position ${[...list.children].indexOf(li) + 1} of ${list.children.length}`; list.dispatchEvent(new CustomEvent('xfx:sort', { bubbles: true })); };
  list.addEventListener('pointerdown', (e) => {
    const grip = e.target.closest('[data-grip]'); if (!grip) return; e.preventDefault(); grip.setPointerCapture(e.pointerId);
    const li = grip.closest('li'), all = [...list.children], from = all.indexOf(li), box = all.map((x) => x.getBoundingClientRect()), gap = all.length > 1 ? box[1].top - box[0].bottom : 0, y0 = e.clientY; let to = from; li.dataset.drag = ''; delete li.dataset.drop;
    const move = (m) => {
      const lo = box[0].top - box[from].top, hi = box.at(-1).bottom - box[from].bottom, d = Math.min(hi, Math.max(lo, m.clientY - y0)); li.style.transform = `translateY(${d}px)`;
to = from; const top = box[from].top + d, bottom = box[from].bottom + d; box.forEach((b, i) => { const c = b.top + b.height / 2; if (i > from && bottom > c) to = Math.max(to, i); if (i < from && top < c) to = Math.min(to, i); }); // the edge that leads decides, so the first and the last place can be reached
      all.forEach((x, i) => { if (x !== li) x.style.transform = i > from && i <= to ? `translateY(${-box[from].height - gap}px)` : i < from && i >= to ? `translateY(${box[from].height + gap}px)` : ''; });
    };
    const end = () => {
      grip.removeEventListener('pointermove', move); grip.removeEventListener('pointerup', end); grip.removeEventListener('pointercancel', end); const at = li.getBoundingClientRect().top;
      all.forEach((x) => { x.style.transition = 'none'; x.style.transform = ''; }); if (to !== from) all[to][to > from ? 'after' : 'before'](li);
      const d = at - li.getBoundingClientRect().top; li.style.transform = `translateY(${d}px)`; li.offsetTop; all.forEach((x) => (x.style.transition = '')); delete li.dataset.drag; li.dataset.drop = ''; li.style.transform = ''; /* it comes down slowly and the colour goes after it */ clearTimeout(li.xfxDrop); li.xfxDrop = setTimeout(() => delete li.dataset.drop, 1500); if (to !== from) say(li); };
    grip.focus({ preventScroll: true });
    grip.addEventListener('pointermove', move); grip.addEventListener('pointerup', end); grip.addEventListener('pointercancel', end);
  });
  list.addEventListener('keydown', (e) => { const g = e.target.closest('[data-grip]'), li = g?.closest('li'); if (!li || !/^Arrow(Up|Down)$/.test(e.key)) return; e.preventDefault(); const o = e.key === 'ArrowUp' ? li.previousElementSibling : li.nextElementSibling; if (o) { o[e.key === 'ArrowUp' ? 'before' : 'after'](li); g.focus(); say(li); } });
});
