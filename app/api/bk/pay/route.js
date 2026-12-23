import { post } from "@/lib/booking/route";
import { byToken, checkout, finish, practice, Oops } from "@/lib/booking/engine";
export const POST = post(async (b, origin) => {
  const j = await byToken(b.token);
  if (!j) throw new Oops("We can't find that booking.");
  const what = b.what === "balance" ? "balance" : "deposit";
  if (b.action === "practice") { await practice(j, what, origin); return { paid: true }; }
  if (b.action === "check") {
    const s = what === "deposit" ? j.deposit_session : j.balance_session;
    return { paid: !!s && (await finish(s, origin)) };
  }
  return checkout(j, what, origin);
});
