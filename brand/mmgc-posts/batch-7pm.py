# 4th daily MMGC post, 7 PM Central, Dec 19-26: "question we get" posts with real photos.
import json, pathlib
END = '\n\nSee who you match with at matchmygc.com\n\nMatch My GC\nmatchmygc.com\ninfo@matchmygc.com\n(352) 580-5326\n\n'
BASE = '#MatchMyGC #ConstructionQualifier #ContractorLicense #LicensedContractor #GeneralContractor #ConstructionBusiness #ConstructionCompany #Qualifier #LicenseHolder #Construction'
P = []
def add(day, key, photo, kicker, head, sub, cap, tags='', pos='center', size=None):
    p = dict(key=key, kind='pbranded', day=day, time='7:00 PM', photo=photo, pos=pos, kicker=kicker, head=head, sub=sub, caption=cap + END + BASE + tags)
    if size: p['size'] = size
    P.append(p)
add(19, 'q-what-qualifier', '1646324554833-f0b6a479fa5d', 'QUESTION WE GET', 'What is a *qualifier?*',
    'The license holder whose license qualifies a company, and who oversees the work.',
    "A qualifier is the license holder whose license qualifies a construction company, and who oversees the work that license covers. That's who we match companies with.", ' #ContractorTips', 'center 30%')
add(20, 'q-verified', '1589939705384-5185137a7f0f', 'QUESTION WE GET', 'Do you check the *licenses?*',
    'Yes. We verify identity and licenses before anyone gets matched.',
    "Yes, we check. Identity and licenses get verified before anyone is matched, so both sides know who they're talking to.", ' #Verified')
add(21, 'q-who-pays', '1772442198620-3674b427e59e', 'QUESTION WE GET', 'Do license holders *pay to join?*',
    'Same $97 for everyone. The success fee is paid by the company.',
    "License holders and companies both join for $97. The $2,999 success fee is paid by the company, and only after an agreement is signed.", '', 'center 35%')
add(22, 'q-dbpr', '1615774925655-a0e97fc85c14', 'QUESTION WE GET', 'Can you help with the *DBPR paperwork?*',
    'Yes. We offer DBPR application help as an optional $499 add-on.',
    "Matched and ready to file with the DBPR? We can help with the application as an optional $499 add-on.", ' #DBPR #FloridaContractor', 'center 30%')
add(23, 'q-legal', '1581141849291-1125c7b692b5', 'QUESTION WE GET', 'Is this *the legal way?*',
    'Yes, when the license holder actually oversees the work. That is the only kind of match we make.',
    "Qualifying a company is done the right way when the license holder actually oversees the work. That's the only kind of match we make.", ' #CombatUnlicensedContracting', 'center 30%')
add(24, 'q-how-start', '1773430272653-375174373c4f', 'QUESTION WE GET', 'How do I *get started?*',
    'Join at matchmygc.com, get verified and see who you match with.',
    "Getting started is easy. Join at matchmygc.com, get verified and see who you match with. Happy Christmas Eve!", ' #ChristmasEve')
add(25, 'q-merry', '1738857732648-cd3a9f629880', 'MERRY CHRISTMAS', 'Merry Christmas from *Match My GC.*',
    'Thank you to every company and license holder building with us this year.',
    "Merry Christmas from all of us at Match My GC. Thank you to every company and license holder who joined us this year.", ' #MerryChristmas', 'center 40%')
add(26, 'q-text-us', '1582540730843-f4418d96ccbe', 'QUESTION WE GET', 'Still have *questions?*',
    'Call or text (352) 580-5326 and we will walk you through it.',
    "Still deciding if Match My GC is right for you? Call or text (352) 580-5326 and we'll answer your questions.", '', 'center 30%')
pathlib.Path('batch-7pm.json').write_text(json.dumps(P, indent=1)); print(len(P))
