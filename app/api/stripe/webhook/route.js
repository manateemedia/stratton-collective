import { verifyWebhook } from "@/lib/booking/stripe";
import { finish } from "@/lib/booking/engine";
// Stripe calls this when a checkout is paid, even if the client closed the page. Event: checkout.session.completed.
export async function POST(req) {
  const ev = verifyWebhook(await req.text(), req.headers.get("stripe-signature"));
  if (!ev) return new Response("Bad signature", { status: 400 });
  if (["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(ev.type) && ev.data?.object?.metadata?.job_id) await finish(ev.data.object.id, new URL(req.url).origin);
  return new Response("ok");
}
