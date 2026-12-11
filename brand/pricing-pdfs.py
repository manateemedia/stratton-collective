import json
F="node_modules/@fontsource"
CSS=f"""
@font-face{{font-family:Caslon;src:url({F}/libre-caslon-text/files/libre-caslon-text-latin-400-normal.woff2)}}
@font-face{{font-family:Caslon;font-weight:700;src:url({F}/libre-caslon-text/files/libre-caslon-text-latin-700-normal.woff2)}}
@font-face{{font-family:PS;font-weight:400;src:url({F}/public-sans/files/public-sans-latin-400-normal.woff2)}}
@font-face{{font-family:PS;font-weight:600;src:url({F}/public-sans/files/public-sans-latin-600-normal.woff2)}}
@font-face{{font-family:PS;font-weight:700;src:url({F}/public-sans/files/public-sans-latin-700-normal.woff2)}}
@page{{size:Letter;margin:0}}*{{box-sizing:border-box}}
body{{margin:0;font-family:PS;color:#1e2133;font-size:10pt;line-height:1.45}}
.pg{{width:8.5in;height:11in;position:relative;overflow:hidden;page-break-after:always;background:#fff}}
.hd{{background:#1d3a5f;color:#fff;display:flex;align-items:center;gap:22px;padding:22px .5in 22px .55in;height:1.95in}}
.hd img{{width:1.3in;height:1.3in}}
.hd .t{{flex:1}}.hd .n{{font-family:Caslon;font-size:15pt;line-height:1.1}}
.hd h1{{font-family:Caslon;font-weight:400;font-size:34pt;margin:2px 0 4px;line-height:1.05}}
.hd .s{{color:#9fdcd6;font-size:10.5pt}}
.hd .r{{text-align:right;font-size:8.5pt;line-height:1.75;color:#e6eef6}}
.bd{{padding:.32in .55in 0}}
.cols{{display:grid;grid-template-columns:1fr 1fr;gap:.45in}}
h2{{font-family:Caslon;font-weight:400;font-size:17pt;color:#1d3a5f;margin:0 0 8px;padding-bottom:6px;border-bottom:2px solid #1d3a5f}}
.lead{{color:#5d6275;margin:0 0 10px}}
.row{{display:flex;justify-content:space-between;align-items:flex-start;padding:7px 0;border-bottom:1px solid #dfe1ea;color:#1d3a5f}}
.row:last-child{{border-bottom:0}}.row b{{font-weight:600}}.row small{{display:block;color:#5d6275;font-size:8.5pt}}
.row .p{{font-weight:600;white-space:nowrap;padding-left:10px}}.row .p.big{{font-size:13pt}}
.note{{font-size:8pt;color:#5d6275;margin:2px 0 14px}}
.deal{{background:#1f8f8a;color:#fff;border-radius:6px;padding:16px 18px;margin-top:12px}}
.deal .k{{font-size:7.5pt;letter-spacing:2px;font-weight:700;color:#d8f2ef}}
.deal h3{{font-family:Caslon;font-weight:400;font-size:17pt;margin:6px 0 4px;line-height:1.15}}
.deal .pr{{display:flex;align-items:flex-end;gap:10px;margin:2px 0 8px}}.deal .pr span{{font-family:Caslon;font-weight:700;font-size:32pt;line-height:1}}
.deal .pr small{{font-size:8.5pt;line-height:1.3;padding-bottom:4px}}
.deal ul{{margin:0;padding:0;list-style:none}}.deal li{{padding:2px 0;font-size:9pt}}.deal li:before{{content:"· "}}
.deal p{{margin:6px 0 0;font-size:9pt;color:#d8f2ef}}
.legal{{position:absolute;left:.55in;right:.55in;bottom:.78in;font-size:8pt;color:#5d6275}}
.ft{{position:absolute;left:0;right:0;bottom:0;height:.6in;background:#1d3a5f;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:0 .55in;font-size:9.5pt}}
.ft b{{font-weight:700}}.ft span small{{opacity:.85}}
.plans{{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:14px 0 18px}}
.plan{{border:2px solid #1d3a5f;border-radius:6px;padding:14px 16px;color:#1d3a5f}}
.plan.hot{{background:#1f8f8a;border-color:#1f8f8a;color:#fff}}
.plan .k{{font-size:7.5pt;letter-spacing:2px;font-weight:700}}
.plan .amt{{font-family:Caslon;font-weight:700;font-size:26pt;line-height:1.1;margin-top:4px}}
.plan .pm{{font-size:8.5pt;opacity:.85;padding-bottom:8px;border-bottom:1px solid currentColor;margin-bottom:8px}}
.plan div.l{{font-size:9pt;padding:1px 0}}.plan div.l.b{{font-weight:700;font-size:10.5pt}}
.inc ul{{margin:0;padding:0;list-style:none;color:#1d3a5f}}.inc li{{padding:4px 0;font-size:9.5pt}}.inc li:before{{content:"· "}}
.bill{{background:#eef6f5;border-radius:6px;padding:12px 16px;margin-top:16px;color:#1d3a5f;font-size:9.5pt}}
.bill b{{font-family:Caslon;font-weight:400;font-size:13pt;display:block;margin-bottom:2px}}
"""
def header(title,sub):
    return f'''<div class="hd"><img src="seal.svg"><div class="t"><div class="n">The Homosassa Notary</div><h1>{title}</h1><div class="s">{sub}</div></div>
<div class="r">Florida Notary Public<br>Remote Online Notary<br>Loan Signing Agent</div></div>'''
FOOT='''<div class="legal">A notary is not an attorney and cannot give legal advice or prepare legal documents.</div>
<div class="ft"><span><b>(352) 443-6272</b> <small>call or text</small></span><span>info@strattoncollective.org</span><span>thehomosassanotary.com</span></div>'''
def row(a,b,sub="",big=False):
    return f'<div class="row"><div><b>{a}</b>{f"<small>{sub}</small>" if sub else ""}</div><div class="p{" big" if big else ""}">{b}</div></div>'
def doc(c):
    p1=header("Pricing Menu","Mobile and online notary in Homosassa, Florida")+f'''<div class="bd"><div class="cols"><div>
<h2>Online Notary</h2><p class="lead">{c["online"]}</p>
{row("Online session","$50","1 signer, up to 2 stamps",True)}{row("Each additional stamp","$10")}{row("Each additional signer","$10")}{row("Online witness","$15 each")}
<div class="deal"><div class="k">HIGH VOLUME DISCOUNT</div><h3>{c["rate"]}</h3><div class="pr"><span>$35</span><small>per online session<br>(regularly $50)</small></div>
<ul><li>For {c["who"]} booking 10 or more sessions a week</li><li>One flat rate for every repeat session</li><li>Same 1 signer, 2 stamp session; add-ons as listed</li><li>One monthly invoice for the {c["one"]}</li><li>Booking 7 days a week, 6am to 10pm</li></ul>
<p>Prefer a set monthly price? See our monthly plans on the next page.</p></div>
</div><div><h2>Mobile Notary</h2><p class="lead">{c["mobile"]}</p>
{row("Basic","from $75","72 hours notice")}{row("Next day","from $125","Within 24 hours")}{row("Same day","$200 flat","Within 4 to 8 hours")}{row("Emergency","$275 flat","Within the hour")}
<p class="note">Same day and emergency rates apply within 20 miles of Homosassa.</p>
<h2 style="margin-top:6px">Add-ons and more</h2>{"".join(row(a,b) for a,b in c["addons"])}
</div></div></div>'''+FOOT
    plans=[("ESSENTIAL","$750","20 sessions","About 5 a week","$37.50 per session","Extra sessions $40",""),
           (c["mid"]+" · MOST POPULAR","$1,450","45 sessions","About 10 a week","$32.22 per session","Extra sessions $35"," hot"),
           ("HIGH VOLUME","$2,700","90 sessions","About 20 a week","$30 per session","Extra sessions $32","")]
    ph="".join(f'<div class="plan{h}"><div class="k">{k}</div><div class="amt">{a}</div><div class="pm">per month</div><div class="l b">{s}</div><div class="l">{w}</div><div class="l">{per}</div><div class="l">{x}</div></div>' for k,a,s,w,per,x,h in plans)
    p2=header("Monthly Plans",c["plansub"])+f'''<div class="bd"><p class="lead" style="font-size:10.5pt">{c["planlead"]}</p><div class="plans">{ph}</div>
<div class="cols"><div class="inc"><h2>Every plan includes</h2><ul>{"".join(f"<li>{x}</li>" for x in c["inc"])}</ul></div>
<div><h2>Add-ons</h2>{row("Each additional stamp","$10")}{row("Each additional signer","$10")}{row("Online witness","$15 each")}{c.get("mobvisit","")}</div></div>
<div class="bill"><b>How billing works</b>Billed on the 1st of each month. Month to month, cancel or change plans with 30 days notice. Not ready for a plan? {c["Who"]} booking 10 or more sessions a week pay a flat $35 per session instead.</div></div>'''+FOOT
    return f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="pg">{p1}</div><div class="pg">{p2}</div></body></html>'
LEAD2="One set price each month, a bank of online sessions, and a lower cost per session than booking one at a time ($50). We contact your signers, handle the reminders, and send completed documents back to your portal and inbox."
def ind(who,Who,one,rate,mid,sub,online,mobile):
    return dict(who=who,Who=Who,one=one,rate=rate,mid=mid,plansub=sub,online=online,mobile=mobile,planlead=LEAD2,
      addons=[("In-person witness","$30 each"),("Printing","Free to 20 pages"),("Full loan signing packages","Call for quote"),("Your portal: upload, status, returns","Included")],
      inc=["Each session covers 1 signer and up to 2 stamps","ID check, recording and digital seal","We contact and remind your signers","Priority booking, 7 days a week, 6am to 10pm",f"One monthly invoice for the {one}","Unused sessions roll over one month"],
      mobvisit=row("Mobile visits","Mobile rates"))
SIG="Your signers sign from anywhere by secure video. ID check, recording and digital seal included."
DOCS={
"pricing-menu":dict(who="firms",Who="Firms",one="firm",rate="Law firm and business rate",mid="FIRM",plansub="Online notary plans for law firms and businesses",
  online="Sign from anywhere by secure video. ID check, recording and digital seal included.",mobile="We come to the home, office, hospital, care facility or coffee shop.",
  planlead="One set price each month, a bank of online sessions, and a lower cost per session than booking one at a time ($50).",
  addons=[("In-person witness","$30 each"),("Jail and prison visits","$175"),("Printing","Free to 20 pages"),("Loan signings, apostille help","Call for quote")],
  inc=["Each session covers 1 signer and up to 2 stamps","ID check, recording and digital seal","Priority booking, 7 days a week, 6am to 10pm","One monthly invoice for the firm","Unused sessions roll over one month"]),
"title-companies-pricing":ind("title companies","Title companies","title company","Title company rate","CLOSING","Online notary plans for title companies",SIG,"We come to your office or your signers: home, work, hospital or care facility."),
"car-dealerships-pricing":ind("dealerships","Dealerships","dealership","Dealership rate","DEALER","Online notary plans for car dealerships","Your buyers sign from anywhere by secure video. ID check, recording and digital seal included.","We come to the dealership or your buyers: home, work, hospital or care facility."),
"construction-companies-pricing":ind("companies","Companies","company","Construction company rate","CONTRACTOR","Online notary plans for construction companies",SIG,"We come to the job site, your office or your signers: home, work, hospital or care facility."),
"mortgage-lenders-pricing":ind("lenders","Lenders","lender","Lender rate","LENDER","Online notary plans for mortgage lenders and brokers","Your borrowers sign from anywhere by secure video. ID check, recording and digital seal included.","We come to your office or your borrowers: home, work, hospital or care facility."),
}
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=b.new_page()
    for k,c in DOCS.items():
        open(f"{k}.html","w").write(doc(c))
        pg.goto(f"file:///home/claude/hpdf/{k}.html");pg.wait_for_timeout(1200)
        pg.pdf(path=f"the-homosassa-notary-{k}.pdf",format="Letter",print_background=True)
    b.close()
