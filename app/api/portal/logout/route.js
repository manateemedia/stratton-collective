import { q } from "@/lib/connect/db";
import { currentNotary, endSession } from "@/lib/connect/auth";
import { json, sameOrigin } from "@/lib/connect/http";

export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 403);
  const me = await currentNotary();
  if (me) await q("UPDATE notaries SET online = FALSE WHERE id = $1", [me.id]);
  await endSession();
  return json({ ok: true });
}
