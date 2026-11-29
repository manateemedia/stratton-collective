import { q } from "@/lib/connect/db";
import { hashPassword, startSession } from "@/lib/connect/auth";
import { json, sameOrigin } from "@/lib/connect/http";

// A notary opens their invite link and chooses a password.
export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 403);
  const body = await req.json().catch(() => ({}));
  const token = String(body.token ?? "");
  const password = String(body.password ?? "");
  if (token.length < 20) return json({ error: "This setup link is not valid. Ask for a new one." }, 400);
  if (password.length < 10) return json({ error: "Use at least 10 characters." }, 400);
  const rows = await q("UPDATE notaries SET password_hash = $1, invite_token = NULL WHERE invite_token = $2 RETURNING id", [hashPassword(password), token]);
  if (!rows[0]) return json({ error: "This setup link was already used or is not valid. Ask for a new one." }, 400);
  await startSession(rows[0].id);
  return json({ ok: true });
}
