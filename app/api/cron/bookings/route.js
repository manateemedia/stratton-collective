import { sweep } from "@/lib/booking/engine";
import { dbReady } from "@/lib/booking/db";
export const dynamic = "force-dynamic";
// Every 5 minutes (vercel.json): "no notary yet" alerts and day-before reminders.
export async function GET(req) {
  if (!process.env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) return new Response("Unauthorized", { status: 401 });
  if (dbReady()) await sweep(new URL(req.url).origin);
  return Response.json({ ok: true });
}
