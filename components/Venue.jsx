import Link from "next/link";
import "@/app/venue.css";
import { Photo, Faq, CtaBand, Breadcrumbs, JsonLd } from "@/components/ui";
import { HeroCard, HeroFacts, PriceTiers } from "@/components/Tiers";
import { Guarantee } from "@/components/Offer";
import ReviewCarousel from "@/components/ReviewCarousel";
import { HOSPITALS } from "@/lib/places";
import { CARE_FACILITIES, KIND, VENUE } from "@/lib/carehomes";
import { milesBetween, cityPageFor, townsNear } from "@/lib/geo";
import { IMG } from "@/lib/images";
import { SITE, PRICING, REVIEWS } from "@/lib/site";

// Hospital and care home page. Redone Dec 23, 2026 to match the town pages (same card, prices, reviews and guarantee).
// The part that is only here: "Can they sign today?", the question every family has at the bedside.

// Warm photos of people. We do not show stock photos of hospital buildings, since they are not the real building.
const PEOPLE = [IMG.holdingHands, IMG.coupleCouch, IMG.seniorCouple, IMG.laughingTogether, IMG.gardenFlowers, IMG.walkerAssist];
const TX = SITE.region === "TX";

const DOCS = [
  [IMG.twoWomenSigning, "Power of attorney", "Power of attorney"],
  [IMG.restingHand, TX ? "Medical power of attorney" : "Health care surrogate", TX ? "Medical power of attorney" : "Health care surrogate"],
  [IMG.lastWill, "Will and affidavit", "Will or trust"],
  [IMG.reviewingDocs, "HIPAA release", "HIPAA release"],
  [IMG.houseKeys, "Deeds and house papers", "Deed"],
  [IMG.carDealer, "Car titles", "Vehicle title"],
  [IMG.penOnPaper, "Bank and insurance forms", "Bank or insurance form"],
  [IMG.fountainPen, TX ? "Directive to physicians" : "Living will", TX ? "Directive to physicians" : "Living will"],
];

const cityOf = (f) => f.city || (f.address.match(/, ([^,]+), (?:FL|TX)/) || [])[1];
const closest = (list, v, max = 45) => list.filter((x) => x.slug !== v.slug).map((x) => [milesBetween(cityOf(v), cityOf(x)), x]).filter(([m]) => m <= max).sort((a, b) => a[0] - b[0]).slice(0, 5).map(([, x]) => x);

function PlaceList({ title, items, more }) {
  return (
    <div className="fl-visit">
      <h3>{title}</h3>
      <ul>{items.map((h) => <li key={h.slug}><Link href={`/${h.slug}`}><strong>{h.name}</strong><span>{h.address}</span></Link></li>)}</ul>
      <Link className="fl-visit-all" href={more[0]}>{more[1]}</Link>
    </div>
  );
}

function normalize(v) {
  const hospital = HOSPITALS.includes(v);
  if (hospital) {
    return {
      hospital, kind: "hospital", label: "Hospital", hub: VENUE.hospitalHub, hubName: "Hospitals", who: "patient",
      name: v.name, short: v.short, address: v.address, formerly: null, area: v.area || v.city,
      blurb: v.intro, tips: v.notes, hero: PEOPLE[HOSPITALS.indexOf(v) % PEOPLE.length],
      local: VENUE.isLocal(v.address), checkin: "Front desk, then the unit nurse",
    };
  }
  const k = KIND[v.kind];
  const local = VENUE.isLocal(v.address);
  return {
    hospital, kind: v.kind, label: k.label, hub: k.hub, hubName: k.hubName, who: k.resident,
    name: v.name, short: v.short, address: v.address, formerly: v.formerly, area: v.area,
    blurb: v.blurb, tips: null, hero: v.images.find((x) => ![IMG.wheelchairRoom, IMG.agedHands, IMG.restingHand, IMG.ivStand].includes(x)) || IMG.coupleCouch, local,
    checkin: v.kind === "hospice" ? "Front desk, then the nurse on duty" : "Front desk",
  };
}

function tips(d) {
  if (d.tips) return d.tips;
  return VENUE.tips[d.kind] || VENUE.tips.assisted;
}

function faqs(d) {
  const where = d.short;
  return [
    [`How soon can a notary come to ${where}?`, `Same day services are available at ${where}. Call or text and we'll confirm your time.`],
    [`Does ${where} have a notary on staff?`, `Some ${d.hospital ? "hospitals" : "communities"} have an employee who is a notary, but they usually can't notarize personal documents like wills or powers of attorney for ${d.who}s, and they're often not available evenings or weekends. We are independent and come on your schedule.`],
    ["Do you bring witnesses?", VENUE.witnessFaq],
    [`What if the ${d.who} can't sign their name?`, VENUE.cantSign(d.who)],
    [`What does it cost?`, VENUE.priceFaq],
  ];
}

export function VenuePage({ v }) {
  const d = normalize(v);
  const q = encodeURIComponent(`${d.name}, ${d.address}`);
  const town = cityPageFor(cityOf(v));
  const hospitals = closest(HOSPITALS, v);
  const homes = closest(CARE_FACILITIES, v, 30);
  const lists = [
    hospitals.length > 0 && { title: "Hospitals", items: hospitals, more: [VENUE.hospitalHub, "All hospitals we visit"] },
    homes.length > 0 && { title: "Assisted living, nursing and rehab", items: homes, more: [KIND.assisted.hub, "All care homes we visit"] },
  ].filter(Boolean);
  // Never leave half the row empty: nearby towns take the open side.
  if (lists.length < 2) lists.push({ title: "Towns we serve nearby", items: townsNear(cityOf(v)).map((t) => ({ slug: t.slug, name: t.name, address: `${t.county.replace(/ County$/, "")} County, Florida` })), more: ["/service-areas", "All towns we serve"] });
  return (
    <div className="fl-page vn">
      <Breadcrumbs items={[{ name: "Places we go", path: "/places" }, { name: d.hubName, path: d.hub }, { name: d.short, path: `/${v.slug}` }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", serviceType: d.hospital ? "Hospital notary" : "Mobile notary for care communities", name: `Notary at ${d.name}`, provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "Place", name: d.name, address: d.address } }} />

      <section className="fl-hero">
        <Photo image={d.hero} ratio={0.7} sizes="(max-width: 960px) 100vw, 64vw" priority className="fl-hero-img" />
        <div className="wrap fl-hero-inner">
          <HeroCard small={d.hospital ? "Bedside notary at" : "Notary at"} place={d.name} lead={d.hospital ? "We come to the room, so nobody has to leave the bedside." : d.blurb} book={d.hospital ? "Book a bedside visit" : "Book a visit"} call />
        </div>
      </section>
      <HeroFacts proof={["Same day", "services available"]} />

      <section className="band">
        <div className="wrap vn-today">
          <div>
            <h2>Can they sign today?</h2>
            <p className="section-lead">They can if all three of these are true.</p>
          </div>
          <ul>
            <li><strong>They are awake and clear</strong><span>They know what the paper is and can tell us they want to sign it.</span></li>
            <li><strong>Their photo ID is close by</strong><span>{d.hospital ? "Check their wallet, or ask the nurse if it is with hospital property." : "Check their wallet or ask the front desk. Family can bring it."}</span></li>
            <li><strong>The papers are ready, not signed</strong><span>Fill in the blanks but leave the signature. We have to watch them sign.</span></li>
          </ul>
          <p className="vn-no"><strong>Not sure, or one is missing?</strong> <a href={SITE.phoneHref}>Call or text {SITE.phone}</a> and we will help you figure out what to do next.</p>
        </div>
      </section>

      <section className="band tone-mist">
        <div className="wrap">
          <h2>What do they need to sign?</h2>
          <p className="muted section-lead">Tap yours to book. Most other papers are fine too.</p>
          <div className="fl-docs">
            {DOCS.map(([image, h, doc]) => (
              <a className="fl-doc" key={h} href={SITE.bookMobile} data-cq-open data-cq-kind="mobile" data-cq-doc={doc}>
                <Photo image={image} ratio={0.62} sizes="(max-width: 900px) 50vw, 25vw" />
                <strong>{h}</strong>
              </a>
            ))}
          </div>
          <p className="vn-guides">Read first: {VENUE.guides.map(([href, label], i) => <span key={href}>{i > 0 && ", "}<Link href={href}>{label}</Link></span>)}</p>
        </div>
      </section>

      <section className="band" id="pricing">
        <div className="wrap">
          <h2>How soon do you need us?</h2>
          <PriceTiers />
        </div>
      </section>

      <section className="band tone-mist">
        <div className="wrap vn-there">
          <div>
            <h2>Meeting you at {d.short}</h2>
            <p className="vn-addr">{d.formerly && <>Formerly {d.formerly}. </>}{d.address}</p>
            {d.hospital && <p className="vn-intro">{d.blurb}</p>}
            <ul>{tips(d).map((t) => <li key={t}>{t}</li>)}</ul>
            <a className="btn btn-ink" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
          <iframe title={`Map of ${d.name}`} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      <section className="band" id="reviews">
        <div className="wrap">
          <h2>Families and attorneys trust us</h2>
          <ReviewCarousel reviews={REVIEWS} googleUrl={SITE.googleReviews} />
        </div>
      </section>

      <Guarantee tone="tone-mist" />
      <Faq items={faqs(d)} title="Questions families ask" />

      {lists[0].items.length > 0 && (
        <section className="band tone-mist">
          <div className="wrap">
            <h2>Other places we visit nearby</h2>
            <div className={`fl-visits-grid${lists.length > 1 ? "" : " is-one"}`}>
              {lists.map((l) => <PlaceList key={l.title} {...l} />)}
            </div>
            {town && <p className="fl-pnote">Need us at a home or office instead? See <Link href={`/${town.slug}`}>our {town.name} page</Link>.</p>}
          </div>
        </section>
      )}
      <div className="wrap"><p className="disclaimer">{SITE.name} is an independent mobile notary and is not affiliated with {d.name}.</p></div>
      <CtaBand title={`Need a notary at ${d.short}?`} />
    </div>
  );
}
