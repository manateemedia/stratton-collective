"use client";
import { useState } from "react";

const post = (url, body) =>
  fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

// A notary opens their invite link and picks a password.
export function SetupForm({ token }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("password") !== f.get("again")) { setError("The two passwords do not match."); return; }
    setBusy(true); setError("");
    const res = await post("/api/portal/setup", { token, password: f.get("password") });
    if (res.ok) { window.location.assign("/notary-portal"); return; }
    setError((await res.json().catch(() => ({}))).error || "Could not save your password.");
    setBusy(false);
  }
  return (
    <form className="connect-card connect-form portal-narrow" onSubmit={submit}>
      <h1 className="portal-h">Set your portal password</h1>
      <label>New password (10 characters or more)<input name="password" type="password" required minLength={10} autoComplete="new-password" /></label>
      <label>Type it again<input name="again" type="password" required minLength={10} autoComplete="new-password" /></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-ink" type="submit" disabled={busy}>{busy ? "Saving…" : "Save and sign in"}</button>
    </form>
  );
}

// Owner only: add a notary and get their one-time setup link.
export function TeamForm() {
  const [error, setError] = useState("");
  const [link, setLink] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError(""); setLink("");
    const f = new FormData(e.currentTarget);
    const res = await post("/api/portal/team", {
      adminKey: f.get("adminKey"), name: f.get("name"), email: f.get("email"), bnEmail: f.get("bnEmail"), states: f.getAll("states"),
      phone: f.get("phone"), towns: f.get("towns"),
    });
    const d = await res.json().catch(() => ({}));
    if (res.ok) setLink(d.setupLink); else setError(d.error || "Could not add the notary.");
    setBusy(false);
  }
  return (
    <form className="connect-card connect-form portal-narrow" onSubmit={submit}>
      <h1 className="portal-h">Add a notary</h1>
      <p className="muted small">Adding someone who already has an account resets their password and gives a new link.</p>
      <label>Owner key<input name="adminKey" type="password" required autoComplete="off" /></label>
      <label>Notary name<input name="name" required maxLength={80} /></label>
      <label>Email they sign in with<input name="email" type="email" required /></label>
      <label>Mobile phone<input name="phone" type="tel" /></label>
      <label>Towns they cover for mobile signings (comma separated, or * for anywhere in the state)
        <input name="towns" placeholder="Homosassa, Crystal River, Inverness" defaultValue="*" maxLength={1000} />
      </label>
      <label>Their BlueNotary email (if different)<input name="bnEmail" type="email" /></label>
      <fieldset className="checks">
        <legend>Which clients can they take?</legend>
        <label><input type="checkbox" name="states" value="FL" /> Florida (Stratton Collective)</label>
        <label><input type="checkbox" name="states" value="TX" /> Texas (The ATX Notary)</label>
      </fieldset>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-ink" type="submit" disabled={busy}>{busy ? "Adding…" : "Add notary"}</button>
      {link && (
        <div className="portal-note">
          <p><strong>Send this one-time link to the notary.</strong> They use it to choose their own password.</p>
          <p className="link-box">{link}</p>
        </div>
      )}
    </form>
  );
}
