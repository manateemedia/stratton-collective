# Stratton Collective drafts, Dec 17 refill run.
#  - 12 PM fun + 8 PM city for Dec 27 to 31 (drawn sticker look, like make7/make10)
#  - NEW 4th daily post: real Unsplash photo, branded look (Dec 22 to 31)
#  - NEW 5th daily post: enterprise clients, documents by industry, real photo (Dec 22 to 31)
# Run from /home/claude/gnv (make4.py = make4-facebook-posts.py, fonts in node_modules). Photos in /home/claude/photos/<id>.jpg
import runpy, pathlib, json
g = runpy.run_path('make4.py'); R = pathlib.Path('/home/claude/gnv'); PH = pathlib.Path('/home/claude/photos')
T, svg, band, tap, P, lg = (g[k] for k in ['T','svg','band','tap','P','lg'])
BLUE, DEEP, OR, CREAM, GRN, GRD, YEL, NAVY, SEAL, MIST, BRASS = (g[k] for k in ['BLUE','DEEP','OR','CREAM','GRN','GRD','YEL','NAVY','SEAL','MIST','BRASS'])
ALFA, LUCK, BUN, CAV, PS, CAS = (g[k] for k in ['ALFA','LUCK','BUN','CAV','PS','CAS'])
SH = f'text-shadow:4px 4px 0 {DEEP}'
posts = {}

# ---------------- 12 PM fun ----------------
box = (f'<g transform="translate(470,250)"><path d="M-80,-40 L-60,100 H60 L80,-40 Z" fill="#fff" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/>'
       f'<path d="M-80,-40 L-40,-90 H40 L80,-40" fill="#fff" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/><path d="M-40,-90 L0,-40 L40,-90" fill="none" stroke="{DEEP}" stroke-width="6"/>'
       f'<path d="M-44,10 q44,-26 88,0" fill="none" stroke="{OR}" stroke-width="10" stroke-linecap="round"/><text x="0" y="66" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="22" fill="{DEEP}">DAY 4</text></g>')
posts['fun-leftovers'] = f'<div style="{P}background:{GRN}">{svg(box)}' + T(36,58,360,'LEFTOVERS:',ALFA,40,'#fff','left',SH) + T(36,104,360,'ALMOST GONE.',ALFA,36,YEL,'left',SH) + T(36,178,360,'PAPERWORK:',ALFA,40,'#fff','left',SH) + T(36,224,360,'STILL HERE.',ALFA,36,YEL,'left',SH) + T(36,316,300,'we can fix one of those',CAV,36,DEEP,'left','line-height:1.1') + tap(36,440) + band(DEEP) + '</div>'
def cb(y, txt, done):
    mark = f'<path d="M7,19 l9,9 l17,-20" fill="none" stroke="{DEEP}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' if done else ''
    return f'<svg width="40" height="40" style="position:absolute;left:44px;top:{y}px"><rect x="3" y="3" width="34" height="34" rx="6" fill="#fff" stroke="{DEEP}" stroke-width="5"/>{mark}</svg>' + T(100,y+4,460,txt,CAV,36,DEEP,'left')
posts['fun-resolution'] = f'<div style="{P}background:{CREAM}"><div style="position:absolute;left:0;top:0;width:600px;height:16px;background:{OR}"></div><div style="position:absolute;left:0;top:16px;width:600px;height:10px;background:{BLUE}"></div>' + T(36,62,540,'2027',BUN,64,'#b63a08','left') + T(36,134,540,'RESOLUTIONS',BUN,44,BLUE,'left') + cb(210,'go to the gym (sure)',False) + cb(262,'drink more water',False) + cb(314,'get that thing notarized',True) + T(36,384,540,'the easiest one on the list',CAV,32,'#b63a08','left') + tap(36,440,BLUE,'#fff').replace('border:4px solid #fff','border:4px solid '+BLUE) + band(BLUE) + '</div>'
sign = (f'<g transform="translate(470,230) rotate(-6)"><path d="M-30,-120 L0,-150 L30,-120" fill="none" stroke="#fff" stroke-width="6"/><rect x="-110" y="-120" width="220" height="150" rx="14" fill="#fff" stroke="{DEEP}" stroke-width="7"/>'
        f'<text x="0" y="-70" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="24" fill="{DEEP}">SORRY,</text><text x="0" y="-38" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="24" fill="{SEAL}">WE\'RE</text><text x="0" y="-4" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="24" fill="{DEEP}">OPEN</text></g>')
posts['fun-ooo'] = f'<div style="{P}background:{BLUE}">{svg(sign)}' + T(36,60,330,'OUT OF',ALFA,46,'#fff','left',SH) + T(36,114,330,'OFFICE?',ALFA,46,'#fff','left',SH) + T(36,196,330,"WE'RE NOT.",ALFA,40,YEL,'left',SH) + T(36,294,330,'open 6am to 10pm, 7 days',CAV,36,'#ffe9a8','left','line-height:1.1') + tap(36,440) + band(DEEP) + '</div>'
cal = (f'<g transform="translate(470,240)"><rect x="-90" y="-100" width="180" height="200" rx="16" fill="#fff" stroke="{DEEP}" stroke-width="7"/><path d="M-90,-50 H90" stroke="{DEEP}" stroke-width="6"/><rect x="-90" y="-100" width="180" height="50" rx="14" fill="#ef3e4a" stroke="{DEEP}" stroke-width="7"/>'
       f'<text x="0" y="-64" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="24" fill="#fff">DEC</text><text x="0" y="60" text-anchor="middle" font-family="Alfa Slab One" font-size="96" fill="{DEEP}">31</text>'
       f'<path d="M-50,-116 V-84 M50,-116 V-84" stroke="{DEEP}" stroke-width="10" stroke-linecap="round"/></g>')
posts['fun-closeout'] = f'<div style="{P}background:{OR}">{svg(cal)}' + T(36,60,340,'CLOSE OUT',ALFA,42,'#fff','left',SH) + T(36,110,340,'2026.',ALFA,42,YEL,'left',SH) + T(36,188,340,'CLOSE OUT',ALFA,34,'#fff','left',SH) + T(36,230,340,'THE PAPERWORK.',ALFA,34,'#fff','left',SH) + T(36,316,300,"don't carry it into 2027",CAV,36,DEEP,'left','line-height:1.1') + tap(36,440) + band(DEEP) + '</div>'
burst = lambda x,y,s,c: f'<g transform="translate({x},{y}) scale({s})">' + ''.join(f'<path transform="rotate({a})" d="M0,-24 V-70" stroke="{c}" stroke-width="9" stroke-linecap="round"/>' for a in range(0,360,30)) + f'<circle r="12" fill="{c}"/></g>'
fw = burst(470,170,1,YEL) + burst(380,330,.6,OR) + burst(540,330,.55,'#fff')
posts['fun-countdown'] = f'<div style="{P}background:#16379f">{svg(fw)}' + T(36,60,360,'10, 9, 8...',LUCK,54,'#fff','left','text-shadow:4px 5px 0 #07123f') + T(36,130,360,'STAMPED.',LUCK,62,OR,'left','text-shadow:4px 5px 0 #07123f') + T(36,236,330,'Ring in 2027 with nothing left to sign.',CAV,36,'#ffe9a8','left','line-height:1.1') + tap(36,440,OR,'#07123f') + band('#07123f') + '</div>'

# ---------------- 8 PM cities ----------------
def city(key, name, county, line, sub, art, bg, accent, ink=DEEP, size=74, namecolor='#fff', shadow=None):
    art = f'<g transform="translate(462,300) scale(1.12) translate(-468,-310)">{art}</g>'
    posts[key] = f'<div style="{P}background:{bg}">{svg(art)}' + T(40,44,520,'HEY,',CAV,44,accent,'left') + T(36,88,540,name.upper()+'!',ALFA,size,namecolor,'left',f'text-shadow:5px 5px 0 {shadow or ink}') + T(40,196,310,line,BUN,30,accent,'left','line-height:1.14') + T(40,376,280,sub,CAV,31,namecolor,'left','line-height:1.1') + T(40,472,520,f'MOBILE + ONLINE NOTARY &nbsp;·&nbsp; {county.upper()}',PS,16,namecolor,'left','font-weight:800;letter-spacing:.08em') + band(ink if bg!=ink else '#07123f') + '</div>'
tube = f'<g transform="translate(468,300)"><circle r="78" fill="none" stroke="{OR}" stroke-width="44"/><circle r="78" fill="none" stroke="#fff" stroke-width="44" stroke-dasharray="40 82"/></g><g fill="none" stroke="#dff8f2" stroke-width="7" stroke-linecap="round" opacity=".9"><path d="M360,404 q20,-14 40,0 t40,0 t40,0 t40,0 t40,0"/></g>'
city('city-fortwhite','Fort White','Columbia County','THE RIVER CAN WAIT FOR SUMMER.','your paperwork can be done today', tube, '#1f8f8a', YEL, size=64)
lake = (f'<g transform="translate(468,300)"><path d="M-140,40 Q-70,10 0,40 T140,40 V90 H-140 Z" fill="#7cc6e8" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/>'
        f'<path d="M-40,40 V-90 M-40,-90 L30,20 H-40 Z" fill="#fff" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/><path d="M-90,30 H70 L50,52 H-70 Z" fill="{OR}" stroke="{DEEP}" stroke-width="6" stroke-linejoin="round"/></g>')
city('city-keystone','Keystone Heights','Clay County','STAY BY THE LAKE. WE DRIVE OVER.','mobile notary, we come to you', lake, BLUE, YEL, '#07123f', size=46)
tower = (f'<g transform="translate(468,300)"><path d="M-40,0 L-60,120 M40,0 L60,120 M-50,60 H50 M-46,40 L54,110 M46,40 L-54,110" stroke="{DEEP}" stroke-width="7" stroke-linecap="round"/>'
         f'<ellipse cx="0" cy="-40" rx="80" ry="50" fill="#fff" stroke="{DEEP}" stroke-width="7"/><path d="M-80,-40 Q0,-140 80,-40" fill="{OR}" stroke="{DEEP}" stroke-width="7"/><path d="M-80,-20 Q0,10 80,-20" fill="none" stroke="{DEEP}" stroke-width="5"/></g>')
city('city-trenton','Trenton','Gilchrist County','SKIP THE DRIVE INTO TOWN.','we bring the stamp to you', tower, GRN, YEL, size=74)
court = (f'<g transform="translate(468,300)"><path d="M-110,-40 L0,-110 L110,-40 Z" fill="#fff" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/><rect x="-100" y="-40" width="200" height="20" fill="#fff" stroke="{DEEP}" stroke-width="6"/>'
         + ''.join(f'<rect x="{x}" y="-20" width="22" height="110" fill="#fff" stroke="{DEEP}" stroke-width="6"/>' for x in (-90,-46,24,68)) +
         f'<rect x="-120" y="90" width="240" height="24" fill="#fff" stroke="{DEEP}" stroke-width="6"/><circle cy="-62" r="18" fill="{SEAL}" stroke="{DEEP}" stroke-width="5"/></g>')
city('city-bronson','Bronson','Levy County','YOU HAVE THE COUNTY SEAT. WE HAVE THE SEAL.','mobile notary, we come to you', court, OR, DEEP, size=74, namecolor='#fff')
house = g['house']
city('city-mcintosh','McIntosh','Marion County','KEEP ROCKING ON THE PORCH. WE COME TO YOU.','mobile notary at your front door', house, CREAM, '#b63a08', BLUE, size=70, namecolor=BLUE, shadow='#ffb38f')

# ---------------- 4th post: real photo, branded ----------------
def ph(pid, pos='center'): return f'background:url(file://{PH}/{pid}.jpg) {pos}/cover'
def photo_post(pid, kicker, l1, l2, sub, pos='center'):
    return (f'<div style="{P}background:#fff"><div style="position:absolute;left:0;top:0;width:600px;height:318px;{ph(pid,pos)}"></div>'
            f'<div style="position:absolute;left:0;top:318px;width:600px;height:5px;background:{BRASS}"></div>'
            f'<div style="position:absolute;left:470px;top:266px;width:100px;height:100px;border-radius:50%;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center"><img src="{g["logo"]}" style="width:84px"></div>'
            + T(40,344,420,kicker,PS,13,BRASS,'left','font-weight:800;letter-spacing:.2em')
            + T(40,370,520,l1,CAS,38,NAVY,'left','line-height:1.1') + T(40,414,520,l2,CAS,38,SEAL,'left','line-height:1.1')
            + T(40,468,500,sub,PS,18,'#3b4055','left','font-weight:500;line-height:1.35')
            + f'<div style="position:absolute;left:0;top:528px;width:600px;height:72px;background:{NAVY}"></div>' + T(0,552,600,'strattoncollective.org &nbsp;·&nbsp; (352) 443-6272',PS,19,'#fff',extra='font-weight:600') + '</div>')
PH4 = [
 (22,'kitchen','1758523418784-efd368723c42','MOBILE NOTARY','We come to your','kitchen table.','Home, office or hospital room. Same day.','center 40%'),
 (23,'bedrooms','1646082275130-347d10885c5f','HOSPITAL VISITS','Paperwork at','the bedside.','We come to the room. No one has to get up.','center'),
 (24,'couch','1612831455359-970e23a1e4e9','ONLINE NOTARY','Notarized from','your couch.','By video, from your phone or computer. From $50.','center 35%'),
 (25,'merry','1742522450616-a2cf0cba1274','MERRY CHRISTMAS','From our family','to yours.','Thank you for trusting us with the important stuff.','center 30%'),
 (26,'deed','1741156386380-0236c72eb6f9','PROPERTY PAPERWORK','Deeds need','a notary.','Your signature notarized at home or online.','center 45%'),
 (27,'passport','1454496406107-dc34337da8d6','TRAVEL','Kids flying with','one parent?','Get the consent letter notarized before the airport.','center'),
 (28,'carkeys','1761014586544-53fe5e1f1e25','VEHICLES','Bought a car','out of state?','We do the Florida VIN verification where the car is.','center'),
 (29,'parents','1593100126453-19b562a800c1','FAMILY','Power of attorney','for Mom or Dad.','We bring the notary and both witnesses.','center 30%'),
 (30,'office','1562564055-71e051d33c19','AT WORK','We come to','your office.','Sign at your desk and get back to your day.','center'),
 (31,'newyear','1535379665706-aea78de84a41','HAPPY NEW YEAR','Start 2027 with','everything signed.','Open 6am to 10pm, 7 days, mobile and online.','center'),
]
for d,k,pid,kick,a,b,s,pos in PH4: posts[f'photo-{k}'] = photo_post(pid,kick,a,b,s,pos)

# ---------------- 5th post: enterprise, documents by industry ----------------
def biz(pid, who, l1, l2, docs, pos='center'):
    rows = ''.join(f'<div style="display:flex;gap:12px;align-items:flex-start"><div style="flex:none;width:22px;height:22px;margin-top:2px;border-radius:50%;background:{BRASS};color:#fff;font:800 13px/22px {PS};text-align:center">✓</div><div style="font:600 18px/1.3 {PS};color:#fff">{d}</div></div>' for d in docs)
    return (f'<div style="{P}background:{NAVY}"><div style="position:absolute;left:330px;top:0;width:270px;height:528px;{ph(pid,pos)}"></div>'
            f'<div style="position:absolute;left:320px;top:0;width:10px;height:528px;background:{BRASS}"></div>'
            f'<div style="position:absolute;left:28px;top:28px;width:64px;height:64px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center"><img src="{g["logo"]}" style="width:54px"></div>'
            + f'<div style="position:absolute;left:32px;top:112px;width:276px;height:400px;display:flex;flex-direction:column;gap:0">'
              f'<div style="font:800 13px/1.35 {PS};letter-spacing:.18em;color:#e3be6a">FOR {who.upper()}</div>'
              f'<div style="margin-top:12px;font:400 29px/1.16 {CAS};color:#fff">{l1}<br><span style="color:#e3be6a">{l2}</span></div>'
              f'<div style="margin-top:24px;display:flex;flex-direction:column;gap:13px">{rows}</div></div>'
            + f'<div style="position:absolute;left:0;top:528px;width:600px;height:72px;background:#fff"></div>'
            + T(0,543,600,'Business rate $35 a session at 10+ a week &nbsp;·&nbsp; plans from $750',PS,15,NAVY,extra='font-weight:700')
            + T(0,568,600,'strattoncollective.org/enterprise &nbsp;·&nbsp; (352) 443-6272',PS,15,'#5d6275',extra='font-weight:600') + '</div>')
BIZ = [
 (22,'law','1505664194779-8beaceb93744','law firms','Your clients sign.','We handle the rest.',['Affidavits and sworn statements','Powers of attorney','Settlement documents','Clients signing online, anywhere']),
 (23,'title','1759429255330-51145b170dad','title companies','Deeds and closings,','notarized.',['Warranty and quitclaim deeds','Seller and owner affidavits','Out of town signers, online','Loan packages quoted separately']),
 (24,'dealers','1777175013302-eaf4b3ef785a','car dealerships','Titles and VINs,','handled.',['VIN verification (HSMV 82042)','Title powers of attorney','Out of state title paperwork','Buyers signing at home or online']),
 (25,'care','1762955913084-96ea3f986468','hospitals and senior living','Bedside signings for','your residents.',['Powers of attorney','Advance directives','Healthcare surrogate forms','Witnesses brought to the room']),
 (26,'construction','1770822662903-aa69f6aa9b03','construction companies','Job site paperwork,','notarized.',['Notices of commencement','Lien waivers and releases','Contractor final affidavits','Signed at the site or online']),
 (27,'property','1784853879843-f3c5aacf2569','property managers','Owner paperwork','without the chase.',['Owner authorizations','Affidavits','Powers of attorney','Out of state owners, online']),
 (28,'banks','1470075801209-17f9ec0cada6','banks and credit unions','When members','need a notary.',['Powers of attorney','Account affidavits','Signature authorizations','Members signing from home']),
 (29,'insurance','1631651693480-97f1132e333d','insurance agencies','Claims paperwork,','sworn and sealed.',['Sworn proofs of loss','Claim affidavits','Releases','Policyholders signing online']),
 (30,'lenders','1780733064206-4f200e41daa8','mortgage lenders','Borrowers sign','where they are.',['Loan signings, quoted separately','Affidavits','Powers of attorney','Home, office or online']),
 (31,'hr','1758691737138-7b9b1884b1db','staffing and HR','New hires anywhere,','paperwork done.',['Sworn statements','Name affidavits','Employment letters','Remote hires signing online']),
]
for d,k,pid,who,a,b,docs in BIZ: posts[f'biz-{k}'] = biz(pid,who,a,b,docs)

css = (R/'posts.html').read_text().split('<style>')[1].split('body{')[0]
html = f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0}}.g{{display:flex;flex-wrap:wrap;gap:24px;padding:24px;background:#d9d9d9;width:3192px}}.s{{width:600px;height:600px}}</style><div class="g">' + ''.join(f'<div class="s" data-k="{k}">{b}</div>' for k,b in posts.items()) + '</div>'
(R/'posts11.html').write_text(html); print(len(posts), list(posts))
