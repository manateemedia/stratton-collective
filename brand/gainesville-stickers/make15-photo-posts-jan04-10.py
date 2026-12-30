# Stratton Collective drafts (Dec 29, 2026): Jan 4 to 10 posts rebuilt with REAL photos (Nicolette: "we need more real photos",
# city graphics too). City captions name the town and county and end with hashtags (for search).
# Photos: Unsplash free license, /home/claude/photos/<id>.jpg. Run from /home/claude/gnv. Writes posts15.html + captions15.json.
import runpy, pathlib, json
g = runpy.run_path('make4.py'); R = pathlib.Path('/home/claude/gnv'); PH = pathlib.Path('/home/claude/photos')
T, P = g['T'], g['P']; NAVY, SEAL, BRASS = g['NAVY'], g['SEAL'], g['BRASS']; PS, CAS, ALFA, BUN, CAV = g['PS'], g['CAS'], g['ALFA'], g['BUN'], g['CAV']
GOLD = '#e3be6a'; YEL = '#ffe45c'

def card(pid, kicker, l1, l2, sub, pos='center'):
    # same look as the approved document and hospital photo posts (make12)
    return (f'<div style="{P}background:{NAVY}"><div style="position:absolute;left:0;top:0;width:600px;height:300px;background:url(file://{PH}/{pid}.jpg) {pos}/cover"></div>'
            f'<div style="position:absolute;left:0;top:300px;width:600px;height:6px;background:{BRASS}"></div>'
            f'<div style="position:absolute;left:470px;top:248px;width:100px;height:100px;border-radius:50%;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center"><img src="{g["logo"]}" style="width:84px"></div>'
            f'<div style="position:absolute;left:36px;top:322px;width:528px;height:200px;display:flex;flex-direction:column;justify-content:center;gap:8px">'
            f'<div style="font:800 13px/1.3 {PS};letter-spacing:.2em;color:{GOLD}">{kicker}</div>'
            f'<div style="font:400 33px/1.12 {CAS};color:#fff;width:430px">{l1}<br><span style="color:{GOLD}">{l2}</span></div>'
            f'<div style="font:500 17px/1.35 {PS};color:#dfe3f0">{sub}</div></div>'
            f'<div style="position:absolute;left:0;top:528px;width:600px;height:72px;background:#fff"></div>'
            + T(0,552,600,'strattoncollective.org &nbsp;·&nbsp; (352) 443-6272',PS,19,NAVY,extra='font-weight:700') + '</div>')

def city(pid, name, line, sub, county, pos='center', size=64):
    # real photo full bleed, dark fade, the fun "Hey, town!" type on top
    return (f'<div style="{P}background:url(file://{PH}/{pid}.jpg) {pos}/cover">'
            f'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,18,63,.78) 0%,rgba(7,18,63,.35) 42%,rgba(7,18,63,.2) 58%,rgba(7,18,63,.85) 88%)"></div>'
            + T(40,40,520,'HEY,',CAV,44,YEL,'left','text-shadow:0 2px 10px rgba(0,0,0,.5)')
            + T(36,84,540,name.upper()+'!',ALFA,size,'#fff','left','text-shadow:5px 5px 0 #07123f')
            + T(40,96+size,520,line,BUN,27,YEL,'left','line-height:1.14;text-shadow:0 2px 8px rgba(0,0,0,.6)')
            + T(40,412,520,sub,CAV,32,'#fff','left','line-height:1.1;text-shadow:0 2px 8px rgba(0,0,0,.6)')
            + T(40,474,520,f'MOBILE + ONLINE NOTARY &nbsp;·&nbsp; {county.upper()}',PS,16,'#fff','left','font-weight:800;letter-spacing:.08em;text-shadow:0 2px 6px rgba(0,0,0,.6)')
            + f'<div style="position:absolute;left:0;top:528px;width:600px;height:72px;background:#0b1c5c"></div>'
            + T(0,552,600,'STRATTONCOLLECTIVE.ORG',PS,25,'#fff',extra='font-weight:800;letter-spacing:.13em') + '</div>')

BLOCK = '\n\nBook a notary now: tap Stratton Collective above, then tap Contact Us to book on our website.\n\n352-443-6272\ninfo@strattoncollective.org'
def tags(town, county): t = town.replace(' ', ''); c = county.replace(' ', ''); return f'\n\n#{t}Notary #{t}FL #{c} #{c}FL #MobileNotary #FloridaNotary'
POSTS = [
 # key, date, time (CT), html, caption
 ('sc-city-cedarkey', '01/04/2027', '08:00 PM', city('1589217598472-0a8bc7744b11', 'Cedar Key', 'STAY ON ISLAND TIME.<br>WE\'LL DRIVE OUT.', 'same day, at your place or online', 'Levy County'),
  "Cedar Key, stay on island time. We're a mobile notary for Cedar Key and all of Levy County, and we'll make the drive out to you." + BLOCK + tags('Cedar Key', 'Levy County')),
 ('sc-brand-online', '01/05/2027', '08:00 AM', card('1612832164313-ac0d7e07b5ce', 'ONLINE NOTARY', 'Online notary', 'from $50.', 'From your phone or computer. Open 7 days, 6am to 10pm.', 'center 35%'),
  "Online notary from $50. You bring the ID and the Wi-Fi. We bring the stamp." + BLOCK),
 ('sc-city-lakebutler', '01/05/2027', '08:00 PM', city('1634579851234-ab3165a47860', 'Lake Butler', 'SKIP THE DRIVE<br>INTO GAINESVILLE.', 'mobile notary, we come to you', 'Union County', size=58),
  "Lake Butler, skip the drive into Gainesville. We're a mobile notary for Lake Butler and Union County, and we'll come up 121 to you." + BLOCK + tags('Lake Butler', 'Union County')),
 ('sc-brand-hours', '01/06/2027', '08:00 AM', card('1518057111178-44a106bad636', '7 DAYS A WEEK', '6am to 10pm.', 'Weekends too.', 'At your door or online, whenever works for you.', 'center 40%'),
  "6am to 10pm, seven days a week. Your schedule is busy. Ours bends." + BLOCK),
 ('sc-city-reddick', '01/06/2027', '08:00 PM', city('1592011000533-5df5b76d9f16', 'Reddick', 'HORSE COUNTRY?<br>WE KNOW THE WAY.', 'mobile notary at your front door', 'Marion County', 'center 40%'),
  "Reddick, we'll pass a few horse farms on the way. Worth it. We're a mobile notary for Reddick and Marion County, and we'll come to you." + BLOCK + tags('Reddick', 'Marion County')),
 ('sc-brand-update', '01/07/2027', '08:00 AM', card('1528752477378-485b46bedcde', 'WILLS AND POWERS OF ATTORNEY', 'Updating your paperwork', 'this year?', 'When it is ready to sign, we notarize it at your kitchen table.'),
  "New year, updated paperwork? When it's ready to sign, we'll bring the notary to your kitchen table." + BLOCK),
 ('sc-city-interlachen', '01/07/2027', '08:00 PM', city('1649184416259-0c9193db4f83', 'Interlachen', 'BETWEEN THE LAKES?<br>WE\'LL FIND YOU.', 'same day, at your place or online', 'Putnam County', size=58),
  "Interlachen, you live between the lakes. We're a mobile notary for Interlachen and Putnam County, and we'll find you." + BLOCK + tags('Interlachen', 'Putnam County')),
 ('sc-fun-gym', '01/09/2027', '12:00 PM', card('1728486145245-d4cb0c9c3470', 'RESOLUTION WEEK', 'The gym is packed.', 'Our calendar is not.', "We'll come to you, same day."),
  "The gym is packed this week. Our calendar has room. We'll come to you." + BLOCK),
 ('sc-fun-coat', '01/10/2027', '12:00 PM', card('1596654683786-54fb71ed7435', 'FLORIDA IN JANUARY', 'Coat at breakfast.', 'Shorts by lunch.', "Wear whatever you want. We'll come to you."),
  "Florida in January: a coat at breakfast and shorts by lunch. Wear whatever you want. We'll come to you." + BLOCK),
]
css = (R/'posts.html').read_text().split('<style>')[1].split('body{')[0]
(R/'posts15.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0}}.g{{display:flex;flex-wrap:wrap;gap:24px;padding:24px;background:#d9d9d9;width:1920px}}.s{{width:600px;height:600px}}</style><div class="g">' + ''.join(f'<div class="s" data-k="{k}">{h}</div>' for k,d,t,h,c in POSTS) + '</div>')
(R/'captions15.json').write_text(json.dumps([dict(key=k, date=d, time=t, caption=c) for k,d,t,h,c in POSTS], indent=1)); print(len(POSTS))
