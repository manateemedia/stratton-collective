# Match My GC, Jan 4 to 7, 2027 (Dec 24 refill run). Drafts; schedule only after Nicolette approves.
# Slots typed in EASTERN (her computer is America/New_York since Dec 23): 10 AM pbranded, 1 PM pfun, 6 PM paudience, 8 PM "question we get".
# Jan 4 to 6 already have a 1 PM "dream" carousel, so 1 PM is drafted for Jan 7 only.
import json, pathlib
END = '\n\nSee who you match with at matchmygc.com\n\nMatch My GC\nmatchmygc.com\ninfo@matchmygc.com\n(352) 580-5326\n\n'
BASE = ('#MatchMyGC #ConstructionQualifier #ContractorLicense #LicensedContractor #GeneralContractor #ConstructionBusiness #ConstructionCompany '
        '#Qualifier #LicenseHolder #Construction #ConstructionLife #BuildingContractor #ContractorsOfInstagram #SmallBusiness #Subcontractor '
        '#ConstructionIndustry #Builders #CombatUnlicensedContracting')
P = []
def add(day, time, kind, key, photo, cap, tags='', pos='center', **kw):
    P.append(dict(key=key, kind=kind, day=day, time=time, photo=photo, pos=pos, caption=cap + END + BASE + tags, **kw))
# Mon Jan 4
add('2027-01-04','10:00 AM','pbranded','b-first-monday','1630309904321-4f320230bced',
    "First full work week of 2027. Crews are back on site. If your company needs a license holder to oversee the work, now is a good week to find one.", ' #BackToWork',
    kicker='FOR CONSTRUCTION COMPANIES', head='Crews are back. *Is your qualifier lined up?*', sub='Match with a license holder who oversees the work, the legal way.', size=36, pos='center 40%')
add('2027-01-04','6:00 PM','paudience','a-drywall','1768321914149-5a6428ec2f82',
    "Drywall contractors, a company out there may need a license holder like you to oversee its jobs. See who you match with.", ' #Drywall',
    who='drywall contractors!', sub='A company may need a license holder like you to oversee its work.', size=50)
add('2027-01-04','8:00 PM','pbranded','q-who-pays-fee','1648201637025-1c77b9be3013',
    "The company pays it. The $2,999 success fee only comes up after a company and a license holder sign an agreement.", ' #ContractorTips',
    kicker='QUESTION WE GET', head='Who pays the *success fee?*', sub='The company, and only after a signed agreement.')
# Tue Jan 5
add('2027-01-05','10:00 AM','pbranded','b-off-tools','1542621334-a254cf47733d',
    "Spending less time on the tools and more time on the plans? Your license and your experience still matter. A company may need you to oversee its work.", ' #LicenseHolder',
    kicker='FOR LICENSE HOLDERS', head='Off the tools. *Still in charge.*', sub='Oversee the work for a company that needs your license.', pos='center 45%')
add('2027-01-05','6:00 PM','paudience','a-framing','1777105939822-21228c81916d',
    "Framing companies, ready to take on bigger jobs? A license holder who oversees the work could help you get there, the legal way.", ' #Framing',
    who='framing companies!', sub='Bigger jobs may need a license holder to oversee the work. We can help you find one.', size=50)
add('2027-01-05','8:00 PM','pbranded','q-no-sign','1709880945165-d2208c6ad2ec',
    "Then there's no success fee. It only applies once a company and a license holder sign an agreement.", ' #ContractorTips',
    kicker='QUESTION WE GET', head="What if we *don't sign?*", sub='Then there is no success fee. It waits for a signed agreement.')
# Wed Jan 6
add('2027-01-06','10:00 AM','pbranded','b-no-surprises','1582653291997-079a1c04e5a1',
    "It's $97 to join. A company pays the $2,999 success fee only after it signs with a license holder. That's it, no surprises.", ' #ConstructionBusiness',
    kicker='HOW PRICING WORKS', head='No surprises *on price.*', sub='$97 to join. The success fee waits for a signed agreement.', pos='center 55%')
add('2027-01-06','6:00 PM','paudience','a-steel','1562088997-ed2fbeef1cd6',
    "Steel erection contractors, a company may need a license holder like you to oversee its work. See who you match with.", ' #SteelErection',
    who='steel erection contractors!', sub='A company may need a license holder like you to oversee its work.', size=44)
add('2027-01-06','8:00 PM','pbranded','q-verify-companies','1518135714426-c18f5ffb6f4d',
    "Yes. We verify identity on both sides, so license holders know who they're talking to as well.", ' #Verified',
    kicker='QUESTION WE GET', head='Do you verify *companies too?*', sub='Yes. Identity is verified on both sides.')
# Thu Jan 7
add('2027-01-07','10:00 AM','pbranded','b-right-fit','1774869174949-9fd84ba6cc0c',
    "A qualifier is a big decision for both sides. Take the time to find the right fit, then sign when it feels right.", ' #ConstructionQualifier',
    kicker='HOW IT WORKS', head='The right fit, *not the first fit.*', sub='Talk with your matches. Sign when it feels right.', pos='center 50%')
add('2027-01-07','1:00 PM','pfun','f-jacket','1669170930713-f7c778496177',
    "January in Florida. Wore the heavy jacket to the 7 AM pour. Regretted it by 10.", ' #ConstructionHumor',
    kicker='FLORIDA WINTER', head='Jacket at the 7 AM pour. Regretted it by 10.', sub='Every January, every crew.', size=36)
add('2027-01-07','6:00 PM','paudience','a-flooring','1560005627-c96e0aeb6eaa',
    "Flooring and tile companies, thinking about bigger jobs this year? A license holder who oversees the work could open that door.", ' #Flooring',
    who='flooring and tile companies!', sub='Bigger jobs may need a license holder to oversee the work. We can help you find one.', size=42)
add('2027-01-07','8:00 PM','pbranded','q-who-for','1778074762022-c33cc42f79ae',
    "Construction companies that need a license holder, and license holders who want to oversee work for a company. We match the two.", ' #ConstructionQualifier',
    kicker='QUESTION WE GET', head='Who is *Match My GC for?*', sub='Companies that need a license holder, and license holders ready to oversee the work.', size=38)
for p in P:
    for bad in ('—', '–', ' AI ', 'rent', 'text'): assert bad not in p['caption'] and bad not in p.get('head','') + p.get('sub',''), (p['key'], bad)
pathlib.Path('batch-jan04.json').write_text(json.dumps(P, indent=1)); print(len(P))
