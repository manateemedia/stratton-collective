# Match My GC, Dec 27 to 31, 2026: 4 a day (9 AM pbranded, 12 PM pfun, 5 PM paudience, 7 PM "question we get"), all real Unsplash photos.
# Drafts from the Dec 17 refill run; schedule only after Nicolette approves.
import json, pathlib
END = '\n\nSee who you match with at matchmygc.com\n\nMatch My GC\nmatchmygc.com\ninfo@matchmygc.com\n(352) 580-5326\n\n'
BASE = ('#MatchMyGC #ConstructionQualifier #ContractorLicense #LicensedContractor #GeneralContractor #ConstructionBusiness #ConstructionCompany '
        '#Qualifier #LicenseHolder #Construction #ConstructionLife #BuildingContractor #ContractorsOfInstagram #SmallBusiness #Subcontractor '
        '#ConstructionIndustry #Builders #CombatUnlicensedContracting')
P = []
def add(day, time, kind, key, photo, cap, tags='', pos='center', **kw):
    P.append(dict(key=key, kind=kind, day=day, time=time, photo=photo, pos=pos, caption=cap + END + BASE + tags, **kw))
# Sun Dec 27
add(27,'9:00 AM','pbranded','b-new-trade','1593313637552-29c2c0dacd35',
    "Want to take on a new kind of work in 2027? Find a license holder in that trade who will oversee the jobs, the legal way.", ' #NewYearNewGoals',
    kicker='FOR CONSTRUCTION COMPANIES', head='Adding a new trade *in 2027?*', sub='Match with a license holder in that trade who oversees the work.', pos='center 35%')
add(27,'12:00 PM','pfun','f-coffee','1609699895534-8845fdf6134a',
    "Nothing on this job starts until the coffee says so. We don't make the rules.", ' #ConstructionHumor',
    kicker='JOB SITE TRUTH', head='The coffee pot is the real foreman.', sub='Nothing starts until it says so.')
add(27,'5:00 PM','paudience','a-residential','1785585508606-36e0b82f4887',
    "Residential contractors, your license could qualify a growing company while you oversee the work. Companies, you might be looking for exactly you.", ' #ResidentialContractor',
    who='residential contractors!', sub='Your license could qualify a growing company while you oversee the work.', size=46)
add(27,'7:00 PM','pbranded','q-success-fee','1763729805496-b5dbf7f00c79',
    "The $2,999 success fee only comes up when a company and a license holder sign an agreement. The company pays it. No signature, no fee.", ' #ContractorTips',
    kicker='QUESTION WE GET', head='What is the *success fee?*', sub='$2,999, paid by the company, only after an agreement is signed.', pos='center 40%')
# Mon Dec 28
add(28,'9:00 AM','pbranded','b-qualifier-left','1672748341520-6a839e6c05bb',
    "If your qualifier is moving on, don't sit and wait. Join Match My GC and see which verified license holders match with your company.", ' #ContractorLicense',
    kicker='FOR CONSTRUCTION COMPANIES', head='Your qualifier *is leaving?*', sub="Don't wait on a replacement. See who you match with.", pos='center 30%')
add(28,'12:00 PM','pfun','f-zero-rain','1769411972457-e89bb3350ac6',
    "The forecast said 0% chance of rain. The trench would like a word.", ' #FloridaWeather',
    kicker='FLORIDA FORECAST', head='0% chance of rain. The trench disagrees.', sub='Every Florida job site, every week.')
add(28,'5:00 PM','paudience','a-mechanical','1698479603408-1a66a6d9e80f',
    "Mechanical contractors, companies are looking for a license holder like you to oversee their work. See who you match with.", ' #MechanicalContractor',
    who='mechanical contractors!', sub='Companies are looking for a license holder like you to oversee their work.', size=46)
add(28,'7:00 PM','pbranded','q-first-match','1745847768380-2caeadbb3b71',
    "No. You talk with your match first. An agreement gets signed only when it's the right fit for both sides.", ' #ContractorTips',
    kicker='QUESTION WE GET', head='Do I have to sign with *my first match?*', sub="No. You sign only when it's the right fit for both sides.", size=36)
# Tue Dec 29
add(29,'9:00 AM','pbranded','b-talk-first','1608303588026-884930af2559',
    "A good match starts with a real conversation. Get to know each other, then sign when it works for both of you.", ' #ConstructionBusiness',
    kicker='HOW IT WORKS', head='Talk first. *Sign when it fits.*', sub='Get to know your match before anyone signs anything.')
add(29,'12:00 PM','pfun','f-can-you-just','1563166423-482a8c14b2d6',
    "Every job site has heard it. \"Can you just...\" is never as small as it sounds.", ' #ConstructionHumor',
    kicker='SAID ON EVERY JOB', head='"Can you just..." is never a small job.', sub='Famous last words on every site.')
add(29,'5:00 PM','paudience','a-office','1781268034959-8706486c22a4',
    "Office managers, if the boss asked you to find a qualifier, this is where verified license holders are. Join for $97 and see who matches.", ' #OfficeManager',
    who='office managers!', sub='Boss asked you to find a qualifier? Verified license holders are on Match My GC.', size=50)
add(29,'7:00 PM','pbranded','q-what-do','1768926968986-a88590ce5025',
    "A qualifier is responsible for overseeing the work done under their license. That's why we only make matches where the license holder actually oversees the work.", ' #ContractorTips',
    kicker='QUESTION WE GET', head='What does a qualifier *actually do?*', sub='Oversees the work done under their license. That part is not optional.', size=38)
# Wed Dec 30
add(30,'9:00 AM','pbranded','b-year-end','1662309376159-b95fb193d96b',
    "Two days left in 2026. If your company still needs a qualifier for next year, start looking now and see who you match with.", ' #NewYear',
    kicker='YEAR END CHECK', head='Got your qualifier *for 2027?*', sub='Two days left in 2026. See who you match with.')
add(30,'12:00 PM','pfun','f-inspector','1614127938540-a1139bee1841',
    "The inspector is here early. Nobody panic. Look busy. Actually, just be busy.", ' #ConstructionHumor',
    kicker='JOB SITE ALERT', head='The inspector showed up early. Act natural.', sub='Everybody suddenly loves their hard hat.')
add(30,'5:00 PM','paudience','a-sheet-metal','1564182842834-681b7be6de4b',
    "Sheet metal contractors, your license is worth more than one company's work. Match with a company that needs you to oversee its jobs.", ' #SheetMetal',
    who='sheet metal contractors!', sub='Match with a company that needs a license holder to oversee its work.', size=44)
add(30,'7:00 PM','pbranded','q-company-license','1758518730327-98070967caab',
    "Companies don't need a license to join. That's the point. License holders do, and we verify every one.", ' #Verified',
    kicker='QUESTION WE GET', head='Do companies need a *license to join?*', sub="No. License holders do, and we verify every license.", size=38)
# Thu Dec 31
add(31,'9:00 AM','pbranded','b-new-year','1777799034756-b07fdb93a5cf',
    "New year, new match. Start 2027 with the right license holder or the right company. See who you match with.", ' #HappyNewYear',
    kicker='HAPPY NEW YEAR', head='New year. *New match.*', sub='Start 2027 with the right license holder or the right company.')
add(31,'12:00 PM','pfun','f-resolution','1703934915711-439a6d16a1f3',
    "Our 2027 resolution: measure twice, cut once. Okay, maybe measure a third time. Happy New Year's Eve!", ' #NewYearsEve',
    kicker='2027 RESOLUTION', head='Measure twice, cut once. Okay, three times.', sub="Happy New Year's Eve from Match My GC.")
add(31,'5:00 PM','paudience','a-pm','1694521787799-ad4ad241cb39',
    "Project managers with a license, a company may need exactly what you have. Oversee the work and qualify the company, the legal way.", ' #ProjectManager',
    who='licensed project managers!', sub='A company may need exactly what you have. Oversee the work, the legal way.', size=44)
add(31,'7:00 PM','pbranded','q-after-join','1553877522-43269d4ea984',
    "Once you join, we verify your identity and any licenses. Then you can see who you match with. That's it. Happy New Year!", ' #HappyNewYear',
    kicker='QUESTION WE GET', head='What happens *after I join?*', sub='We verify identity and licenses, then you see who you match with.')
pathlib.Path('batch-dec27.json').write_text(json.dumps(P, indent=1)); print(len(P))
