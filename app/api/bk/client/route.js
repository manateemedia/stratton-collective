import { post } from "@/lib/booking/route";
import { byToken, approvePrice, cancel, move, hold, Oops } from "@/lib/booking/engine";
// The client's own page (/b/<their link>).
export const POST = post(async (b, origin) => {
  const j = await byToken(b.token);
  if (!j) throw new Oops("We can't find that booking.");
  if (b.action === "approve") return approvePrice(j, Number(b.cents), origin);
  if (b.action === "cancel") {
    if (["on_the_way", "done"].includes(j.status)) throw new Oops("Please call us about this one.");
    return cancel(j, "client", origin);
  }
  if (b.action === "move") return j.status === "hold" ? void (await hold(j.id, b.start)) : move(j, b.start, {}, origin);
  throw new Oops("Unknown step.");
});
