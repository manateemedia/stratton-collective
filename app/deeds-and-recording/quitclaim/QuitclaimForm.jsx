"use client";
import { useEffect, useRef, useState } from "react";
import "@/components/account-form.css";

const blank = () => ({ name: "", address: "" });
const filled = (list) => list.length > 0 && list.every((p) => p.name.trim() && p.address.trim() && (!p.byAgent || (p.agent || "").trim()));

const COUNTIES = "Alachua,Baker,Bay,Bradford,Brevard,Broward,Calhoun,Charlotte,Citrus,Clay,Collier,Columbia,DeSoto,Dixie,Duval,Escambia,Flagler,Franklin,Gadsden,Gilchrist,Glades,Gulf,Hamilton,Hardee,Hendry,Hernando,Highlands,Hillsborough,Holmes,Indian River,Jackson,Jefferson,Lafayette,Lake,Lee,Leon,Levy,Liberty,Madison,Manatee,Marion,Martin,Miami-Dade,Monroe,Nassau,Okaloosa,Okeechobee,Orange,Osceola,Palm Beach,Pasco,Pinellas,Polk,Putnam,St. Johns,St. Lucie,Santa Rosa,Sarasota,Seminole,Sumter,Suwannee,Taylor,Union,Volusia,Wakulla,Walton,Washington".split(",");

// Address suggestions as you type, from the free Photon (OpenStreetMap) service. The typed text is always kept,
// so the form still works if the service is slow or down.
function AddressInput({ value, onChange, florida = false, ...props }) {
  const [list, setList] = useState([]);
  const [open, setOpen] = useState(false);
  const timer = useRef(null);
  function type(v) {
    onChange(v);
    clearTimeout(timer.current);
    if (v.trim().length < 5) { setList([]); return; }
    timer.current = setTimeout(async () => {
      try {
        const box = florida ? "&bbox=-87.7,24.3,-79.9,31.1" : "&bbox=-125,24,-66,49.5";
        const r = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(v)}&limit=5&lang=en${box}`);
        const j = await r.json();
        const out = [];
        for (const ft of j.features || []) {
          const a = ft.properties || {};
          if (a.countrycode && a.countrycode !== "US") continue;
          const street = [a.housenumber, a.street || a.name].filter(Boolean).join(" ");
          const line = [street, a.city || a.town || a.village || a.county, [a.state, a.postcode].filter(Boolean).join(" ")].filter(Boolean).join(", ");
          if (street && line && !out.includes(line)) out.push(line);
        }
        setList(out); setOpen(out.length > 0);
      } catch { setList([]); }
    }, 300);
  }
  return (
    <span className="qz-addr">
      <input value={value} onChange={(e) => type(e.target.value)} onBlur={() => setTimeout(() => setOpen(false), 180)} onFocus={() => setOpen(list.length > 0)} autoComplete="off" {...props} />
      {open && (
        <span className="qz-sugg" role="listbox">
          {list.map((x) => <button type="button" role="option" aria-selected="false" key={x} onMouseDown={(e) => { e.preventDefault(); onChange(x); setOpen(false); }}>{x}</button>)}
        </span>
      )}
    </span>
  );
}

// Shrinks a phone photo in the browser so it can be sent with the form.
function shrink(file) {
  return new Promise((done, fail) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1800 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      done(c.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = fail;
    img.src = URL.createObjectURL(file);
  });
}

function People({ list, set, poa = false }) {
  const up = (i, k, v) => set(list.map((p, j) => (j === i ? { ...p, [k]: v } : p)));
  return (
    <div className="qz-people">
      {list.map((p, i) => (
        <div className="qz-person" key={i}>
          {list.length > 1 && <p className="qz-count">Person {i + 1}</p>}
          <label>Full legal name<input value={p.name} onChange={(e) => up(i, "name", e.target.value)} autoFocus={i === 0} /></label>
          <label>Mailing address<AddressInput value={p.address} onChange={(v) => up(i, "address", v)} placeholder="Start typing the address" /></label>
          {poa && (
            <>
              <p className="qz-sub">Who will sign for this owner?</p>
              <div className="qz-pair">
                <button type="button" className={`qz-choice${!p.byAgent ? " is-on" : ""}`} onClick={() => up(i, "byAgent", false)}>The owner will sign</button>
                <button type="button" className={`qz-choice${p.byAgent ? " is-on" : ""}`} onClick={() => up(i, "byAgent", true)}>Someone with power of attorney</button>
              </div>
              {p.byAgent && <label>Full legal name of the person signing under the power of attorney<input value={p.agent || ""} onChange={(e) => up(i, "agent", e.target.value)} /></label>}
            </>
          )}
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
    { q: "Which Florida county is the property in?", ok: () => !!f.county, body: () => (<select className="qz-input" autoFocus value={f.county || ""} onChange={(e) => set("county", e.target.value)}><option value="">Choose a county</option>{COUNTIES.map((c) => <option key={c}>{c}</option>)}</select>) },
    { q: "What is the property's street address?", ok: () => !!f.propertyAddress?.trim(), body: () => <AddressInput florida className="qz-input" autoFocus value={f.propertyAddress || ""} onChange={(v) => set("propertyAddress", v)} placeholder="Start typing the address" /> },
    { q: "What is the parcel number?", hint: "It is on your property tax bill and the county property appraiser's website. You can skip this if you do not have it.", optional: true, has: () => !!f.parcel?.trim(), body: () => input("parcel") },
    { q: "Do you have a copy of the current deed?", ok: () => !!f.haveDeed, body: () => choice("haveDeed", ["Yes", "No"]) },
    { q: "Show us the legal description from your current deed", hint: "This is not the street address. It is the paragraph on your deed that describes the land, often starting with a lot and block number. A clear photo is the easiest way.", ok: () => !!f.legalPhoto || !!f.legal?.trim(), body: () => (
      <div className="qz-legal">
        <label className="btn btn-ink qz-upload">{f.legalPhoto ? "Choose a different photo" : "Take or upload a photo"}<input type="file" accept="image/*" capture="environment" hidden onChange={async (e) => { const file = e.target.files?.[0]; if (file) { try { set("legalPhoto", await shrink(file)); } catch {} } }} /></label>
        {f.legalPhoto && <><img className="qz-photo" src={f.legalPhoto} alt="Your photo of the legal description" /><button type="button" className="tr-link" onClick={() => set("legalPhoto", "")}>Remove photo</button></>}
        <details className="qz-type"><summary>Or type it instead</summary><textarea className="qz-input" rows={6} value={f.legal || ""} onChange={(e) => set("legal", e.target.value)} placeholder="Copy it word for word." /></details>
      </div>
    ) },
    { q: "Who owns the property now?", hint: "List everyone named as an owner on the current deed. If someone holds a power of attorney for an owner and will sign for them, choose that under the owner.", ok: () => filled(grantors), body: () => <People list={grantors} set={setGrantors} poa /> },
    { q: "Who should be on the new deed?", hint: "Every person or entity who will hold the property after this deed.", ok: () => filled(grantees), body: () => <People list={grantees} set={setGrantees} /> },
    { q: "Do you want the deed to say how the new owners will hold the property?", hint: "Some deeds add a short phrase after the new owners' names, for example \u201ca married couple\u201d or \u201cas joint tenants with rights of survivorship\u201d. If you want a phrase, type it exactly as it should appear. We cannot tell you which wording to use, so ask a Florida attorney if you are unsure. Most people can skip this.", optional: true, has: () => !!f.vesting?.trim(), body: () => input("vesting") },
    { q: "How much is being paid for the transfer, in dollars?", hint: "General information: many deeds between family members state a small amount such as $10. The Florida Department of Revenue says a deed that states \u201c$10 or other good and valuable consideration\u201d owes the minimum documentary stamp tax of 70 cents. If money is really changing hands, or the property has a mortgage, the tax can be higher. We cannot tell you what amount to enter.", ok: () => /\d/.test(f.consideration || ""), body: () => input("consideration", { inputMode: "decimal", placeholder: "$" }) },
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
      const j = await r.json().catch(() => ({}));
      setState(r.ok ? (j.preview ? "preview" : "done") : "error");
    } catch { setState("error"); }
  }
  const next = (e) => { e?.preventDefault(); if (!canNext || state === "sending") return; last ? submit() : setI(i + 1); };

  if (state === "done" || state === "preview") return (
    <div className="fa-done" role="status">
      <h2>We have your answers</h2>
      <p>We are preparing your draft now and will email it to you to review. Nothing is signed or recorded until you approve it.</p>
      {state === "preview" && <p className="fa-note">Preview site: your answers were accepted, but emails only send from the live site.</p>}
    </div>
  );

  const review = [
    ["County", f.county], ["Property address", f.propertyAddress], ["Parcel number", f.parcel], ["Legal description", f.legal || (f.legalPhoto ? "Photo attached" : "")],
    ["Current owners", grantors.map((p) => `${p.name}, ${p.address}${p.byAgent ? ` (signing: ${p.agent}, under power of attorney)` : ""}`).join("\n")], ["New owners", grantees.map((p) => `${p.name}, ${p.address}`).join("\n")],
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
