# Match My GC, Jan 8 to 11, 2027 (Dec 31 refill run). Drafts; schedule only after Nicolette approves.
# Slots typed in CENTRAL (her computer is America/Chicago, checked Dec 31): 9 AM pbranded, 12 PM pfun, 5 PM paudience, 7 PM "question we get".
import json, pathlib
END = '\n\nSee who you match with at matchmygc.com\n\nMatch My GC\nmatchmygc.com\ninfo@matchmygc.com\n(352) 580-5326\n\n'
BASE = ('#MatchMyGC #ConstructionQualifier #ContractorLicense #LicensedContractor #GeneralContractor #ConstructionBusiness #ConstructionCompany '
        '#Qualifier #LicenseHolder #Construction #ConstructionLife #BuildingContractor #ContractorsOfInstagram #SmallBusiness #Subcontractor '
        '#ConstructionIndustry #Builders #CombatUnlicensedContracting')
P = []
def add(day, time, kind, key, photo, cap, tags='', pos='center', **kw):
    P.append(dict(key=key, kind=kind, day=day, time=time, photo=photo, pos=pos, caption=cap + END + BASE + tags, **kw))
Q = 'QUESTION WE GET'
# Fri Jan 8
add('2027-01-08','9:00 AM','pbranded','b-bigger-jobs','1623036484438-002339898926',
    "Planning to bid bigger jobs in 2027? Start with the license. Match with a license holder who oversees the work, the legal way.", ' #ConstructionBusiness',
    kicker='FOR CONSTRUCTION COMPANIES', head='Bigger jobs this year? *Start with the license.*', sub='Match with a license holder who oversees the work.', size=36, pos='center 40%')
add('2027-01-08','12:00 PM','pfun','f-quick-question','1504307651254-35680f356dfd',
    'Friday, 3:30. "Got a quick question for you." It is never a quick question.', ' #ConstructionHumor',
    kicker='FRIDAY ON SITE', head='"Quick question" at 3:30 on a Friday.', sub='It is never quick.', size=36)
add('2027-01-08','5:00 PM','paudience','a-concrete','1651195297119-afc97f14a40d',
    "Concrete companies, ready to pour bigger jobs this year? Those jobs may need a license holder to oversee the work. We can help you find one.", ' #Concrete',
    who='concrete companies!', sub='Bigger jobs may need a license holder to oversee the work. We can help you find one.', size=50)
add('2027-01-08','7:00 PM','pbranded','q-talk-first','1677091507440-7d1c17c9834c',
    "Yes. Talk with your matches first, and sign when it feels right for both sides.", ' #ContractorTips',
    kicker=Q, head='Can we talk *before we sign?*', sub='Yes. Talk with your matches. Sign when it feels right.')
# Sat Jan 9
add('2027-01-09','9:00 AM','pbranded','b-slowing-down','1726168391892-1c8666679610',
    "Slowing down after years in the trade? Your license still counts. A company may need you to oversee its work.", ' #LicenseHolder',
    kicker='FOR LICENSE HOLDERS', head='Slowing down? *Your license still counts.*', sub='Oversee the work for a company that needs it.', size=38, pos='center 35%')
add('2027-01-09','12:00 PM','pfun','f-five-minutes','1587052694737-a972e4186288',
    "Saturday plan: swing by the site for five minutes. Home by dark. Maybe.", ' #ConstructionHumor',
    kicker='SATURDAY', head='"I\'ll just swing by the site for five minutes."', sub='Home by dark. Maybe.', size=34)
add('2027-01-09','5:00 PM','paudience','a-masonry','1701850009190-2859ba2aeea6',
    "Masonry companies, thinking about bigger jobs this year? A license holder who oversees the work could open that door, the legal way.", ' #Masonry',
    who='masonry companies!', sub='Bigger jobs may need a license holder to oversee the work. We can help you find one.', size=50)
add('2027-01-09','7:00 PM','pbranded','q-verified','1672380135241-c024f7fbfa13',
    "It means we verify identity on both sides and check licenses, so you know who you're talking to.", ' #Verified',
    kicker=Q, head='What does *verified* mean?', sub='We verify identity on both sides and check licenses.')
# Sun Jan 10
add('2027-01-10','9:00 AM','pbranded','b-two-sides','1450101499163-c8848c66ca85',
    "On one side, a company that needs a license holder. On the other, a license holder ready to oversee the work. We help them find each other.", ' #ConstructionQualifier',
    kicker='HOW IT WORKS', head='Two sides. *One handshake.*', sub='Companies and license holders, matched and verified.')
add('2027-01-10','12:00 PM','pfun','f-alarms','1612373914372-79a8a0311f78',
    "Sunday night: set three alarms for the 6 AM start. Snoozed two of them.", ' #ConstructionHumor',
    kicker='SUNDAY NIGHT', head='Set three alarms for the 6 AM start.', sub='Snoozed two of them.', size=36)
add('2027-01-10','5:00 PM','paudience','a-painting','1652829069834-2c05031199c5',
    "Painting companies, taking on bigger remodels this year? Those jobs may need a license holder to oversee the work. We can help you find one.", ' #Painting',
    who='painting companies!', sub='Bigger jobs may need a license holder to oversee the work. We can help you find one.', size=50)
add('2027-01-10','7:00 PM','pbranded','q-never-sign','1664463760781-f159dfe3af30',
    "No success fee. The $2,999 only applies after a company and a license holder sign an agreement, and the company pays it.", ' #ContractorTips',
    kicker=Q, head='Any fee if we *never sign?*', sub='No success fee. It only applies after a signed agreement.')
# Mon Jan 11
add('2027-01-11','9:00 AM','pbranded','b-new-week','1758399750112-366c3c804eb7',
    "New week, new start. If your company needs a license holder, or your license is ready to oversee a company's work, see who you match with.", ' #ConstructionQualifier',
    kicker='NEW WEEK', head='New week. *New match?*', sub='See who you match with at matchmygc.com.', pos='center 60%')
add('2027-01-11','12:00 PM','pfun','f-gas-station','1614213951697-a45781262acf',
    "Monday, 6 AM. Every truck in town is at the same gas station. Coffee first, then the jobsite.", ' #ConstructionHumor',
    kicker='MONDAY, 6 AM', head='Every truck in town at the same gas station.', sub='Coffee first. Then the jobsite.', size=36)
add('2027-01-11','5:00 PM','paudience','a-between-jobs','1787672357797-f5fa35bb0d18',
    "License holders between jobs, a company may need someone like you to oversee its work, the legal way. See who you match with.", ' #LicenseHolder',
    who='license holders between jobs!', sub='A company may need you to oversee its work.', size=44, pos='center 30%')
add('2027-01-11','7:00 PM','pbranded','q-sign-up','1484788984921-03950022c9ef',
    "Go to matchmygc.com and join for $97, the same for companies and license holders. Questions? Give us a call.", ' #ContractorTips',
    kicker=Q, head='How do we *sign up?*', sub='Join at matchmygc.com. It is $97, the same for both sides.')
for p in P:
    for bad in ('—', '–', ' AI ', 'rent', 'text', 'Text'): assert bad not in p['caption'] and bad not in p.get('head','') + p.get('sub',''), (p['key'], bad)
pathlib.Path('batch-jan08.json').write_text(json.dumps(P, indent=1)); print(len(P))
