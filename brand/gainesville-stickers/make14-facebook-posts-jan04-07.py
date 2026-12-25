# Stratton Collective drafts, Dec 24 refill run: Jan 4 to 7, 2027.
# Fills the open slots only: 9 AM branded (Jan 5 to 7), 1 PM fun (Jan 6, 7), 9 PM city (Jan 4 to 7).
# Times are EASTERN as typed (her computer is America/New_York since Dec 23). 11 AM document and 5 PM hospital posts are already scheduled.
# Run from /home/claude/gnv (make4.py = make4-facebook-posts.py, fonts in node_modules). Writes posts14.html + captions14.json.
import runpy, pathlib, json
g = runpy.run_path('make4.py'); R = pathlib.Path('/home/claude/gnv')
T, svg, band, P, lg = (g[k] for k in ['T','svg','band','P','lg'])
BLUE, DEEP, OR, CREAM, GRN, GRD, YEL, NAVY, SEAL, MIST, BRASS = (g[k] for k in ['BLUE','DEEP','OR','CREAM','GRN','GRD','YEL','NAVY','SEAL','MIST','BRASS'])
ALFA, BUN, CAV, PS, CAS = (g[k] for k in ['ALFA','BUN','CAV','PS','CAS'])
SH = f'text-shadow:4px 4px 0 {DEEP}'
def tap(x, y, bg=YEL, fg=DEEP, w=300):
    return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:52px;border-radius:26px;background:{bg};border:4px solid {fg};box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-family:{PS};font-weight:800;font-size:17px;letter-spacing:.07em;white-space:nowrap;color:{fg}">TAP CONTACT US TO BOOK</div>'
def btn(x, y, txt='Tap Contact Us to book', w=300):
    return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:50px;border-radius:6px;background:{SEAL};color:#fff;display:flex;align-items:center;justify-content:center;font-family:{PS};font-weight:700;font-size:19px">{txt}</div>'
def foot(): return f'<div style="position:absolute;left:0;top:528px;width:600px;height:72px;background:{NAVY}"></div>' + T(0,552,600,'strattoncollective.org &nbsp;·&nbsp; (352) 443-6272',PS,19,'#fff',extra='font-weight:600')
posts = {}
# ---------- 9 AM branded (website look) ----------
laptop = (f'<g transform="translate(468,250)"><rect x="-96" y="-70" width="192" height="124" rx="10" fill="#fff" stroke="{NAVY}" stroke-width="6"/><rect x="-118" y="54" width="236" height="16" rx="6" fill="{NAVY}"/>'
          f'<circle cy="-10" r="34" fill="{SEAL}"/><path d="M-15,-10 l10,11 l20,-22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>')
posts['brand-online'] = (f'<div style="{P}background:#fff"><div style="position:absolute;left:340px;top:0;width:260px;height:528px;background:{MIST}"></div>{svg(laptop)}{lg(40,36,84)}'
    + T(40,160,300,'Online notary',CAS,44,NAVY,'left') + T(40,212,300,'from $50.',CAS,44,SEAL,'left')
    + T(40,288,280,'From your phone or computer, anywhere in Florida. Open 7 days, 6am to 10pm.',PS,20,'#3b4055','left','font-weight:500;line-height:1.4')
    + btn(40,440,w=280) + foot() + '</div>')
clock = (f'<g transform="translate(300,236)"><circle r="96" fill="#fff" stroke="{NAVY}" stroke-width="8"/>'
         + ''.join(f'<rect x="-3" y="-86" width="6" height="16" rx="3" fill="{BRASS}" transform="rotate({a})"/>' for a in range(0,360,30)) +
         f'<path d="M0,0 V-58" stroke="{NAVY}" stroke-width="9" stroke-linecap="round"/><path d="M0,0 L44,22" stroke="{SEAL}" stroke-width="7" stroke-linecap="round"/><circle r="9" fill="{NAVY}"/></g>')
posts['brand-hours'] = (f'<div style="{P}background:{MIST}">{lg(40,32,76)}' + T(0,52,600,'7 DAYS A WEEK',PS,17,BRASS,extra='font-weight:800;letter-spacing:.2em;padding-left:80px') + svg(clock)
    + T(0,356,600,'6am to 10pm.',CAS,52,NAVY) + T(60,420,480,'Weekends too. At your door or online.',PS,20,'#3b4055',extra='font-weight:500;line-height:1.4')
    + btn(150,462,w=300) + foot() + '</div>')
doc = (f'<g transform="translate(470,262) rotate(5)"><rect x="-84" y="-112" width="168" height="220" rx="8" fill="#fff" stroke="{NAVY}" stroke-width="6"/>'
       + ''.join(f'<path d="M-56,{y} H56" stroke="#d5d8e4" stroke-width="8" stroke-linecap="round"/>' for y in (-74,-46,-18,10)) +
       f'<path d="M-56,62 C-36,40 -20,80 0,56 S30,50 44,60" fill="none" stroke="{NAVY}" stroke-width="5" stroke-linecap="round"/>'
       f'<g transform="translate(40,-96) rotate(-12)"><circle r="34" fill="none" stroke="{SEAL}" stroke-width="6"/><circle r="24" fill="none" stroke="{SEAL}" stroke-width="3"/></g></g>')
posts['brand-update'] = (f'<div style="{P}background:#fff"><div style="position:absolute;left:340px;top:0;width:260px;height:528px;background:{MIST}"></div>{svg(doc)}{lg(40,36,84)}'
    + T(40,160,300,'Updating your',CAS,40,NAVY,'left') + T(40,208,300,'paperwork',CAS,40,NAVY,'left') + T(40,256,300,'this year?',CAS,40,SEAL,'left')
    + T(40,326,280,'A will or a power of attorney? We notarize it at your kitchen table.',PS,20,'#3b4055','left','font-weight:500;line-height:1.4')
    + btn(40,440,w=280) + foot() + '</div>')
# ---------- 1 PM fun (sticker look) ----------
dumb = (f'<g transform="translate(460,270) rotate(-18)"><rect x="-110" y="-12" width="220" height="24" rx="12" fill="#c9cfdd" stroke="{DEEP}" stroke-width="7"/>'
        + ''.join(f'<rect x="{x}" y="-58" width="34" height="116" rx="10" fill="{OR}" stroke="{DEEP}" stroke-width="7"/>' for x in (-104,70)) +
        f'<rect x="-68" y="-40" width="24" height="80" rx="8" fill="{YEL}" stroke="{DEEP}" stroke-width="6"/><rect x="44" y="-40" width="24" height="80" rx="8" fill="{YEL}" stroke="{DEEP}" stroke-width="6"/></g>')
posts['fun-gym'] = f'<div style="{P}background:{BLUE}">{svg(dumb)}' + T(36,58,330,'THE GYM IS',ALFA,40,'#fff','left',SH) + T(36,108,330,'PACKED.',ALFA,54,YEL,'left',SH) + T(36,196,330,'WE ARE NOT.',ALFA,40,'#fff','left',SH) + T(36,286,300,'resolution week, handled',CAV,38,'#ffe9a8','left','line-height:1.1') + tap(36,440) + band(DEEP) + '</div>'
sun = g['sun'] if 'sun' in g else ''
coat = (f'<g transform="translate(470,286)"><path d="M-70,-110 L-20,-126 L0,-100 L20,-126 L70,-110 L96,40 L60,46 L52,-30 L50,110 L-50,110 L-52,-30 L-60,46 L-96,40 Z" fill="{SEAL}" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/>'
        f'<path d="M0,-100 V110" stroke="{DEEP}" stroke-width="5"/>' + ''.join(f'<circle cx="12" cy="{y}" r="6" fill="{YEL}" stroke="{DEEP}" stroke-width="3"/>' for y in (-50,0,50)) + '</g>')
posts['fun-coat'] = f'<div style="{P}background:{OR}">{svg(coat)}' + T(36,58,330,'COAT AT',ALFA,46,'#fff','left',SH) + T(36,112,330,'BREAKFAST.',ALFA,42,YEL,'left',SH) + T(36,190,330,'SHORTS BY',ALFA,40,'#fff','left',SH) + T(36,240,330,'LUNCH.',ALFA,40,'#fff','left',SH) + T(36,320,300,'florida in january',CAV,38,DEEP,'left','line-height:1.1') + tap(36,440) + band(DEEP) + '</div>'
# ---------- 9 PM cities ----------
def city(key, name, county, line, sub, art, bg, accent, ink=DEEP, size=74, namecolor='#fff', shadow=None):
    art = f'<g transform="translate(462,300) scale(1.12) translate(-468,-310)">{art}</g>'
    posts[key] = f'<div style="{P}background:{bg}">{svg(art)}' + T(40,44,520,'HEY,',CAV,44,accent,'left') + T(36,88,540,name.upper()+'!',ALFA,size,namecolor,'left',f'text-shadow:5px 5px 0 {shadow or ink}') + T(40,196,300,line,BUN,30,accent,'left','line-height:1.14') + T(40,376,280,sub,CAV,31,namecolor,'left','line-height:1.1') + T(40,472,520,f'MOBILE + ONLINE NOTARY &nbsp;·&nbsp; {county.upper()}',PS,16,namecolor,'left','font-weight:800;letter-spacing:.08em') + band(ink if bg!=ink else '#07123f') + '</div>'
clam = (f'<g transform="translate(470,310)"><path d="M-100,30 C-100,-60 -40,-100 0,-100 C40,-100 100,-60 100,30 C60,50 -60,50 -100,30 Z" fill="#f3e3c7" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/>'
        + ''.join(f'<path d="M0,40 L{x},-80" stroke="{DEEP}" stroke-width="4" opacity=".55"/>' for x in (-70,-35,0,35,70)) +
        f'<path d="M-30,40 h60 v22 h-60 Z" fill="#f3e3c7" stroke="{DEEP}" stroke-width="6"/></g>'
        f'<g fill="none" stroke="#dff8f2" stroke-width="7" stroke-linecap="round" opacity=".9"><path d="M330,420 q20,-14 40,0 t40,0 t40,0 t40,0 t40,0 t40,0"/></g>')
city('city-cedarkey','Cedar Key','Levy County','STAY ON ISLAND TIME. WE\'LL DRIVE OUT.','same day, at your place or online', clam, '#1f8f8a', YEL, size=66)
sign = (f'<g transform="translate(468,300)"><rect x="-90" y="-100" width="180" height="200" rx="14" fill="#fff" stroke="{DEEP}" stroke-width="8"/>'
        f'<rect x="-76" y="-86" width="152" height="172" rx="8" fill="none" stroke="{DEEP}" stroke-width="5"/>'
        f'<text x="0" y="32" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="84" fill="{DEEP}">121</text>'
        f'<text x="0" y="-48" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="20" fill="{DEEP}">NORTH</text></g>')
city('city-lakebutler','Lake Butler','Union County','WE\'LL MAKE THE DRIVE UP 121.','mobile notary, we come to you', sign, BLUE, YEL, '#07123f', size=60)
shoe = (f'<g transform="translate(468,300)"><path d="M-80,90 C-130,20 -110,-100 0,-100 C110,-100 130,20 80,90 L44,90 C76,30 70,-56 0,-56 C-70,-56 -76,30 -44,90 Z" fill="#c9cfdd" stroke="{DEEP}" stroke-width="8" stroke-linejoin="round"/>'
        + ''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="{DEEP}"/>' for x,y in ((-88,40),(-96,-10),(-80,-58),(88,40),(96,-10),(80,-58))) + '</g>')
city('city-reddick','Reddick','Marion County','HORSE COUNTRY? WE KNOW THE WAY.','mobile notary at your front door', shoe, CREAM, '#b63a08', BLUE, size=74, namecolor=BLUE, shadow='#ffb38f')
lakes = (f'<g transform="translate(468,300)"><circle cx="0" cy="-40" r="56" fill="{YEL}" stroke="{DEEP}" stroke-width="7"/>'
         f'<ellipse cx="-50" cy="60" rx="80" ry="30" fill="#5fb7e5" stroke="{DEEP}" stroke-width="7"/><ellipse cx="70" cy="90" rx="70" ry="26" fill="#5fb7e5" stroke="{DEEP}" stroke-width="7"/></g>')
city('city-interlachen','Interlachen','Putnam County','BETWEEN THE LAKES? WE\'LL FIND YOU.','same day, at your place or online', lakes, GRN, YEL, GRD, size=58)
css = (R/'posts.html').read_text().split('<style>')[1].split('body{')[0]
(R/'posts14.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0}}.g{{display:flex;flex-wrap:wrap;gap:24px;padding:24px;background:#d9d9d9;width:1896px}}.s{{width:600px;height:600px}}</style><div class="g">' + ''.join(f'<div class="s" data-k="{k}">{v}</div>' for k,v in posts.items()) + '</div>')
# ---------- captions ----------
BLOCK = '\n\nBook a notary now: tap Stratton Collective above, then tap Contact Us to book on our website.\n\n352-443-6272\ninfo@strattoncollective.org'
def tags(town, county): t = town.replace(' ', ''); return f'\n\n#{t}Notary #{t}FL #{county.replace(" ", "")} #MobileNotary'
ROWS = [
 ('2027-01-04','9:00 PM','city-cedarkey',"Cedar Key, stay on island time. We'll make the drive out to you.", ('Cedar Key','Levy County')),
 ('2027-01-05','9:00 AM','brand-online',"Online notary from $50. You bring the ID and the Wi-Fi. We bring the stamp."),
 ('2027-01-05','9:00 PM','city-lakebutler',"Lake Butler, skip the drive into Gainesville. We'll come up 121 to you.", ('Lake Butler','Union County')),
 ('2027-01-06','9:00 AM','brand-hours',"6am to 10pm, seven days a week. Your schedule is busy. Ours bends."),
 ('2027-01-06','1:00 PM','fun-gym',"The gym is packed this week. Our calendar has room. We'll come to you."),
 ('2027-01-06','9:00 PM','city-reddick',"Reddick, we'll pass a few horse farms on the way. Worth it. We'll come to you.", ('Reddick','Marion County')),
 ('2027-01-07','9:00 AM','brand-update',"New year, updated paperwork? When it's ready to sign, we'll bring the notary to your kitchen table."),
 ('2027-01-07','1:00 PM','fun-coat',"Florida in January: a coat at breakfast and shorts by lunch. Wear whatever you want. We'll come to you."),
 ('2027-01-07','9:00 PM','city-interlachen',"Interlachen, you live between the lakes. We'll find you.", ('Interlachen','Putnam County')),
]
caps = []
for r in ROWS:
    full = r[3] + BLOCK + (tags(*r[4]) if len(r) > 4 else '')
    for bad in ('—','–','http','.org/','strattoncollective.org\n','Sharon'): assert bad not in full.replace('info@strattoncollective.org',''), (r[2], bad)
    assert full.split(',')[0] == r[4][0] if len(r) > 4 else True, r[2]
    caps.append(dict(image=f'sc-{r[2]}.png', date=r[0], time=r[1], caption=full))
(R/'captions14.json').write_text(json.dumps(caps, indent=1)); print(len(posts), len(caps))
