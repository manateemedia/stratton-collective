# Builds standalone logo files for The Homosassa Notary.
# Run from the repo root: python3 brand/make.py  (then render PNGs with rsvg-convert, see bottom).
INK = "#1d3a5f"      # deep spring-water navy
TEAL = "#1f8f8a"     # Homosassa springs turquoise
SAND = "#f4ead8"
FONTS = '<style>@import url("https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:wght@400;700&amp;family=Libre+Caslon+Text:ital@1&amp;family=Public+Sans:wght@700&amp;display=swap");</style>'

# Manatee swimming left, drawn in the 200x200 seal space (inside the r=58 ring).
MANATEE_BODY = ("M57,91 C59,86 64,84 70,84 C80,79 94,77 107,79 C119,81 127,87 134,93 "
                "C137,95 139,95 142,93 C147,89 153,86 159,86 C167,86 170,95 166,102 "
                "C162,109 151,108 142,103 C135,109 123,115 106,116 C90,117 76,114 68,110 "
                "C64,109 61,108 58,107 C53,106 51,101 52,97 C53,94 55,92 57,91 Z")
FLIPPER = "M79,110 C76,119 80,126 87,124 C90,119 89,113 87,110 Z"
BACK_FLIPPER = "M114,113 C114,119 118,122 122,120 C122,117 121,114 119,112 Z"

# Cute manatee in a spring-water disc, centered in the seal (Dec 2 redesign: no bubbles, no waves).
def cute(body="#8aa7bd", belly="#c9d9e4", ink=INK, cheek="#f3a5a5", water="#e2f4f1"):
    return f'''<circle cx="100" cy="100" r="59" fill="{water}"/>
<g transform="translate(100,101) scale(.8) translate(-105,-102)" stroke-linejoin="round" stroke-linecap="round">
  <path d="M78,120 C73,128 77,137 86,135 C91,131 91,124 89,120 Z" fill="{body}" stroke="{ink}" stroke-width="2.6"/>
  <path d="M58,80 C72,65 99,65 119,76 C129,82 134,90 138,96 C142,93 146,89 153,89 C163,89 171,95 171,103 C171,111 163,117 153,117 C146,117 142,112 137,108 C130,120 114,129 94,129 C78,129 64,124 56,117 C49,117 41,112 40,104 C39,96 45,90 52,89 C54,86 56,83 58,80 Z" fill="{body}" stroke="{ink}" stroke-width="2.6"/>
  <path d="M64,118 C80,126 108,127 128,114 C117,124 103,129 90,129 C78,128 70,124 64,118 Z" fill="{belly}"/>
  <ellipse cx="50" cy="104" rx="9.5" ry="8.5" fill="{belly}"/>
  <circle cx="67" cy="91" r="4.2" fill="{ink}"/><circle cx="68.5" cy="89.5" r="1.4" fill="#fff"/>
  <ellipse cx="66" cy="103" rx="5.5" ry="3.4" fill="{cheek}" opacity=".85"/>
  <circle cx="45" cy="101" r="1.1" fill="{ink}"/><circle cx="49.5" cy="99.5" r="1.1" fill="{ink}"/><circle cx="54" cy="101" r="1.1" fill="{ink}"/>
  <path d="M45,108.5 Q49.5,112.5 54,108.5" fill="none" stroke="{ink}" stroke-width="2"/>
  <path d="M96,80 C104,79 112,80 118,83" fill="none" stroke="#ffffff" stroke-width="2.2" opacity=".5"/>
</g>'''

import base64
# Manatee Media mascot (Nicolette's earlier logo) holding a notary stamp. Raster: public/manatee-notary.png (590x599).
# Placement comes from the smallest circle around the drawing, so the whole manatee (tail included) sits inside the inner ring.
MASCOT = "data:image/png;base64," + base64.b64encode(open("public/manatee-notary.png", "rb").read()).decode()
MASCOT_BOX = dict(x=58.14, y=53.43, w=91.14, h=92.53)
def manatee(body, detail, water, oy=0):
    b = MASCOT_BOX
    return f'''<circle cx="100" cy="100" r="59" fill="#e2f4f1"/>
  <image href="{MASCOT}" x="{b['x']}" y="{b['y']}" width="{b['w']}" height="{b['h']}"/>'''

def seal(color, body=None, water=None, detail="#ffffff", ox=0, oy=0, fill=None, simple=False):
    body = body or color
    water = water or color
    bg = f'<circle cx="100" cy="100" r="96" fill="{fill}"/>' if fill else ""
    if simple:
        # Simple seal (Dec 3): name on the top arc only, one star at the bottom, no "HOMOSASSA, FLORIDA".
        return f'''<g transform="translate({ox},{oy})">{bg}
  <defs><path id="s{ox}" d="M26,100 a74,74 0 1,1 148,0"/></defs>
  <circle cx="100" cy="100" r="96" fill="none" stroke="{color}" stroke-width="3"/>
  <circle cx="100" cy="100" r="60" fill="none" stroke="{color}" stroke-width="1.5"/>
  <text font-size="14.5" fill="{color}" font-family="Public Sans, Arial, sans-serif" font-weight="700" letter-spacing="2.2" text-anchor="middle"><textPath xlink:href="#s{ox}" startOffset="50%">THE HOMOSASSA NOTARY</textPath></text>
  <text x="100" y="184" font-size="14" fill="{color}" text-anchor="middle" font-family="Public Sans, Arial, sans-serif">✦</text>
  {manatee(body, detail, water)}
</g>'''
    return f'''<g transform="translate({ox},{oy})">{bg}
  <defs><path id="r{ox}" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs>
  <circle cx="100" cy="100" r="96" fill="none" stroke="{color}" stroke-width="3"/>
  <circle cx="100" cy="100" r="60" fill="none" stroke="{color}" stroke-width="1.5"/>
  <text font-size="13.2" fill="{color}" font-family="Public Sans, Arial, sans-serif" font-weight="700"><textPath xlink:href="#r{ox}" textLength="458" lengthAdjust="spacing">THE HOMOSASSA NOTARY ✦ HOMOSASSA, FLORIDA ✦ </textPath></text>
  {manatee(body, detail, water)}
</g>'''

TAG = "Mobile &amp; online notary on Florida&#8217;s Nature Coast"
open("public/logo-seal.svg", "w").write(
    f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 200 200" width="600" height="600">{FONTS}{seal(INK, INK, TEAL)}</svg>')
open("public/logo.svg", "w").write(f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 880 200" width="1760" height="400">{FONTS}{seal(INK, INK, TEAL)}
  <text x="226" y="104" font-family="Libre Caslon Text, Georgia, serif" font-size="56" fill="{INK}" letter-spacing="1">The Homosassa Notary</text>
  <text x="230" y="144" font-family="Libre Caslon Text, Georgia, serif" font-style="italic" font-size="24" fill="{TEAL}">{TAG}</text>
</svg>''')
open("public/logo-white.svg", "w").write(f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 880 200" width="1760" height="400"><rect width="880" height="200" fill="{INK}"/>{FONTS}{seal("#ffffff", "#ffffff", "#8fd8d2", INK)}
  <text x="226" y="104" font-family="Libre Caslon Text, Georgia, serif" font-size="56" fill="#ffffff" letter-spacing="1">The Homosassa Notary</text>
  <text x="230" y="144" font-family="Libre Caslon Text, Georgia, serif" font-style="italic" font-size="24" fill="#a9e3de">{TAG}</text>
</svg>''')
# Square logo for Google Business Profile (720x720): seal on sand with name under it.
open("brand/square.svg", "w").write(f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 300 300" width="720" height="720"><rect width="300" height="300" fill="{SAND}"/>{seal(INK, INK, TEAL, ox=50, oy=22, fill="#ffffff")}
  <text x="150" y="252" text-anchor="middle" font-family="Libre Caslon Text, Georgia, serif" font-size="25" fill="{INK}">The Homosassa Notary</text>
  <text x="150" y="275" text-anchor="middle" font-family="Libre Caslon Text, Georgia, serif" font-style="italic" font-size="12.5" fill="{TEAL}">Mobile &amp; online notary · Homosassa, Florida</text>
</svg>''')
# Favicon: manatee on a teal disc
open("app/icon.svg", "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 200 200"><circle cx="100" cy="100" r="98" fill="{TEAL}"/><g transform="translate(-30,-28) scale(1.3)"><path d="{MANATEE_BODY}" fill="#ffffff"/><path d="{FLIPPER}" fill="#ffffff"/><circle cx="67" cy="92" r="2.4" fill="{TEAL}"/></g></svg>')
# Simple versions (no "HOMOSASSA, FLORIDA" on the ring), Dec 3.
open("public/logo-seal-simple.svg", "w").write(
    f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 200 200" width="600" height="600">{FONTS}{seal(INK, INK, TEAL, simple=True)}</svg>')
open("public/logo-seal-simple-white.svg", "w").write(
    f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 200 200" width="600" height="600">{FONTS}{seal("#ffffff", "#ffffff", "#8fd8d2", INK, simple=True)}</svg>')
open("public/logo-simple.svg", "w").write(f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 880 200" width="1760" height="400">{FONTS}{seal(INK, INK, TEAL, simple=True)}
  <text x="226" y="104" font-family="Libre Caslon Text, Georgia, serif" font-size="56" fill="{INK}" letter-spacing="1">The Homosassa Notary</text>
  <text x="230" y="144" font-family="Libre Caslon Text, Georgia, serif" font-style="italic" font-size="24" fill="{TEAL}">{TAG}</text>
</svg>''')
open("public/logo-simple-white.svg", "w").write(f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 880 200" width="1760" height="400"><rect width="880" height="200" fill="{INK}"/>{FONTS}{seal("#ffffff", "#ffffff", "#8fd8d2", INK, simple=True)}
  <text x="226" y="104" font-family="Libre Caslon Text, Georgia, serif" font-size="56" fill="#ffffff" letter-spacing="1">The Homosassa Notary</text>
  <text x="230" y="144" font-family="Libre Caslon Text, Georgia, serif" font-style="italic" font-size="24" fill="#a9e3de">{TAG}</text>
</svg>''')
# PNGs: render with Chrome (rsvg drops the ring text):
# rsvg-convert -w 720 brand/square.svg -o public/homosassa-notary-logo-square.png
# rsvg-convert -w 1760 public/logo.svg -b white -o public/homosassa-notary-logo-wide.png
