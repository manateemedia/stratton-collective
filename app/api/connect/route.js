import { randomUUID } from "node:crypto";
import { q, ONLINE_SQL } from "@/lib/connect/db";
import { CONNECT } from "@/lib/connect/config";
import { createSession, testMode } from "@/lib/connect/bluenotary";
import { json, clean, isEmail } from "@/lib/connect/http";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const FILE_TYPES = { "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png" };

// A client clicked "Connect with an online notary right now" and sent the form.
// Creates the session, assigns the notary who has waited longest, and returns the link the client joins with.
export async function POST(req) {
  let form;
  try { form = await req.formData(); } catch { return json({ error: "We could not read the form. Please try again." }, 400); }

  if (clean(form.get("company"))) return json({ ok: true }); // honeypot: bots fill this hidden field

  const firstName = clean(form.get("firstName"), 50);
  const lastName = clean(form.get("lastName"), 50);
  const email = clean(form.get("email"), 254).toLowerCase();
  const phone = clean(form.get("phone"), 30);
  const docType = clean(form.get("docType"), 80);
  const notes = clean(form.get("notes"), 500);
  const file = form.get("document");

  if (!firstName || !lastName) return json({ error: "Please enter your first and last name as they appear on your ID." }, 400);
  if (!isEmail(email)) return json({ error: "Please enter a valid email address." }, 400);
  if (phone.replace(/\D/g, "").length < 10) return json({ error: "Please enter a phone number we can reach you at." }, 400);
  if (!file || typeof file === "string" || !file.size) return json({ error: "Please upload the document you need notarized." }, 400);
  if (!FILE_TYPES[file.type]) return json({ error: "Please upload a PDF, JPG or PNG file." }, 400);
  if (file.size > CONNECT.maxFileBytes) return json({ error: "That file is larger than 4 MB. Please upload a smaller PDF, or call us and we will help." }, 400);

  try {
    // Simple abuse limits: each real session costs money.
    const [mine] = await q("SELECT count(*)::int AS n FROM ron_sessions WHERE email = $1 AND created_at > now() - interval '1 hour'", [email]);
    const [all] = await q("SELECT count(*)::int AS n FROM ron_sessions WHERE created_at > now() - interval '1 hour'");
    if (mine.n >= 3 || all.n >= 40) return json({ error: "Too many requests right now. Please call or text us and we will get you in." }, 429);

    const [notary] = await q(
      `SELECT id, email, bn_email FROM notaries
       WHERE ${ONLINE_SQL} AND $1 = ANY(string_to_array(states, ','))
       ORDER BY last_assigned ASC NULLS FIRST LIMIT 1`,
      [CONNECT.state]
    );
    if (!notary) return json({ error: "offline" }, 409);

    const id = randomUUID();
    const bytes = Buffer.from(await file.arrayBuffer());
    const head = bytes.subarray(0, 4).toString("latin1");
    const looksRight = file.type === "application/pdf" ? head === "%PDF" : file.type === "image/png" ? head === "\x89PNG" : head.startsWith("\xff\xd8");
    if (!looksRight) return json({ error: "That file does not look like a valid PDF, JPG or PNG. Please try another copy." }, 400);
    const docName = clean(file.name, 120).replace(/[^\w.\- ]/g, "_") || `document.${FILE_TYPES[file.type]}`;

    const { bnSessionId, signerUrl } = await createSession({
      id,
      signer: { email, firstName, lastName },
      notaryEmail: notary.bn_email || notary.email,
      document: { name: docName, base64: bytes.toString("base64") },
      origin: new URL(req.url).origin,
    });

    await q(
      `INSERT INTO ron_sessions (id, site, state, first_name, last_name, email, phone, doc_type, doc_name, notes, notary_id, bn_session_id, signer_url, test_mode)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
      [id, CONNECT.site, CONNECT.state, firstName, lastName, email, phone, docType, docName, notes, notary.id, bnSessionId, signerUrl, testMode()]
    );
    await q("UPDATE notaries SET last_assigned = now() WHERE id = $1", [notary.id]);

    return json({ ok: true, signerUrl });
  } catch (e) {
    console.error("connect failed:", e.message);
    return json({ error: "Something went wrong starting your session. Please call or text us and we will get you in right away." }, 500);
  }
}
