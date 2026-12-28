// Partner codes. Someone with a following shares a code; every booking that uses it is tagged so we can pay them.
// The code is applied by the partner's page (/bare), by ?code=CODE on any page, or typed in the booking chat.
// It is remembered on that phone for 30 days, added to both chat lead emails, and passed to Calendly (utm_campaign).
// To add a partner: add an entry here and a page like app/bare/page.jsx. active: false switches a code off.
export const PARTNERS = {
  BARENUTRITION: {
    path: "/bare",
    partner: "Nick Bare",
    share: "10%",
    aliases: ["BARE", "BPN", "NICKBARE", "BARENUTRITION10"],
    // What the CLIENT gets for using the code, for example "$10 off". Leave "" and the site promises no discount.
    clientOffer: "",
    active: true,
  },
};

const DAYS = 30;
const KEY = "sc_partner";

// "bare nutrition", "Bare-Nutrition" and "BARE" all count as BARENUTRITION. Returns "" if it is not a live code.
export function matchCode(raw) {
  const c = String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!c) return "";
  for (const [code, p] of Object.entries(PARTNERS)) if (p.active && (c === code || p.aliases.includes(c))) return code;
  return "";
}
export function saveCode(raw) {
  const code = matchCode(raw);
  if (code) try { localStorage.setItem(KEY, JSON.stringify({ code, at: Date.now() })); } catch {}
  return code;
}
export function savedCode() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    return v && Date.now() - v.at < DAYS * 864e5 ? matchCode(v.code) : "";
  } catch { return ""; }
}
// The code for this visit: a code in the page address wins, then the partner's own page, then one saved earlier.
export function visitCode() {
  const fromUrl = matchCode(new URLSearchParams(window.location.search).get("code"));
  const fromPage = Object.keys(PARTNERS).find((k) => PARTNERS[k].path === window.location.pathname) || "";
  return saveCode(fromUrl || fromPage) || savedCode();
}
