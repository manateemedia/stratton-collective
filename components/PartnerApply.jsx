"use client";
import { useState } from "react";
import "./account-form.css";

// Application for the one-firm partnership (/law-firm-partner). Posts to /api/partner-application.
export default function PartnerApply({ phone }) {
  const [f, setF] = useState({ consent: false });
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const field = (k) => ({ value: f[k] || "", onChange: (e) => setF((p) => ({ ...p, [k]: e.target.value })) });

  async function submit(e) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/partner-application", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      setState(r.ok ? "done" : "error");
    } catch { setState("error"); }
  }

  if (state === "done") return (
    <div className="fa-wrap"><div className="fa-done">
      <h2>Application received</h2>
      <p>Thank you. I read every application myself and will reach out if your firm is a fit. Questions? Call or text {phone}.</p>
    </div></div>
  );

  return (
    <div className="fa-wrap">
      <div className="fa-intro">
        <h2>Apply for the spot</h2>
        <p>Takes about two minutes. I review applications in the order they come in.</p>
      </div>
      <form className="fa-form" onSubmit={submit}>
        <input className="fa-hp" tabIndex={-1} autoComplete="off" aria-hidden name="zq_hp_field" {...field("zq_hp_field")} />
        <fieldset>
          <legend>Your firm</legend>
          <div className="fa-grid">
            <label>Firm name<input required {...field("firm")} /></label>
            <label>Website<input type="url" placeholder="https://" {...field("website")} /></label>
            <label>Main practice area<input placeholder="e.g. family law" {...field("practice")} /></label>
            <label>Where are your clients?
              <select {...field("clients")}><option value="">Choose one</option><option>Mostly one state</option><option>Several states</option><option>Nationwide</option></select>
            </label>
            <label>Documents notarized a month
              <select {...field("volume")}><option value="">Choose one</option><option>Under 25</option><option>25 to 100</option><option>100 to 300</option><option>300+</option></select>
            </label>
          </div>
        </fieldset>
        <fieldset>
          <legend>You</legend>
          <div className="fa-grid">
            <label>Your name<input required autoComplete="name" {...field("name")} /></label>
            <label>Your role<input placeholder="e.g. managing partner" {...field("title")} /></label>
            <label>Email<input required type="email" autoComplete="email" {...field("email")} /></label>
            <label>Phone<input required type="tel" autoComplete="tel" minLength={7} {...field("phone")} /></label>
          </div>
          <label className="fa-full">Where do your cases get stuck today?<textarea rows={4} {...field("notes")} /></label>
        </fieldset>
        <label className="fa-consent">
          <input type="checkbox" required checked={f.consent} onChange={(e) => setF((p) => ({ ...p, consent: e.target.checked }))} />
          <span>You may contact me by phone, text and email about this application.</span>
        </label>
        {state === "error" && <p className="fa-error">Something went wrong. Please try again, or call or text {phone}.</p>}
        <button type="submit" className="btn btn-ink fa-submit" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Submit application"}</button>
      </form>
    </div>
  );
}
