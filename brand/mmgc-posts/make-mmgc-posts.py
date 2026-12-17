# Match My GC Facebook post graphics (1080 x 1080), drawn in code. No photos, no image generation.
# Three looks, matching the posts Nicolette scheduled Dec 14 to 18:
#   branded  (9 AM)  cream card, dark green band with a line drawing, kicker + headline
#   fun      (12 PM) lime gradient, quote style headline, drawing, hazard stripe
#   audience (5 PM)  dark green, "Hey, ___!" in white and yellow
# Run: python3 make-mmgc-posts.py batch.json  -> writes posts.html, then render with render.py
import json, sys, pathlib, base64, html
R = pathlib.Path(__file__).resolve().parent
FONT = R / 'node_modules/@fontsource/poppins/files'
DG, MG, LIME1, LIME2, YEL, CREAM, GREY = '#075143', '#2d7a4b', '#cdd64b', '#e3db50', '#ecdd50', '#fbfaf6', '#3f4a46'
logo = base64.b64encode((R / 'mmgc-logo-circle.png').read_bytes()).decode()
def ff(w): return f"@font-face{{font-family:P;font-weight:{w};src:url('file://{FONT}/poppins-latin-{w}-normal.woff2')}}"
CSS = ''.join(ff(w) for w in (500, 600, 700, 800)) + "*{box-sizing:border-box;margin:0}body{margin:0}.s{width:600px;height:600px;position:relative;overflow:hidden;font-family:P}"
def LOGO(x, y, d): return f'<img src="data:image/png;base64,{logo}" style="position:absolute;left:{x}px;top:{y}px;width:{d}px;height:{d}px;border-radius:50%;box-shadow:0 4px 14px rgba(0,0,0,.18)">'
def foot(bg, fg): return f'<div style="position:absolute;left:0;bottom:0;width:600px;height:54px;background:{bg};display:flex;justify-content:space-between;align-items:center;padding:0 36px;color:{fg};font-weight:700;font-size:23px"><span>matchmygc.com</span><span>(352) 580-5326</span></div>'
def svg(body, x, y, w, h, vb): return f'<svg style="position:absolute;left:{x}px;top:{y}px" width="{w}" height="{h}" viewBox="{vb}">{body}</svg>'
def hl(t, c2):  # *word* -> highlighted color
    out, on = '', False
    for part in t.split('*'):
        out += f'<span style="color:{c2}">{part}</span>' if on else part
        on = not on
    return out

def branded(p):
    return (f'<div class="s" style="background:{CREAM}">'
            f'<div style="position:absolute;left:0;top:0;width:600px;height:292px;background:{DG}"></div>'
            + svg(p['icon'], 40, 26, 520, 240, '0 0 520 240') +
            f'<div style="position:absolute;left:0;top:292px;width:600px;height:5px;background:linear-gradient(90deg,{DG},{LIME1},{YEL})"></div>'
            + LOGO(452, 236, 118) +
            f'<div style="position:absolute;left:36px;top:322px;width:528px;height:220px;display:flex;flex-direction:column;justify-content:center;gap:10px">'
            f'<div style="font-weight:700;font-size:12.5px;letter-spacing:.2em;color:{MG}">{p["kicker"]}</div>'
            f'<div style="font-weight:800;font-size:{p.get("size",40)}px;line-height:1.08;color:{DG};letter-spacing:-.01em;width:{p.get("hw",528)}px">{hl(p["head"], MG)}</div>'
            f'<div style="font-weight:500;font-size:18.5px;line-height:1.38;color:{GREY};width:500px">{p["sub"]}</div></div>'
            + foot(DG, '#fff') + '</div>')

def fun(p):
    return (f'<div class="s" style="background:linear-gradient(135deg,{LIME1},{LIME2} 70%,{YEL})">'
            f'<div style="position:absolute;left:-70px;top:-70px;width:210px;height:210px;border-radius:50%;background:rgba(255,255,255,.22)"></div>'
            f'<div style="position:absolute;right:-90px;top:230px;width:230px;height:230px;border-radius:50%;background:rgba(0,0,0,.05)"></div>'
            + LOGO(242, 18, 116) +
            f'<div style="position:absolute;left:30px;top:146px;width:540px;height:160px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px;text-align:center">'
            f'<div style="font-weight:700;font-size:12.5px;letter-spacing:.24em;color:{DG}">{p["kicker"]}</div>'
            f'<div style="font-weight:800;font-size:{p.get("size",38)}px;line-height:1.1;color:{DG};letter-spacing:-.01em">{p["head"]}</div>'
            f'<div style="font-weight:700;font-size:17px;color:{DG}">{p["sub"]}</div></div>'
            + svg(p['icon'], 190, 312, 220, 161, '0 0 260 190') +
            f'<div style="position:absolute;left:-20px;top:496px;width:640px;height:34px;transform:rotate(-2deg);background:repeating-linear-gradient(135deg,{DG} 0 22px,{YEL} 22px 44px)"></div>'
            + foot(DG, '#fff') + '</div>')

def audience(p):
    return (f'<div class="s" style="background:radial-gradient(circle at 78% 22%,#0d6b55,{DG} 55%,#04382f)">'
            + svg(p['icon'], 330, 26, 230, 189, '0 0 280 230') + LOGO(36, 30, 112) +
            f'<div style="position:absolute;left:36px;top:226px;width:528px;height:300px;display:flex;flex-direction:column;justify-content:center;gap:16px">'
            f'<div style="font-weight:800;font-size:{p.get("size",54)}px;line-height:1.02;color:#fff;letter-spacing:-.015em">Hey, <span style="color:{YEL}">{p["who"]}</span></div>'
            f'<div style="font-weight:500;font-size:18.5px;line-height:1.38;color:#e9f1ec;width:500px">{p["sub"]}</div></div>'
            + foot(f'linear-gradient(90deg,{LIME1},{YEL})', DG) + '</div>')

KIND = {'branded': branded, 'fun': fun, 'audience': audience}
if __name__ == '__main__':
    posts = json.loads(pathlib.Path(sys.argv[1]).read_text())
    body = ''.join(f'<div class="w" data-k="{p["key"]}">{KIND[p["kind"]](p)}</div>' for p in posts)
    (R / 'posts.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{CSS}.g{{display:flex;flex-wrap:wrap;gap:24px;padding:24px;background:#d9d9d9;width:1896px}}</style><div class="g">{body}</div>')
    print(len(posts))
