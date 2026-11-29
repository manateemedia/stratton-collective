import { q } from "@/lib/connect/db";
import { newToken, safeEqual } from "@/lib/connect/auth";
import { json, sameOrigin, clean, isEmail } from "@/lib/connect/http";

const STATES = ["FL", "TX"];

// Owner only: add a notary (or reset their password) and get a one-time setup link to send them.
// Protected by PORTAL_ADMIN_KEY, a long random value kept in Vercel.
export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 403);
  const body = await req.json().catch(() => ({}));
  const key = process.env.PORTAL_ADMIN_KEY || (process.env.NODE_ENV !== "production" ? "dev-admin-key" : "");
  if (!key || !safeEqual(body.adminKey, key)) {
    await new Promise((r) => setTimeout(r, 800));
    return json({ error: "That owner key is not right." }, 401);
  }
  const name = clean(body.name, 80);
  const email = clean(body.email, 254).toLowerCase();
  const bnEmail = clean(body.bnEmail, 254).toLowerCase() || null;
  const towns = clean(body.towns, 1000) || "*";
  const phone = clean(body.phone, 40) || null;
  const states = (Array.isArray(body.states) ? body.states : []).filter((s) => STATES.includes(s));
  if (!name || !isEmail(email) || !states.length) return json({ error: "Enter a name, an email and at least one state." }, 400);
  if (bnEmail && !isEmail(bnEmail)) return json({ error: "The BlueNotary email does not look right." }, 400);
  const token = newToken();
  await q(
    `INSERT INTO notaries (name, email, bn_email, states, invite_token, towns, phone) VALUES ($1,$2,$3,$4,$5,$6,$7)
     ON CONFLICT (email) DO UPDATE SET name = $1, bn_email = $3, states = $4, invite_token = $5, towns = $6, phone = $7, password_hash = NULL, online = FALSE`,
    [name, email, bnEmail, states.join(","), token, towns, phone]
  );
  return json({ ok: true, setupLink: `${new URL(req.url).origin}/notary-portal/setup?token=${token}` });
}
