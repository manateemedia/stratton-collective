export const META_OPT_OUT = "meta_opt_out";
// Backstop so a new hospital or care home page is skipped even if nobody adds it to a list. /privacy is skipped too: that is where people opt out.
const HEALTH = /hospital|health|medical|hospice|rehab|nursing|assisted|senior|memory-care|care-center|clinic|surger|psychiatr|living-will|patient|cancer|doctor|(^|\/)privacy$/;
export const metaAllowed = (path, skip) => {
  const p = (path || "/").replace(/\/+$/, "") || "/";
  return !skip.includes(p) && !HEALTH.test(p);
};
