# Stratton Collective drafts (Dec 17, 2026): "Need a ___ notarized?" document posts and "Need a notary at ___?" hospital posts.
# Real Unsplash photos (free license). Hospital names and facts come from lib/places.js; document facts from lib/services.js.
# Run from /home/claude/gnv (make4.py + fonts there). Photos in /home/claude/photos/<id>.jpg. Writes posts12.html + captions12.json.
import runpy, pathlib, json, sys
g = runpy.run_path('make4.py'); R = pathlib.Path('/home/claude/gnv'); PH = pathlib.Path('/home/claude/photos')
T, P = g['T'], g['P']; NAVY, SEAL, BRASS = g['NAVY'], g['SEAL'], g['BRASS']; PS, CAS = g['PS'], g['CAS']
GOLD = '#e3be6a'
def card(pid, kicker, l1, l2, sub, pos='center'):
    return (f'<div style="{P}background:{NAVY}"><div style="position:absolute;left:0;top:0;width:600px;height:300px;background:url(file://{PH}/{pid}.jpg) {pos}/cover"></div>'
            f'<div style="position:absolute;left:0;top:300px;width:600px;height:6px;background:{BRASS}"></div>'
            f'<div style="position:absolute;left:470px;top:248px;width:100px;height:100px;border-radius:50%;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center"><img src="{g["logo"]}" style="width:84px"></div>'
            f'<div style="position:absolute;left:36px;top:322px;width:528px;height:200px;display:flex;flex-direction:column;justify-content:center;gap:8px">'
            f'<div style="font:800 13px/1.3 {PS};letter-spacing:.2em;color:{GOLD}">{kicker}</div>'
            f'<div style="font:400 {30 if len(l1+l2)>44 else 33}px/1.12 {CAS};color:#fff;width:{420 if len(l1+l2)>44 else 528}px">{l1}<br><span style="color:{GOLD}">{l2}</span></div>'
            f'<div style="font:500 17px/1.35 {PS};color:#dfe3f0">{sub}</div></div>'
            f'<div style="position:absolute;left:0;top:528px;width:600px;height:72px;background:#fff"></div>'
            + T(0,552,600,'strattoncollective.org &nbsp;·&nbsp; (352) 443-6272',PS,19,NAVY,extra='font-weight:700') + '</div>')
BLOCK = '\n\nBook a notary now: tap Stratton Collective above, then tap Contact Us to book on our website.\n\n352-443-6272\ninfo@strattoncollective.org'
DOCS = [
 ('poa','1564846824194-346b7871b855','POWER OF ATTORNEY','Need a power of attorney','notarized?','Florida requires two witnesses and a notary. We bring the witnesses.',
  "Need a power of attorney notarized? Florida requires two witnesses and a notary, and we bring the witnesses with us. We come to your home or the hospital."),
 ('deed','1570129477492-45c003edd2be','DEEDS','Need a deed','notarized?','Florida deeds need two witnesses and a notary to record. We bring both.',
  "Need a deed notarized? Florida deeds need two witnesses and a notary before the clerk will record them. We bring the witnesses and the stamp."),
 ('quitclaim','1769028885299-c5c3503d6778','QUITCLAIM DEEDS','Need a quitclaim deed','notarized?','Same Florida rule as any deed. We bring the witnesses, same day.',
  "Need a quitclaim deed notarized? It follows the same Florida rule as any deed, two witnesses plus a notary. We bring the witnesses, often the same day."),
 ('vin','1492144534655-ae79c964c9d7','VEHICLES','Need a VIN','verification?','Florida form HSMV 82042, done right where the car is parked.',
  "Need a VIN verification for a car from out of state? We come to wherever it's parked and complete Florida form HSMV 82042."),
 ('will','1528752477378-485b46bedcde','WILLS','Need your will','notarized?','A notarized self-proving affidavit makes probate much easier.',
  "Need your will notarized? A Florida will needs two witnesses, and a notarized self-proving affidavit means they usually won't have to be tracked down later. We can bring the witnesses too."),
 ('livingwill','1765896387387-0538bc9f997e','HEALTHCARE DOCUMENTS','Need a living will','signed and notarized?','Two adult witnesses are required in Florida. We bring them.',
  "Need a living will or healthcare surrogate form signed? Florida wants two adult witnesses, and many hospitals also ask for a notary. We bring both."),
 ('travelletter','1586498024141-1940debde48d','TRAVEL','Need a travel consent letter','notarized?','For kids traveling with one parent or another adult.',
  "Kids traveling with one parent, or with Grandma? Get the travel consent letter notarized before the trip. We meet you at home or online."),
 ('affidavit','1603796846097-bee99e4a601f','AFFIDAVITS','Need an affidavit','notarized?','Sworn statements, in person or online, often the same day.',
  "Need an affidavit notarized? Sworn statements are what we do all day. In person or online, often the same day."),
 ('overseas','1524661135-423995f22d0b','INTERNATIONAL','Documents going','overseas?','Many need a notary before the apostille. We handle that part.',
  "Sending documents to another country? Many need to be notarized before they can get an apostille. We take care of the notary part, in person or online."),
 ('closing','1560518883-ce09059eeffa','REAL ESTATE','Need closing documents','notarized?','Sign at home or online. Loan signings are quoted separately.',
  "Can't make it to the closing table? We'll bring the notary to you. Full loan signing packages are quoted separately."),
 ('divorce','1562240020-ce31ccb0fa7d','FAMILY LAW','Need divorce papers','notarized?','Quiet and private, at your kitchen table or online.',
  "Need divorce papers notarized? We keep it simple and private, at your kitchen table or online. If a deed is part of it, we bring the two witnesses."),
 ('noc','1599707254554-027aeb4deacd','CONSTRUCTION','Need a notice of commencement','notarized?','The owner signs, we notarize, the project moves.',
  "Starting a construction project in Florida? The notice of commencement needs the owner's signature notarized. We meet you at the house or online."),
 ('medconsent','1539093180677-52c07443275b','FAMILY','Need a medical consent form','notarized?','So the grandparent or sitter can act fast if they need to.',
  "Leaving the kids with a grandparent or sitter? A notarized medical consent form lets them act fast if something happens."),
 ('trust','1763982811982-e4901b18bbe3','TRUSTS AND ESTATES','Need trust documents','notarized?','We bring the notary and the witnesses to your home.',
  "Signing trust documents from your attorney? We bring the notary and the witnesses to your home, so nobody has to leave the couch."),
]
HOSP = [
 ('shands','1778151270902-cb0ca572f2ee','UF Health Shands Hospital',"Right to the room, often within the hour.",
  "Need a notary at UF Health Shands Hospital? We come right to the room, often within the hour. Patients don't have to get out of bed."),
 ('heartvascular','1770836037704-44bd8c7b6978','UF Health Heart &amp; Vascular Hospital','Heart &amp; Vascular and Neuromedicine, on Archer Road.',
  "Need a notary at the UF Health Heart & Vascular or Neuromedicine Hospital on Archer Road? We come to the room, same day."),
 ('cancerhosp','1512678080530-7760d81faba6','UF Health Shands Cancer Hospital','Calm, quick visits right at the bedside.',
  "Need a notary at UF Health Shands Cancer Hospital? We keep visits calm and quick, right at the bedside."),
 ('northflorida','1777269749032-d8d458ae594d','HCA Florida North Florida Hospital','Formerly North Florida Regional. Same day, 7 days a week.',
  "Need a notary at HCA Florida North Florida Hospital? Many still call it North Florida Regional. Either way, we come to the room, 7 days a week."),
 ('vagainesville','1464660756002-dd9f9a92b01b','the Malcom Randall VA','For veterans and their families in Gainesville.',
  "Need a notary at the Malcom Randall VA Medical Center? We visit veterans and their families right on the unit. Thank you for your service."),
 ('rehabhosp','1709880754472-be89c13abc52','UF Health Rehab Hospital','On SW Archer Road. We come to the room.',
  "Need a notary at UF Health Rehab Hospital on Archer Road? We come to the room so recovery doesn't get interrupted."),
 ('childrens','1772419216460-667b7955f0f7',"Shands Children's Hospital","Parents sign without leaving their child's floor.",
  "Need a notary at UF Health Shands Children's Hospital? Parents can sign without leaving their child's floor."),
 ('selectspecialty','1653491950066-bec107ee0536','Select Specialty Hospital','On the 5th floor of UF Health Shands. We come right up.',
  "Need a notary at Select Specialty Hospital in Gainesville? It's on the 5th floor of Shands, and we'll come right up."),
 ('psychhosp','1631248055158-edec7a3c072b','UF Health Psychiatric Hospital','Visits arranged with the care team.',
  "Need a notary at UF Health Psychiatric Hospital? We arrange the visit with the care team so everything is done the right way."),
 ('lakecityhosp','1538108149393-fbbd81895907','HCA Florida Lake City Hospital','Scheduled bedside visits in Columbia County.',
  "Need a notary at HCA Florida Lake City Hospital? We schedule bedside visits in Columbia County."),
 ('lakecityva','1629907331400-9aa682727a7b','the Lake City VA Medical Center','Including hospice and long term care residents.',
  "Need a notary at the Lake City VA Medical Center? We visit veterans there, including hospice and long term care residents."),
]
posts, caps = {}, []
for i,(k,pid,kick,a,b,sub,cap) in enumerate(DOCS):
    posts[f'doc-{k}'] = card(pid,kick,a,b,sub); caps.append(dict(image=f'sc-doc-{k}.png', date=f'01/{i+1:02d}/2027', time='10:00 AM', caption=cap+BLOCK))
for i,(k,pid,name,sub,cap) in enumerate(HOSP):
    posts[f'hosp-{k}'] = card(pid,'HOSPITAL NOTARY','Need a notary at',name+'?',sub); caps.append(dict(image=f'sc-hosp-{k}.png', date=f'01/{i+1:02d}/2027', time='4:00 PM', caption=cap+BLOCK))
for c in caps:
    for bad in ('—','–','http','.org/'): assert bad not in c['caption'].replace('info@strattoncollective.org',''), (c['image'], bad)
css = (R/'posts.html').read_text().split('<style>')[1].split('body{')[0]
(R/'posts12.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0}}.g{{display:flex;flex-wrap:wrap;gap:24px;padding:24px;background:#d9d9d9;width:3192px}}.s{{width:600px;height:600px}}</style><div class="g">' + ''.join(f'<div class="s" data-k="{k}">{v}</div>' for k,v in posts.items()) + '</div>')
(R/'captions12.json').write_text(json.dumps(caps, indent=1)); print(len(posts))
