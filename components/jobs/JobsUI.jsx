"use client";
import { useCallback, useEffect, useState } from "react";

const post = (url, body) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) });
const money = (c) => `$${(c / 100).toFixed(c % 100 ? 2 : 0)}`;
const PAYOUT = { not_due: "", due: "Payout sending", paid: "Paid", paid_test: "Paid (test mode)", waiting_on_notary_stripe: "Set up payouts to receive this", failed: "Payout problem, we are on it" };
const STATUS = { pending_payment: "Waiting for payment", offered: "Offered to notaries", unassigned: "Needs a notary", assigned: "Assigned", completed: "Done", cancelled: "Cancelled" };

// The page a notary lands on from an offer email.
export function OfferCard({ token, summary, taken }) {
  const [state, setState] = useState(taken ? "taken" : "open");
  const [error, setError] = useState("");
  async function act(action) {
    setError("");
    const res = await post("/api/jobs/offer", { token, action });
    const d = await res.json().catch(() => ({}));
    if (res.ok) setState(d.result); else if (res.status === 409) setState("taken"); else setError(d.error || "Something went wrong.");
  }
  return (
    <div className="connect-card">
      <h1 className="portal-h">New signing</h1>
      <pre className="job-summary">{summary}</pre>
      {state === "open" && (
        <div className="portal-actions">
          <button className="btn btn-call" onClick={() => act("accept")}>Accept this signing</button>
          <button className="link-btn" onClick={() => act("decline")}>Pass</button>
        </div>
      )}
      {state === "accepted" && <p className="portal-note"><strong>It is yours.</strong> We emailed you the customer&apos;s name, address and phone. Please call them to confirm the time.</p>}
      {state === "declined" && <p className="muted">You passed on this one. Thanks for letting us know.</p>}
      {state === "taken" && <p className="muted">Another notary already accepted this signing. Faster next time!</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}

// Jobs section inside the notary portal.
export function JobsPanel() {
  const [d, setD] = useState(null);
  const [msg, setMsg] = useState("");
  const load = useCallback(async () => {
    const r = await fetch("/api/portal/jobs", { cache: "no-store" });
    if (r.ok) setD(await r.json());
  }, []);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("payouts") === "done") fetch("/api/portal/payouts").then((r) => r.json()).then((x) => setMsg(x.ready ? `Payouts are on.${x.paid ? ` Sent ${x.paid} waiting payment(s).` : ""}` : "Stripe still needs a few details. Click Set up payouts again.")).then(load);
    load();
    const t = setInterval(load, 15000);
    return () => clearInterval(t);
  }, [load]);

  async function act(action, id) {
    setMsg("");
    if (action === "complete" && !confirm("Mark this signing done? Your payout is sent right away.")) return;
    const r = await post("/api/portal/jobs", { action, id });
    const x = await r.json().catch(() => ({}));
    if (!r.ok) setMsg(x.error || "Something went wrong.");
    load();
  }
  async function setupPayouts() {
    const r = await post("/api/portal/payouts");
    const x = await r.json().catch(() => ({}));
    if (x.url) window.location.assign(x.url); else setMsg(x.error || "Could not open Stripe.");
  }

  if (!d) return null;
  const open = d.mine.filter((j) => j.status === "assigned");
  const done = d.mine.filter((j) => j.status === "completed");
  return (
    <div className="jobs-panel">
      <h2 className="portal-sub">Mobile signings</h2>
      <p className="muted small">Your towns: {d.towns === "*" ? "anywhere in your state" : d.towns}</p>
      {d.payouts.live && !d.payouts.ready && (
        <div className="portal-switch">
          <div><p className="portal-switch-h">Set up payouts</p><p className="muted small">Connect your bank through Stripe once, and every completed signing pays you automatically.</p></div>
          <button className="btn btn-call" onClick={setupPayouts}>{d.payouts.started ? "Finish payout setup" : "Set up payouts"}</button>
        </div>
      )}
      {!d.payouts.live && <p className="portal-note">Test mode: Stripe is not connected yet, so payouts are recorded but no money moves.</p>}
      {msg && <p className="portal-note" role="status">{msg}</p>}

      <h3 className="portal-sub">Open offers ({d.offers.length})</h3>
      {!d.offers.length && <p className="muted">No open offers. New signings in your towns are emailed to you and show here.</p>}
      <ul className="portal-list">
        {d.offers.map((j) => (
          <li key={j.id} className="portal-item">
            <pre className="job-summary">{j.summary}</pre>
            <div className="portal-actions">
              <button className="btn btn-call" onClick={() => act("accept", j.id)}>Accept</button>
              <button className="link-btn" onClick={() => act("decline", j.id)}>Pass</button>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="portal-sub">My upcoming signings ({open.length})</h3>
      {!open.length && <p className="muted">Nothing scheduled.</p>}
      <ul className="portal-list">
        {open.map((j) => (
          <li key={j.id} className="portal-item is-mine">
            <div className="portal-item-main">
              <p className="portal-name">{j.town} · {j.requested_time} <span className="tag">{money(j.notary_cents)}</span></p>
              <p>{j.address}</p>
              <p>{j.customer_name} · <a href={`tel:${j.customer_phone}`}>{j.customer_phone}</a> · {j.customer_email}</p>
              <p className="small">{j.doc_type} · {j.signers} signer(s){j.witnesses ? ` · bring ${j.witnesses} witness(es)` : ""}</p>
              {j.notes && <p className="small">Note: {j.notes}</p>}
            </div>
            <div className="portal-actions"><button className="btn btn-line" onClick={() => act("complete", j.id)}>Mark done</button></div>
          </li>
        ))}
      </ul>

      {done.length > 0 && (
        <>
          <h3 className="portal-sub">Completed</h3>
          <ul className="portal-list portal-past">
            {done.map((j) => <li key={j.id} className="portal-item"><p>{j.town} · {j.customer_name} · {money(j.notary_cents)} · {PAYOUT[j.payout_status] || j.payout_status}</p></li>)}
          </ul>
        </>
      )}
    </div>
  );
}

// Owner jobs board: every job, who has it, payment and payout status.
export function OwnerJobs({ focus }) {
  const [key, setKey] = useState("");
  const [d, setD] = useState(null);
  const [error, setError] = useState("");
  const load = useCallback(async (k = key) => {
    const r = await post("/api/portal/owner-jobs", { adminKey: k });
    const x = await r.json().catch(() => ({}));
    if (r.ok) { setD(x); setError(""); } else setError(x.error || "Could not load jobs.");
  }, [key]);
  async function act(action, id) {
    const r = await post("/api/portal/owner-jobs", { adminKey: key, action, id });
    const x = await r.json().catch(() => ({}));
    setError(r.ok ? (action === "resend" ? `Sent to ${x.offered} notary(ies).` : "") : x.error || "Failed.");
    load();
  }
  if (!d) {
    return (
      <form className="connect-card connect-form portal-narrow" onSubmit={(e) => { e.preventDefault(); load(); }}>
        <h1 className="portal-h">Jobs board</h1>
        <label>Owner key<input type="password" value={key} onChange={(e) => setKey(e.target.value)} required autoComplete="off" /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-ink" type="submit">Open</button>
      </form>
    );
  }
  return (
    <div className="portal">
      <div className="portal-top"><h1 className="portal-h">Jobs board</h1><a className="btn btn-line" href="/notary-portal/team">Add a notary</a></div>
      {error && <p className="portal-note" role="status">{error}</p>}
      <ul className="portal-list">
        {d.jobs.map((j) => (
          <li key={j.id} className={`portal-item ${j.id === focus ? "is-mine" : ""}`}>
            <div className="portal-item-main">
              <p className="portal-name">{j.town}, {j.state} · {j.requested_time} <span className="tag">{money(j.price_cents)}</span> {j.test_mode && <span className="tag tag-soft">test</span>}</p>
              <p className="small">{j.customer_name} · {j.customer_phone} · booked {new Date(j.created_at).toLocaleString()}</p>
              <p className="small"><strong>{STATUS[j.status] || j.status}</strong> · {j.paid ? "paid" : "not paid"} · {j.notary_name ? `notary: ${j.notary_name}` : `offered to ${j.offers}`}{j.payout_status !== "not_due" ? ` · ${PAYOUT[j.payout_status] || j.payout_status}` : ""}</p>
            </div>
            <div className="portal-actions">
              {j.paid && !j.notary_name && j.status !== "cancelled" && <button className="btn btn-call" onClick={() => act("resend", j.id)}>Send to notaries again</button>}
              {["failed", "waiting_on_notary_stripe"].includes(j.payout_status) && <button className="btn btn-line" onClick={() => act("retry_payout", j.id)}>Retry payout</button>}
              {!["completed", "cancelled"].includes(j.status) && <button className="link-btn" onClick={() => act("cancel", j.id)}>Cancel</button>}
            </div>
          </li>
        ))}
      </ul>
      <h2 className="portal-sub">Notaries</h2>
      <ul className="portal-list portal-past">
        {d.notaries.map((n) => <li key={n.id} className="portal-item"><p>{n.name} · {n.states} · towns: {n.towns} · {n.active ? "active" : "invite not used"} · {n.payouts_ready ? "payouts on" : "payouts not set up"}</p></li>)}
      </ul>
    </div>
  );
}
