import { SITE } from "@/lib/site";
import { docLink } from "@/lib/docLink";

// "Send us your documents": the files are already in the private Vercel Blob store (uploaded from the browser).
// This emails the office and the head notary the client's details plus a link to each file,
// and sends the client a short confirmation. Uses the same Resend key as the other forms.
const TO = "info@strattoncollective.org";
const FROM_DOMAIN = "mail.thehomosassanotary.com";
const clean = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PATH = /^client-documents\/[A-Za-z0-9._-]{1,200}$/;
const mb = (n) => (n ? `${(n / 1024 / 1024).toFixed(1)} MB` : "");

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
  const name = clean(d.name, 80);
  const email = clean(d.email);
  const phone = clean(d.phone, 40);
  const kind = clean(d.kind, 40);
  const when = clean(d.when, 80);
  const signers = clean(d.signers, 10);
  const notes = clean(d.notes, 2000);
  const later = !!d.later;
  const files = (Array.isArray(d.files) ? d.files : [])
    .slice(0, 15)
    .map((f) => ({ pathname: clean(f?.pathname, 240), name: clean(f?.name, 160), size: Number(f?.size) || 0 }))
    .filter((f) => PATH.test(f.pathname))
    .map((f) => ({ ...f, url: docLink(f.pathname) }));

  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return Response.json({ ok: false, error: "fields" }, { status: 400 });
  if (!files.length && !later) return Response.json({ ok: false, error: "files" }, { status: 400 });
  const maybeSpam = !!clean(d.zq_hp_field) || (typeof d.ms === "number" && d.ms < 2500);

  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (!key) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const rows = [["Name", name], ["Email", email], ["Phone", phone], ["Signing", kind], ["Appointment", when], ["Signers", signers], ["Notes", notes]]
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:4px 10px 4px 0;color:#666;vertical-align:top">${k}</td><td style="padding:4px 0"><b>${esc(v).replace(/\n/g, "<br>")}</b></td></tr>`).join("");
  const list = files.length
    ? `<ol>${files.map((f) => `<li style="margin:4px 0"><a href="${esc(f.url)}">${esc(f.name || "Document")}</a> <span style="color:#666">${mb(f.size)}</span></li>`).join("")}</ol>`
    : `<p><b>No files yet.</b> They said they will send the documents later.</p>`;

  const ok = await send(key, {
    from: `Homosassa documents <signups@${FROM_DOMAIN}>`,
    to: [TO, ...(SITE.leadCopyTo || [])],
    reply_to: email,
    subject: `${maybeSpam ? "[Possible spam] " : ""}Documents from ${name}${kind ? ` (${kind})` : ""}${files.length ? `: ${files.length} file${files.length > 1 ? "s" : ""}` : ": sending later"}`,
    html: `<div style="font-family:Arial,sans-serif;font-size:14px"><p>New documents from the ${esc(SITE.name)} website. Reply to reach the client.</p><table>${rows}</table><h3 style="margin:18px 0 6px">Documents</h3>${list}<p style="color:#666;font-size:12px">Files are stored privately. These links open them for 60 days; don't forward this email outside the team.</p></div>`,
  });

  if (ok && !maybeSpam) {
    await send(key, {
      from: `${SITE.name} <hello@${FROM_DOMAIN}>`,
      to: [email],
      reply_to: TO,
      subject: files.length ? "We got your documents" : "We got your request",
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5"><p>Hi ${esc(name.split(" ")[0])},</p><p>${files.length ? `Thanks, we received ${files.length} document${files.length > 1 ? "s" : ""}. Your notary will review ${files.length > 1 ? "them" : "it"} before your appointment.` : "Thanks, we have your details. When your documents are ready, upload them at the same page or reply to this email with them attached."}</p><p>Questions? Call or text <a href="${SITE.phoneHref}">${SITE.phone}</a>.</p><p>${esc(SITE.name)}</p></div>`,
    });
  }
  return ok ? Response.json({ ok: true }) : Response.json({ ok: false, error: "send_failed" }, { status: 502 });
}
