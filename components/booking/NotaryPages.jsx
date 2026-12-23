"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { call, money } from "./api";

export function NotaryJob({ j, token }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false), [err, setErr] = useState(""), [finish, setFinish] = useState(false), [same, setSame] = useState(null);
  const act = async (d) => { setBusy(true); setErr(""); const r = await call("notary", { token, ...d }); setBusy(false); if (r.error) { setErr(r.error); return; } setFinish(false); router.refresh(); };
  const title = { offer: "Can you take this job?", passed: "You passed on this job", gone: "This job is no longer available", assigned: "It's yours. Say hello", confirmed: "Confirmed with the client", on_the_way: "On the way", done: "All done. Thank you!", cancelled: "This job was cancelled" }[j.state];
  const digits = String(j.phone || "").replace(/\D/g, "");
  return (
    <div className="bk-card">
      <p className="bk-eyebrow">{j.kind === "online" ? "Online signing" : "Mobile signing"}</p>
      <h1>{title}</h1>
      {j.state !== "gone" && <>
        <dl className="bk-facts">
          <div><dt>When</dt><dd>{j.when}</dd></div>
          <div><dt>Where</dt><dd>{j.address ? <a href={`https://maps.google.com/?q=${encodeURIComponent(j.address)}`} target="_blank" rel="noopener">{j.address}</a> : j.place}</dd></div>
          {j.name && <div><dt>Client</dt><dd>{j.name}<br /><a href={`tel:${digits}`}>{j.phone}</a></dd></div>}
          <div><dt>Documents</dt><dd>{[j.doc, j.pages && `${j.pages} pages`].filter(Boolean).join(", ") || "Not given"}</dd></div>
          <div><dt>Signers</dt><dd>{j.signers || "1"}</dd></div>
          {j.witnesses && <div><dt>Witnesses</dt><dd>{j.witnesses}</dd></div>}
          {j.printed && <div><dt>Printing</dt><dd>{j.printed}</dd></div>}
          {j.notes && <div><dt>Notes</dt><dd>{j.notes}</dd></div>}
          <div><dt>You earn</dt><dd><b>{money(j.pay)}</b></dd></div>
        </dl>
        {j.state === "offer" && <><button className="bk-btn" disabled={busy} onClick={() => act({ action: "accept" })}>Accept</button><button className="bk-line" disabled={busy} onClick={() => act({ action: "pass" })}>Pass</button><p className="bk-help">The client&apos;s name, phone and address show once you accept.</p></>}
        {j.state === "assigned" && <><a className="bk-btn" href={`sms:${digits}?&body=${encodeURIComponent(j.hello)}`}>Text the client hello</a><button className="bk-line" disabled={busy} onClick={() => act({ action: "confirmed" })}>Confirmed with client</button></>}
        {j.state === "confirmed" && j.kind !== "online" && <button className="bk-btn" disabled={busy} onClick={() => act({ action: "on_the_way" })}>I&apos;m on my way</button>}
        {["assigned", "confirmed", "on_the_way"].includes(j.state) && !finish && <button className={j.state === "on_the_way" || j.kind === "online" ? "bk-btn" : "bk-line"} onClick={() => setFinish(true)}>Signing is done</button>}
        {finish && <form className="bk-form" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.target); if (same === null) return setErr("Did it go as planned?"); act({ action: "done", acts: f.get("acts"), witnesses: f.get("witnesses"), note: f.get("note") || "", asPlanned: same }); }}>
          <label>How many notarizations (stamps)?<input name="acts" type="number" inputMode="numeric" min="1" max="200" required /></label>
          <label>How many witnesses did you bring?<input name="witnesses" type="number" inputMode="numeric" min="0" max="10" defaultValue="0" required /></label>
          <fieldset><legend>Did everything go as planned?</legend><div className="bk-seg"><button type="button" className={same === true ? "on" : ""} aria-pressed={same === true} onClick={() => setSame(true)}>Yes</button><button type="button" className={same === false ? "on" : ""} aria-pressed={same === false} onClick={() => setSame(false)}>Something was different</button></div></fieldset>
          {same !== null && <label>{same ? "Anything we should know? (optional)" : "What was different?"}<textarea name="note" rows={3} required={!same} /></label>}
          <button className="bk-btn" disabled={busy}>Finish job</button>
        </form>}
      </>}
      {err && <p className="bk-err" role="alert">{err}</p>}
      <p className="bk-help"><a href="/notary-jobs">See all my jobs</a></p>
    </div>
  );
}
export function SignIn({ who, setup, demo }) {
  const router = useRouter();
  const [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  const go = async (e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); setBusy(true); const r = await call("login", setup ? { action: "setup", token: setup, ...f } : { who, ...f }); setBusy(false); if (r.error) return setErr(r.error); if (setup) router.push("/notary-jobs"); else router.refresh(); };
  return (
    <form className="bk-card bk-form bk-narrow" onSubmit={go}>
      <h1>{setup ? "Choose your password" : who === "owner" ? "Your job desk" : "Notary sign in"}</h1>
      {who !== "owner" && !setup && <label>Email<input name="email" type="email" autoComplete="username" required /></label>}
      <label>Password<input name="password" type="password" autoComplete={setup ? "new-password" : "current-password"} minLength={setup ? 10 : undefined} required /></label>
      {setup && <p className="bk-help">At least 10 characters.</p>}
      {demo && who === "owner" && <p className="bk-help">This is the demo. The password is <b>demo</b>.</p>}
      {err && <p className="bk-err" role="alert">{err}</p>}
      <button className="bk-btn" disabled={busy}>{setup ? "Save and sign in" : "Sign in"}</button>
    </form>
  );
}
export function SignOut() { const router = useRouter(); return <button className="bk-link" onClick={async () => { await call("login", { action: "out" }); router.refresh(); }}>Sign out</button>; }
