import sys, pathlib
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent
out = R / 'out'; out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg = b.new_page(device_scale_factor=1.8, viewport={'width': 1950, 'height': 1400})
    pg.goto(f'file://{R}/posts.html'); pg.wait_for_timeout(1500)
    for el in pg.locator('.w').all():
        el.locator('.s').screenshot(path=str(out / f"mmgc-{el.get_attribute('data-k')}.png"))
    pg2 = b.new_page(device_scale_factor=0.6, viewport={'width': 1950, 'height': 1400})
    pg2.goto(f'file://{R}/posts.html'); pg2.wait_for_timeout(1500)
    pg2.locator('.g').screenshot(path=str(out / (sys.argv[1] if len(sys.argv) > 1 else 'contact-sheet.png')))
    b.close()
