import { SITE } from "@/lib/site";
import { STICKERS } from "@/lib/infoEmail";
import { POSTS } from "@/lib/posts";
import { isMetaNetwork } from "@/lib/metaNetwork";

// "Someone opened the sticker page" alert. We can't know who they are, only roughly where
// (city from Vercel), what kind of phone, when, and which sticker design. Nothing is stored.
// Gainesville sends from the Austin mail domain until mail.strattoncollective.org is set up in Resend.
const FROM = "Gainesville sticker scans <signups@mail.theatxnotary.com>";
const VIA = { fb: "Facebook post", ig: "Instagram post", nd: "Nextdoor post" };
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|curl|python|headless/i;
const clean = (v, max = 120) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function device(ua) {
  if (/iPhone/i.test(ua)) return "iPhone";
  if (/iPad/i.test(ua)) return "iPad";
  if (/Android/i.test(ua)) return "Android phone";
  if (/Macintosh/i.test(ua)) return "Mac";
  if (/Windows/i.test(ua)) return "Windows computer";
  return "Unknown device";
}

export async function POST(req) {
  const ua = req.headers.get("user-agent") || "";
  if (!ua || BOT.test(ua)) return Response.json({ ok: true });
  // Facebook's own servers open every posted link while pretending to be phones. No alert for those.
  const ip = req.headers.get("x-real-ip") || req.headers.get("x-vercel-forwarded-for") || req.headers.get("x-forwarded-for") || "";
  if (isMetaNetwork(ip)) return Response.json({ ok: true });
  let d = {};
  try { d = await req.json(); } catch {}
  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (!key) { console.error("scan alert: no Resend key"); return Response.json({ ok: true }); }

  const s = STICKERS[clean(d.s, 20)] ? clean(d.s, 20) : "";
  const city = decodeURIComponent(req.headers.get("x-vercel-ip-city") || "");
  const region = req.headers.get("x-vercel-ip-country-region") || "";
  const where = [city, region].filter(Boolean).join(", ") || "Unknown location";
  const when = new Date().toLocaleString("en-US", { timeZone: "America/Chicago", weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  const post = POSTS[clean(d.p, 40)] ? POSTS[clean(d.p, 40)].label : "";
  const what = post || (s ? STICKERS[s] : "No sticker named (typed link)");
  const dev = device(ua);
  const from = clean(d.from, 200);
  const via = VIA[clean(d.via, 10)] || "";

  const rows = [[post ? "Post" : "Sticker", what], ["How", via ? `Tapped the link in a ${via}` : "Scanned a printed sticker (or typed the link)"], ["When", `${when} (Central)`], ["Near", where], ["Device", dev], ["Came from", from && !from.includes("strattoncollective.org") ? from : ""]]
    .filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:3px 12px 3px 0;color:#666">${k}</td><td><b>${esc(v)}</b></td></tr>`).join("");

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM, to: [SITE.email, ...(SITE.leadCopyTo || [])],
      subject: `${via ? `👍 ${via} tap` : "📍 Sticker scan"}: ${what} · ${city || "unknown city"} · ${dev}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:14px"><p>${post ? "Someone tapped the link in a Facebook post and landed on the website." : "Someone just opened your Gainesville sticker page."} They haven't left their info, so we don't know who they are. If they save their info or book, you'll get a separate email.</p><table>${rows}</table><p style="color:#999;font-size:12px">Location is approximate, based on their phone's internet connection.</p></div>`,
    }),
  }).then(async (r) => { if (!r.ok) console.error("scan alert send failed", r.status, (await r.text()).slice(0, 300)); }).catch((e) => console.error("scan alert error", String(e)));
  return Response.json({ ok: true });
}
