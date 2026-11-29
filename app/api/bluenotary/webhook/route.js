import { q } from "@/lib/connect/db";
import { statusForEvent } from "@/lib/connect/bluenotary";
import { safeEqual } from "@/lib/connect/auth";
import { json, clean } from "@/lib/connect/http";

// BlueNotary posts session events here. Register this URL with them using Bearer auth and BLUENOTARY_WEBHOOK_TOKEN.
// We keep only the event name and status. The signed documents in the payload are not stored.
export async function POST(req) {
  const token = process.env.BLUENOTARY_WEBHOOK_TOKEN;
  const auth = req.headers.get("authorization") || "";
  if (!token || !safeEqual(auth, `Bearer ${token}`)) return json({ error: "Unauthorized" }, 401);
  const body = await req.json().catch(() => null);
  const id = clean(body?.notarization_id, 80);
  const event = clean(body?.event_type, 60);
  if (!id || !event) return json({ error: "Bad payload" }, 400);
  const status = statusForEvent(event);
  if (status) {
    await q("UPDATE ron_sessions SET status = $1, last_event = $2, updated_at = now() WHERE id = $3", [status, event, id]);
  } else {
    await q("UPDATE ron_sessions SET last_event = $1, updated_at = now() WHERE id = $2", [event, id]);
  }
  return json({ ok: true });
}
