// Sign-in for the owner's desk and for notaries: scrypt passwords and signed, http-only cookies.
import "server-only";
import { scryptSync, randomBytes, timingSafeEqual, createHmac } from "node:crypto";
import { cookies } from "next/headers";
import { isDemo } from "./config";
import { q } from "./db";

const DAYS = 14;
const secret = () => {
  const s = process.env.PORTAL_SESSION_SECRET;
  if (s && s.length >= 24) return s;
  if (isDemo) return "demo-only-no-real-data-behind-this";
  throw new Error("PORTAL_SESSION_SECRET is not set");
};
export const newToken = () => randomBytes(24).toString("base64url");
export const safeEqual = (a, b) => { const x = Buffer.from(String(a ?? "")), y = Buffer.from(String(b ?? "")); return x.length === y.length && timingSafeEqual(x, y); };
export const hashPassword = (p) => { const s = randomBytes(16); return `${s.toString("hex")}$${scryptSync(p, s, 64).toString("hex")}`; };
export const checkPassword = (p, stored) => { const [s, h] = String(stored || "").split("$"); return !!s && !!h && timingSafeEqual(Buffer.from(h, "hex"), scryptSync(p, Buffer.from(s, "hex"), 64)); };
export const deskPassword = () => process.env.PORTAL_ADMIN_KEY || (isDemo ? "demo" : "");
const sign = (p) => createHmac("sha256", secret()).update(p).digest("base64url");
// The stamp ties a session to the current password, so changing the password signs everyone out.
const stamp = (v) => createHmac("sha256", secret()).update(`stamp:${v}`).digest("base64url").slice(0, 16);

async function start(name, data) {
  const p = Buffer.from(JSON.stringify({ ...data, for: name, exp: Date.now() + DAYS * 864e5 })).toString("base64url");
  (await cookies()).set(name, `${p}.${sign(p)}`, { httpOnly: true, secure: !!process.env.VERCEL_ENV, sameSite: "lax", path: "/", maxAge: DAYS * 86400 });
}
async function read(name) {
  const [p, s] = String((await cookies()).get(name)?.value || "").split(".");
  if (!p || !s || !safeEqual(s, sign(p))) return null;
  try { const d = JSON.parse(Buffer.from(p, "base64url")); return d.for === name && d.exp > Date.now() ? d : null; } catch { return null; }
}
export const startOwner = () => start("bk_owner", { s: stamp(deskPassword()) });
export const isOwner = async () => { const d = await read("bk_owner"); return !!d && !!deskPassword() && safeEqual(d.s, stamp(deskPassword())); };
export const startNotary = (n) => start("bk_notary", { id: n.id, s: stamp(n.password_hash) });
export async function currentNotary() {
  const d = await read("bk_notary");
  if (!d) return null;
  const n = (await q("SELECT * FROM bk_notaries WHERE id = $1 AND active AND password_hash IS NOT NULL", [d.id]))[0];
  return n && safeEqual(d.s, stamp(n.password_hash)) ? n : null;
}
export const signOut = async () => { const c = await cookies(); c.delete("bk_owner"); c.delete("bk_notary"); };
