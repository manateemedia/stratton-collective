import { createHmac, timingSafeEqual } from "node:crypto";
import { SITE } from "@/lib/site";

// Signed, expiring links to client documents in the private Blob store.
// Only someone with the emailed link can open a file, and only until it expires.
const DAYS = 60;
const secret = () => process.env.DOC_LINK_SECRET || process.env.BLOB_READ_WRITE_TOKEN || "";
const sig = (pathname, exp) => createHmac("sha256", secret()).update(`${pathname}|${exp}`).digest("base64url");

export function docLink(pathname) {
  const exp = Math.floor(Date.now() / 1000) + DAYS * 86400;
  return `${SITE.url}/api/doc?p=${encodeURIComponent(pathname)}&e=${exp}&s=${sig(pathname, exp)}`;
}

export function checkDocLink(pathname, exp, s) {
  if (!secret() || !pathname || !exp || !s) return false;
  if (Number(exp) < Date.now() / 1000) return false;
  const want = Buffer.from(sig(pathname, exp));
  const got = Buffer.from(String(s));
  return want.length === got.length && timingSafeEqual(want, got);
}
