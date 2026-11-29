// Notary portal sign-in: scrypt password hashes and a signed, http-only cookie.
import "server-only";
import { scryptSync, randomBytes, timingSafeEqual, createHmac } from "node:crypto";
import { cookies } from "next/headers";
import { q } from "./db";

const COOKIE = "np_session";
const MAX_AGE = 60 * 60 * 14; // 14 hours: one working day

function secret() {
  const s = process.env.PORTAL_SESSION_SECRET;
  if (s && s.length >= 24) return s;
  if (process.env.NODE_ENV === "production") throw new Error("PORTAL_SESSION_SECRET is not set");
  return "dev-only-secret-not-for-production-use";
}

export function hashPassword(password) {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("hex")}$${scryptSync(password, salt, 64).toString("hex")}`;
}

export function checkPassword(password, stored) {
  if (!stored) return false;
  const [kind, saltHex, hashHex] = stored.split("$");
  if (kind !== "scrypt" || !saltHex || !hashHex) return false;
  const want = Buffer.from(hashHex, "hex");
  const got = scryptSync(password, Buffer.from(saltHex, "hex"), want.length);
  return timingSafeEqual(want, got);
}

export function safeEqual(a, b) {
  const x = Buffer.from(String(a ?? ""));
  const y = Buffer.from(String(b ?? ""));
  return x.length === y.length && timingSafeEqual(x, y);
}

function sign(payload) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export async function startSession(notaryId) {
  const payload = Buffer.from(JSON.stringify({ id: notaryId, exp: Date.now() + MAX_AGE * 1000 })).toString("base64url");
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

// Returns the signed-in notary row, or null.
export async function currentNotary() {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  const [payload, sig] = raw.split(".");
  if (!payload || !sig || !safeEqual(sig, sign(payload))) return null;
  let data;
  try { data = JSON.parse(Buffer.from(payload, "base64url").toString()); } catch { return null; }
  if (!data?.id || data.exp < Date.now()) return null;
  const rows = await q("SELECT id, name, email, states, online FROM notaries WHERE id = $1 AND password_hash IS NOT NULL", [data.id]);
  return rows[0] || null;
}

export function newToken() {
  return randomBytes(24).toString("base64url");
}
