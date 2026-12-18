# Captions for make11 drafts (Stratton Collective, Dec 17 refill run). Writes captions11.json next to the PNGs.
# Times are typed into the composer as Central time. 10 AM (enterprise) and 4 PM (photo) are PROPOSED slots for the new 4th and 5th daily posts.
import json, pathlib, sys
BLOCK = '\n\nBook a notary now: tap Stratton Collective above, then tap Contact Us to book on our website.\n\n352-443-6272\ninfo@strattoncollective.org'  # Dec 17: Meta allows 8 links a month on this page, so no web address in captions; {link} unused
def tags(town, county): t = town.replace(' ', ''); return f'\n\n#{t}Notary #{t}FL #{county.replace(" ", "")} #MobileNotary'
C = [
 # 12 PM fun
 ('2026-12-27','12:00 PM','fun-leftovers','leftovers',"The leftovers are almost gone. The paperwork is still on the counter. We can help with one of those."),
 ('2026-12-28','12:00 PM','fun-resolution','resolution',"Most resolutions last until February. This one takes about ten minutes."),
 ('2026-12-29','12:00 PM','fun-ooo','ooo',"Half the office is out until January. We're still here, 6am to 10pm."),
 ('2026-12-30','12:00 PM','fun-closeout','closeout',"One more day left in 2026. Let's not carry that envelope into 2027."),
 ('2026-12-31','12:00 PM','fun-countdown','countdown',"Ring in 2027 with nothing left to sign. Happy New Year's Eve from all of us."),
 # 8 PM city (town name first, hashtags last)
 ('2026-12-27','8:00 PM','city-fortwhite','hey/fortwhite',"Fort White, the Ichetucknee will still be there in the summer. Your paperwork can be done today.", ('Fort White','Columbia County')),
 ('2026-12-28','8:00 PM','city-keystone','hey/keystone',"Keystone Heights, stay by the lake. We'll drive over with the stamp.", ('Keystone Heights','Clay County')),
 ('2026-12-29','8:00 PM','city-trenton','hey/trenton',"Trenton, no need to drive into Gainesville for a notary. We'll come out to you.", ('Trenton','Gilchrist County')),
 ('2026-12-30','8:00 PM','city-bronson','hey/bronson',"Bronson, you've got the county seat. We've got the notary seal. Let's meet.", ('Bronson','Levy County')),
 ('2026-12-31','8:00 PM','city-mcintosh','hey/mcintosh',"McIntosh, stay in your rocking chair. We'll bring the paperwork up to the porch.", ('McIntosh','Marion County')),
 # NEW 4th daily: real photo (4 PM proposed)
 ('2026-12-22','4:00 PM','photo-kitchen','kitchentable',"Your paperwork and a notary, right at your own kitchen table. You don't even have to find your shoes."),
 ('2026-12-23','4:00 PM','photo-bedrooms','hospitalbed',"When someone can't leave the hospital, the paperwork still has to get done. We come to the room."),
 ('2026-12-24','4:00 PM','photo-couch','couch',"Online notary by video, from your couch, starting at $50. Blanket stays on."),
 ('2026-12-25','4:00 PM','photo-merry','merry',"Merry Christmas from all of us at Stratton Collective. Thank you for trusting us with the important stuff this year."),
 ('2026-12-26','4:00 PM','photo-deed','deed',"Signing a deed? Your signature needs a notary. We'll meet you at home or online."),
 ('2026-12-27','4:00 PM','photo-passport','passport',"Flying with the kids and only one parent? Get the consent letter notarized before you head to the airport."),
 ('2026-12-28','4:00 PM','photo-carkeys','carkeys',"Bought a car out of state? Florida wants a VIN verification. We'll come look at it where it's parked."),
 ('2026-12-29','4:00 PM','photo-parents','parents',"Helping Mom or Dad with a power of attorney? Florida needs two witnesses and a notary. We bring both witnesses."),
 ('2026-12-30','4:00 PM','photo-office','office',"Stay at your desk. We'll bring the stamp to your office and you can get back to your day."),
 ('2026-12-31','4:00 PM','photo-newyear','2027',"Start 2027 with everything signed and stamped. We're open 6am to 10pm, mobile and online."),
 # NEW 5th daily: enterprise (10 AM proposed)
 ('2026-12-22','10:00 AM','biz-law','biz/law',"Law firms, send us the documents and the client's contact info. We handle the scheduling and the notarization, online or in person."),
 ('2026-12-23','10:00 AM','biz-title','biz/title',"Title companies, we notarize deeds and affidavits for signers who can't make it to your office. Loan packages are quoted separately."),
 ('2026-12-24','10:00 AM','biz-dealers','biz/dealers',"Car dealerships, out of state titles slow everyone down. We do the VIN verification and notarize the title paperwork."),
 ('2026-12-25','10:00 AM','biz-care','biz/care',"Hospitals and senior living communities, we come to the bedside for residents who need a power of attorney or advance directive notarized."),
 ('2026-12-26','10:00 AM','biz-construction','biz/construction',"Construction companies, notices of commencement and lien releases can be notarized on site or online. Ask about our business rate."),
 ('2026-12-27','10:00 AM','biz-property','biz/property',"Property managers, owners out of state? They can sign and get notarized online in minutes."),
 ('2026-12-28','10:00 AM','biz-banks','biz/banks',"Banks and credit unions, when a member needs a notary you don't have on staff that day, send them to us."),
 ('2026-12-29','10:00 AM','biz-insurance','biz/insurance',"Insurance agencies, sworn proofs of loss and claim affidavits can be notarized online. Your policyholders never leave home."),
 ('2026-12-30','10:00 AM','biz-lenders','biz/lenders',"Mortgage lenders, your borrowers can sign at home or online. Loan signings are quoted separately."),
 ('2026-12-31','10:00 AM','biz-hr','biz/hr',"Staffing and HR teams, remote hires can get their sworn statements and affidavits notarized online. Business rate is $35 a session at 10 or more a week."),
]
out = []
for row in C:
    d, t, img, link, cap = row[:5]
    full = cap + BLOCK.format(link=link) + (tags(*row[5]) if len(row) > 5 else '')
    for bad in ('—', '–'): assert bad not in full, (img, bad)
    out.append(dict(date=d, time=t, image=f'sc-{img}.png', link=link, caption=full))
out.sort(key=lambda r: (r['date'], r['time']))
pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'captions11.json').write_text(json.dumps(out, indent=1)); print(len(out))
