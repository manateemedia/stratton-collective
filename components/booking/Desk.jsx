"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { call, money } from "./api";

const dollars = (c) => (c == null ? "" : (c / 100).toFixed(c % 100 ? 2 : 0));
const toCents = (v) => { const n = Math.round(Number(String(v).replace(/[$,\s]/g, "")) * 100); return n >= 0 && String(v).trim() ? n : null; };
const first = (n) => String(n || "").trim().split(/\s+/)[0] || "them";
const townOf = (j) => (j.kind === "online" ? "Online" : (j.address || "").split(",").map((x) => x.trim()).filter(Boolean).pop() || "In person");

// The one thing that happens next on a job. you: it is waiting on the owner. do: which panel opens.
export function next(j) {
  if (j.status === "lead") return { tab: "lead", text: "Didn't finish booking" };
  if (j.status === "hold") return j.lapsed ? { tab: "lead", text: "Never paid the booking fee" } : { tab: "open", text: "Waiting for the booking fee" };
  if (j.status === "cancelled") return { tab: "past", text: "Cancelled" };
  if (j.status === "done") {
    if (j.pay_status === "review") return { tab: "open", you: true, do: "final", text: "Check the final total" };
    if (j.pay_status === "charging") return { tab: "open", you: true, do: "retry", text: "Payment needs a look" };
    if (j.pay_status === "due") return { tab: "open", do: "due", text: "Invoice sent, not paid yet" };
    return j.notary_paid_at || !j.notary_id ? { tab: "past", text: "Finished" } : { tab: "open", you: true, do: "notarypay", text: `Pay ${j.notary_name}` };
  }
  if (j.price_status === "none") return { tab: "open", you: true, do: "price", text: "Approve the price" };
  if (j.status === "booked") { const out = (j.offers || []).filter((o) => !o.passed); return out.length ? { tab: "open", text: `Waiting for ${out.map((o) => o.name).join(" or ")} to answer` } : { tab: "open", you: true, do: "notary", text: (j.offers || []).length ? "Everyone passed. Pick another notary" : "Pick a notary" }; }
  if (j.price_status === "sent") return { tab: "open", text: `Waiting for ${first(j.name)} to approve ${money(j.price_cents)}` };
  return { tab: "open", ok: true, text: { assigned: `${j.notary_name} is confirming with the client`, confirmed: `All set with ${j.notary_name}`, on_the_way: `${j.notary_name} is on the way` }[j.status] };
}
const TABS = [["open", "Open"], ["lead", "Didn't finish"], ["past", "Finished"]];

export default function Desk({ focus }) {
  const [d, setD] = useState(null), [err, setErr] = useState(""), [sel, setSel] = useState(focus || ""), [tab, setTab] = useState("open"), [wide, setWide] = useState(false);
  const router = useRouter();
  const load = useCallback(async () => { const r = await call("desk", { action: "list" }); if (r.signedOut) return router.refresh(); if (r.error) return setErr(r.error); setErr(""); setD(r); }, [router]);
  useEffect(() => { load(); const t = setInterval(() => { if (!document.hidden) load(); }, 20000); return () => clearInterval(t); }, [load]);
  useEffect(() => { const m = window.matchMedia("(min-width: 960px)"), f = () => setWide(m.matches); f(); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  if (err && !d) return <p className="bk-err">{err}</p>;
  if (!d) return <p className="bk-wait">Loading your jobs…</p>;
  const all = d.jobs.map((j) => ({ ...j, next: next(j) }));
  const list = all.filter((j) => j.next.tab === tab), you = list.filter((j) => j.next.you), rest = list.filter((j) => !j.next.you);
  const byDay = []; for (const j of tab === "past" ? [...rest].reverse() : rest) { const k = j.isToday ? "Today" : j.isTomorrow ? "Tomorrow" : j.day || "No time picked"; const g = byDay.find((x) => x[0] === k); g ? g[1].push(j) : byDay.push([k, [j]]); }
  const cur = all.find((j) => j.id === sel) || (wide ? you[0] || rest[0] : null);
  const row = (j, withDay) => (
    <button key={j.id} className={`dk-row ${cur?.id === j.id ? "on" : ""}`} aria-current={cur?.id === j.id || undefined} onClick={() => { setSel(j.id); if (!wide) window.scrollTo({ top: 0 }); }}>
      <span className="dk-time">{j.time || "No time"}{withDay && j.day && <small>{j.isToday ? "Today" : j.isTomorrow ? "Tomorrow" : j.day.replace(/^(\w{3})\w*, (\w{3})\w*/, "$1, $2")}</small>}</span>
      <span className="dk-who"><b>{j.name || "No name"}</b><small>{townOf(j)}{j.source === "phone" ? ", called in" : ""}</small><em className={j.next.you ? "you" : j.next.ok ? "ok" : ""}>{j.next.text}</em></span>
    </button>);
  return (
    <div className={`dk ${sel && cur ? "dk-has" : ""}`}>
      <div className="dk-list">
        <div className="dk-tabs" role="group" aria-label="Which jobs">{TABS.map(([k, t]) => <button key={k} className={tab === k ? "on" : ""} aria-pressed={tab === k} onClick={() => { setTab(k); setSel(""); }}>{t} <span>{all.filter((j) => j.next.tab === k).length}</span></button>)}</div>
        {!list.length && <p className="dk-empty">{tab === "open" ? "Nothing open right now. New bookings show here by themselves." : tab === "lead" ? "Nobody left partway through." : "Finished jobs will show here."}</p>}
        {you.length > 0 && <section><h2 className="you">Needs you</h2><div className="dk-rows">{you.map((j) => row(j, true))}</div></section>}
        {byDay.map(([k, l]) => <section key={k}><h2>{k}</h2><div className="dk-rows">{l.map((j) => row(j, false))}</div></section>)}
      </div>
      <div className="dk-job">{cur ? <Job key={cur.id} j={cur} d={d} reload={load} back={() => setSel("")} /> : <p className="dk-empty">Pick a job to see it here.</p>}</div>
    </div>
  );
}

const STEPS = ["Booked", "Price", "Notary", "Signing", "Paid"];
function Job({ j, d, reload, back }) {
  const n = j.next, [err, setErr] = useState(""), [busy, setBusy] = useState(false), [panel, setPanel] = useState(""), [msgs, setMsgs] = useState(null);
  const loadMsgs = useCallback(async () => { const r = await call("desk", { action: "messages", id: j.id }); setMsgs(r.messages || []); }, [j.id]);
  useEffect(() => { loadMsgs(); }, [loadMsgs, j.updated_at]);
  const act = async (action, data) => { setBusy(true); setErr(""); const r = await call("desk", { action, id: j.id, ...data }); setBusy(false); if (r.error) { setErr(r.error); return; } setPanel(""); await Promise.all([reload(), loadMsgs()]); };
  const tel = (j.phone || "").replace(/\D/g, "");
  const live = ["booked", "assigned", "confirmed"].includes(j.status);
  const did = [!["lead", "hold"].includes(j.status), j.price_status === "approved", !!j.notary_id, j.status === "done", j.pay_status === "paid"];
  const show = panel || n.do || "";
  const props = { j, d, act, busy };
  const others = [live && show !== "price" && ["price", j.price_status === "none" ? "Approve the price" : "Change the price"], j.status === "booked" && show !== "notary" && ["notary", (j.offers || []).length ? "Offer to someone else" : "Pick a notary"], live && show !== "move" && ["move", "Change the time"], ["lead", "hold", "booked", "assigned", "confirmed", "on_the_way"].includes(j.status) && show !== "cancel" && ["cancel", j.status === "lead" ? "Remove this lead" : "Cancel the job"]].filter(Boolean);
  const facts = [["Documents", j.doc], ["Pages", j.pages], ["People signing", j.signers], ["Witnesses", /provide/i.test(j.witnesses || "") ? "We bring them" : /my own/i.test(j.witnesses || "") ? "They have their own" : j.witnesses ? "None needed" : ""], ["Printing", /print the/i.test(j.printed || "") ? "We print them" : j.printed ? "Already printed" : ""], ["Address", j.kind !== "online" && j.address], ["Notes", j.notes], ["Email", j.email], ["Wanted", j.status === "lead" && j.when_pref],
    ["Booking fee", j.status === "lead" ? "" : j.deposit_paid_at ? `${money(j.deposit_cents)} paid${j.card ? ", card saved" : ""}` : j.status === "hold" ? "Not paid yet" : "Skipped"], ["Total", j.final_cents != null ? money(j.final_cents) : j.price_cents != null ? `${money(j.price_cents)}, ${j.price_status === "approved" ? "approved" : "waiting for approval"}` : ""], ["Notary", j.notary_name && `${j.notary_name}, earns ${money(j.notary_cents)}`]].filter(([, v]) => v);
  return (
    <article className="jb">
      <button className="jb-back" onClick={back}>Back to jobs</button>
      <header><h1>{j.name || "No name"}</h1><p>{j.when || "No time picked"}<br />{j.kind === "online" ? "Online by video" : `Going to ${townOf(j)}`}</p>
        <div className="bk-reach">{tel && <a href={`tel:${tel}`}>Call</a>}{tel && <a href={`sms:${tel}`}>Text</a>}{j.email && <a href={`mailto:${j.email}`}>Email</a>}{j.status !== "lead" && <a href={j.client_link} target="_blank" rel="noopener">Their page</a>}</div></header>
      {!["lead", "cancelled"].includes(j.status) && <ol className="bk-track">{STEPS.map((s, i) => <li key={s} className={did[i] ? "past" : ""}>{s}</li>)}</ol>}
      {show ? <div className="jb-next">
        {show === "price" && <Price {...props} />}
        {show === "notary" && <Pick {...props} />}
        {show === "final" && <Final {...props} />}
        {show === "retry" && <><h2>Payment needs a look</h2><p>Stripe didn&apos;t answer clearly. Trying again is safe and won&apos;t charge them twice.</p><button className="bk-btn" disabled={busy} onClick={() => act("retry")}>Try again</button></>}
        {show === "due" && <><h2>{first(j.name)} owes {money(Math.max(0, j.final_cents - (j.deposit_paid_at ? j.deposit_cents : 0)))}</h2><p>The invoice link was sent. They can pay from their page.</p><button className="bk-btn" disabled={busy} onClick={() => act("invoice")}>Send the invoice again</button><button className="bk-link" disabled={busy} onClick={() => act("paid_other")}>They paid another way</button></>}
        {show === "notarypay" && <><h2>Pay {j.notary_name} {money(j.notary_cents)}</h2><p>The client is all paid up. Pay your notary the way you usually do, then mark it here.</p><button className="bk-btn" disabled={busy} onClick={() => act("notary_paid")}>I paid {first(j.notary_name)}</button></>}
        {show === "move" && <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.target); act("move", { date: f.get("date"), time: f.get("time") }); }}><h2>Change the time</h2>{j.notary_name && <p>{j.notary_name} will be released, and you&apos;ll offer the new time.</p>}<div className="jb-pair"><label>Date<input type="date" name="date" required /></label><label>Time<input type="time" name="time" required /></label></div><button className="bk-btn" disabled={busy}>Change the time</button></form>}
        {show === "cancel" && <><h2>{j.status === "lead" ? "Remove this lead?" : `Cancel ${first(j.name)}'s job?`}</h2><p>{["lead", "hold"].includes(j.status) ? "Nobody is told." : `The client${j.notary_name ? " and the notary are" : " is"} told.`}{j.deposit_paid_at ? " The booking fee isn't refunded by itself." : ""}</p><button className="bk-btn" disabled={busy} onClick={() => act("cancel")}>{j.status === "lead" ? "Remove this lead" : "Cancel the job"}</button></>}
        {panel && <button className="bk-link" onClick={() => { setPanel(""); setErr(""); }}>Never mind</button>}
        {err && <p className="bk-err" role="alert">{err}</p>}
      </div> : <p className={`jb-status ${n.ok ? "ok" : ""}`}>{n.text}</p>}
      {others.length > 0 && <div className="jb-more">{others.map(([k, t]) => <button key={k} onClick={() => { setPanel(k); setErr(""); }}>{t}</button>)}</div>}
      {j.report && <section><h2>Notary&apos;s report</h2><p>{j.report.acts} notarization{j.report.acts === 1 ? "" : "s"} and {j.report.witnesses} witness{j.report.witnesses === 1 ? "" : "es"}. {j.report.asPlanned ? "It went as planned." : "Something changed."} {j.report.note}</p></section>}
      <section><h2>Details</h2><dl className="bk-facts">{facts.map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl></section>
      {msgs?.length > 0 && <section><h2>Messages</h2><div className="bk-msgs">{msgs.filter((m) => m.who !== "owner").map((m) => { const t = m.channel === "text"; return <details key={m.id}><summary><span><b>{t ? "Text" : "Email"} to {m.who === "client" ? first(j.name) : "the notary"}</b><small>{m.subject || m.body.replace(/^[^:]+: /, "").slice(0, 60)}</small></span><i className={m.result}>{{ sent: "Sent", not_sent: "Not sent", failed: "Failed", bad_number: "Bad number" }[m.result]}</i></summary><p>{m.body}</p>{t && m.result !== "sent" && <a className="bk-line" href={`sms:${m.address.replace(/\D/g, "")}?&body=${encodeURIComponent(m.body)}`}>Send from my phone</a>}</details>; })}</div>{!d.texts && <p className="bk-help">Automatic texts aren&apos;t connected yet. Open a text to send it from your phone.</p>}</section>}
    </article>
  );
}

const Money = ({ label, v, set }) => <label className="jb-money">{label}<span><i aria-hidden="true">$</i><input inputMode="decimal" value={v} onChange={(e) => set(e.target.value)} /></span></label>;
function Price({ j, act, busy }) {
  const [v, setV] = useState(dollars(j.price_cents ?? j.suggest.total)), c = toCents(v);
  return <><h2>{j.price_status === "none" ? "Approve the price" : "Change the price"}</h2>
    <table className="bk-lines"><tbody>{j.suggest.lines.map((l) => <tr key={l.label}><td>{l.label}</td><td>{money(l.cents)}</td></tr>)}<tr className="t"><td>Suggested</td><td>{money(j.suggest.total)}</td></tr></tbody></table>
    <Money label="Total to charge" v={v} set={setV} />
    <button className="bk-btn" disabled={busy || c == null} onClick={() => act("price", { amount: v })}>Send {c == null ? "the price" : money(c)} to {first(j.name)}</button></>;
}
function Pick({ j, d, act, busy }) {
  const [pay, setPay] = useState(dollars(j.notary_cents ?? Math.round((j.price_cents ?? j.suggest.total) * 0.6))), [ids, setIds] = useState([]);
  const addr = (j.address || "").toLowerCase();
  const fits = (n) => (j.kind === "online" ? n.online : n.areas.split(",").map((x) => x.trim().toLowerCase()).filter(Boolean).some((a) => addr.includes(a)));
  const team = d.notaries.filter((n) => n.active), yes = team.filter(fits), no = team.filter((n) => !fits(n)), state = (n) => (j.offers || []).find((o) => o.id === n.id);
  const one = (n) => { const o = state(n), on = ids.includes(n.id); return <button type="button" key={n.id} className={on ? "on" : ""} aria-pressed={on} onClick={() => setIds(on ? ids.filter((x) => x !== n.id) : [...ids, n.id])}><b>{n.name}</b><small>{o ? (o.passed ? "Passed" : "Already offered") : n.areas || (n.online ? "Online" : "No towns added")}</small></button>; };
  const c = toCents(pay), amt = c ? ` for ${money(c)}` : "";
  if (!team.length) return <><h2>Pick a notary</h2><p>You haven&apos;t added any notaries yet.</p><Link className="bk-btn" href="/desk/notaries">Add a notary</Link></>;
  return <><h2>Pick a notary</h2>
    {yes.length > 0 && <><h3>{j.kind === "online" ? "They do online signings" : `They cover ${townOf(j)}`}</h3><div className="jb-people">{yes.map(one)}</div></>}
    {no.length > 0 && <details className="jb-else" open={!yes.length}><summary>{yes.length ? `Someone else (${no.length})` : `Nobody covers ${townOf(j)} yet. Pick anyone:`}</summary><div className="jb-people">{no.map(one)}</div></details>}
    <Money label="They earn" v={pay} set={setPay} />
    {ids.length > 0 || yes.length < 2 ? <button className="bk-btn" disabled={busy || !ids.length || !c} onClick={() => act("offer", { notaries: ids, pay })}>{!ids.length ? "Tap a notary first" : ids.length === 1 ? `Offer to ${team.find((n) => n.id === ids[0])?.name}${amt}` : `Offer to ${ids.length} notaries${amt}`}</button>
      : <button className="bk-btn" disabled={busy || !c} onClick={() => act("offer", { notaries: yes.map((n) => n.id), pay })}>Offer to all {yes.length}{amt}</button>}
    <p className="bk-help">{ids.length > 1 || (!ids.length && yes.length > 1) ? "The first to accept gets it." : "They get a link to accept or pass."}</p></>;
}
function Final({ j, act, busy }) {
  const [v, setV] = useState(dollars(j.final_cents ?? j.approved_cents ?? j.price_cents ?? j.suggest.total)), c = toCents(v), dep = j.deposit_paid_at ? j.deposit_cents : 0, due = c == null ? 0 : Math.max(0, c - dep);
  const card = j.card && j.approved_cents && c != null && c <= j.approved_cents;
  return <><h2>Check the final total</h2>
    {j.report && <p>{j.report.asPlanned ? "The signing went as planned." : `The notary said: "${j.report.note}"`}{j.approved_cents ? ` ${first(j.name)} approved ${money(j.approved_cents)}.` : " They never approved a price."}</p>}
    <Money label="Final total" v={v} set={setV} />
    <button className="bk-btn" disabled={busy || c == null} onClick={() => act("collect", { amount: v })}>{card ? `Charge their card ${money(due)}` : `Send an invoice for ${money(due)}`}</button>
    {dep > 0 && <p className="bk-help">{money(dep)} booking fee already taken off.</p>}
    <button className="bk-link" disabled={busy} onClick={() => act("paid_other", { amount: v })}>They paid another way</button></>;
}
