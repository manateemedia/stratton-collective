"use client";
import { useEffect, useState } from "react";

export default function ConnectForm({ docTypes, maxFileBytes, phone, phoneHref, bookHref }) {
  const [online, setOnline] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [joinUrl, setJoinUrl] = useState("");

  useEffect(() => {
    fetch("/api/connect/availability", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setOnline(!!d.online))
      .catch(() => setOnline(false));
  }, []);

  async function submit(e) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const file = form.get("document");
    if (file && file.size > maxFileBytes) {
      setError("That file is larger than 4 MB. Please upload a smaller PDF, or call us and we will help.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/connect", { method: "POST", body: form });
      const data = await res.json().catch(() => ({}));
      if (res.status === 409) { setOnline(false); return; }
      if (!res.ok || !data.signerUrl) throw new Error(data.error || "Something went wrong. Please try again.");
      setJoinUrl(data.signerUrl);
      window.location.assign(data.signerUrl);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (joinUrl) {
    return (
      <div className="connect-card">
        <h2>Taking you to your notary…</h2>
        <p>Your session is ready and your notary has been told you are on the way. Have your photo ID with you.</p>
        <a className="btn btn-call" href={joinUrl}>Join your session</a>
      </div>
    );
  }

  if (online === false) {
    return (
      <div className="connect-card">
        <h2>Our online notaries are away right now</h2>
        <p>We are online 7 days a week, 8am to 8pm. Book a time that works for you, or call or text and we will get you in as soon as we can.</p>
        <div className="cta-row">
          <a className="btn btn-ink" href={bookHref}>Book a time</a>
          <a className="btn btn-line" href={phoneHref}>Call or text {phone}</a>
        </div>
      </div>
    );
  }

  return (
    <form className="connect-card connect-form" onSubmit={submit}>
      <p className="connect-status" role="status">
        <span className={`dot ${online ? "dot-on" : ""}`} aria-hidden="true" />
        {online ? "A notary is online and ready now" : "Checking for an available notary…"}
      </p>
      <div className="field-row">
        <label>First name<input name="firstName" required maxLength={50} autoComplete="given-name" /></label>
        <label>Last name<input name="lastName" required maxLength={50} autoComplete="family-name" /></label>
      </div>
      <p className="field-hint">Use your name exactly as it appears on your photo ID.</p>
      <div className="field-row">
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Mobile phone<input name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      <label>What are you signing?
        <select name="docType" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {docTypes.map((d) => <option key={d}>{d}</option>)}
        </select>
      </label>
      <label>Your document (PDF, JPG or PNG, up to 4 MB)
        <input name="document" type="file" required accept="application/pdf,image/jpeg,image/png" />
      </label>
      <p className="field-hint">Do not sign it yet. You sign on the video call with the notary.</p>
      <label>Anything we should know? (optional)
        <textarea name="notes" rows={2} maxLength={500} />
      </label>
      <div className="hp" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-call" type="submit" disabled={busy || !online}>
        {busy ? "Starting your session…" : "Connect me with a notary now"}
      </button>
      <p className="field-hint">Next you will confirm your identity with a photo ID, then meet your notary on live video.</p>
    </form>
  );
}
