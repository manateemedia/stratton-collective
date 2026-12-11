"use client";
import { useEffect, useRef, useState } from "react";

// Chat-style booking helper in the bottom right corner of every page. A few tap-through questions
// (in person or online, when, how many documents), then name and email, then the Calendly calendar
// with the name and email already filled in. The name and email boxes are marked up for the phone's own
// autofill (one tap fills both), and a returning visitor's details are remembered on their device. The answers are emailed to us at the name and email step
// (app/api/chat-lead), so we can follow up even if the visitor never picks a time.
// Nicolette, Dec 11 2026: always shows "Online now" (a virtual assistant watches the inbox around the clock).
// To pass the quiz answers into Calendly as well, add one question to each Calendly event and set
// SITE.chatAnswerSlot in lib/site.js to its position ("a1" for the first question, "a2" for the second...).
const KIND = { mobile: "In person, we come to you", online: "Online by video" };
const WHEN = ["Today", "Tomorrow", "This week", "Just planning ahead"];
const DOCS = ["1", "2 to 3", "4 or more", "Not sure yet"];
const track = (name, params) => { try { window.gtag && window.gtag("event", name, params || {}); } catch {} };
const seen = () => { try { return sessionStorage.getItem("cq_seen") === "1"; } catch { return false; } };
const markSeen = () => { try { sessionStorage.setItem("cq_seen", "1"); } catch {} };

export default function ChatQuiz({ site }) {
  const [open, setOpen] = useState(false);
  const [tease, setTease] = useState(false);
  const [step, setStep] = useState("kind");
  const [a, setA] = useState({ kind: "", when: "", docs: "" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [err, setErr] = useState("");
  const [ink, setInk] = useState("262f6b");
  const t0 = useRef(0);
  const body = useRef(null);

  useEffect(() => {
    try { const c = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim().replace("#", ""); if (/^[0-9a-f]{6}$/i.test(c)) setInk(c); } catch {}
    try { const me = JSON.parse(localStorage.getItem("cq_me") || "null"); if (me) { setName(me.name || ""); setEmail(me.email || ""); } } catch {}
    if (seen()) return;
    const t = setTimeout(() => setTease(true), 5000);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("cq-open", open);
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("cq-open"); };
  }, [open]);
  useEffect(() => { if (body.current) body.current.scrollTop = body.current.scrollHeight; }, [step, open]);

  const start = () => { setOpen(true); setTease(false); markSeen(); if (!t0.current) t0.current = Date.now(); track("chat_open", { page_path: location.pathname }); };
  const closeTease = (e) => { e.stopPropagation(); setTease(false); markSeen(); };
  const pick = (key, value, next) => { setA((p) => ({ ...p, [key]: value })); setStep(next); track("chat_answer", { question: key, answer: value }); };
  const restart = () => { setA({ kind: "", when: "", docs: "" }); setStep("kind"); setErr(""); };

  const summary = `${KIND[a.kind] || ""} · When: ${a.when} · Documents: ${a.docs}`;
  const base = a.kind === "online" ? site.bookOnline : site.bookMobile;
  const calUrl = () => {
    const q = new URLSearchParams({ name: name.trim(), email: email.trim() });
    if (site.answerSlot) q.set(site.answerSlot, `From the website chat: ${summary}`);
    return `${base}?${q.toString()}`;
  };
  const embedUrl = () => `${calUrl()}&embed_domain=${encodeURIComponent(typeof location === "undefined" ? "" : location.hostname)}&embed_type=Inline&hide_gdpr_banner=1&primary_color=${ink}`;

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return setErr("Please add your name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setErr("Please check your email address.");
    setErr("");
    try { localStorage.setItem("cq_me", JSON.stringify({ name: name.trim(), email: email.trim() })); } catch {}
    setStep("book");
    track("click_book", { link_url: base, page_path: location.pathname, source: "chat" });
    // Fire and forget: the visitor goes straight to the calendar while the lead email sends.
    fetch("/api/chat-lead", {
      method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
      body: JSON.stringify({ name, email, kind: a.kind, when: a.when, docs: a.docs, page: location.pathname + location.search, zq_hp_field: hp, ms: Date.now() - t0.current }),
    }).catch(() => {});
  };

  const Faces = ({ small }) => (
    <span className={`cq-faces ${small ? "cq-faces-sm" : ""}`} aria-hidden="true">
      <img src="/team/nicolette-sm.jpg" alt="" width="44" height="44" />
      <img src="/team/tara-sm.jpg" alt="" width="44" height="44" />
      <img src="/team/chad-sm.jpg" alt="" width="44" height="44" />
      <i className="cq-dot" />
    </span>
  );
  const Us = ({ children }) => <div className="cq-msg cq-us">{children}</div>;
  const Me = ({ children }) => <div className="cq-msg cq-me">{children}</div>;
  const Opts = ({ children }) => <div className="cq-opts">{children}</div>;
  const past = (s) => ["kind", "how", "when", "today", "docs", "contact", "book"].indexOf(step) > ["kind", "how", "when", "today", "docs", "contact", "book"].indexOf(s);

  return (
    <div className="cq">
      {!open && tease && (
        <div className="cq-tease" role="status" onClick={start}>
          <button className="cq-tease-x" aria-label="Dismiss" onClick={closeTease}>×</button>
          <b>Hi, we&apos;re Nicolette, Tara and Chad 👋</b>
          <span>Need something notarized? Answer 3 quick questions and pick your time.</span>
        </div>
      )}
      {!open && (
        <button className="cq-launch" onClick={start} aria-haspopup="dialog" aria-label="Chat with us to book a notary. We are online now.">
          <Faces />
          <span className="cq-launch-t"><b>Chat with us</b><small>Online now</small></span>
        </button>
      )}
      {open && (
        <div className={`cq-panel ${step === "book" ? "cq-panel-book" : ""}`} role="dialog" aria-label={`Book with ${site.name}`}>
          <div className="cq-head">
            <Faces small />
            <div className="cq-head-t"><b>Nicolette, Tara and Chad</b><small><i className="cq-dot-in" /> Online now · {site.name}</small></div>
            <button className="cq-x" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </div>
          <div className="cq-body" ref={body}>
            <Us>Hi! Thanks for stopping by. Let&apos;s get you booked. <b>Would you like us to come to you, or sign online by video?</b></Us>
            {step === "kind" && (
              <Opts>
                <button onClick={() => pick("kind", "mobile", "when")}>Come to me</button>
                <button onClick={() => pick("kind", "online", "when")}>Online by video</button>
                <button onClick={() => setStep("how")}>Open to online. How does it work?</button>
              </Opts>
            )}
            {step === "how" && (
              <>
                <Me>How does online work?</Me>
                <Us>It&apos;s simple:<br />1. Pick a time and upload your document.<br />2. Join the video call from your phone or computer with your photo ID.<br />3. You sign on screen, we notarize, and your document is emailed back in minutes.</Us>
                <Opts>
                  <button onClick={() => pick("kind", "online", "when")}>Great, let&apos;s do online</button>
                  <button onClick={() => pick("kind", "mobile", "when")}>I&apos;d rather meet in person</button>
                </Opts>
              </>
            )}
            {past("how") && a.kind && (
              <>
                <Me>{a.kind === "online" ? "Online by video" : "Come to me"}</Me>
                <Us><b>When do you need it done?</b></Us>
              </>
            )}
            {step === "when" && <Opts>{WHEN.map((w) => <button key={w} onClick={() => pick("when", w, w === "Today" ? "today" : "docs")}>{w}</button>)}</Opts>}
            {past("when") && a.when && <Me>{a.when}</Me>}
            {step === "today" && (
              <>
                <Us>For today, calling or texting is fastest. We answer right away and can often get to you within the hour.</Us>
                <Opts>
                  <a href={site.phoneHref}>Call {site.phone}</a>
                  <a href={site.smsHref}>Text us</a>
                  <button onClick={() => setStep("docs")}>Or pick a time online</button>
                </Opts>
              </>
            )}
            {past("today") && (
              <Us><b>How many documents need a notary stamp?</b></Us>
            )}
            {step === "docs" && <Opts>{DOCS.map((d) => <button key={d} onClick={() => pick("docs", d, "contact")}>{d}</button>)}</Opts>}
            {past("docs") && a.docs && <Me>{a.docs}</Me>}
            {step === "contact" && (
              <>
                <Us>Perfect. <b>Last step: who should we put the appointment under?</b> Then you&apos;ll pick your time.</Us>
                <form className="cq-form" onSubmit={submit} noValidate autoComplete="on">
                  <input type="text" name="name" id="cq-name" autoComplete="name" autoCapitalize="words" placeholder="Your name" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                  <input type="email" name="email" id="cq-email" autoComplete="email" inputMode="email" autoCapitalize="off" autoCorrect="off" spellCheck={false} placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <input type="text" name="zq_hp_field" tabIndex={-1} autoComplete="off" aria-hidden="true" className="cq-hp" value={hp} onChange={(e) => setHp(e.target.value)} />
                  {err && <p className="cq-err" role="alert">{err}</p>}
                  <button type="submit">Pick my time</button>
                  <p className="cq-fine">A $25 deposit holds your time and goes toward your total.</p>
                </form>
              </>
            )}
            {step === "book" && (
              <>
                <Us>Thanks, {name.trim().split(" ")[0]}! Pick a time below. Your name and email are already filled in.</Us>
                <iframe title="Pick a time" src={embedUrl()} className="cq-cal" />
                <p className="cq-fine">Calendar not loading? <a href={calUrl()}>Open the booking page</a>.</p>
              </>
            )}
          </div>
          {step !== "kind" && <button className="cq-restart" onClick={restart}>Start over</button>}
        </div>
      )}
    </div>
  );
}
