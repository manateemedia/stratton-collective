import { q } from "@/lib/connect/db";
import { currentNotary } from "@/lib/connect/auth";
import { NOTARY_DASHBOARD_URL, testMode } from "@/lib/connect/bluenotary";
import { json, sameOrigin } from "@/lib/connect/http";

export const dynamic = "force-dynamic";

// Polled every few seconds by the portal. Doubles as the "still here" check-in that keeps a notary online.
export async function GET() {
  const me = await currentNotary();
  if (!me) return json({ error: "Signed out" }, 401);
  await q("UPDATE notaries SET last_seen = now() WHERE id = $1", [me.id]);
  const sessions = await q(
    `SELECT s.id, s.site, s.state, s.first_name, s.last_name, s.phone, s.email, s.doc_type, s.doc_name, s.notes, s.status,
            s.test_mode, s.created_at, s.notary_id, n.name AS notary_name
     FROM ron_sessions s LEFT JOIN notaries n ON n.id = s.notary_id
     WHERE s.state = ANY(string_to_array($1, ',')) AND s.created_at > now() - interval '12 hours'
     ORDER BY (s.status IN ('waiting','started')) DESC, s.created_at DESC LIMIT 50`,
    [me.states]
  );
  return json({
    me: { id: me.id, name: me.name, states: me.states, online: me.online },
    testMode: testMode(),
    joinUrl: NOTARY_DASHBOARD_URL,
    now: new Date().toISOString(),
    sessions: sessions.map((s) => ({ ...s, mine: s.notary_id === me.id })),
  });
}

// A notary closes out one of their own sessions by hand (used in test mode, or if a webhook is missed).
export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 403);
  const me = await currentNotary();
  if (!me) return json({ error: "Signed out" }, 401);
  const body = await req.json().catch(() => ({}));
  const status = body.action === "no_show" ? "no_show" : "completed";
  const rows = await q(
    "UPDATE ron_sessions SET status = $1, updated_at = now() WHERE id = $2 AND notary_id = $3 AND status IN ('waiting','started') RETURNING id",
    [status, String(body.id ?? ""), me.id]
  );
  return rows[0] ? json({ ok: true }) : json({ error: "That session is not open, or it is not yours." }, 400);
}
