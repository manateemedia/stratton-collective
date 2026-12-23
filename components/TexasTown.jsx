import Link from "next/link";
import "@/app/city.css";
import { Faq, CtaBand, Breadcrumbs, JsonLd, Photo } from "@/components/ui";
import { Guarantee, GuaranteeLine, GUARANTEE } from "@/components/Offer";
import ReviewCarousel from "@/components/ReviewCarousel";
import { SITE, PRICING, REVIEWS } from "@/lib/site";
import { IMG } from "@/lib/images";
import { TX_TOWNS, TX_NEAR, TX_GEO } from "@/lib/texasTowns";
import { HOSPITALS } from "@/lib/places";
import { CARE_FACILITIES } from "@/lib/carehomes";

// Texas city page. Same layout as the Florida city pages on strattoncollective.org (components/Florida.jsx there),
// with Texas rules. No owner name, no review count and no distance from Austin on this site.
const HERO = { "georgetown-texas": IMG.seniorCouple, "austin-texas": IMG.texasCapitol, "west-lake-hills-texas": IMG.ladyBirdLake };
const SETS = {
  hero: [IMG.livingRoom, IMG.houseKeys, IMG.twoWomenSigning, IMG.officeMeeting, IMG.signingTable, IMG.seniorCouple, IMG.reviewingDocs, IMG.cafeTable],
  poa: [IMG.twoWomenSigning, IMG.manSigning, IMG.signingTable],
  deed: [IMG.houseKeys, IMG.houseModel, IMG.houseBlueprint, IMG.mortgageDocs],
  will: [IMG.lastWill, IMG.seniorCouple, IMG.coupleCouch, IMG.fountainPen],
  close: [IMG.handshakeDocs, IMG.businessDoc, IMG.writingClose],
};
const at = (set, i) => SETS[set][i % SETS[set].length];

const cityOf = (f) => f.city || (f.address.match(/, ([^,]+), TX/) || [])[1];

function VisitList({ title, items, more }) {
  if (!items.length) return null;
  return (
    <div className="fl-visit">
      <h3>{title}</h3>
      <ul>{items.map((h) => <li key={h.slug}><Link href={`/${h.slug}`}><strong>{h.name}</strong><span>{h.address}</span></Link></li>)}</ul>
      <Link className="fl-visit-all" href={more[0]}>{more[1]}</Link>
    </div>
  );
}

export function TexasTown({ t }) {
  const cities = TX_NEAR[t.slug] || [t.name];
  const rank = (f) => cities.indexOf(cityOf(f));
  const pickNear = (list) => list.filter((f) => rank(f) >= 0).sort((a, b) => rank(a) - rank(b)).slice(0, 6);
  const mi = (f) => {
    const [a, b] = [TX_GEO[t.name], TX_GEO[cityOf(f)]];
    return a && b ? Math.hypot((a[0] - b[0]) * 69, (a[1] - b[1]) * 60) : 999;
  };
  // Closest first, then fill up to five so the list never looks empty.
  const picked = pickNear(HOSPITALS);
  const hospitals = [...picked, ...HOSPITALS.filter((h) => !picked.includes(h) && mi(h) <= 45).sort((a, b) => mi(a) - mi(b)).slice(0, Math.max(0, 5 - picked.length))];
  const own = CARE_FACILITIES.filter((f) => cityOf(f) === t.name);
  const carePicked = own.length ? own.slice(0, 6) : pickNear(CARE_FACILITIES);
  const care = [...carePicked, ...CARE_FACILITIES.filter((f) => !carePicked.includes(f) && mi(f) <= 30).sort((a, b) => mi(a) - mi(b)).slice(0, Math.max(0, 5 - carePicked.length))];
  const inTown = hospitals.some((h) => cityOf(h) === t.name);
  const i = TX_TOWNS.findIndex((x) => x.slug === t.slug);
  const price = (n) => PRICING.find((p) => p.name === n).price;
  const seat = t.seat === t.name ? `${t.name} is the county seat` : `the county seat is ${t.seat}`;
  const same = TX_TOWNS.filter((x) => x.county === t.county && x.slug !== t.slug);
  const near = [...same, ...TX_TOWNS.filter((x) => x.county !== t.county && Math.abs(TX_TOWNS.indexOf(x) - i) < 7)].slice(0, 6);
  const docs = [
    [at("poa", i), "Powers of attorney", "Power of attorney"],
    [IMG.carDealer, "Car titles and bills of sale", "Vehicle title"],
    [at("deed", i), "Deeds", "Deed"],
    [at("will", i), "Wills and estate papers", "Will or trust"],
    [IMG.passport, "Child travel consent", "Child travel consent"],
    [at("close", i), "Closings and loan papers", "Closing or loan papers"],
    [IMG.penOnPaper, "Affidavits", "Affidavit"],
    [IMG.holdingHands, "Medical power of attorney", "Medical power of attorney"],
  ];
  const faqs = [
    [`Can you come to ${t.name} today?`, `Often, yes. Same-day visits are ${price("Same day")}, usually within 4 to 8 hours. If you need someone within the hour it is ${price("Emergency")}; please call so we can confirm a notary is free. We work 7 days a week, 6am to 10pm.`],
    ["Why not just go to my bank?", "If your bank will do it and you can get there, that can be the cheapest way. We are for the times that does not work: evenings and weekends, someone who cannot leave home, papers a bank will not notarize, or when you need witnesses."],
    ["My ID is expired, or my name changed. Is that a problem?", "Tell us before the visit. In Texas you should have a current ID with your photo and signature. If yours has expired, or your ID and your document show different names, there may be another way to identify you, but we have to plan it first."],
    ["Do I need witnesses?", "It depends on the document. A Texas will needs two witnesses. A Texas statutory power of attorney and most deeds need a notary, not witnesses, though a bank or title company may ask for them. We can bring witnesses for $40 each."],
    ["Can one of us sign somewhere else?", `Yes. One person can sign with us in ${t.name} and another can usually sign online by live video from a different city or state. Tell us when you book.`],
    [`Do you visit hospitals and care homes near ${t.name}?`, `Yes, we come to the room${hospitals.length ? `, including at ${hospitals.slice(0, 2).map((h) => h.name).join(" and ")}` : ""}. The patient needs ID and has to be awake and understand what they are signing. We are not affiliated with any hospital or care home.`],
    [`Where in ${t.name} do you go?`, `Anywhere in the area, including ${t.areas.join(", ")}. Your home, office, a coffee shop or a parking lot all work.${t.zips.length && t.zips.length <= 14 ? ` ${t.name} mailing ZIP ${t.zips.length > 1 ? "codes" : "code"}: ${t.zips.join(", ")}.` : ""}`],
    [`Where are deeds from ${t.name} recorded?`, `With the county clerk in the county where the property sits. For most of ${t.name} that is ${t.county} County (${seat}). We notarize the signatures. Recording is a separate step.`],
    GUARANTEE.faq,
  ];
  return (
    <div className="fl-page">
      <Breadcrumbs items={[{ name: "Service Areas", path: "/service-areas" }, { name: `${t.name}, TX`, path: `/${t.slug}` }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", serviceType: "Mobile notary", name: `Mobile notary in ${t.name}, TX`, provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "City", name: `${t.name}, TX`, containedInPlace: { "@type": "AdministrativeArea", name: `${t.county} County, Texas` } } }} />

      <section className="fl-hero">
        <Photo image={HERO[t.slug] || at("hero", i)} ratio={0.6} sizes="100vw" priority className="fl-hero-img" />
        <div className="fl-hero-shade" />
        <div className="wrap fl-hero-inner">
          <div className="fl-card">
            <h1>Mobile notary in {t.name}, Texas</h1>
            <p className="fl-rating">Texas commissioned, bonded and insured</p>
            <p className="fl-lead">{t.intro}</p>
            <p className="fl-price"><strong>{PRICING[0].price}</strong> · 7 days a week, 6am to 10pm</p>
            <a className="btn btn-call fl-main" href={SITE.bookMobile}>Book a notary in {t.name}</a>
            <GuaranteeLine />
            <p className="fl-call">Rather sign by video? <a href={SITE.bookOnline}>Notarize online</a></p>
          </div>
        </div>
      </section>

      <section className="band" id="pricing">
        <div className="wrap">
          <h2>How soon do you need us?</h2>
          <ul className="fl-prices">
            {PRICING.map((p) => <li key={p.name}><span><strong>{p.name}</strong>{p.when}</span><b>{p.price}</b></li>)}
          </ul>
          <p className="fl-pnote">Printing up to 20 pages is free. Witnesses are $40 each if you need us to bring them.</p>
        </div>
      </section>

      <section className="band tone-mist" id="reviews">
        <div className="wrap">
          <h2>Real people, real reviews</h2>
          <div className="fl-team fl-team-few">
            <span className="fl-faces">
              {SITE.chatTeam.map((p) => <img key={p} src={`/team/${p}-sm.jpg?v=2`} alt={`${SITE.name} team member`} width="64" height="64" loading="lazy" />)}
            </span>
            <p>Some of the people on our team, serving {t.name} with notaries across Texas. <Link href="/team">Meet the team</Link></p>
          </div>
          <ReviewCarousel reviews={REVIEWS.slice(0, 6)} googleUrl={SITE.googleReviews} />
        </div>
      </section>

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

      {hospitals.length > 0 && (
        <section className="band fl-care">
          <div className="wrap">
            <h2>Hospitals and care homes near {t.name}</h2>
            <p className="section-lead">We come to the room for powers of attorney, medical forms, wills and more. The patient needs ID and has to understand what they are signing.</p>
            <div className={`fl-visits-grid${care.length ? "" : " is-one"}`}>
              <VisitList title={inTown ? `Hospitals in and near ${t.name}` : "Closest hospitals we visit"} items={hospitals} more={["/hospital-notary-austin", "All hospitals we visit"]} />
              <VisitList title="Assisted living, nursing and rehab" items={care} more={["/assisted-living-notary-austin", "All care homes we visit"]} />
            </div>
            <p className="fl-pnote">Somewhere else? We go to other hospitals, assisted living, memory care and rehab too. <a href={SITE.bookMobile}>Book a bedside visit</a></p>
            <p className="small muted">We are an independent notary and are not affiliated with these places.</p>
          </div>
        </section>
      )}

      <Guarantee tone="tone-mist" />

      <section className="band">
        <div className="wrap fl-ready">
          <Photo image={at("poa", i + 1)} ratio={0.75} />
          <div>
            <h2>What to have ready</h2>
            <ol className="fl-steps">
              <li><strong>A current photo ID for everyone signing.</strong> The name should match the document.</li>
              <li><strong>Your papers, filled in but not signed.</strong> We have to watch you sign.</li>
              <li><strong>Witnesses, if your document needs them.</strong> Or ask us to bring them.</li>
            </ol>
            <div className="fl-local"><strong>Good to know in {t.name}</strong><p>{t.tip}</p></div>
          </div>
        </div>
      </section>

      <Faq items={faqs} title={`${t.name} notary questions`} />

      <section className="band tone-mist">
        <div className="wrap">
          <h2>Near {t.name}</h2>
          <div className="chips fl-near-row">
            {near.map((n) => <Link className="chip" key={n.slug} href={`/${n.slug}`}>{n.name}</Link>)}
            <Link className="chip chip-strong" href="/service-areas">All service areas</Link>
          </div>
          <div className="fl-who fl-who-wide">
            <p><strong>Who is behind this page?</strong> {SITE.name}. {SITE.commissionText} <Link href="/about">About us</Link></p>
            <p><strong>Read more:</strong> <Link href="/guides/what-id-do-i-need-for-a-notary-in-texas">which IDs Texas accepts</Link> and our other <Link href="/guides">Texas notary guides</Link>. This is general information, not legal advice. Updated December 2026.</p>
          </div>
        </div>
      </section>
      <CtaBand title={`Need a notary in ${t.name}?`} />
    </div>
  );
}
