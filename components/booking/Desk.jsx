"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { call, money } from "./api";

const dollars = (c) => (c == null ? "" : (c / 100).toFixed(c % 100 ? 2 : 0));
// What needs doing next on a job, in plain words. "you" = waiting on the owner.
export function next(j) {
  if (j.status === "lead") return { group: "lead", text: "Didn't finish booking" };
  if (j.status === "hold") return j.lapsed ? { group: "lead", text: "Never paid the booking fee" } : { group: "wait", text: "Waiting for the booking fee" };
  if (j.status === "cancelled") return { group: "past", text: "Cancelled" };
  if (j.status === "done") return { review: { group: "you", text: "Check the final total" }, charging: { group: "you", text: "Payment needs a look" }, due: { group: "wait", text: "Invoice sent, not paid yet" }, paid: { group: "past", text: j.notary_paid_at ? "Paid. Notary paid" : "Paid. Pay the notary" } }[j.pay_status] || { group: "past", text: "Done" };
  if (j.price_status === "none") return { group: "you", text: "Approve the price" };
  if (j.status === "booked") { const out = (j.offers || []).filter((o) => !o.passed); return out.length ? { group: "wait", text: `Offered to ${out.map((o) => o.name).join(", ")}` } : { group: "you", text: "Pick a notary" }; }
  if (j.price_status === "sent") return { group: "wait", text: "Waiting for the client to approve the price" };
  return { group: "set", text: { assigned: `${j.notary_name} accepted, not confirmed yet`, confirmed: `${j.notary_name} confirmed with the client`, on_the_way: `${j.notary_name} is on the way` }[j.status] };
}
const GROUPS = [["you", "Needs you"], ["wait", "Waiting on someone"], ["set", "All set"], ["lead", "Didn't finish"], ["past", "Finished"]];

export function DeskNav({ at }) { return <nav className="bk-nav">{[["/desk", "Jobs"], ["/desk/new", "Phone booking"], ["/desk/notaries", "Notaries"]].map(([h, t]) => <Link key={h} href={h} className={at === h ? "on" : ""}>{t}</Link>)}</nav>; }

export default function Desk({ focus }) {
  const [d, setD] = useState(null), [err, setErr] = useState(""), [open, setOpen] = useState(focus || "");
  const router = useRouter();
  const load = useCallback(async () => { const r = await call("desk", { action: "list" }); if (r.signedOut) return router.refresh(); if (r.error) return setErr(r.error); setErr(""); setD(r); }, [router]);
  useEffect(() => { load(); const t = setInterval(() => { if (!document.hidden) load(); }, 20000); return () => clearInterval(t); }, [load]);
  const by = useMemo(() => { const m = {}; for (const j of d?.jobs || []) (m[next(j).group] ??= []).push(j); return m; }, [d]);
  return (
    <div className="bk-desk">
      <DeskNav at="/desk" />
      {err && <p className="bk-err">{err}</p>}
      {!d ? <p className="bk-wait">Loading your jobs…</p> : <>
        {!d.texts && <p className="bk-note">Automatic texts aren&apos;t connected yet. Open a job&apos;s messages to send any text from your own phone.</p>}
        {!d.jobs.length && <p>No jobs yet. They show here as soon as someone starts the quiz.</p>}
        {GROUPS.map(([g, title]) => by[g]?.length ? <section key={g} className={`bk-group g-${g}`}><h2>{title} <span>{by[g].length}</span></h2>{by[g].map((j) => <Job key={j.id} j={j} d={d} open={open === j.id} toggle={() => setOpen(open === j.id ? "" : j.id)} reload={load} />)}</section> : null)}
      </>}
    </div>
  );
}

function Job({ j, d, open, toggle, reload }) {
  const n = next(j);
  return (
    <article className={`bk-job ${open ? "open" : ""}`}>
      <button className="bk-job-h" onClick={toggle} aria-expanded={open}>
        <span><b>{j.name || "No name"}</b><small>{j.when || (j.when_pref ? `Wants: ${j.when_pref}` : "No time picked")} · {j.kind === "online" ? "Online" : (j.address || "In person").split(",").pop().trim()}{j.source === "phone" ? " · Phone" : ""}</small></span>
        <em>{n.text}</em>
      </button>
      {open && <Detail j={j} d={d} reload={reload} />}
    </article>
  );
}

function Detail({ j, d, reload }) {
  const [err, setErr] = useState(""), [busy, setBusy] = useState(false), [msgs, setMsgs] = useState(null), [more, setMore] = useState("");
  const price0 = j.price_cents ?? j.suggest.total;
  const [price, setPrice] = useState(dollars(price0));
  const [pay, setPay] = useState(dollars(j.notary_cents ?? Math.round(price0 * 0.6)));
  const [payTouched, setTouched] = useState(false);
  const [picked, setPicked] = useState([]);
  const [final, setFinal] = useState(dollars(j.final_cents ?? j.approved_cents ?? j.price_cents ?? j.suggest.total));
  const act = async (action, data) => { setBusy(true); setErr(""); const r = await call("desk", { action, id: j.id, ...data }); setBusy(false); if (r.error) { setErr(r.error); return; } setMore(""); if (msgs) loadMsgs(); reload(); };
  const loadMsgs = async () => { const r = await call("desk", { action: "messages", id: j.id }); setMsgs(r.messages || []); };
  const city = (j.address || "").toLowerCase();
  const fits = (n) => (j.kind === "online" ? n.online : n.areas.split(",").map((x) => x.trim().toLowerCase()).filter(Boolean).some((a) => city.includes(a)));
  const team = d.notaries.filter((n) => n.active).sort((a, b) => fits(b) - fits(a));
  const live = ["booked", "assigned", "confirmed"].includes(j.status);
  const digits = (j.phone || "").replace(/\D/g, "");
  return (
    <div className="bk-job-b">
      <dl className="bk-facts">
        <div><dt>Phone</dt><dd>{j.phone ? <><a href={`tel:${digits}`}>{j.phone}</a> · <a href={`sms:${digits}`}>Text</a></> : "Not given"}</dd></div>
        <div><dt>Email</dt><dd>{j.email ? <a href={`mailto:${j.email}`}>{j.email}</a> : "Not given"}</dd></div>
        {j.kind !== "online" && <div><dt>Address</dt><dd>{j.address || "Not given"}</dd></div>}
        <div><dt>Documents</dt><dd>{[j.doc, j.pages && `${j.pages} pages`].filter(Boolean).join(", ") || "Not given"}</dd></div>
        <div><dt>Signers</dt><dd>{j.signers || "Not given"}</dd></div>
        <div><dt>Witnesses</dt><dd>{j.witnesses || "Not given"}</dd></div>
        {j.printed && <div><dt>Printing</dt><dd>{j.printed}</dd></div>}
        {j.notes && <div><dt>Notes</dt><dd>{j.notes}</dd></div>}
        {j.status !== "lead" && <div><dt>Booking fee</dt><dd>{j.deposit_paid_at ? `${money(j.deposit_cents)} paid${j.card ? ", card saved" : ""}` : j.status === "hold" ? "Not paid yet" : "Skipped"}</dd></div>}
        {j.status !== "lead" && <div><dt>Client&apos;s page</dt><dd><a href={j.client_link} target="_blank" rel="noopener">Open it</a></dd></div>}
      </dl>

      {live && <div className="bk-step"><h3>1. Price {j.price_status === "approved" ? <i className="ok">Client approved {money(j.approved_cents)}</i> : j.price_status === "sent" ? <i>Sent {money(j.price_cents)}, waiting</i> : null}</h3>
        <p className="bk-sug">Suggested: {j.suggest.lines.map((l) => `${l.label} ${money(l.cents)}`).join(" + ")} = <b>{money(j.suggest.total)}</b></p>
        <div className="bk-inline"><label>Total $<input inputMode="decimal" value={price} onChange={(e) => { setPrice(e.target.value); if (!payTouched && j.notary_cents == null) { const v = Number(e.target.value); if (v >= 0) setPay(dollars(Math.round(v * 60))); } }} /></label><button className="bk-btn" disabled={busy} onClick={() => act("price", { amount: price })}>{j.price_status === "none" ? "Approve and send" : "Send new price"}</button></div></div>}

      {j.status === "booked" && <div className="bk-step"><h3>2. Notary</h3>
        {(j.offers || []).length > 0 && <p className="bk-sug">{j.offers.map((o) => `${o.name}: ${o.passed ? "passed" : "waiting"}`).join(" · ")}</p>}
        <div className="bk-inline"><label>They earn $<input inputMode="decimal" value={pay} onChange={(e) => { setPay(e.target.value); setTouched(true); }} /></label></div>
        <div className="bk-people">{team.map((n) => <label key={n.id}><input type="checkbox" checked={picked.includes(n.id)} onChange={() => setPicked((p) => (p.includes(n.id) ? p.filter((x) => x !== n.id) : [...p, n.id]))} /><span><b>{n.name}</b><small>{fits(n) ? "Covers this" : "Outside their area"}{n.areas ? ` · ${n.areas}` : ""}</small></span></label>)}{!team.length && <p>No notaries yet. <Link href="/desk/notaries">Add one</Link>.</p>}</div>
        <div className="bk-row"><button className="bk-btn" disabled={busy || !picked.length} onClick={() => act("offer", { notaries: picked, pay })}>{picked.length > 1 ? `Offer to ${picked.length} notaries` : "Offer to this notary"}</button><button className="bk-line" disabled={busy || !team.some(fits)} onClick={() => act("offer", { notaries: team.filter(fits).map((n) => n.id), pay })}>Offer to everyone who covers this</button></div></div>}
      {j.notary_name && <div className="bk-step"><h3>Notary: {j.notary_name}</h3><p className="bk-sug">Earns {money(j.notary_cents)}{j.notary_paid_at ? ", paid" : ""}</p>{j.status === "done" && <button className="bk-line" disabled={busy} onClick={() => act("notary_paid")}>{j.notary_paid_at ? "Undo: not paid yet" : "Mark notary as paid"}</button>}</div>}

      {j.status === "done" && <div className="bk-step"><h3>Final total</h3>
        {j.report && <p className="bk-sug">{j.report.acts} notarization{j.report.acts === 1 ? "" : "s"}, {j.report.witnesses} witness{j.report.witnesses === 1 ? "" : "es"}. {j.report.asPlanned ? "Went as planned." : "Something was different."} {j.report.note}</p>}
        {j.pay_status === "review" && <><div className="bk-inline"><label>Total $<input inputMode="decimal" value={final} onChange={(e) => setFinal(e.target.value)} /></label><button className="bk-btn" disabled={busy} onClick={() => act("collect", { amount: final })}>Send for payment</button></div><p className="bk-sug">{j.card && j.approved_cents ? `Up to ${money(j.approved_cents)}, their saved card is charged. More than that, they get a payment link.` : "They get a payment link."}</p></>}
        {j.pay_status === "due" && <div className="bk-row"><button className="bk-line" disabled={busy} onClick={() => act("invoice")}>Send the invoice again</button></div>}
        {j.pay_status === "charging" && <button className="bk-btn" disabled={busy} onClick={() => act("retry")}>Try again</button>}
        {["due", "review"].includes(j.pay_status) && <button className="bk-link" disabled={busy} onClick={() => act("paid_other", { amount: final })}>They paid another way</button>}
        {j.pay_status === "paid" && <p className="bk-ok">Paid {money(j.final_cents)}</p>}</div>}

      {err && <p className="bk-err" role="alert">{err}</p>}
      <div className="bk-row">
        <button className="bk-line" onClick={() => (msgs ? setMsgs(null) : loadMsgs())}>{msgs ? "Hide messages" : "Messages"}</button>
        {live && <button className="bk-line" onClick={() => setMore(more === "move" ? "" : "move")}>Change time</button>}
        {["lead", "hold", "booked", "assigned", "confirmed", "on_the_way"].includes(j.status) && <button className="bk-line" onClick={() => setMore(more === "cancel" ? "" : "cancel")}>{j.status === "lead" ? "Remove" : "Cancel job"}</button>}
      </div>
      {more === "move" && <form className="bk-inline" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.target); act("move", { date: f.get("date"), time: f.get("time") }); }}><label>Date<input type="date" name="date" required /></label><label>Time<input type="time" name="time" required /></label><button className="bk-btn" disabled={busy}>Move it</button></form>}
      {more === "cancel" && <div className="bk-sure"><b>{j.status === "lead" ? "Remove this lead?" : "Cancel this job? The client and notary are told."}</b>{j.deposit_paid_at && <span>The booking fee is not refunded automatically.</span>}<button className="bk-btn" disabled={busy} onClick={() => act("cancel")}>Yes</button></div>}
      {msgs && <div className="bk-msgs">{!msgs.length && <p>No messages yet.</p>}{msgs.map((m) => <details key={m.id}><summary><b>{{ client: "Client", notary: "Notary", owner: "You" }[m.who]}</b> {m.channel} <i className={m.result}>{{ sent: "sent", not_sent: "not sent", failed: "failed", bad_number: "bad number" }[m.result]}</i><small>{m.subject || m.body.slice(0, 70)}</small></summary><p>{m.body}</p>{m.channel === "text" && m.result !== "sent" && <a className="bk-line" href={`sms:${m.address.replace(/\D/g, "")}?&body=${encodeURIComponent(m.body)}`}>Send from my phone</a>}</details>)}</div>}
    </div>
  );
}
