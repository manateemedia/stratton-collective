import { SITE } from "@/lib/site";
import { matchCode, PARTNERS } from "@/lib/partners";

// Lead email from the chat quiz in the corner of every page (components/ChatQuiz.jsx).
// Sent twice: when the visitor enters a name and email, and again with every answer just before the
// calendar shows, so we can follow up even if they never pick a time or pay. Nothing is stored. Uses the same Resend key as the other forms.
const TO = "info@strattoncollective.org";
// Gainesville sends from the Austin mail domain until mail.strattoncollective.org is set up in Resend.
const FROM_DOMAIN = "mail.theatxnotary.com";
const KIND = { mobile: "In person (mobile)", online: "Online by video" };
const clean = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export async function POST(req) {
  let d;
  try { d = await req.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }
  const email = clean(d.email);
  const name = clean(d.name, 80);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return Response.json({ ok: false, error: "email" }, { status: 400 });
  const maybeSpam = !!clean(d.zq_hp_field) || (typeof d.ms === "number" && d.ms < 1500);
  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (!key) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const kind = KIND[clean(d.kind, 20)] || "Not answered";
  const when = clean(d.when, 40);
  const final = d.final === true;
  const code = matchCode(clean(d.code, 40)); // partner code: this booking owes them a share
  const rows = [["Name", name], ["Email", email], ["Wants", kind], ["Their message", clean(d.message, 2000)], ["Their pricing question", clean(d.question, 1200)], ["When", when], ["Partner code", code ? `${code} (${PARTNERS[code].partner} earns ${PARTNERS[code].share} once this is paid)` : ""], ["Place they tapped on the site", clean(d.place, 80)], ["Phone", clean(d.phone, 40)], ["Document", clean(d.doc, 120)], ["Pages", clean(d.pages, 40)], ["Printed", clean(d.printed, 60)], ["Witnesses", clean(d.witnesses, 20)], ["People signing", clean(d.signers, 20)], ["Address", clean(d.address, 300)], ["Page they were on", clean(d.page, 200)], ["City (approximate)", clean(decodeURIComponent(req.headers.get("x-vercel-ip-city") || ""), 80)]]
    .filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 10px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join("");
  const hot = /today|tomorrow/i.test(when) ? "🔥 " : "";
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: `${SITE.city} chat leads <signups@${FROM_DOMAIN}>`,
      to: [TO, ...(SITE.leadCopyTo || [])],
      reply_to: email,
      subject: `${maybeSpam ? "[Possible spam] " : hot}Website chat ${clean(d.message, 10) ? "MESSAGE" : clean(d.question, 10) ? "PRICING QUESTION" : final ? "details" : "lead"}: ${name || email} (${kind}, ${when || "no date"})${code ? ` · CODE ${code}` : ""}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:14px"><p>${clean(d.message, 10) ? `Someone sent a message from the chat on ${esc(SITE.name)} instead of booking. Reply to this email to answer them.` : clean(d.question, 10) ? `Someone in the chat quiz on ${esc(SITE.name)} has a question about pricing. Reply to this email to answer them.` : final ? `Someone answered every question in the chat on ${esc(SITE.name)} and is now at the calendar and the $25 deposit. If no booking arrives from them soon, call, text or reply to follow up.` : `Someone started the chat quiz on ${esc(SITE.name)} and gave their name and email. A second email follows if they answer the rest of the questions.`}</p><table>${rows}</table></div>`,
    }),
  });
  if (!r.ok) console.error("Resend send failed", r.status, (await r.text()).slice(0, 300));
  return Response.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
}
