import { post } from "@/lib/booking/route";
import { q } from "@/lib/booking/db";
import { accept, pass, progress, done, Oops } from "@/lib/booking/engine";
// Buttons on a notary's job page. The link in their text or email is theirs alone.
export const POST = post(async (b, origin) => {
  const o = (await q("SELECT o.* FROM bk_offers o JOIN bk_notaries n ON n.id = o.notary_id WHERE o.token = $1 AND n.active", [String(b.token || "")]))[0];
  if (!o) throw new Oops("This job link no longer works.");
  if (b.action === "accept") return accept(o.job_id, o.notary_id, origin);
  if (b.action === "pass") return pass(o.job_id, o.notary_id, origin);
  if (b.action === "done") return void (await done(o.job_id, o.notary_id, b, origin));
  return progress(o.job_id, o.notary_id, b.action);
});
