# Match My GC, Jan 1 to 3, 2027: 4 a day (9 AM pbranded, 12 PM pfun, 5 PM paudience, 7 PM "question we get"), all real Unsplash photos.
# Drafts from the Dec 21 refill run; schedule only after Nicolette approves.
import json, pathlib
END = '\n\nSee who you match with at matchmygc.com\n\nMatch My GC\nmatchmygc.com\ninfo@matchmygc.com\n(352) 580-5326\n\n'
BASE = ('#MatchMyGC #ConstructionQualifier #ContractorLicense #LicensedContractor #GeneralContractor #ConstructionBusiness #ConstructionCompany '
        '#Qualifier #LicenseHolder #Construction #ConstructionLife #BuildingContractor #ContractorsOfInstagram #SmallBusiness #Subcontractor '
        '#ConstructionIndustry #Builders #CombatUnlicensedContracting')
P = []
def add(day, time, kind, key, photo, cap, tags='', pos='center', **kw):
    P.append(dict(key=key, kind=kind, day=day, time=time, photo=photo, pos=pos, caption=cap + END + BASE + tags, **kw))
# Fri Jan 1
add('2027-01-01','9:00 AM','pbranded','b-license-2027','1742112125635-6f8201c6ee3f',
    "New year, same license. License holders, a growing company may need exactly what you have, with you overseeing the work. Join for $97 and see who you match with.", ' #NewYear',
    kicker='FOR LICENSE HOLDERS', head='Put your license *to work in 2027.*', sub='Oversee the work for a company that needs your license.', pos='center 30%')
add('2027-01-01','12:00 PM','pfun','f-group-chat','1701711520718-e6f2e9c76501',
    "The job site is closed today. The crew group chat is somehow busier than ever. Happy New Year!", ' #HappyNewYear',
    kicker='JANUARY 1', head='The job site is closed. The group chat is not.', sub='Happy New Year from Match My GC.', size=34)
add('2027-01-01','5:00 PM','paudience','a-glazing','1757213576456-21da27afc769',
    "Glass and glazing contractors, a company out there needs a license holder to oversee its work. It could be you. See who you match with.", ' #GlassAndGlazing',
    who='glass and glazing contractors!', sub='A company may need a license holder like you to oversee its work.', size=42)
add('2027-01-01','7:00 PM','pbranded','q-cost','1681505531034-8d67054e07f6',
    "It's $97 to join, and that's the same for companies and license holders. Start the year by seeing who you match with.", ' #ContractorTips',
    kicker='QUESTION WE GET', head='How much does it *cost to join?*', sub='$97, the same for companies and license holders.')
# Sat Jan 2
add('2027-01-02','9:00 AM','pbranded','b-bigger-jobs','1562957982-b1f25317aebd',
    "Want to bid on bigger work this year? A license holder who oversees your jobs, the legal way, could open that door. See who you match with.", ' #ConstructionBusiness',
    kicker='FOR CONSTRUCTION COMPANIES', head='Ready for *bigger jobs?*', sub='Match with a license holder who oversees the work, the legal way.', pos='center 40%')
add('2027-01-02','12:00 PM','pfun','f-pencil','1565359184520-fcff70f99c24',
    "Day two of 2027 and somebody already walked off with the good pencil. Some things never change.", ' #ConstructionHumor',
    kicker='JOB SITE TRUTH', head='Day 2 of 2027. Someone already lost the good pencil.', sub='Every crew, every year.', size=34)
add('2027-01-02','5:00 PM','paudience','a-marine','1719642447655-a27c158c42f6',
    "Marine contractors, docks and seawalls keep Florida busy. A company may need a license holder like you to oversee its jobs. See who you match with.", ' #MarineContractor',
    who='marine contractors!', sub='A company may need a license holder like you to oversee its jobs.', size=48)
add('2027-01-02','7:00 PM','pbranded','q-dbpr-optional','1599420186985-5c3d1a038e84',
    "No, it's optional. If you'd like help with the Florida DBPR application, we offer it as a $499 add on.", ' #DBPR',
    kicker='QUESTION WE GET', head='Do I need the *DBPR add on?*', sub='No. Help with the Florida DBPR application is an optional $499 add on.', size=38)
# Sun Jan 3
add('2027-01-03','9:00 AM','pbranded','b-both-verified','1742112125567-3e8967bad60f',
    "Everyone on Match My GC gets verified. We check identity on both sides and verify every license, so you know who you're talking to.", ' #Verified',
    kicker='HOW IT WORKS', head='Both sides *are verified.*', sub='Identity checked on both sides. Every license verified.', pos='center 30%')
add('2027-01-03','12:00 PM','pfun','f-sunday-pour','1642559720009-f8f3a071ced1',
    "Sunday plan: rest up and do not think about Monday's concrete pour. Okay, maybe think about it a little.", ' #ConstructionHumor',
    kicker='SUNDAY MOOD', head="Not thinking about Monday's pour. At all.", sub='Okay, maybe a little.', size=36)
add('2027-01-03','5:00 PM','paudience','a-demolition','1603655534191-ea4d80072bf6',
    "Demolition contractors, somebody has to take it down before anyone builds. A company may need your license and you overseeing the work.", ' #Demolition',
    who='demolition contractors!', sub='A company may need a license holder like you to oversee its work.', size=46)
add('2027-01-03','7:00 PM','pbranded','q-why-oversee','1652303518379-c0ef1c9fb2b1',
    "Because that's what a qualifier does, and it's the legal way. We only make matches where the license holder actually oversees the work.", ' #CombatUnlicensedContracting',
    kicker='QUESTION WE GET', head='Why does the license holder *oversee the work?*', sub="That's the qualifier's job, and it's the legal way.", size=36)
pathlib.Path('batch-jan01.json').write_text(json.dumps(P, indent=1)); print(len(P))
