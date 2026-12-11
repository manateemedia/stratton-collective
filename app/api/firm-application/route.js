import { SITE } from "@/lib/site";
import { industry } from "@/lib/enterprise";

// Law firm account requests. Emails the details to us and a confirmation to the firm, via Resend.
// Needs RESEND_API_KEY in Vercel (send-only key for mail.theatxnotary.com). Nothing is stored on our servers.
const TO = "info@strattoncollective.org";
const FROM_DOMAIN = "mail.theatxnotary.com";

const clean = (v, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const list = (v) => (Array.isArray(v) ? v.map((x) => clean(x, 80)).filter(Boolean).slice(0, 20) : []);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Random-letter filler such as "yjdkjTWSsojINscpnZOXWeC": one long word, letters only, with capitals
// scattered through it. Real names like "McDonald" or "JPMorganChase" have at most two such switches.
function looksRandom(v) {
  if (!/^[A-Za-z]{10,}$/.test(v)) return false;
  return (v.match(/[a-z][A-Z]/g) || []).length >= 3;
}

async function send(key, body) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) console.error("Resend send failed", r.status, (await r.text()).slice(0, 300));
  return r.ok;
}

export async function POST(req) {
  let d;
  try { d = await req.json(); } catch { return Response.json({ ok: false, error: "bad_request" }, { status: 400 }); }
  // Spam scoring. No single signal drops a request (browser autofill can fill the hidden field, and a
  // cached page may not send the timer), but two together do. Dropped requests still get an "ok" reply
  // so the bot does not learn to change tactics.
  const hp = !!clean(d.zq_hp_field);
  const ms = Number(d.zq_ms);
  const tooFast = Number.isFinite(ms) && ms < 4000; // nobody fills this form in under 4 seconds
  const noTimer = !Number.isFinite(ms);
  const junkFields = [d.firm, d.name, d.city, d.title, d.besttime, d.notes].filter((v) => looksRandom(clean(v, 200))).length;
  const score = (hp ? 2 : 0) + (tooFast ? 2 : 0) + (noTimer ? 1 : 0) + (junkFields >= 2 ? 3 : 0);
  if (score >= 4) {
    console.log("firm-application: dropped as spam", { hp, tooFast, noTimer, junkFields });
    return Response.json({ ok: true });
  }
  const maybeSpam = score >= 2;

  const ind = industry(clean(d.industry, 40)) || industry("law-firms");
  const f = {
    firm: clean(d.firm, 150), website: clean(d.website, 200), city: clean(d.city, 100), state: clean(d.state, 50),
    attorneys: clean(d.attorneys, 30), practice: list(d.practice),
    name: clean(d.name, 120), title: clean(d.title, 120), email: clean(d.email, 200), phone: clean(d.phone, 40), besttime: clean(d.besttime, 60),
    docs: list(d.docs), signers: clean(d.signers, 30), witnesses: clean(d.witnesses, 30), clients: clean(d.clients, 60),
    volume: clean(d.volume, 30), start: clean(d.start, 40), billing: clean(d.billing, 40), notes: clean(d.notes, 2000),
  };
  if (!f.firm || !f.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email) || f.phone.length < 7 || !d.consent) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (!key) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const rows = [
    ["Site", `${SITE.name} (${SITE.url})`], ["Industry", ind.nav], [ind.Org, f.firm], ["Website", f.website], ["Office", [f.city, f.state].filter(Boolean).join(", ")],
    [ind.form.sizeLabel, f.attorneys], [ind.form.areaLabel, f.practice.join(", ")], ["Contact", `${f.name}${f.title ? `, ${f.title}` : ""}`],
    ["Email", f.email], ["Phone", f.phone], ["Best time to reach", f.besttime], ["Documents", f.docs.join(", ")],
    ["Signers per document", f.signers], ["Witnesses needed", f.witnesses], ["Where clients are", f.clients],
    ["Expected signings a month", f.volume], ["Want to start", f.start], ["Billing interest", f.billing], ["Notes", f.notes],
  ].filter(([, v]) => v);
  const html = `<h2>New ${esc(ind.label)} account request</h2><p>Reply to this email to reach ${esc(f.name)} directly. Promised: first 3 signings free, and a 15 minute setup call (they book it or call or text us; next day at the earliest, same day if they ask).</p><table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="border-bottom:1px solid #ddd"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #ddd">${esc(v)}</td></tr>`).join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const ok = await send(key, { from: `Account signups <signups@${FROM_DOMAIN}>`, to: [TO], reply_to: f.email, subject: `${maybeSpam ? "[Possible spam] " : ""}New ${ind.label} account: ${f.firm} (${SITE.name})`, html, text });
  if (!ok) return Response.json({ ok: false, error: "send_failed" }, { status: 502 });

  if (!maybeSpam) await send(key, {
    from: `${SITE.name} <hello@${FROM_DOMAIN}>`, to: [f.email], reply_to: TO,
    subject: `We received your ${ind.label} account request`,
    text: `Hi ${f.name},\n\nThanks for creating a ${ind.label} account with ${SITE.name} for ${f.firm}. Your next step is a 15 minute setup call, as soon as tomorrow. ${SITE.bookSetup ? `Pick a time here: ${SITE.bookSetup}` : `Call or text ${SITE.phone} to pick a time.`} Need to start today? Call or text ${SITE.phone} and we will fit you in.\n\nYour first 3 signings are free. We want you to see how well this works for ${f.firm} before you pay anything.\n\nQuestions in the meantime? Call or text ${SITE.phone} or reply to this email.\n\n${SITE.name}\n${SITE.url}`,
  });
  return Response.json({ ok: true });
}
