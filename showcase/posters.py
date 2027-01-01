#!/usr/bin/env python3
"""Takes the still picture of every demo, the one a tile shows until somebody points at it.
   python3 showcase/posters.py [slug ...]      needs: pip install playwright pillow, and Chrome
   It plays each demo, takes a picture every 400 ms and keeps the fullest calm one. `still: 1800` in a demo means: do not play it, wait so long, take it. `still: 1500 40%` scrolls down so far first."""
import concurrent.futures as cf, functools, http.server, io, json, os, re, subprocess, sys, tempfile, threading
from PIL import Image, ImageChops, ImageFilter, ImageStat
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'posters'); PORT = 8137
CHROME = next((p for p in ('/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome') if os.path.exists(p)), None)

def box(size, group, w):
    sw, sh = (756 if size == 'wide' else 370), 310
    if group == 'App bars': sw, sh = 216, 410
    if group == 'Buttons': sw, sh = (563 if size == 'wide' else 274), 173
    if group == 'Whole pages': sw, sh = (1140, 590) if size == 'wide' else (563, 374)
    if sw > 560 and w < 500: w = sw
    return sw, w, round(sh * w / sw)

def work(jobs):
    done = []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME, args=['--no-sandbox', '--enable-unsafe-swiftshader'])
        def take(j):
            sw, w, h = box(j['size'], j['group'], j['w']); scale = min(2, 1180 / sw) * sw / w; c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=scale, color_scheme='dark')
            still = j.get('still'); c.add_init_script("if(!window.name)window.name='tile';" + ('window.posing=true;' if still else '')); g = c.new_page(); g.goto(f"http://localhost:{PORT}/{j['url']}"); g.add_style_tag(content='html.tile{background:#0b0b0d!important}') if 'pages' not in j['url'] and 'code/' not in j['url'] else 0
            shots = []; ms, _, far = (still or '300').partition(' ')
            if far: g.evaluate('p => { const go = (q) => scrollTo({ top: (document.documentElement.scrollHeight - innerHeight) * p * q, behavior: "instant" }); let q = 0; const t = setInterval(() => { go(q = Math.min(1, q + .1)); if (q === 1) clearInterval(t); }, 40); }', int(far.strip('%')) / 100)
            g.wait_for_timeout(int(ms))
            for _ in range(1 if still else 13):
                shots.append(Image.open(io.BytesIO(g.screenshot(timeout=15000))).convert('RGB')); g.wait_for_timeout(330)
            def full(im): a = im.resize((240, max(1, round(240 * h / w)))).convert('L'); return ImageStat.Stat(a.filter(ImageFilter.FIND_EDGES)).mean[0] + ImageStat.Stat(a).stddev[0] * .25
            def calm(i): return min(ImageStat.Stat(ImageChops.difference(shots[i].convert('L'), shots[k].convert('L'))).mean[0] for k in (i - 1, i + 1) if 0 <= k < len(shots)) if len(shots) > 1 else 0
            best = max(range(len(shots)), key=lambda i: full(shots[i]) - calm(i) * 1.6)
            shots[best].save(os.path.join(OUT, j['slug'] + '.webp'), quality=76, method=6); done.append((j['slug'], best, os.path.getsize(os.path.join(OUT, j['slug'] + '.webp')) // 1024)); c.close()
        for j in jobs:
            for go in range(4):
                try: take(j); break
                except Exception as e: # a slow computer now and then misses a picture: a new browser, the same demo
                    try: b.close()
                    except Exception: pass
                    b = p.chromium.launch(executable_path=CHROME, args=['--no-sandbox', '--enable-unsafe-swiftshader'])
            else: print('no picture of', j['slug'])
        b.close()
    return done

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); site = tempfile.mkdtemp(); subprocess.run(['node', os.path.join(HERE, 'build.mjs'), site], check=True)
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('', PORT), functools.partial(Quiet, directory=site)); threading.Thread(target=srv.serve_forever, daemon=True).start()
    html = open(os.path.join(site, 'index.html')).read(); data = json.loads(re.search(r'id="data">(.*?)</script>', html, re.S)[1]); sizes = {s: z for z, s in re.findall(r'<li class="tile (\w+)(?: solo)?" id="t-([\w-]+)"', html)}; jobs = []
    for slug, d in data.items():
        head = dict(re.findall(r'^(\w+): *(.*)$', open(os.path.join(HERE, 'demos', slug + '.html')).read().split('-->')[0], re.M))
        if head.get('fx') == 'button-reactions' or (sys.argv[1:] and slug not in sys.argv[1:]): continue
        jobs.append(dict(slug=slug, url=d['url'], size=sizes[slug], group=head['group'], w=int(head.get('w', 380)), still=head.get('still')))
    n = 3
    with cf.ProcessPoolExecutor(n) as ex: done = sum(ex.map(work, [jobs[i::n] for i in range(n)]), [])
    print(len(done), 'pictures,', sum(x[2] for x in done), 'kB'); srv.shutdown()
