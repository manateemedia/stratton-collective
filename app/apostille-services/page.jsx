import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/600.css";
import "@fontsource/hanken-grotesk/700.css";
import "./apostille.css";
import Link from "next/link";
import { Faq, Breadcrumbs, JsonLd } from "@/components/ui";
import ApxSeal from "@/components/ApxSeal";
import { img } from "@/lib/images";
import { SITE } from "@/lib/site";
import { HOME, PLANS, PRICE_RANGE, STEPS, HUB_FAQS, APOSTILLE_GUIDES } from "@/lib/apostille";

// Apostille services hub. Same file on every site; lib/apostille.js holds the content, apostille.css the look.
export const metadata = {
  title: { absolute: `Apostille Services | ${HOME.state}, All 50 States, FBI and Embassy Legalization | ${SITE.name}` },
  description: `Apostille services for birth and marriage certificates, diplomas, FBI background checks, powers of attorney and business documents. All 50 states, federal and embassy legalization. ${PRICE_RANGE}. Free quote.`,
  alternates: { canonical: "/apostille-services" },
};

// The ten numbered fields every apostille carries (model certificate, 1961 Hague Convention).
const FIELDS = [
  ["Country", "United States of America"],
  ["has been signed by", "Notary public or registrar"],
  ["acting in the capacity of", "Public official"],
  ["bears the seal/stamp of", "The issuing office"],
  ["at", HOME.state === "Texas" ? "Austin, Texas" : "Tallahassee, Florida"],
  ["the", "Date issued"],
  ["by", "Secretary of State"],
  ["No.", "Certificate number"],
  ["Seal/stamp", ""],
  ["Signature", ""],
];

export default function Page() {
  return (
    <div className="apx">
      <Breadcrumbs items={[{ name: "Apostille services", path: "/apostille-services" }]} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", name: "Apostille services", serviceType: "Apostille and document legalization",
        provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "Country", name: "United States" },
        offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: "250", highPrice: "1200" },
      }} />

      <section className="apx-hero">
        <div className="wrap apx-hero-grid">
          <div>
            <h1>Your documents, accepted abroad.</h1>
            <p className="apx-hero-lead">We get birth certificates, diplomas, FBI background checks, powers of attorney and business records apostilled or legalized for use in another country. Documents from all 50 states, federal records and embassy legalization, handled start to finish.</p>
            <div className="apx-hero-ctas">
              <Link className="apx-btn apx-btn-ink" href="/apostille-quote">Get a free quote</Link>
              <a className="apx-btn apx-btn-line" href={SITE.phoneHref}>Call {SITE.phone}</a>
            </div>
            <ul className="apx-hero-facts">
              <li>Flat price before we start</li>
              <li>Most orders {PRICE_RANGE}</li>
              <li>Quotes usually the same business day</li>
            </ul>
          </div>
          <figure className="apx-cert" aria-label="What an apostille certificate looks like">
            <div className="apx-cert-inner">
              <div className="apx-cert-pattern apx-guilloche" />
              <p className="apx-cert-title">APOSTILLE</p>
              <p className="apx-cert-sub">(Convention de La Haye du 5 octobre 1961)</p>
              <ol>
                {FIELDS.slice(0, 4).map(([k, v]) => <li key={k}><span>{k}</span><i>{v}</i></li>)}
              </ol>
              <p className="apx-cert-certified">Certified</p>
              <ol style={{ counterReset: "f 4" }}>
                {FIELDS.slice(4).map(([k, v]) => <li key={k}><span>{k}</span><i>{v}</i></li>)}
              </ol>
              <ApxSeal />
            </div>
          </figure>
        </div>
      </section>

      <section className="apx-section apx-section-white">
        <div className="wrap">
          <div className="apx-head">
            <h2>How an order works</h2>
            <p>You send us the details. We tell you exactly what your country needs, then take care of every office in between.</p>
          </div>
          <ol className="apx-process">
            {STEPS.map(([t, d], i) => (
              <li key={t}><span className="apx-node">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="apx-section" id="pricing">
        <div className="wrap">
          <div className="apx-head">
            <h2>Pricing</h2>
            <p>Starting prices for one document. Your quote is a flat total, with government fees included, before anything is sent.</p>
          </div>
          <div className="apx-plans">
            {PLANS.map((p) => (
              <article key={p.name} className={`apx-plan${p.featured ? " is-featured" : ""}`}>
                {p.badge && <span className="apx-plan-badge">{p.badge}</span>}
                <h3 className="apx-plan-name">{p.name}</h3>
                <p className="apx-plan-desc">{p.desc}</p>
                <p className="apx-plan-price"><small>from</small><b>${p.price}</b><span>{p.unit}</span></p>
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <Link className={`apx-btn ${p.featured ? "apx-btn-gold" : "apx-btn-line"}`} href="/apostille-quote">Get a quote</Link>
              </article>
            ))}
          </div>
          <div className="apx-plans-foot">
            <p><b>Family and business orders</b>Several documents, several states or a citizenship file. Quoted by the document, up to $1,200 or more.</p>
            <Link className="apx-btn apx-btn-ink" href="/apostille-quote">Quote my order</Link>
          </div>
          <p className="apx-fees">Government fees we pay for you: {HOME.state} charges {HOME.fee}; the U.S. Department of State charges $20 per document. Notarization, certified copies and international shipping are added to your quote only when you need them.</p>
        </div>
      </section>

      <section className="apx-section apx-section-white">
        <div className="wrap apx-two">
          <div>
            <div className="apx-head">
              <h2>What we apostille</h2>
              <p>If a U.S. office issued it, or a notary notarized it, we can get it ready for use abroad.</p>
            </div>
            <ul className="apx-doclist">
              {["Birth certificates", "Marriage certificates", "Divorce decrees", "Death certificates", "Diplomas", "Transcripts", "FBI background checks", "State background checks", "Powers of attorney", "Affidavits", "Business records", "Court documents", "Adoption files", "Translations"].map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>
          <div>
            <div className="apx-head">
              <h2>Which office it goes to</h2>
              <p>Most rejections happen because a document went to the wrong office. We route it correctly the first time.</p>
            </div>
            <div className="apx-routes">
              <div className="apx-route"><b>{HOME.state} documents</b><span>{HOME.office}</span><em>{HOME.feeShort}</em></div>
              <div className="apx-route"><b>Documents from other states</b><span>That state's Secretary of State. We handle all 50 and D.C.</span><em>Varies</em></div>
              <div className="apx-route"><b>Federal documents</b><span>U.S. Department of State, Office of Authentications</span><em>$20</em></div>
              <div className="apx-route"><b>Non-Convention countries</b><span>State or federal step, then the country's embassy</span><em>Embassy fee</em></div>
            </div>
          </div>
        </div>
      </section>

      <section className="apx-section">
        <div className="wrap">
          <div className="apx-head">
            <h2>Apostille guides</h2>
            <p>Straight answers on what each document needs, what it costs and how long it takes.</p>
          </div>
          <div className="apx-index">
            {APOSTILLE_GUIDES.map((g) => (
              <Link key={g.slug} href={`/apostille-services/${g.slug}`}>
                <img src={img(g.image, 200, 200)} alt="" loading="lazy" width="84" height="84" />
                <div><b>{g.title}</b><span>{g.description}</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="apx-section apx-section-white">
        <div className="wrap">
          <Faq items={HUB_FAQS} title="Questions about apostilles" />
        </div>
      </section>

      <section className="apx-close">
        <div className="apx-close-pattern apx-guilloche" />
        <div className="wrap apx-close-in">
          <div>
            <h2>Tell us where your documents are going.</h2>
            <p>Answer a few questions and we'll reply with a flat price and a timeline, usually the same business day.</p>
            <p className="apx-disclaimer">We are not attorneys and don't give legal advice about which documents you need. The receiving country decides what it accepts.</p>
          </div>
          <div className="apx-hero-ctas" style={{ margin: 0 }}>
            <Link className="apx-btn apx-btn-gold" href="/apostille-quote">Get a free quote</Link>
            <a className="apx-btn apx-btn-line" href={SITE.smsHref}>Text us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
