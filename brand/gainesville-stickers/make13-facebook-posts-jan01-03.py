# Stratton Collective drafts, Dec 21 refill run: Jan 1 to 3, 2027.
#  8 AM Google review (word for word, read from the live Google listing Dec 21), 12 PM fun (sticker look), 8 PM city.
# Run from /home/claude/gnv (make4.py = make4-facebook-posts.py, fonts in node_modules). Writes posts13.html + captions13.json.
# Button reads "TAP CONTACT US TO BOOK" because captions carry no web address (Meta 8 link cap, Dec 17).
import runpy, pathlib, json, html
g = runpy.run_path('make4.py'); R = pathlib.Path('/home/claude/gnv')
T, svg, band, P, lg = (g[k] for k in ['T','svg','band','P','lg'])
BLUE, DEEP, OR, CREAM, GRN, GRD, YEL, NAVY, SEAL, MIST = (g[k] for k in ['BLUE','DEEP','OR','CREAM','GRN','GRD','YEL','NAVY','SEAL','MIST'])
ALFA, BUN, CAV, PS, CAS = (g[k] for k in ['ALFA','BUN','CAV','PS','CAS'])
SH = f'text-shadow:4px 4px 0 {DEEP}'
def tap(x, y, bg=YEL, fg=DEEP, w=300):
    return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:52px;border-radius:26px;background:{bg};border:4px solid {fg};box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-family:{PS};font-weight:800;font-size:17px;letter-spacing:.07em;white-space:nowrap;color:{fg}">TAP CONTACT US TO BOOK</div>'
posts = {}
# ---------- 8 AM reviews ----------
REV = [
 ('aly','Aly J.',"I was very clear on the steps to take to complete my important documents. I will contact them again for my notary needs."),
 ('ricardo','Ricardo P. C.',"I want to thank Nicolette Stratton for her attention, kindness, and professionalism in her notary services. Excellent service, thank you very much, Nicolette."),
 ('amy','Amy Q.',"Nicolette was wonderful to work with. She was polite and very professional. She made everything I needed to do extremely easy for me. Thanks again Nicolette!"),
]
def rcard(q, who):
    size = 28 if len(q) < 150 else 26
    return f'<div style="{P}background:{MIST}">' + T(40,40,520,'★★★★★',PS,34,'#e3be6a',extra='letter-spacing:6px') + T(40,88,520,'5 stars on Google',PS,19,NAVY,extra='font-weight:700') + f'<div style="position:absolute;left:48px;top:122px;width:504px;height:290px;display:flex;align-items:center;justify-content:center;text-align:center;font-family:{CAS};font-size:{size}px;line-height:1.4;color:{NAVY}">“{html.escape(q)}”</div>' + T(40,420,520,f'{who}, Google review',PS,19,'#5d6275',extra='font-weight:600') + lg(262,450,76) + f'<div style="position:absolute;left:0;top:528px;width:600px;height:72px;background:{NAVY}"></div>' + T(0,552,600,'strattoncollective.org &nbsp;·&nbsp; (352) 443-6272',PS,19,'#fff',extra='font-weight:600') + '</div>'
for k,w,q in REV: posts[f'review-{k}'] = rcard(q,w)
# ---------- 12 PM fun ----------
stamp = (f'<g transform="translate(456,262) rotate(-10) scale(.9)"><rect x="-38" y="-130" width="76" height="90" rx="30" fill="{OR}" stroke="{DEEP}" stroke-width="7"/><rect x="-60" y="-46" width="120" height="34" rx="8" fill="{OR}" stroke="{DEEP}" stroke-width="7"/>'
         f'<rect x="-96" y="-12" width="192" height="40" rx="8" fill="#fff" stroke="{DEEP}" stroke-width="7"/><g transform="translate(0,110)"><rect x="-110" y="-48" width="220" height="96" rx="10" fill="none" stroke="#ef3e4a" stroke-width="7"/>'
         f'<text x="0" y="24" text-anchor="middle" font-family="Alfa Slab One" font-size="66" fill="#ef3e4a">2027</text></g></g>')
posts['fun-samestamp'] = f'<div style="{P}background:{BLUE}">{svg(stamp)}' + T(36,58,330,'NEW YEAR.',ALFA,46,'#fff','left',SH) + T(36,114,330,'NEW YOU.',ALFA,46,YEL,'left',SH) + T(36,190,330,'SAME STAMP.',ALFA,40,'#fff','left',SH) + T(36,290,300,"and it's doing great",CAV,38,'#ffe9a8','left','line-height:1.1') + tap(36,440) + band(DEEP) + '</div>'
paper = (f'<g transform="translate(470,250) rotate(8)"><rect x="-90" y="-120" width="180" height="230" rx="8" fill="#fff" stroke="{DEEP}" stroke-width="7"/>'
         + ''.join(f'<path d="M-62,{y} H62" stroke="#c9cfdd" stroke-width="8" stroke-linecap="round"/>' for y in (-80,-50,-20,10,40)) +
         f'<path d="M-62,76 H10" stroke="{DEEP}" stroke-width="6" stroke-linecap="round" stroke-dasharray="4 10"/>'
         f'<g transform="translate(46,-112) rotate(-14)"><rect x="-46" y="-30" width="92" height="60" fill="{YEL}" stroke="{DEEP}" stroke-width="6"/><text x="0" y="12" text-anchor="middle" font-family="Caveat Brush" font-size="34" fill="{DEEP}">2026!</text></g></g>'
         f'<rect x="330" y="372" width="270" height="20" fill="{DEEP}"/>')
posts['fun-counter'] = f'<div style="{P}background:{OR}">{svg(paper)}' + T(36,58,330,'THAT FORM',ALFA,44,'#fff','left',SH) + T(36,110,330,'FROM 2026?',ALFA,44,YEL,'left',SH) + T(36,190,320,'STILL ON',ALFA,34,'#fff','left',SH) + T(36,232,320,'THE COUNTER.',ALFA,34,'#fff','left',SH) + T(36,318,300,'we can fix that today',CAV,38,DEEP,'left','line-height:1.1') + tap(36,440) + band(DEEP) + '</div>'
cal = (f'<g transform="translate(486,310) scale(.9)"><rect x="-90" y="-100" width="180" height="200" rx="16" fill="#fff" stroke="{DEEP}" stroke-width="7"/><rect x="-90" y="-100" width="180" height="50" rx="14" fill="#ef3e4a" stroke="{DEEP}" stroke-width="7"/>'
       f'<text x="0" y="-64" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="24" fill="#fff">JAN</text><text x="0" y="20" text-anchor="middle" font-family="Alfa Slab One" font-size="80" fill="{DEEP}">4</text>'
       f'<text x="0" y="74" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="26" fill="{OR}">MONDAY</text><path d="M-50,-116 V-84 M50,-116 V-84" stroke="{DEEP}" stroke-width="10" stroke-linecap="round"/></g>')
posts['fun-monday'] = f'<div style="{P}background:{GRN}">{svg(cal)}' + T(36,58,330,'BACK TO',ALFA,46,'#fff','left',SH) + T(36,114,330,'WORK',ALFA,46,'#fff','left',SH) + T(36,170,330,'TOMORROW?',ALFA,42,YEL,'left',SH) + T(36,276,300,'get the paperwork done today',CAV,38,DEEP,'left','line-height:1.1') + tap(36,440) + band(DEEP) + '</div>'
# ---------- 8 PM cities ----------
def city(key, name, county, line, sub, art, bg, accent, ink=DEEP, size=74, namecolor='#fff', shadow=None):
    art = f'<g transform="translate(462,300) scale(1.12) translate(-468,-310)">{art}</g>'
    posts[key] = f'<div style="{P}background:{bg}">{svg(art)}' + T(40,44,520,'HEY,',CAV,44,accent,'left') + T(36,88,540,name.upper()+'!',ALFA,size,namecolor,'left',f'text-shadow:5px 5px 0 {shadow or ink}') + T(40,196,310,line,BUN,30,accent,'left','line-height:1.14') + T(40,376,280,sub,CAV,31,namecolor,'left','line-height:1.1') + T(40,472,520,f'MOBILE + ONLINE NOTARY &nbsp;·&nbsp; {county.upper()}',PS,16,namecolor,'left','font-weight:800;letter-spacing:.08em') + band(ink if bg!=ink else '#07123f') + '</div>'
shield = (f'<g transform="translate(468,300)"><path d="M-90,-100 H90 C96,-40 100,20 60,70 C40,96 14,108 0,118 C-14,108 -40,96 -60,70 C-100,20 -96,-40 -90,-100 Z" fill="#fff" stroke="{DEEP}" stroke-width="8" stroke-linejoin="round"/>'
          f'<path d="M-90,-100 H90 L86,-62 H-86 Z" fill="{DEEP}"/><text x="0" y="-70" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="20" fill="#fff">U.S.</text>'
          f'<text x="0" y="36" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="84" fill="{DEEP}">441</text></g>')
city('city-lakecity','Lake City','Columbia County','WE KNOW THE WAY UP 441.','mobile notary, we come to you', shield, BLUE, YEL, '#07123f', size=66)
manatee = (f'<g transform="translate(468,300)"><path d="M-130,10 C-130,-50 -60,-70 0,-60 C60,-50 110,-30 120,0 C126,20 110,40 80,44 C30,52 -40,60 -90,46 C-118,38 -130,28 -130,10 Z" fill="#9fb1bd" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/>'
           f'<path d="M-126,14 C-170,-20 -190,10 -186,30 C-182,56 -150,60 -122,30 Z" fill="#9fb1bd" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/>'
           f'<path d="M20,40 C26,70 10,86 -6,80" fill="none" stroke="{DEEP}" stroke-width="7" stroke-linecap="round"/><circle cx="86" cy="-14" r="6" fill="{DEEP}"/><path d="M112,8 q6,6 0,12" fill="none" stroke="{DEEP}" stroke-width="5" stroke-linecap="round"/></g>'
           f'<g fill="none" stroke="#dff8f2" stroke-width="7" stroke-linecap="round" opacity=".9"><path d="M330,420 q20,-14 40,0 t40,0 t40,0 t40,0 t40,0 t40,0"/></g>')
city('city-chiefland','Chiefland','Levy County',"MANATEES TAKE THEIR TIME. WE DON'T.",'same day, at your place or online', manatee, '#1f8f8a', YEL, size=66)
city('city-haile','Haile','Alachua County',"STAY IN THE VILLAGE. WE'LL COME OVER.",'mobile notary at your front door', g['house'], CREAM, '#b63a08', BLUE, size=74, namecolor=BLUE, shadow='#ffb38f')
css = (R/'posts.html').read_text().split('<style>')[1].split('body{')[0]
(R/'posts13.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0}}.g{{display:flex;flex-wrap:wrap;gap:24px;padding:24px;background:#d9d9d9;width:1896px}}.s{{width:600px;height:600px}}</style><div class="g">' + ''.join(f'<div class="s" data-k="{k}">{v}</div>' for k,v in posts.items()) + '</div>')
# ---------- captions ----------
BLOCK = '\n\nBook a notary now: tap Stratton Collective above, then tap Contact Us to book on our website.\n\n352-443-6272\ninfo@strattoncollective.org'
def tags(town, county): t = town.replace(' ', ''); return f'\n\n#{t}Notary #{t}FL #{county.replace(" ", "")} #MobileNotary'
ROWS = [
 ('2027-01-01','8:00 AM','review-aly',"Aly knew every step before she signed. Explaining it is part of the job."),
 ('2027-01-01','12:00 PM','fun-samestamp',"New year, new you. The stamp is the same, and honestly it's doing great. Happy New Year!"),
 ('2027-01-01','8:00 PM','city-lakecity',"Lake City, we already know the way up 441. Stay put and we'll bring the notary to you.", ('LakeCity','Columbia County')),
 ('2027-01-02','8:00 AM','review-ricardo',"Ricardo, thank you. Kindness is part of the service here, every time."),
 ('2027-01-02','12:00 PM','fun-counter',"It's a brand new year. The form on the counter didn't get the memo. We can come to you and get it done."),
 ('2027-01-02','8:00 PM','city-chiefland',"Chiefland, the manatees at Manatee Springs take their time. We don't. We come to you, often the same day.", ('Chiefland','Levy County')),
 ('2027-01-03','8:00 AM','review-amy',"Amy says we made it easy. That's the whole idea."),
 ('2027-01-03','12:00 PM','fun-monday',"Back to work tomorrow? Knock out the paperwork today and start Monday ahead."),
 ('2027-01-03','8:00 PM','city-haile',"Haile, skip the drive across town. We'll come to the house.", ('Haile','Alachua County')),
]
caps = []
for r in ROWS:
    full = r[3] + BLOCK + (tags(*r[4]) if len(r) > 4 else '')
    for bad in ('—','–','http','.org/','strattoncollective.org\n','Sharon'): assert bad not in full.replace('info@strattoncollective.org',''), (r[2], bad)
    caps.append(dict(image=f'sc-{r[2]}.png', date=r[0], time=r[1], caption=full))
(R/'captions13.json').write_text(json.dumps(caps, indent=1)); print(len(posts), len(caps))
