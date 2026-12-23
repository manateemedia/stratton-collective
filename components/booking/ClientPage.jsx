"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import TimePicker from "./TimePicker";
import PayBox from "./PayBox";
import { call, money } from "./api";

export default function ClientPage({ j, token, site }) {
  const router = useRouter();
  const [mode, setMode] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const act = async (data) => { setBusy(true); setErr(""); const r = await call("client", { token, ...data }); setBusy(false); if (r.error) return setErr(r.error); setMode(""); router.refresh(); };
  const due = Math.max(0, (j.price || 0) - j.deposit);
  const head = j.status === "cancelled" ? "This appointment is cancelled" : j.status === "hold" ? (j.lapsed ? "Pick your time again" : "One step left: the booking fee") : j.pay === "paid" ? "All paid. Thank you!" : j.pay === "due" ? "Your invoice" : j.status === "done" ? "Thank you!" : j.priceStatus === "sent" ? "Is this price okay?" : "You're booked";
  return (
    <div className="bk-card">
      <p className="bk-eyebrow">Hi {j.first}</p>
      <h1>{head}</h1>
      {!j.lapsed && <dl className="bk-facts">
        <div><dt>When</dt><dd>{j.when}</dd></div>
        <div><dt>Where</dt><dd>{j.kind === "online" ? "Online by video" : j.address}</dd></div>
        {j.doc && <div><dt>Documents</dt><dd>{j.doc}</dd></div>}
        {j.notary && j.status !== "cancelled" && <div><dt>Notary</dt><dd>{j.notary}</dd></div>}
      </dl>}
      {j.lapsed && <><p>We could only keep your time for a little while. Pick a new one and it&apos;s yours.</p><TimePicker kind={j.kind} token={token} phone={site.phone} phoneHref={site.phoneHref} busy={busy} onPick={(start) => act({ action: "move", start })} /></>}
      {j.status === "hold" && !j.lapsed && <PayBox token={token} what="deposit" consent={site.consent} onPaid={() => router.refresh()} />}
      {j.priceStatus === "sent" && j.open && <div className="bk-price"><span>Your total</span><b>{money(j.price)}</b>{j.deposit > 0 && <small>{money(j.deposit)} booking fee paid. {money(due)} due after your appointment.</small>}
        {j.card && <small>When you approve, the card you booked with is charged {money(due)} after your signing.</small>}
        <button className="bk-btn" disabled={busy} onClick={() => act({ action: "approve", cents: j.price })}>Looks good</button><a className="bk-link" href={site.phoneHref}>I have a question: call {site.phone}</a></div>}
      {j.priceStatus === "approved" && j.open && <p className="bk-ok">You approved {money(j.price)}. {j.card ? `The card you booked with is charged the remaining ${money(due)} after your signing.` : `The remaining ${money(due)} is due after your signing.`}</p>}
      {j.priceStatus === "none" && j.open && <p>Next, we&apos;ll send your final price to confirm. Have a valid photo ID ready for every signer, and please don&apos;t sign anything yet.</p>}
      {j.lines && <table className="bk-lines"><tbody>{j.lines.map(([l, c]) => <tr key={l}><td>{l}</td><td>{money(c)}</td></tr>)}<tr className="t"><td>Total</td><td>{money(j.final)}</td></tr>{j.deposit > 0 && <tr><td>Booking fee paid</td><td>-{money(j.deposit)}</td></tr>}<tr className="t"><td>{j.pay === "paid" ? "Balance" : "Balance due"}</td><td>{money(j.pay === "paid" ? 0 : j.balance)}</td></tr></tbody></table>}
      {j.pay === "due" && <PayBox token={token} what="balance" onPaid={() => router.refresh()} />}
      {j.pay === "paid" && <a className="bk-btn" href={site.review} target="_blank" rel="noopener">Leave a quick Google review</a>}
      {err && <p className="bk-err" role="alert">{err}</p>}
      {mode === "move" && <TimePicker kind={j.kind} token={token} phone={site.phone} phoneHref={site.phoneHref} busy={busy} onPick={(start) => act({ action: "move", start })} />}
      {mode === "cancel" && <div className="bk-sure"><b>Cancel this appointment?</b><button className="bk-btn" disabled={busy} onClick={() => act({ action: "cancel" })}>Yes, cancel it</button><button className="bk-line" onClick={() => setMode("")}>Keep it</button></div>}
      {j.open && !mode && <div className="bk-row"><button className="bk-line" onClick={() => setMode("move")}>Change the time</button><button className="bk-line" onClick={() => setMode("cancel")}>Cancel</button></div>}
      <p className="bk-help">Need help? Call or text <a href={site.phoneHref}>{site.phone}</a>.</p>
    </div>
  );
}
