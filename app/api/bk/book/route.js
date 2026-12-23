import { post } from "@/lib/booking/route";
import { answers, goodId } from "@/lib/booking/answers";
import { isEmail } from "@/lib/booking/http";
import { saveLead, hold, Oops } from "@/lib/booking/engine";
// Website: save the final answers and hold the chosen time while they pay.
export const POST = post(async (b) => {
  const a = answers(b);
  if (!goodId(b.id) || b.zq_hp_field) throw new Oops("Please start again.");
  if (!a.kind || !a.name || !isEmail(a.email) || a.phone.replace(/\D/g, "").length < 10 || (a.kind === "mobile" && !a.address)) throw new Oops("Some answers are missing. Please start again.");
  await saveLead(b.id, a);
  const j = await hold(b.id, b.start);
  return { token: j.token };
});
