# Match My GC Facebook posts WITH real stock photos (Unsplash, free license), 1080 x 1080.
# Nicolette's rule (Dec 16, 2026): every MMGC post needs a real photo.
# Looks:
#   pbranded  (9 AM)  photo on top, cream card below with kicker + headline
#   pfun      (12 PM) full photo, lime card with the joke
#   paudience (5 PM)  full photo under a dark green fade, "Hey, ___!"
#   xmas              full photo, Christmas card look, "All I want for Christmas is ..."
# Photos: /home/claude/photos/<unsplash id>.jpg (download from images.unsplash.com/photo-<id>)
import json, sys, pathlib, base64
R = pathlib.Path(__file__).resolve().parent
PH = pathlib.Path('/home/claude/photos')
FONT = R / 'node_modules/@fontsource/poppins/files'
DG, MG, LIME1, LIME2, YEL, CREAM, GREY, RED = '#075143', '#2d7a4b', '#cdd64b', '#e3db50', '#ecdd50', '#fbfaf6', '#3f4a46', '#c8102e'
logo = base64.b64encode((R / 'mmgc-logo-circle.png').read_bytes()).decode()
def ff(w): return f"@font-face{{font-family:P;font-weight:{w};src:url('file://{FONT}/poppins-latin-{w}-normal.woff2')}}"
CSS = ''.join(ff(w) for w in (500, 600, 700, 800)) + "*{box-sizing:border-box;margin:0}body{margin:0}.s{width:600px;height:600px;position:relative;overflow:hidden;font-family:P}"
def LOGO(x, y, d): return f'<img src="data:image/png;base64,{logo}" style="position:absolute;left:{x}px;top:{y}px;width:{d}px;height:{d}px;border-radius:50%;box-shadow:0 4px 14px rgba(0,0,0,.25)">'
def foot(bg, fg): return f'<div style="position:absolute;left:0;bottom:0;width:600px;height:54px;background:{bg};display:flex;justify-content:space-between;align-items:center;padding:0 36px;color:{fg};font-weight:700;font-size:23px"><span>matchmygc.com</span><span>(352) 580-5326</span></div>'
def photo(p, x, y, w, h): return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;background:url(file://{PH}/{p["photo"]}.jpg) {p.get("pos","center")}/cover"></div>'
def hl(t, c2):
    out, on = '', False
    for part in t.split('*'):
        out += f'<span style="color:{c2}">{part}</span>' if on else part
        on = not on
    return out

def pbranded(p):
    return (f'<div class="s" style="background:{CREAM}">' + photo(p, 0, 0, 600, 292) +
            f'<div style="position:absolute;left:0;top:292px;width:600px;height:5px;background:linear-gradient(90deg,{DG},{LIME1},{YEL})"></div>'
            + LOGO(452, 236, 118) +
            f'<div style="position:absolute;left:36px;top:318px;width:528px;height:226px;display:flex;flex-direction:column;justify-content:center;gap:10px">'
            f'<div style="font-weight:700;font-size:12.5px;letter-spacing:.2em;color:{MG}">{p["kicker"]}</div>'
            f'<div style="font-weight:800;font-size:{p.get("size",40)}px;line-height:1.08;color:{DG};letter-spacing:-.01em;width:{p.get("hw",528)}px">{hl(p["head"], MG)}</div>'
            f'<div style="font-weight:500;font-size:18.5px;line-height:1.38;color:{GREY};width:500px">{p["sub"]}</div></div>'
            + foot(DG, '#fff') + '</div>')

def pfun(p):
    return (f'<div class="s">' + photo(p, 0, 0, 600, 600) + LOGO(30, 26, 96) +
            f'<div style="position:absolute;left:30px;bottom:82px;width:540px;padding:22px 26px;border-radius:18px;background:linear-gradient(135deg,{LIME1},{LIME2} 70%,{YEL});box-shadow:0 10px 30px rgba(0,0,0,.3);display:flex;flex-direction:column;gap:6px">'
            f'<div style="font-weight:700;font-size:12.5px;letter-spacing:.24em;color:{DG}">{p["kicker"]}</div>'
            f'<div style="font-weight:800;font-size:{p.get("size",36)}px;line-height:1.1;color:{DG};letter-spacing:-.01em">{p["head"]}</div>'
            f'<div style="font-weight:700;font-size:17px;color:{DG}">{p["sub"]}</div></div>'
            + foot(DG, '#fff') + '</div>')

def paudience(p):
    return (f'<div class="s">' + photo(p, 0, 0, 600, 600) +
            f'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,81,67,0) 0%,rgba(7,81,67,0) 30%,rgba(7,81,67,.6) 52%,rgba(4,56,47,.96) 74%)"></div>'
            + LOGO(36, 30, 104) +
            f'<div style="position:absolute;left:36px;top:250px;width:528px;height:280px;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;padding-bottom:10px">'
            f'<div style="font-weight:800;font-size:{p.get("size",54)}px;line-height:1.02;color:#fff;letter-spacing:-.015em;text-shadow:0 2px 12px rgba(0,0,0,.35)">Hey, <span style="color:{YEL}">{p["who"]}</span></div>'
            f'<div style="font-weight:500;font-size:18.5px;line-height:1.38;color:#eef4f0;width:510px">{p["sub"]}</div></div>'
            + foot(f'linear-gradient(90deg,{LIME1},{YEL})', DG) + '</div>')

def xmas(p):
    # Christmas card: photo, dark fade, red ribbon kicker, big line in white with lime/yellow highlight
    return (f'<div class="s">' + photo(p, 0, 0, 600, 600) +
            f'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,40,33,0) 0%,rgba(4,40,33,0) 32%,rgba(4,40,33,.6) 52%,rgba(4,40,33,.95) 70%)"></div>'
            + LOGO(470, 24, 100) +
            f'<div style="position:absolute;left:36px;top:24px;padding:8px 16px;border-radius:999px;background:{RED};color:#fff;font-weight:700;font-size:13px;letter-spacing:.2em;box-shadow:0 4px 12px rgba(0,0,0,.25)">{p["kicker"]}</div>'
            f'<div style="position:absolute;left:36px;top:200px;width:528px;height:338px;display:flex;flex-direction:column;justify-content:flex-end;gap:12px;padding-bottom:12px">'
            f'<div style="font-weight:600;font-size:19px;color:{LIME1};letter-spacing:.02em">All I want for Christmas is</div>'
            f'<div style="font-weight:800;font-size:{p.get("size",40)}px;line-height:1.06;color:#fff;letter-spacing:-.01em;text-shadow:0 2px 14px rgba(0,0,0,.4)">{hl(p["head"], YEL)}</div>'
            f'<div style="font-weight:500;font-size:17.5px;line-height:1.38;color:#eef4f0;width:520px">{p["sub"]}</div></div>'
            f'<div style="position:absolute;left:0;bottom:54px;width:600px;height:6px;background:repeating-linear-gradient(90deg,{RED} 0 26px,#fff 26px 52px,{MG} 52px 78px,#fff 78px 104px)"></div>'
            + foot(DG, '#fff') + '</div>')

KIND = {'pbranded': pbranded, 'pfun': pfun, 'paudience': paudience, 'xmas': xmas}
if __name__ == '__main__':
    posts = json.loads(pathlib.Path(sys.argv[1]).read_text())
    body = ''.join(f'<div class="w" data-k="{p["key"]}">{KIND[p["kind"]](p)}</div>' for p in posts)
    (R / 'posts.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{CSS}.g{{display:flex;flex-wrap:wrap;gap:24px;padding:24px;background:#d9d9d9;width:1896px}}</style><div class="g">{body}</div>')
    print(len(posts))
