import "server-only";
import { NextResponse } from "next/server";

export const json = (data, status = 200) => NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });

// Blocks cross-site form posts to the portal: the browser's Origin must match the host being called.
export function sameOrigin(req) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser clients send no Origin; the cookie is SameSite=Lax anyway
  try { return new URL(origin).host === req.headers.get("host"); } catch { return false; }
}

export const clean = (v, max = 200) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 254;
