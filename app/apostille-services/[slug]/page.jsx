import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/600.css";
import "@fontsource/hanken-grotesk/700.css";
import "../apostille.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq, Breadcrumbs, JsonLd } from "@/components/ui";
import ApxSeal from "@/components/ApxSeal";
import { APOSTILLE_GUIDES, apostilleGuideBySlug, PRICE_RANGE } from "@/lib/apostille";
import { SITE } from "@/lib/site";
import { img } from "@/lib/images";

const DATE = "2026-12-03";
export const dynamicParams = false;
export function generateStaticParams() { return APOSTILLE_GUIDES.map((g) => ({ slug: g.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = apostilleGuideBySlug(slug);
  if (!g) return {};
  return {
    title: { absolute: `${g.title} | ${SITE.name}` },
    description: g.description,
    alternates: { canonical: `/apostille-services/${g.slug}` },
    openGraph: { type: "article", title: g.title, description: g.description, images: [img(g.image, 1200, 630)] },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const g = apostilleGuideBySlug(slug);
  if (!g) notFound();
  const others = APOSTILLE_GUIDES.filter((x) => x.slug !== g.slug).slice(0, 7);
  return (
    <div className="apx">
      <Breadcrumbs items={[{ name: "Apostille services", path: "/apostille-services" }, { name: g.title, path: `/apostille-services/${g.slug}` }]} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description,
        image: img(g.image, 1200, 630), datePublished: DATE, dateModified: DATE,
        author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        publisher: { "@id": `${SITE.url}/#business` }, mainEntityOfPage: `${SITE.url}/apostille-services/${g.slug}`,
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />

      <header className="apx-ghead">
        <div className="wrap apx-ghead-grid">
          <div>
            <p className="apx-ghead-kicker">Apostille guide</p>
            <h1>{g.title}</h1>
            <p className="apx-dek">{g.description}</p>
          </div>
          <div className="apx-ghead-photo"><img src={img(g.image, 800, 600)} alt={g.image.alt} width="800" height="600" /></div>
        </div>
      </header>

      <div className="wrap">
        {g.glance && (
          <div className="apx-stub" aria-label="Key facts">
            {g.glance.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
          </div>
        )}
      </div>

      <article className="apx-article">
        <div className="wrap apx-article-grid">
          <div className="apx-body">
            {g.sections.map((s, idx) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p?.map((p, i) => <p key={i}>{p}</p>)}
                {s.ul && <ul className="apx-ul">{s.ul.map((li) => <li key={li}>{li}</li>)}</ul>}
                {idx === 0 && g.steps && (
                  <ol className="apx-steps" aria-label="Steps">
                    {g.steps.map(([t, d], n) => (
                      <li key={t}><span className="apx-node">{n + 1}</span><div><b>{t}</b><small>{d}</small></div></li>
                    ))}
                  </ol>
                )}
                {idx === 1 && g.table && (
                  <div className="apx-tablewrap">
                    <table className="apx-table">
                      <thead><tr>{g.table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
                      <tbody>{g.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
                    </table>
                  </div>
                )}
                {idx === 1 && (
                  <div className="apx-break">
                    <ApxSeal className="apx-break-seal" />
                    <div><b>Rather have us handle it?</b><span>Flat-price quote, usually the same business day. Most orders {PRICE_RANGE}.</span></div>
                    <Link className="apx-btn apx-btn-gold" href="/apostille-quote">Get a quote</Link>
                  </div>
                )}
              </section>
            ))}
            {g.checklist && (
              <div className="apx-ready">
                <h3>What to have ready</h3>
                <ul>{g.checklist.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            )}
            {g.tip && <div className="apx-note"><b>Worth knowing</b><p>{g.tip}</p></div>}
            {g.warn && <div className="apx-note is-warn"><b>Avoid this mistake</b><p>{g.warn}</p></div>}
            <p className="apx-legal">General information, not legal advice. Government fees, processing times and country rules change, so confirm with the office receiving your document. Updated December 2026.</p>
          </div>
          <aside className="apx-aside">
            <div className="apx-aside-card">
              <h3>Need this apostilled?</h3>
              <p>All 50 states, federal documents and embassy legalization. Flat price before we start.</p>
              <Link className="apx-btn apx-btn-ink" href="/apostille-quote">Get a free quote</Link>
              <a className="apx-btn apx-btn-line" href={SITE.phoneHref}>Call {SITE.phone}</a>
            </div>
            <div className="apx-aside-card">
              <p className="apx-aside-h">Other guides</p>
              <ul className="apx-aside-list">
                {others.map((o) => <li key={o.slug}><Link href={`/apostille-services/${o.slug}`}>{o.title}</Link></li>)}
                <li><Link href="/apostille-services">Apostille services and pricing</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </article>

      <section className="apx-section apx-section-white">
        <div className="wrap"><Faq items={g.faqs} title="Common questions" /></div>
      </section>

      <section className="apx-close">
        <div className="apx-close-pattern apx-guilloche" />
        <div className="wrap apx-close-in">
          <div>
            <h2>Send it right the first time.</h2>
            <p>Tell us the document, the state it came from and where it's going. We reply with a flat price and timeline.</p>
          </div>
          <div className="apx-hero-ctas" style={{ margin: 0 }}>
            <Link className="apx-btn apx-btn-gold" href="/apostille-quote">Get a free quote</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
