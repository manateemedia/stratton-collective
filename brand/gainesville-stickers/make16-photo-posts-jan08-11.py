# Stratton Collective drafts (Dec 31, 2026 refill run): Jan 8 to 11, 2027. Real Unsplash photos on every post.
# Reuses the looks from make15 (photo-on-top navy card, full-photo "HEY, TOWN!" city look). Run from /home/claude/gnv.
import runpy, pathlib, json
g = runpy.run_path(str(pathlib.Path(__file__).with_name('make15-photo-posts-jan04-10.py')))
card, city, BLOCK, tags, R = g['card'], g['city'], g['BLOCK'], g['tags'], g['R']
POSTS = [
 ('sc-brand-flu', '01/08/2027', '08:00 AM', card('1688383454444-f150afc0bc9b', 'FLU SEASON', 'Home sick?', 'Stay on the couch.', 'We come to your door, or meet you online.', 'center 45%'),
  "Home with the flu and the paperwork can't wait? Stay on the couch. We'll come to you, or meet you online." + BLOCK),
 ('sc-city-gainesville', '01/08/2027', '08:00 PM', city('1671481934809-d4935df4113f', 'Gainesville', "HOME BASE.<br>WE'RE ALREADY HERE.", 'same day, at your place or online', 'Alachua County', 'center 75%', size=58),
  "Gainesville, this is home base. We're a mobile notary for Gainesville and all of Alachua County, and we'll come to you." + BLOCK + tags('Gainesville', 'Alachua County')),
 ('sc-brand-firsttime', '01/09/2027', '08:00 AM', card('1521791055366-0d553872125f', 'HOW IT WORKS', 'First time needing', 'a notary?', 'Bring a photo ID. Wait to sign until we get there.', 'center 40%'),
  "First time needing a notary? Easy. Bring a photo ID and don't sign until we're there. We handle the rest." + BLOCK),
 ('sc-city-palatka', '01/09/2027', '08:00 PM', city('1529872912779-3f61a3fdb932', 'Palatka', "WE'LL TAKE 20<br>STRAIGHT OVER.", 'mobile notary at your front door', 'Putnam County'),
  "Palatka, we'll take State Road 20 straight over. We're a mobile notary for Palatka and Putnam County, and we'll come to you." + BLOCK + tags('Palatka', 'Putnam County')),
 ('sc-brand-google', '01/10/2027', '08:00 AM', card('1573496782432-8690d8148c46', '5.0 ON GOOGLE', 'Rated 5.0 on Google.', 'Thank you, neighbors.', 'Read what our clients say, then book yours.', 'center 30%'),
  "We're rated 5.0 on Google, and we owe that to our clients. Thank you for every kind word." + BLOCK),
 ('sc-city-citra', '01/10/2027', '08:00 PM', city('1451885140977-ed62a6b8744e', 'Citra', 'THE PINEAPPLE ORANGE<br>STARTED HERE.', 'mobile notary, we come to you', 'Marion County'),
  "Citra, the pineapple orange got its start right here. We're a mobile notary for Citra and Marion County, and we'll come to you." + BLOCK + tags('Citra', 'Marion County')),
 ('sc-brand-office', '01/11/2027', '08:00 AM', card('1752650735608-6895f65de119', 'FOR LOCAL BUSINESSES', 'Paperwork at the office?', "We'll stop by.", 'Same day at your office, 7 days a week.'),
  "Paperwork piling up at the office? We'll stop by, so your team doesn't have to leave." + BLOCK),
 ('sc-fun-monday', '01/11/2027', '12:00 PM', card('1566699270403-3f7e3f340664', 'MONDAY', "The paperwork didn't", 'do itself this weekend.', "We can't file it. We can notarize it."),
  "The paperwork didn't do itself over the weekend. Rude. We can help with the notary part, though." + BLOCK),
 ('sc-city-branford', '01/11/2027', '08:00 PM', city('1596402089658-3225685889c5', 'Branford', 'WHERE THE RIVERS<br>MEET.', 'same day, at your place or online', 'Suwannee County'),
  "Branford, the Santa Fe meets the Suwannee near you. We're a mobile notary for Branford and Suwannee County, and we'll make the drive." + BLOCK + tags('Branford', 'Suwannee County')),
]
for k, d, t, h, c in POSTS:
    for bad in ('—', '–', 'http', 'strattoncollective.org/'): assert bad not in c, (k, bad)
    assert c.count('352-443-6272') == 1 and 'tap Contact Us' in c
css = (R/'posts.html').read_text().split('<style>')[1].split('body{')[0]
(R/'posts16.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0}}.g{{display:flex;flex-wrap:wrap;gap:24px;padding:24px;background:#d9d9d9;width:1920px}}.s{{width:600px;height:600px}}</style><div class="g">' + ''.join(f'<div class="s" data-k="{k}">{h}</div>' for k,d,t,h,c in POSTS) + '</div>')
pathlib.Path(__file__).with_name('captions16.json').write_text(json.dumps([dict(key=k, date=d, time=t, caption=c) for k,d,t,h,c in POSTS], indent=1)); print(len(POSTS))
