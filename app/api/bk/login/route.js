import { post } from "@/lib/booking/route";
import { json, clean } from "@/lib/booking/http";
import { q } from "@/lib/booking/db";
import { checkPassword, deskPassword, hashPassword, safeEqual, signOut, startNotary, startOwner } from "@/lib/booking/auth";
import { Oops } from "@/lib/booking/engine";
const slow = async (msg) => { await new Promise((r) => setTimeout(r, 900)); return json({ error: msg }, 401); };
export const POST = post(async (b) => {
  if (b.action === "out") return signOut();
  if (b.who === "owner") {
    if (!deskPassword() || !safeEqual(b.password, deskPassword())) return slow("That password is not right.");
    return startOwner();
  }
  if (b.action === "setup") {
    if (String(b.password || "").length < 10) throw new Oops("Use at least 10 characters.");
    const n = String(b.token || "").length > 20 && (await q("UPDATE bk_notaries SET password_hash = $1, setup_token = NULL WHERE setup_token = $2 AND active RETURNING *", [hashPassword(b.password), b.token]))[0];
    if (!n) throw new Oops("This setup link was already used. Ask for a new one.");
    return startNotary(n);
  }
  const n = (await q("SELECT * FROM bk_notaries WHERE email = $1 AND active", [clean(b.email, 254).toLowerCase()]))[0];
  if (!n || !checkPassword(String(b.password || ""), n.password_hash)) return slow("That email and password don't match.");
  return startNotary(n);
});
