"use client";
import { useRef, useState } from "react";
import { industry } from "@/lib/enterprise";
import "./account-form.css";


function Checks({ name, options, value, onChange }) {
  return (
    <div className="fa-checks">
      {options.map((o) => (
        <label key={o} className="fa-check">
          <input type="checkbox" checked={value.includes(o)} onChange={(e) => onChange(name, e.target.checked ? [...value, o] : value.filter((x) => x !== o))} />
          <span>{o}</span>
        </label>
      ))}
    </div>
  );
}

function confetti() {
  if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  document.body.appendChild(c);
  const ctx = c.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
  const colors = ["#a8352b", "#1f2a5c", "#e3be6a", "#6fa8dc", "#ffffff"];
  const parts = Array.from({ length: 90 }, (_, i) => {
    const left = i % 2 === 0;
    return { x: left ? 0 : innerWidth, y: innerHeight * 0.75, vx: (left ? 1 : -1) * (4 + Math.random() * 7), vy: -(9 + Math.random() * 8),
      w: 6 + Math.random() * 5, h: 8 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, color: colors[i % colors.length] };
  });
  const start = performance.now();
  (function frame(t) {
    const life = t - start;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalAlpha = Math.max(0, 1 - life / 1800);
    for (const p of parts) {
      p.vy += 0.35; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.cos(p.r * 2)); ctx.restore();
    }
    if (life < 1800) requestAnimationFrame(frame); else c.remove();
  })(start);
}

export default function AccountForm({ slug = "law-firms", bookSetup = "", phone, phoneHref, email, siteName }) {
  const cfg = industry(slug);
  const F = cfg.form;
  const [f, setF] = useState({ practice: [], docs: [], consent: false });
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const opened = useRef(Date.now()); // how long the form was open, for the spam check
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const field = (k) => ({ value: f[k] || "", onChange: (e) => set(k, e.target.value) });

  async function submit(e) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/firm-application", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, industry: slug, zq_ms: Date.now() - opened.current }) });
      if (r.ok) { setState("done"); confetti(); window.scrollTo({ top: 0, behavior: "smooth" }); } else setState("error");
    } catch { setState("error"); }
  }

  if (state === "done") {
    return (
      <div className="fa-done" role="status">
        <p className="kicker">Account created</p>
        <h1>One last step: your setup call</h1>
        <p className="lead">Thanks{f.name ? `, ${f.name.split(" ")[0]}` : ""}. We have your details for {f.firm || `your ${cfg.org}`}. A 15 minute setup call gets your {cfg.org} ready to send its first signer, and your first 3 signings are free.</p>
        {bookSetup
          ? <><p><a className="btn btn-ink" href={bookSetup}>Book your setup call</a></p><p>The calendar opens tomorrow. Need to start today? Call or text <a href={phoneHref}>{phone}</a> and we will fit you in.</p></>
          : <p>Call or text <a href={phoneHref}>{phone}</a> to pick a time, as soon as tomorrow. Need to start today? Tell us and we will fit you in.</p>}
        <p>We also sent a confirmation to {f.email}.</p>
      </div>
    );
  }

  const mailBody = encodeURIComponent(`${cfg.Org}: ${f.firm || ""}\nContact: ${f.name || ""}\nEmail: ${f.email || ""}\nPhone: ${f.phone || ""}\nSignings a month: ${f.volume || ""}\nDocuments: ${(f.docs || []).join(", ")}\n${f.notes || ""}`);

  return (
    <form className="fa-form" onSubmit={submit}>
      <input type="text" name="zq_hp_field" tabIndex={-1} autoComplete="new-password" className="fa-hp" aria-hidden="true" value={f.zq_hp_field || ""} onChange={(e) => set("zq_hp_field", e.target.value)} />

      <fieldset>
        <legend>Your {cfg.org}</legend>
        <div className="fa-grid">
          <label>{F.orgName} *<input required {...field("firm")} autoComplete="organization" /></label>
          <label>Website<input {...field("website")} placeholder="https://" inputMode="url" /></label>
          <label>Office city *<input required {...field("city")} autoComplete="address-level2" /></label>
          <label>State *<input required {...field("state")} autoComplete="address-level1" /></label>
          <label>{F.sizeLabel}
            <select {...field("attorneys")}><option value="">Choose</option>{F.sizeOptions.map((o) => <option key={o}>{o}</option>)}</select>
          </label>
        </div>
        <p className="fa-q">{F.areaLabel}</p>
        <Checks name="practice" options={F.areas} value={f.practice} onChange={set} />
      </fieldset>

      <fieldset>
        <legend>Main contact</legend>
        <div className="fa-grid">
          <label>Full name *<input required {...field("name")} autoComplete="name" /></label>
          <label>Title<input {...field("title")} placeholder={F.titleHint} /></label>
          <label>Email *<input required type="email" {...field("email")} autoComplete="email" /></label>
          <label>Phone *<input required type="tel" {...field("phone")} autoComplete="tel" /></label>
          <label>Best time to reach you<input {...field("besttime")} placeholder="Weekday mornings" /></label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Your notarizations</legend>
        <p className="fa-q">Documents you send for notarization</p>
        <Checks name="docs" options={F.docs} value={f.docs} onChange={set} />
        <div className="fa-grid">
          <label>{F.volumeLabel} *
            <select required {...field("volume")}><option value="">Choose</option>{F.volume.map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label>Signers per document, usually
            <select {...field("signers")}><option value="">Choose</option><option>1</option><option>2</option><option>3 or more</option></select>
          </label>
          <label>Witnesses needed
            <select {...field("witnesses")}><option value="">Choose</option><option>Never</option><option>Sometimes</option><option>Often</option></select>
          </label>
          <label>{F.whereLabel}
            <select {...field("clients")}><option value="">Choose</option><option>Mostly in our state</option><option>Mix of in state and out of state</option><option>Mostly out of state or abroad</option></select>
          </label>
          <label>When you want to start
            <select {...field("start")}><option value="">Choose</option><option>Right away</option><option>Within 2 weeks</option><option>Within a month</option><option>Just exploring</option></select>
          </label>
          <label>Billing you prefer
            <select {...field("billing")}><option value="">Choose</option><option>Pay per session</option><option>Monthly plan</option><option>Not sure yet</option></select>
          </label>
        </div>
        <label className="fa-full">Anything else we should know?<textarea rows={4} {...field("notes")} /></label>
      </fieldset>

      <label className="fa-consent">
        <input type="checkbox" required checked={f.consent} onChange={(e) => set("consent", e.target.checked)} />
        <span>I agree that {siteName} may contact me by phone, text and email about this account.</span>
      </label>

      {state === "error" && (
        <p className="fa-error" role="alert">Something went wrong sending your request. Please <a href={`mailto:${email}?subject=${encodeURIComponent(`${cfg.Org} account request`)}&body=${mailBody}`}>email it to us</a> or call <a href={phoneHref}>{phone}</a>.</p>
      )}
      <button className="btn btn-ink fa-submit" type="submit" disabled={state === "sending"}>{state === "sending" ? "Creating your account..." : `Create ${cfg.org} account`}</button>
      <p className="small muted">Next step after this form: a 15 minute setup call, as soon as tomorrow. Your first 3 signings are free.</p>
    </form>
  );
}
