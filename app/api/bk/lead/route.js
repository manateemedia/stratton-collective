import { post } from "@/lib/booking/route";
import { answers, goodId } from "@/lib/booking/answers";
import { isEmail } from "@/lib/booking/http";
import { saveLead, Oops } from "@/lib/booking/engine";
// The quiz saves its answers here as people go, so an unfinished booking still shows on the desk.
export const POST = post(async (b) => {
  const a = answers(b);
  if (!goodId(b.id) || !isEmail(a.email) || b.zq_hp_field) throw new Oops("Please check your answers.");
  return { saved: await saveLead(b.id, a) };
});
