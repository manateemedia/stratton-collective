"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { call } from "./api";
import { DeskNav } from "./Desk";

const DOCS = ["Power of attorney", "Will or trust", "Deed", "Vehicle title", "Affidavit"];
const W = [["No, my documents do not need witnesses", "None"], ["Yes, please provide witnesses for me", "We bring them"], ["Yes, but I have my own witnesses that are not related to the signers", "They have their own"]];
const P = [["I have the documents printed", "Yes"], ["I need you the notary to print the documents", "We print them"]];
const Seg = ({ label, opts, v, set, multi }) => <fieldset><legend>{label}</legend><div className="bk-seg">{opts.map((o) => { const [val, t] = Array.isArray(o) ? o : [o, o]; const on = multi ? v.includes(val) : v === val; return <button type="button" key={val} className={on ? "on" : ""} aria-pressed={on} onClick={() => set(multi ? (on ? v.filter((x) => x !== val) : [...v, val]) : val)}>{t}</button>; })}</div></fieldset>;
const EMPTY = { kind: "mobile", name: "", phone: "", email: "", street: "", city: "", unit: "", other: "", pages: "", printed: "", witnesses: "", signers: "1", notes: "", date: "", time: "" };

// The quiz questions on one page, for when the client is on the phone.
export function PhoneBooking() {
  const [a, setA] = useState(EMPTY), [docs, setDocs] = useState([]), [days, setDays] = useState([]), [res, setRes] = useState(null), [err, setErr] = useState(""), [full, setFull] = useState(null), [busy, setBusy] = useState(false), [copied, setCopied] = useState(false);
  const set = (k) => (v) => setA((p) => ({ ...p, [k]: v?.target ? v.target.value : v }));
  useEffect(() => { call("desk", { action: "slots", kind: a.kind }).then((r) => setDays(r.days || [])); }, [a.kind, res]);
  const save = async (fee, overbook) => {
    setErr(""); setFull(null); setBusy(true);
    const r = await call("desk", { action: "new", ...a, doc: [...docs, a.other.trim()].filter(Boolean).join(", "), address: [a.street, a.unit, a.city].map((x) => x.trim()).filter(Boolean).join(", "), fee, overbook });
    setBusy(false);
    if (r.error) return setErr(r.error);
    if (r.full) return setFull({ text: r.full, fee });
    setRes(r); window.scrollTo({ top: 0 });
  };
  const day = days.find((d) => d.date === a.date);
  const to24 = (l) => { const m = l.match(/(\d+):(\d+)\s*(AM|PM)/i); return `${String((Number(m[1]) % 12) + (/pm/i.test(m[3]) ? 12 : 0)).padStart(2, "0")}:${m[2]}`; };
  if (res) return (
    <div className="bk-desk"><DeskNav at="/desk/new" /><div className="bk-card"><h1>{res.booked ? "Booked" : "Saved. Now send the link"}</h1>
      <p>{res.booked ? "No booking fee was asked for. Next, approve the price and pick a notary." : `${a.name.split(" ")[0]}'s time is kept for 24 hours. It books by itself once they pay the $25.`}</p>
      {!res.booked && <><a className="bk-btn" href={`sms:${a.phone.replace(/\D/g, "")}?&body=${encodeURIComponent(res.sms)}`}>Text the payment link</a><button className="bk-line" onClick={async () => { try { await navigator.clipboard.writeText(res.link); setCopied(true); } catch { setErr("Couldn't copy. Press and hold the link instead."); } }}>{copied ? "Copied" : "Copy the link"}</button><p className="bk-url"><a href={res.link}>{res.link}</a></p></>}
      {err && <p className="bk-err">{err}</p>}
      <div className="bk-row"><Link className="bk-line" href={`/desk?job=${res.id}`}>Open this job</Link><button className="bk-line" onClick={() => { setA(EMPTY); setDocs([]); setRes(null); setCopied(false); }}>Book another</button></div></div></div>
  );
  return (
    <div className="bk-desk"><DeskNav at="/desk/new" />
      <form className="bk-card bk-form" onSubmit={(e) => { e.preventDefault(); save(true); }}>
        <h1>Phone booking</h1>
        <Seg label="How are we doing it?" opts={[["mobile", "We go to them"], ["online", "Online by video"]]} v={a.kind} set={set("kind")} />
        <div className="bk-two"><label>Name<input value={a.name} onChange={set("name")} autoComplete="off" required /></label><label>Phone<input type="tel" value={a.phone} onChange={set("phone")} autoComplete="off" required /></label></div>
        <label>Email (optional)<input type="email" value={a.email} onChange={set("email")} autoComplete="off" /></label>
        <Seg label="What are we notarizing?" opts={DOCS} v={docs} set={setDocs} multi />
        <label>Another document<input value={a.other} onChange={set("other")} autoComplete="off" /></label>
        <Seg label="Pages" opts={["1 to 5", "6 to 20", "More than 20", "Not sure"]} v={a.pages} set={set("pages")} />
        {a.kind === "mobile" && <Seg label="Printed already?" opts={P} v={a.printed} set={set("printed")} />}
        <Seg label="Witnesses" opts={W} v={a.witnesses} set={set("witnesses")} />
        <Seg label="People signing" opts={["1", "2", "3", "4 or more"]} v={a.signers} set={set("signers")} />
        {a.kind === "mobile" && <><label>Street address<input value={a.street} onChange={set("street")} autoComplete="off" required /></label><div className="bk-two"><label>City<input value={a.city} onChange={set("city")} autoComplete="off" required /></label><label>Apt, suite or room<input value={a.unit} onChange={set("unit")} autoComplete="off" /></label></div></>}
        <fieldset><legend>When?</legend>
          <div className="bk-days">{days.slice(0, 14).map((d) => <button type="button" key={d.date} className={a.date === d.date ? "on" : ""} onClick={() => setA((p) => ({ ...p, date: d.date, time: "" }))}><b>{d.name}</b><span>{d.day}</span></button>)}</div>
          {day && <div className="bk-times">{day.slots.map((s) => <button type="button" key={s.t} className={a.time === to24(s.label) ? "on" : ""} onClick={() => setA((p) => ({ ...p, time: to24(s.label) }))}>{s.label}</button>)}</div>}
          <div className="bk-two"><label>Or type a date<input type="date" value={a.date} onChange={set("date")} required /></label><label>and time<input type="time" value={a.time} onChange={set("time")} required /></label></div>
          <p className="bk-help">You can type any time, even sooner than 4 hours.</p></fieldset>
        <label>Notes<textarea rows={3} value={a.notes} onChange={set("notes")} /></label>
        {err && <p className="bk-err" role="alert">{err}</p>}
        {full && <div className="bk-sure"><b>{full.text}</b><button type="button" className="bk-btn" disabled={busy} onClick={() => save(full.fee, true)}>Book it anyway</button></div>}
        <button className="bk-btn" disabled={busy}>Save and get the $25 link</button>
        <button type="button" className="bk-line" disabled={busy} onClick={(e) => { if (e.target.form.reportValidity()) save(false); }}>Book without the fee</button>
      </form></div>
  );
}
export function Notaries() {
  const [list, setList] = useState(null), [err, setErr] = useState(""), [link, setLink] = useState(null), [f, setF] = useState({ name: "", email: "", phone: "", areas: "", online: false });
  const load = () => call("desk", { action: "list" }).then((r) => (r.error ? setErr(r.error) : setList(r.notaries)));
  useEffect(() => { load(); }, []);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  return (
    <div className="bk-desk"><DeskNav at="/desk/notaries" />
      {link && <div className="bk-card"><h2>{link.name} is saved</h2><p>They can take jobs right away from the links we send. To see all their jobs in one place, send them this one-time link to choose a password:</p><p className="bk-url">{link.url}</p></div>}
      <div className="bk-card">{!list ? <p className="bk-wait">Loading…</p> : list.map((n) => <div className="bk-person" key={n.id}><span><b>{n.name}{n.active ? "" : " (off)"}</b><small>{[n.phone, n.email, n.areas, n.online && "Online"].filter(Boolean).join(" · ")}</small></span><button className="bk-link" onClick={() => setF({ name: n.name, email: n.email, phone: n.phone || "", areas: n.areas, online: n.online })}>Edit</button><button className="bk-link" onClick={async () => { await call("desk", { action: "notary_active", notary: n.id, active: !n.active }); load(); }}>{n.active ? "Turn off" : "Turn on"}</button></div>)}</div>
      <form className="bk-card bk-form" onSubmit={async (e) => { e.preventDefault(); setErr(""); const r = await call("desk", { action: "notary_save", ...f }); if (r.error) return setErr(r.error); setLink({ name: f.name, url: r.link }); setF({ name: "", email: "", phone: "", areas: "", online: false }); load(); window.scrollTo({ top: 0 }); }}>
        <h2>Add or edit a notary</h2>
        <div className="bk-two"><label>Name<input value={f.name} onChange={set("name")} required /></label><label>Cell phone<input type="tel" value={f.phone} onChange={set("phone")} required /></label></div>
        <label>Email<input type="email" value={f.email} onChange={set("email")} required /></label>
        <label>Towns they cover, with commas between<input value={f.areas} onChange={set("areas")} placeholder="Gainesville, Newberry, Alachua" /></label>
        <label className="bk-check"><input type="checkbox" checked={f.online} onChange={set("online")} /> Does online signings</label>
        {err && <p className="bk-err" role="alert">{err}</p>}
        <button className="bk-btn">Save notary</button>
      </form></div>
  );
}
