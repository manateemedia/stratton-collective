import "server-only";
import { json, sameOrigin } from "./http";
import { Oops } from "./engine";
import { dbReady } from "./db";

export const originOf = (req) => new URL(req.url).origin;
// Wraps a POST route: same-site only, JSON body, friendly errors out, details only in the log.
export const post = (fn) => async (req) => {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 403);
  if (!dbReady()) return json({ error: "Not set up yet" }, 503);
  const body = await req.json().catch(() => ({}));
  try { const r = await fn(body && typeof body === "object" ? body : {}, originOf(req)); return r instanceof Response ? r : json({ ok: true, ...(r || {}) }); }
  catch (e) {
    if (e instanceof Oops) return json({ error: e.message }, 400);
    console.error("booking error", e);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
};
