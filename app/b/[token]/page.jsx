import { notFound } from "next/navigation";
import Shell from "@/app/desk/shell";
import ClientPage from "@/components/booking/ClientPage";
import { SITE } from "@/lib/site";
import { dbReady, q } from "@/lib/booking/db";
import { balanceOf, byToken, finish, receiptLines } from "@/lib/booking/engine";
import { CONSENT } from "@/lib/booking/consent";
import { fmtWhen } from "@/lib/booking/time";
export const metadata = { title: "Your appointment", robots: { index: false, follow: false }, referrer: "no-referrer" };
export const dynamic = "force-dynamic";
export default async function Page({ params, searchParams }) {
  if (!dbReady()) notFound();
  const { token } = await params, paid = String((await searchParams)?.paid || "");
  let j = await byToken(token);
  if (!j || j.status === "lead") notFound();
  if (paid && [j.deposit_session, j.balance_session].includes(paid)) { await finish(paid, SITE.url).catch(() => {}); j = await byToken(token); }
  const n = j.notary_id ? (await q("SELECT name FROM bk_notaries WHERE id = $1", [j.notary_id]))[0] : null;
  const billed = j.status === "done" && ["due", "paid"].includes(j.pay_status);
  // Only what the client should see goes to the browser.
  const view = { first: j.name.split(" ")[0], kind: j.kind, status: j.status, lapsed: j.status === "hold" && new Date(j.hold_until) < new Date(), open: ["booked", "assigned", "confirmed"].includes(j.status), when: fmtWhen(j.start_at), address: j.address, doc: j.doc,
    notary: n?.name.split(" ")[0] || "", price: j.price_cents, priceStatus: j.price_status, deposit: j.deposit_paid_at ? j.deposit_cents : 0, card: !!j.stripe_pm, pay: j.pay_status, final: j.final_cents, balance: balanceOf(j), lines: billed ? receiptLines(j) : null };
  return <Shell><ClientPage token={token} j={view} site={{ phone: SITE.phone, phoneHref: SITE.phoneHref, review: SITE.googleWriteReview, consent: CONSENT }} /></Shell>;
}
