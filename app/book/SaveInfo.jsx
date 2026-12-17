"use client";
import { useRef, useState } from "react";

// "Not ready yet?" Email the visitor our info, or save us straight to their phone contacts.
export default function SaveInfo({ phone, phoneHref }) {
  const [f, setF] = useState({ email: "", name: "", phone: "", need: "", zq_hp_field: "" });
  const [state, setState] = useState("idle");
  const t0 = useRef(Date.now());
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/save-info", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, s: new URLSearchParams(window.location.search).get("s") || "", ms: Date.now() - t0.current }) });
      setState(r.ok ? "done" : "error");
    } catch { setState("error"); }
  }

  if (state === "done") {
    return (
      <div className="bk-save-done" role="status">
        <p className="bk-save-h">Sent! Check your inbox.</p>
        <p>We emailed our info and a contact card to <b>{f.email}</b>. If you don&apos;t see it, check spam.</p>
        <a className="bk-btn bk-btn-call" href="/the-homosassa-notary.vcf">Add us to your contacts</a>
      </div>
    );
  }

  return (
    <form className="bk-save" onSubmit={submit}>
      <div className="bk-save-grid">
        <label>Email *<input type="email" required autoComplete="email" value={f.email} onChange={set("email")} placeholder="you@email.com" /></label>
        <label>First name<input autoComplete="given-name" value={f.name} onChange={set("name")} /></label>
        <label>Phone (optional)<input type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} /></label>
        <label>What will you need notarized? (optional)<input value={f.need} onChange={set("need")} placeholder="Power of attorney, car title..." /></label>
      </div>
      <input className="bk-hp" tabIndex={-1} aria-hidden="true" autoComplete="new-password" name="zq_hp_field" value={f.zq_hp_field} onChange={set("zq_hp_field")} />
      <div className="bk-ctas">
        <button className="bk-btn bk-btn-main" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Email me the info"}</button>
        <a className="bk-btn bk-btn-call" href="/the-homosassa-notary.vcf">Add to contacts</a>
      </div>
      {state === "error" && <p className="bk-save-err">That didn&apos;t send. Call or text <a href={phoneHref}>{phone}</a> and we&apos;ll help.</p>}
      <p className="small muted">One email with our info, that&apos;s it. No mailing list.</p>
    </form>
  );
}
