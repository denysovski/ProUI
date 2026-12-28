"""Renders the picture at the top of the main README.
Usage: python3 render.py <node_modules with @fontsource>   (needs Playwright and Google Chrome)
Counts are read from the repository, so the images never show stale numbers."""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
NM = os.path.abspath(sys.argv[1]); HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
def ff(n, p, w='400'): return f"@font-face{{font-family:{n};src:url(file://{NM}/{p}) format('woff2');font-weight:{w}}}"
FONTS = '\n'.join([ff('Bricolage', '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', '200 800'),
  ff('Hanken', '@fontsource/hanken-grotesk/files/hanken-grotesk-latin-400-normal.woff2'), ff('Hanken', '@fontsource/hanken-grotesk/files/hanken-grotesk-latin-500-normal.woff2', '500'),
  ff('Hanken', '@fontsource/hanken-grotesk/files/hanken-grotesk-latin-600-normal.woff2', '600'), ff('JB', '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2'),
  ff('JB', '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2', '500')]
  + [ff("'Inter Tight'", f'@fontsource/inter-tight/files/inter-tight-latin-{w}-normal.woff2', str(w)) for w in (400, 500, 600, 700, 800)])
HOST = ''.join(ff("'Host Grotesk'", f'@fontsource/host-grotesk/files/host-grotesk-latin-{w}-normal.woff2', str(w)) for w in (400, 500, 600))
books = rules = 0
for f in os.listdir(os.path.join(ROOT, 'rules')):
    j = os.path.join(ROOT, 'rules', f, 'rulebook.json')
    if os.path.exists(j): books += 1; rules += len(json.load(open(j))['rules'])
fx = sum(1 for d in os.listdir(os.path.join(ROOT, 'motion', 'effects', 'fx')) if os.path.isdir(os.path.join(ROOT, 'motion', 'effects', 'fx', d))) + 9  # app-nav holds ten
briefs = sum(1 for f in os.listdir(os.path.join(ROOT, 'motion', 'effects', 'briefs')) if f.endswith('.md') and f != 'README.md')
passes = sum(1 for f in os.listdir(os.path.join(ROOT, 'workflow')) if f[:2].isdigit())
VALS = {'{{BOOKS}}': str(books), '{{RULES}}': str(rules), '{{FX}}': str(fx), '{{BRIEFS}}': str(briefs), '{{PASSES}}': str(passes)}
JOBS = [('proui-cover.html', 'proui-cover.png', 2000, 1250, 'png')]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        pg = await b.new_page(device_scale_factor=1)
        for src, out, w, h, kind in JOBS:
            doc = open(os.path.join(HERE, src)).read().replace('<link rel="stylesheet" href="shared.css">', f'<style>{open(os.path.join(HERE, "shared.css")).read()}</style>')
            doc = doc.replace('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600&display=swap">', '<style>' + HOST + '</style>')
            doc = doc.replace('<head>', f'<head><style>{FONTS}</style>', 1)
            for k, v in VALS.items(): doc = doc.replace(k, v)
            tmp = os.path.join(HERE, '_' + src); open(tmp, 'w').write(doc)
            await pg.set_viewport_size({'width': w, 'height': h}); await pg.goto('file://' + tmp)
            await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(200)
            await pg.screenshot(path=os.path.join(ROOT, 'assets', out), type=kind, **({'quality': 86} if kind == 'jpeg' else {}))
            os.remove(tmp); print('rendered', out, VALS)
        await b.close()
asyncio.run(main())
