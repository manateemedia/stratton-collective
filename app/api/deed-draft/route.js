import { SITE } from "@/lib/site";
import { quitclaimPdf } from "@/lib/deeds/quitclaim";

// Quitclaim deed intake. Builds a DRAFT watermarked PDF from the customer's written answers and emails it
// to our review inbox (the "queue"). Nothing is stored on our servers. Customer payment and release of the
// clean copy are separate steps that are not built yet.
const TO = "info@strattoncollective.org";
const REVIEWERS = [TO, "tara.flnotary@gmail.com"];
const FROM_DOMAIN = "mail.theatxnotary.com";
const clean = (v, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const party = (v) => (Array.isArray(v) ? v.slice(0, 6).map((p) => ({ name: clean(p?.name, 160), address: clean(p?.address, 240), agent: p?.byAgent ? clean(p?.agent, 160) : "" })).filter((p) => p.name && p.address) : []);

async function send(key, body) {
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) console.error("Resend send failed", r.status, (await r.text()).slice(0, 300));
  return r.ok;
}

export async function POST(req) {
  let d;
  try { d = await req.json(); } catch { return Response.json({ ok: false, error: "bad_request" }, { status: 400 }); }
  if (clean(d.zq_hp_field)) return Response.json({ ok: true });
  const f = {
    name: clean(d.name, 120), email: clean(d.email, 200), phone: clean(d.phone, 40),
    county: clean(d.county, 60), propertyAddress: clean(d.propertyAddress, 240), parcel: clean(d.parcel, 60),
    legal: clean(d.legal, 6000), grantors: party(d.grantors), grantees: party(d.grantees), vesting: clean(d.vesting, 300),
    consideration: clean(d.consideration, 20).replace(/[^0-9.,]/g, ""), mortgage: clean(d.mortgage, 20), notes: clean(d.notes, 2000),
    signing: clean(d.signing, 40), haveDeed: clean(d.haveDeed, 10),
  };
  const m = typeof d.legalPhoto === "string" && d.legalPhoto.length < 4_000_000 ? d.legalPhoto.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/) : null;
  const photo = m ? m[1] : "";
  if (!f.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email) || f.phone.length < 7 || !f.county || (!f.legal && !photo) || !f.grantors.length || !f.grantees.length || !f.consideration || !d.consent || !d.terms) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }
  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (!key) {
    // Preview builds have no email key. Accept the answers so the form can be tried end to end.
    if (process.env.VERCEL_ENV !== "production") return Response.json({ ok: true, preview: true });
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const pdf = await quitclaimPdf({ ...f, returnName: f.grantees[0].name, returnAddress: f.grantees[0].address }, { draft: true });
  const rows = [
    ["Customer", f.name], ["Email", f.email], ["Phone", f.phone], ["County", f.county], ["Property address", f.propertyAddress], ["Parcel number", f.parcel],
    ["Current owners (grantors)", f.grantors.map((p) => `${p.name}, ${p.address}${p.agent ? ` (signing under power of attorney: ${p.agent})` : ""}`).join(" | ")], ["Receiving (grantees)", f.grantees.map((p) => `${p.name}, ${p.address}`).join(" | ")],
    ["Wording after grantee names", f.vesting], ["Amount paid", `$${f.consideration}`], ["Mortgage on the property", f.mortgage], ["Has a copy of the current deed", f.haveDeed], ["How they want to sign", f.signing], ["Notes", f.notes],
  ].filter(([, v]) => v);
  const html = `<h2>Quitclaim deed draft to review</h2><p>The draft is attached with a DRAFT watermark. It was filled from the customer's written answers exactly as typed. Reply to this email to reach the customer.</p><table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="border-bottom:1px solid #ddd"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #ddd">${esc(v)}</td></tr>`).join("")}</table>${f.legal ? `<h3>Legal description as typed</h3><pre style="white-space:pre-wrap">${esc(f.legal)}</pre>` : "<h3>Legal description</h3><p>The customer sent a photo (attached). Type it into the deed from the photo.</p>"}`;
  const ok = await send(key, {
    from: `${SITE.name} documents <signups@${FROM_DOMAIN}>`, to: REVIEWERS, reply_to: f.email,
    subject: `Quitclaim deed to review: ${f.name} (${f.county} County)`, html,
    attachments: [{ filename: `DRAFT quitclaim deed ${f.name}.pdf`.replace(/[^\w .-]/g, ""), content: Buffer.from(pdf).toString("base64") }, ...(photo ? [{ filename: "legal-description-photo.jpg", content: photo }] : [])],
  });
  if (!ok) return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  await send(key, {
    from: `${SITE.name} <hello@${FROM_DOMAIN}>`, to: [f.email], reply_to: TO, subject: "We received your quitclaim deed answers. Your draft is on the way",
    html: `<p>Hi ${esc(f.name)},</p><p>We received your answers for your quitclaim deed in ${esc(f.county)} County. Thank you.</p><p>We are preparing your document now, typed from exactly what you wrote. You will have your draft back within 24 hours most of the time, and 48 hours at the most. We will email it to you to review, and nothing is signed or recorded until you approve it.</p><p>Questions? Reply to this email or call or text ${SITE.phone}.</p><p>${esc(SITE.name)} is not a law firm and does not give legal advice.</p><p>${esc(SITE.name)}</p>`,
  });
  return Response.json({ ok: true });
}
