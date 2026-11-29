"""Renders the README images that are not covers: the banner and the workflow diagram.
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
books = rules = 0
for f in os.listdir(os.path.join(ROOT, 'rules')):
    j = os.path.join(ROOT, 'rules', f, 'rulebook.json')
    if os.path.exists(j): books += 1; rules += len(json.load(open(j))['rules'])
fx = sum(1 for d in os.listdir(os.path.join(ROOT, 'effects', 'fx')) if os.path.isdir(os.path.join(ROOT, 'effects', 'fx', d)))
briefs = sum(1 for f in os.listdir(os.path.join(ROOT, 'effects', 'briefs')) if f.endswith('.md') and f != 'README.md')
passes = sum(1 for l in open(os.path.join(ROOT, 'workflow', 'WORKFLOW.md')) if l.startswith('### Pass:'))
VALS = {'{{BOOKS}}': str(books), '{{RULES}}': str(rules), '{{FX}}': str(fx), '{{BRIEFS}}': str(briefs), '{{PASSES}}': str(passes)}
JOBS = [('proui-banner.html', 'proui-banner.png', 1600, 1000, 'png'), ('workflow.html', 'workflow-v2.jpg', 1600, 1100, 'jpeg')]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        pg = await b.new_page(device_scale_factor=1.25)
        for src, out, w, h, kind in JOBS:
            doc = open(os.path.join(HERE, src)).read().replace('<link rel="stylesheet" href="shared.css">', f'<style>{open(os.path.join(HERE, "shared.css")).read()}</style>')
            doc = doc.replace('<head>', f'<head><style>{FONTS}</style>', 1)
            for k, v in VALS.items(): doc = doc.replace(k, v)
            tmp = os.path.join(HERE, '_' + src); open(tmp, 'w').write(doc)
            await pg.set_viewport_size({'width': w, 'height': h}); await pg.goto('file://' + tmp)
            await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(200)
            await pg.screenshot(path=os.path.join(ROOT, 'assets', out), type=kind, **({'quality': 86} if kind == 'jpeg' else {}))
            os.remove(tmp); print('rendered', out, VALS)
        await b.close()
asyncio.run(main())
