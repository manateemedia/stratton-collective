// Writes lib/lastmod.json: the date each sitemap page last changed, taken from git history.
// Run from the repo root with full history available: node scripts/lastmod.mjs
import { execSync } from "node:child_process";
import { existsSync, writeFileSync, readFileSync } from "node:fs";

const last = (files) => {
  const f = files.filter((x) => existsSync(x));
  if (!f.length) return null;
  const out = execSync(`git log -1 --format=%cs -- ${f.map((x) => `"${x}"`).join(" ")}`).toString().trim();
  return out || null;
};
const slugs = (file) => [...readFileSync(file, "utf8").matchAll(/^\s{2,4}slug: "([^"]+)"/gm)].map((m) => m[1]);
const out = {};
const put = (path, files) => { const d = last(files); if (d) out[path] = d; };

put("/", ["app/page.jsx"]);
for (const p of ["mobile-notary", "online-notary", "services", "pricing", "enterprise", "law-firms", "construction-companies", "car-dealerships", "title-companies", "mortgage-lenders", "business-rates", "reviews", "about", "team", "faq", "uf-employees", "contact", "what-is-a-notary-how-does-an-online-notary-work", "service-areas", "guides", "places", "hospital-notary-gainesville", "jail-notary-gainesville", "nursing-home-notary-gainesville", "real-estate-agents", "property-management-companies", "banks-and-credit-unions", "insurance-agencies", "hospitals-and-senior-living", "staffing-and-hr"]) put(`/${p}`, [`app/${p}/page.jsx`]);
for (const s of slugs("lib/guides.js")) put(`/guides/${s}`, ["lib/guides.js"]);
for (const f of ["lib/towns.js", "lib/services.js", "lib/places.js"]) for (const s of slugs(f)) put(`/${s}`, [f]);
writeFileSync("lib/lastmod.json", JSON.stringify(out, null, 1) + "\n");
console.log(Object.keys(out).length, "pages dated");
