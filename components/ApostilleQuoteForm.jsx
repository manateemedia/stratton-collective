"use client";
import { useState } from "react";
import { DOC_TYPES, STATES } from "@/lib/apostille";
import "./account-form.css";

// Apostille quote request. Posts to /api/apostille-quote, which emails us and the client. Nothing is stored.
function Checks({ name, options, value, onChange }) {
  return (
    <div className="fa-checks">
      {options.map((o) => (
        <label key={o} className="fa-check">
          <input type="checkbox" checked={value.includes(o)} onChange={(e) => onChange(name, e.target.checked ? [...value, o] : value.filter((x) => x !== o))} />
          <span>{o}</span>
        </label>
      ))}
    </div>
  );
}

export default function ApostilleQuoteForm({ phone, phoneHref, email, siteName }) {
  const [f, setF] = useState({ docTypes: [], consent: false });
  const [state, setState] = useState("idle");
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const field = (k) => ({ value: f[k] || "", onChange: (e) => set(k, e.target.value) });

  async function submit(e) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/apostille-quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      if (r.ok) { setState("done"); window.scrollTo({ top: 0, behavior: "smooth" }); } else setState("error");
    } catch { setState("error"); }
  }

  if (state === "done") {
    return (
      <div className="fa-done" role="status">
        <p className="kicker">Quote request sent</p>
        <h1>We're on it</h1>
        <p className="lead">Thanks{f.name ? `, ${f.name.split(" ")[0]}` : ""}. We'll review your documents and reply with a flat price and timeline, usually the same business day.</p>
        <p>We sent a copy of your request to {f.email}. Need it sooner? Call or text <a href={phoneHref}>{phone}</a>.</p>
      </div>
    );
  }

  const mailBody = encodeURIComponent(`Name: ${f.name || ""}\nPhone: ${f.phone || ""}\nCountry: ${f.country || ""}\nState: ${f.issuedState || ""}\nDocuments: ${f.docTypes.join(", ")}\nNumber of documents: ${f.docCount || ""}\nPages: ${f.pages || ""}\nDeadline: ${f.deadline || ""}\n${f.notes || ""}`);

  return (
    <form className="fa-form" onSubmit={submit}>
      <input type="text" name="zq_hp_field" tabIndex={-1} autoComplete="new-password" className="fa-hp" aria-hidden="true" value={f.zq_hp_field || ""} onChange={(e) => set("zq_hp_field", e.target.value)} />

      <fieldset>
        <legend>Your documents</legend>
        <p className="fa-q">What type of documents? *</p>
        <Checks name="docTypes" options={DOC_TYPES} value={f.docTypes} onChange={set} />
        <div className="fa-grid">
          <label>Number of documents *
            <select required {...field("docCount")}><option value="">Choose</option>{["1", "2", "3", "4", "5", "6 to 10", "More than 10"].map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label>Total pages, about
            <select {...field("pages")}><option value="">Choose</option>{["1 to 2", "3 to 5", "6 to 10", "11 to 25", "More than 25", "Not sure"].map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label>State where the documents were issued or notarized *
            <select required {...field("issuedState")}><option value="">Choose</option>{STATES.map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label>Country the documents are going to *<input required {...field("country")} placeholder="Spain, Mexico, Italy..." /></label>
          <label>What will they be used for?
            <select {...field("purpose")}><option value="">Choose</option>{["Citizenship or residency", "Marriage abroad", "Work or teaching visa", "School or university", "Property or inheritance", "Business or company", "Adoption", "Other"].map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label>Do you have the documents in hand?
            <select {...field("haveDocs")}><option value="">Choose</option>{["Yes, original certified copies", "Yes, but only photocopies", "No, I need certified copies ordered", "Not sure"].map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label>Do any need to be notarized first?
            <select {...field("needsNotary")}><option value="">Choose</option>{["Yes", "No, they're already notarized or official", "Not sure"].map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label>Do you need a translation?
            <select {...field("translation")}><option value="">Choose</option>{["No", "Yes", "Not sure"].map((o) => <option key={o}>{o}</option>)}</select>
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Timing and delivery</legend>
        <div className="fa-grid">
          <label>Speed
            <select {...field("speed")}><option value="">Choose</option>{["Standard", "Rush", "Fastest possible"].map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label>Date you need them by<input type="date" {...field("deadline")} /></label>
          <label>Ship the finished documents to
            <select {...field("shipTo")}><option value="">Choose</option>{["Me, in the U.S.", "Me or someone outside the U.S.", "An attorney, school or office", "Not sure yet"].map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label>Delivery city and country<input {...field("shipCity")} placeholder="Austin, USA or Madrid, Spain" /></label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Your contact info</legend>
        <div className="fa-grid">
          <label>Full name *<input required {...field("name")} autoComplete="name" /></label>
          <label>Email *<input required type="email" {...field("email")} autoComplete="email" /></label>
          <label>Phone *<input required type="tel" {...field("phone")} autoComplete="tel" /></label>
          <label>Best way to reach you
            <select {...field("contactPref")}><option value="">Choose</option>{["Text", "Call", "Email"].map((o) => <option key={o}>{o}</option>)}</select>
          </label>
        </div>
        <label className="fa-full">Anything else? (names on the documents, which county or school issued them, questions)<textarea rows={4} {...field("notes")} /></label>
        <p className="fa-note">Please don't upload documents here. After we reply, we'll tell you how to send copies or originals securely.</p>
      </fieldset>

      <label className="fa-consent">
        <input type="checkbox" required checked={f.consent} onChange={(e) => set("consent", e.target.checked)} />
        <span>I agree that {siteName} may contact me by phone, text and email about this quote.</span>
      </label>

      {state === "error" && (
        <p className="fa-error" role="alert">Something went wrong sending your request. Please <a href={`mailto:${email}?subject=${encodeURIComponent("Apostille quote request")}&body=${mailBody}`}>email it to us</a> or call <a href={phoneHref}>{phone}</a>.</p>
      )}
      <button className="btn btn-ink fa-submit" type="submit" disabled={state === "sending" || f.docTypes.length === 0}>{state === "sending" ? "Sending..." : "Get my quote"}</button>
      {f.docTypes.length === 0 && <p className="small muted">Pick at least one document type above.</p>}
    </form>
  );
}
