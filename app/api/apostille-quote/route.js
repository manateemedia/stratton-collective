import { SITE } from "@/lib/site";

// Apostille quote requests. Emails the details to us and a copy to the client, via Resend.
// Needs resend_api_key (or RESEND_API_KEY) in Vercel. Nothing is stored on our servers.
const TO = "info@strattoncollective.org";
const FROM_DOMAIN = "mail.theatxnotary.com";

const clean = (v, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const list = (v) => (Array.isArray(v) ? v.map((x) => clean(x, 80)).filter(Boolean).slice(0, 20) : []);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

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
  const maybeSpam = !!clean(d.zq_hp_field);
  const f = {
    docTypes: list(d.docTypes), docCount: clean(d.docCount, 30), pages: clean(d.pages, 30), issuedState: clean(d.issuedState, 60),
    country: clean(d.country, 80), purpose: clean(d.purpose, 60), haveDocs: clean(d.haveDocs, 60), needsNotary: clean(d.needsNotary, 60),
    translation: clean(d.translation, 20), speed: clean(d.speed, 30), deadline: clean(d.deadline, 20), shipTo: clean(d.shipTo, 60),
    shipCity: clean(d.shipCity, 120), name: clean(d.name, 120), email: clean(d.email, 200), phone: clean(d.phone, 40),
    contactPref: clean(d.contactPref, 20), notes: clean(d.notes, 3000),
  };
  if (!f.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email) || f.phone.length < 7 || !f.country || !f.issuedState || !f.docTypes.length || !d.consent) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (!key) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const rows = [
    ["Site", `${SITE.name} (${SITE.url})`], ["Name", f.name], ["Email", f.email], ["Phone", f.phone], ["Best way to reach", f.contactPref],
    ["Document types", f.docTypes.join(", ")], ["Number of documents", f.docCount], ["Total pages", f.pages],
    ["Issued or notarized in", f.issuedState], ["Destination country", f.country], ["Used for", f.purpose],
    ["Documents in hand", f.haveDocs], ["Needs notarization first", f.needsNotary], ["Translation", f.translation],
    ["Speed", f.speed], ["Needed by", f.deadline], ["Ship to", f.shipTo], ["Delivery city and country", f.shipCity], ["Notes", f.notes],
  ].filter(([, v]) => v);
  const html = `<h2>New apostille quote request</h2><p>Reply to this email to reach ${esc(f.name)} directly. Promised: a flat price and timeline, usually the same business day.</p><table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="border-bottom:1px solid #ddd"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #ddd">${esc(v)}</td></tr>`).join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const ok = await send(key, { from: `Apostille quotes <signups@${FROM_DOMAIN}>`, to: [TO], reply_to: f.email, subject: `${maybeSpam ? "[Possible spam] " : ""}Apostille quote: ${f.docTypes.slice(0, 2).join(", ")} to ${f.country} (${SITE.name})`, html, text });
  if (!ok) return Response.json({ ok: false, error: "send_failed" }, { status: 502 });

  if (!maybeSpam) await send(key, {
    from: `${SITE.name} <hello@${FROM_DOMAIN}>`, to: [f.email], reply_to: TO,
    subject: "We received your apostille quote request",
    text: `Hi ${f.name},\n\nThanks for your apostille quote request. We'll review it and reply with a flat price and timeline, usually the same business day.\n\nHere's what you sent:\n${rows.slice(1).map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nPlease don't mail any documents until we reply with instructions.\n\nQuestions? Call or text ${SITE.phone} or reply to this email.\n\n${SITE.name}\n${SITE.url}`,
  });
  return Response.json({ ok: true });
}
