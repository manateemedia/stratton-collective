"""Change "8am to 8pm" to "6am to 10pm" inside the Chromium-made PDF price menus (one character per Tj)."""
import pikepdf, re, sys
from patch import scan, base
def patch_hours(path, out, donor_path):
    pdf=pikepdf.open(path); total=0
    dpdf=pikepdf.open(donor_path); dpg=dpdf.pages[0]; dfonts,_,_,_,dadv=scan(dpg)
    for pg in pdf.pages:
        fonts,ops,glyphs,sizes,adv=scan(pg)
        text=''.join(g[4] for g in glyphs); pos=[]
        for gi,g in enumerate(glyphs): pos.extend([gi]*len(g[4]))
        wrap={}
        def glyph_for(f, ch, oi):
            """cid and width for ch in font f; borrow the same typeface from the donor if this subset lacks it."""
            rev={v:c for c,v in fonts[f].items()}; want=base(pg.Resources.Font[f]); dk=None
            for k,v in dpg.Resources.Font.items():
                if base(v)==want and ch in dfonts[k].values(): dk=k
            if ch in rev:
                w=adv.get((f,rev[ch]))
                if w is None and dk: w=dadv.get((dk,{v:c for c,v in dfonts[dk].items()}[ch]))
                return f, rev[ch], w
            if dk is None: raise SystemExit(f'{path}: no font {want} with {ch}')
            name='/FD'+dk.strip('/')
            if name not in pg.Resources.Font: pg.Resources.Font[name]=pdf.copy_foreign(dpg.Resources.Font[dk])
            dc={v:c for c,v in dfonts[dk].items()}[ch]
            return name, dc, dadv.get((dk,dc))
        T=lambda *a: pikepdf.ContentStreamInstruction(*a)
        for m in re.finditer(r'8am ?to ?8pm', text):
            for idx,newtxt in ((m.start(), '6'), (m.group(0).rindex('8')+m.start(), '10')):
                oi,k,f,cid,old=glyphs[pos[idx]]; assert old=='8', old
                sz=sizes[oi]; seq=[]; widths=[]
                for ch in newtxt:
                    fn,c,w=glyph_for(f,ch,oi)
                    if w is None: raise SystemExit(f'{path}: no width for {ch}')
                    seq.append((fn,c)); widths.append(w*sz)
                # replace this one Tj (and the Td after it) by: [font] Tj Td ... [font back]
                new=[]
                for n,(fn,c) in enumerate(seq):
                    if fn!=f: new.append(T([pikepdf.Name(fn), sz], pikepdf.Operator('Tf')))
                    new.append(T([pikepdf.String(c.to_bytes(2,'big'))], pikepdf.Operator('Tj')))
                    if fn!=f: new.append(T([pikepdf.Name(f), sz], pikepdf.Operator('Tf')))
                    if n<len(seq)-1: new.append(T([round(widths[n],4), 0], pikepdf.Operator('Td')))
                wrap[oi]=new
                if oi+1<len(ops) and str(ops[oi+1][1])=='Td': ops[oi+1]=T([round(widths[-1],4), 0], ops[oi+1][1])
            total+=1
        final=[]
        for oi,ins in enumerate(ops): final.extend(wrap.get(oi,[ins]))
        pg.Contents=pdf.make_stream(pikepdf.unparse_content_stream(final))
    pdf.save(out); return total
if __name__=='__main__': print(sys.argv[1].split('/')[-1], 'hours patched', patch_hours(sys.argv[1], sys.argv[2], sys.argv[3]))
