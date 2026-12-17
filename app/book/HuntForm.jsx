"use client";
import { useRef, useState } from "react";
import { WHERE, NEED, WHEN, WHO } from "@/lib/hunt";

// Quiet, optional Sticker Hunt entry: a small card that opens into a short form.
export default function HuntForm() {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ email: "", name: "", phone: "", textOk: false, where: "", need: "", when: "", who: "", rules: false, zq_hp_field: "" });
  const [state, setState] = useState("idle");
  const [share, setShare] = useState("");
  const t0 = useRef(Date.now());
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const sel = (k, label, list) => (
    <label>{label}<select value={f[k]} onChange={set(k)}><option value="">Choose</option>{list.map((o) => <option key={o}>{o}</option>)}</select></label>
  );

  async function submit(e) {
    e.preventDefault();
    setState("sending");
    const q = new URLSearchParams(window.location.search);
    try {
      const r = await fetch("/api/sticker-hunt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, s: q.get("s") || "", ref: q.get("ref") || "", ms: Date.now() - t0.current }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { setShare(j.share || ""); setState("done"); } else setState(j.error === "closed" ? "closed" : "error");
    } catch { setState("error"); }
  }

  if (state === "done") {
    return (
      <div className="hunt-card" role="status">
        <p className="hunt-h">You&apos;re in! 🎟️</p>
        <p>We emailed your confirmation. Want more chances? Share your link: every friend who enters with it gives you 1 more entry.</p>
        {share && <p className="hunt-share">{share}</p>}
      </div>
    );
  }
  if (state === "closed") return <div className="hunt-card"><p>The Sticker Hunt has ended. Thanks for scanning!</p></div>;

  return (
    <div className="hunt-card">
      {!open ? (
        <button type="button" className="hunt-open" onClick={() => setOpen(true)} aria-expanded="false">
          <span>🎟️</span> Found a sticker? Enter to win a free online notary session
        </button>
      ) : (
        <form onSubmit={submit} className="hunt-form">
          <p className="hunt-h">Homosassa Sticker Hunt 🎟️</p>
          <p className="small">Win a free online notary session. Drawing January 2, 2027. Find more of our sticker designs or share your link for extra entries.</p>
          <div className="hunt-grid">
            <label>Email *<input type="email" required autoComplete="email" value={f.email} onChange={set("email")} /></label>
            <label>First name<input autoComplete="given-name" value={f.name} onChange={set("name")} /></label>
            <label>Phone<input type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} /></label>
            {sel("where", "Where did you find the sticker?", WHERE)}
            {sel("need", "Anything you'll need notarized?", NEED)}
            {sel("when", "When?", WHEN)}
            {sel("who", "Are you in real estate, law or business?", WHO)}
          </div>
          <label className="hunt-check"><input type="checkbox" checked={f.textOk} onChange={set("textOk")} /> Text me if I win</label>
          <label className="hunt-check"><input type="checkbox" required checked={f.rules} onChange={set("rules")} /> I&apos;m 18+ and agree to the <a href="/sticker-hunt-rules" target="_blank">rules</a> *</label>
          <input className="bk-hp" tabIndex={-1} aria-hidden="true" autoComplete="new-password" value={f.zq_hp_field} onChange={set("zq_hp_field")} />
          <button className="bk-btn bk-btn-main" type="submit" disabled={state === "sending"}>{state === "sending" ? "Entering..." : "Enter the drawing"}</button>
          {state === "error" && <p className="bk-save-err">That didn&apos;t go through. Please try again.</p>}
          <p className="small muted">No purchase necessary.</p>
        </form>
      )}
    </div>
  );
}
