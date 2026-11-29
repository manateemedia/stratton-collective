import { q, ONLINE_SQL } from "@/lib/connect/db";
import { CONNECT } from "@/lib/connect/config";
import { json } from "@/lib/connect/http";

export const dynamic = "force-dynamic";

// Is a notary for this site's state online right now?
export async function GET() {
  try {
    const rows = await q(`SELECT count(*)::int AS n FROM notaries WHERE ${ONLINE_SQL} AND $1 = ANY(string_to_array(states, ','))`, [CONNECT.state]);
    return json({ online: rows[0].n > 0 });
  } catch (e) {
    console.error("availability failed:", e.message);
    return json({ online: false });
  }
}
