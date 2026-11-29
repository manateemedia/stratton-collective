import { escalate } from "@/lib/jobs/engine";

export const dynamic = "force-dynamic";

// Runs every 5 minutes (vercel.json). Alerts the owner about jobs no notary has accepted in time.
// Vercel sends "Authorization: Bearer <CRON_SECRET>" when CRON_SECRET is set.
export async function GET(req) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });
  const alerted = await escalate(new URL(req.url).origin);
  return Response.json({ ok: true, alerted });
}
