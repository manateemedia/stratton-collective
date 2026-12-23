import json,subprocess,zipcodes
T=json.loads(subprocess.check_output(['node','--input-type=module','-e','import * as F from "/tmp/tx.mjs";console.log(JSON.stringify(F.TOWNS))']))
tips=dict(l.rstrip('\n').split('|',1) for l in open('/tmp/geo/tips.txt'))
seats={'Travis':'Austin','Williamson':'Georgetown','Hays':'San Marcos','Bastrop':'Bastrop','Caldwell':'Lockhart','Bell':'Belton','Coryell':'Gatesville','Comal':'New Braunfels','Guadalupe':'Seguin','Burnet':'Burnet','Gillespie':'Fredericksburg','Kendall':'Boerne','Bexar':'San Antonio','McLennan':'Waco','Brazos':'Bryan'}
hos={'austin-texas':"Dell Seton, St. David's Medical Center and Ascension Seton Medical Center Austin",'round-rock-texas':"St. David's Round Rock and Baylor Scott & White Round Rock",'cedar-park-texas':'Ascension Seton Cedar Park','pflugerville-texas':'Baylor Scott & White Pflugerville','georgetown-texas':"St. David's Georgetown Hospital",'kyle-texas':'Ascension Seton Hays','buda-texas':'Baylor Scott & White Buda','lakeway-texas':'Baylor Scott & White Lakeway','taylor-texas':'Baylor Scott & White Taylor','san-marcos-texas':'CHRISTUS Santa Rosa Hospital San Marcos','smithville-texas':'Ascension Seton Smithville','luling-texas':'Ascension Seton Edgar B. Davis'}
intro={'austin-texas':'We come to your house, apartment, office, hospital room or coffee shop anywhere in Austin, often the same day.','west-lake-hills-texas':'West Lake Hills is just across Lady Bird Lake from downtown. We come to homes and offices, or meet you online by video.','del-valle-texas':'Del Valle is in southeast Travis County, around the airport. We come to homes and offices, or meet you online by video.','san-marcos-texas':'San Marcos is the Hays County seat and home to Texas State. We come to homes, campus, offices and the hospital.','pflugerville-texas':'From Falcon Pointe to Blackhawk, we come to Pflugerville homes and offices, often the same day.','manor-texas':'Manor is growing fast along US 290. We come to homes and offices for closings, family papers and more.','wells-branch-texas':'Wells Branch is north Austin near I-35 and Parmer Lane. We come to homes, apartments and offices.'}
drop=('hospital','baylor','ascension','christus','correction','jail','cabela','courthouse','schools area')
Z=zipcodes.list_all()
def z(n,c): return sorted({x['zip_code'] for x in Z if x['state']=='TX' and x['city']==n and x['zip_code_type']=='STANDARD' and x['county']==c+' County'})
out=[]
for t in T:
    c=t['county'].replace(' County','')
    a=[p for p in t['places'] if not any(d in p.lower() for d in drop) and p!=t['name']][:8]
    out.append(dict(slug=t['slug'],name=t['name'],county=c,seat=seats[c],intro=intro.get(t['slug'],t['intro']),areas=a,tip=tips[t['slug']],hospital=hos.get(t['slug'],''),zips=z(t['name'],c)))
for l in open('/tmp/geo/tx.txt'):
    n,c,i,a,tip,h=l.rstrip('\n').split('|')
    out.append(dict(slug=n.lower().replace(' ','-')+'-texas',name=n,county=c,seat=seats[c],intro=i,areas=a.split(';'),tip=tip,hospital=h,zips=z(n,c)))
print(len(out));[print(o['name'],o['areas'][:4],len(o['zips'])) for o in out]
assert len({o['slug'] for o in out})==len(out)
open('/home/claude/stratton-collective/lib/texasTowns.js','w').write('// Texas city pages (Dec 22, 2026). "tip" and "areas" are written for each town. No distance from Austin anywhere (Nicolette, Dec 16).\nexport const TX_TOWNS = [\n'+',\n'.join(json.dumps(o,ensure_ascii=False) for o in out)+'\n];\nexport const txTownBySlug = (s) => TX_TOWNS.find((t) => t.slug === s);\nexport const TX_COUNTIES = [...new Set(TX_TOWNS.map((t) => t.county))];\n')
