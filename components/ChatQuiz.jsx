"use client";
import { useEffect, useRef, useState } from "react";

// Chat-style booking quiz in the bottom right corner of every page. One question at a time:
// in person or online, when, name and email (the lead is emailed to us here), then the details we need
// for the appointment (document, pages, printed, witnesses, address, phone), then the Calendly calendar
// with everything already filled in, so the visitor only picks a time and pays the $25 deposit.
// The answers are emailed to us twice (app/api/chat-lead): once at the name and email step and once with
// every detail, so we can follow up even if the visitor never pays.
// Nicolette, Dec 11 2026: always shows "Online now" (a virtual assistant watches the inbox around the clock),
// and the chat never pushes people to call or text instead of booking.
// Calendly fills its form from the link by question position (a1 = first question, a2 = second...).
// The positions for each booking link live in SITE.chatSlots in lib/site.js. If a Calendly question is
// added, removed or reordered, update chatSlots to match or the wrong boxes get filled.
const KIND = { mobile: "In person, we come to you", online: "Online by video" };
const WHEN = ["Today", "Tomorrow", "This week", "Just planning ahead"];
// For the two dropdown questions, opts are the exact option text in Calendly (that is what fills the form);
// labels are the shorter wording shown on the buttons. If an option is reworded in Calendly, change it here too.
const DETAILS = [
  { key: "doc", q: "What are we notarizing?", opts: ["Power of attorney", "Will or trust", "Deed", "Vehicle title", "Affidavit"], other: "Something else", otherAsk: "No problem. What is the document called?", ph: "Name of the document" },
  { key: "pages", q: "About how many pages?", opts: ["1 to 5", "6 to 20", "More than 20", "Not sure"] },
  { key: "printed", only: "mobile", q: "Do you have the documents printed?", opts: ["I have the documents printed", "I need you the notary to print the documents"], labels: { "I have the documents printed": "Yes, they're printed", "I need you the notary to print the documents": "No, please print them for me" } },
  { key: "witnesses", q: "Do your documents need witnesses?", opts: ["Yes, please provide witnesses for me", "Yes, but I have my own witnesses that are not related to the signers", "No, my documents do not need witnesses", "Not sure"], labels: { "Yes, please provide witnesses for me": "Yes, please bring witnesses", "Yes, but I have my own witnesses that are not related to the signers": "Yes, and I have my own (not related to the signers)", "No, my documents do not need witnesses": "No witnesses needed" } },
  { key: "signers", q: "How many people are signing? (not counting the notary)", opts: ["1", "2", "3", "4 or more"], labels: { 1: "Just me" } },
  { key: "address", only: "mobile", q: "Where should we meet you? Add the room number if you are at a hospital.", input: true, ph: "Street address, city", auto: "street-address" },
  { key: "phone", q: "Last one: what is the best phone number for you?", input: true, ph: "Phone number", auto: "tel", type: "tel" },
];
const ORDER = ["kind", "how", "when", "contact", "details", "book"];
const track = (name, params) => { try { window.gtag && window.gtag("event", name, params || {}); } catch {} };
const seen = () => { try { return sessionStorage.getItem("cq_seen") === "1"; } catch { return false; } };
const markSeen = () => { try { sessionStorage.setItem("cq_seen", "1"); } catch {} };
const usPhone = (v) => { const d = v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, ""); return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : v.trim(); };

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

export default function ChatQuiz({ site }) {
  const [open, setOpen] = useState(false);
  const [tease, setTease] = useState(false);
  const [step, setStep] = useState("kind");
  const [a, setA] = useState({ kind: "", when: "" });
  const [di, setDi] = useState(0);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [savedPhone, setSavedPhone] = useState("");
  const [hp, setHp] = useState("");
  const [err, setErr] = useState("");
  const [ink, setInk] = useState("262f6b");
  const t0 = useRef(0);
  const body = useRef(null);

  useEffect(() => {
    try { const c = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim().replace("#", ""); if (/^[0-9a-f]{6}$/i.test(c)) setInk(c); } catch {}
    try { const me = JSON.parse(localStorage.getItem("cq_me") || "null"); if (me) { setName(me.name || ""); setEmail(me.email || ""); setSavedPhone(me.phone || ""); } } catch {}
    if (seen()) return;
    const t = setTimeout(() => setTease(true), 400);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("cq-open", open);
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("cq-open"); };
  }, [open]);
  // Any link marked data-cq-open (the floating "Book a notary" button, the header button) opens the chat.
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest && e.target.closest("[data-cq-open]");
      if (!el) return;
      e.preventDefault();
      setOpen(true); setTease(false); markSeen(); if (!t0.current) t0.current = Date.now();
      track("chat_open", { page_path: location.pathname, source: "book_button" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => { if (body.current) body.current.scrollTop = body.current.scrollHeight; }, [step, di, typing, open]);

  const details = DETAILS.filter((d) => !d.only || d.only === a.kind);
  const cur = details[di];
  const past = (s) => ORDER.indexOf(step) > ORDER.indexOf(s);
  const first = name.trim().split(" ")[0];

  const start = () => { setOpen(true); setTease(false); markSeen(); if (!t0.current) t0.current = Date.now(); track("chat_open", { page_path: location.pathname }); };
  const closeTease = (e) => { e.stopPropagation(); setTease(false); markSeen(); };
  const pick = (key, value, next) => { setA((p) => ({ ...p, [key]: value })); setStep(next); track("chat_answer", { question: key, answer: value }); };
  const restart = () => { setA({ kind: "", when: "" }); setStep("kind"); setDi(0); setTyping(false); setDraft(""); setErr(""); };
  const post = (answers, final) => fetch("/api/chat-lead", {
    method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
    body: JSON.stringify({ ...answers, name, email, final, page: location.pathname + location.search, zq_hp_field: hp, ms: Date.now() - t0.current }),
  }).catch(() => {});

  const base = a.kind === "online" ? site.bookOnline : site.bookMobile;
  const calUrl = () => {
    const q = new URLSearchParams({ name: name.trim(), email: email.trim() });
    const slots = (site.slots || {})[a.kind] || {};
    for (const d of DETAILS) if (slots[d.key] && a[d.key]) q.set(slots[d.key], a[d.key]);
    // Today or Tomorrow: open Calendly straight on that day's list of times, so there is no date to pick.
    if (a.when === "Today" || a.when === "Tomorrow") {
      const d = new Date(); if (a.when === "Tomorrow") d.setDate(d.getDate() + 1);
      const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      q.set("month", ymd.slice(0, 7)); q.set("date", ymd);
    }
    if (slots.location && a.address) q.set("location", a.address); // Calendly's own required Location box
    return `${base}?${q.toString()}`;
  };
  const embedUrl = () => `${calUrl()}&embed_domain=${encodeURIComponent(typeof location === "undefined" ? "" : location.hostname)}&embed_type=Inline&hide_gdpr_banner=1&primary_color=${ink}`;

  const submitContact = (e) => {
    e.preventDefault();
    if (!name.trim()) return setErr("Please add your name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setErr("Please check your email address.");
    setErr("");
    try { localStorage.setItem("cq_me", JSON.stringify({ name: name.trim(), email: email.trim(), phone: savedPhone })); } catch {}
    setDi(0); setStep("details");
    post(a, false);
  };
  const answer = (value) => {
    const v = cur.key === "phone" ? usPhone(value) : value.trim();
    const next = { ...a, [cur.key]: v };
    setA(next); setTyping(false); setDraft(""); setErr("");
    track("chat_answer", { question: cur.key, answer: cur.input ? "(typed)" : v });
    if (di + 1 < details.length) return setDi(di + 1);
    if (cur.key === "phone") { try { localStorage.setItem("cq_me", JSON.stringify({ name: name.trim(), email: email.trim(), phone: v })); } catch {} }
    setStep("book");
    track("click_book", { link_url: base, page_path: location.pathname, source: "chat" });
    post(next, true);
  };
  const submitTyped = (e) => {
    e.preventDefault();
    const v = (draft || (cur.key === "phone" ? savedPhone : "")).trim();
    if (!v) return setErr("Please fill this in.");
    if (cur.key === "phone" && v.replace(/\D/g, "").length < 10) return setErr("Please check the phone number.");
    answer(v);
  };

  const showInput = cur && (cur.input || typing);

  return (
    <div className="cq">
      {!open && tease && (
        <div className="cq-tease" role="status" onClick={start}>
          <button className="cq-tease-x" aria-label="Dismiss" onClick={closeTease}>×</button>
          <b>Hi, we&apos;re Nicolette, Tara and Chad 👋</b>
          <span>Need something notarized? A few quick taps and you&apos;re booked.</span>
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
            {step === "when" && <Opts>{WHEN.map((w) => <button key={w} onClick={() => pick("when", w, "contact")}>{w}</button>)}</Opts>}
            {past("when") && a.when && (
              <>
                <Me>{a.when}</Me>
                {a.when === "Today" && <Us>We can do today. Pick a time now, and if you need us within the hour, please also call <a href={site.phoneHref}>{site.phone}</a> so we can make sure we arrive on time.</Us>}
                <Us><b>Who should we put the appointment under?</b></Us>
              </>
            )}
            {step === "contact" && (
              <form className="cq-form" onSubmit={submitContact} noValidate autoComplete="on">
                <input type="text" name="name" id="cq-name" autoComplete="name" autoCapitalize="words" placeholder="Your name" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="email" name="email" id="cq-email" autoComplete="email" inputMode="email" autoCapitalize="off" autoCorrect="off" spellCheck={false} placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="text" name="zq_hp_field" tabIndex={-1} autoComplete="off" aria-hidden="true" className="cq-hp" value={hp} onChange={(e) => setHp(e.target.value)} />
                {err && <p className="cq-err" role="alert">{err}</p>}
                <button type="submit">Next</button>
              </form>
            )}
            {past("contact") && (
              <>
                <Me>{name.trim()}</Me>
                <Us>Nice to meet you, {first}! Just {details.length} quick questions so we can do your notarization properly, then you pick your time.</Us>
                {details.map((d, i) => {
                  const done = step === "book" || i < di;
                  if (!done && i !== di) return null;
                  return (
                    <div key={d.key} className="cq-q">
                      <Us><small className="cq-count">{i + 1} of {details.length}</small><b>{d.q}</b></Us>
                      {done && <Me>{(d.labels || {})[a[d.key]] || a[d.key]}</Me>}
                      {!done && typing && <><Me>{d.other}</Me><Us>{d.otherAsk}</Us></>}
                    </div>
                  );
                })}
              </>
            )}
            {step === "details" && cur && !showInput && (
              <Opts>
                {cur.opts.map((o) => <button key={o} onClick={() => answer(o)}>{(cur.labels || {})[o] || o}</button>)}
                {cur.other && <button onClick={() => setTyping(true)}>{cur.other}</button>}
              </Opts>
            )}
            {step === "details" && cur && showInput && (
              <form className="cq-form" onSubmit={submitTyped} noValidate autoComplete="on" key={cur.key}>
                <input type={cur.type || "text"} name={cur.auto || cur.key} autoComplete={cur.auto || "off"} inputMode={cur.type === "tel" ? "tel" : undefined} placeholder={cur.ph} aria-label={cur.ph} autoFocus
                  value={draft || (cur.key === "phone" && !draft ? savedPhone : "")} onChange={(e) => { setDraft(e.target.value); if (cur.key === "phone") setSavedPhone(""); }} />
                {err && <p className="cq-err" role="alert">{err}</p>}
                <button type="submit">{di + 1 < details.length ? "Next" : "Pick my time"}</button>
                {di + 1 === details.length && <p className="cq-fine">A $25 deposit holds your time and goes toward your total.</p>}
              </form>
            )}
            {step === "book" && (
              <>
                <Us>That&apos;s everything, {first}. No more questions! 🎉 <b>{a.when === "Today" ? "Tap a time for today" : a.when === "Tomorrow" ? "Tap a time for tomorrow" : "Tap a day and time"} below.</b> Your answers are already filled in, so all that&apos;s left is the $25 deposit to book.</Us>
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
