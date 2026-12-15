"use client";
import { useEffect, useRef, useState } from "react";

// Small interactive pieces for the contact and FAQ pages (Dec 14, 2026).

// "Open now" pill. Hours are 6am to 10pm, 7 days, in the site's own time zone.
export function OpenNow({ tz = "America/New_York", hours = "Open 7 days, 6am to 10pm" }) {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const check = () => {
      try {
        const h = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hour12: false, timeZone: tz }).format(new Date())) % 24;
        setOpen(h >= 6 && h < 22);
      } catch { setOpen(null); }
    };
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, [tz]);
  return (
    <p className={`ct-open ${open ? "is-open" : ""}`}>
      <span className="ct-open-dot" aria-hidden="true" />
      {open === null ? hours : open ? "Open now, until 10pm" : "Closed now. Opens at 6am"}
    </p>
  );
}

// Message form on the contact page. Posts to the same route as the chat's "send a message" box,
// so it lands in the same inbox with the visitor's email as the reply address. Nothing is stored.
export function ContactForm({ phone, phoneHref }) {
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [err, setErr] = useState("");
  const started = useRef(Date.now());

  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const message = String(f.get("message") || "").trim();
    if (!name) return setErr("Please add your name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setErr("Please check your email address.");
    if (message.length < 5) return setErr("Tell us a little about what you need.");
    setErr("");
    setState("sending");
    try {
      const r = await fetch("/api/chat-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact",
          name, email, message,
          phone: String(f.get("phone") || "").trim(),
          doc: String(f.get("doc") || "").trim(),
          when: String(f.get("when") || ""),
          zq_hp_field: String(f.get("zq_hp_field") || ""),
          ms: Date.now() - started.current,
          page: "/contact",
        }),
      });
      setState(r.ok ? "sent" : "error");
    } catch { setState("error"); }
  }

  if (state === "sent") {
    return (
      <div className="ct-form ct-sent" role="status">
        <p className="ct-sent-h">Got it. Thank you.</p>
        <p>We reply by email within 24 hours. Need it sooner? Call or text <a href={phoneHref}>{phone}</a>.</p>
      </div>
    );
  }

  return (
    <form className="ct-form" onSubmit={submit} noValidate>
      <div className="ct-row">
        <label><span className="ct-l">Your name</span><input name="name" autoComplete="name" required /></label>
        <label><span className="ct-l">Email</span><input name="email" type="email" autoComplete="email" inputMode="email" required /></label>
      </div>
      <div className="ct-row">
        <label><span className="ct-l">Phone <i>(optional)</i></span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" /></label>
        <label><span className="ct-l">When do you need it?</span>
          <select name="when" defaultValue="">
            <option value="">Not sure yet</option>
            <option>Today</option>
            <option>Tomorrow</option>
            <option>This week</option>
            <option>Later</option>
          </select>
        </label>
      </div>
      <label><span className="ct-l">What are you signing? <i>(optional)</i></span><input name="doc" placeholder="Power of attorney, deed, affidavit..." /></label>
      <label><span className="ct-l">Your message</span><textarea name="message" rows={4} placeholder="How many people are signing, and where should we meet you?" required /></label>
      <input className="ct-hp" name="zq_hp_field" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {err && <p className="ct-err" role="alert">{err}</p>}
      {state === "error" && <p className="ct-err" role="alert">That did not send. Please call or text <a href={phoneHref}>{phone}</a> instead.</p>}
      <button className="btn btn-ink ct-send" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Send message"}</button>
      <p className="ct-fine">We reply by email within 24 hours. For today or tomorrow, a call or text is faster.</p>
    </form>
  );
}
