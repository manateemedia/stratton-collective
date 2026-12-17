# Stratton Collective drafts for the open 12 PM (fun) and 8 PM (city) slots, Dec 24 to 26, 2026.
import runpy, pathlib
g = runpy.run_path('make7.py'); R = pathlib.Path('/home/claude/gnv')
posts = g['posts']; posts.clear()
T, svg, band, tap, P, city = (g[k] for k in ['T','svg','band','tap','P','city'])
BLUE, DEEP, OR, CREAM, GRN, YEL = (g[k] for k in ['BLUE','DEEP','OR','CREAM','GRN','YEL'])
ALFA, BUN, CAV = g['ALFA'], g['BUN'], g['CAV']
SH = f'text-shadow:4px 4px 0 {DEEP}'
# Dec 24, fun: Santa's list
scroll = (f'<g transform="translate(470,250)"><path d="M-70,-110 H60 V120 H-70 Z" fill="#fff" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/>'
          f'<path d="M-50,-70 H40 M-50,-35 H40 M-50,0 H20 M-50,35 H40 M-50,70 H10" stroke="{DEEP}" stroke-width="6" stroke-linecap="round" opacity=".45"/>'
          f'<path d="M-62,-70 l8,8 14,-16 M-62,-35 l8,8 14,-16" fill="none" stroke="{GRN}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
          f'<rect x="-30" y="84" width="70" height="44" rx="6" fill="{YEL}" stroke="{DEEP}" stroke-width="6"/><circle cx="-12" cy="106" r="8" fill="{DEEP}"/><path d="M4,100 H30 M4,112 H24" stroke="{DEEP}" stroke-width="4"/></g>')
posts['gnv-santa-list'] = ('Fun Gainesville', f'<div style="{P}background:#c8342b">{svg(scroll)}' + T(36,60,380,"SANTA CHECKS",ALFA,32,'#fff','left',SH) + T(36,102,380,'HIS LIST TWICE.',ALFA,32,'#fff','left',SH) + T(36,176,380,'WE CHECK',ALFA,32,YEL,'left',SH) + T(36,218,380,'YOUR ID ONCE.',ALFA,32,YEL,'left',SH) + T(36,330,330,'bring a current photo ID and we take it from there',CAV,32,'#fff','left','line-height:1.1') + tap(36,440) + band(DEEP) + '</div>')
# Dec 25, fun: ugly sweater
sweater = (f'<g transform="translate(470,250)"><path d="M-60,-100 L-110,-70 L-130,40 L-95,48 L-80,-20 L-80,110 H80 V-20 L95,48 L130,40 L110,-70 L60,-100 Q0,-70 -60,-100 Z" fill="{GRN}" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/>'
           f'<path d="M-80,10 H80 M-80,60 H80" stroke="#fff" stroke-width="10" stroke-dasharray="14 10"/><path d="M0,-45 l12,22 -24,0 z M0,-20 l16,28 -32,0 z" fill="{YEL}" stroke="{DEEP}" stroke-width="4"/>'
           f'<circle cx="-40" cy="35" r="7" fill="#c8342b"/><circle cx="40" cy="35" r="7" fill="#c8342b"/><circle cx="0" cy="90" r="7" fill="#c8342b"/></g>')
posts['gnv-ugly-sweater'] = ('Fun Gainesville', f'<div style="{P}background:{CREAM}"><div style="position:absolute;left:0;top:0;width:600px;height:16px;background:{OR}"></div><div style="position:absolute;left:0;top:16px;width:600px;height:10px;background:{BLUE}"></div>{svg(sweater)}' + T(36,76,330,'UGLY',BUN,58,BLUE,'left') + T(36,140,330,'SWEATER?',BUN,48,'#b63a08','left') + T(36,226,300,'STILL GETS NOTARIZED.',BUN,28,BLUE,'left','line-height:1.14') + T(36,330,300,'we have seen worse, we promise',CAV,32,BLUE,'left','line-height:1.1') + tap(36,440,BLUE,'#fff').replace('border:4px solid #fff','border:4px solid '+BLUE) + band(BLUE) + '</div>')
# Dec 26, fun: return day
box = (f'<g transform="translate(470,250)"><path d="M-90,-30 L0,-70 L90,-30 L0,10 Z" fill="#e8c38a" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/><path d="M-90,-30 V80 L0,120 V10 Z" fill="#d9a865" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/><path d="M90,-30 V80 L0,120 V10 Z" fill="#c8924f" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/>'
       f'<rect x="-70" y="10" width="56" height="30" rx="4" fill="#fff" stroke="{DEEP}" stroke-width="4" transform="skewY(24)"/><path d="M60,-110 a30,30 0 1 1 -10,-22" fill="none" stroke="{DEEP}" stroke-width="7" stroke-linecap="round"/><path d="M48,-150 l4,20 -20,0" fill="none" stroke="{DEEP}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>')
posts['gnv-return-day'] = ('Fun Gainesville', f'<div style="{P}background:{BLUE}">{svg(box)}' + T(36,60,340,"RETURNING",ALFA,42,'#fff','left',SH) + T(36,112,340,'GIFTS TODAY?',ALFA,42,'#fff','left',SH) + T(36,196,360,'FINISH THE',ALFA,29,YEL,'left',SH) + T(36,234,360,'PAPERWORK TOO.',ALFA,29,YEL,'left',SH) + T(36,322,300,'the thing you put off since November',CAV,34,'#ffe9a8','left','line-height:1.1') + tap(36,440) + band(DEEP) + '</div>')
# Cities
spring = (f'<g transform="translate(492,330) scale(.72)"><ellipse cx="0" cy="40" rx="130" ry="46" fill="#5fd3e8" stroke="{DEEP}" stroke-width="7"/><ellipse cx="0" cy="40" rx="70" ry="22" fill="#1aa3c4"/>'
          f'<path d="M-130,40 Q-120,-60 -40,-80 M130,40 Q120,-60 40,-80" fill="none" stroke="{DEEP}" stroke-width="7" stroke-linecap="round"/><path d="M-40,-80 Q0,-96 40,-80" fill="none" stroke="{DEEP}" stroke-width="7" stroke-dasharray="4 14" stroke-linecap="round"/>'
          f'<path d="M20,20 q10,-24 26,0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>')
city('city-williston','Williston','Levy County','STAY FOR THE SPRING. WE BRING THE STAMP.','mobile notary, we come to you', spring, '#1f6fa8', YEL, size=62)
lake = (f'<g transform="translate(468,300)"><path d="M-140,40 Q-70,10 0,40 T140,40 V90 H-140 Z" fill="#7cc6e8" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/>'
        f'<path d="M-60,40 V-60 M-60,-60 L-10,-20 H-110 Z" fill="#fff" stroke="{DEEP}" stroke-width="7" stroke-linejoin="round"/><path d="M60,40 v-50 m0,0 q-30,-10 -40,-40 m40,40 q30,-10 40,-40 m-40,40 q-6,-30 0,-60" fill="none" stroke="{DEEP}" stroke-width="7" stroke-linecap="round"/></g>')
city('city-melrose','Melrose','Alachua County','LAKE DAY CAN WAIT TEN MINUTES.','sign first, then back to the dock', lake, GRN, YEL, size=66)
road = (f'<g transform="translate(468,300)"><rect x="-60" y="-110" width="120" height="120" rx="12" fill="#fff" stroke="{DEEP}" stroke-width="7"/><path d="M-60,-80 H60" stroke="{DEEP}" stroke-width="5"/>'
        f'<text x="0" y="-92" text-anchor="middle" font-family="Public Sans" font-weight="800" font-size="20" fill="{DEEP}">US</text><text x="0" y="-22" text-anchor="middle" font-family="Alfa Slab One" font-size="54" fill="{DEEP}">301</text>'
        f'<rect x="-8" y="10" width="16" height="90" fill="#c9cfdd" stroke="{DEEP}" stroke-width="5"/></g>')
city('city-starke','Starke','Bradford County','WE KNOW THE WAY UP 301.','mobile notary, we come to you', road, OR, DEEP, size=74, namecolor='#fff')
css = (R/'posts.html').read_text().split('<style>')[1].split('body{')[0]
order=['gnv-santa-list','city-williston','gnv-ugly-sweater','city-melrose','gnv-return-day','city-starke']
html=f'<!doctype html><meta charset="utf-8"><style>{css}body{{margin:0}}.g{{display:flex;flex-wrap:wrap;gap:24px;padding:24px;background:#d9d9d9;width:1272px}}.s{{width:600px;height:600px}}</style><div class="g">'+''.join(f'<div class="s" data-k="{k}">{posts[k][1]}</div>' for k in order)+'</div>'
(R/'posts6.html').write_text(html); print(len(posts))
