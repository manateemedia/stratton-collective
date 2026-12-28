"use client";
import { visitCode, saveCode } from "@/lib/partners";
import { useEffect, useRef, useState } from "react";
import useDialogFocus from "@/components/useDialogFocus";

// Chat-style booking quiz in the bottom right corner of every page. One question at a time:
// in person or online, when, name and email (the lead is emailed to us here), then the details we need
// for the appointment (document, pages, printed, witnesses, address, phone), then the Calendly calendar
// with everything already filled in, so the visitor only picks a time and pays the $25 deposit.
// The answers are emailed to us twice (app/api/chat-lead): once at the name and email step and once with
// every detail, so we can follow up even if the visitor never pays.
// Nicolette, Dec 11 2026: shows "Online now" from 6am to 1am in the site's own time zone (SITE.chatTimeZone),
// and "Back online at 6am" from 1am to 6am. The quiz and booking work the same at any hour.
// The chat never pushes people to call or text instead of booking.
// Calendly fills its form from the link by question position (a1 = first question, a2 = second...).
// The positions for each booking link live in SITE.chatSlots in lib/site.js. If a Calendly question is
// added, removed or reordered, update chatSlots to match or the wrong boxes get filled.
const KIND = { mobile: "In person, we come to you", online: "Online by video" };
const WHEN = ["Today", "Tomorrow", "This week", "Just planning ahead"];
// For the two dropdown questions, opts are the exact option text in Calendly (that is what fills the form);
// labels are the shorter wording shown on the buttons. If an option is reworded in Calendly, change it here too.
const DETAILS = [
  { key: "doc", multi: true, q: "What are we notarizing? Tap all that apply.", opts: ["Power of attorney", "Will or trust", "Deed", "Vehicle title", "Affidavit"], other: "Something else", ph: "Name of the other document" },
  { key: "pages", q: "About how many pages?", opts: ["1 to 5", "6 to 20", "More than 20", "Not sure"] },
  { key: "printed", only: "mobile", q: "Do you have the documents printed?", opts: ["I have the documents printed", "I need you the notary to print the documents"], labels: { "I have the documents printed": "Yes, they're printed", "I need you the notary to print the documents": "No, please print them for me" } },
  { key: "witnesses", q: "Do your documents need witnesses?", fee: true, opts: ["Yes, please provide witnesses for me", "Yes, but I have my own witnesses that are not related to the signers", "No, my documents do not need witnesses"], labels: { "Yes, please provide witnesses for me": "Yes, please bring witnesses", "Yes, but I have my own witnesses that are not related to the signers": "Yes, and I have my own (not related to the signers)", "No, my documents do not need witnesses": "No witnesses needed" } },
  { key: "signers", q: "How many people are signing? (not counting the notary)", opts: ["1", "2", "3", "4 or more"], labels: { 1: "Just me" } },
  { key: "address", only: "mobile", q: "What is the exact address where we should meet you?", input: true,
    fields: [{ ph: "Street address (number and street)", auto: "address-line1", req: "Please add the street address." }, { ph: "City", auto: "address-level2", req: "Please add the city." }, { ph: "Apt, suite or hospital room number (optional)", auto: "address-line2" }] },
  { key: "phone", q: "Last one: what is the best phone number for you?", input: true, ph: "Phone number", auto: "tel", type: "tel" },
];
const ORDER = ["kind", "how", "when", "contact", "price", "details", "book"];
const track = (name, params) => { try { window.gtag && window.gtag("event", name, params || {}); } catch {} };
const seen = () => { try { return sessionStorage.getItem("cq_seen") === "1"; } catch { return false; } };
const markSeen = () => { try { sessionStorage.setItem("cq_seen", "1"); } catch {} };
// Online from 6:00am until 1:00am, in the business's time zone.
const isOnline = (tz) => {
  try { const h = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: tz }).format(new Date())); return h >= 6 || h < 1; } catch { return true; }
};
// "Is this legal?" facts by state (SITE.region). Florida: online notarization law in force since January 1, 2020
// (Chapter 117 Part II, Florida Statutes). Texas: in force since July 1, 2018 (Government Code Chapter 406,
// Subchapter C). In both, the notary must be in that state and the signer can be anywhere.
// Online sessions on each site are done by notaries commissioned in that site's state (Nicolette, Dec 11, 2026).
const LEGAL = {
  FL: { state: "Florida", since: "January 1, 2020", law: "Chapter 117, Florida Statutes" },
  TX: { state: "Texas", since: "July 1, 2018", law: "Chapter 406, Texas Government Code" },
};
// The consumer guarantee. Keep the name and wording in step with GUARANTEE in components/Offer.jsx (site pages).
const GUAR = { name: "Done Right Guarantee", short: "Done right, or we fix it free." };
const STEP_NO = { kind: 1, how: 1, when: 2, contact: 3, price: 3, details: 4, book: 4 };
const Icon = ({ d }) => <svg aria-hidden="true" width="44" height="44" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const CAR = "M5 20v-5l3-7h16l3 7v5M5 20h22M5 20v4h4v-4M23 20v4h4v-4M8 15h16M9.5 17.5h.1M22.5 17.5h.1";
const VIDEO = "M4 9h16v14H4zM20 14l8-4v12l-8-4M9 27h6";
const usPhone = (v) => { const d = v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, ""); return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : v.trim(); };

const Faces = ({ small, big, online, team }) => (
  <span className={`cq-faces ${small ? "cq-faces-sm" : ""} ${big ? "cq-faces-lg" : ""} ${big && team.length > 3 ? "cq-faces-many" : ""} ${online ? "" : "cq-off"}`} aria-hidden="true">
    {(big ? team : team.slice(0, 3)).map((id) => <img key={id} src={`/team/${id}-sm.jpg?v=2`} alt="" width="44" height="44" />)}
    {!big && team.length > 3 && <b className="cq-more">+{team.length - 3}</b>}
    <i className="cq-dot" />
  </span>
);
const Us = ({ children }) => <div className="cq-msg cq-us">{children}</div>;
const Me = ({ children }) => <div className="cq-msg cq-me">{children}</div>;
const Opts = ({ children }) => <div className="cq-opts">{children}</div>;

// Where this visit started (ad, Google search, Facebook, sticker...), remembered for the visit and shown in the lead email.
function cameFrom() {
  try {
    const old = sessionStorage.getItem("cq_src");
    if (old) return old;
    const q = new URLSearchParams(location.search);
    const host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    const from = q.has("gclid") || q.has("gbraid") || q.has("wbraid") ? "Google ad"
      : q.get("s") ? `Sticker (${q.get("s")})`
      : q.get("utm_source") ? `Link tagged ${q.get("utm_source")}${q.get("utm_medium") ? ` / ${q.get("utm_medium")}` : ""}`
      : !host || host === location.hostname ? "Typed in or unknown"
      : /(^|\.)google\./.test(host) ? "Google (free)"
      : host;
    const v = `${from}, landed on ${location.pathname}`;
    sessionStorage.setItem("cq_src", v);
    return v;
  } catch { return ""; }
}

export default function ChatQuiz({ site }) {
  const [open, setOpen] = useState(false);
  const [tease, setTease] = useState(false);
  const [step, setStep] = useState("kind");
  const [a, setA] = useState({ kind: "", when: "" });
  const [di, setDi] = useState(0);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [sel, setSel] = useState([]);
  const [parts, setParts] = useState(["", "", ""]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [savedPhone, setSavedPhone] = useState("");
  const [hp, setHp] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => { cameFrom(); }, []);
  const [ink, setInk] = useState("262f6b");
  const t0 = useRef(0);
  const body = useRef(null);
  const panel = useRef(null);
  useDialogFocus(open, panel);
  useEffect(() => { if (open && document.activeElement === document.body && panel.current) panel.current.focus({ preventScroll: true }); });
  const cal = useRef(null);
  const aRef = useRef(a); aRef.current = a;
  const fromLink = useRef(false);   // opened from a Calendly booking link: the site already counted that click
  const [calH, setCalH] = useState(0);
  const [booked, setBooked] = useState(false);
  const [askedLegal, setAskedLegal] = useState(false);
  const [showPrices, setShowPrices] = useState(false);
  const [priceQ, setPriceQ] = useState("");   // "" | "open" | "sent"
  const [qText, setQText] = useState("");
  const [apple, setApple] = useState(false);  // iPhone, iPad or Mac: offer the Apple Pay route
  useEffect(() => { setApple(/iPhone|iPad|Macintosh/.test(navigator.userAgent)); }, []);
  const [msg, setMsg] = useState("");         // "" | "open" | "sent": the "just send a message" side door
  const [mText, setMText] = useState("");
  const [online, setOnline] = useState(true);
  // Partner code (lib/partners.js): from a link with ?code= or typed at the name and email step.
  const [code, setCode] = useState("");
  const [codeOpen, setCodeOpen] = useState(false);
  const [codeText, setCodeText] = useState("");
  useEffect(() => { setCode(visitCode()); }, [open]);
  useEffect(() => {
    const check = () => setOnline(isOnline(site.tz || "America/New_York"));
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, [site.tz]);

  useEffect(() => {
    try { const c = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim().replace("#", ""); if (/^[0-9a-f]{6}$/i.test(c)) setInk(c); } catch {}
    try { const me = JSON.parse(localStorage.getItem("cq_me") || "null"); if (me) { setName(me.name || ""); setEmail(me.email || ""); setSavedPhone(me.phone || ""); } } catch {}
    // The shareable link (/quiz), or any page address ending in ?chat=1, opens the chat straight away.
    if (location.pathname === "/quiz" || new URLSearchParams(location.search).has("chat")) {
      setOpen(true); markSeen(); t0.current = Date.now(); track("chat_open", { page_path: location.pathname, source: "share_link" });
      return;
    }
    if (seen()) return;
    // Phones wait 5 seconds so the greeting doesn't cover "New to this? See how a visit works" (Nicolette, Dec 23, 2026).
    const wait = window.matchMedia("(max-width: 700px)").matches ? 5000 : 400;
    const t = setTimeout(() => { if (!seen()) setTease(true); }, wait);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("cq-open", open);
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("cq-open"); };
  }, [open]);
  // Calendly tells this page when a time is picked and how tall its form is. Once a time is picked, the
  // calendar box grows to the full height of the filled-in form and the chat scrolls down to the payment
  // section, so the visitor does not have to scroll past their own answers. (Calendly cannot be scrolled
  // from outside, so growing the box and scrolling the chat is the only way.) Calendly's dropdowns open at
  // the bottom of its box, which is why every dropdown answer must already be filled in from the chat.
  useEffect(() => {
    if (step !== "book") return;
    let picked = false, until = 0, h = 0;
    const toPayment = () => {
      const b = body.current, f = cal.current;
      if (!b || !f || !h) return;
      const top = f.offsetTop + h - 900; // the payment section is roughly the last 900px of the form
      b.scrollTo({ top: Math.max(f.offsetTop, top), behavior: "smooth" });
    };
    const onMsg = (e) => {
      if (e.origin !== "https://calendly.com" || !e.data || typeof e.data.event !== "string") return;
      const ev = e.data.event;
      if (ev === "calendly.page_height") {
        h = parseInt((e.data.payload || {}).height, 10) || 0;
        if (picked && h) { setCalH(h); if (Date.now() < until) setTimeout(toPayment, 150); }
      } else if (ev === "calendly.date_and_time_selected") {
        picked = true; until = Date.now() + 4000;
        track("chat_time_picked", { page_path: location.pathname });
        if (h) { setCalH(h); setTimeout(toPayment, 600); }
      } else if (ev === "calendly.event_scheduled") {
        until = 0; setBooked(true);
        track("chat_booked", { page_path: location.pathname });
        setTimeout(() => { const b = body.current, f = cal.current; if (b && f) b.scrollTo({ top: f.offsetTop - 60, behavior: "smooth" }); }, 300);
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [step]);

  // Any link marked data-cq-open (the floating "Book a notary" button, the header button) opens the chat.
  useEffect(() => {
    const onClick = (e) => {
      if (!e.target.closest) return;
      let el = e.target.closest("[data-cq-open]");
      let kind = el ? el.getAttribute("data-cq-kind") : null;
      // Every "Book a mobile notary" / "Book an online notary" button on the site is a link to one of the two
      // Calendly pages. Those open this quiz instead, already set to in person or online (Nicolette, Dec 11).
      // Not touched: links inside the quiz itself and the "Open the booking page" fallback on the sticker page.
      if (!el) {
        const link = e.target.closest("a[href]");
        if (link && !link.closest(".cq, .bk-picker, [data-cq-skip]")) {
          const href = link.getAttribute("href") || "";
          if (site.bookMobile && href.startsWith(site.bookMobile)) { el = link; kind = "mobile"; fromLink.current = true; }
          else if (site.bookOnline && href.startsWith(site.bookOnline)) { el = link; kind = "online"; fromLink.current = true; }
        }
      }
      if (!el) return;
      e.preventDefault();
      setOpen(true); setTease(false); markSeen(); if (!t0.current) t0.current = Date.now();
      // data-cq-kind="mobile" or "online" skips the first question, data-cq-place="Zilker Park" remembers the spot.
      if (kind === "mobile" || kind === "online") {
        setA({ kind, when: "", place: el.getAttribute("data-cq-place") || "", preset: true });
        setDi(0); setErr(""); setCalH(0); setBooked(false); setAskedLegal(false); setShowPrices(false);
        // data-cq-doc="Deed" (the document cards on city pages) ticks that document ahead of time. A document that is
        // not in the quiz's own list goes in the "Something else" box.
        const doc = el.getAttribute("data-cq-doc") || "";
        const known = doc && DETAILS.find((d) => d.key === "doc").opts.includes(doc);
        setSel(known ? [doc] : []); setTyping(!!doc && !known); setDraft(doc && !known ? doc : "");
        setStep("when");
      } else if (aRef.current.preset) {
        // A plain "Book a notary" button always lets them choose in person or online, even if an earlier
        // button had already picked one for them.
        restart();
      }
      track("chat_open", { page_path: location.pathname, source: fromLink.current ? "book_link" : kind ? "place_tile" : "book_button" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  // Keep the current question in the middle of the screen: after each answer, scroll so the newest question
  // and its answer buttons sit centred in the chat (earlier answers scroll up out of the way). The empty space
  // above and below that makes this possible comes from .cq-body-q::before and ::after in globals.css.
  useEffect(() => {
    const b = body.current;
    if (!b) return;
    const msgs = [...b.querySelectorAll(".cq-msg")];
    let last = -1;
    msgs.forEach((m, i) => { if (m.classList.contains("cq-me")) last = i; });
    const target = msgs[last + 1] || msgs[0];
    const boxes = b.querySelectorAll(".cq-msg, .cq-opts, .cq-form, .cq-cal, .cq-fine");
    const end = boxes[boxes.length - 1];
    // (Never "return b.scrollTo(...)" from an effect: newer browsers return a promise from scrollTo, and React
    // would try to call it as the effect's clean-up and crash the page.)
    if (!target || !end) { b.scrollTo({ top: 0 }); return; }
    if (step === "book") { b.scrollTo({ top: target.offsetTop - 14, behavior: "smooth" }); return; }
    const blockH = end.offsetTop + end.offsetHeight - target.offsetTop;
    const top = target.offsetTop - Math.max(14, (b.clientHeight - blockH) / 2);
    b.scrollTo({ top: Math.max(0, top), behavior: last >= 0 ? "smooth" : "auto" });
  }, [step, di, typing, open, askedLegal, showPrices, priceQ, msg]);

  const details = DETAILS.filter((d) => !d.only || d.only === a.kind);
  const cur = details[di];
  const past = (s) => ORDER.indexOf(step) > ORDER.indexOf(s);
  // Progress across the whole quiz. Before they choose, assume the in-person set of questions.
  const qTotal = 3 + (a.kind ? details.length : DETAILS.length);
  const qDone = step === "book" ? qTotal : step === "details" ? 3 + di : step === "price" ? 3 : step === "contact" ? 2 : step === "when" ? 1 : 0;
  const first = name.trim().split(" ")[0];
  const legal = LEGAL[site.region] || LEGAL.FL;
  // What it will cost, said once right after name and email, so nobody reaches the $25 deposit without having
  // seen a price. Numbers come from PRICING in lib/site.js (the same ones the pricing page shows).
  const tier = (n) => ((site.prices || []).find((x) => x.name === n) || {}).price || "";
  const low = (x) => x.replace(/^From/, "from");
  const priceLine = a.kind === "online"
    ? `Online notarization is ${low(site.onlinePrice || "from $50")}.`
    : a.when === "Today" ? `Same-day visits are ${low(tier("Same day"))}, or ${low(tier("Emergency"))} if you need us within the hour.`
    : a.when === "Tomorrow" ? `Next-day visits are ${low(tier("Next day"))}.`
    : `Visits are ${low(tier("Basic"))} with 72 hours notice, or ${low(tier("Next day"))} for next day.`;
  // Who shows in the bubble on this site: SITE.chatTeam in lib/site.js (file names in public/team, without "-sm.jpg").
  const team = site.team && site.team.length ? site.team : ["nicolette", "tara"];
  const cap = team.map((t) => t[0].toUpperCase() + t.slice(1));
  // Up to three people: show their names. A bigger team: show the business name instead.
  const names = cap.length > 3 ? site.name : cap.length > 1 ? `${cap.slice(0, -1).join(", ")} and ${cap[cap.length - 1]}` : cap[0];

  const start = () => { setOpen(true); setTease(false); markSeen(); if (!t0.current) t0.current = Date.now(); track("chat_open", { page_path: location.pathname }); };
  const closeTease = (e) => { e.stopPropagation(); setTease(false); markSeen(); };
  const pick = (key, value, next) => { setA((p) => ({ ...p, [key]: value })); setStep(next); track("chat_answer", { question: key, answer: value }); };
  const restart = () => { setA({ kind: "", when: "" }); setStep("kind"); setDi(0); setTyping(false); setDraft(""); setSel([]); setErr(""); setCalH(0); setBooked(false); setAskedLegal(false); setShowPrices(false); setPriceQ(""); setQText(""); setMsg(""); };
  const codeRef = useRef(""); codeRef.current = code;
  const post = (answers, final) => fetch("/api/chat-lead", {
    method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
    body: JSON.stringify({ ...answers, name, email, final, code: codeRef.current, page: location.pathname + location.search, source: cameFrom(), zq_hp_field: hp, ms: Date.now() - t0.current }),
  }).catch(() => {});

  const base = a.kind === "online" ? site.bookOnline : site.bookMobile;
  const calUrl = () => {
    const q = new URLSearchParams({ name: name.trim(), email: email.trim() });
    const slots = (site.slots || {})[a.kind] || {};
    // slots.maps turns a quiz answer into that booking form's own dropdown wording (the online form words its
    // witness options differently). An answer with no match is left for them to pick on the form.
    for (const d of DETAILS) {
      if (!slots[d.key] || !a[d.key]) continue;
      const m = (slots.maps || {})[d.key];
      const v = m ? m[a[d.key]] : a[d.key];
      if (v) q.set(slots[d.key], v);
    }
    // Today or Tomorrow: open Calendly straight on that day's list of times, so there is no date to pick.
    if (a.when === "Today" || a.when === "Tomorrow") {
      const d = new Date(); if (a.when === "Tomorrow") d.setDate(d.getDate() + 1);
      const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      q.set("month", ymd.slice(0, 7)); q.set("date", ymd);
    }
    if (slots.location && a.address) q.set("location", a.address); // Calendly's own required Location box
    for (const [k, v] of Object.entries(slots.fixed || {})) q.set(k, v); // set answers for boxes the chat does not ask about
    if (code) { q.set("utm_source", "partner"); q.set("utm_campaign", code); }
    return `${base}?${q.toString()}`;
  };
  const embedUrl = () => `${calUrl()}&embed_domain=${encodeURIComponent(typeof location === "undefined" ? "" : location.hostname)}&embed_type=Inline&hide_gdpr_banner=1&primary_color=${ink}`;

  const submitContact = (e) => {
    e.preventDefault();
    if (!name.trim()) return setErr("Please add your name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setErr("Please check your email address.");
    if (!code && codeText.trim()) {
      const ok = saveCode(codeText);
      if (!ok) return setErr("We don't recognize that code. Check the spelling, or clear it to keep going.");
      setCode(ok); codeRef.current = ok; track("partner_code", { code: ok, source: "typed" });
    }
    setErr("");
    try { localStorage.setItem("cq_me", JSON.stringify({ name: name.trim(), email: email.trim(), phone: savedPhone })); } catch {}
    setDi(0); setStep("price");
    post(a, false);
  };
  const answer = (value) => {
    const v = cur.key === "phone" ? usPhone(value) : value.trim();
    const next = { ...a, [cur.key]: v };
    setA(next); setTyping(false); setDraft(""); setSel([]); setErr("");
    track("chat_answer", { question: cur.key, answer: cur.input ? "(typed)" : v });
    if (di + 1 < details.length) return setDi(di + 1);
    if (cur.key === "phone") { try { localStorage.setItem("cq_me", JSON.stringify({ name: name.trim(), email: email.trim(), phone: v })); } catch {} }
    setStep("book");
    if (!fromLink.current) track("click_book", { link_url: base, page_path: location.pathname, source: "chat" });
    post(next, true);
  };
  // Questions marked multi (the document list): tap as many as apply, plus an optional typed "Something else".
  const toggle = (o) => { setErr(""); setSel((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o])); };
  const submitMulti = () => {
    const vals = [...cur.opts.filter((o) => sel.includes(o)), typing ? draft.trim() : ""].filter(Boolean);
    if (!vals.length) return setErr(typing ? "Please type the name of the document." : "Please tap at least one.");
    answer(vals.join(", "));
  };
  const submitTyped = (e) => {
    e.preventDefault();
    if (cur.fields) {
      const miss = cur.fields.find((f, i) => f.req && !parts[i].trim());
      if (miss) return setErr(miss.req);
      const [street, city, room] = parts.map((x) => x.trim());
      return answer([street, room, city].filter(Boolean).join(", "));
    }
    const v = (draft || (cur.key === "phone" ? savedPhone : "")).trim();
    if (!v) return setErr("Please fill this in.");
    if (cur.key === "phone" && v.replace(/\D/g, "").length < 10) return setErr("Please check the phone number.");
    answer(v);
  };

  const showInput = cur && !cur.multi && (cur.input || typing);

  return (
    <div className="cq">
      {!open && tease && (
        <div className="cq-tease" role="status" onClick={start}>
          <button className="cq-tease-x" aria-label="Dismiss" onClick={closeTease}>×</button>
          <b>{cap.length > 3 ? `Hi from the ${site.name.replace(/^The /, "")} team 👋` : `Hi, we're ${names} 👋`}</b>
          <span>{online ? "Need something notarized? A few quick taps and you're booked." : "We're back online at 6am, but you can book your notary right now in a few quick taps."}</span>
        </div>
      )}
      {!open && (
        <button className="cq-launch" onClick={start} aria-haspopup="dialog">
          <Faces online={online} team={team} />
          <span className={`cq-launch-t ${online ? "" : "cq-off"}`}><b>{online ? "Chat with us" : "Book a notary"}</b><small>{online ? "Online now" : "Back online at 6am"}</small></span>
        </button>
      )}
      {open && (
        <div className={`cq-panel ${step === "book" ? "cq-panel-book" : ""}`} role="dialog" aria-modal="true" aria-label={`Book with ${site.name}`} ref={panel} tabIndex={-1}>
          <div className={`cq-head ${step === "kind" && !msg ? "cq-head-min" : ""}`}>
            {step === "kind" && !msg && <button className="cq-justmsg" onClick={() => { setMsg("open"); setErr(""); }}>Just have a question? Message us</button>}
            {(step !== "kind" || msg) && <Faces small online={online} team={team} />}
            {(step !== "kind" || msg) && <div className="cq-head-t"><b>{names}</b><small><i className={`cq-dot-in ${online ? "" : "cq-off"}`} /> {online ? "Online now" : "Back online at 6am"}{cap.length > 3 ? "" : ` · ${site.name}`}</small></div>}
            <button className="cq-x" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </div>
          {/* Not everyone wants to book: a quiet link lets them just send a message (Nicolette, Dec 11). It is an
              email to the team, not a live chat, so the wording promises a reply by email and points to the phone for speed. */}
          {msg ? (
            <div className="cq-body cq-body-q" ref={body} aria-live="polite" aria-relevant="additions">
              <Us>Of course. Type your message and we&apos;ll reply by email. For a faster answer, call or text <a href={site.phoneHref}>{site.phone}</a>.</Us>
              {msg === "open" ? (
                <form className="cq-form" onSubmit={(e) => {
                  e.preventDefault();
                  if (!name.trim()) return setErr("Please add your name.");
                  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setErr("Please check your email address.");
                  if (!mText.trim()) return setErr("Please type your message.");
                  setErr(""); setMsg("sent"); track("chat_message", { page_path: location.pathname });
                  try { localStorage.setItem("cq_me", JSON.stringify({ name: name.trim(), email: email.trim(), phone: savedPhone })); } catch {}
                  fetch("/api/chat-lead", { method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
                    body: JSON.stringify({ ...a, name, email, message: mText, page: location.pathname + location.search, source: cameFrom(), zq_hp_field: hp, ms: Date.now() - (t0.current || Date.now()) }) }).catch(() => {});
                }} noValidate>
                  <input type="text" name="name" autoComplete="name" autoCapitalize="words" placeholder="Your name" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                  <input type="email" name="email" autoComplete="email" inputMode="email" autoCapitalize="off" autoCorrect="off" spellCheck={false} placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <textarea rows={4} placeholder="Your message" aria-label="Your message" value={mText} onChange={(e) => setMText(e.target.value)} />
                  <input type="text" name="zq_hp_field" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
                  {err && <p className="cq-err" role="alert">{err}</p>}
                  <button type="submit">Send message</button>
                </form>
              ) : (
                <>
                  <Me>{mText}</Me>
                  <Us><b>Got it, thank you{name.trim() ? `, ${name.trim().split(/\s+/)[0]}` : ""}!</b> We&apos;ll reply to {email.trim()} shortly.</Us>
                </>
              )}
              <Opts><button onClick={() => { setMsg(""); setErr(""); }}>{msg === "sent" ? "Book a notary now" : "Back to booking"}</button></Opts>
            </div>
          ) : (<>
          {/* One count for the whole quiz: in person or online, when, name and email, then the document questions. */}
          <div className="cq-prog" role="progressbar" aria-label="Booking progress" aria-valuemin={0} aria-valuemax={qTotal} aria-valuenow={qDone}>
            <span className="cq-prog-t"><b>{step === "book" ? "All questions done" : `Question ${Math.min(qDone + 1, qTotal)} of ${qTotal}`}</b><span>{step === "book" ? "Last step: pick your time" : qDone === 0 ? "Takes about 2 minutes" : `${Math.round((qDone / qTotal) * 100)}% done`}</span></span>
            <span className="cq-prog-bar"><i style={{ width: `${Math.max(4, Math.round((qDone / qTotal) * 100))}%` }} /></span>
          </div>
          <div className={`cq-body ${step === "book" ? "" : step === "kind" ? "cq-body-intro" : "cq-body-q"}`} ref={body} aria-live="polite" aria-relevant="additions">
            {step === "kind" ? (
              <div className="cq-intro">
                <Faces big online={online} team={team} />
                <span className={`cq-pill ${online ? "" : "cq-off"}`}>{online ? "Online now" : "Back online at 6am. Book any time."}</span>
                <h2 className="cq-hello">Hi! Thanks for choosing {site.name}.</h2>
                <p className="cq-ask">Would you like us to come to you, or sign online by video?</p>
                <div className="cq-tiles">
                  <button className="cq-tile cq-tile-photo" onClick={() => pick("kind", "mobile", "when")}>
                    {site.photos && <img src={site.photos.mobile} alt="" loading="eager" />}
                    <span className="cq-tile-t"><b>Come to me</b><span className="cq-tile-p">{tier("Basic") || "From $75"}</span><small>Home, office or hospital</small></span>
                  </button>
                  <button className="cq-tile cq-tile-photo" onClick={() => pick("kind", "online", "when")}>
                    {site.photos && <img src={site.photos.online} alt="" loading="eager" />}
                    <span className="cq-tile-t"><b>Online by video</b><span className="cq-tile-p">{site.onlinePrice || "From $50"}</span><small>Phone or computer</small></span>
                  </button>
                </div>
                <button className="cq-how" onClick={() => setStep("how")}>Open to online. How does it work?</button>
                <p className="cq-guar"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z" fill="currentColor" /><path d="M8 12.2l2.8 2.8L16.2 9.6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg><span><b>{GUAR.name}</b><span>{GUAR.short}</span></span></p>
              </div>
            ) : (
              a.preset
                ? <Us>Hi! Thanks for choosing {site.name}. {a.place ? `We can meet you at ${a.place}.` : a.kind === "online" ? "Let's book your online notarization." : "Let's book your mobile notary visit."}</Us>
                : <Us>Hi! Thanks for choosing {site.name}. <b>Would you like us to come to you, or sign online by video?</b></Us>
            )}
            {step === "how" && (
              <>
                <Me>How does online work?</Me>
                <Us>It&apos;s simple:<br />1. Pick a time and upload your document.<br />2. Join the video call from your phone or computer with your photo ID.<br />3. You sign on screen, we notarize, and your document is emailed back in minutes.</Us>
                {/* Facts only, from LEGAL at the top of this file. No legal advice here. Check with Nicolette before changing this wording. */}
                {askedLegal && (
                  <>
                    <Me>Is this legal?</Me>
                    <Us><b>Yes, it&apos;s completely legal.</b> {legal.state} law has allowed online notarization since {legal.since} ({legal.law}). A commissioned {legal.state} online notary checks your photo ID, watches you sign on a live video call, and keeps a secure record of the session, as the law requires. The notary is in {legal.state}, and you can be anywhere.</Us>
                    <Us>One tip: if an office or company asked you for this document, it&apos;s worth confirming they accept online notarization.</Us>
                  </>
                )}
                <Opts>
                  <button onClick={() => pick("kind", "online", "when")}>Great, let&apos;s do online</button>
                  <button onClick={() => pick("kind", "mobile", "when")}>I&apos;d rather meet in person</button>
                  {!askedLegal && <button onClick={() => { setAskedLegal(true); track("chat_answer", { question: "legal", answer: "asked" }); }}>Is this legal?</button>}
                </Opts>
              </>
            )}
            {past("how") && a.kind && (
              <>
                {!a.preset && <Me>{a.kind === "online" ? "Online by video" : "Come to me"}</Me>}
                <Us><b>When do you need your documents notarized?</b></Us>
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
                {code ? <p className="cq-code">Code <b>{code}</b> applied</p>
                  : codeOpen ? <input type="text" autoFocus autoComplete="off" autoCapitalize="characters" autoCorrect="off" spellCheck={false} placeholder="Code" aria-label="Code" value={codeText} onChange={(e) => { setCodeText(e.target.value); setErr(""); }} />
                  : <p className="cq-code"><a href="#code" role="button" onClick={(e) => { e.preventDefault(); setCodeOpen(true); }}>Have a code?</a></p>}
                {err && <p className="cq-err" role="alert">{err}</p>}
                <button type="submit">Next</button>
              </form>
            )}
            {past("contact") && (
              <>
                <Me>{name.trim()}</Me>
                <Us>Nice to meet you, {first}! So there are no surprises: <b>{priceLine}</b> The $25 deposit you pay today goes toward that total.</Us>
                <Us><b>And it&apos;s covered by our {GUAR.name}:</b> if anything is wrong with your notarization, we fix it free.</Us>
                {/* The full price list opens right here in the chat. Do not link out to /pricing: people lost their place in the booking (Nicolette, Dec 11). */}
                {showPrices && (
                  <>
                    <Me>See all prices</Me>
                    <Us>
                      <b>Our prices</b>
                      <span className="cq-prices">
                        {(site.prices || []).map((x) => <span key={x.name}><span>{x.name}{x.when ? ` (${x.when.toLowerCase()})` : ""}</span><b>{x.price}</b></span>)}
                        <span><span>Online by video</span><b>{site.onlinePrice || "From $50"}</b></span>
                        {site.witness && <span><span>Witness, in person</span><b>{site.witness.mobile} each</b></span>}
                        {site.witness && <span><span>Witness, online</span><b>{site.witness.online} each</b></span>}
                      </span>
                      Your $25 deposit goes toward your total.
                    </Us>
                  </>
                )}
                {/* A question about the price: point them to a call first, or let them send it (we already have their name and email). */}
                {priceQ && (
                  <>
                    <Me>I have a question about pricing</Me>
                    <Us>Happy to help. The fastest way is to call us at <a href={site.phoneHref}>{site.phone}</a>. Or type your question here and we&apos;ll reply to {email.trim()}{site.email ? <>, or email <a href={`mailto:${site.email}`}>{site.email}</a></> : null}.</Us>
                    {priceQ === "sent" && <Us><b>Got it, thank you!</b> We&apos;ll get back to you shortly. You can keep booking in the meantime.</Us>}
                  </>
                )}
                {step === "price" && priceQ === "open" && (
                  <form className="cq-form" onSubmit={(e) => {
                    e.preventDefault();
                    if (!qText.trim()) return setErr("Please type your question.");
                    setErr(""); setPriceQ("sent"); track("chat_answer", { question: "price", answer: "sent_question" });
                    fetch("/api/chat-lead", { method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
                      body: JSON.stringify({ ...a, name, email, question: qText, page: location.pathname + location.search, source: cameFrom(), zq_hp_field: hp, ms: Date.now() - t0.current }) }).catch(() => {});
                  }} noValidate>
                    <textarea rows={3} placeholder="Your question about pricing" aria-label="Your question about pricing" value={qText} onChange={(e) => setQText(e.target.value)} />
                    {err && <p className="cq-err" role="alert">{err}</p>}
                    <button type="submit">Send my question</button>
                  </form>
                )}
                {step === "price" && (
                  <Opts>
                    <button onClick={() => { setStep("details"); track("chat_answer", { question: "price", answer: "ok" }); }}>Sounds good, keep going</button>
                    {!showPrices && <button onClick={() => { setShowPrices(true); track("chat_answer", { question: "price", answer: "see_all" }); }}>See all prices</button>}
                    {showPrices && !priceQ && <button onClick={() => { setPriceQ("open"); track("chat_answer", { question: "price", answer: "has_question" }); }}>I have a question about pricing</button>}
                  </Opts>
                )}
                {past("price") && <><Me>Sounds good</Me><Us>Great. Just {details.length} quick questions so we can do your notarization properly, then you pick your time.</Us></>}
                {past("price") && details.map((d, i) => {
                  const done = step === "book" || i < di;
                  if (!done && i !== di) return null;
                  return (
                    <div key={d.key} className="cq-q">
                      <Us><b>{d.q}</b>{d.fee && site.witness && <span className="cq-sub">{a.kind === "online" ? `If you need us to provide them, online witnesses are ${site.witness.online} each. Each witness is another person who joins your video call.` : `If you need us to bring them, witnesses are ${site.witness.mobile} each. Each witness is another person who comes out to your signing, so with two witnesses that's three of us at your door.`}</span>}</Us>
                      {done && <Me>{(d.labels || {})[a[d.key]] || a[d.key]}</Me>}
                    </div>
                  );
                })}
              </>
            )}
            {step === "details" && cur && cur.multi && (
              <div className="cq-opts cq-multi">
                {cur.opts.map((o) => <button key={o} type="button" className={sel.includes(o) ? "on" : ""} aria-pressed={sel.includes(o)} onClick={() => toggle(o)}>{o}</button>)}
                <button type="button" className={typing ? "on" : ""} aria-pressed={typing} onClick={() => { setErr(""); setTyping(!typing); }}>{cur.other}</button>
                {typing && <input className="cq-other" type="text" placeholder={cur.ph} aria-label={cur.ph} autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") submitMulti(); }} />}
                {err && <p className="cq-err" role="alert">{err}</p>}
                <button type="button" className="cq-next" onClick={submitMulti}>Next</button>
              </div>
            )}
            {step === "details" && cur && !cur.multi && !showInput && (
              <Opts>
                {cur.opts.map((o) => <button key={o} onClick={() => answer(o)}>{(cur.labels || {})[o] || o}</button>)}
                {cur.other && <button onClick={() => setTyping(true)}>{cur.other}</button>}
              </Opts>
            )}
            {step === "details" && cur && showInput && (
              <form className="cq-form" onSubmit={submitTyped} noValidate autoComplete="on" key={cur.key}>
                {cur.fields && cur.fields.map((f, i) => (
                  <input key={f.auto} type="text" name={f.auto} autoComplete={f.auto} placeholder={f.ph} aria-label={f.ph} autoFocus={i === 0} value={parts[i]} onChange={(e) => setParts((p) => p.map((x, j) => (j === i ? e.target.value : x)))} />
                ))}
                {!cur.fields && <input type={cur.type || "text"} name={cur.auto || cur.key} autoComplete={cur.auto || "off"} inputMode={cur.type === "tel" ? "tel" : undefined} placeholder={cur.ph} aria-label={cur.ph} autoFocus
                  value={draft || (cur.key === "phone" && !draft ? savedPhone : "")} onChange={(e) => { setDraft(e.target.value); if (cur.key === "phone") setSavedPhone(""); }} />}
                {err && <p className="cq-err" role="alert">{err}</p>}
                <button type="submit">{di + 1 < details.length ? "Next" : "Pick my time"}</button>
                {di + 1 === details.length && <p className="cq-fine">A $25 deposit holds your time and goes toward your total.</p>}
              </form>
            )}
            {step === "book" && (
              <>
                <Us>That&apos;s everything, {first}. No more questions! 🎉 <b>{a.when === "Today" ? "Tap a time for today" : a.when === "Tomorrow" ? "Tap a time for tomorrow" : "Tap a day and time"} below.</b> Your answers are already filled in, so all that&apos;s left is the $25 deposit to book. Every booking is covered by our {GUAR.name}.</Us>
                {booked && <Us>You&apos;re booked! 🎉 A confirmation is on its way to {email.trim()}.</Us>}
                <iframe ref={cal} title="Pick a time" src={embedUrl()} className="cq-cal" style={calH ? { height: calH + 24 } : undefined} />
                {/* Apple Pay never shows inside an embedded Calendly, only on the full booking page (Nicolette confirmed Dec 11 it shows there). */}
                {apple && <p className="cq-fine cq-apay"><a href={calUrl()} target="_blank" rel="noopener" onClick={() => track("chat_answer", { question: "pay", answer: "apple_pay_link" })}>Prefer Apple Pay? Finish on the full booking page</a>. Your answers stay filled in.</p>}
                <p className="cq-fine">Calendar not loading? <a href={calUrl()}>Open the booking page</a>.</p>
              </>
            )}
          </div>
          </>)}
          {!msg && step !== "kind" && step !== "book" && <p className="cq-side"><button onClick={restart}>Start over</button><span aria-hidden="true">·</span><button onClick={() => { setMsg("open"); setErr(""); }}>Just send a message</button></p>}
          {!msg && step === "book" && <button className="cq-restart" onClick={restart}>Start over</button>}
          {!msg && step === "kind" && site.reviews && <p className="cq-foot"><span aria-hidden="true">★★★★★</span> <b>{site.rating}</b> from {site.reviews} Google reviews</p>}
        </div>
      )}
    </div>
  );
}
