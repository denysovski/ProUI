PUI("skeleton",Object.assign({"html":"<div class=\"mid\"><div class=\"orders\" id=\"orders\" style=\"width:330px\"></div></div>","css":"\n/* ProUI fx: skeletons in the real layout (IN-03). Put the real markup in the page with class \"xfx-sk\" while loading:\n   text elements get grey bars at their real line height, images and media keep their aspect ratio.\n   When the data arrives the blocks give way to the real contents one row after another; nothing moves, because the boxes already had their final size. */\n.xfx-sk { position: relative; pointer-events: none; --sk: var(--skeleton, color-mix(in oklab, currentColor 13%, transparent)); }\n.xfx-sk :is(h1, h2, h3, h4, p, li, span, a, button, label, dd, dt) { color: transparent !important; border-radius: 7px; background: var(--sk); width: fit-content; clip-path: inset(14% 0 round 7px); } .xfx-sk :is(img, video, picture, canvas, .xfx-sk-media) { background: var(--sk) !important; border-radius: 10px; } .xfx-sk :is(img) { opacity: 0; }\n.xfx-sk > * { animation: xfx-sk-in .5s var(--ease-land, ease-out) calc(var(--n, 0) * 90ms) backwards, xfx-sk 1.7s ease-in-out calc(var(--n, 0) * 140ms + .5s) infinite; } .xfx-sk > :nth-child(2) { --n: 1; } .xfx-sk > :nth-child(3) { --n: 2; } .xfx-sk > :nth-child(4) { --n: 3; } .xfx-sk > :nth-child(n+5) { --n: 4; } @keyframes xfx-sk { 50% { opacity: .5; } } @keyframes xfx-sk-in { from { opacity: 0; } }\n.xfx-came > * { animation: xfx-came .75s var(--ease-land, cubic-bezier(.19, 1, .22, 1)) calc(var(--n, 0) * 130ms) backwards; } .xfx-came > :nth-child(2) { --n: 1; } .xfx-came > :nth-child(3) { --n: 2; } .xfx-came > :nth-child(4) { --n: 3; } .xfx-came > :nth-child(n+5) { --n: 4; } @keyframes xfx-came { from { opacity: 0; transform: translateY(10px) scale(.965); } }\n.xfx-gone > * { animation: xfx-gone .4s ease-in calc(var(--n, 0) * 70ms) forwards; } .xfx-gone > :nth-child(2) { --n: 1; } .xfx-gone > :nth-child(3) { --n: 2; } .xfx-gone > :nth-child(n+4) { --n: 3; } @keyframes xfx-gone { to { opacity: 0; transform: translateY(-8px) scale(.98); } }\n@media (prefers-reduced-motion: reduce) { :is(.xfx-sk, .xfx-came, .xfx-gone) > * { animation: none; } }\n","play":"","scroll":false,"tap":0,"hand":"","reload":0,"z":0,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){const orders=document.getElementById("orders");
{// ProUI fx: skeleton helper (IN-03, IN-07). Load data into a region without a blank screen.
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

}
{{const R=orders,row=(o)=>`<div class="order"><div class="thumb xfx-sk-media"${o[3]?` style="background:url(${o[3]}) center/cover"`:""}></div><div><p>${o[0]}</p><p class="muted">${o[1]}</p></div><p>€${o[2]}</p></div>`,data=[["Grey coat","Arrives Thursday",240,"img/plate-1.webp"],["Chrome box","Arrives Friday",90,"img/plate-2.webp"],["Ice jar","Shipped",45,"img/plate-3.webp"]],empty=()=>{R.innerHTML=Array.from({length:3},()=>row(["Order name","Delivery date","00"])).join("");R.classList.add("xfx-sk")},load=()=>{empty();return xfxLoad(R,()=>new Promise(r=>setTimeout(()=>r(data),1900)),(e,d)=>e.innerHTML=d.map(row).join(""),null)};load();window.demo=async w=>{for(;;){await w(5600);R.classList.add("xfx-gone");await w(620);R.classList.remove("xfx-gone");load()}}}
}
}}));