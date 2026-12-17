# Dec 19-26 MMGC batch rebuilt with real photos. Dec 19-24 noon slots become the Christmas posts.
import json, pathlib
P = json.loads(pathlib.Path('batch-dec19.json').read_text())
PHOTO = {
 'b-two-sides':'1742112125635-6f8201c6ee3f','a-hvac':'1705579605238-24a90c8799c5',
 'b-join-97':'1772442198624-4fc4d7281e89','a-pool':'1702313408878-7ca7fc4a0531',
 'b-success-fee':'1638262052640-82e94d64664a','a-remodelers':'1618832515490-e181c4794a45',
 'b-oversees':'1742112125567-3e8967bad60f','a-solar':'1660330589257-813305a4a383',
 'b-your-license':'1587582423116-ec07293f0395','a-retired':'1603696774905-83ae340e2cae',
 'b-call-us':'1581092446327-9b52bd1570c2','a-new-companies':'1541888946425-d81bb19240f5',
 'b-combat':'1652303518379-c0ef1c9fb2b1','f-tape-2027':'1703756291638-b1774ae3c186','a-utility':'1630288214173-a119cf823388',
 'b-blueprint':'1503387762-592deb58ef4e','f-friday':'1762146828422-50a8bd416d3c','a-building':'1531834685032-c34bf0d84c77'}
POS = {'b-two-sides':'center 30%','a-retired':'center 20%','b-your-license':'center 40%','a-hvac':'center 30%'}
END = '\n\nSee who you match with at matchmygc.com\n\nMatch My GC\nmatchmygc.com\ninfo@matchmygc.com\n(352) 580-5326\n\n'
BASE = P[0]['caption'].split(END)[1].split(' #ContractorLife')[0]
BASE = '#MatchMyGC #ConstructionQualifier #ContractorLicense #LicensedContractor #GeneralContractor #ConstructionBusiness #ConstructionCompany #Qualifier #LicenseHolder #Construction'
XT = ' #Christmas #AllIWantForChristmas'
X = [
 dict(day=19, key='x-lh-lift', photo='1641230649991-18b00a92a734', pos='center', kicker='DEAR SANTA', who='lh',
      head='a company I can *qualify with my license.*', sub='Construction companies, you could be somebody\'s Christmas wish. Licensed qualifiers are on Match My GC.',
      cap="Plenty of license holders have one thing on their Christmas list this year: a company to qualify. If your construction company needs a qualifier, you might be someone's Christmas wish."),
 dict(day=20, key='x-co-house', photo='1642184665676-636ffd0c3afe', pos='center', kicker='DEAR SANTA', who='co',
      head='a license holder to *qualify my company.*', sub='You don\'t have to wait for Santa. Verified license holders are on Match My GC right now.',
      cap="If a license holder is at the top of your company's Christmas list, you don't have to wait for Santa. Verified license holders are on Match My GC right now."),
 dict(day=21, key='x-lh-lights', photo='1470938017644-581bd9737a31', pos='center', kicker='MY CHRISTMAS LIST', who='lh',
      head='a company I can *qualify with my license.*', sub='Need a qualifier for 2027? The license holders on Match My GC already checked their list twice.',
      cap="Dear Santa, I have the license and the experience. All I need is the right company to qualify. Construction companies, the license holders on Match My GC are ready to meet you."),
 dict(day=22, key='x-co-snow', photo='1664289339684-3e9ce30752c7', pos='center', kicker='MY CHRISTMAS LIST', who='co',
      head='a license holder to *qualify my company.*', sub='Start 2027 with your qualifier lined up. Join for $97 and see who you match with.',
      cap="Want to start 2027 with a qualifier already lined up? Join Match My GC for $97 and see which license holders match with your company."),
 dict(day=23, key='x-lh-hat', photo='1638112110884-8aff837033e5', pos='center', kicker='DEAR SANTA', who='lh',
      head='a company I can *qualify with my license.*', sub='Verified and ready to oversee the work. Companies, come find us.',
      cap="Licensed and ready for 2027. If your company is looking for a qualifier, the license holders on Match My GC are already here."),
 dict(day=24, key='x-co-office', photo='1738857734941-6a2c45227f3f', pos='center', kicker='DEAR SANTA', who='co',
      head='a license holder to *qualify my company.*', sub='Skip the chimney. See who you match with on Match My GC.',
      cap="Dear Santa, my company is ready to grow and I just need a license holder to qualify it. Turns out Santa sent them to Match My GC."),
]
out = []
for p in P:
    k = p['key']
    if p['kind'] == 'fun' and p['day'] <= 24:
        x = next(x for x in X if x['day'] == p['day'])
        out.append(dict(key=x['key'], kind='xmas', day=x['day'], time='12:00 PM', photo=x['photo'], pos=x['pos'], kicker=x['kicker'], head=x['head'], sub=x['sub'],
                        caption=x['cap'] + END + BASE + XT + (' #LicenseHolder' if x['who']=='lh' else ' #ConstructionCompany')))
        continue
    q = {kk: v for kk, v in p.items() if kk not in ('icon', 'subtop')}
    q['kind'] = 'p' + p['kind']; q['photo'] = PHOTO[k]; q['pos'] = POS.get(k, 'center')
    out.append(q)
pathlib.Path('batch-photo.json').write_text(json.dumps(out, indent=1))
print(len(out))
