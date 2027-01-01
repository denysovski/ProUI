// ProUI fx: hover members.
// <section class="xfx-members" data-xfx-members data-default="Studio"><ul class="xfx-members-row"><li><button type="button" data-name="Kaia"><span>K</span></button></li>…</ul><p class="xfx-members-word" aria-hidden="true"></p></section>
// Inside the button: a letter, an icon or an <img>. Works by pointer anywhere in the panel, by tap and by keyboard.
for (const root of document.querySelectorAll('[data-xfx-members]')) {
  const word = root.querySelector('.xfx-members-word'), cards = [...root.querySelectorAll('[data-name]')], home = root.dataset.default || ''; let now = null, on = null;
  cards.forEach((b) => b.setAttribute('aria-label', b.getAttribute('aria-label') || b.dataset.name));
  const show = (text) => { if (text === now) return; now = text; [...word.children].forEach((x) => { if (x.classList.contains('is-out')) x.remove(); else { x.classList.add('is-out'); setTimeout(() => x.remove(), 420); } }); const layer = document.createElement('span'); [...text].forEach((c, i) => { const l = document.createElement('i'); l.textContent = c; l.style.setProperty('--i', i); layer.append(l); }); word.append(layer); };
  const pick = (b) => { if (b === on) return; on = b; cards.forEach((x) => x.classList.toggle('is-active', x === b)); show(b ? b.dataset.name : home); };
  root.addEventListener('pointermove', (e) => { const r = root.getBoundingClientRect(); pick(cards[Math.max(0, Math.min(cards.length - 1, Math.floor((e.clientX - r.left) / r.width * cards.length)))]); }); root.addEventListener('pointerleave', () => pick(null)); cards.forEach((b) => { b.addEventListener('focus', () => pick(b)); b.addEventListener('blur', () => pick(null)); }); show(home);
}
