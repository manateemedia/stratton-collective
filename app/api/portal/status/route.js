import { q } from "@/lib/connect/db";
import { currentNotary } from "@/lib/connect/auth";
import { json, sameOrigin } from "@/lib/connect/http";

// The "I'm online / I'm offline" switch.
export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 403);
  const me = await currentNotary();
  if (!me) return json({ error: "Signed out" }, 401);
  const body = await req.json().catch(() => ({}));
  const online = body.online === true;
  await q("UPDATE notaries SET online = $1, last_seen = now() WHERE id = $2", [online, me.id]);
  return json({ ok: true, online });
}
