# Match My GC drafts for Dec 19 to Dec 26, 2026 (3 a day: 9 AM branded, 12 PM fun, 5 PM audience).
import json, pathlib
DG, LIME, YEL, W = '#075143', '#cdd64b', '#ecdd50', '#ffffff'
S = f'fill="none" stroke-linecap="round" stroke-linejoin="round"'
# --- branded line drawings (on dark green, 520 x 240) ---
blueprint = (f'<g {S} stroke="{LIME}" stroke-width="3" opacity=".9"><rect x="40" y="30" width="250" height="180" rx="6"/>'
             f'<path d="M40 100H190V30M190 100V210M110 100V210M250 160H290"/><path d="M60 120h30M60 140h30" stroke="{W}" opacity=".6"/></g>'
             f'<g {S} stroke="{W}" stroke-width="4"><path d="M330 200l120-120 22 22-120 120-30 8z"/><path d="M440 90l22 22"/></g>'
             f'<g {S} stroke="{YEL}" stroke-width="3"><circle cx="420" cy="60" r="18"/><path d="M420 30v-8M420 98v-8M390 60h-8M458 60h-8"/></g>')
two_circles = (f'<g {S} stroke-width="6"><circle cx="210" cy="120" r="78" stroke="{LIME}"/><circle cx="310" cy="120" r="78" stroke="{YEL}"/></g>'
               f'<g {S} stroke="{W}" stroke-width="4"><path d="M170 120h40M190 100l20 20-20 20"/><path d="M350 120h-40M330 100l-20 20 20 20"/></g>')
price_tag = (f'<g {S} stroke="{LIME}" stroke-width="5"><path d="M150 60h150l80 60-80 60H150z"/><circle cx="185" cy="120" r="12"/></g>'
             f'<text x="285" y="137" text-anchor="middle" font-family="P" font-weight="800" font-size="46" fill="{YEL}">$97</text>'
             f'<g {S} stroke="{W}" stroke-width="3" opacity=".7"><path d="M60 190h400"/></g>')
signature = (f'<g {S} stroke="{LIME}" stroke-width="4"><rect x="120" y="20" width="230" height="200" rx="8"/><path d="M150 60h170M150 90h170M150 120h120" opacity=".6"/></g>'
             f'<path d="M150 180c20-30 30 10 45-10s20-25 30 0 25-5 40-15" {S} stroke="{YEL}" stroke-width="4"/>'
             f'<g {S} stroke="{W}" stroke-width="4"><path d="M380 190l70-70 16 16-70 70-22 6z"/></g>')
hardhat_check = (f'<g {S} stroke="{YEL}" stroke-width="5"><path d="M180 160a80 80 0 0 1 160 0"/><path d="M160 160h200v18H160z"/><path d="M260 80v-14M230 90l-4-14M290 90l4-14"/></g>'
                 f'<g {S} stroke="{LIME}" stroke-width="6"><circle cx="400" cy="70" r="34"/><path d="M384 70l12 12 22-24"/></g>')
license_card = (f'<g {S} stroke="{LIME}" stroke-width="4"><rect x="130" y="40" width="260" height="160" rx="14"/><circle cx="190" cy="110" r="30"/><path d="M160 160c10-22 50-22 60 0"/></g>'
                f'<g {S} stroke="{W}" stroke-width="4" opacity=".75"><path d="M250 90h110M250 120h110M250 150h70"/></g>'
                f'<g {S} stroke="{YEL}" stroke-width="5"><path d="M370 210l30 0M385 195v30"/></g>')
phone = (f'<g {S} stroke="{LIME}" stroke-width="5"><rect x="200" y="20" width="120" height="200" rx="18"/><path d="M245 200h30"/></g>'
         f'<g {S} stroke="{YEL}" stroke-width="4"><path d="M350 70a40 40 0 0 1 0 60M372 50a70 70 0 0 1 0 100"/><path d="M170 70a40 40 0 0 0 0 60M148 50a70 70 0 0 0 0 100"/></g>')
shield = (f'<g {S} stroke="{LIME}" stroke-width="6"><path d="M260 20l90 34v60c0 56-40 92-90 112-50-20-90-56-90-112V54z"/></g>'
          f'<g {S} stroke="{YEL}" stroke-width="6"><path d="M222 122l26 26 50-54"/></g>')
# --- fun drawings (dark green on lime, 260 x 190) ---
coffee = (f'<g {S} stroke="{DG}" stroke-width="6"><path d="M70 70h100v70a30 30 0 0 1-30 30h-40a30 30 0 0 1-30-30z" fill="#fff"/><path d="M170 90h14a20 20 0 0 1 0 40h-14"/>'
          f'<path d="M100 20c-10 12 10 20 0 34M135 20c-10 12 10 20 0 34"/></g><path d="M80 150h80v8H80z" fill="{DG}" opacity=".15"/>')
rain = (f'<g {S} stroke="{DG}" stroke-width="6"><path d="M70 100a30 30 0 0 1 10-58 44 44 0 0 1 84 6 26 26 0 0 1 6 52z" fill="#fff"/>'
        f'<path d="M90 128l-8 20M130 128l-8 20M170 128l-8 20" /></g><text x="200" y="40" font-family="P" font-weight="800" font-size="30" fill="{DG}">0%</text>')
bubble = (f'<g {S} stroke="{DG}" stroke-width="6"><path d="M40 30h180a16 16 0 0 1 16 16v70a16 16 0 0 1-16 16H110l-40 34v-34H40a16 16 0 0 1-16-16V46a16 16 0 0 1 16-16z" fill="#fff"/></g>'
          f'<text x="130" y="96" text-anchor="middle" font-family="P" font-weight="800" font-size="40" fill="{DG}">just...</text>')
clipboard = (f'<g {S} stroke="{DG}" stroke-width="6"><rect x="80" y="26" width="110" height="150" rx="12" fill="#fff"/><path d="M110 26v-8h50v8"/>'
             f'<path d="M104 70l10 10 18-20M104 110l10 10 18-20M104 150h0"/><path d="M146 74h24M146 114h24"/></g>'
             f'<g {S} stroke="{DG}" stroke-width="5"><circle cx="214" cy="40" r="22" fill="#fff"/><path d="M214 28v12l8 6"/></g>')
gift_hat = (f'<g {S} stroke="{DG}" stroke-width="6"><rect x="70" y="80" width="120" height="90" rx="6" fill="#fff"/><path d="M130 80v90M70 112h120"/>'
            f'<path d="M86 72a44 44 0 0 1 88 0" fill="{YEL}"/><path d="M76 72h108"/></g>')
tape = (f'<g {S} stroke="{DG}" stroke-width="6"><rect x="40" y="50" width="110" height="100" rx="20" fill="{YEL}"/><circle cx="95" cy="100" r="22" fill="#fff"/>'
        f'<path d="M150 120h80v20h-80"/><path d="M170 120v8M190 120v12M210 120v8"/></g>'
        f'<text x="200" y="70" font-family="P" font-weight="800" font-size="26" fill="{DG}">2027</text>')
calendar = (f'<g {S} stroke="{DG}" stroke-width="6"><rect x="60" y="34" width="140" height="130" rx="12" fill="#fff"/><path d="M60 70h140M95 22v24M165 22v24"/></g>'
            f'<text x="130" y="140" text-anchor="middle" font-family="P" font-weight="800" font-size="50" fill="{DG}">FRI</text>')
truck_hat = (f'<g {S} stroke="{DG}" stroke-width="6"><path d="M30 130V80h110v50M140 96h50l30 34v0H140" fill="#fff"/><path d="M30 130h190"/>'
             f'<circle cx="70" cy="140" r="16" fill="{YEL}"/><circle cx="180" cy="140" r="16" fill="{YEL}"/></g>'
             f'<g {S} stroke="{DG}" stroke-width="5"><path d="M60 80a24 24 0 0 1 48 0M54 80h60"/></g>')
# --- audience drawings (on dark green, 280 x 230) ---
def big(path, extra=''): return f'<g {S} stroke="{LIME}" stroke-width="7" opacity=".95">{path}</g>{extra}'
hvac = big('<rect x="50" y="40" width="180" height="150" rx="14"/><circle cx="140" cy="115" r="50"/><path d="M140 65v100M90 115h100M105 80l70 70M175 80l-70 70"/>')
pool = big('<path d="M30 150q25-20 50 0t50 0 50 0 50 0 50 0"/><path d="M30 190q25-20 50 0t50 0 50 0 50 0 50 0"/><path d="M90 140V40a24 24 0 0 1 48 0M170 140V40a24 24 0 0 1 48 0M90 70h80M90 105h80"/>')
remodel = big('<path d="M40 110l100-80 100 80"/><path d="M65 95v100h150V95"/><path d="M120 195v-55h40v55"/>', f'<g {S} stroke="{YEL}" stroke-width="7"><path d="M190 40l40 40M210 40l-20 20 40 40 20-20z"/></g>')
solar = big('<path d="M40 190l40-90h160l-40 90z"/><path d="M60 145h160M120 100l-20 90M180 100l-20 90"/>', f'<g {S} stroke="{YEL}" stroke-width="7"><circle cx="220" cy="45" r="22"/><path d="M220 8v10M220 72v10M183 45h10M247 45h10"/></g>')
retired = big('<path d="M80 120a60 60 0 0 1 120 0"/><path d="M60 120h160v20H60z"/><path d="M140 60V44"/>', f'<g {S} stroke="{YEL}" stroke-width="7"><path d="M100 190h80M120 160h40M140 140v50"/></g>')
newco = big('<rect x="60" y="70" width="160" height="120" rx="6"/><path d="M60 110h160M100 70V40h80v30M140 110v40"/>', f'<g {S} stroke="{YEL}" stroke-width="7"><path d="M230 30v40M210 50h40"/></g>')
utility = big('<path d="M30 80h220"/><path d="M60 80v40h160v-40"/><path d="M60 160h160M60 160v30M220 160v30"/><circle cx="140" cy="175" r="14"/>', f'<g {S} stroke="{YEL}" stroke-width="7"><path d="M200 20l-30 50h30l-20 40"/></g>')
building = big('<rect x="70" y="30" width="140" height="170"/><path d="M100 60h20M160 60h20M100 95h20M160 95h20M100 130h20M160 130h20M125 200v-40h30v40"/>', f'<g {S} stroke="{YEL}" stroke-width="7"><path d="M40 200h200"/></g>')

BASE = '#MatchMyGC #ConstructionQualifier #ContractorLicense #LicensedContractor #GeneralContractor #ConstructionBusiness #ConstructionCompany #Qualifier #LicenseHolder #Construction #ConstructionLife #BuildingContractor #ContractorsOfInstagram #SmallBusiness #Subcontractor #ConstructionIndustry #Builders #CombatUnlicensedContracting'
END = '\n\nSee who you match with at matchmygc.com\n\nMatch My GC\nmatchmygc.com\ninfo@matchmygc.com\n(352) 580-5326\n\n'
P = []
def add(day, time, p, cap, tags=''):
    p['day'], p['time'], p['caption'] = day, time, cap + END + BASE + tags
    P.append(p)

add(19, '9:00 AM', dict(key='b-two-sides', kind='branded', icon=two_circles, kicker='HOW MATCHING WORKS', head='Two sides. *One match.*', sub='Companies tell us what license they need. License holders tell us what they hold. We make the introduction.'),
    "Companies tell us what license they need. License holders tell us what they hold. We take care of the introduction.")
add(19, '12:00 PM', dict(key='f-coffee', kind='fun', icon=coffee, kicker='JOB SITE LIFE', head='The coffee is the real foreman.', sub='Nobody starts until it says so.'),
    "Nobody on the crew starts working until the coffee says so.", ' #ContractorLife #JobSiteLife')
add(19, '5:00 PM', dict(key='a-hvac', kind='audience', icon=hvac, who='HVAC contractors!', sub='Want to take on work your license does not cover? A license holder in that trade can qualify your company.'),
    "Running an HVAC company and want to take on work outside your license? A license holder in that trade can qualify your company, and we'll help you find one.", ' #HVAC #HVACContractor')

add(20, '9:00 AM', dict(key='b-join-97', kind='branded', icon=price_tag, kicker='WHAT IT COSTS', head='One price to join. *$97.*', sub='Same price whether you are a company or a license holder. Then see who you match with.'),
    "Company or license holder, it's the same $97 to join. Then see who you match with.")
add(20, '12:00 PM', dict(key='f-zero-rain', kind='fun', icon=rain, kicker='JOB SITE LIFE', head='Forecast: 0% rain. Job site: <span style="text-decoration:underline;text-decoration-color:#fff;text-decoration-thickness:6px">flooded.</span>', sub='Florida weather has a sense of humor.', size=34),
    "The forecast said zero percent. The job site said otherwise.", ' #ContractorLife #FloridaWeather')
add(20, '5:00 PM', dict(key='a-pool', kind='audience', icon=pool, who='pool contractors!', sub='Licensed pool contractors are in demand. Get verified once and see which companies match with you.'),
    "Hold a pool and spa contractor license? A company may need you as its qualifier, with you overseeing the work.", ' #PoolContractor #PoolBuilder')

add(21, '9:00 AM', dict(key='b-success-fee', kind='branded', icon=signature, kicker='WHEN THE FEE COMES IN', head='The success fee waits for <span style="color:#2d7a4b">a signature.</span>', sub='$2,999, paid by the company, only after a company and a license holder sign an agreement.', size=36, subtop=448),
    "No agreement, no success fee. It only comes up once a company and a license holder sign, and the company pays the $2,999.")
add(21, '12:00 PM', dict(key='f-just', kind='fun', icon=bubble, kicker='FAMOUS LAST WORDS', head='"Can you just..."', sub='Every change order starts here.', size=44, subtop=226),
    "Every change order in history started with the word just.", ' #ContractorLife #ChangeOrder')
add(21, '5:00 PM', dict(key='a-remodelers', kind='audience', icon=remodel, who='remodelers!', sub='Ready for bigger jobs than your license allows? A licensed contractor can qualify your company for them.'),
    "Ready for remodels bigger than your license allows? A licensed contractor can qualify your company for that work, and we'll match you with one.", ' #Remodeling #RemodelingContractor')

add(22, '9:00 AM', dict(key='b-oversees', kind='branded', icon=hardhat_check, kicker='THE RIGHT WAY TO GROW', head='A qualifier who *actually shows up.*', sub='We match companies with license holders who oversee the work. That is what the license is for.'),
    "A qualifier's license comes with real responsibility. We match companies with license holders who actually oversee the work.")
add(22, '12:00 PM', dict(key='f-inspector', kind='fun', icon=clipboard, kicker='JOB SITE LIFE', head='The inspector showed up <span style="text-decoration:underline;text-decoration-color:#fff;text-decoration-thickness:6px">early.</span>', sub='Everybody suddenly found something to sweep.', size=36),
    "Nothing makes a crew start sweeping faster than an inspector who shows up early.", ' #ContractorLife #Inspection')
add(22, '5:00 PM', dict(key='a-solar', kind='audience', icon=solar, who='solar installers!', sub='Growing past what your license covers? A licensed contractor can qualify your company.'),
    "Solar company growing past what your license covers? A licensed contractor can qualify your company for the work, and we'll help you find one who fits.", ' #Solar #SolarInstaller')

add(23, '9:00 AM', dict(key='b-your-license', kind='branded', icon=license_card, kicker='FOR LICENSE HOLDERS', head='Your license can do *more for you.*', sub='Companies need qualifiers with your license. Get verified once and see who you match with.'),
    "Your license could help a company grow, with you overseeing the work. Get verified once and see who matches with you.")
add(23, '12:00 PM', dict(key='f-holiday', kind='fun', icon=gift_hat, kicker='HOLIDAY SEASON', head='Holiday party? Some of us are still on site.', sub='Save us a plate.', size=34, subtop=262),
    "Somebody's at the holiday party. Somebody's still on the job site. Save that second person a plate.", ' #ContractorLife #HolidaySeason')
add(23, '5:00 PM', dict(key='a-retired', kind='audience', icon=retired, who='retired license holders!', sub='Still licensed? Your years on the job could help a company grow, with you overseeing the work.', size=48, subtop=440),
    "Retired but still licensed? Your experience could be exactly what a growing company needs in a qualifier, with you overseeing the work.", ' #RetiredContractor')

add(24, '9:00 AM', dict(key='b-call-us', kind='branded', icon=phone, kicker='QUESTIONS FIRST? FAIR.', head='Not sure where to start? *Call us.*', sub='Call or text (352) 580-5326 and we will walk you through how matching works.'),
    "Not sure if hiring a qualifier fits your company? Call or text us and we'll walk you through it.")
add(24, '12:00 PM', dict(key='f-truck-eve', kind='fun', icon=truck_hat, kicker='CHRISTMAS EVE', head='The truck gets the night off too.', sub='Merry Christmas from Match My GC.', size=36, subtop=226),
    "Merry Christmas Eve from all of us at Match My GC. Even the truck gets the night off.", ' #MerryChristmas #ContractorLife')
add(24, '5:00 PM', dict(key='a-new-companies', kind='audience', icon=newco, who='new construction companies!', sub='Starting out and need a qualifier? We match you with a verified license holder.', size=44, subtop=432),
    "Just starting your construction company and need a qualifier? We match you with a verified license holder who oversees the work.", ' #NewBusiness #StartUp')

add(25, '9:00 AM', dict(key='b-combat', kind='branded', icon=shield, kicker='IT IS ON OUR LOGO', head='Combat *unlicensed contracting.*', sub='Every match keeps the work licensed and the license holder involved.'),
    "It's on our logo for a reason. Every match keeps the work licensed and the license holder involved.")
add(25, '12:00 PM', dict(key='f-tape-2027', kind='fun', icon=tape, kicker='NEW YEAR, SAME TOOLS', head='New year. Same tape measure.', sub='Still bites. Still works.', size=38, subtop=226),
    "A new year is almost here. Your tape measure is not going anywhere.", ' #ContractorLife #NewYear')
add(25, '5:00 PM', dict(key='a-utility', kind='audience', icon=utility, who='underground utility contractors!', sub='Your license can help a company take on new work. See who you match with.', size=40, subtop=420),
    "Hold an underground utility license? A growing company may need you as its qualifier, with you overseeing the work.", ' #UndergroundUtility #SiteWork')

add(26, '9:00 AM', dict(key='b-blueprint', kind='branded', icon=blueprint, kicker='PLANNING NEXT YEAR?', head='Line up your qualifier *before the busy season.*', sub='Join for $97 and see who you match with now, not when the bids are due.', size=36, subtop=448),
    "Planning next year's work? Line up your qualifier now, not the week the bids are due.")
add(26, '12:00 PM', dict(key='f-friday', kind='fun', icon=calendar, kicker='JOB SITE LIFE', head='Permit approved on a Friday at 4:59.', sub='Monday you will be ready.', size=36, subtop=226),
    "Your permit gets approved Friday at 4:59. Of course it does.", ' #ContractorLife #Permits')
add(26, '5:00 PM', dict(key='a-building', kind='audience', icon=building, who='building contractors!', sub='Companies are looking for qualifiers with your license. Get verified and see who you match with.'),
    "Hold a building contractor license? Companies are looking for qualifiers like you, with you overseeing the work.", ' #BuildingContractor')

pathlib.Path('batch-dec19.json').write_text(json.dumps(P, indent=1))
print(len(P))
