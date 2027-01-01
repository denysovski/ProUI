// ProUI fx: skeleton helper (IN-03, IN-07). Load data into a region without a blank screen.
// Usage: xfxLoad(document.querySelector('#orders'), () => fetch('/api/orders').then(r => r.json()), render)
//   region   the element that already contains the real layout (rendered from cached data or as an empty template)
//   load     a function returning a promise of data
//   render   (region, data) => void, fills the region in place
// Shows the skeleton only when there is no cached data and the request takes longer than 150 ms,
// so fast answers never flash. Keeps the last data on screen while refreshing (stale-while-revalidate).
// Cache only data that is not private: on shared devices, keep personal data in memory or IndexedDB with a sign-out wipe.
window.xfxLoad = async (region, load, render, key = region.id) => {
  const cached = key && localStorage.getItem('xfx:' + key);
  if (cached) render(region, JSON.parse(cached));
  const t = cached ? 0 : setTimeout(() => region.classList.add('xfx-sk'), 150);
  region.setAttribute('aria-busy', 'true');
  try {
    const data = await load();
    if (key) try { localStorage.setItem('xfx:' + key, JSON.stringify(data)); } catch {}
    const waited = region.classList.contains('xfx-sk'); region.classList.remove('xfx-sk'); render(region, data);
    if (waited) { region.classList.add('xfx-came'); setTimeout(() => region.classList.remove('xfx-came'), 1500); } // the contents hop in, row by row
  } finally { clearTimeout(t); region.classList.remove('xfx-sk'); region.removeAttribute('aria-busy'); }
};
