"use client";
import { useEffect, useRef, useState } from "react";
import * as J from "@/lib/join";

// "Join our notary team" application, one question at a time (like the booking chat).
// Answers are kept on this device until sent, so a notary can leave and come back.
// On send: app/api/join/route.js emails info@ (headshot and background check attached) and adds the row to the Google Sheet.

const SAVE_KEY = "atx-join-v1";
const MAX_BG = 2.5 * 1024 * 1024; // background check upload limit (the whole request must stay under Vercel's 4.5 MB)

const load = () => { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); } catch { return null; } };
const save = (v) => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(v)); } catch {} };
const forget = () => { try { localStorage.removeItem(SAVE_KEY); } catch {} };

// Shrink a photo to 900 px on the long side as a JPEG, so it uploads fast and fits the email.
function shrinkPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      const s = Math.min(1, 900 / Math.max(im.width, im.height));
      const c = document.createElement("canvas");
      c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.86));
    };
    im.onerror = () => { URL.revokeObjectURL(url); reject(new Error("bad image")); };
    im.src = url;
  });
}
const readFile = (file) => new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = reject; r.readAsDataURL(file); });

function confetti() {
  if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  document.body.appendChild(c);
  const ctx = c.getContext("2d"); const dpr = window.devicePixelRatio || 1;
  c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
  const colors = ["#a8352b", "#262f6b", "#e3be6a", "#6fa8dc", "#ffffff"];
  const parts = Array.from({ length: 90 }, (_, i) => { const l = i % 2 === 0; return { x: l ? 0 : innerWidth, y: innerHeight * .75, vx: (l ? 1 : -1) * (4 + Math.random() * 7), vy: -(9 + Math.random() * 8), w: 6 + Math.random() * 5, h: 8 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, color: colors[i % 5] }; });
  const start = performance.now();
  (function f(t) { const life = t - start; ctx.clearRect(0, 0, innerWidth, innerHeight); ctx.globalAlpha = Math.max(0, 1 - life / 1800);
    for (const p of parts) { p.vy += .35; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.cos(p.r * 2)); ctx.restore(); }
    if (life < 1800) requestAnimationFrame(f); else c.remove(); })(start);
}

// Tap answers
function Pick({ options, value, onPick }) {
  return <div className="jn-opts">{options.map((o) => <button type="button" key={o} className={`jn-opt${value === o ? " on" : ""}`} aria-pressed={value === o} onClick={() => onPick(o)}>{o}</button>)}</div>;
}
function Multi({ options, value = [], onChange, small }) {
  return <div className={`jn-opts multi${small ? " small" : ""}`}>{options.map((o) => { const on = value.includes(o); return <button type="button" key={o} className={`jn-opt${on ? " on" : ""}`} aria-pressed={on} onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}>{o}</button>; })}</div>;
}

export default function JoinForm({ siteName, phone, phoneHref, email }) {
  const [a, setA] = useState({ areas: [], places: [], days: [], times: [], platforms: [], certs: [], gear: [], heard: [] });
  const [i, setI] = useState(-1); // -1 = intro
  const [photo, setPhoto] = useState(""); // data URL
  const [bg, setBg] = useState(null); // { name, data }
  const [msg, setMsg] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const opened = useRef(Date.now());
  const top = useRef(null);

  useEffect(() => { const s = load(); if (s?.a) { setA((p) => ({ ...p, ...s.a })); if (typeof s.i === "number") setI(s.i); } }, []);
  useEffect(() => { if (state !== "done") save({ a, i }); }, [a, i, state]);

  const set = (k, v) => { setA((p) => ({ ...p, [k]: v })); setMsg(""); };
  const txt = (k, extra = {}) => ({ value: a[k] || "", onChange: (e) => set(k, e.target.value), ...extra });
  const mobile = J.doesMobile(a.work);
  const online = J.doesOnline(a.work);

  // Each screen: title, optional help, body, and a check that returns an error message or "".
  // Screens with `when` are skipped when it returns false. `auto` screens move on as soon as an answer is tapped.
  const screens = [
    { id: "name", title: "First, what's your name?", body: <div className="jn-grid">
        <label>First name<input {...txt("first", { autoComplete: "given-name", autoFocus: true })} /></label>
        <label>Last name<input {...txt("last", { autoComplete: "family-name" })} /></label></div>,
      check: () => (!a.first?.trim() || !a.last?.trim()) ? "Please add your first and last name." : "" },
    { id: "contact", title: `Nice to meet you${a.first ? `, ${a.first.trim()}` : ""}! How do we reach you?`, body: <div className="jn-grid">
        <label>Mobile phone<input type="tel" {...txt("phone", { autoComplete: "tel", inputMode: "tel" })} /></label>
        <label>Email<input type="email" {...txt("email", { autoComplete: "email", inputMode: "email" })} /></label>
        <label className="full">Where do you live? City or ZIP<input {...txt("home", { autoComplete: "postal-code", placeholder: "Round Rock or 78664" })} /></label></div>,
      check: () => (String(a.phone || "").replace(/\D/g, "").length < 10 ? "Please add a 10 digit phone number." : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a.email || "") ? "Please check your email address." : !a.home?.trim() ? "Please add your city or ZIP." : "") },
    { id: "work", title: "What kind of jobs do you want?", help: "Mobile means you travel to the signer. Online means remote online notarization (RON) by video.", auto: true,
      body: <Pick options={J.WORK_TYPES} value={a.work} onPick={(v) => set("work", v)} />, check: () => !a.work ? "Tap one." : "" },
    { id: "commission", title: "Your Texas notary commission", help: "We check every commission on the Texas Secretary of State's notary search before sending jobs.", body: <>
        <div className="jn-grid">
          <label>Texas notary ID<input {...txt("notaryId", { inputMode: "numeric", placeholder: "e.g. 135556619", disabled: a.pending })} /></label>
          <label>Commission expires<input type="date" {...txt("expires", { disabled: a.pending })} /></label></div>
        <label className="jn-check"><input type="checkbox" checked={!!a.pending} onChange={(e) => set("pending", e.target.checked)} /><span>My commission is still being processed</span></label></>,
      check: () => a.pending ? "" : (!/^\d{5,12}$/.test(String(a.notaryId || "").replace(/\D/g, "")) ? "Please add your notary ID number (or tick the box if it's still being processed)." : !a.expires ? "Please add the expiration date." : "") },
    { id: "ron", when: () => online, title: "Online notary commission", help: "Texas requires a separate online notary commission for remote online notarizations.", body: <>
        <Pick options={J.RON_STATUS} value={a.ron} onPick={(v) => set("ron", v)} />
        <p className="jn-q">Online platforms you've used (tap all that fit)</p>
        <Multi small options={J.RON_PLATFORMS} value={a.platforms} onChange={(v) => set("platforms", v)} /></>,
      check: () => !a.ron ? "Tap your online commission status." : "" },
    { id: "areas", title: "Where do you want jobs?", help: online && !mobile ? "Online notaries can work statewide. Tap where you live so we can also send local leads if you ever go mobile." : "Tap every area you'll cover. You can change this later.", body: <>
        {J.JOIN_AREAS.map((g) => <div key={g.group}><p className="jn-q">{g.group}</p><Multi options={g.items} value={a.areas} onChange={(v) => set("areas", v)} /></div>)}
        <label className="jn-full">Towns or neighborhoods you cover (optional)<input {...txt("towns", { placeholder: "Round Rock, Hutto, north Austin" })} /></label></>,
      check: () => !a.areas.length ? "Tap at least one area." : (a.areas.includes("Other Texas") && !a.towns?.trim()) ? "You picked Other Texas: please type the towns or counties." : "" },
    { id: "travel", when: () => mobile, title: "How far will you drive for a job?", auto: true, body: <Pick options={J.TRAVEL} value={a.travel} onPick={(v) => set("travel", v)} />, check: () => !a.travel ? "Tap one." : "" },
    { id: "places", when: () => mobile, title: "Where are you comfortable meeting signers?", help: "Tap all that fit. Hospital and jail visits are some of our most requested jobs.",
      body: <Multi options={J.PLACES} value={a.places} onChange={(v) => set("places", v)} />, check: () => !a.places.length ? "Tap at least one." : "" },
    { id: "avail", title: "When are you usually available?", body: <>
        <p className="jn-q">Days</p><Multi small options={J.DAYS} value={a.days} onChange={(v) => set("days", v)} />
        <p className="jn-q">Times</p><Multi options={J.TIMES} value={a.times} onChange={(v) => set("times", v)} /></>,
      check: () => !a.days.length ? "Tap the days you're usually free." : !a.times.length ? "Tap at least one time of day." : "" },
    { id: "rush", title: "Can you take same day and rush jobs?", help: "Some clients need a notary within the hour, often at a hospital.", auto: true,
      body: <Pick options={J.RUSH} value={a.rush} onPick={(v) => set("rush", v)} />, check: () => !a.rush ? "Tap one." : "" },
    { id: "nna", title: "Are you an NNA Certified Notary Signing Agent?", body: <>
        <Pick options={J.NNA} value={a.nna} onPick={(v) => set("nna", v)} />
        <p className="jn-q">Any other training or certifications? (optional)</p>
        <Multi small options={J.CERTS} value={a.certs} onChange={(v) => set("certs", v)} />
        <label className="jn-full">Anything else? (optional)<input {...txt("certsOther", { placeholder: "Course name, year" })} /></label></>,
      check: () => !a.nna ? "Tap Yes or No for NNA." : "" },
    { id: "bg", title: "Background check", help: "Many title companies and hospitals ask for a recent one.", body: <>
        <p className="jn-q">When did you last pass a background check?</p>
        <Pick options={J.BG_WHEN} value={a.bgWhen} onPick={(v) => set("bgWhen", v)} />
        {a.bgWhen && a.bgWhen !== "Never had one" && <>
          <p className="jn-q">Who ran it?</p>
          <Pick options={J.BG_BY} value={a.bgBy} onPick={(v) => set("bgBy", v)} />
          {a.bgBy === "Other" && <label className="jn-full">Company name<input {...txt("bgByOther")} /></label>}
          <p className="jn-q">Do you have a copy you can share?</p>
          <Pick options={J.BG_COPY} value={a.bgCopy} onPick={(v) => set("bgCopy", v)} />
          {a.bgCopy === J.BG_COPY[0] && <label className="jn-file">
            <input type="file" accept="application/pdf,image/*" onChange={async (e) => {
              const f = e.target.files?.[0]; if (!f) return;
              if (f.size > MAX_BG) { setBg(null); setMsg(`That file is over 2.5 MB. Please email it to ${email} instead.`); return; }
              setBg({ name: f.name, data: await readFile(f) }); setMsg("");
            }} />
            <span>{bg ? `✓ ${bg.name}` : "Choose the file (PDF or photo)"}</span></label>}
        </>}</>,
      check: () => !a.bgWhen ? "Tap when your last background check was." : (a.bgWhen !== "Never had one" && !a.bgCopy) ? "Tell us if you have a copy." : "" },
    { id: "eo", title: "Do you carry E&O insurance?", help: "Errors and omissions insurance. Your $10,000 Texas notary bond is separate.", body: <>
        <Pick options={J.EO} value={a.eo} onPick={(v) => set("eo", v)} />
        {a.eo === "Yes" && <label className="jn-full">Coverage amount<input {...txt("eoAmount", { placeholder: "$25,000" })} /></label>}</>,
      check: () => !a.eo ? "Tap one." : "" },
    { id: "exp", title: "Your experience", body: <>
        <p className="jn-q">Years as a notary</p><Pick options={J.YEARS} value={a.years} onPick={(v) => set("years", v)} />
        <p className="jn-q">Loan signings completed</p><Pick options={J.SIGNINGS} value={a.signings} onPick={(v) => set("signings", v)} />
        <label className="jn-full">Languages you speak<input {...txt("languages", { placeholder: "English, Spanish" })} /></label></>,
      check: () => !a.years ? "Tap your years as a notary." : !a.signings ? "Tap how many loan signings you've done." : "" },
    { id: "gear", title: "What do you have ready to go?", help: "Tap all that fit.", body: <Multi options={J.GEAR} value={a.gear} onChange={(v) => set("gear", v)} />, check: () => "" },
    { id: "photo", title: "Add a headshot or a selfie", help: "Face the camera, plain background, good light. A smile helps clients feel at ease.", body: <>
        <div className="jn-photo">
          <label className="jn-photo-pick">
            <input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; try { setPhoto(await shrinkPhoto(f)); set("photoLater", false); } catch { setMsg("That photo didn't open. Try a JPG or PNG."); } }} />
            {photo ? <img src={photo} alt="Your photo" /> : <span>Tap to add<br />a photo</span>}
          </label>
          {photo && <button type="button" className="jn-link" onClick={() => setPhoto("")}>Remove photo</button>}
        </div>
        <p className="jn-q">May we list you on our website as a notary on our team?</p>
        <Pick options={J.LISTING} value={a.listing} onPick={(v) => set("listing", v)} />
        {!photo && <label className="jn-check"><input type="checkbox" checked={!!a.photoLater} onChange={(e) => set("photoLater", e.target.checked)} /><span>I'll send a photo later</span></label>}</>,
      check: () => (!photo && !a.photoLater) ? "Please add a photo, or tick “I'll send a photo later”." : !a.listing ? "Tap Yes or No for the website listing." : "" },
    { id: "last", title: "Last step!", body: <>
        <p className="jn-q">How did you hear about us? (optional)</p>
        <Multi small options={J.HEARD} value={a.heard} onChange={(v) => set("heard", v)} />
        <label className="jn-full">Anything else we should know? (optional)<textarea rows={3} {...txt("notes")} /></label>
        <label className="jn-check"><input type="checkbox" checked={!!a.consent} onChange={(e) => set("consent", e.target.checked)} />
          <span>The information above is true. {siteName} may verify my commission and contact me by phone, text and email about notary work.</span></label></>,
      check: () => !a.consent ? "Please tick the box to send." : "" },
  ];
  const live = screens.filter((s) => !s.when || s.when());
  const idx = Math.min(i, live.length - 1);
  const cur = idx >= 0 ? live[idx] : null;
  const isLast = idx === live.length - 1;

  const go = (n) => { setI(n); setMsg(""); requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" })); };
  // Tap-to-advance: move on right after the tap, once React has the new answer.
  const pending = useRef(false);
  useEffect(() => { if (pending.current && cur && !cur.check()) { pending.current = false; const t = setTimeout(() => go(idx + 1), 260); return () => clearTimeout(t); } pending.current = false; }, [a]); // eslint-disable-line
  const onBodyClick = (e) => { if (cur?.auto && e.target.closest?.(".jn-opt")) pending.current = true; };

  async function submit() {
    setState("sending");
    const body = { ...a, photo, photoLater: !photo && a.photoLater, bg, zq_hp_field: a.zq_hp_field || "", zq_ms: Date.now() - opened.current };
    try {
      const r = await fetch("/api/join", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (r.ok) { setState("done"); forget(); confetti(); top.current?.scrollIntoView({ behavior: "smooth" }); }
      else setState("error");
    } catch { setState("error"); }
  }
  function next() {
    const err = cur.check();
    if (err) { setMsg(err); return; }
    if (isLast) submit(); else go(idx + 1);
  }

  if (state === "done") return (
    <div className="jn-card jn-done" ref={top} role="status">
      <p className="kicker">Application sent</p>
      <h2>Thanks, {a.first?.trim() || "friend"}! You're on our list.</h2>
      <p>We'll check your commission and reach out by text or email, usually within a few days. When a job comes up in {a.areas.slice(0, 2).join(" or ") || "your area"}, you'll hear from us first.</p>
      <p className="muted">Questions? Call or text <a href={phoneHref}>{phone}</a> or email <a href={`mailto:${email}`}>{email}</a>.</p>
    </div>
  );

  if (!cur) return (
    <div className="jn-card jn-intro" ref={top}>
      <p className="kicker">Join our notary team</p>
      <h1>Texas notaries: get local jobs sent to you</h1>
      <p className="lead">We bring in mobile and online notary clients across Texas every day: homes, offices, hospitals, care homes and law firms. Tell us where and when you work, and we'll send you the jobs that fit.</p>
      <ul className="jn-perks">
        <li><b>You pick the areas and hours.</b> Say yes only to jobs that suit you.</li>
        <li><b>Mobile, online or both.</b> Online notaries can work from anywhere in Texas.</li>
        <li><b>Get seen.</b> With your OK, we list your photo on our website as a notary on our team.</li>
      </ul>
      <button type="button" className="btn btn-call jn-start" onClick={() => go(0)}>Start (about 5 minutes)</button>
      <p className="small muted">Have ready: your notary ID and commission date, and a photo of yourself.</p>
    </div>
  );

  return (
    <div className="jn-card" ref={top}>
      <div className="jn-top">
        <button type="button" className="jn-back" onClick={() => go(idx - 1)} aria-label="Back">←</button>
        <div className="jn-bar" aria-hidden="true"><span style={{ width: `${((idx + 1) / live.length) * 100}%` }} /></div>
        <span className="jn-count">{idx + 1} of {live.length}</span>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); next(); }} onClick={onBodyClick} key={cur.id} className="jn-step">
        <input type="text" name="zq_hp_field" tabIndex={-1} autoComplete="new-password" className="jn-hp" aria-hidden="true" value={a.zq_hp_field || ""} onChange={(e) => set("zq_hp_field", e.target.value)} />
        <h2>{cur.title}</h2>
        {cur.help && <p className="muted jn-help">{cur.help}</p>}
        {cur.body}
        {msg && <p className="jn-err" role="alert">{msg}</p>}
        {state === "error" && <p className="jn-err" role="alert">Something went wrong sending your application. Please try again, or email <a href={`mailto:${email}?subject=${encodeURIComponent("Notary team application")}`}>{email}</a> or text <a href={phoneHref}>{phone}</a>.</p>}
        <button type="submit" className={`btn ${isLast ? "btn-call" : "btn-ink"} jn-next`} disabled={state === "sending"}>
          {isLast ? (state === "sending" ? "Sending..." : "Send my application") : "Next"}
        </button>
      </form>
    </div>
  );
}
