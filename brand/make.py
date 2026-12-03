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

def manatee(body, detail, water, oy=0):
    return f'''<g transform="translate(0,{oy})">
  <path d="{BACK_FLIPPER}" fill="{body}" opacity=".85"/>
  <path d="{MANATEE_BODY}" fill="{body}"/>
  <path d="{FLIPPER}" fill="{body}"/>
  <path d="M66,86 C74,83 80,83 84,85" fill="none" stroke="{detail}" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>
  <path d="M90,82 C100,80 112,81 120,85" fill="none" stroke="{detail}" stroke-width="1.2" stroke-linecap="round" opacity=".35"/>
  <circle cx="67" cy="92" r="1.9" fill="{detail}"/>
  <path d="M60,97 C62,100 62,103 60,106" fill="none" stroke="{detail}" stroke-width="1" opacity=".6"/><circle cx="55.5" cy="99" r=".9" fill="{detail}"/><circle cx="57" cy="102" r=".9" fill="{detail}"/><circle cx="54.5" cy="102.5" r=".9" fill="{detail}"/>
  <circle cx="60" cy="74" r="3.2" fill="none" stroke="{water}" stroke-width="1.6"/>
  <circle cx="54" cy="65" r="2.1" fill="none" stroke="{water}" stroke-width="1.4"/>
  <circle cx="61" cy="58" r="1.4" fill="none" stroke="{water}" stroke-width="1.2"/>
  <path d="M60,134 q7,-5 14,0 t14,0 t14,0 t14,0 t14,0" fill="none" stroke="{water}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M70,143 q7,-5 14,0 t14,0 t14,0 t14,0" fill="none" stroke="{water}" stroke-width="2" stroke-linecap="round" opacity=".7"/>
</g>'''

def seal(color, body=None, water=None, detail="#ffffff", ox=0, oy=0, fill=None):
    body = body or color
    water = water or color
    bg = f'<circle cx="100" cy="100" r="96" fill="{fill}"/>' if fill else ""
    return f'''<g transform="translate({ox},{oy})">{bg}
  <defs><path id="r{ox}" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs>
  <circle cx="100" cy="100" r="96" fill="none" stroke="{color}" stroke-width="3"/>
  <circle cx="100" cy="100" r="88" fill="none" stroke="{color}" stroke-width="1" stroke-dasharray="2 3"/>
  <circle cx="100" cy="100" r="60" fill="none" stroke="{color}" stroke-width="1.5"/>
  <text font-size="13.2" fill="{color}" font-family="Public Sans, Arial, sans-serif" font-weight="700"><textPath xlink:href="#r{ox}" textLength="458" lengthAdjust="spacing">THE HOMOSASSA NOTARY ✦ HOMOSASSA, FLORIDA ✦ </textPath></text>
  {manatee(body, detail, water, oy=-4)}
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
# PNGs:
# rsvg-convert -w 720 brand/square.svg -o public/homosassa-notary-logo-square.png
# rsvg-convert -w 1760 public/logo.svg -b white -o public/homosassa-notary-logo-wide.png
