import runpy, pathlib
g = runpy.run_path('make4.py'); R = pathlib.Path('/home/claude/gnv')
T, lg, btn, svg, phone = g['T'], g['lg'], g['btn'], g['svg'], g['phone']
NAVY, SEAL, MIST, PS, CAS = g['NAVY'], g['SEAL'], g['MIST'], g['PS'], g['CAS']
W = 'position:relative;width:600px;height:315px;overflow:hidden;'
a = f'<div style="{W}background:#fff"><div style="position:absolute;left:400px;top:0;width:200px;height:315px;background:{MIST}"></div>{lg(430,84,140)}' + T(34,56,360,'Notarized today,',CAS,38,NAVY,'left') + T(34,100,360,'at your door.',CAS,38,NAVY,'left') + T(34,160,340,'Same day mobile notary in Gainesville. Home, office or hospital room.',PS,16,'#3b4055','left','font-weight:500;line-height:1.4') + btn(34,228,'Book a notary',SEAL,'#fff',180) + '</div>'
ph = phone.replace('translate(468,250)','translate(500,160) scale(.68)')
b = f'<div style="{W}background:#fff"><div style="position:absolute;left:400px;top:0;width:200px;height:315px;background:{MIST}"></div>{svg(ph,0,0,600,315)}' + T(34,50,360,'Online notary',CAS,38,NAVY,'left') + T(34,94,360,'in minutes.',CAS,38,SEAL,'left') + T(34,154,340,'From your phone or computer, anywhere in Florida. From $50 per session.',PS,16,'#3b4055','left','font-weight:500;line-height:1.4') + btn(34,228,'Book online',SEAL,'#fff',180) + '</div>'
css = (R/'posts.html').read_text().split('<style>')[1].split('body{')[0]
(R/'wide.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0}}.w{{width:600px;height:315px;margin-bottom:10px}}</style><div class="w" data-k="today">{a}</div><div class="w" data-k="online">{b}</div>')
