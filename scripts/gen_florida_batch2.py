import json,subprocess,math,re,zipcodes
root='/home/claude/stratton-collective/'
D=json.loads(subprocess.check_output(['node','--input-type=module','-e','import * as F from "/tmp/florida.mjs";console.log(JSON.stringify({c:F.FL_CITIES,k:F.FL_COUNTIES}))']))
G=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require("/tmp/geo/node_modules/all-the-cities").filter(x=>x.country=="US"&&x.adminCode=="FL")))']))
Z=[x for x in zipcodes.list_all() if x['state']=='FL' and x['active']]
norm=lambda s:re.sub(r'[^a-z]','',s.lower().replace('st. ','saint ').replace('st ','saint '))
pos={}
for x in Z:
    if x['zip_code_type']=='STANDARD': pos.setdefault(norm(x['city']),(float(x['lat']),float(x['long'])))
for g in sorted(G,key=lambda g:g['population']): pos[norm(g['name'])]=(g['loc']['coordinates'][1],g['loc']['coordinates'][0])
pos['lakebutler']=next((float(x['lat']),float(x['long'])) for x in Z if x['zip_code']=='32054')
for c in D['c']: pos[norm(c['name'])]=(c['lat'],c['lon'])
def mi(a,b):
    r=math.radians;h=math.sin(r(b[0]-a[0])/2)**2+math.cos(r(a[0]))*math.cos(r(b[0]))*math.sin(r(b[1]-a[1])/2)**2
    return 7917.6*math.asin(math.sqrt(h))
# linear fit lon->x lat->y
import numpy as np
L=np.array([[c['lon'],c['lat']]+c['xy'] for c in D['c']])
fx=np.polyfit(L[:,0],L[:,2],1);fy=np.polyfit(L[:,1],L[:,3],1)
print('fit err',abs(np.polyval(fx,L[:,0])-L[:,2]).max(),abs(np.polyval(fy,L[:,1])-L[:,3]).max())
def pool(key):
    out={}
    for src in D['k']+D['c']:
        for h in src.get(key,[]): out[(h['name'],h['address'])]=h
    return list(out.values())
H,N=pool('hospitals'),pool('nursing')
miss={h['city'] for h in H+N if norm(h['city']) not in pos};print('no coords',miss)
def near(p,items,r,skip=False,far=True):
    s=[(mi(p,pos[norm(h['city'])]),h) for h in items if norm(h['city']) in pos]
    seen=set();o=[]
    for d,h in sorted(s,key=lambda t:t[0]):
        if d<=r and h['name'] not in seen: seen.add(h['name']);o.append(h)
    o=[h for h in o if not (skip and any(s in h['name'] for s in ('Lake Nona','Orlando VA','Nemours')))]
    return o[:4] or (near(p,items,35,skip)[:2] if far and r<35 else [])
K={k['name']:k for k in D['k']}
have={c['slug'] for c in D['c']}
def zips(name,county):
    return sorted({x['zip_code'] for x in Z if x['zip_code_type']=='STANDARD' and norm(x['city'])==norm(name) and x['county']==county+' County'})
out=[]
for l in open('/tmp/geo/cities.txt'):
    n,k,intro,ar,sp,loc=l.rstrip('\n').split('|')
    slug=n.lower().replace(' ','-')+'-florida';assert slug not in have and k in K,(n,k)
    p=pos[norm(n)]
    out.append(dict(slug=slug,name=n,county=k,lat=round(p[0],4),lon=round(p[1],4),xy=[round(float(np.polyval(fx,p[1]))),round(float(np.polyval(fy,p[0])))],intro=intro,areas=ar.split(';'),spots=sp.split(';'),local=loc,seatMiles=round(mi(p,pos[norm(K[k]['seat'])])),photo=K[k]['photo'],hospitals=near(p,H,16,k in('Orange','Seminole')),nursing=near(p,N,14.01,far=False)))
    zp=next((float(x['lat']),float(x['long'])) for x in Z if norm(x['city'])==norm(n) and x['county']==k+' County')
    if mi(p,zp)>12: print('CHECK POS',n,mi(p,zp))
    c=out[-1]
    if c['hospitals'] and mi(p,pos[norm(c['hospitals'][0]['city'])])>16: c['hospFar']=True
    if k not in('Lake','Polk','Volusia','Pinellas','Lee','Manatee'): print(n,p,zips(n,k),'| H:',[h['name']+'/'+h['city'] for h in c['hospitals']],'| N:',len(c['nursing']), round(mi(p,pos[norm(K[k]['seat'])]),1) )
zz={c['slug']:zips(c['name'],c['county']) for c in D['c']+out}
print('nozip',[s for s,v in zz.items() if not v])
open(root+'lib/floridaCities2.js','w').write('// Batch 2 of Florida city pages (Dec 22, 2026). Hospitals and nursing homes: Medicare (CMS) lists already in lib/florida.js.\n// Photos fall back to the county photo until a city photo is chosen. "local" is a tip written for that town.\nexport const FL_CITIES_2 = [\n'+',\n'.join(json.dumps(c,ensure_ascii=False) for c in out)+'\n];\n')
open(root+'lib/floridaZips.js','w').write('// Street-delivery ZIP codes by city page (USPS city names, PO box ZIPs left out). Cities with no match are omitted.\nexport const FL_ZIPS = '+json.dumps({s:v for s,v in zz.items() if v})+';\n')
