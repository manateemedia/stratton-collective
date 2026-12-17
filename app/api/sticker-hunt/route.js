import { SITE } from "@/lib/site";
import { HUNT, huntOpen, refCode, WHERE, NEED, WHEN, WHO } from "@/lib/hunt";
import { STICKERS } from "@/lib/infoEmail";

// Sticker Hunt entry. Nothing is stored on our servers: each entry is emailed to us (with a machine-readable
// HUNT line used for the drawing) and the entrant gets a confirmation with their share link.
const TO = "info@strattoncollective.org";
const FROM_DOMAIN = "mail.thehomosassanotary.com";
const clean = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const pick = (v, list) => (list.includes(v) ? v : "");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

async function send(key, body) {
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) console.error("Resend send failed", r.status, (await r.text()).slice(0, 300));
  return r.ok;
}

export async function POST(req) {
  if (!huntOpen()) return Response.json({ ok: false, error: "closed" }, { status: 410 });
  let d;
  try { d = await req.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }
  const email = clean(d.email).toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return Response.json({ ok: false, error: "email" }, { status: 400 });
  if (d.rules !== true) return Response.json({ ok: false, error: "rules" }, { status: 400 });
  const f = {
    name: clean(d.name, 80), phone: clean(d.phone, 40), textOk: d.textOk === true,
    where: pick(d.where, WHERE), need: pick(d.need, NEED), when: pick(d.when, WHEN), who: pick(d.who, WHO),
    sticker: STICKERS[clean(d.s, 20)] ? clean(d.s, 20) : "", ref: /^[0-9a-f]{7}$/.test(clean(d.ref, 7)) ? clean(d.ref, 7) : "",
  };
  const maybeSpam = !!clean(d.zq_hp_field) || (typeof d.ms === "number" && d.ms < 2500);
  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (!key) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const code = refCode(email);
  const share = `${SITE.url}/book?ref=${code}`;
  const INK = "#0e3b4a", GOLD = "#f6d365", SOFT = "#e9f6f4";
  const first = f.name ? esc(f.name.split(" ")[0]) : "";

  const entrantHtml = `<!doctype html><html><body style="margin:0;background:#fff"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:20px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#2b2b38">
<tr><td align="center" style="padding:0 0 18px"><img src="${SITE.url}/homosassa-notary-logo-wide.png" alt="${esc(SITE.name)}" width="220" style="width:220px;max-width:70%;height:auto;border:0"></td></tr>
<tr><td style="font-size:22px;font-weight:700;color:${INK};padding:0 0 6px">You're in${first ? `, ${first}` : ""}! 🎟️</td></tr>
<tr><td style="padding:0 0 16px">You're entered in the ${esc(SITE.name)} Sticker Hunt to win ${esc(HUNT.prize)}. We draw the winner on ${HUNT.drawn} and email them that day.</td></tr>
<tr><td style="padding:16px;background:${SOFT};border-radius:14px"><b style="color:${INK}">Want more chances?</b><br>
&bull; Find our other sticker designs around Homosassa and Citrus County and enter again from each one. Find all 3 and you get 5 entries total.<br>
&bull; Share your link. Every friend who enters with it gives you 1 more entry:<br>
<a href="${share}" style="color:${INK};font-weight:700;word-break:break-all">${share}</a></td></tr>
<tr><td style="padding:18px 0 10px">Need a notary before then? We're here 7 days a week, 6am to 10pm.</td></tr>
<tr><td><a href="${SITE.bookMobile}" style="display:block;padding:14px 12px;margin:0 0 10px;border-radius:999px;background:${INK};color:${GOLD};font-weight:700;text-align:center;text-decoration:none">Book a mobile notary</a>
<a href="${SITE.bookOnline}" style="display:block;padding:14px 12px;border-radius:999px;background:${INK};color:${GOLD};font-weight:700;text-align:center;text-decoration:none">Book an online notary</a></td></tr>
<tr><td style="padding:18px 0 0">Good luck, and see you on the Nature Coast!<br><b>Tara</b><br>${esc(SITE.name)} &middot; <a href="${SITE.url}" style="color:${INK}">thehomosassanotary.com</a></td></tr>
<tr><td style="padding:20px 0 0;font-size:12px;color:#8a8799">No purchase necessary. Official rules: ${SITE.url}/sticker-hunt-rules. ${esc(SITE.commissionText || "")}</td></tr>
</table></td></tr></table></body></html>`;

  const sent = maybeSpam ? true : await send(key, { from: `${SITE.name} <hello@${FROM_DOMAIN}>`, to: [email], reply_to: TO, subject: "You're entered in the Homosassa Sticker Hunt 🎟️", html: entrantHtml });

  const hot = f.when === "This week";
  const rows = [["Email", email], ["Name", f.name], ["Phone", f.phone + (f.phone && f.textOk ? " (OK to text)" : "")], ["Where they found it", f.where], ["Needs", f.need], ["When", f.when], ["Business", f.who !== "No" ? f.who : ""], ["Sticker scanned", f.sticker ? STICKERS[f.sticker] : "Unknown (older sticker or a shared link)"], ["Referred by code", f.ref], ["Their share code", code]]
    .filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 10px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join("");
  await send(key, {
    from: `Homosassa Sticker Hunt <signups@${FROM_DOMAIN}>`, to: [TO, ...(SITE.leadCopyTo || [])], reply_to: email,
    subject: `${maybeSpam ? "[Possible spam] " : ""}${hot ? "🔥 HOT LEAD: " : ""}Homosassa Sticker Hunt entry: ${f.name || email}${f.need && f.need !== "Not sure yet" ? ` (${f.need})` : ""}`,
    html: `<div style="font-family:Arial,sans-serif;font-size:14px">${hot ? "<p><b>They need a notary this week. Reach out soon!</b></p>" : ""}<table>${rows}</table><p style="color:#999;font-size:11px">HUNT|${esc(email)}|${f.sticker || "-"}|${f.ref || "-"}|${code}|${maybeSpam ? "spam" : "ok"}</p></div>`,
  });
  return sent ? Response.json({ ok: true, share }) : Response.json({ ok: false, error: "send_failed" }, { status: 502 });
}
