import segno, base64, json, pathlib
R = pathlib.Path('/home/claude/gnv')
BLUE = '#12308f'; DEEP = '#0b1c5c'; OR = '#f4581c'; CREAM = '#fff4df'; GRN = '#3c9a4c'; GRD = '#1f6b34'
U = 'https://strattoncollective.org/book?s='
def qr(url, size, dark=DEEP):
    m = [list(r) for r in segno.make(url, error='m').matrix]; n = len(m)
    d = ''.join(f'M{x},{y}h1v1h-1z' for y in range(n) for x in range(n) if m[y][x])
    return f'<svg viewBox="-1 -1 {n+2} {n+2}" width="{size}" height="{size}" role="img" aria-label="QR code to strattoncollective.org" shape-rendering="crispEdges" style="display: block"><path d="{d}" fill="{dark}"/></svg>'
def tile(url, x, y, s, border=DEEP, rot=0):
    r = f' transform: rotate({rot}deg);' if rot else ''
    return f'<div style="position: absolute; left: {x}px; top: {y}px; width: {s}px; height: {s}px; box-sizing: border-box; background: #ffffff; border: 6px solid {border}; border-radius: 20px; padding: 6px;{r}">{qr(url, s-24)}</div>'
def tag(t, x, y, w, h, bg, fg, fs=21, border='transparent'):
    return f'<div style="position: absolute; left: {x}px; top: {y}px; width: {w}px; height: {h}px; box-sizing: border-box; border-radius: {h//2}px; background: {bg}; color: {fg}; border: 4px solid {border}; display: flex; align-items: center; justify-content: center; font-family: \'Public Sans\', sans-serif; font-weight: 800; font-size: {fs}px; letter-spacing: 0.07em; text-align: center; line-height: 1.05">{t}</div>'
def site(x, y, w, color, fs=25):
    return f'<div style="position: absolute; left: {x}px; top: {y}px; width: {w}px; text-align: center; font-family: \'Public Sans\', sans-serif; font-weight: 800; font-size: {fs}px; letter-spacing: 0.13em; line-height: 1; color: {color}">STRATTONCOLLECTIVE.ORG</div>'
ROOT = 'position: relative; width: 600px; height: 600px; overflow: hidden; border-radius: 64px; '

# ---- 1. CHOMP. STAMP. DONE.  (the sticker is a gator mouth) ----
def teeth(y, up):
    n = 10; w = 600/n; h = 40
    return ''.join(f'<path d="M{i*w+4:.0f},{y} L{i*w+w/2:.0f},{y+(-h if up else h)} L{i*w+w-4:.0f},{y} Z" fill="#ffffff" stroke="{DEEP}" stroke-width="4" stroke-linejoin="round"/>' for i in range(n))
art1 = f'''<svg viewBox="0 0 600 600" width="600" height="600" aria-hidden="true" style="position: absolute; left: 0; top: 0">
<rect width="600" height="600" fill="{OR}"/>
<rect width="600" height="84" fill="{GRN}"/><rect y="78" width="600" height="8" fill="{GRD}"/>
<g fill="{GRD}"><circle cx="150" cy="30" r="7"/><circle cx="450" cy="30" r="7"/></g>
{teeth(84, False)}
<rect y="516" width="600" height="84" fill="{GRN}"/><rect y="514" width="600" height="8" fill="{GRD}"/>
{teeth(516, True)}
</svg>'''
big = f"position: absolute; left: 40px; font-family: 'Alfa Slab One', serif; font-size: 61px; line-height: 1; letter-spacing: 0.01em; text-shadow: 4px 4px 0 {DEEP}"
s1 = f'''<div style="{ROOT}background: {OR}">
{art1}
<div style="position: absolute; left: 0; top: 14px; width: 600px; text-align: center; font-family: 'Public Sans', sans-serif; font-weight: 800; font-size: 23px; letter-spacing: 0.1em; line-height: 1; color: #ffffff; padding-top: 6px">HEY GAINESVILLE, NEED A NOTARY?</div>
<div style="{big}; top: 138px; color: #ffffff">CHOMP.</div>
<div style="{big}; top: 208px; color: #ffe45c">STAMP.</div>
<div style="{big}; top: 278px; color: #ffffff">DONE.</div>
{tile(U+'chomp', 344, 140, 216)}
{tag('MOBILE NOTARY', 40, 376, 250, 56, DEEP, '#ffffff')}
{tag('ONLINE NOTARY', 310, 376, 250, 56, '#ffffff', DEEP)}
<div style="position: absolute; left: 0; top: 440px; width: 600px; text-align: center; font-family: 'Caveat Brush', cursive; font-size: 30px; line-height: 1; color: {DEEP}">scan it. we come to you.</div>
{site(0, 556, 600, '#ffffff', 26)}
</div>'''

# ---- 2. FASTEST STAMP IN THE SWAMP  (gator floating at night) ----
scutes = ''.join(f'<path d="M{x},118 l13,-{h} l13,{h} Z" fill="{GRN}" stroke="{GRD}" stroke-width="4" stroke-linejoin="round"/>' for x, h in [(50,16),(80,22),(110,26),(140,24),(170,18)])
art2 = f'''<svg viewBox="0 0 600 600" width="600" height="600" aria-hidden="true" style="position: absolute; left: 0; top: 0">
<defs><linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1c5c"/><stop offset="1" stop-color="#16379f"/></linearGradient></defs>
<rect width="600" height="600" fill="url(#n)"/>
<circle cx="508" cy="62" r="34" fill="#ffe9a8"/><circle cx="522" cy="52" r="30" fill="#0d2066"/>
<g fill="#ffe9a8"><circle cx="64" cy="40" r="3"/><circle cx="150" cy="24" r="2.5"/><circle cx="398" cy="30" r="3"/><circle cx="300" cy="50" r="2"/></g>
{scutes}
<path d="M30,122 C120,96 190,104 214,104 C220,70 276,66 286,100 L420,108 C426,92 462,90 468,108 C482,110 488,116 488,124 L30,124 Z" fill="{GRN}" stroke="{GRD}" stroke-width="5" stroke-linejoin="round"/>
<ellipse cx="250" cy="94" rx="17" ry="14" fill="#ffe45c"/><ellipse cx="252" cy="94" rx="4.5" ry="12" fill="{DEEP}"/>
<ellipse cx="446" cy="106" rx="6" ry="4" fill="{GRD}"/>
<rect y="122" width="600" height="478" fill="#16379f"/>
<g fill="none" stroke="#8fb3ff" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M0,124 H600"/><path d="M40,140 H170"/><path d="M330,140 H520"/><path d="M210,154 H300"/></g>
</svg>'''
hl = "position: absolute; left: 0; width: 600px; text-align: center; font-family: 'Luckiest Guy', cursive; line-height: 1; letter-spacing: 0.02em"
s2 = f'''<div style="{ROOT}background: #16379f">
{art2}
<div style="{hl}; top: 176px; font-size: 68px; color: {OR}; text-shadow: 4px 5px 0 #07123f; -webkit-text-stroke: 1px #ffb38f">FASTEST STAMP</div>
<div style="{hl}; top: 246px; font-size: 68px; color: #ffffff; text-shadow: 4px 5px 0 #07123f">IN THE SWAMP</div>
{tile(U+'swamp', 40, 328, 200, '#07123f')}
{tag('MOBILE NOTARY', 264, 332, 296, 54, OR, '#07123f')}
{tag('ONLINE NOTARY', 264, 398, 296, 54, '#ffffff', '#07123f')}
<div style="position: absolute; left: 264px; top: 468px; width: 296px; text-align: center; font-family: 'Caveat Brush', cursive; font-size: 28px; line-height: 1; color: #ffe9a8">Gainesville, we come to you</div>
{site(0, 552, 600, '#ffffff', 26)}
</div>'''

# ---- 3. LATER, GATOR? NOPE. NOTARIZED TODAY.  (big gator strolling across) ----
gator = f'<path d="M4,50 C28,40 52,38 72,36 L78,29 L84,36 L90,28 L96,35 L102,27 L108,34 L114,27 L120,34 L126,28 L132,34 L140,33 C143,24 153,23 156,31 L176,33 C186,32 196,34 198,39 C198,43 194,46 188,46 L152,49 L148,53 L152,62 L160,62 L160,68 L141,68 L135,55 L101,56 L98,62 L106,62 L106,68 L87,68 L85,55 C60,55 30,55 4,50 Z" fill="{GRN}" stroke="{GRD}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="150" cy="31" r="3" fill="#ffffff"/><circle cx="150.8" cy="31" r="1.5" fill="{DEEP}"/><path d="M160,46.5 l2.5,4 l2.5,-4.4 M170,45.8 l2.5,4 l2.5,-4.4 M180,45 l2.5,4 l2.5,-4.4" fill="#ffffff" stroke="{GRD}" stroke-width="1" stroke-linejoin="round"/>'
art3 = f'''<svg viewBox="0 0 600 600" width="600" height="600" aria-hidden="true" style="position: absolute; left: 0; top: 0">
<rect width="600" height="600" fill="{CREAM}"/>
<rect width="600" height="16" fill="{OR}"/><rect y="16" width="600" height="10" fill="{BLUE}"/>
<rect y="246" width="600" height="14" fill="{OR}"/><rect y="260" width="600" height="8" fill="{BLUE}"/>
<g transform="translate(34,78) scale(2.66)">{gator}</g>
<rect y="532" width="600" height="68" fill="{BLUE}"/>
</svg>'''
s3 = f'''<div style="{ROOT}background: {CREAM}">
{art3}
<div style="position: absolute; left: 0; top: 46px; width: 600px; text-align: center; font-family: 'Bungee', sans-serif; font-size: 58px; line-height: 1; color: {BLUE}">LATER, GATOR?</div>
<div style="position: absolute; left: 0; top: 284px; width: 600px; text-align: center; font-family: 'Bungee', sans-serif; font-size: 33px; line-height: 1; color: #b63a08">NOPE. NOTARIZED TODAY.</div>
{tile(U+'later', 40, 330, 190, BLUE)}
{tag('MOBILE NOTARY', 254, 334, 306, 52, BLUE, '#ffffff')}
{tag('ONLINE NOTARY', 254, 396, 306, 52, OR, '#07123f')}
<div style="position: absolute; left: 254px; top: 462px; width: 306px; text-align: center; font-family: 'Caveat Brush', cursive; font-size: 32px; line-height: 1; color: {BLUE}">snappy service, no bite</div>
{site(0, 554, 600, '#ffffff', 26)}
</div>'''

S = {'Main': ('Chomp. Stamp. Done.', s1), 'GatorCrossing': ('Fastest Stamp in the Swamp', s2), 'HeyGainesville': ('Later, Gator?', s3)}
GF = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Bungee&family=Caveat+Brush&family=Luckiest+Guy&family=Public+Sans:wght@800&display=swap">'
for name, (title, body) in S.items():
    (R/'root/project'/f'{name}.dc.html').write_text(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title} sticker</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{GF}
<style>
body{{margin:0}}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":600,"height":600}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
''')
json.dump({n: t for n, (t, _) in S.items()}, open(R/'titles.json', 'w'))
ff = {'Alfa Slab One': ('alfa-slab-one', 400), 'Luckiest Guy': ('luckiest-guy', 400), 'Bungee': ('bungee', 400), 'Caveat Brush': ('caveat-brush', 400), 'Public Sans': ('public-sans', 800)}
css = ''.join(f"@font-face{{font-family:'{k}';font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((R/f'node_modules/@fontsource/{p}/files/{p}-latin-{w}-normal.woff2').read_bytes()).decode()})}}" for k, (p, w) in ff.items())
(R/'preview.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0;background:transparent}}#r{{display:flex;gap:40px;padding:30px;background:#d9d9d9;width:max-content}}.s{{width:600px;height:600px}}</style><div id="r">' + ''.join(f'<div class="s">{b}</div>' for _, b in S.values()) + '</div>')
