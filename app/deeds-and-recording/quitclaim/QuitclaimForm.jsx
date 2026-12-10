"use client";
import { useState } from "react";
import "@/components/account-form.css";

const blank = () => ({ name: "", address: "" });

function People({ label, hint, list, set }) {
  const up = (i, k, v) => set(list.map((p, j) => (j === i ? { ...p, [k]: v } : p)));
  return (
    <fieldset className="qc-set">
      <legend>{label}</legend>
      <p className="fa-note">{hint}</p>
      {list.map((p, i) => (
        <div className="fa-grid" key={i}>
          <label>Full legal name<input required value={p.name} onChange={(e) => up(i, "name", e.target.value)} /></label>
          <label>Mailing address<input required value={p.address} onChange={(e) => up(i, "address", e.target.value)} placeholder="Street, city, state, zip" /></label>
        </div>
      ))}
      <div className="cta-row">
        {list.length < 6 && <button type="button" className="btn btn-line" onClick={() => set([...list, blank()])}>Add another person</button>}
        {list.length > 1 && <button type="button" className="btn btn-line" onClick={() => set(list.slice(0, -1))}>Remove last</button>}
      </div>
    </fieldset>
  );
}

export default function QuitclaimForm() {
  const [f, setF] = useState({ signing: "Online", haveDeed: "Yes", mortgage: "No" });
  const [grantors, setGrantors] = useState([blank()]);
  const [grantees, setGrantees] = useState([blank()]);
  const [state, setState] = useState("idle");
  const field = (k) => ({ value: f[k] || "", onChange: (e) => setF({ ...f, [k]: e.target.value }) });

  async function submit(e) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/deed-draft", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, grantors, grantees }) });
      setState(r.ok ? "done" : "error");
    } catch { setState("error"); }
  }

  if (state === "done") return (
    <div className="fa-done" role="status">
      <h2>We have your answers</h2>
      <p>We are preparing your draft now and will email it to you to review. Nothing is signed or recorded until you approve it.</p>
    </div>
  );

  return (
    <form className="fa-form" onSubmit={submit}>
      <input type="text" name="zq_hp_field" tabIndex={-1} autoComplete="new-password" className="fa-hp" aria-hidden="true" {...field("zq_hp_field")} />
      <fieldset className="qc-set">
        <legend>About you</legend>
        <div className="fa-grid">
          <label>Your name<input required {...field("name")} autoComplete="name" /></label>
          <label>Email<input required type="email" {...field("email")} autoComplete="email" /></label>
          <label>Mobile phone<input required type="tel" {...field("phone")} autoComplete="tel" /></label>
        </div>
      </fieldset>
      <fieldset className="qc-set">
        <legend>The property</legend>
        <div className="fa-grid">
          <label>Florida county<input required {...field("county")} placeholder="Alachua" /></label>
          <label>Property street address<input {...field("propertyAddress")} /></label>
          <label>Parcel number<input {...field("parcel")} placeholder="From your tax bill or the property appraiser" /></label>
          <label>Do you have a copy of the current deed?<select {...field("haveDeed")}><option>Yes</option><option>No</option></select></label>
        </div>
        <label className="fa-full">Legal description<textarea required rows={6} {...field("legal")} placeholder="Copy it exactly from your current deed, word for word." /></label>
        <p className="fa-note">The legal description is not the street address. It is the paragraph on your current deed that describes the land, often starting with a lot and block number.</p>
      </fieldset>
      <People label="Who owns the property now?" hint="Everyone named as an owner on the current deed. These are the people who will sign." list={grantors} set={setGrantors} />
      <People label="Who should be on the new deed?" hint="Every person or entity who will hold the property after this deed." list={grantees} set={setGrantees} />
      <fieldset className="qc-set">
        <legend>The details</legend>
        <label className="fa-full">Wording to appear after the new owners' names, if any<input {...field("vesting")} placeholder="Leave blank if none" /></label>
        <div className="fa-grid">
          <label>Amount being paid for the transfer, in dollars<input required inputMode="decimal" {...field("consideration")} /></label>
          <label>Is there a mortgage on the property?<select {...field("mortgage")}><option>No</option><option>Yes</option><option>Not sure</option></select></label>
          <label>How would you like to sign?<select {...field("signing")}><option>Online</option><option>In person in Alachua County</option></select></label>
        </div>
        <label className="fa-full">Anything else we should know?<textarea rows={3} {...field("notes")} /></label>
      </fieldset>
      <label className="fa-consent">
        <input type="checkbox" required checked={!!f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} />
        <span>I understand Stratton Collective is not a law firm and its staff are not attorneys. They cannot give me legal advice or tell me which document to use. I chose a quitclaim deed myself, and they will type my answers into the form exactly as I wrote them.</span>
      </label>
      {state === "error" && <p className="fa-error" role="alert">Something went wrong sending your answers. Please call or text (352) 443-6272.</p>}
      <button type="submit" className="btn btn-call fa-submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send my answers"}</button>
    </form>
  );
}
