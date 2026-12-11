"""Swap witness prices inside the Chromium-made PDF price menus ($15 -> $20 online, $30 -> $40 in person).
Chromium writes one character per Tj followed by "dx 0 Td", so each digit is replaced in place, given its own
width, and the right-aligned price is slid left by the extra width. If a menu's font subset has no glyph for a
needed digit, the same typeface is borrowed from a donor PDF (the Gainesville pricing menu)."""
import pikepdf, re, sys
def tounicode(font):
    m={}; tu=font.get('/ToUnicode')
    if tu is None: return m
    data=tu.read_bytes().decode('latin1')
    for blk in re.findall(r'beginbfchar(.*?)endbfchar', data, re.S):
        for a,b in re.findall(r'<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>', blk):
            try: m[int(a,16)]=bytes.fromhex(b).decode('utf-16-be')
            except Exception: pass
    for blk in re.findall(r'beginbfrange(.*?)endbfrange', data, re.S):
        for a,b,c in re.findall(r'<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>', blk):
            a,b,c=int(a,16),int(b,16),int(c,16)
            for i in range(a,b+1): m[i]=chr(c+i-a)
    return m
base=lambda font: str(font.get('/BaseFont') or '').split('+')[-1]
def scan(pg):
    fonts={k:tounicode(v) for k,v in pg.Resources.Font.items()}
    ops=pikepdf.parse_content_stream(pg); glyphs=[]; cur=None; size=1.0; sizes={}; adv={}; fontat={}
    for oi,(operands,op) in enumerate(ops):
        o=str(op)
        if o=='Tf': cur=str(operands[0]); size=float(operands[1])
        elif o=='Tj':
            b=bytes(operands[0]); sizes[oi]=size; fontat[oi]=cur
            if len(b)==2 and oi+1<len(ops) and str(ops[oi+1][1])=='Td' and float(ops[oi+1][0][1])==0:
                adv[(cur,int.from_bytes(b,'big'))]=float(ops[oi+1][0][0])/size
            for k in range(0,len(b),2):
                cid=int.from_bytes(b[k:k+2],'big'); glyphs.append((oi,k,cur,cid,fonts.get(cur,{}).get(cid,'?')))
    return fonts,ops,glyphs,sizes,adv
RULES=[(r'witness\$(15)', '20'), (r'witness\$(30)', '40')]
def patch(path, out, donor_path=None):
    pdf=pikepdf.open(path); total=0; notes=[]; donor=None
    for pn,pg in enumerate(pdf.pages):
        fonts,ops,glyphs,sizes,adv=scan(pg)
        text=''.join(g[4] for g in glyphs); low=text.lower(); pos=[]
        for gi,g in enumerate(glyphs): pos.extend([gi]*len(g[4]))
        wrap={}   # op index -> (ops to put before, ops to put after)
        for pat,new in RULES:
            for m in re.finditer(pat, low):
                s=m.start(1); grow=0.0; last=None
                for j,ch in enumerate(new):
                    oi,k,f,cid,old=glyphs[pos[s+j]]
                    if old not in '0123456789': raise SystemExit(f'{path}: expected a digit, found {old!r}')
                    rev={v:c for c,v in fonts[f].items()}
                    if ch in rev:
                        newcid=rev[ch]; w=adv.get((f,newcid))
                        if w is None and donor_path:
                            # this page never shows that digit in this font: take its width from the same typeface in the donor
                            if donor is None:
                                dpdf=pikepdf.open(donor_path); dpg=dpdf.pages[0]; dfonts,_,_,_,dadv=scan(dpg); donor=(dpdf,dpg,dfonts,dadv)
                            dpdf,dpg,dfonts,dadv=donor; want=base(pg.Resources.Font[f])
                            for dk,dv in dpg.Resources.Font.items():
                                if base(dv)==want:
                                    dc={v:c for c,v in dfonts[dk].items()}.get(ch)
                                    if dc is not None and (dk,dc) in dadv: w=dadv[(dk,dc)]
                    else:
                        if donor is None:
                            if not donor_path: raise SystemExit(f'{path}: font {f} has no glyph for {ch} and no donor given')
                            dpdf=pikepdf.open(donor_path); dpg=dpdf.pages[0]; dfonts,_,_,_,dadv=scan(dpg); donor=(dpdf,dpg,dfonts,dadv)
                        dpdf,dpg,dfonts,dadv=donor; want=base(pg.Resources.Font[f]); pick=None
                        for dk,dv in dpg.Resources.Font.items():
                            if base(dv)==want and ch in dfonts[dk].values(): pick=dk
                        if pick is None: raise SystemExit(f'{path}: no donor font {want} with {ch}')
                        name='/FD'+pick.strip('/')
                        if name not in pg.Resources.Font: pg.Resources.Font[name]=pdf.copy_foreign(dpg.Resources.Font[pick])
                        newcid={v:c for c,v in dfonts[pick].items()}[ch]; w=dadv.get((pick,newcid))
                        sz=sizes[oi]
                        wrap[oi]=([pikepdf.ContentStreamInstruction([pikepdf.Name(name), sz], pikepdf.Operator('Tf'))],[pikepdf.ContentStreamInstruction([pikepdf.Name(f), sz], pikepdf.Operator('Tf'))])
                        notes.append((pn,f'borrowed {want} glyph {ch} from donor'))
                    b=bytearray(bytes(ops[oi][0][0])); b[k:k+2]=newcid.to_bytes(2,'big')
                    ops[oi]=pikepdf.ContentStreamInstruction([pikepdf.String(bytes(b))], ops[oi][1])
                    if w is not None and oi+1<len(ops) and str(ops[oi+1][1])=='Td':
                        oldw=float(ops[oi+1][0][0]); neww=w*sizes[oi]
                        ops[oi+1]=pikepdf.ContentStreamInstruction([round(neww,4), 0], ops[oi+1][1]); grow+=neww-oldw
                    else: notes.append((pn,f'no width known for {ch} in {f}'))
                    last=oi
                t=last
                while t>=0 and str(ops[t][1])!='Tm': t-=1
                if t>=0 and abs(grow)>0.001:
                    m6=[float(x) for x in ops[t][0]]; m6[4]-=grow
                    ops[t]=pikepdf.ContentStreamInstruction([round(x,5) for x in m6], ops[t][1])
                total+=1
        final=[]
        for oi,ins in enumerate(ops):
            pre,post=wrap.get(oi,([],[])); final.extend(pre); final.append(ins)
            if post:
                # the font goes back to the original straight after the borrowed character
                final.extend(post)
        pg.Contents=pdf.make_stream(pikepdf.unparse_content_stream(final))
    pdf.save(out)
    return total, notes
if __name__=='__main__':
    t,n=patch(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv)>3 else None); print(sys.argv[1].split('/')[-1], 'patched', t, n)
