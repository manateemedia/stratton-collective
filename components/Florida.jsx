import Link from "next/link";
import { HOSPITALS } from "@/lib/places";
import { CARE_FACILITIES } from "@/lib/carehomes";
import "@/app/florida.css";
import { Reviews, Faq, CtaBand, Breadcrumbs, JsonLd, DocTiles, Pricing, Photo } from "@/components/ui";
import { BedsideChecks, HeroCard, HeroFacts, PriceTiers } from "@/components/Tiers";
import { Guarantee, GuaranteeLine, GUARANTEE } from "@/components/Offer";
import ReviewCarousel from "@/components/ReviewCarousel";
import { IMG } from "@/lib/images";
import { SITE, PRICING, REVIEWS } from "@/lib/site";
import { FL_CITIES, FL_COUNTIES, FL_REGIONS, FL_MAP, countyByName, citiesInCounty, nearbyCities, wikiSrc, wikiSrcSet } from "@/lib/florida";
import { TOWNS } from "@/lib/towns";
import { FL_ZIPS } from "@/lib/floridaZips";
import { FL_VISITS } from "@/lib/floridaVisits";
import { FL_TIPS } from "@/lib/floridaTips";

// Statewide city and county pages (Dec 2026). Data in lib/florida.js comes from:
// Medicare (CMS) hospital and nursing home lists, Wikipedia/Wikimedia Commons photos (credited on the page),
// the 2020 Census county figures, and local details written for each city.

const LAW = (n) => `https://www.flsenate.gov/Laws/Statutes/2025/${n}`;
const HUB = { name: "Florida", path: "/florida-mobile-notary" };

function WikiPhoto({ photo, alt, className = "", priority = false }) {
  if (!photo) return null;
  return (
    <img
      className={className}
      src={wikiSrc(photo, 1280)}
      srcSet={wikiSrcSet(photo)}
      sizes="100vw"
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}

function Credit({ photo, what }) {
  if (!photo) return null;
  return (
    <p className="fl-credit">
      Photo: {what}. <a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.file.replace(/ /g, "_"))}`} rel="nofollow noopener" target="_blank">{photo.artist || "Wikimedia Commons"}</a>, {photo.license}, via Wikimedia Commons.
    </p>
  );
}

export function FloridaMap({ county, dot, label, small = false }) {
  return (
    <svg className={`fl-map${small ? " fl-map-sm" : ""}`} viewBox={`0 0 ${FL_MAP.W} ${FL_MAP.H}`} role="img" aria-label={label || "Map of Florida"}>
      {Object.entries(FL_MAP.paths).map(([name, d]) => (
        <path key={name} d={d} className={name === county ? "on" : ""} />
      ))}
      <g className="fl-home">
        <circle cx={FL_MAP.home[0]} cy={FL_MAP.home[1]} r="9" />
        <text x={FL_MAP.home[0] + 14} y={FL_MAP.home[1] + 5}>Gainesville office</text>
      </g>
      {dot && (
        <g className="fl-dot">
          <circle cx={dot[0]} cy={dot[1]} r="22" className="ring" />
          <circle cx={dot[0]} cy={dot[1]} r="10" />
        </g>
      )}
    </svg>
  );
}

function Ledger({ rows }) {
  return (
    <dl className="fl-ledger">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Places({ title, intro, items, kind }) {
  if (!items.length) return null;
  return (
    <div className="fl-places">
      <h3>{title}</h3>
      {intro && <p className="muted">{intro}</p>}
      <ul>
        {items.map((p) => (
          <li key={p.name + p.address}>
            <span className={`fl-pin fl-pin-${kind}`} aria-hidden />
            <span>
              <strong>{p.slug ? <Link href={`/${p.slug}`}>{p.name}</Link> : p.name}</strong>
              <span className="muted small">{p.address}, {p.city}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Zoomed map: the town, its county, and the Gainesville office when it is close enough to show.
function LocalMap({ c }) {
  const W = 340, H = 270;
  const [hx, hy] = FL_MAP.home;
  const near = Math.abs(hx - c.xy[0]) < 210 && Math.abs(hy - c.xy[1]) < 170;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const cx = near ? (hx + c.xy[0]) / 2 : c.xy[0];
  const cy = near ? (hy + c.xy[1]) / 2 : c.xy[1];
  const x = clamp(cx - W / 2, -20, FL_MAP.W + 20 - W);
  const y = clamp(cy - H / 2, -20, FL_MAP.H + 20 - H);
  const label = (px, py, text, cls, up) => {
    const right = px < x + W * 0.55;
    return <text className={cls} x={px + (right ? 11 : -11)} y={py + (up ? -5 : 13)} textAnchor={right ? "start" : "end"}>{text}</text>;
  };
  const up = c.xy[1] <= hy;
  return (
    <svg className="fl-map fl-map-local" viewBox={`${x} ${y} ${W} ${H}`} role="img" aria-label={`Map showing ${c.name} in ${c.county} County, Florida`}>
      {Object.entries(FL_MAP.paths).map(([name, d]) => <path key={name} d={d} className={name === c.county ? "on" : ""} />)}
      {near && <circle className="fl-home-dot" cx={hx} cy={hy} r="5" />}
      <circle className="fl-town-dot" cx={c.xy[0]} cy={c.xy[1]} r="6.5" />
      {near && label(hx, hy, "Gainesville office", "fl-lab", !up)}
      {label(c.xy[0], c.xy[1], c.name, "fl-lab fl-lab-town", up)}
    </svg>
  );
}

const PICS = {
  poa: [IMG.twoWomenSigning, IMG.manSigning, IMG.signingTable],
  deed: [IMG.houseKeys, IMG.houseModel, IMG.houseBlueprint, IMG.mortgageDocs],
  will: [IMG.lastWill, IMG.seniorCouple, IMG.coupleCouch, IMG.fountainPen],
  close: [IMG.handshakeDocs, IMG.businessDoc, IMG.writingClose],
};
const pick = (set, slug, shift = 0) => PICS[set][([...slug].reduce((n, ch) => n + ch.charCodeAt(0), 0) + shift) % PICS[set].length];

// Each card opens the booking chat with that document already ticked (data-cq-doc in components/ChatQuiz.jsx).
export function MainDocs({ c }) {
  const docs = [
    [pick("poa", c.slug), "Powers of attorney", "Power of attorney"],
    [IMG.carDealer, "Car titles and VIN checks", "Vehicle title"],
    [pick("deed", c.slug), "Deeds", "Deed"],
    [pick("will", c.slug), "Wills and trusts", "Will or trust"],
    [IMG.passport, "Child travel consent", "Child travel consent"],
    [pick("close", c.slug), "Closings and loan papers", "Closing or loan papers"],
    [IMG.penOnPaper, "Affidavits", "Affidavit"],
    [IMG.reviewingDocs, "Divorce papers", "Divorce papers"],
  ];
  return (
    <section className="band">
      <div className="wrap">
        <h2>What do you need notarized?</h2>
        <p className="muted section-lead">Tap yours to book. Most other papers are fine too.</p>
        <div className="fl-docs">
          {docs.map(([image, h, doc]) => (
            <a className="fl-doc" key={h} href={SITE.bookMobile} data-cq-open data-cq-kind="mobile" data-cq-doc={doc}>
              <Photo image={image} ratio={0.62} sizes="(max-width: 900px) 50vw, 25vw" />
              <strong>{h}</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CityReviews({ name }) {
  const team = SITE.chatTeam.map((t) => t[0].toUpperCase() + t.slice(1));
  return (
    <section className="band tone-mist" id="reviews">
      <div className="wrap">
        <h2>Real people, real reviews</h2>
        <div className="fl-team">
          <span className="fl-faces">
            {SITE.chatTeam.map((t, i) => <img key={t} src={`/team/${t}-sm.jpg`} alt={team[i]} width="64" height="64" loading="lazy" />)}
          </span>
          <p><strong>{SITE.rating} stars from {SITE.reviewCount} Google reviews.</strong><br />{team.slice(0, -1).join(", ")} and {team[team.length - 1]} are some of the people on our team, serving {name} and the rest of Florida. <Link href="/team">Meet the team</Link></p>
        </div>
        <ReviewCarousel reviews={REVIEWS} googleUrl={SITE.googleReviews} />
      </div>
    </section>
  );
}

function RecentVisits({ slug, name }) {
  const v = FL_VISITS.filter((x) => x.slug === slug);
  if (!v.length) return null;
  return (
    <section className="band">
      <div className="wrap fl-tip">
        <h2>Recent visits in {name}</h2>
        <ul className="fl-visits">
          {v.slice(0, 5).map((x) => <li key={x.when + x.what}><strong>{x.when}</strong><span>{x.what}</span></li>)}
        </ul>
      </div>
    </section>
  );
}

// Match a Medicare list entry to our own page for that place
// (number, first word of the street name, city; direction letters skipped).
const placeKey = (address, city) => {
  const w = address.toLowerCase().replace(/[.,]/g, "").split(/\s+/);
  const street = w.slice(1).find((x) => !/^(n|s|e|w|ne|nw|se|sw|north|south|east|west)$/.test(x)) || "";
  return `${w[0]}|${street}|${city.toLowerCase()}`;
};
const PAGES = new Map([...CARE_FACILITIES, ...HOSPITALS].reverse().map((p) => [placeKey(p.address, p.city || (p.address.match(/, ([^,]+), FL/) || [])[1] || ""), p]));
// Names Medicare still lists the old way, and two entries we could not confirm at the listed address.
const RENAMED = { "Central Florida Lake Monroe Hospital": "HCA Florida Lake Monroe Hospital" };
const HIDE = new Set(["HCA Florida Mercy Hospital|Plantation", "South Florida Baptist Hospital|Plant City"]);
const current = (list) => list.filter((h) => !HIDE.has(`${h.name}|${h.city}`)).map((h) => {
  const page = PAGES.get(placeKey(h.address, h.city));
  return { ...h, name: page ? page.name : RENAMED[h.name] || h.name, slug: page && page.slug };
});

// Hospital cities that have no page of their own. Only used to pick the closest hospitals; distances are never shown.
const GEO = {"Apalachicola": [29.73, -84.98], "Arcadia": [27.22, -81.86], "Atlantis": [26.59, -80.1], "Bay Pines": [27.81, -82.78], "Belle Glade": [26.68, -80.67], "Blountstown": [30.44, -85.05], "Bonifay": [30.79, -85.68], "Brooksville": [28.56, -82.39], "Chipley": [30.78, -85.54], "Clewiston": [26.75, -80.93], "Crystal River": [28.9, -82.59], "Davenport": [28.16, -81.6], "DeFuniak Springs": [30.72, -86.12], "Gainesville": [29.65, -82.32], "Gulf Breeze": [30.36, -87.16], "Hudson": [28.36, -82.69], "Inverness": [28.84, -82.33], "Jacksonville": [30.33, -81.66], "Jay": [30.95, -87.15], "Lake City": [30.19, -82.64], "Loxahatchee": [26.68, -80.25], "Marathon": [24.71, -81.09], "Marianna": [30.77, -85.23], "Middleburg": [30.07, -81.86], "Milton": [30.63, -87.04], "Miramar Beach": [30.37, -86.36], "Niceville": [30.52, -86.48], "North Venice": [27.14, -82.42], "Okeechobee": [27.24, -80.83], "Port St. Joe": [29.81, -85.3], "Safety Harbor": [28.0, -82.69], "Sebastian": [27.82, -80.47], "South Miami": [25.71, -80.29], "St. Johns": [30.08, -81.55], "Sun City Center": [27.72, -82.35], "Tavernier": [25.01, -80.52], "Trinity": [28.18, -82.66], "Wauchula": [27.55, -81.81]};
const latLon = (name) => { const x = FL_CITIES.find((y) => y.name === name); return x ? [x.lat, x.lon] : GEO[name]; };
const ALL_HOSPITALS = [...new Map(FL_COUNTIES.flatMap((k) => k.hospitals).map((h) => [placeKey(h.address, h.city), h])).values()];
// Short lists get the next closest hospitals, up to five in total.
function fillHospitals(city) {
  const have = new Set(city.hospitals.map((h) => placeKey(h.address, h.city)));
  const mi = (h) => { const g = latLon(h.city); return g ? Math.hypot((g[0] - city.lat) * 69, (g[1] - city.lon) * 60.5) : 999; };
  const more = ALL_HOSPITALS.filter((h) => !have.has(placeKey(h.address, h.city)) && !HIDE.has(`${h.name}|${h.city}`) && mi(h) <= 40).sort((a, b) => mi(a) - mi(b));
  return [...city.hospitals, ...more.slice(0, Math.max(0, 5 - city.hospitals.length))];
}

function VisitList({ title, items, more }) {
  if (!items.length) return null;
  return (
    <div className="fl-visit">
      <h3>{title}</h3>
      <ul>
        {items.map((h) => {
          const body = <><strong>{h.name}</strong><span>{h.address}, {h.city}</span></>;
          return <li key={h.name + h.address}>{h.slug ? <Link href={`/${h.slug}`}>{body}</Link> : <div>{body}</div>}</li>;
        })}
      </ul>
      {more && <Link className="fl-visit-all" href={more[0]}>{more[1]}</Link>}
    </div>
  );
}

// "Hospitals and care homes near X". c = { name, hospitals, nursing, hospFar }
export function NearbyCare({ c }) {
  if (!c.hospitals.length && !c.nursing.length) return null;
  return (
<section className="band fl-care">
          <div className="wrap">
            <h2>Hospitals and care homes near {c.name}</h2>
            <p className="section-lead">We come to the room for powers of attorney, health care forms, wills and more. The patient needs ID and has to understand what they are signing.</p>
            <div className="fl-visits-grid">
              <VisitList title={c.hospFar ? "Closest hospitals" : `Hospitals in and near ${c.name}`} items={c.hospitals.slice(0, 6)} more={["/hospital-notary-gainesville", "More hospitals we visit"]} />
              <VisitList title="Nursing homes and rehab" items={c.nursing.slice(0, 6)} />
              {!(c.hospitals.length && c.nursing.length) && <BedsideChecks />}
            </div>
            <p className="fl-pnote">Somewhere else? We go to assisted living, memory care and hospice too. <a href={SITE.bookMobile}>Book a bedside visit</a></p>
            <p className="small muted">Names and addresses are mostly from Medicare's public lists. We are an independent notary and are not affiliated with these places.</p>
          </div>
        </section>
  );
}

// The same lists for the older town pages (lib/towns.js), which have no Medicare data of their own.
const TOWN_GEO = { Gainesville: [29.65, -82.32], Newberry: [29.65, -82.61], "High Springs": [29.83, -82.6], Alachua: [29.79, -82.49], Archer: [29.53, -82.52], Hawthorne: [29.59, -82.09], Micanopy: [29.5, -82.28], Waldo: [29.79, -82.17], "Lake City": [30.19, -82.64], Jacksonville: [30.33, -81.66], "Cross City": [29.63, -83.13] };
export function careNearTown(name) {
  const g = TOWN_GEO[name];
  if (!g) return { name, hospitals: [], nursing: [] };
  const homes = [...new Map(FL_CITIES.flatMap((x) => x.nursing).map((n) => [placeKey(n.address, n.city), n])).values()];
  const mi = (h) => { const x = TOWN_GEO[h.city] || latLon(h.city); return x ? Math.hypot((x[0] - g[0]) * 69, (x[1] - g[1]) * 60.5) : 999; };
  const hospitals = fillHospitals({ hospitals: [], lat: g[0], lon: g[1] });
  const hospKeys = new Set(ALL_HOSPITALS.map((h) => placeKey(h.address, h.city)));
  const own = CARE_FACILITIES.map((f) => { const [a, city] = f.address.split(", "); return { name: f.name, address: a, city }; });
  const all = [...new Map([...homes, ...own].filter((n) => !hospKeys.has(placeKey(n.address, n.city))).map((n) => [placeKey(n.address, n.city), n])).values()];
  const nursing = all.filter((n) => mi(n) <= 30).sort((a, b) => mi(a) - mi(b)).slice(0, 5);
  return { name, hospitals: current(hospitals), nursing: nursing.length > 1 ? current(nursing) : [] };
}

// Resident offers by town. Call it an offer, never a discount (Nicolette, Dec 28, 2026).
const TOWN_OFFERS = {
  "the-villages-florida": {
    kicker: "Villages resident offer",
    title: "No rush fee for same-day or next-day visits",
    body: "You pay for the notary visit, from $75, the same as if you had booked days ahead. We just don't charge Villages residents extra for coming today or tomorrow.",
    how: "Tell us you live in The Villages when you book. Our booking chat shows the standard same-day and next-day prices; we take the rush fee off when we confirm. Visits within the hour are $275. Witnesses and other extras are priced as usual.",
    faqToday: "Often, yes. The visit starts at $75, and if you live in The Villages there is no rush fee for same-day or next-day visits. If you need us within the hour it is $275; please call so we can confirm someone is free. We work 7 days a week, 6am to 10pm.",
  },
};
function TownOffer({ slug }) {
  const o = TOWN_OFFERS[slug];
  if (!o) return null;
  return (
    <section className="band tone-mist fl-offer" aria-labelledby="town-offer">
      <div className="wrap">
        <p className="kicker">{o.kicker}</p>
        <h2 id="town-offer">{o.title}</h2>
        <p className="section-lead">{o.body}</p>
        <div className="cta-row">
          <a className="btn btn-ink" href={SITE.bookMobile}>Book a visit</a>
          <a className="btn btn-line" href={SITE.phoneHref}>Call {SITE.phone}</a>
        </div>
        <p className="small muted" style={{ marginTop: 14 }}>{o.how}</p>
      </div>
    </section>
  );
}

export function FlCityPage({ c: city }) {
  const c = { ...city, hospitals: current(fillHospitals(city)), nursing: current(city.nursing.filter((n) => !city.hospitals.some((h) => placeKey(h.address, h.city) === placeKey(n.address, n.city)))) };
  const county = countyByName(c.county);
  const zips = FL_ZIPS[c.slug] || [];
  const isHome = c.slug === "gainesville-florida";
  const near = isHome ? TOWNS.filter((x) => x.slug !== c.slug).slice(0, 9) : nearbyCities(c, 5);
  const tip = c.local || FL_TIPS[c.slug];
  const price = (n) => PRICING.find((p) => p.name === n).price;
  const seat = county.seat === c.name ? `${c.name} is the county seat` : `the county seat is ${county.seat}`;
  const places = (list) => list.slice(0, 3).map((h) => `${h.name} (${h.address}, ${h.city})`).join("; ");
  const faqs = [
    [`Can you come to ${c.name} today?`, TOWN_OFFERS[c.slug]?.faqToday || `Often, yes. Same-day visits are ${price("Same day")}, usually within 4 to 8 hours. If you need us within the hour it is ${price("Emergency")}; please call so we can confirm someone is free. We work 7 days a week, 6am to 10pm.`],
    ["Why not just go to my bank?", "If your bank will do it and you can get there, that can be the cheapest way. We are for the times that does not work: evenings and weekends, someone who cannot leave home, papers a bank will not notarize, or when you need two witnesses."],
    ["My ID is expired, or my name changed. Is that a problem?", "Tell us before we drive over. Florida can accept an expired ID if it was issued in the past five years and still looks like you. If your ID and your document show different names, for example after a marriage or divorce, let us know when you book. There are other ways to prove who you are."],
    ["Do I need witnesses?", "Powers of attorney, deeds and wills need two witnesses in Florida. Use two adults you trust who are not named in the document, or we can bring them for $40 each."],
    ["Can one of us sign somewhere else?", `Yes. One person can sign with us in ${c.name} and another can usually sign online by live video from a different city or state. Tell us when you book.`],
    [`Do you visit hospitals and care homes near ${c.name}?`, `Yes, we come to the room. The patient needs photo ID and has to be awake and understand what they are signing.${c.hospitals.length ? ` ${c.hospFar ? "The closest hospitals include" : `Hospitals in and near ${c.name} include`} ${places(c.hospitals)}.` : ""}${c.nursing.length ? ` Care homes nearby include ${places(c.nursing)}.` : ""} We are not affiliated with these facilities.`],
    [`Where in ${c.name} do you go?`, `Anywhere in town, including ${c.areas.join(", ")}. Your home, office, a coffee shop or a parking lot near ${c.spots[0]} all work.${zips.length && zips.length <= 14 ? ` ${c.name} mailing ZIP codes: ${zips.join(", ")}.` : ""}`],
    [`Where are deeds from ${c.name} recorded?`, `With ${c.county} County (${seat}). We notarize the signatures. Recording is a separate step with the county.`],
    GUARANTEE.faq,
  ];
  return (
    <div className="fl-page">
      <Breadcrumbs items={[HUB, { name: `${c.county} County`, path: `/${county.slug}` }, { name: `${c.name}, FL`, path: `/${c.slug}` }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", serviceType: "Mobile notary", name: `Mobile notary in ${c.name}, FL`, provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "City", name: `${c.name}, FL`, containedInPlace: { "@type": "AdministrativeArea", name: `${c.county} County, Florida` } } }} />

      <section className="fl-hero">
        <WikiPhoto photo={c.photo} alt={c.photo ? c.photo.alt : `${c.name}, Florida`} className="fl-hero-img" priority />
        <div className="fl-hero-shade" />
        <div className="wrap fl-hero-inner">
          {c.heading ? <HeroCard place={c.heading} lead={c.intro} /> : <HeroCard title={`Mobile notary in ${c.name}, Florida`} lead={c.intro} />}
        </div>
      </section>
      <HeroFacts proof={[`${SITE.rating} on Google`, <a href="#reviews" key="r">{SITE.reviewCount} reviews</a>]} />
      <TownOffer slug={c.slug} />

      <section className="band" id="pricing">
        <div className="wrap">
          <h2>How soon do you need us?</h2>
          <PriceTiers />
        </div>
      </section>

      <CityReviews name={c.name} />
      <MainDocs c={c} />

      <NearbyCare c={c} />

      <Guarantee tone="tone-mist" />

      <section className="band">
        <div className="wrap fl-ready">
          <Photo image={pick("poa", c.slug, 1)} ratio={0.75} />
          <div>
            <h2>What to have ready</h2>
            <ol className="fl-steps">
              <li><strong>Photo ID for everyone signing.</strong> The name should match the document.</li>
              <li><strong>Your papers, filled in but not signed.</strong> We have to watch you sign.</li>
              <li><strong>Two witnesses, if your document needs them.</strong> Or ask us to bring them.</li>
            </ol>
            {tip && <div className="fl-local"><strong>Good to know in {c.name}</strong><p>{tip}</p></div>}
          </div>
        </div>
      </section>

      {isHome && (
        <section className="band tone-mist">
          <div className="wrap split">
            <div className="split-media"><Photo image={IMG.centuryTower} ratio={0.62} /></div>
            <div className="split-copy">
              <h2>For UF faculty, staff and students</h2>
              <p>New to Gainesville? We notarize the Florida loyalty oath, domestic partnership affidavits, retirement forms and documents for international students and scholars, online or in person.</p>
              <p><Link className="btn btn-line" href="/uf-employees">UF forms we notarize</Link> <Link className="btn btn-line" href="/mobile-notary">Mobile notary in Gainesville</Link></p>
            </div>
          </div>
        </section>
      )}
      <RecentVisits slug={c.slug} name={c.name} />
      <Faq items={faqs} title={`${c.name} notary questions`} />

      <section className="band tone-mist">
        <div className="wrap fl-grid">
          <div>
            <h2>Near {c.name}</h2>
            <div className="chips">
              {near.map((n) => <Link className="chip" key={n.slug} href={`/${n.slug}`}>{n.name}</Link>)}
              <Link className="chip chip-strong" href={`/${county.slug}`}>All of {c.county} County</Link>
              <Link className="chip chip-strong" href={HUB.path}>All of Florida</Link>
            </div>
            <div className="fl-who">
              <p><strong>Who is behind this page?</strong> Stratton Collective, founded by Nicolette Stratton, a commissioned Florida notary. <Link href="/about">About us</Link></p>
              <p><strong>Where the rules come from:</strong> Florida law on <a href={LAW("117.05")} rel="noopener" target="_blank">notaries and ID</a>, <a href={LAW("709.2105")} rel="noopener" target="_blank">powers of attorney</a>, <a href={LAW("689.01")} rel="noopener" target="_blank">deeds</a> and <a href={LAW("732.502")} rel="noopener" target="_blank">wills</a>. Hospital and care home names are from Medicare. This is general information, not legal advice.</p>
              <p>Updated December 2026.</p>
            </div>
            <Credit photo={c.photo} what={c.photo ? c.photo.alt : ""} />
          </div>
          <figure className="fl-mapfig">{isHome ? <FloridaMap county="Alachua" label="Map of Florida showing Gainesville in Alachua County" /> : <LocalMap c={c} />}</figure>
        </div>
      </section>
      <CtaBand title={`Need a notary in ${c.name}?`} />
    </div>
  );
}

export function FlCountyPage({ k }) {
  const cities = citiesInCounty(k.name);
  const local = TOWNS.filter((t) => t.county === `${k.name} County`);
  const otherTowns = k.towns.filter((t) => !cities.some((x) => x.name === t));
  const faqs = [
    [`Do you serve all of ${k.name} County?`, `Yes. We send mobile notaries to homes, offices, hospitals and nursing homes anywhere in ${k.name} County, 7 days a week, 6am to 10pm. Online notarization by video works from anywhere.`],
    [`Where are documents recorded in ${k.name} County?`, `Deeds, mortgages and other real estate documents are recorded in ${k.name} County's official records. The county seat is ${k.seat}. We notarize the signatures; recording is done with the county afterward.`],
    [`Can you come to a hospital in ${k.name} County?`, k.hospitals.length ? `Yes. We do bedside visits at hospitals in the county, including ${current(k.hospitals).slice(0, 3).map((h) => h.name).join(", ")}.` : `Yes. We visit patients at hospitals and care facilities serving ${k.name} County.`],
    ["How much does it cost?", "The same as everywhere we work: scheduled visits from $75, next day from $125. Exact prices show before you book."],
  ];
  return (
    <>
      <Breadcrumbs items={[HUB, { name: `${k.name} County`, path: `/${k.slug}` }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", serviceType: "Mobile notary", name: `Mobile notary in ${k.name} County, FL`, provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "AdministrativeArea", name: `${k.name} County, Florida` } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />

      <section className="fl-hero fl-hero-county">
        <WikiPhoto photo={k.photo} alt={k.photo ? k.photo.alt : `${k.name} County, Florida`} className="fl-hero-img" priority />
        <div className="fl-hero-shade" />
        <div className="wrap fl-hero-inner">
          <div className="fl-card">
            <p className="fl-kicker">Mobile notary · {k.region}</p>
            <h1>Mobile notary in {k.name} County, Florida</h1>
            <p className="fl-lead">We come to you anywhere in {k.name} County, from {k.seat} to the smallest town, or meet you online by video.</p>
            <div className="fl-actions">
              <a className="btn btn-ink" href={SITE.bookMobile}>Book a mobile notary</a>
              <a className="btn btn-line" href={SITE.bookOnline}>Notarize online</a>
            </div>
            <p className="fl-call">Call or text <a href={SITE.phoneHref}>{SITE.phone}</a> · Open 7 days, 6am to 10pm</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap fl-grid">
          <div>
            <h2>{k.name} County at a glance</h2>
            <Ledger
              rows={[
                ["County seat", k.seat],
                ["Population (2020 Census)", k.pop.toLocaleString("en-US")],
                ["Region", k.region],
                ["Deeds recorded in", `${k.name} County official records`],
                ["Hospitals in the county", String(current(k.hospitals).length)],
                ["Hours", "7 days, 6am to 10pm"],
              ]}
            />
            {k.homosassa && <p className="fl-note">Citrus and Hernando County clients can also book through our local brand, <a href="https://thehomosassanotary.com">The Homosassa Notary</a>.</p>}
          </div>
          <figure className="fl-mapfig">
            <FloridaMap county={k.name} label={`Map of Florida with ${k.name} County highlighted`} />
            <figcaption>{k.name} County highlighted. Our team is based in Gainesville and covers all 67 counties.</figcaption>
          </figure>
        </div>
      </section>

      <section className="band tone-mist">
        <div className="wrap">
          <h2>Cities and towns we serve in {k.name} County</h2>
          {(cities.length > 0 || local.length > 0) && (
            <div className="chips">
              {local.map((t) => <Link className="chip chip-strong" key={t.slug} href={`/${t.slug}`}>{t.name}</Link>)}
              {cities.map((x) => <Link className="chip chip-strong" key={x.slug} href={`/${x.slug}`}>{x.name}</Link>)}
            </div>
          )}
          {otherTowns.length > 0 && <p className="fl-spots">We also come to {otherTowns.join(", ")} and everywhere in between.</p>}
        </div>
      </section>

      {k.hospitals.length > 0 && (
        <section className="band">
          <div className="wrap fl-two">
            <Places title={`Hospitals in ${k.name} County`} intro="Bedside notarizations with witnesses available." items={current(k.hospitals).slice(0, 8)} kind="h" />
            <div className="fl-jail">
              <h3>Everyday documents</h3>
              <p>Powers of attorney, car titles, deeds, wills, travel consent letters, affidavits and closing papers. If yours needs witnesses, we can bring them.</p>
              <h3>Nursing homes and assisted living</h3>
              <p>We visit residents in their rooms and can bring two witnesses for wills, powers of attorney and health care surrogate forms.</p>
            </div>
          </div>
          <div className="wrap"><p className="small muted fl-src">Hospital names and addresses are from Medicare's public hospital list. We are not affiliated with these hospitals.</p></div>
        </section>
      )}

      <DocTiles uf={false} title={`Documents we notarize in ${k.name} County`} />
      <Pricing tone="tone-mist" />
      <Reviews count={3} />
      <Faq items={faqs} title={`${k.name} County notary questions`} />
      <section className="band tone-mist">
        <div className="wrap">
          <h2>Neighboring counties</h2>
          <div className="chips">
            {k.neighbors.map((n) => { const x = countyByName(n); return <Link className="chip" key={n} href={`/${x.slug}`}>{n} County</Link>; })}
            <Link className="chip chip-strong" href={HUB.path}>All of Florida</Link>
          </div>
          <Credit photo={k.photo} what={k.photo ? k.photo.alt : ""} />
        </div>
      </section>
      <CtaBand title={`Need a notary in ${k.name} County?`} />
    </>
  );
}

export function FloridaHub() {
  return (
    <>
      <Breadcrumbs items={[HUB]} />
      <section className="band fl-hub-top">
        <div className="wrap fl-grid">
          <div>
            <p className="fl-kicker">Statewide mobile notary</p>
            <h1>Mobile notary anywhere in Florida</h1>
            <p className="fl-lead">Stratton Collective is based in Gainesville, and our team of commissioned Florida notaries travels to homes, offices, hospitals and nursing homes in all 67 counties. Online notarization by live video works from anywhere, 7 days a week.</p>
            <div className="fl-actions">
              <a className="btn btn-ink" href={SITE.bookMobile}>Book a mobile notary</a>
              <a className="btn btn-line" href={SITE.bookOnline}>Notarize online</a>
            </div>
            <p className="fl-call">Call or text <a href={SITE.phoneHref}>{SITE.phone}</a> · Open 7 days, 6am to 10pm</p>
          </div>
          <figure className="fl-mapfig">
            <svg className="fl-map fl-map-links" viewBox={`0 0 ${FL_MAP.W} ${FL_MAP.H}`} role="img" aria-label="Map of Florida counties">
              {FL_COUNTIES.map((k) => (
                <a key={k.slug} href={`/${k.slug}`} aria-label={`${k.name} County`}>
                  <path d={FL_MAP.paths[k.name]}><title>{k.name} County</title></path>
                </a>
              ))}
              <g className="fl-home"><circle cx={FL_MAP.home[0]} cy={FL_MAP.home[1]} r="9" /><text x={FL_MAP.home[0] + 14} y={FL_MAP.home[1] + 5}>Gainesville office</text></g>
            </svg>
            <figcaption>Tap a county to see the cities, hospitals and details for that area.</figcaption>
          </figure>
        </div>
      </section>
      {FL_REGIONS.map((r) => (
        <section className="band fl-region" key={r.name}>
          <div className="wrap">
            <h2>{r.name}</h2>
            <div className="fl-county-grid">
              {r.counties.map((n) => {
                const k = countyByName(n);
                const cs = [...TOWNS.filter((t) => t.county === `${n} County`), ...citiesInCounty(n)];
                return (
                  <div className="fl-county-card" key={n}>
                    <h3><Link href={`/${k.slug}`}>{n} County</Link></h3>
                    <p className="small muted">County seat: {k.seat}</p>
                    {cs.length > 0 && <p className="small">{cs.map((x, i) => <span key={x.slug}>{i ? " · " : ""}<Link href={`/${x.slug}`}>{x.name}</Link></span>)}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}
      <DocTiles uf={false} title="Documents we notarize across Florida" />
      <Reviews count={3} />
      <CtaBand title="Need a notary anywhere in Florida?" />
    </>
  );
}
