import runpy, base64, pathlib, re
g = runpy.run_path('make2.py'); R = pathlib.Path('/home/claude/gnv')
BLUE, DEEP, OR, CREAM, GRN, GRD = (g[k] for k in ['BLUE','DEEP','OR','CREAM','GRN','GRD'])
qr, teeth, gator, scutes, U = g['qr'], g['teeth'], g['gator'], g['scutes'], g['U']
# ---------- Facebook squares: same stickers, QR tile swapped for a "tap the link" badge, square corners ----------
def badge(x, y, s, bg='#ffe45c', fg=DEEP, border=DEEP):
    return f'<div style="position: absolute; left: {x}px; top: {y}px; width: {s}px; height: {s}px; box-sizing: border-box; border-radius: 50%; background: {bg}; border: 6px solid {border}; color: {fg}; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; transform: rotate(-6deg); font-family: \'Alfa Slab One\', serif; line-height: 1.02"><span style="font-size: {s*0.19:.0f}px">TAP</span><span style="font-size: {s*0.115:.0f}px">THE LINK</span><span style="font-size: {s*0.115:.0f}px">TO BOOK</span><svg viewBox="0 0 40 26" width="{s*0.2:.0f}" aria-hidden="true" style="margin-top: 6px"><path d="M4,4 L20,22 L36,4" fill="none" stroke="{fg}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'
fb = {}
for k, name in [('s1','chomp'),('s2','swamp'),('s3','later')]:
    s = g[k].replace('border-radius: 64px; ', '')
    a = s.index('<div style="position: absolute; left:', s.index('<svg viewBox="-1 -1') - 400); a = s.rfind('<div style="position: absolute; left:', 0, s.index('<svg viewBox="-1 -1'))
    b = s.index('</svg></div>', a) + len('</svg></div>')
    m = re.search(r'left: (\d+)px; top: (\d+)px; width: (\d+)px', s[a:b]); x, y, w = map(int, m.groups())
    s = s[:a] + badge(x, y, w, *( ('#ffe45c', DEEP, DEEP) if name != 'swamp' else ('#ffe9a8', '#07123f', '#07123f'))) + s[b:]
    s = s.replace('scan it. we come to you.', 'tap the link. we come to you.')
    fb[name] = s
# ---------- Folder covers: Letter portrait, 816 x 1056 ----------
def card(y, url, border=DEEP, h=250):
    return f'''<div style="position: absolute; left: 68px; top: {y}px; width: 680px; height: {h}px; box-sizing: border-box; background: #ffffff; border: 6px solid {border}; border-radius: 26px; box-shadow: 8px 8px 0 {border}">
<div style="position: absolute; left: 34px; top: 30px; font-family: 'Public Sans', sans-serif; font-weight: 800; font-size: 29px; letter-spacing: 0.06em; line-height: 1.1; color: {DEEP}">YOUR NOTARIZED<br>DOCUMENTS</div>
<div style="position: absolute; left: 34px; top: 122px; font-family: 'Public Sans', sans-serif; font-weight: 800; font-size: 15px; letter-spacing: 0.1em; color: #4a5370">PREPARED FOR</div>
<div style="position: absolute; left: 34px; top: 178px; width: 400px; border-bottom: 3px solid {DEEP}"></div>
<div style="position: absolute; left: 34px; top: 196px; font-family: 'Caveat Brush', cursive; font-size: 25px; line-height: 1; color: {BLUE}">keep these somewhere safe</div>
<div style="position: absolute; right: 30px; top: 26px; width: 162px; text-align: center"><div style="border: 4px solid {DEEP}; border-radius: 14px; padding: 5px; background: #fff">{qr(url, 144)}</div><div style="margin-top: 8px; font-family: 'Public Sans', sans-serif; font-weight: 800; font-size: 13px; letter-spacing: 0.06em; line-height: 1.2; color: {DEEP}">NEED US AGAIN?<br>SCAN TO BOOK</div></div>
</div>'''
def foot(y, color, sub):
    return f'''<div style="position: absolute; left: 0; top: {y}px; width: 816px; text-align: center; font-family: 'Public Sans', sans-serif; font-weight: 800; color: {color}"><div style="font-size: 27px; letter-spacing: 0.14em; line-height: 1">STRATTON COLLECTIVE</div><div style="font-size: 17px; letter-spacing: 0.1em; line-height: 1; margin-top: 12px; color: {sub}">MOBILE + ONLINE NOTARY &nbsp;·&nbsp; (352) 443-6272 &nbsp;·&nbsp; STRATTONCOLLECTIVE.ORG</div></div>'''
P = 'position: relative; width: 816px; height: 1056px; overflow: hidden; '
def teethw(y, up, n=12, h=52):
    w = 816/n
    return ''.join(f'<path d="M{i*w+5:.0f},{y} L{i*w+w/2:.0f},{y+(-h if up else h)} L{i*w+w-5:.0f},{y} Z" fill="#ffffff" stroke="{DEEP}" stroke-width="5" stroke-linejoin="round"/>' for i in range(n))
big = f"position: absolute; left: 0; width: 816px; text-align: center; font-family: 'Alfa Slab One', serif; font-size: 136px; line-height: 1; text-shadow: 7px 7px 0 {DEEP}"
c1 = f'''<div style="{P}background: {OR}">
<svg viewBox="0 0 816 1056" width="816" height="1056" aria-hidden="true" style="position: absolute; left: 0; top: 0">
<rect width="816" height="92" fill="{GRN}"/><rect y="84" width="816" height="10" fill="{GRD}"/>{teethw(92, False)}
<rect y="920" width="816" height="136" fill="{GRN}"/><rect y="916" width="816" height="10" fill="{GRD}"/>{teethw(918, True)}
<g fill="{GRD}"><circle cx="210" cy="40" r="9"/><circle cx="606" cy="40" r="9"/></g></svg>
<div style="{big}; top: 176px; color: #ffffff">CHOMP.</div>
<div style="{big}; top: 316px; color: #ffe45c">STAMP.</div>
<div style="{big}; top: 456px; color: #ffffff">DONE.</div>
{card(612, U+'chomp')}
{foot(962, '#ffffff', '#ffffff')}
</div>'''
hl = "position: absolute; left: 0; width: 816px; text-align: center; font-family: 'Luckiest Guy', cursive; line-height: 1; letter-spacing: 0.02em; font-size: 104px"
c2 = f'''<div style="{P}background: #16379f">
<svg viewBox="0 0 816 1056" width="816" height="1056" aria-hidden="true" style="position: absolute; left: 0; top: 0">
<rect width="816" height="300" fill="#0b1c5c"/>
<circle cx="672" cy="96" r="52" fill="#ffe9a8"/><circle cx="694" cy="80" r="46" fill="#0b1c5c"/>
<g fill="#ffe9a8"><circle cx="90" cy="60" r="4"/><circle cx="220" cy="36" r="3.5"/><circle cx="520" cy="48" r="4"/><circle cx="400" cy="84" r="3"/><circle cx="130" cy="130" r="3"/></g>
<g transform="translate(40,102) scale(1.45)">{scutes}<path d="M30,122 C120,96 190,104 214,104 C220,70 276,66 286,100 L420,108 C426,92 462,90 468,108 C482,110 488,116 488,124 L30,124 Z" fill="{GRN}" stroke="{GRD}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="250" cy="94" rx="17" ry="14" fill="#ffe45c"/><ellipse cx="252" cy="94" rx="4.5" ry="12" fill="{DEEP}"/><ellipse cx="446" cy="106" rx="6" ry="4" fill="{GRD}"/></g>
<rect y="280" width="816" height="776" fill="#16379f"/>
<g fill="none" stroke="#8fb3ff" stroke-width="6" stroke-linecap="round" opacity=".8"><path d="M0,283 H816"/><path d="M60,306 H240"/><path d="M460,306 H720"/><path d="M290,326 H410"/></g>
<rect y="930" width="816" height="126" fill="#0b1c5c"/></svg>
<div style="{hl}; top: 376px; color: {OR}; text-shadow: 6px 7px 0 #07123f">FASTEST STAMP</div>
<div style="{hl}; top: 484px; color: #ffffff; text-shadow: 6px 7px 0 #07123f">IN THE SWAMP</div>
{card(634, U+'swamp', '#07123f')}
{foot(966, '#ffffff', '#ffe9a8')}
</div>'''
c3 = f'''<div style="{P}background: {CREAM}">
<svg viewBox="0 0 816 1056" width="816" height="1056" aria-hidden="true" style="position: absolute; left: 0; top: 0">
<rect width="816" height="26" fill="{OR}"/><rect y="26" width="816" height="16" fill="{BLUE}"/>
<rect y="436" width="816" height="20" fill="{OR}"/><rect y="456" width="816" height="12" fill="{BLUE}"/>
<g transform="translate(46,196) scale(3.62)">{gator}</g>
<rect y="930" width="816" height="126" fill="{BLUE}"/></svg>
<div style="position: absolute; left: 0; top: 92px; width: 816px; text-align: center; font-family: 'Bungee', sans-serif; font-size: 84px; line-height: 1; color: {BLUE}">LATER, GATOR?</div>
<div style="position: absolute; left: 0; top: 506px; width: 816px; text-align: center; font-family: 'Bungee', sans-serif; font-size: 46px; line-height: 1; color: #b63a08">NOPE. NOTARIZED TODAY.</div>
{card(604, U+'later', BLUE)}
{foot(966, '#ffffff', '#ffffff')}
</div>'''
covers = {'chomp': c1, 'swamp': c2, 'later': c3}
ff = {'Alfa Slab One': ('alfa-slab-one', 400), 'Luckiest Guy': ('luckiest-guy', 400), 'Bungee': ('bungee', 400), 'Caveat Brush': ('caveat-brush', 400), 'Public Sans': ('public-sans', 800)}
css = ''.join(f"@font-face{{font-family:'{k}';font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((R/f'node_modules/@fontsource/{p}/files/{p}-latin-{w}-normal.woff2').read_bytes()).decode()})}}" for k, (p, w) in ff.items())
(R/'fb.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0}}#r{{display:flex;gap:30px;padding:20px;background:#d9d9d9;width:max-content}}.s{{width:600px;height:600px}}</style><div id="r">' + ''.join(f'<div class="s">{b}</div>' for b in fb.values()) + '</div>')
(R/'covers.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}@page{{size:8.5in 11in;margin:0}}body{{margin:0}}.p{{width:816px;height:1056px;page-break-after:always;break-after:page}}@media screen{{#r{{display:flex;gap:30px;padding:20px;background:#d9d9d9;width:max-content}}}}</style><div id="r">' + ''.join(f'<div class="p">{b}</div>' for b in covers.values()) + '</div>')
