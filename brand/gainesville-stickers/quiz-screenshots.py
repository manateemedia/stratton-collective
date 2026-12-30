from playwright.sync_api import sync_playwright
import json,sys
CSS='''@font-face{font-family:"Libre Caslon Text";src:url(file:///home/claude/quizshots/node_modules/@fontsource/libre-caslon-text/files/libre-caslon-text-latin-400-normal.woff2)}
@font-face{font-family:"Libre Caslon Text";font-weight:700;src:url(file:///home/claude/quizshots/node_modules/@fontsource/libre-caslon-text/files/libre-caslon-text-latin-700-normal.woff2)}
'''+''.join(f'@font-face{{font-family:"Public Sans";font-weight:{w};src:url(file:///home/claude/quizshots/node_modules/@fontsource/public-sans/files/public-sans-latin-{w}-normal.woff2)}}' for w in (400,500,600,700,800))+'nextjs-portal{display:none!important}'
steps=json.loads(sys.argv[1])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=3,is_mobile=True,has_touch=True)
    pg.route('**/api/**',lambda r:r.abort())
    pg.route('**calendly**',lambda r:r.abort())
    pg.goto('http://localhost:3311/quiz',wait_until='networkidle');pg.add_style_tag(content=CSS);pg.wait_for_timeout(2000)
    for i,s in enumerate(steps):
        if s.startswith('fill:'):
            sel,val=s[5:].split('|',1);pg.fill(sel,val)
        elif s.startswith('shot:'):
            pg.wait_for_timeout(900);pg.screenshot(path=f'/home/claude/quizshots/{s[5:]}.png')
        else:
            pg.get_by_role('button',name=s,exact=False).first.click()
        pg.wait_for_timeout(700)
    print(pg.evaluate("[...document.querySelectorAll('button')].map(b=>b.innerText.trim().replace(/\\n/g,' / ')).filter(Boolean).slice(0,25)"))
    print(pg.evaluate("[...document.querySelectorAll('input,textarea')].map(i=>i.type+':'+(i.name||i.placeholder))"))
    b.close()
