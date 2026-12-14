import runpy, pathlib, html
g = runpy.run_path('make4.py'); R = pathlib.Path('/home/claude/gnv')
T, lg, P = g['T'], g['lg'], g['P']; NAVY, MIST, PS, CAS = g['NAVY'], g['MIST'], g['PS'], g['CAS']
# Google reviews read from the live Google Maps listing on Dec 13, 2026 (132 reviews, 5.0). Quoted word for word.
REV = [
 ('pam','Pam T.',"What really stood out was the warm and personable service — I never once felt rushed, and every detail was explained thoroughly. It truly felt like I was in the hands of someone who values their clients and takes great pride in their work."),
 # Sharon B.'s review is NOT to be posted (Nicolette, Dec 13).
 ('nathan','Nathan S.',"Nicolette was amazing. She was able to clearly explain my role in the notary process. The process was easy, thorough, and her follow up with my finalized documentation was quick and easy to access. She was patient and spent the time to answer any questions I had."),
 ('sr','S. R.',"The notary process was quick and easy. Very little wait time. Nicolette was very kind and professional. She had everything prepared and gave me time to review the documents before signing. Thank you for making this swift and painless for me!"),
 ('jeremy','Jeremy A.',"The experience was quick and easy. Everything was in order, and executed in a timely manner. My notary was also very polite and professional. I’d recommend their services to anyone in need of their expertise."),
 ('agustin','Agustin Q.',"Nicolette is very welcoming and professional in regards to her services. She's very open in explaining the entire process and the expectations. It was nice meeting her and finalizing my documentation on-time."),
 ('katie','Katie W.',"Nicolette was so kind and positive while she helped me through the legal documents. I hope when I have a similar need, Nicolette is available. She was a pleasure to work with."),
 ('brent','Brent C.',"This online notary service is exceptional, and I highly recommend their services. You’ll be treated with the upmost respect and professionalism. The next time I need a notary, this is the first resource I will use."),
]
def card(q, who):
    size = 26 if len(q) < 190 else 24.5 if len(q) < 225 else 23 if len(q) < 250 else 22
    return f'<div style="{P}background:{MIST}">' + T(40,40,520,'★★★★★',PS,34,'#e3be6a',extra='letter-spacing:6px') + T(40,88,520,'5 stars on Google',PS,19,NAVY,extra='font-weight:700') + f'<div style="position:absolute;left:48px;top:122px;width:504px;height:290px;display:flex;align-items:center;justify-content:center;text-align:center;font-family:{CAS};font-size:{size}px;line-height:1.4;color:{NAVY}">“{html.escape(q)}”</div>' + T(40,420,520,f'{who}, Google review',PS,19,'#5d6275',extra='font-weight:600') + lg(262,450,76) + f'<div style="position:absolute;left:0;top:528px;width:600px;height:72px;background:{NAVY}"></div>' + T(0,552,600,'strattoncollective.org &nbsp;·&nbsp; (352) 443-6272',PS,19,'#fff',extra='font-weight:600') + '</div>'
css = (R/'posts.html').read_text().split('<style>')[1].split('body{')[0]
h = f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0}}.g{{display:flex;flex-wrap:wrap;gap:24px;padding:24px;background:#d9d9d9;width:2520px}}.s{{width:600px;height:600px}}</style><div class="g">' + ''.join(f'<div class="s" data-k="review-{k}">{card(q,w)}</div>' for k,w,q in REV) + '</div>'
(R/'posts5.html').write_text(h)
