"""Dựng hình minh hoạ thiệp thành ảnh WebP.

    python3 tools/art/render.py sen            # dựng mọi hình của concept sen
    python3 tools/art/render.py sen bouquet    # chỉ dựng một vài hình

Cần: pip install playwright pillow && playwright install chromium
Ảnh ra: assets/img/art/<concept>/<tên>.webp (nền trong suốt, độ phân giải x2).
"""
import io
import os
import sys

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TOOLS = os.path.join(ROOT, 'tools', 'art')
OUT = os.path.join(ROOT, 'assets', 'img', 'art')


def main():
    group = sys.argv[1]
    only = set(sys.argv[2:])
    scripts = [open(os.path.join(TOOLS, n), encoding='utf-8').read() for n in ('lib.js', f'{group}.js')]
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(device_scale_factor=2, viewport={'width': 1400, 'height': 1400})
        pg.set_content('<!doctype html><html><body style="margin:0;background:transparent"></body></html>')
        for s in scripts:
            pg.add_script_tag(content=s)
        arts = pg.evaluate('window.ART.map(a => ({dir: a.dir, name: a.name, w: a.w, h: a.h, q: a.q || 0, trim: !!a.trim}))')
        for i, a in enumerate(arts):
            if only and a['name'] not in only and f"{a['dir']}/{a['name']}" not in only and a['dir'] not in only:
                continue
            pg.set_viewport_size({'width': a['w'], 'height': a['h']})
            pg.evaluate(f'document.body.innerHTML = window.ART[{i}].svg')
            pg.wait_for_timeout(150)
            png = pg.locator('svg').first.screenshot(omit_background=True)
            im = Image.open(io.BytesIO(png))
            if a['trim']:  # bỏ lề trong suốt, chừa 12px
                x0, y0, x1, y1 = im.getchannel('A').point(lambda v: 255 if v > 6 else 0).getbbox()
                im = im.crop((max(0, x0 - 12), max(0, y0 - 12), min(im.width, x1 + 12), min(im.height, y1 + 12)))
            d = os.path.join(OUT, a['dir'])
            os.makedirs(d, exist_ok=True)
            path = os.path.join(d, a['name'] + '.webp')
            im.save(path, 'WEBP', quality=a['q'] or 86, method=6)
            print(f"{a['dir']}/{a['name']}.webp {im.size[0]}x{im.size[1]} {os.path.getsize(path) // 1024}KB")
        b.close()


if __name__ == '__main__':
    main()
