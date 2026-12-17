# Builds standalone logo files for The ATX Notary.
STAR="M100,62 L108.9,89.3 L137.6,89.3 L114.4,106.2 L123.3,133.5 L100,116.6 L76.7,133.5 L85.6,106.2 L62.4,89.3 L91.1,89.3 Z"
INK="#262f6b"; RED="#a8352b"
FONTS='<style>@import url("https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:wght@400;700&amp;family=Libre+Caslon+Text:ital@1&amp;family=Public+Sans:wght@700&amp;display=swap");</style>'
def seal(color, star=None, ox=0, oy=0):
    star = star or color
    return f'''<g transform="translate({ox},{oy})">
  <defs><path id="r{ox}" d="M26,100 a74,74 0 1,1 148,0"/></defs>
  <circle cx="100" cy="100" r="96" fill="none" stroke="{color}" stroke-width="3"/>
  <circle cx="100" cy="100" r="88" fill="none" stroke="{color}" stroke-width="1" stroke-dasharray="2 3"/>
  <circle cx="100" cy="100" r="58" fill="none" stroke="{color}" stroke-width="1.5"/>
  <text font-size="15" fill="{color}" font-family="Public Sans, Arial, sans-serif" font-weight="700"><textPath href="#r{ox}" startOffset="50%" text-anchor="middle" letter-spacing="6.2">THE ATX NOTARY</textPath></text>
  <path d="M169.54,119.81 Q169.54,125.31 175.04,125.31 Q169.54,125.31 169.54,130.81 Q169.54,125.31 164.04,125.31 Q169.54,125.31 169.54,119.81 Z M100.0,168.5 Q100.0,174.0 105.5,174.0 Q100.0,174.0 100.0,179.5 Q100.0,174.0 94.5,174.0 Q100.0,174.0 100.0,168.5 Z M30.46,119.81 Q30.46,125.31 35.96,125.31 Q30.46,125.31 30.46,130.81 Q30.46,125.31 24.96,125.31 Q30.46,125.31 30.46,119.81 Z" fill="{color}"/>
  <path d="{STAR}" transform="translate(0,-18)" fill="{star}"/>
  <text x="100" y="149" text-anchor="middle" font-family="Libre Caslon Text, Georgia, serif" font-size="26" font-weight="700" letter-spacing="3" fill="{color}">ATX</text>
</g>'''
open("public/logo-seal.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="600" height="600">{FONTS}{seal(INK, RED)}</svg>')
open("public/logo.svg","w").write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 200" width="1320" height="400">{FONTS}{seal(INK, RED)}
  <text x="226" y="104" font-family="Libre Caslon Text, Georgia, serif" font-size="58" fill="{INK}" letter-spacing="1">The ATX Notary</text>
  <text x="230" y="144" font-family="Libre Caslon Text, Georgia, serif" font-style="italic" font-size="25" fill="{RED}">Mobile &amp; online notary in Austin, Texas</text>
</svg>''')
open("public/logo-white.svg","w").write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 200" width="1320" height="400"><rect width="660" height="200" fill="{INK}"/>{FONTS}{seal("#ffffff")}
  <text x="226" y="104" font-family="Libre Caslon Text, Georgia, serif" font-size="58" fill="#ffffff" letter-spacing="1">The ATX Notary</text>
  <text x="230" y="144" font-family="Libre Caslon Text, Georgia, serif" font-style="italic" font-size="25" fill="#f0c9c4">Mobile &amp; online notary in Austin, Texas</text>
</svg>''')
# favicon: star on navy circle
open("app/icon.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="98" fill="{INK}"/><path d="{STAR}" transform="translate(-60,-60) scale(1.6)" fill="#ffffff"/></svg>')
