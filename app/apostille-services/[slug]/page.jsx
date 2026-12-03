import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero, Faq, Breadcrumbs, JsonLd } from "@/components/ui";
import { APOSTILLE_GUIDES, apostilleGuideBySlug, HOME, PRICE_RANGE } from "@/lib/apostille";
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
  const others = APOSTILLE_GUIDES.filter((x) => x.slug !== g.slug).slice(0, 6);
  return (
    <>
      <Breadcrumbs items={[{ name: "Apostille services", path: "/apostille-services" }, { name: g.title, path: `/apostille-services/${g.slug}` }]} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description,
        image: img(g.image, 1200, 630), datePublished: DATE, dateModified: DATE,
        author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        publisher: { "@id": `${SITE.url}/#business` }, mainEntityOfPage: `${SITE.url}/apostille-services/${g.slug}`,
      }} />
      <Hero kicker="Apostille guide" title={g.title} lead={g.description} image={g.image} showBook={false} />
      <article className="band">
        <div className="wrap guide-layout">
          <div className="prose guide-body">
            <p className="byline">By {SITE.name} · Updated December 2026</p>
            {g.glance && (
              <div className="ap-glance" aria-label="At a glance">
                {g.glance.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
              </div>
            )}
            {g.sections.map((s, idx) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p?.map((p, i) => <p key={i}>{p}</p>)}
                {s.ul && <ul className="ap-list">{s.ul.map((li) => <li key={li}>{li}</li>)}</ul>}
                {idx === 0 && g.steps && (
                  <figure className="ap-flow">
                    <figcaption>How it works</figcaption>
                    <ol>
                      {g.steps.map(([t, d], n) => (
                        <li key={t}><span className="ap-flow-n">{n + 1}</span><b>{t}</b><small>{d}</small></li>
                      ))}
                    </ol>
                  </figure>
                )}
                {idx === 1 && g.table && (
                  <div className="ap-table-wrap">
                    <table className="ap-table">
                      <thead><tr>{g.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
                      <tbody>{g.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
                    </table>
                  </div>
                )}
                {idx === 1 && (
                  <div className="ap-inline-cta">
                    <div><b>Want us to handle it?</b><span>Flat-price quote, usually the same business day. Most orders {PRICE_RANGE}.</span></div>
                    <Link className="btn btn-call" href="/apostille-quote">Get a free quote</Link>
                  </div>
                )}
              </section>
            ))}
            {g.checklist && (
              <div className="ap-checklist">
                <p className="ap-box-h">What to have ready</p>
                <ul>{g.checklist.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            )}
            {g.tip && <aside className="ap-callout ap-tip"><b>Pro tip</b><p>{g.tip}</p></aside>}
            {g.warn && <aside className="ap-callout ap-warn"><b>Watch out</b><p>{g.warn}</p></aside>}
            <p className="note">This guide is general information, not legal advice. Government fees, processing times and country rules change, so confirm with the office receiving your document.</p>
          </div>
          <aside className="guide-aside">
            <div className="aside-box">
              <p className="aside-h">Need an apostille?</p>
              <p className="small">All 50 states, federal documents and embassy legalization. Most orders {PRICE_RANGE}.</p>
              <Link className="btn btn-call" href="/apostille-quote">Get a free quote</Link>
              <a className="btn btn-line" href={SITE.phoneHref}>Call or text {SITE.phone}</a>
            </div>
            <div className="aside-box">
              <p className="aside-h">More apostille guides</p>
              <ul className="aside-links">
                {others.map((o) => <li key={o.slug}><Link href={`/apostille-services/${o.slug}`}>{o.title}</Link></li>)}
                <li><Link href="/apostille-services">All apostille services</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </article>
      <Faq items={g.faqs} />
      <section className="band tone-mist">
        <div className="wrap narrow">
          <h2>Get a flat-price apostille quote</h2>
          <p>Tell us your documents, the destination country and the state they came from. {HOME.state} documents and every other state welcome.</p>
          <div className="cta-row"><Link className="btn btn-ink" href="/apostille-quote">Request a quote</Link></div>
        </div>
      </section>
    </>
  );
}
