import { q } from "@/lib/connect/db";
import { checkPassword, startSession } from "@/lib/connect/auth";
import { json, sameOrigin, clean } from "@/lib/connect/http";

export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 403);
  const body = await req.json().catch(() => ({}));
  const email = clean(body.email, 254).toLowerCase();
  const password = String(body.password ?? "");
  const [n] = await q("SELECT id, password_hash FROM notaries WHERE email = $1", [email]);
  if (!n || !checkPassword(password, n.password_hash)) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return json({ error: "That email and password do not match." }, 401);
  }
  await startSession(n.id);
  return json({ ok: true });
}
