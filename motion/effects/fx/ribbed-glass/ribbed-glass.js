/* ProUI fx: ribbed glass. WebGL, no library. The method is the one designers use by hand: a thick squiggle in a vivid
   colour, lighter copies above it, all blurred, and a lenticular lens on top that repeats a slice of it in every rib.
   data-colors   five colours, field first, core of the glow last
   data-ribs     ribs across the width at 1440 px (default 56); on phones the rib keeps its width, so there are fewer
   data-lens     how strongly a rib bends the picture, 0 to 1 (default .6)
   data-glow     centre of the glow, "x y" from 0 to 1 (default ".44 .5"); data-glow-phone for narrow screens
   data-shade    a soft dark figure beside the glow, 0 to 1 (default .5); gives depth and calm behind white text
   data-seed     another number, another picture; data-still = one frame, no movement
   xfxRibs(el).png(width, height) gives a data URL, for posts and share pictures */
(() => {
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;uniform vec2 R;uniform float T,N,L,D,S;uniform vec2 G;uniform vec3 C[5];
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  vec3 ramp(float t){t=clamp(t,0.,1.)*4.;vec3 c=mix(C[0],C[1],smoothstep(0.,1.,t));c=mix(c,C[2],smoothstep(1.,2.,t));c=mix(c,C[3],smoothstep(2.,3.,t));return mix(c,C[4],smoothstep(3.,4.,t));}
  float scene(vec2 p){ // p in heights, y up, centre of the glow at 0
    float a=S*6.28,w=n(p*1.3+vec2(S*9.,T*.11))-.5,v=n(p*2.6+vec2(T*.07,S*5.))-.5;p+=vec2(w*.42+v*.12,w*.3);
    float path=.17*sin(p.y*4.2+a+T*.16)+.07*sin(p.y*9.1-a*2.-T*.12);
    float d=abs(p.x-path),e=length(p*vec2(.62,.78));
    float t=.2+.86*exp(-d*d*17.)*exp(-e*e*1.7)+.26*exp(-pow(p.x+.66+.2*sin(p.y*3.+a),2.)*7.)+.3*exp(-pow(p.x-.98-.16*sin(p.y*3.6-a),2.)*6.);
    t+=.18*exp(-pow(length(p-vec2(1.05,-.52)),2.)*5.);
    vec2 q=p-vec2(.36+.03*sin(T*.13),.1);float f=exp(-pow(length(q*vec2(1.65,.8)),2.)*5.5)+.7*exp(-pow(length((q-vec2(.02,.3))*vec2(3.2,3.)),2.)*2.);
    return t*(1.-D*min(f,1.)); }
  void main(){vec2 u=gl_FragCoord.xy/R;float asp=R.x/R.y,w=1./N,k=u.x/w,i=floor(k),f=fract(k)-.5;
    float bend=f*w*(1.+L*7.)+L*w*1.6*f*abs(f)*4.;vec2 p=vec2(((i+.5)*w+bend-G.x)*asp,u.y-G.y);
    float ds=L*w*.35;vec3 c=vec3(ramp(scene(p+vec2(ds,0.))).r,ramp(scene(p)).g,ramp(scene(p-vec2(ds,0.))).b);
    float edge=smoothstep(.34,.5,abs(f));c*=1.-.2*L*edge*step(0.,f);c+=c*.22*L*edge*step(f,0.);
    c+=(h(gl_FragCoord.xy+S)-.5)*.022;gl_FragColor=vec4(c,1.);}`;
  const still = matchMedia('(prefers-reduced-motion: reduce)'), rgb = (c) => { const x = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d'); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => v / 255); };
  function ribs(el) {
    if (el.ribs) return el.ribs; const o = el.dataset, cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
    const names = (o.colors || '#1c0203 #7d0a10 #d92a16 #ff8a1c #ffd043').split(/\s+/); names.slice(0, 5).forEach((c, i) => el.style.setProperty(`--r${i}`, c));
    const gl = cv.getContext('webgl', { antialias: false, preserveDrawingBuffer: false, powerPreference: 'low-power' }); if (!gl) return null; // the CSS picture stays
    const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { console.warn('ribbed-glass', gl.getShaderInfoLog(x)); return null; } gl.attachShader(pr, x); } gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    const U = Object.fromEntries(['R', 'T', 'N', 'L', 'D', 'S', 'G', 'C'].map((k) => [k, gl.getUniformLocation(pr, k)])); let cols, seen = false, raf = 0, last = 0, t = +(o.seed || 1) * 7; const aim = [0, 0], lean = [0, 0];
    const read = () => { cols = names.flatMap(rgb); }; read();
    const draw = (W = cv.width, H = cv.height, css = el.clientWidth) => { gl.viewport(0, 0, W, H); const [gx, gy] = ((css < 700 && o.glowPhone) || o.glow || '.44 .5').split(' ').map(Number), v = (k, d) => (o[k] === undefined ? d : +o[k]); gl.uniform2f(U.R, W, H); gl.uniform1f(U.T, t); gl.uniform1f(U.N, Math.max(8, Math.round(v('ribs', 56) * css / 1440))); gl.uniform1f(U.L, v('lens', .6)); gl.uniform1f(U.D, v('shade', .5)); gl.uniform1f(U.S, v('seed', 1) * .137); gl.uniform2f(U.G, gx + lean[0] * .34, 1 - gy + lean[1] * .24); gl.uniform3fv(U.C, cols); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(el.clientWidth * d), h = Math.round(el.clientHeight * d); if (w && h && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; draw(); } };
    const loop = (now) => { raf = 0; if (!seen || document.hidden) return; if (now - last > 12) { lean[0] += (aim[0] - lean[0]) * .045; lean[1] += (aim[1] - lean[1]) * .045; t += Math.min(.06, (now - last) / 1000); last = now; draw(); } raf = requestAnimationFrame(loop); }, go = () => { if (!raf && seen && !still.matches && o.still === undefined) raf = requestAnimationFrame(loop); };
    addEventListener('pointermove', (e) => { const b = el.getBoundingClientRect(); aim[0] = Math.max(-.5, Math.min(.5, (e.clientX - b.left) / b.width - .5)); aim[1] = Math.max(-.5, Math.min(.5, .5 - (e.clientY - b.top) / b.height)); }, { passive: true }); document.documentElement.addEventListener('pointerleave', () => { aim[0] = aim[1] = 0; });
    el.prepend(cv); size(); el.classList.add('is-on'); new ResizeObserver(size).observe(el); new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }).observe(el); document.addEventListener('visibilitychange', go); cv.addEventListener('webglcontextlost', () => { el.classList.remove('is-on'); seen = false; });
    return (el.ribs = { draw, set(k) { Object.assign(o, k); if (k.colors) { names.splice(0, 9, ...k.colors.split(/\s+/)); read(); } draw(); }, png(w, h) { const a = cv.width, b = cv.height; cv.width = w; cv.height = h; draw(w, h, 1440 * w / Math.max(w, h)); const url = cv.toDataURL('image/png'); cv.width = a; cv.height = b; draw(); return url; } });
  }
  window.xfxRibs = ribs; document.querySelectorAll('[data-xfx-ribs]').forEach(ribs);
})();
