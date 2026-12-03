import Link from "next/link";
import { Hero, Split, Steps, Faq, Breadcrumbs, JsonLd, Photo } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import { HOME, PRICES, PRICE_RANGE, STEPS, HUB_FAQS, APOSTILLE_GUIDES } from "@/lib/apostille";

// Apostille services hub. Same file on every site; lib/apostille.js holds the content.
export const metadata = {
  title: { absolute: `Apostille Services | ${HOME.state}, All 50 States, FBI and Embassy Legalization | ${SITE.name}` },
  description: `Apostille services for birth and marriage certificates, diplomas, FBI background checks, powers of attorney and business documents. All 50 states, federal and embassy legalization. ${PRICE_RANGE}. Free quote.`,
  alternates: { canonical: "/apostille-services" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Apostille services", path: "/apostille-services" }]} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", name: "Apostille services", serviceType: "Apostille and document legalization",
        provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "Country", name: "United States" },
        offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: "250", highPrice: "1200" },
      }} />
      <Hero
        kicker="Apostille services"
        title="Apostilles done right the first time"
        lead={`Birth certificates, diplomas, FBI background checks, powers of attorney and business documents, apostilled for use abroad. We handle all 50 states, federal documents and embassy legalization, from ${PRICE_RANGE}.`}
        image={IMG.passportStamps}
        showBook={false}
      >
        <div className="cta-row" style={{ marginTop: 8 }}>
          <Link className="btn btn-ink" href="/apostille-quote">Get a free quote</Link>
          <a className="btn btn-line" href={SITE.phoneHref}>Call {SITE.phone}</a>
        </div>
      </Hero>

      <section className="band">
        <div className="wrap">
          <h2>How it works</h2>
          <Steps items={STEPS} />
        </div>
      </section>

      <section className="band tone-mist" id="pricing">
        <div className="wrap">
          <h2>Apostille pricing</h2>
          <p className="muted section-lead">Every quote is a flat price you see before we start. Most orders run {PRICE_RANGE}.</p>
          <div className="ap-prices">
            {PRICES.map(([name, price, note]) => (
              <div className="ap-price" key={name}>
                <p className="ap-price-name">{name}</p>
                <p className="ap-price-num">{price}</p>
                <p className="small muted">{note}</p>
              </div>
            ))}
          </div>
          <p className="small muted">Government fees vary by office. {HOME.state} charges {HOME.fee}; the U.S. Department of State charges $20 per document. Notarization, certified copies and international shipping are quoted when needed.</p>
          <div className="cta-row"><Link className="btn btn-ink" href="/apostille-quote">Request your quote</Link></div>
        </div>
      </section>

      <Split image={IMG.passport} title="Documents we apostille">
        <ul>
          <li>Birth, marriage and death certificates</li>
          <li>Divorce decrees and court records</li>
          <li>Diplomas and transcripts</li>
          <li>FBI and state background checks</li>
          <li>Powers of attorney, affidavits and consent letters</li>
          <li>Articles, certificates of good standing and corporate documents</li>
          <li>Adoption documents and translations</li>
        </ul>
      </Split>

      <Split image={IMG.sealedSignatures} title={`${HOME.state} and every other state`} flip tone="tone-mist">
        <p>{HOME.certificate} We prepare and submit {HOME.state} requests every week, and we handle documents from all 50 states, Washington, D.C., federal agencies and federal courts.</p>
        <p>Going to a country outside the Apostille Convention, like the United Arab Emirates or Qatar? We handle the full embassy legalization chain.</p>
      </Split>

      <section className="band">
        <div className="wrap">
          <h2>Apostille guides</h2>
          <div className="ent-cards">
            {APOSTILLE_GUIDES.map((g) => (
              <Link key={g.slug} href={`/apostille-services/${g.slug}`} className="ent-card">
                <span className="ent-card-photo"><Photo image={g.image} ratio={0.56} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" /></span>
                <span className="ent-card-name">{g.title}</span>
                <span className="ent-card-blurb">{g.description}</span>
                <span className="ent-card-go">Read the guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq items={HUB_FAQS} title="Apostille questions" />

      <section className="band tone-mist">
        <div className="wrap narrow">
          <h2>Get your apostille quote</h2>
          <p>Tell us about your documents, where they are going and when you need them. We reply with a flat price and timeline, usually the same business day.</p>
          <div className="cta-row">
            <Link className="btn btn-ink" href="/apostille-quote">Get a free quote</Link>
            <a className="btn btn-line" href={SITE.smsHref}>Text us</a>
          </div>
          <p className="disclaimer">We are not attorneys and do not give legal advice about which documents you need. The receiving country or office decides what it accepts.</p>
        </div>
      </section>
    </>
  );
}
