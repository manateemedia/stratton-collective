import { SITE, PRICING } from "@/lib/site";
import { vcard } from "@/lib/vcard";

// "Save for later" on the QR sticker page: emails the visitor our info (with a contact card)
// and tells us a new sticker lead came in. Uses the same Resend key as the firm sign-ups.
const TO = "info@strattoncollective.org";
const FROM_DOMAIN = "mail.theatxnotary.com";
const clean = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
// Each sticker design has its own QR link (/book?s=sunset|howdy|weird) so we know which one they scanned.
const STICKERS = { sunset: "Keep Austin Notarized", howdy: "Howdy, Y'all Need a Notary?", weird: "Weirdly Fast Notary" };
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
  const email = clean(d.email);
  const name = clean(d.name, 80);
  const phone = clean(d.phone, 40);
  const need = clean(d.need, 300);
  const sticker = STICKERS[clean(d.s, 20)] ? clean(d.s, 20) : "";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return Response.json({ ok: false, error: "email" }, { status: 400 });
  const maybeSpam = !!clean(d.zq_hp_field) || (typeof d.ms === "number" && d.ms < 1500);

  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (!key) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const hi = name ? `Hi ${esc(name.split(" ")[0])},` : "Hi there,";
  const prices = (PRICING || []).map((p) => `<li><b>${esc(p.name)}</b> (${esc(p.when)}): ${esc(p.price)}</li>`).join("");
  // Buttons in a 2x2 grid: booking on top, call and text below. Tables keep them aligned in every mail app.
  const cell = (href, label, solid) => `<td width="50%" style="padding:5px;vertical-align:top"><a href="${href}" style="display:block;padding:14px 8px;border-radius:12px;border:2px solid #262f6b;background:${solid ? "#262f6b" : "#ffffff"};color:${solid ? "#ffffff" : "#262f6b"};font-weight:700;font-size:15px;line-height:1.25;text-align:center;text-decoration:none">${label}</a></td>`;
  const buttons = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;max-width:520px;margin:6px 0 10px -5px"><tr>${cell(SITE.bookMobile, "Book a mobile notary", true)}${cell(SITE.bookOnline, "Book an online notary", true)}</tr><tr>${cell(SITE.phoneHref, `Call ${esc(SITE.phone)}`, false)}${cell(SITE.smsHref, "Text us", false)}</tr></table>`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222;max-width:560px">
<p>${hi}</p>
<p>Thanks for scanning our sticker! Here is everything you need for whenever you need a notary. We also attached a contact card so you can save us in your phone.</p>
${sticker ? `<p><img src="${SITE.url}/stickers/${sticker}.png" alt="${esc(STICKERS[sticker])} sticker" width="260" style="max-width:100%;height:auto;border:0;display:block"></p>` : `<p style="margin:18px 0 6px"><b>Which sticker did you find?</b></p><table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse"><tr>${Object.entries(STICKERS).map(([k, label]) => `<td style="padding:0 8px 0 0;vertical-align:top"><img src="${SITE.url}/stickers/${k}.png" alt="${esc(label)} sticker" width="150" style="width:150px;max-width:100%;height:auto;border:0;display:block"></td>`).join("")}</tr></table>`}
${buttons}
<p><b>${esc(SITE.name)}</b><br>Mobile notary (we come to you) and online notary by video<br>Austin and nearby, open 7 days, 8am to 8pm<br>Phone and text: ${esc(SITE.phone)}<br>${esc(SITE.url)}</p>
<p><b>Mobile notary prices</b></p><ul>${prices}</ul>
<p><b>Online notary:</b> $50 per session (1 signer, up to 2 stamps), from anywhere with your phone or computer.</p>
<p><b>In the hospital?</b> We can often be at the bedside within 1 hour: ${SITE.url}/hospital-notary-austin</p>
<p><b>What to have ready:</b> a current photo ID for every signer, and your documents unsigned. Need witnesses? We can bring them.</p>
<p>Questions? Just reply to this email.</p>
<p>Keep Austin notarized,<br>Nicolette<br>${esc(SITE.name)}</p>
<p style="font-size:12px;color:#777">You got this one email because you asked us to send our info at ${esc(SITE.url)}/book. We will not add you to a mailing list. ${esc(SITE.commissionText || "")}</p>
</div>`;

  const sentToVisitor = maybeSpam ? true : await send(key, {
    from: `${SITE.name} <hello@${FROM_DOMAIN}>`,
    to: [email],
    reply_to: TO,
    subject: `${SITE.name} info`,
    html,
    attachments: [{ filename: "the-atx-notary.vcf", content: Buffer.from(vcard()).toString("base64") }],
  });

  const rows = [["Email", email], ["Name", name], ["Phone", phone], ["Needs", need], ["Sticker scanned", sticker ? STICKERS[sticker] : "Unknown (older sticker or typed the link)"], ["Came from", "QR sticker page (/book), Save for later"]]
    .filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 10px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join("");
  await send(key, {
    from: `Sticker leads <signups@${FROM_DOMAIN}>`,
    to: [TO],
    reply_to: email,
    subject: `${maybeSpam ? "[Possible spam] " : ""}New sticker lead: ${name || email}${need ? ` (${need.slice(0, 40)})` : ""}`,
    html: `<div style="font-family:Arial,sans-serif;font-size:14px"><p>Someone scanned a sticker and saved your info for later. ${maybeSpam ? "This one looks like a bot, so no email went to them." : "They were emailed your info and contact card."} Reply to reach them, or call or text if they left a number.</p><table>${rows}</table></div>`,
  });

  return sentToVisitor ? Response.json({ ok: true }) : Response.json({ ok: false, error: "send_failed" }, { status: 502 });
}
