"use client";
import { useEffect, useState } from "react";
import QuitclaimForm from "../quitclaim/QuitclaimForm";
import "@/components/account-form.css";

// Click-through test of the whole workflow. Everything stays in this browser: no emails, no charges, nothing saved on a server.
import { SITE } from "@/lib/site";

const KEY = "sc-deed-test-run";
const BOOK = { online: SITE.bookOnline, mobile: SITE.bookMobile };
const PRICE = 479, DEPOSIT = 239.5;
const REASONS = ["A name is spelled wrong", "An address is wrong", "The legal description is wrong", "Something else"];
const STAGES = ["Quiz", "Deposit", "Team review", "Customer review", "Balance", "Notarization"];

function fields(o) {
  const list = [["County", "county"], ["Parcel number", "parcel"], ["Legal description", "legal"], ["Wording after new owners' names", "vesting"], ["Amount paid", "consideration"]].map(([label, k]) => ({ label, get: () => o[k] || "", set: (v) => ({ ...o, [k]: v }) }));
  for (const [group, title] of [["grantors", "Current owner"], ["grantees", "New owner"]]) {
    o[group].forEach((p, i) => {
      for (const [k, t] of [["name", "name"], ["address", "address"]]) {
        list.push({ label: `${title} ${i + 1} ${t}`, get: () => p[k], set: (v) => ({ ...o, [group]: o[group].map((x, j) => (j === i ? { ...x, [k]: v } : x)) }) });
      }
    });
  }
  return list;
}

function Draft({ order, final }) {
  const [url, setUrl] = useState("");
  const [err, setErr] = useState(false);
  useEffect(() => {
    let u; setErr(false); setUrl("");
    fetch("/api/deed-preview", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...order, legalPhoto: undefined, final }) })
      .then((r) => (r.ok ? r.blob() : Promise.reject())).then((b) => { u = URL.createObjectURL(b); setUrl(u); }).catch(() => setErr(true));
    return () => u && URL.revokeObjectURL(u);
  }, [order, final]);
  if (err) return <p className="fa-error">The draft could not be built.</p>;
  if (!url) return <p className="muted">Building the document…</p>;
  return (<><iframe className="tr-pdf" src={url} title={final ? "Final deed" : "Draft deed"} /><p className="small"><a href={url} target="_blank" rel="noopener">Open the document in a new tab</a></p></>);
}

export default function TestRun() {
  const [s, setS] = useState(null);
  useEffect(() => { try { setS(JSON.parse(localStorage.getItem(KEY)) || { stage: 0, log: [] }); } catch { setS({ stage: 0, log: [] }); } }, []);
  const save = (n) => { const v = { ...s, ...n, log: n.note ? [...s.log, n.note] : s.log }; delete v.note; setS(v); try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} window.scrollTo({ top: 0, behavior: "smooth" }); };
  const [reason, setReason] = useState(REASONS[0]);
  const [which, setWhich] = useState(0);
  const [fix, setFix] = useState("");
  const [notary, setNotary] = useState("");
  const [legalText, setLegalText] = useState("");
  if (!s) return null;
  const o = s.order;
  const fl = o ? fields(o) : [];
  const who = [0, 1, 3, 4, 5].includes(s.stage) ? "Customer sees this" : "Your team sees this";

  return (
    <div className="tr">
      <p className="tr-flag">Test run. Nothing is emailed, charged or saved. <button type="button" className="tr-link" onClick={() => { try { localStorage.removeItem(KEY); } catch {} setS({ stage: 0, log: [] }); }}>Start over</button></p>
      <ol className="tr-stages">{STAGES.map((t, i) => <li key={t} className={i === s.stage ? "is-now" : i < s.stage ? "is-done" : ""}>{t}</li>)}</ol>
      <p className="tr-who">{s.stage < 6 ? who : ""}</p>

      {s.stage === 0 && (<><h1>Start your quitclaim deed</h1><QuitclaimForm onComplete={(d) => { const { grantors, grantees, ...f } = d; save({ stage: 1, order: { ...f, grantors, grantees }, note: "Customer finished the quiz." }); }} /></>)}

      {s.stage === 1 && (<div className="qz-card"><h2>Pay your deposit to get started</h2><p>Your quitclaim deed is ${PRICE} start to finish. A 50% deposit of ${DEPOSIT.toFixed(2)} starts the work. The balance is due when you approve your draft.</p><p className="fa-note">In the real version this button opens Stripe's secure payment page.</p><button className="btn btn-call" onClick={() => save({ stage: 2, note: `Deposit of $${DEPOSIT.toFixed(2)} paid (simulated). Team alerted.` })}>Pay ${DEPOSIT.toFixed(2)} deposit</button></div>)}

      {s.stage === 2 && (<div className="qz-card"><h2>Draft ready to review: {o.name}</h2>
        <p>Deposit paid. The customer's answers are already in the form. Check for clerical errors, then send it to the customer.</p>
        {s.change && (<div className="tr-change"><strong>The customer asked for a change</strong><p>Reason: {s.change.reason}</p><p>Field: {fl[s.change.which]?.label}</p><p>Their wording: “{s.change.fix}”</p>{s.change.note && <p>Note: {s.change.note}</p>}
          <button className="btn btn-ink" onClick={() => save({ order: fl[s.change.which].set(s.change.fix), change: null, note: `Team applied the customer's wording to "${fl[s.change.which].label}".` })}>Put their wording into the document</button></div>)}
        {o.legalPhoto && !o.legal && (<div className="tr-change"><strong>The customer sent a photo of the legal description</strong><img className="qz-photo" src={o.legalPhoto} alt="Customer photo of the legal description" /><label className="tr-type">Type it exactly as shown<textarea rows={5} value={legalText} onChange={(e) => setLegalText(e.target.value)} /></label>
          <button className="btn btn-ink" disabled={!legalText.trim()} onClick={() => save({ order: { ...o, legal: legalText.trim() }, note: "Team typed the legal description from the customer's photo." })}>Put it into the document</button></div>)}
        <Draft order={o} />
        <div className="cta-row"><button className="btn btn-call" disabled={!!s.change || (o.legalPhoto && !o.legal)} onClick={() => save({ stage: 3, note: "Team approved the draft and sent it to the customer." })}>Approve and send to customer</button></div></div>)}

      {s.stage === 3 && (<div className="qz-card"><h2>Your draft is ready, {o.name}</h2><p>Read it carefully. If everything is right, approve it. If anything is wrong, tell us exactly what it should say.</p>
        <Draft order={o} />
        <div className="cta-row"><button className="btn btn-call" onClick={() => save({ stage: 4, note: "Customer approved the draft." })}>It is correct. Approve</button></div>
        <details className="tr-decline"><summary>Something needs to change</summary>
          <label>What is wrong?<select value={reason} onChange={(e) => setReason(e.target.value)}>{REASONS.map((r) => <option key={r}>{r}</option>)}</select></label>
          <label>Which part?<select value={which} onChange={(e) => setWhich(Number(e.target.value))}>{fl.map((x, i) => <option key={x.label} value={i}>{x.label}</option>)}</select></label>
          <p className="small muted">It says now: {fl[which]?.get() || "(blank)"}</p>
          <label>Type exactly what it should say<textarea rows={3} value={fix} onChange={(e) => setFix(e.target.value)} /></label>
          <button className="btn btn-ink" disabled={!fix.trim()} onClick={() => { save({ stage: 2, change: { reason, which, fix: fix.trim() }, note: `Customer asked for a change: ${reason}. Team alerted.` }); setFix(""); }}>Send my change request</button>
        </details></div>)}

      {s.stage === 4 && (<div className="qz-card"><h2>Pay the balance</h2><p>You approved your draft. The remaining ${(PRICE - DEPOSIT).toFixed(2)} is due now. Then you choose how to get it notarized.</p><p className="fa-note">In the real version this button opens Stripe's secure payment page.</p><button className="btn btn-call" onClick={() => save({ stage: 5, note: `Balance of $${(PRICE - DEPOSIT).toFixed(2)} paid (simulated). Watermark removed.` })}>Pay ${(PRICE - DEPOSIT).toFixed(2)} balance</button></div>)}

      {s.stage === 5 && (<div className="qz-card"><h2>Schedule your notarization</h2><p>Your document is paid in full. Most customers finish with us so the notarization, witnesses and recording are all handled in one visit.</p>
        <div className="qz-choices">
          {[["Online, on a video call", "Recommended. About 15 minutes from your phone or laptop.", BOOK.online], ["In person, we come to you", "Recommended. Anywhere in Alachua County, witnesses included.", BOOK.mobile], ["I will use my own notary", "We email your clean document and you arrange signing yourself.", ""]].map(([c, sub]) => <button key={c} type="button" className={`qz-choice${notary === c ? " is-on" : ""}`} onClick={() => setNotary(c)}><strong>{c}</strong><small>{sub}</small></button>)}
        </div>
        {notary && !notary.startsWith("I will") && (<div className="tr-book"><a className="btn btn-call" href={notary.startsWith("Online") ? BOOK.online : BOOK.mobile} target="_blank" rel="noopener">Pick my appointment time</a><p className="small muted">Opens your Calendly booking page in a new tab.</p></div>)}
        {notary.startsWith("I will") && <p className="fa-note">In the real version the clean document is emailed to the customer here.</p>}
        <button className="btn btn-ink" disabled={!notary} onClick={() => save({ stage: 6, notary, note: `Customer chose: ${notary}. Team alerted.` })}>{notary && !notary.startsWith("I will") ? "I booked my time" : "Continue"}</button></div>)}

      {s.stage === 6 && (<div className="qz-card"><h2>All done</h2><p>Paid in full. Notarization: {s.notary}. This is the clean copy with no watermark.</p><Draft order={o} final /></div>)}

      {s.log.length > 0 && (<div className="tr-log"><h3>What has happened so far</h3><ol>{s.log.map((l, i) => <li key={i}>{l}</li>)}</ol></div>)}
    </div>
  );
}
