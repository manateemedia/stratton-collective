"use client";
import { useMemo, useState } from "react";

const money = (c) => `$${(c / 100).toFixed(c % 100 ? 2 : 0)}`;

export default function BookingForm({ services, urgencies, docTypes, towns, witnessCents, extraSignerCents, phone, phoneHref, cancelled }) {
  const [service, setService] = useState(services[0].key);
  const [urgency, setUrgency] = useState(urgencies[0].key);
  const [signers, setSigners] = useState(1);
  const [witnesses, setWitnesses] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(cancelled ? "Payment was cancelled. Your booking is not confirmed yet." : "");

  const total = useMemo(() => {
    const s = services.find((x) => x.key === service);
    const u = urgencies.find((x) => x.key === urgency);
    if (!s || !u) return 0;
    return (s.flatCents ?? u.cents) + witnesses * witnessCents + Math.max(0, signers - 1) * extraSignerCents;
  }, [service, urgency, signers, witnesses, services, urgencies, witnessCents, extraSignerCents]);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError("");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, service, urgency, signers, witnesses, agree: f.agree === "on" }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok || !d.next) throw new Error(d.error || "Something went wrong. Please try again or call us.");
      window.location.assign(d.next);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  const isJail = service === "jail";
  return (
    <form className="connect-card connect-form" onSubmit={submit}>
      <h2>Book a mobile notary</h2>
      <label>Where is the signing?
        <select value={service} onChange={(e) => setService(e.target.value)}>
          {services.map((s) => <option key={s.key} value={s.key}>{s.label}{s.flatCents ? ` (${money(s.flatCents)} flat)` : ""}</option>)}
        </select>
      </label>
      {!isJail && (
        <label>How soon do you need it?
          <select value={urgency} onChange={(e) => setUrgency(e.target.value)}>
            {urgencies.map((u) => <option key={u.key} value={u.key}>{u.label}: {money(u.cents)}</option>)}
          </select>
        </label>
      )}
      <label>Town or city<input name="town" list="book-towns" required maxLength={80} placeholder="Homosassa" /></label>
      <datalist id="book-towns">{towns.map((t) => <option key={t} value={t} />)}</datalist>
      <label>Street address (and room or unit number)<input name="address" required maxLength={300} autoComplete="street-address" /></label>
      <label>Day and time you would like<input name="requestedTime" required maxLength={120} placeholder="Tuesday Dec 1, around 2pm" /></label>
      <div className="form-row">
        <label>People signing
          <select value={signers} onChange={(e) => setSigners(Number(e.target.value))}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n}>{n}</option>)}</select>
        </label>
        <label>Witnesses we bring ({money(witnessCents)} each)
          <select value={witnesses} onChange={(e) => setWitnesses(Number(e.target.value))}>{[0, 1, 2].map((n) => <option key={n}>{n}</option>)}</select>
        </label>
      </div>
      <label>What are you signing?
        <select name="docType" defaultValue={docTypes[0]}>{docTypes.map((d) => <option key={d}>{d}</option>)}</select>
      </label>
      <label>Anything the notary should know? (optional)<textarea name="notes" rows={3} maxLength={1500} placeholder="Gate code, patient name at the hospital, parking…" /></label>
      <label>Your name<input name="name" required maxLength={120} autoComplete="name" /></label>
      <div className="form-row">
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Mobile phone<input name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      <input name="zq_hp_field" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <label className="check-line"><input type="checkbox" name="agree" required /> Every signer will have a valid government photo ID. I understand the notary cannot give legal advice or explain my documents.</label>
      <p className="book-total">Total: <strong>{money(total)}</strong></p>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-call" type="submit" disabled={busy}>{busy ? "One moment…" : `Book and pay ${money(total)}`}</button>
      <p className="muted small">You pay securely by card. Questions first? Call or text <a href={phoneHref}>{phone}</a>.</p>
    </form>
  );
}
