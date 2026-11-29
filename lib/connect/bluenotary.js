// BlueNotary integration (API v2). Docs: https://bluenotary.readme.io
//
// With no BLUENOTARY_API_KEY set, this runs in TEST MODE: no call is made and the client is sent to
// a placeholder page on our own site, so the whole flow can be tried before the key arrives.
//
// TO CONFIRM WITH A REAL KEY (the public docs do not show these):
//   1. The fields of each session_documents object (we send { name, base64Doc }, the shape their webhooks use).
//   2. Whether the create response includes a join link for the notary. If it does, store and use it;
//      until then the notary joins from their BlueNotary dashboard (NOTARY_DASHBOARD_URL).
//   3. Whether BlueNotary emails the signer an invite on create, and how to turn that off.
import "server-only";

const BASE = "https://app.bluenotary.us/api/integrationsv2";
export const NOTARY_DASHBOARD_URL = "https://app.bluenotary.us/";

export function testMode() {
  return !process.env.BLUENOTARY_API_KEY;
}

// Creates a "notarize now" RON session assigned to one of our own notaries.
// Returns { bnSessionId, signerUrl }.
export async function createSession({ id, signer, notaryEmail, document, origin }) {
  if (testMode()) {
    return { bnSessionId: `test-${id}`, signerUrl: `${origin}/connect/test-session?s=${encodeURIComponent(id)}` };
  }
  const body = {
    notarization_id: id,
    signing_type: "ron",
    session_type: "gnw",
    notarization_timing_type: "notarize_now",
    session_notary_email: notaryEmail,
    all_signers: [{ email: signer.email, first_name: signer.firstName, last_name: signer.lastName }],
  };
  if (document) body.session_documents = [{ name: document.name, base64Doc: document.base64 }];

  const res = await fetch(`${BASE}/sessions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.BLUENOTARY_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const text = await res.text();
  let data = null;
  try { data = JSON.parse(text); } catch {}
  const signerUrl = data?.signing_urls?.[0]?.full_signing_url;
  if (!res.ok || !signerUrl) {
    // Never log the response body on success: the signing link carries the signer's login.
    throw new Error(`BlueNotary create session failed (${res.status}): ${data?.response_message || text.slice(0, 300)}`);
  }
  return { bnSessionId: data.bn_session_id, signerUrl };
}

// Maps a BlueNotary webhook event to our session status. Events we do not track return null.
export function statusForEvent(eventType) {
  switch (eventType) {
    case "session_started": return "started";
    case "session_completed": return "completed";
    case "session_expired": return "expired";
    case "session_terminated": return "terminated";
    default: return null;
  }
}
