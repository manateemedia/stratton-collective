from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
    pg=b.new_page(device_scale_factor=3.4,viewport={'width':1350,'height':1300}); pg.goto('file:///home/claude/gnv/posts13.html'); pg.wait_for_timeout(1500)
    for el in pg.locator('.s').all(): el.screenshot(path=f"/home/claude/gnv/posts/{el.get_attribute('data-k')}.png")
    pg2=b.new_page(device_scale_factor=0.6,viewport={'width':1350,'height':1300}); pg2.goto('file:///home/claude/gnv/posts13.html'); pg2.wait_for_timeout(1500)
    pg2.locator('.g').screenshot(path='/home/claude/gnv/posts/quiz-sheet.png'); b.close()
