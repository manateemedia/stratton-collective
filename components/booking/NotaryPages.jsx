"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { call, money } from "./api";

const Count = ({ label, v, set, min }) => (
  <div className="nj-count"><span id={`c-${label}`}>{label}</span><div role="group" aria-labelledby={`c-${label}`}><button type="button" aria-label="One less" disabled={v <= min} onClick={() => set(v - 1)}>&minus;</button><output aria-live="polite">{v}</output><button type="button" aria-label="One more" onClick={() => set(v + 1)}>+</button></div></div>
);
const TITLES = { offer: "Can you take this job?", passed: "You passed on this job", gone: "This job is no longer available", assigned: "It's yours. Text the client hello", confirmed: "Confirmed with the client", on_the_way: "You're on the way", done: "Job finished. Thank you!", cancelled: "This job was cancelled" };

export function NotaryJob({ j, token }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false), [err, setErr] = useState(""), [finish, setFinish] = useState(false);
  const [acts, setActs] = useState(1), [wit, setWit] = useState(0), [same, setSame] = useState(null), [note, setNote] = useState("");
  const act = async (d) => { setBusy(true); setErr(""); const r = await call("notary", { token, ...d }); setBusy(false); if (r.error) { setErr(r.error); return; } setFinish(false); window.scrollTo({ top: 0 }); router.refresh(); };
  const tel = String(j.phone || "").replace(/\D/g, ""), online = j.kind === "online";
  if (["gone", "passed", "cancelled"].includes(j.state)) return <div className="nj"><h1>{TITLES[j.state]}</h1><p>{j.state === "passed" ? "No problem. We'll send you the next one that fits." : "You don't need to do anything."}</p><a className="bk-line" href="/notary-jobs">See my jobs</a></div>;
  const steps = ["assigned", "confirmed", ...(online ? [] : ["on_the_way"]), "done"], at = steps.indexOf(j.state);
  const names = { assigned: "Accepted", confirmed: "Confirmed", on_the_way: "On the way", done: "Done" };
  const bring = [j.witnesses === "bring" && (online ? "Have our witnesses join the call" : "Bring witnesses"), j.print === "bring" && "Print the documents"].filter(Boolean);
  const know = [[j.doc, "Documents"], [j.pages, "Pages"], [j.signers, "People signing"], [j.witnesses === "own" ? "The client has their own" : j.witnesses === "none" ? "None needed" : "", "Witnesses"], [j.print === "have" ? "Already printed" : "", "Printing"], [j.notes, "Notes"]].filter(([v]) => v);
  return (
    <div className="nj">
      <h1>{TITLES[j.state]}</h1>
      {at >= 0 && <ol className="bk-track">{steps.map((s, i) => <li key={s} className={i <= at ? "past" : ""} aria-current={i === at ? "step" : undefined}>{names[s]}</li>)}</ol>}
      {!finish && <>
        <div className="nj-top"><div><b className="nj-time">{j.time}</b><span>{j.day}</span></div><div className="nj-pay"><b>{money(j.pay)}</b><span>you earn</span></div></div>
        <p className="nj-place">{j.address || j.place}</p>
        {j.name && j.state !== "done" && <div className="nj-client"><p><b>{j.name}</b><span>{j.phone}</span></p><div className="bk-reach"><a href={`tel:${tel}`}>Call</a><a href={`sms:${tel}`}>Text</a>{j.address && <a href={`https://maps.google.com/?q=${encodeURIComponent(j.address)}`} target="_blank" rel="noopener">Directions</a>}</div></div>}
        {bring.length > 0 && j.state !== "done" && <div className="nj-bring"><h2>Before you go</h2><ul>{bring.map((b) => <li key={b}>{b}</li>)}</ul></div>}
        <dl className="bk-facts">{know.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
      </>}
      {finish && <div className="nj-finish">
        <Count label="Notarizations (stamps)" v={acts} set={setActs} min={1} />
        <Count label="Witnesses you brought" v={wit} set={setWit} min={0} />
        <fieldset><legend>Did it go as planned?</legend><div className="nj-two"><button type="button" className={same === true ? "on" : ""} aria-pressed={same === true} onClick={() => setSame(true)}>Yes</button><button type="button" className={same === false ? "on" : ""} aria-pressed={same === false} onClick={() => setSame(false)}>No, something changed</button></div></fieldset>
        {same !== null && <label>{same ? "Anything we should know? (optional)" : "What changed?"}<textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} /></label>}
      </div>}
      {j.state === "done" ? <a className="bk-line" href="/notary-jobs">See my jobs</a> : (
        <div className="nj-act">
          {err && <p className="bk-err" role="alert">{err}</p>}
          {finish ? <><button className="bk-btn" disabled={busy} onClick={() => (same === null ? setErr("Did it go as planned?") : act({ action: "done", acts, witnesses: wit, note, asPlanned: same }))}>Finish job</button><button className="bk-link" onClick={() => { setFinish(false); setErr(""); }}>Back</button></>
            : j.state === "offer" ? <><button className="bk-btn" disabled={busy} onClick={() => act({ action: "accept" })}>Accept for {money(j.pay)}</button><button className="bk-line" disabled={busy} onClick={() => act({ action: "pass" })}>Pass</button><p className="bk-help">You&apos;ll see the client&apos;s name, phone and address after you accept.</p></>
            : j.state === "assigned" ? <><a className="bk-btn" href={`sms:${tel}?&body=${encodeURIComponent(j.hello)}`}>Text the client hello</a><button className="bk-line" disabled={busy} onClick={() => act({ action: "confirmed" })}>They confirmed</button></>
            : j.state === "confirmed" && !online ? <><button className="bk-btn" disabled={busy} onClick={() => act({ action: "on_the_way" })}>I&apos;m on my way</button><button className="bk-link" onClick={() => setFinish(true)}>Already done? Finish the job</button></>
            : <button className="bk-btn" onClick={() => { setErr(""); setFinish(true); window.scrollTo({ top: 0 }); }}>The signing is done</button>}
        </div>)}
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
