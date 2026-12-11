import { SITE } from "@/lib/site";
import { vcard } from "@/lib/vcard";
import { infoEmail, STICKERS } from "@/lib/infoEmail";

// "Save for later" on the QR sticker page: emails the visitor our info (with a contact card)
// and tells us a new sticker lead came in. Uses the same Resend key as the firm sign-ups.
const TO = "info@strattoncollective.org";
// Gainesville sends from the Austin mail domain until mail.strattoncollective.org is set up in Resend.
const FROM_DOMAIN = "mail.theatxnotary.com";
const clean = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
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

  const plain = clean(d.s, 20) === "brand";
  const html = infoEmail({ name, sticker, plain });

  const sentToVisitor = maybeSpam ? true : await send(key, {
    from: `${SITE.name} <hello@${FROM_DOMAIN}>`,
    to: [email],
    reply_to: TO,
    subject: `${SITE.name} info`,
    html,
    attachments: [{ filename: "stratton-collective.vcf", content: Buffer.from(vcard()).toString("base64") }],
  });

  const rows = [["Email", email], ["Name", name], ["Phone", phone], ["Needs", need], ["Sticker scanned", plain ? "None (came from a Facebook post)" : sticker ? STICKERS[sticker] : "Unknown (typed the link)"], ["Came from", "QR sticker page (/book), Save for later"]]
    .filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 10px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join("");
  await send(key, {
    from: `Gainesville leads <signups@${FROM_DOMAIN}>`,
    to: [TO, ...(SITE.leadCopyTo || [])],
    reply_to: email,
    subject: `${maybeSpam ? "[Possible spam] " : ""}New Gainesville ${plain ? "Facebook" : "sticker"} lead: ${name || email}${need ? ` (${need.slice(0, 40)})` : ""}`,
    html: `<div style="font-family:Arial,sans-serif;font-size:14px"><p>Someone ${plain ? "tapped a Facebook post" : "scanned a sticker"} and saved your info for later. ${maybeSpam ? "This one looks like a bot, so no email went to them." : "They were emailed your info and contact card."} Reply to reach them, or call or text if they left a number.</p><table>${rows}</table></div>`,
  });

  return sentToVisitor ? Response.json({ ok: true }) : Response.json({ ok: false, error: "send_failed" }, { status: 502 });
}
