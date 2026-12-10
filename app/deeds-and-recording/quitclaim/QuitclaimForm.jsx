"use client";
import { useEffect, useRef, useState } from "react";
import "@/components/account-form.css";

const blank = () => ({ name: "", address: "" });


const COUNTIES = "Alachua,Baker,Bay,Bradford,Brevard,Broward,Calhoun,Charlotte,Citrus,Clay,Collier,Columbia,DeSoto,Dixie,Duval,Escambia,Flagler,Franklin,Gadsden,Gilchrist,Glades,Gulf,Hamilton,Hardee,Hendry,Hernando,Highlands,Hillsborough,Holmes,Indian River,Jackson,Jefferson,Lafayette,Lake,Lee,Leon,Levy,Liberty,Madison,Manatee,Marion,Martin,Miami-Dade,Monroe,Nassau,Okaloosa,Okeechobee,Orange,Osceola,Palm Beach,Pasco,Pinellas,Polk,Putnam,St. Johns,St. Lucie,Santa Rosa,Sarasota,Seminole,Sumter,Suwannee,Taylor,Union,Volusia,Wakulla,Walton,Washington".split(",");

const STATES = "AL,AK,AZ,AR,CA,CO,CT,DE,DC,FL,GA,HI,ID,IL,IN,IA,KS,KY,LA,ME,MD,MA,MI,MN,MS,MO,MT,NE,NV,NH,NJ,NM,NY,NC,ND,OH,OK,OR,PA,RI,SC,SD,TN,TX,UT,VT,VA,WA,WV,WI,WY".split(",");
const compose = (a) => (a.street && a.city && a.zip ? `${a.street.trim()}, ${a.city.trim()}, ${a.state || "FL"} ${a.zip.trim()}` : "");
const addrOk = (a) => !!a?.street?.trim() && !!a?.city?.trim() && /^\d{5}(-\d{4})?$/.test((a?.zip || "").trim());

// Street, city, state and zip in separate boxes so every address comes in complete.
function AddressFields({ value = {}, onChange, lockState = false, showErr = false, focus = false }) {
  const up = (k, v) => { const n = { state: "FL", ...value, [k]: v }; onChange({ ...n, address: compose(n) }); };
  const zipBad = (showErr || (value.zip || "").length >= 5) && !/^\d{5}(-\d{4})?$/.test((value.zip || "").trim());
  return (
    <div className="qz-addr-grid">
      <label className="qz-a-street">Street address<input value={value.street || ""} onChange={(e) => up("street", e.target.value)} autoComplete="address-line1" autoFocus={focus} aria-invalid={showErr && !value.street?.trim()} /></label>
      <label className="qz-a-city">City<input value={value.city || ""} onChange={(e) => up("city", e.target.value)} autoComplete="address-level2" aria-invalid={showErr && !value.city?.trim()} /></label>
      <label className="qz-a-state">State{lockState ? <input value="FL" readOnly tabIndex={-1} /> : <select value={value.state || "FL"} onChange={(e) => up("state", e.target.value)} autoComplete="address-level1">{STATES.map((x) => <option key={x}>{x}</option>)}</select>}</label>
      <label className="qz-a-zip">Zip code<input value={value.zip || ""} onChange={(e) => up("zip", e.target.value)} inputMode="numeric" maxLength={10} autoComplete="postal-code" aria-invalid={zipBad} />{zipBad && <span className="qz-err" role="alert">Enter a 5 digit zip code.</span>}</label>
    </div>
  );
}

// County picker that opens below the box and filters as you type.
function CountyPicker({ value, onChange }) {
  const [q, setQ] = useState(value || "");
  const [open, setOpen] = useState(!value);
  const shown = COUNTIES.filter((c) => c.toLowerCase().startsWith(q.trim().toLowerCase()));
  return (
    <div className="qz-county">
      <input className="qz-input" autoFocus value={q} placeholder="Type or choose a county" aria-label="County" onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true); onChange(COUNTIES.find((c) => c.toLowerCase() === e.target.value.trim().toLowerCase()) || ""); }} />
      {open && (
        <div className="qz-county-list" role="listbox">
          {shown.map((c) => <button type="button" role="option" aria-selected={c === value} className={c === value ? "is-on" : ""} key={c} onClick={() => { setQ(c); onChange(c); setOpen(false); }}>{c}</button>)}
          {shown.length === 0 && <p className="muted">No Florida county starts with that.</p>}
        </div>
      )}
    </div>
  );
}

// Live camera. Opens the device camera in the page and returns a JPEG.
function Camera({ onShot, onClose }) {
  const video = useRef(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    let stream;
    navigator.mediaDevices?.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 } }, audio: false })
      .then((st) => { stream = st; if (video.current) { video.current.srcObject = st; video.current.play().catch(() => {}); } })
      .catch(() => setErr("We could not open your camera. Allow camera access in your browser, or upload a photo instead."));
    if (!navigator.mediaDevices) setErr("This browser cannot open the camera. Upload a photo instead.");
    return () => stream?.getTracks().forEach((t) => t.stop());
  }, []);
  function snap() {
    const v = video.current; if (!v?.videoWidth) return;
    const k = Math.min(1, 1800 / Math.max(v.videoWidth, v.videoHeight));
    const c = document.createElement("canvas"); c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k);
    c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
    onShot(c.toDataURL("image/jpeg", 0.8));
  }
  return (
    <div className="qz-cam">
      {err ? <p className="fa-error" role="alert">{err}</p> : <video ref={video} playsInline muted />}
      <div className="cta-row">
        {!err && <button type="button" className="btn btn-call" onClick={snap}>Take the photo</button>}
        <button type="button" className="btn btn-line" onClick={onClose}>Cancel</button>
      </div>
    </div>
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

function People({ list, set, poa = false, property, showErr = false }) {
  const up = (i, patch) => set(list.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  return (
    <div className="qz-people">
      {list.map((p, i) => (
        <div className="qz-person" key={i}>
          {list.length > 1 && <p className="qz-count">Person {i + 1}</p>}
          <label>Full legal name<input value={p.name} onChange={(e) => up(i, { name: e.target.value })} autoFocus={i === 0} aria-invalid={showErr && !p.name.trim()} /></label>
          <p className="qz-sub">Mailing address</p>
          {property?.address && (
            <label className="qz-same"><input type="checkbox" checked={!!p.same} onChange={(e) => up(i, e.target.checked ? { same: true, street: property.street, city: property.city, state: "FL", zip: property.zip, address: property.address } : { same: false })} /><span>Same as the property address</span></label>
          )}
          {p.same ? <p className="qz-same-addr">{p.address}</p> : <AddressFields value={p} onChange={(a) => up(i, a)} showErr={showErr} />}
          {poa && (
            <>
              <p className="qz-sub">Who will sign for this owner?</p>
              <div className="qz-pair">
                <button type="button" className={`qz-choice${!p.byAgent ? " is-on" : ""}`} onClick={() => up(i, { byAgent: false })}>The owner will sign</button>
                <button type="button" className={`qz-choice${p.byAgent ? " is-on" : ""}`} onClick={() => up(i, { byAgent: true })}>Someone with power of attorney</button>
              </div>
              {p.byAgent && <label>Full legal name of the person signing under the power of attorney<input value={p.agent || ""} onChange={(e) => up(i, { agent: e.target.value })} /></label>}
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

const filled = (list) => list.length > 0 && list.every((p) => p.name.trim() && (p.same ? !!p.address : addrOk(p)) && (!p.byAgent || (p.agent || "").trim()));

export default function QuitclaimForm({ onComplete, initial }) {
  const [f, setF] = useState(initial?.f || {});
  const [grantors, setGrantors] = useState(initial?.grantors || [blank()]);
  const [grantees, setGrantees] = useState(initial?.grantees || [blank()]);
  const [i, setI] = useState(0);
  const [state, setState] = useState("idle");
  const [cam, setCam] = useState(false);
  const [tried, setTried] = useState(false);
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

  const emailOk = /^[^@\s]+@[^@\s.]+(\.[^@\s.]+)*\.[a-z]{2,}$/i.test((f.email || "").trim());
  const digits = (f.phone || "").replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  const phoneOk = digits.length === 10 && !/^[01]/.test(digits) && !/^(\d)\1{9}$/.test(digits);
  const steps = [
    { q: "Which Florida county is the property in?", ok: () => !!f.county, body: () => <CountyPicker value={f.county} onChange={(v) => set("county", v)} /> },
    { q: "What is the property's address?", ok: () => addrOk(f.prop), body: () => <AddressFields focus lockState value={f.prop} onChange={(a) => setF((x) => ({ ...x, prop: a, propertyAddress: a.address }))} showErr={tried} /> },
    { q: "What is the parcel number?", hint: "It is on your property tax bill and the county property appraiser's website. You can skip this if you do not have it.", optional: true, has: () => !!f.parcel?.trim(), body: () => input("parcel") },
    { q: "Do you have a copy of the current deed?", ok: () => !!f.haveDeed, body: () => choice("haveDeed", ["Yes", "No"]) },
    { q: "Show us the legal description from your current deed", hint: "This is not the street address. It is the paragraph on your deed that describes the land, often starting with a lot and block number. A clear photo is the easiest way.", ok: () => !!f.legalPhoto || !!f.legal?.trim(), body: () => (
      <div className="qz-legal">
        {cam ? <Camera onShot={(d) => { set("legalPhoto", d); setCam(false); }} onClose={() => setCam(false)} /> : (
          <div className="cta-row">
            <button type="button" className="btn btn-ink qz-upload" onClick={() => setCam(true)}>{f.legalPhoto ? "Retake with camera" : "Take a photo now"}</button>
            <label className="btn btn-line qz-upload qz-upload-alt">Upload a photo<input type="file" accept="image/*" hidden onChange={async (e) => { const file = e.target.files?.[0]; if (file) { try { set("legalPhoto", await shrink(file)); } catch {} } }} /></label>
          </div>
        )}
        {f.legalPhoto && !cam && <><img className="qz-photo" src={f.legalPhoto} alt="Your photo of the legal description" /><button type="button" className="tr-link" onClick={() => set("legalPhoto", "")}>Remove photo</button></>}
        <details className="qz-type"><summary>Or type it instead</summary><textarea className="qz-input" rows={6} value={f.legal || ""} onChange={(e) => set("legal", e.target.value)} placeholder="Copy it word for word." /></details>
      </div>
    ) },
    { q: "Who owns the property now?", hint: "List everyone named as an owner on the current deed. If someone holds a power of attorney for an owner and will sign for them, choose that under the owner.", ok: () => filled(grantors), body: () => <People list={grantors} set={setGrantors} poa property={f.prop} showErr={tried} /> },
    { q: "Who should be on the new deed?", hint: "Every person or entity who will hold the property after this deed.", ok: () => filled(grantees), body: () => <People list={grantees} set={setGrantees} property={f.prop} showErr={tried} /> },
    { q: "Do you want the deed to say how the new owners will hold the property?", hint: "Some deeds add a short phrase after the new owners' names, for example \u201ca married couple\u201d or \u201cas joint tenants with rights of survivorship\u201d. If you want a phrase, type it exactly as it should appear. We cannot tell you which wording to use, so ask a Florida attorney if you are unsure. Most people can skip this.", optional: true, has: () => !!f.vesting?.trim(), body: () => input("vesting") },
    { q: "How much is being paid for the transfer, in dollars?", hint: "General information: many deeds between family members state a small amount such as $10. The Florida Department of Revenue says a deed that states \u201c$10 or other good and valuable consideration\u201d owes the minimum documentary stamp tax of 70 cents. If money is really changing hands, or the property has a mortgage, the tax can be higher. We cannot tell you what amount to enter.", ok: () => /\d/.test(f.consideration || ""), body: () => input("consideration", { inputMode: "decimal", placeholder: "$" }) },
    { q: "Is there a mortgage on the property?", ok: () => !!f.mortgage, body: () => choice("mortgage", ["No", "Yes", "Not sure"]) },
    { q: "How would you like to sign?", ok: () => !!f.signing, body: () => choice("signing", ["Online", "In person in Alachua County"]) },
    { q: "Where should we send your draft?", hint: "All three are required. We email your draft and text you when it is ready.", ok: () => !!f.name?.trim() && emailOk && phoneOk, body: () => (
      <div className="qz-person">
        <label>Your name (required)<input autoFocus value={f.name || ""} onChange={(e) => set("name", e.target.value)} autoComplete="name" aria-invalid={tried && !f.name?.trim()} />{tried && !f.name?.trim() && <span className="qz-err" role="alert">Enter your name.</span>}</label>
        <label>Email (required)<input type="email" value={f.email || ""} onChange={(e) => set("email", e.target.value)} autoComplete="email" aria-invalid={tried && !emailOk} />{(tried || f.email) && !emailOk && <span className="qz-err" role="alert">That does not look like an email address. Use the form name@example.com.</span>}</label>
        <label>Mobile phone (required)<input type="tel" value={f.phone || ""} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" aria-invalid={tried && !phoneOk} />{(tried || (f.phone || "").length >= 10) && !phoneOk && <span className="qz-err" role="alert">Enter a 10 digit phone number with area code, like (352) 555-0100.</span>}</label>
      </div>
    ) },
  ];
  const last = i === steps.length;
  const step = steps[i];
  const canNext = last ? !!f.consent && !!f.terms : step.optional || step.ok();

  useEffect(() => { top.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); setTried(false); setCam(false); }, [i]);

  async function submit() {
    if (onComplete) return onComplete({ ...f, grantors, grantees });
    setState("sending");
    try {
      const r = await fetch("/api/deed-draft", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, grantors, grantees }) });
      const j = await r.json().catch(() => ({}));
      setState(r.ok ? (j.preview ? "preview" : "done") : "error");
    } catch { setState("error"); }
  }
  const next = (e) => { e?.preventDefault(); if (state === "sending") return; if (!canNext) { setTried(true); return; } last ? submit() : setI(i + 1); };

  if (state === "done" || state === "preview") return (
    <div className="fa-done" role="status">
      <h2>We have your answers</h2>
      <p>We sent a confirmation to your email. We are preparing your quitclaim deed now and will have your draft back to you within 24 hours most of the time, and 48 hours at the most. Nothing is signed or recorded until you approve it.</p>
      {state === "preview" && <p className="fa-note">Preview site: your answers were accepted, but emails only send from the live site.</p>}
    </div>
  );

  const review = [
    ["County", f.county], ["Property address", f.propertyAddress], ["Parcel number", f.parcel], ["Legal description", f.legal || (f.legalPhoto ? "Photo attached" : "")],
    ["Current owners", grantors.map((p) => `${p.name}, ${p.address}${p.byAgent ? ` (signing: ${p.agent}, under power of attorney)` : ""}`).join("\n")], ["New owners", grantees.map((p) => `${p.name}, ${p.address}`).join("\n")],
    ["Wording after names", f.vesting], ["Amount paid", f.consideration], ["Mortgage", f.mortgage], ["Signing", f.signing], ["Send draft to", [f.name, f.email, f.phone].filter(Boolean).join(", ")],
  ].filter(([, v]) => v);

  return (
    <form className="qz fa-form" onSubmit={next} ref={top} noValidate>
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
          <label className="fa-consent">
            <input type="checkbox" checked={!!f.terms} onChange={(e) => set("terms", e.target.checked)} />
            <span>I have read and agree to the <a href="/deeds-and-recording/terms" target="_blank" rel="noopener">Terms and Service Agreement</a>.</span>
          </label>
          {tried && !(f.consent && f.terms) && <p className="qz-err" role="alert">Please tick both boxes to continue.</p>}
          {state === "error" && <p className="fa-error" role="alert">Something went wrong sending your answers. Please call or text (352) 443-6272.</p>}
        </div>
      ) : (
        <div className="qz-card" key={i}>
          <h2>{step.q}</h2>
          {step.hint && <p className="qz-hint">{step.hint}</p>}
          {step.body()}
          {tried && !canNext && i !== steps.length - 1 && <p className="qz-err" role="alert">Please answer this question to continue.</p>}
        </div>
      )}
      <div className="qz-nav">
        {i > 0 ? <button type="button" className="btn btn-line" onClick={() => setI(i - 1)}>Back</button> : <span />}
        <button type="submit" className="btn btn-call" disabled={state === "sending"}>{last ? (state === "sending" ? "Sending…" : "Send my answers") : step.optional && !step.has() ? "Skip" : "Next"}</button>
      </div>
    </form>
  );
}
