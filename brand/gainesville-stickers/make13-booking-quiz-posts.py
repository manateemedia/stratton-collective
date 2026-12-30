# Stratton Collective drafts (Dec 29, 2026): booking quiz posts with real screenshots of the quiz.
# Screenshots: /home/claude/gnv/quiz/s*.png, taken from the site's own /quiz page on a phone-size screen (390 x 844 at 3x).
# Run from /home/claude/gnv (make4.py + fonts there). Writes posts13.html + captions13.json; render with render13.py.
import runpy, pathlib, json
g = runpy.run_path('make4.py'); R = pathlib.Path('/home/claude/gnv'); Q = R / 'quiz'
T, P = g['T'], g['P']; NAVY, SEAL, BRASS = g['NAVY'], g['SEAL'], g['BRASS']; PS, CAS = g['PS'], g['CAS']
GOLD = '#e3be6a'

def phone(shot, x=334, y=22, w=224, top=0, units=844):
    # simple phone frame; screen keeps the 390:844 ratio, image anchored at its top
    h = int(w * units / 390)  # show the top part of the screen only, so the whole phone fits above the footer
    return (f'<div style="position:absolute;left:{x-10}px;top:{y-10}px;width:{w+20}px;height:{h+20}px;border-radius:44px;background:#0d1130;'
            f'box-shadow:0 24px 50px rgba(0,0,0,.45),0 0 0 2px #39406e inset"></div>'
            f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:34px;overflow:hidden;'
            f'background:url(file://{Q}/{shot}.png) center top/100% auto no-repeat #f5f6fa"></div>'
            '')

def post(shot, kicker, l1, l2, sub, top=0, size=40):
    return (f'<div style="{P}background:radial-gradient(circle at 80% 20%,#2c3678,{NAVY} 60%)">'
            + phone(shot, top=top) +
            f'<div style="position:absolute;left:34px;top:36px;width:92px;height:92px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.3)"><img src="{g["logo"]}" style="width:78px"></div>'
            f'<div style="position:absolute;left:36px;top:150px;width:252px;height:370px;display:flex;flex-direction:column;justify-content:center;gap:14px">'
            f'<div style="font:800 13px/1.3 {PS};letter-spacing:.2em;color:{GOLD}">{kicker}</div>'
            f'<div style="font:400 {size}px/1.1 {CAS};color:#fff">{l1}<br><span style="color:{GOLD}">{l2}</span></div>'
            f'<div style="font:500 18px/1.38 {PS};color:#dfe3f0">{sub}</div></div>'
            f'<div style="position:absolute;left:0;top:528px;width:600px;height:72px;background:#fff"></div>'
            + T(0,552,600,'strattoncollective.org &nbsp;·&nbsp; (352) 443-6272',PS,19,NAVY,extra='font-weight:700') + '</div>')

BLOCK = '\n\nBook a notary now: tap Stratton Collective above, then tap Contact Us to book on our website.\n\n352-443-6272\ninfo@strattoncollective.org'
POSTS = [
 ('quiz-2min', 's1', 'BOOKING MADE EASY', 'Book a notary', 'in 2 minutes.', 'No phone tag. No forms. Just tap your answers.', 0, 40,
  "Booking a notary shouldn't take longer than the signing. Tap a few answers on our website and you're booked in about 2 minutes."),
 ('quiz-tap', 's4', 'TAP, TAP, BOOKED', 'Tap what you need.', "We'll handle the rest.", 'Power of attorney, deed, vehicle title and more, all in a few taps.', 0, 36,
  "Not sure what to call your paperwork? Just tap what you've got and we'll take it from there. Booking takes about 2 minutes."),
 ('quiz-when', 's2', 'YOUR SCHEDULE', 'Today? Next week?', 'You pick.', 'Same-day visits, 6 AM to 10 PM. Or sign online by video.', 0, 36,
  "Need it today? Planning for next week? Tell us when, pick a time that works, and we'll be there. Or skip the drive and sign online by video."),
]
posts, caps = {}, {}
for k, shot, kick, l1, l2, sub, top, size, cap in POSTS:
    posts[k] = post(shot, kick, l1, l2, sub, top, size)
    caps[k] = cap + BLOCK
css = (R/'posts.html').read_text().split('<style>')[1].split('body{')[0]
(R/'posts13.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0}}.g{{display:flex;flex-wrap:wrap;gap:24px;padding:24px;background:#d9d9d9;width:1296px}}.s{{width:600px;height:600px}}</style><div class="g">' + ''.join(f'<div class="s" data-k="{k}">{v}</div>' for k,v in posts.items()) + '</div>')
(R/'captions13.json').write_text(json.dumps(caps, indent=1)); print(len(posts))
