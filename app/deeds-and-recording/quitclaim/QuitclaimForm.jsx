"use client";
import { useEffect, useRef, useState } from "react";
import "@/components/account-form.css";

const blank = () => ({ name: "", address: "" });
const filled = (list) => list.length > 0 && list.every((p) => p.name.trim() && p.address.trim());

function People({ list, set }) {
  const up = (i, k, v) => set(list.map((p, j) => (j === i ? { ...p, [k]: v } : p)));
  return (
    <div className="qz-people">
      {list.map((p, i) => (
        <div className="qz-person" key={i}>
          {list.length > 1 && <p className="qz-count">Person {i + 1}</p>}
          <label>Full legal name<input value={p.name} onChange={(e) => up(i, "name", e.target.value)} autoFocus={i === 0} /></label>
          <label>Mailing address<input value={p.address} onChange={(e) => up(i, "address", e.target.value)} placeholder="Street, city, state, zip" /></label>
        </div>
      ))}
      <div className="cta-row">
        {list.length < 6 && <button type="button" className="btn btn-line" onClick={() => set([...list, blank()])}>Add another person</button>}
        {list.length > 1 && <button type="button" className="btn btn-line" onClick={() => set(list.slice(0, -1))}>Remove last</button>}
      </div>
    </div>
  );
}

export default function QuitclaimForm({ onComplete, initial }) {
  const [f, setF] = useState(initial?.f || {});
  const [grantors, setGrantors] = useState(initial?.grantors || [blank()]);
  const [grantees, setGrantees] = useState(initial?.grantees || [blank()]);
  const [i, setI] = useState(0);
  const [state, setState] = useState("idle");
  const top = useRef(null);
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const input = (k, props = {}) => <input className="qz-input" autoFocus value={f[k] || ""} onChange={(e) => set(k, e.target.value)} {...props} />;
  const choice = (k, options) => (
    <div className="qz-choices">
      {options.map((o) => (
        <button type="button" key={o} className={`qz-choice${f[k] === o ? " is-on" : ""}`} onClick={() => { set(k, o); setTimeout(() => setI((n) => n + 1), 160); }}>{o}</button>
      ))}
    </div>
  );

  const steps = [
    { q: "Which Florida county is the property in?", ok: () => !!f.county?.trim(), body: () => input("county", { placeholder: "Alachua" }) },
    { q: "What is the property's street address?", ok: () => !!f.propertyAddress?.trim(), body: () => input("propertyAddress", { autoComplete: "off" }) },
    { q: "What is the parcel number?", hint: "It is on your property tax bill and the county property appraiser's website. You can skip this if you do not have it.", optional: true, has: () => !!f.parcel?.trim(), body: () => input("parcel") },
    { q: "Do you have a copy of the current deed?", ok: () => !!f.haveDeed, body: () => choice("haveDeed", ["Yes", "No"]) },
    { q: "Type the legal description exactly as it appears on your current deed", hint: "This is not the street address. It is the paragraph that describes the land, often starting with a lot and block number. Copy it word for word.", ok: () => !!f.legal?.trim(), body: () => <textarea className="qz-input" rows={7} autoFocus value={f.legal || ""} onChange={(e) => set("legal", e.target.value)} /> },
    { q: "Who owns the property now?", hint: "Everyone named as an owner on the current deed. These are the people who will sign.", ok: () => filled(grantors), body: () => <People list={grantors} set={setGrantors} /> },
    { q: "Who should be on the new deed?", hint: "Every person or entity who will hold the property after this deed.", ok: () => filled(grantees), body: () => <People list={grantees} set={setGrantees} /> },
    { q: "Is there any wording you want after the new owners' names?", hint: "Type it exactly as you want it to appear, or skip this.", optional: true, has: () => !!f.vesting?.trim(), body: () => input("vesting") },
    { q: "How much is being paid for the transfer, in dollars?", ok: () => /\d/.test(f.consideration || ""), body: () => input("consideration", { inputMode: "decimal", placeholder: "$" }) },
    { q: "Is there a mortgage on the property?", ok: () => !!f.mortgage, body: () => choice("mortgage", ["No", "Yes", "Not sure"]) },
    { q: "How would you like to sign?", ok: () => !!f.signing, body: () => choice("signing", ["Online", "In person in Alachua County"]) },
    { q: "Where should we send your draft?", ok: () => !!f.name?.trim() && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email || "") && (f.phone || "").trim().length >= 7, body: () => (
      <div className="qz-person">
        <label>Your name<input autoFocus value={f.name || ""} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></label>
        <label>Email<input type="email" value={f.email || ""} onChange={(e) => set("email", e.target.value)} autoComplete="email" /></label>
        <label>Mobile phone<input type="tel" value={f.phone || ""} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" /></label>
      </div>
    ) },
  ];
  const last = i === steps.length;
  const step = steps[i];
  const canNext = last ? !!f.consent : step.optional || step.ok();

  useEffect(() => { top.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [i]);

  async function submit() {
    if (onComplete) return onComplete({ ...f, grantors, grantees });
    setState("sending");
    try {
      const r = await fetch("/api/deed-draft", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, grantors, grantees }) });
      setState(r.ok ? "done" : "error");
    } catch { setState("error"); }
  }
  const next = (e) => { e?.preventDefault(); if (!canNext || state === "sending") return; last ? submit() : setI(i + 1); };

  if (state === "done") return (
    <div className="fa-done" role="status">
      <h2>We have your answers</h2>
      <p>We are preparing your draft now and will email it to you to review. Nothing is signed or recorded until you approve it.</p>
    </div>
  );

  const review = [
    ["County", f.county], ["Property address", f.propertyAddress], ["Parcel number", f.parcel], ["Legal description", f.legal],
    ["Current owners", grantors.map((p) => `${p.name}, ${p.address}`).join("\n")], ["New owners", grantees.map((p) => `${p.name}, ${p.address}`).join("\n")],
    ["Wording after names", f.vesting], ["Amount paid", f.consideration], ["Mortgage", f.mortgage], ["Signing", f.signing], ["Send draft to", [f.name, f.email, f.phone].filter(Boolean).join(", ")],
  ].filter(([, v]) => v);

  return (
    <form className="qz fa-form" onSubmit={next} ref={top}>
      <div className="qz-bar" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={i}><span style={{ width: `${(i / steps.length) * 100}%` }} /></div>
      <p className="qz-step">{last ? "Last step" : `Question ${i + 1} of ${steps.length}`}</p>
      {last ? (
        <div className="qz-card">
          <h2>Check your answers</h2>
          <dl className="qz-review">{review.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <label className="fa-consent">
            <input type="checkbox" checked={!!f.consent} onChange={(e) => set("consent", e.target.checked)} />
            <span>I understand Stratton Collective is not a law firm and its staff are not attorneys. They cannot give me legal advice or tell me which document to use. I chose a quitclaim deed myself, and they will type my answers into the form exactly as I wrote them.</span>
          </label>
          {state === "error" && <p className="fa-error" role="alert">Something went wrong sending your answers. Please call or text (352) 443-6272.</p>}
        </div>
      ) : (
        <div className="qz-card" key={i}>
          <h2>{step.q}</h2>
          {step.hint && <p className="qz-hint">{step.hint}</p>}
          {step.body()}
        </div>
      )}
      <div className="qz-nav">
        {i > 0 ? <button type="button" className="btn btn-line" onClick={() => setI(i - 1)}>Back</button> : <span />}
        <button type="submit" className="btn btn-call" disabled={!canNext || state === "sending"}>{last ? (state === "sending" ? "Sending…" : "Send my answers") : step.optional && !step.has() ? "Skip" : "Next"}</button>
      </div>
    </form>
  );
}
