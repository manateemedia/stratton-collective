"""Update "104 Google reviews" and take out the old "within 20 miles" sentence in the Chromium-made PDF price menus.
Usage: patch_reviews_radius.py in.pdf out.pdf [new review count] [donor.pdf ...]"""
import pikepdf, re, sys
from patch import scan, base
T = lambda *a: pikepdf.ContentStreamInstruction(*a)
def width(font, cid):
    d = font.DescendantFonts[0]; w = d.get('/W'); i = 0
    while w is not None and i < len(w):
        a = int(w[i]); n = w[i+1]
        if isinstance(n, pikepdf.Array):
            if a <= cid < a+len(n): return float(n[cid-a])/1000
            i += 2
        else:
            if a <= cid <= int(n): return float(w[i+2])/1000
            i += 3
    return float(d.get('/DW', 1000))/1000
def run(path, out, count='129', donors=()):
    pdf = pikepdf.open(path); done = [0, 0]
    dz = [(d, d.pages[0], scan(d.pages[0])[0]) for d in map(pikepdf.open, donors)]
    for pg in pdf.pages:
        fonts, ops, glyphs, sizes, adv = scan(pg)
        text = ''.join(g[4] for g in glyphs); pos = []
        for gi, g in enumerate(glyphs): pos.extend([gi]*len(g[4]))
        repl = {}
        for m in re.finditer(r'104(?= ?Google ?reviews)', text):
            for j, ch in enumerate(count):
                oi, k, f, cid, old = glyphs[pos[m.start()+j]]
                if ch == old: continue
                rev = {v: c for c, v in fonts[f].items()}; sz = sizes[oi]; fn = f; font = pg.Resources.Font[f]; c = rev.get(ch)
                if c is None:
                    for dpdf, dpg, dfonts in dz:
                        for dk, dv in dpg.Resources.Font.items():
                            if base(dv) == base(font) and ch in dfonts[dk].values():
                                c = {v: x for x, v in dfonts[dk].items()}[ch]; font = dv; fn = '/FR%d%s' % (j, dk.strip('/'))
                                if fn not in pg.Resources.Font: pg.Resources.Font[fn] = pdf.copy_foreign(dv)
                                break
                        if c is not None: break
                    if c is None: raise SystemExit(f'{path}: no {base(font)} glyph for {ch}')
                seq = [T([pikepdf.String(c.to_bytes(2, 'big'))], pikepdf.Operator('Tj'))]
                if fn != f: seq = [T([pikepdf.Name(fn), sz], pikepdf.Operator('Tf')), *seq, T([pikepdf.Name(f), sz], pikepdf.Operator('Tf'))]
                assert len(bytes(ops[oi][0][0])) == 2
                repl[oi] = seq
                if str(ops[oi+1][1]) == 'Td': ops[oi+1] = T([round(width(font, c)*sz, 4), ops[oi+1][0][1]], ops[oi+1][1])
            done[0] += 1
        for m in re.finditer(r'Same ?day ?and ?emergency ?rates ?apply ?within ?20 ?miles ?of ?[A-Za-z ]+?\.', text):
            print('   removing:', m.group(0))
            for p in range(m.start(), m.end()): repl[glyphs[pos[p]][0]] = []
            done[1] += 1
        final = []
        for oi, ins in enumerate(ops): final.extend(repl.get(oi, [ins]))
        pg.Contents = pdf.make_stream(pikepdf.unparse_content_stream(final))
    pdf.save(out); return done
if __name__ == '__main__': print(sys.argv[1].split('/')[-1], run(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else '129', sys.argv[4:]))
