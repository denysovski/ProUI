PUI("petal-loader",Object.assign({"html":"<div class=\"petal-loader\" data-done=\"false\" aria-hidden=\"true\" style=\"--petal-bg:#0e0e11;--petal-accent:#6f9bff;--petal-empty:#ffffff14\"><div class=\"petal-flower\"></div></div>","css":"\n/* ProUI fx · Petal loader (MO-30, MO-31, MO-32)\n   A full-screen intro loader made of simple shapes that fill one by one in the accent colour.\n   Each petal fills from the side of the previous one and empties toward the next, so the colour\n   travels clockwise around the flower. No outlines: an empty petal is a faint tint of the ink.\n\n   Markup (the JS builds the petals):\n     <div class=\"petal-loader\" data-done=\"false\" aria-hidden=\"true\">\n       <div class=\"petal-flower\"></div>\n     </div>\n   Hide it with data-done=\"true\" once the heavy first screen is ready. */\n\n.petal-loader {\n  --petal-accent: #c8ff2e;\n  --petal-empty: rgb(10 10 10 / 0.07);\n  --petal-bg: #ffffff;\n  position: fixed;\n  inset: 0;\n  z-index: 70;\n  display: grid;\n  place-items: center;\n  background: var(--petal-bg);\n  transition:\n    opacity 600ms var(--ease-land, cubic-bezier(0.22, 1, 0.36, 1)),\n    visibility 0s 600ms;\n}\n.petal-loader[data-done=\"true\"] {\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n}\n\n/* 7 circles of diameter 24 on a 84 x 76 field: six around one */\n.petal-flower {\n  position: relative;\n  width: 76px;\n  aspect-ratio: 84 / 76;\n}\n@container (min-width: 1100px) {\n  .petal-flower {\n    width: min(800px, 80cqw, 96cqh);\n  }\n}\n\n.petal {\n  position: absolute;\n  width: 28.572%; /* 24 / 84 */\n  aspect-ratio: 1;\n  translate: -50% -50%;\n  border-radius: 50%;\n  /* an HTML clip: an SVG clipPath can let a composited transform escape (MO-33) */\n  overflow: hidden;\n  isolation: isolate;\n  background: var(--petal-empty);\n  animation: petal-in 900ms var(--ease-land, cubic-bezier(0.22, 1, 0.36, 1)) calc(var(--i) * 60ms) backwards;\n}\n@keyframes petal-in { from { opacity: 0; scale: 0.6; } }\n.petal-fill {\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  background: var(--petal-accent);\n  transform: translate(var(--dx), var(--dy));\n  animation: petal-flow 2.8s cubic-bezier(0.65, 0, 0.35, 1) infinite;\n  animation-delay: calc(500ms + var(--i) * 170ms);\n  will-change: transform;\n}\n@keyframes petal-flow {\n  0% { transform: translate(var(--dx), var(--dy)); }\n  13% { transform: translate(0, 0); }\n  52% { transform: translate(0, 0); }\n  64% { transform: translate(calc(var(--dx) * -1), calc(var(--dy) * -1)); }\n  100% { transform: translate(calc(var(--dx) * -1), calc(var(--dy) * -1)); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .petal { animation: none; }\n  .petal-fill {\n    animation: none;\n    transform: none;\n  }\n}\n","play":"","scroll":false,"tap":0,"hand":"","reload":0,"z":1.8,"rect":0},{run(document,window,addEventListener,removeEventListener,requestAnimationFrame,setTimeout,setInterval,scrollTo,IntersectionObserver){
{// ProUI fx · Petal loader. Builds the petals and gives each one the direction its fill comes from.
// Usage: petalLoader(document.querySelector(".petal-loader"))  ->  returns done() to hide it.
// Pair it with the warm-up of MO-32: call done() only after every stage of the scene has rendered once.

// petal centres on an 84 x 76 field (offset 8, 12), clockwise from top left, centre last
const PETALS = [
  [35, 24], [65, 24], [80, 50], [65, 76], [35, 76], [20, 50], [50, 50],
];

function petalLoader(root, { timeout = 12000 } = {}) {
  const flower = root.querySelector(".petal-flower");
  PETALS.forEach(([x, y], i) => {
    const [px, py] = PETALS[i === 0 ? 5 : i - 1];
    const len = Math.hypot(x - px, y - py) || 1;
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${((x - 8) / 84) * 100}%`;
    petal.style.top = `${((y - 12) / 76) * 100}%`;
    petal.style.setProperty("--i", i);
    petal.style.setProperty("--dx", `${((px - x) / len) * 112}%`);
    petal.style.setProperty("--dy", `${((py - y) / len) * 112}%`);
    const fill = document.createElement("span");
    fill.className = "petal-fill";
    petal.append(fill);
    flower.append(petal);
  });

  // scroll stays locked while it shows (MO-30)
  const html = document.documentElement;
  const prev = html.style.overflow;
  html.style.overflow = "hidden";
  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    root.dataset.done = "true";
    html.style.overflow = prev;
  };
  setTimeout(done, timeout); // never wait forever: show the page as it is
  return done;
}

}
{petalLoader(document.querySelector(".petal-loader"),{timeout:1e9})
}
}}));