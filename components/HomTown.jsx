import Link from "next/link";
import "@/app/city.css";
import { Faq, CtaBand, Breadcrumbs, JsonLd, Photo } from "@/components/ui";
import { BedsideChecks, HeroCard, HeroFacts, PriceTiers } from "@/components/Tiers";
import { Guarantee, GUARANTEE } from "@/components/Offer";
import ReviewCarousel from "@/components/ReviewCarousel";
import { TownPhoto, TownCredit } from "@/components/TownPhoto";
import { SITE, PRICING, REVIEWS } from "@/lib/site";
import { IMG } from "@/lib/images";
import { TOWNS } from "@/lib/towns";
import { milesBetween, townsNear } from "@/lib/geo";
import { HOSPITALS } from "@/lib/places";
import { CARE_FACILITIES } from "@/lib/carehomes";

// Town page for The Homosassa Notary. Same layout as the Florida and Texas city pages (approved Dec 23, 2026),
// with local text per town from lib/towns.js. No jail focus and no distances on town pages.
const SETS = {
  poa: [IMG.twoWomenSigning, IMG.manSigning, IMG.signingTable],
  deed: [IMG.houseKeys, IMG.houseModel, IMG.houseBlueprint, IMG.mortgageDocs].filter(Boolean),
  will: [IMG.lastWill, IMG.seniorCouple, IMG.coupleCouch, IMG.fountainPen].filter(Boolean),
  close: [IMG.handshakeDocs, IMG.businessDoc].filter(Boolean),
};
const at = (set, i) => SETS[set][i % SETS[set].length];
const SEAT = { "Citrus County": "Inverness", "Hernando County": "Brooksville", "Marion County": "Ocala", "Levy County": "Bronson" };

const cityOf = (f) => f.city || (f.address.match(/, ([^,]+), FL/) || [])[1];
const closest = (list, name, max) => list.map((f) => [milesBetween(name, cityOf(f)), f]).filter(([m]) => m <= max).sort((a, b) => a[0] - b[0]).slice(0, 5).map(([, f]) => f);

function VisitList({ title, items, more }) {
  return (
    <div className="fl-visit">
      <h3>{title}</h3>
      <ul>{items.map((h) => <li key={h.slug}><Link href={`/${h.slug}`}><strong>{h.name}</strong><span>{h.address}</span></Link></li>)}</ul>
      <Link className="fl-visit-all" href={more[0]}>{more[1]}</Link>
    </div>
  );
}

export function HomTown({ t }) {
  const i = TOWNS.indexOf(t);
  const price = (n) => PRICING.find((p) => p.name === n).price;
  const hospitals = closest(HOSPITALS, t.name, 45);
  const care = closest(CARE_FACILITIES, t.name, 35);
  const inTown = hospitals.some((h) => cityOf(h) === t.name);
  const seat = SEAT[t.county];
  const docs = [
    [at("poa", i), "Powers of attorney", "Power of attorney"],
    [IMG.carDealer, "Car and boat titles", "Vehicle title"],
    [at("deed", i), "Deeds", "Deed"],
    [at("will", i), "Wills and estate papers", "Will or trust"],
    [IMG.passport, "Child travel consent", "Child travel consent"],
    [at("close", i), "Closings and loan papers", "Closing or loan papers"],
    [IMG.penOnPaper, "Affidavits", "Affidavit"],
    [IMG.holdingHands, "Health care surrogate", "Health care surrogate"],
  ];
  const faqs = [
    [`Can you come to ${t.name} today?`, `Yes, same day services are available. A same day visit is ${price("Same day")}. If you need someone within the hour it is ${price("Emergency")}; please call so we can confirm a notary is free. We work 7 days a week, 6am to 10pm.`],
    ["Why not just go to my bank?", "If your bank will do it and you can get there, that can be the cheapest way. We are for the times that does not work: evenings and weekends, someone who cannot leave home, papers a bank will not notarize, or when you need two witnesses."],
    ["My ID is expired, or my name changed. Is that a problem?", "Tell us before we drive over. Florida can accept an expired ID if it was issued in the past five years and still looks like you. If your ID and your document show different names, let us know when you book. There are other ways to prove who you are."],
    ["Do I need witnesses?", "Powers of attorney, deeds and wills need two witnesses in Florida. Use two adults you trust who are not named in the document, or we can bring them for $40 each."],
    ["Can one of us sign somewhere else?", `Yes. One person can sign with us in ${t.name} and another can usually sign online by live video from a different city or state. Tell us when you book.`],
    [`Do you visit hospitals and care homes near ${t.name}?`, `Yes, we come to the room${hospitals.length ? `, including at ${hospitals.slice(0, 2).map((h) => h.name).join(" and ")}` : ""}. The patient needs photo ID and has to be awake and understand what they are signing. We are not affiliated with any hospital or care home.`],
    [`Where in ${t.name} do you go?`, `Anywhere in the area, including ${t.areas.join(", ")}. Your home, office, a coffee shop or a parking lot all work.`],
    [`Where are deeds from ${t.name} recorded?`, `With the clerk in the county where the property sits. For most of ${t.name} that is ${t.county}${seat === t.name ? `, and ${t.name} is the county seat` : `, where the county seat is ${seat}`}. We notarize the signatures. Recording is a separate step.`],
    GUARANTEE.faq,
  ];
  return (
    <div className="fl-page">
      <Breadcrumbs items={[{ name: "Service Areas", path: "/service-areas" }, { name: `${t.name}, FL`, path: `/${t.slug}` }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", serviceType: "Mobile notary", name: `Mobile notary in ${t.name}, FL`, provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "Place", name: `${t.name}, FL`, containedInPlace: { "@type": "AdministrativeArea", name: `${t.county}, Florida` } } }} />

      <section className="fl-hero">
        <TownPhoto slug={t.slug} ratio={0.6} sizes="(max-width: 960px) 100vw, 64vw" priority className="fl-hero-img" />
        <div className="fl-hero-shade" />
        <div className="wrap fl-hero-inner">
          <HeroCard title={`Mobile notary in ${t.name}, Florida`} lead={t.intro} />
        </div>
      </section>
      <HeroFacts proof={["Florida commissioned", "Bonded and insured"]} />

      <section className="band" id="pricing">
        <div className="wrap">
          <h2>How soon do you need us?</h2>
          <PriceTiers />
        </div>
      </section>

      <section className="band tone-mist" id="reviews">
        <div className="wrap">
          <h2>Real people, real reviews</h2>
          <div className="fl-team">
            <span className="fl-faces">
              {SITE.chatTeam.map((p) => <img key={p} src={`/team/${p}-sm.jpg?v=2`} alt={`${SITE.name} team member`} width="64" height="64" loading="lazy" />)}
            </span>
            <p>Our team is led by Tara Lindberg, who lives right here in Homosassa. <Link href="/about">Meet Tara</Link></p>
          </div>
          <ReviewCarousel reviews={REVIEWS} googleUrl={SITE.googleReviews} />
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

      <section className="band fl-care">
        <div className="wrap">
          <h2>Hospitals and care homes near {t.name}</h2>
          <p className="section-lead">We come to the room for powers of attorney, health care forms, wills and more. The patient needs ID and has to understand what they are signing.</p>
          <div className="fl-visits-grid">
            <VisitList title={inTown ? `Hospitals in and near ${t.name}` : "Closest hospitals we visit"} items={hospitals} more={["/hospital-notary-homosassa", "All hospitals we visit"]} />
            {care.length ? <VisitList title="Assisted living, nursing and rehab" items={care} more={["/assisted-living-notary-homosassa", "All care homes we visit"]} /> : <BedsideChecks />}
          </div>
          <p className="fl-pnote">Somewhere else? We go to other hospitals, assisted living, memory care and rehab too. <a href={SITE.bookMobile}>Book a bedside visit</a></p>
          <p className="small muted">We are an independent notary and are not affiliated with these places.</p>
        </div>
      </section>

      <Guarantee tone="tone-mist" />

      <section className="band">
        <div className="wrap fl-ready">
          <Photo image={at("poa", i + 1)} ratio={0.75} />
          <div>
            <h2>What to have ready</h2>
            <ol className="fl-steps">
              <li><strong>A photo ID for everyone signing.</strong> The name should match the document.</li>
              <li><strong>Your papers, filled in but not signed.</strong> We have to watch you sign.</li>
              <li><strong>Two witnesses, if your document needs them.</strong> Or ask us to bring them.</li>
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
            {townsNear(t.name, 7).map((n) => <Link className="chip" key={n.slug} href={`/${n.slug}`}>{n.name}</Link>)}
            <Link className="chip chip-strong" href="/service-areas">All service areas</Link>
          </div>
          <div className="fl-who fl-who-wide">
            <p><strong>Who is behind this page?</strong> {SITE.name}. {SITE.commissionText} <Link href="/about">About us</Link></p>
            <p><strong>Read more:</strong> <Link href="/guides/what-id-do-i-need-for-a-notary-in-florida">which IDs Florida accepts</Link> and our other <Link href="/guides">Florida notary guides</Link>. This is general information, not legal advice. Updated December 2026.</p>
          </div>
          <TownCredit slug={t.slug} />
        </div>
      </section>
      <CtaBand title={`Need a notary in ${t.name}?`} />
    </div>
  );
}
