/* ProUI fx: size finder. No library, no server: the measurements never leave the device.

   xfxSizes({ charts })                    set up once; charts are the shop's own size tables (body measurements in cm)
   <button data-size-open>                 opens the finder; its text becomes "Your size: L" once a size is saved
   <main data-size-list>                   products that are sorted: my size in stock first, sold out last
     <article data-product data-chart="women" data-stock="S:3 M:0 L:5"> … <span data-size-note></span></article>
   <input type="checkbox" data-size-only>  "In my size" filter; <span data-size-count> says how many are left
   <fieldset data-size-picker data-chart="women">  radio buttons with sizes as values: mine is picked beforehand
   document 'xfx:size' event               { body, sizeFor(chart) } after every change

   What is saved is the body, not the letter: every chart (brand, tops, trousers) then gives its own size from it.
   The body estimate is a rough average from height and weight. It is a starting point: replace estimate() with the
   shop's own fit data or returns data as soon as there is some, and always keep the size table next to it. */
(() => {
  const KEY = 'xfx-size', still = matchMedia('(prefers-reduced-motion: reduce)');
  const DEFAULTS = {
    women: { label: 'Womenswear', cut: 'women', sizes: { XS: [82, 64, 90], S: [87, 69, 95], M: [93, 75, 101], L: [100, 83, 108], XL: [108, 92, 115], XXL: [117, 102, 124] } },
    men: { label: 'Menswear', cut: 'men', sizes: { XS: [88, 74, 90], S: [94, 80, 95], M: [100, 86, 100], L: [107, 94, 106], XL: [115, 103, 113], XXL: [124, 113, 121] } },
  };
  const FIT = { close: -2.5, designed: 0, relaxed: 4 }, SHAPE = { less: -1, average: 0, more: 1 };
  const I = (d) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  let charts, body, dlg, live;
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
  const keep = (b) => { try { b ? localStorage.setItem(KEY, JSON.stringify(b)) : localStorage.removeItem(KEY); } catch { /* private window: it still works until the page closes */ } };

  /** Chest, waist and hips in cm from height, weight and three answers about shape. */
  function estimate({ cut, h, w, chest = 'average', waist = 'average', hips = 'average' }) {
    const b = w / (h / 100) ** 2, men = cut === 'men', tall = Math.sqrt(h / (men ? 178 : 166));
    const [c, t, p] = men ? [1.9 * b + 53, 2.5 * b + 24, 1.5 * b + 62] : [1.85 * b + 49, 2.4 * b + 22, 1.9 * b + 54];
    return [c * tall + SHAPE[chest] * 4, t * tall + SHAPE[waist] * 5, p * tall + SHAPE[hips] * 4];
  }
  /** Best size on one chart, the next closest one, and how each part would sit (-1 snug, 0 ideal, 1 roomy). */
  function match(chart, me) {
    const m = estimate({ ...me, cut: chart.cut }), ease = FIT[me.fit] || 0, weight = chart.weight || [1, .8, .8];
    const rows = Object.entries(chart.sizes).map(([name, s]) => { const gap = s.map((v, i) => v - (m[i] + ease)); return { name, gap, off: Math.sqrt(gap.reduce((a, g, i) => a + weight[i] * g * g * (g < 0 ? 1.35 : 1), 0) / weight.reduce((a, x) => a + x)) }; }); // too tight is worse than too loose
    const by = [...rows].sort((a, z) => a.off - z.off);
    return { best: by[0].name, next: by[1]?.name, between: by[1] && by[1].off - by[0].off < 1.6, outside: by[0].off > 11, rows, body: m };
  }
  const sizeFor = (id, me = body) => { const c = charts[id]; return me && c ? match(c, me) : null; };

  /* ---- the figure: real proportions, so width and height grow the way the numbers do ---- */
  function figure(p, cloth) {
    const k = 1.42, H = p.h * k, top = 306 - H, cx = 112, y = (f) => top + H * f, half = (cm, r) => cm * r * k, men = p.men;
    const [c, w, hp] = [half(p.c, .172), half(p.w, .162), half(p.p, .176)], sh = H * (.112 + .014 * men) + (p.c - 90) * .16, leg = 6 + p.p * .052 * k, calf = 3.6 + p.p * .03 * k;
    const line = (pts, close) => { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i - 1] || pts[i], b = pts[i], e = pts[i + 1], f = pts[i + 2] || e; d += `C${(b[0] + (e[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (e[1] - a[1]) / 6).toFixed(1)} ${(e[0] - (f[0] - b[0]) / 6).toFixed(1)} ${(e[1] - (f[1] - b[1]) / 6).toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`; } return d + (close ? 'Z' : ''); };
    const both = (r) => [...r.map(([x, v]) => [cx + x, y(v)]), ...[...r].reverse().map(([x, v]) => [cx - x, y(v)])];
    const nk = H * .026 + (p.c - 90) * .03, right = [[nk, .108], [nk + 1, .155], [sh * .72, .176], [sh, .198], [Math.max(c, sh * .84), .262], [(c + w) / 2 + .5, .325], [w, .385], [(w + hp) / 2 + 1, .44], [hp, .505], [Math.max(leg + 5, hp * .93), .6], [calf + 5.5, .735], [calf + 4.5, .82], [calf + 1.5, .945], [calf + 5, .985], [calf + 3, 1], [2.5, 1], [2.5, .945], [3, .82], [2.4, .735], [1.6, .545]];
    const arm = (s, off = 0) => `M${cx + s * (sh - 6)} ${y(.212)}C${cx + s * (sh + 5 + off)} ${y(.28)} ${cx + s * (Math.max(c, w, sh * .9) + 9 + off)} ${y(.34)} ${cx + s * (Math.max(w, hp * .82, sh * .86) + 13 + off)} ${y(.5)}`, aw = 7 + (p.c - 80) * .11;
    const e = p.ease, tee = [[nk + 3, .15], [sh * .74, .17], [sh + 1.5, .19], [Math.max(c, sh * .86) + 2 + e, .265], [Math.max(w + 3 + e, c * .84 + e), .385], [Math.max(hp, w) + 2.5 + e, .5]];
    const cuff = (s) => `M${cx + s * (sh - 8)} ${y(.2)}Q${cx + s * (sh + 5 + e * .5)} ${y(.25)} ${cx + s * (Math.max(c, sh * .9) + 7 + e * .7)} ${y(.312)}`, R = H * .036;
    return `<g><path class="skin" d="${arm(1)}" style="stroke-width:${aw + 3.2};stroke-linecap:round;fill:none"/><path class="skin" d="${arm(-1)}" style="stroke-width:${aw + 3.2};stroke-linecap:round;fill:none"/><path d="${arm(1)}${arm(-1)}" fill="none" stroke="var(--surface,#fff)" stroke-width="${aw}" stroke-linecap="round"/><path class="skin" d="${line(both(right), true)}"/><ellipse class="skin" cx="${cx}" cy="${y(.067)}" rx="${R * 1.02}" ry="${H * .067}"/></g><g class="cloth${cloth ? ' on' : ''}"><path d="${cuff(1)}${cuff(-1)}" fill="none" stroke="var(--sf-hit)" stroke-width="${aw + 6 + e}" stroke-linejoin="round"/><circle cx="${cx + sh - 7}" cy="${y(.21)}" r="${(aw + 6 + e) / 2}"/><circle cx="${cx - sh + 7}" cy="${y(.21)}" r="${(aw + 6 + e) / 2}"/><path d="${line(both(tee))}L${cx - nk - 3} ${y(.15)}Q${cx} ${y(.185)} ${cx + nk + 3} ${y(.15)}Z"/></g>
      ${Array.from({ length: 15 }, (_, i) => { const v = 306 - (70 + i * 10) * k; return `<path class="rule" d="M8 ${v}h${i % 5 === 3 ? 16 : 9}"/>`; }).join('')}<path class="rule" d="M8 306h200"/><path class="mark" d="M8 ${top}H${cx - R - 6}"/><text x="8" y="${top - 6}">${p.say}</text>`;
  }

  const range = (id, name, min, max) => `<div class="xsf-dial"><div><label for="xsf-${id}">${name}</label><output for="xsf-${id}" data-o="${id}"></output></div><div><button type="button" data-by="-1" data-for="${id}" aria-label="${name}: less">${I('<path d="M6 12h12"/>')}</button><input type="range" id="xsf-${id}" min="${min}" max="${max}" step="1"><button type="button" data-by="1" data-for="${id}" aria-label="${name}: more">${I('<path d="M6 12h12M12 6v12"/>')}</button></div></div>`;
  const pick = (n, title, opts, cls = '') => `<fieldset class="xsf-pick ${cls}"><legend${cls ? ' class="xsf-say"' : ''}>${title}</legend>${opts.map(([v, t]) => `<label><input type="radio" name="xsf-${n}" value="${v}"><span>${t}</span></label>`).join('')}</fieldset>`;
  const shirt = (g) => `<svg viewBox="0 0 54 54" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M${20 - g * .3} 9 ${10 - g} 14 ${6 - g * .9} 25l6 2 1-3 ${1 - g * .5} 21h${26 + g}l${1 - g * .5}-21 1 3 6-2L${44 + g} 14 ${34 + g * .3} 9q-7 6-14 0z"/></svg>`;

  function build() {
    dlg = document.createElement('dialog'); dlg.className = 'xsf'; dlg.setAttribute('aria-labelledby', 'xsf-title');
    dlg.innerHTML = `<div class="xsf-top"><h2 id="xsf-title">Find my size</h2><button type="button" class="xsf-x" data-x aria-label="Close">${I('<path d="m6 6 12 12M18 6 6 18"/>')}</button></div>
      <div class="xsf-stage"><svg viewBox="0 0 224 316" role="img" aria-label="A figure with your proportions"></svg><div class="xsf-live"><small data-l="a">Your size so far</small><span class="xsf-size"></span><small data-l="b"></small></div></div>
      <div class="xsf-body">
        <section><h3>How tall are you, and what do you weigh?</h3><p>Two numbers are enough. The next two steps make it more exact.</p>
          <div class="xsf-row"><div class="xsf-seg" role="radiogroup" aria-label="Clothes">${Object.values(charts).filter((c, i, a) => a.findIndex((x) => x.cut === c.cut) === i).map((c) => `<label><input type="radio" name="xsf-cut" value="${c.cut}"><span>${c.label}</span></label>`).join('')}</div><div class="xsf-seg" role="radiogroup" aria-label="Units"><label><input type="radio" name="xsf-unit" value="cm"><span>cm, kg</span></label><label><input type="radio" name="xsf-unit" value="in"><span>ft, lb</span></label></div></div>
          ${range('h', 'Height', 145, 205)}${range('w', 'Weight', 40, 150)}</section>
        <section hidden><h3>Closer to your shape</h3><p>Not sure? Leave it at average.</p><br>${pick('chest', 'Chest', [['less', 'Slimmer'], ['average', 'Average'], ['more', 'Broader']])}${pick('waist', 'Stomach', [['less', 'Flatter'], ['average', 'Average'], ['more', 'Rounder']])}${pick('hips', 'Hips', [['less', 'Narrower'], ['average', 'Average'], ['more', 'Fuller']])}</section>
        <section hidden><h3>How should it fit?</h3><p>The same body can want another size.</p>${pick('fit', 'Fit', [['close', `${shirt(-3)}Close`], ['designed', `${shirt(0)}As designed`], ['relaxed', `${shirt(4)}Relaxed`]], 'fit')}</section>
        <section hidden><h3 data-l="title"></h3><p data-l="why"></p><div class="xsf-sizes" role="group" aria-label="Compare sizes"></div><div data-g></div><div class="xsf-keys"><span></span><span>Snug</span><span>Ideal</span><span>Roomy</span></div></section>
      </div>
      <div class="xsf-foot"><div class="xsf-steps" aria-hidden="true"><i></i><i></i><i></i></div><div><button type="button" class="xsf-back" data-back>Back</button><button type="button" class="xsf-go" data-go></button></div><small data-l="foot"></small></div>`;
    document.body.append(dlg); live = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'xsf-say', role: 'status' }));

    const $ = (s) => dlg.querySelector(s), svg = $('.xsf-stage svg'), big = $('.xsf-size'), secs = [...dlg.querySelectorAll('.xsf-body > section')];
    let me, step = 0, unit = 'cm', chart, seen, raf = 0, shown;
    const L = (n, t) => { $(`[data-l="${n}"]`).textContent = t; }, tall = (h) => unit === 'cm' ? `${h} cm` : `${Math.floor(Math.round(h / 2.54) / 12)}′${Math.round(h / 2.54) % 12}″`;
    const target = () => { const m = estimate({ ...me, cut: chart.cut }); return { h: me.h, c: m[0], w: m[1], p: m[2], men: chart.cut === 'men' ? 1 : 0, ease: 3 + (FIT[me.fit] || 0) * .9 }; };
    const draw = () => { // each value walks to its target, so the figure grows instead of jumping
      cancelAnimationFrame(raf); const to = target(); shown ||= to; const go = () => { let far = 0; for (const k in to) { const d = to[k] - shown[k]; shown[k] = still.matches || Math.abs(d) < .05 ? to[k] : shown[k] + d * .2; far = Math.max(far, Math.abs(to[k] - shown[k])); } svg.innerHTML = figure({ ...shown, say: tall(me.h) }, step > 1); if (far) raf = requestAnimationFrame(go); }; go(); };
    const paint = () => {
      const r = match(chart, me), pickd = seen || r.best; if (big.textContent !== pickd) { big.textContent = pickd; big.classList.remove('is-new'); void big.offsetWidth; big.classList.add('is-new'); }
      L('a', step === 3 ? 'Your size' : 'Your size so far'); L('b', step === 3 ? '' : 'Gets more exact with every step');
      $('[data-o="h"]').textContent = tall(me.h); $('[data-o="w"]').innerHTML = unit === 'cm' ? `${me.w} <small>kg</small>` : `${Math.round(me.w * 2.2046)} <small>lb</small>`;
      for (const k of ['h', 'w']) { const i = $(`#xsf-${k}`); i.value = me[k]; i.style.setProperty('--p', `${(me[k] - i.min) / (i.max - i.min) * 100}%`); i.setAttribute('aria-valuetext', k === 'h' ? tall(me.h) : $('[data-o="w"]').textContent); }
      if (step === 3) {
        const row = r.rows.find((x) => x.name === pickd); L('title', r.outside ? 'Our sizes may not fit you well' : r.between ? `Between ${r.best} and ${r.next}` : `${r.best} should fit you`);
        L('why', r.outside ? 'You are outside the table this shop makes. Please check the size table or write to us before you order.' : r.between ? `${r.best} is a touch closer. Tap ${r.next} to compare how it sits.` : 'Tap another size to see how it would sit on you.');
        $('.xsf-sizes').innerHTML = r.rows.map((x) => `<button type="button" data-s="${x.name}" aria-pressed="${x.name === pickd}"${x.name === r.best ? ' data-best' : ''}>${x.name}</button>`).join('');
        $('[data-g]').innerHTML = ['Chest', 'Waist', 'Hips'].map((n, i) => { const g = row.gap[i], at = Math.max(4, Math.min(96, 50 + g * 4.2)); return `<div class="xsf-gauge"><b>${n}</b><i style="--at:${at}%" role="img" aria-label="${g < -4 ? 'snug' : g > 4 ? 'roomy' : 'ideal'}"></i></div>`; }).join('');
      }
      draw();
    };
    const show = (n) => { const way = n >= step ? 1 : -1; step = n; secs.forEach((s, i) => { s.hidden = i !== n; s.style.setProperty('--way', way); }); dlg.querySelectorAll('.xsf-steps i').forEach((x, i) => x.classList.toggle('on', i <= n)); $('[data-back]').hidden = n === 0; $('[data-go]').textContent = ['Next: shape', 'Next: fit', 'Show my size', 'Save my size'][n]; L('foot', ['Kept only on this device. Nothing is sent to us.', 'Kept only on this device. Nothing is sent to us.', 'Kept only on this device. Nothing is sent to us.', 'A guide from your answers. Fabric and cut can change it a little.'][n]); $('.xsf-body').scrollTop = 0; paint(); };
    const shut = () => { if (still.matches) return dlg.close(); dlg.classList.add('is-leaving'); setTimeout(() => { dlg.classList.remove('is-leaving'); dlg.close(); }, 210); };
    dlg.addEventListener('input', (e) => { const t = e.target; if (t.type === 'range') me[t.id.slice(4)] = +t.value; else { const n = t.name.slice(4); if (n === 'unit') unit = t.value; else if (n === 'cut') { me.cut = t.value; chart = Object.values(charts).find((c) => c.cut === t.value); } else me[n] = t.value; } seen = null; paint(); });
    dlg.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (e.target === dlg && e.clientX && !dlg.matches('.is-leaving')) { const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientY < r.top) shut(); return; } if (!b) return;
      if (b.dataset.by) { const i = $(`#xsf-${b.dataset.for}`); me[b.dataset.for] = Math.max(+i.min, Math.min(+i.max, me[b.dataset.for] + +b.dataset.by)); paint(); }
      else if ('x' in b.dataset) shut(); else if ('back' in b.dataset) show(step - 1);
      else if (b.dataset.s) { const s = b.dataset.s; seen = s; paint(); dlg.querySelector(`[data-s="${s}"]`).focus(); }
      else if ('go' in b.dataset) { if (step < 3) { seen = null; show(step + 1); $('.xsf-body').querySelector('section:not([hidden]) h3').setAttribute('tabindex', '-1'); $('.xsf-body section:not([hidden]) h3').focus({ preventScroll: true }); }
        else { const r = match(chart, me); body = { ...me, unit, own: seen && seen !== r.best ? { ...(me.own || {}), [chart.id]: seen } : undefined }; keep(body); shut(); apply(true); } }
    });
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
    dlg.open_ = (id) => { me = { cut: 'women', h: 170, w: 66, chest: 'average', waist: 'average', hips: 'average', fit: 'designed', ...(body || {}) }; unit = me.unit || (/^en-(US|LR)/.test(navigator.language) ? 'in' : 'cm'); if (id && charts[id]) me.cut = charts[id].cut; chart = charts[id] || Object.values(charts).find((c) => c.cut === me.cut); seen = null; shown = null;
      for (const [n, v] of [['cut', me.cut], ['unit', unit], ['chest', me.chest], ['waist', me.waist], ['hips', me.hips], ['fit', me.fit]]) { const i = dlg.querySelector(`[name="xsf-${n}"][value="${v}"]`); if (i) i.checked = true; } dlg.showModal(); show(body ? 3 : 0); };
  }

  /* ---- the shop remembers ---- */
  const mine = (id) => body?.own?.[id] || sizeFor(id)?.best;
  function apply(fresh) {
    for (const b of document.querySelectorAll('[data-size-open]')) { b.dataset.first ||= b.textContent.trim(); const s = body && mine(b.dataset.chart || Object.keys(charts).find((k) => charts[k].cut === body.cut)); const t = b.querySelector('[data-size-text]') || b; t.textContent = s ? `Your size: ${s}` : b.dataset.first; }
    for (const p of document.querySelectorAll('[data-size-picker]')) { const s = mine(p.dataset.chart), i = s && p.querySelector(`input[value="${s}"]:not(:disabled)`); if (i && (fresh || !p.querySelector('input:checked'))) { i.checked = true; i.dispatchEvent(new Event('change', { bubbles: true })); } }
    const only = document.querySelector('[data-size-only]'); if (only) { only.disabled = !body; if (!body) only.checked = false; }
    const work = () => { for (const list of document.querySelectorAll('[data-size-list]')) {
      const items = [...list.querySelectorAll('[data-product]')]; let n = 0;
      for (const [i, x] of items.entries()) {
        x.dataset.nr ??= i; const stock = Object.fromEntries(x.dataset.stock.split(' ').map((s) => { const [k, v] = s.split(':'); return [k, +v]; })), s = mine(x.dataset.chart), other = charts[x.dataset.chart]?.cut !== body?.cut, r = !other && sizeFor(x.dataset.chart), near = r && r.between && r.next !== s && stock[r.next] > 0 ? r.next : '';
        const sold = Object.values(stock).every((v) => !v); x.toggleAttribute('data-out', sold); const has = !!s && stock[s] > 0, note = x.querySelector('[data-size-note]');
        x.rank = sold ? 3 : !body || other ? 1 : has ? 0 : near ? 1 : 2; if (note) note.textContent = sold ? 'Sold out' : !body || other ? '' : has ? (stock[s] < 3 ? `Your size ${s}, last ${stock[s]}` : `In your size ${s}`) : near ? `${s} sold out, ${near} is close` : `Sold out in ${s}`;
        x.hidden = x.matches('[data-off]') || (only?.checked && x.rank !== 0); n += !x.hidden;
      }
      const f = document.activeElement; items.sort((a, z) => a.rank - z.rank || a.dataset.nr - z.dataset.nr).forEach((x) => list.append(x)); if (f && f !== document.activeElement) f.focus({ preventScroll: true }); // order in the page is the order on screen, for keyboards too
      for (const c of document.querySelectorAll('[data-size-count]')) c.textContent = n; if (fresh || only?.matches(':focus')) live.textContent = `${n} products`;
      const none = document.querySelector('[data-size-none]'); if (none) none.hidden = n > 0;
    } };
    if (document.startViewTransition && !still.matches && document.visibilityState === 'visible' && fresh !== 0) document.startViewTransition(work); else work();
    document.dispatchEvent(new CustomEvent('xfx:size', { detail: { body, sizeFor: (id) => mine(id) } }));
  }
  window.xfxSizes = (o = {}) => { charts = o.charts || DEFAULTS; for (const k in charts) charts[k].id = k; body = load(); build(); apply(0); document.addEventListener('click', (e) => { const b = e.target.closest('[data-size-open]'); if (b) dlg.open_(b.dataset.chart); }); document.querySelector('[data-size-only]')?.addEventListener('change', () => apply()); return { apply, match, forget: () => { body = null; keep(null); apply(true); }, sizeFor: mine }; };
})();
