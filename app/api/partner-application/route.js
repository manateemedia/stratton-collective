import { SITE } from "@/lib/site";

// Applications for the one-firm partnership page (/law-firm-partner). Emails the details to us
// and a short confirmation to the firm via Resend. Nothing is stored on our servers.
const TO = "info@strattoncollective.org";
const FROM_DOMAIN = "mail.theatxnotary.com";

const clean = (v, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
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
  try { d = await req.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }
  const maybeSpam = !!clean(d.zq_hp_field);
  const f = {
    firm: clean(d.firm, 150), website: clean(d.website, 200), practice: clean(d.practice, 120), clients: clean(d.clients, 40),
    volume: clean(d.volume, 30), name: clean(d.name, 120), title: clean(d.title, 120), email: clean(d.email, 200),
    phone: clean(d.phone, 40), notes: clean(d.notes, 2000),
  };
  if (!f.firm || !f.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email) || f.phone.length < 7 || !d.consent) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }
  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (!key) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const rows = [
    ["Site", SITE.url], ["Firm", f.firm], ["Website", f.website], ["Practice", f.practice], ["Clients", f.clients],
    ["Notarizations a month", f.volume], ["Contact", `${f.name}${f.title ? `, ${f.title}` : ""}`], ["Email", f.email],
    ["Phone", f.phone], ["Where cases get stuck", f.notes],
  ].filter(([, v]) => v);
  const html = `<h2>New law firm partnership application</h2><table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="border-bottom:1px solid #ddd"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #ddd">${esc(v)}</td></tr>`).join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const ok = await send(key, { from: `Partner applications <signups@${FROM_DOMAIN}>`, to: [TO], reply_to: f.email, subject: `${maybeSpam ? "[Possible spam] " : ""}Partnership application: ${f.firm}`, html, text });
  if (!ok) return Response.json({ ok: false, error: "send_failed" }, { status: 502 });

  if (!maybeSpam) await send(key, {
    from: `${SITE.name} <hello@${FROM_DOMAIN}>`, to: [f.email], reply_to: TO,
    subject: "We received your application",
    text: `Hi ${f.name},\n\nThanks for applying on behalf of ${f.firm}. I read every application myself and will reach out if it looks like a fit.\n\nQuestions in the meantime? Call or text ${SITE.phone} or reply to this email.\n\nNicolette Stratton\n${SITE.name}`,
  });
  return Response.json({ ok: true });
}
