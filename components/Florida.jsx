import Link from "next/link";
import "@/app/florida.css";
import { Reviews, Faq, CtaBand, Breadcrumbs, JsonLd, DocTiles, Pricing } from "@/components/ui";
import { SITE } from "@/lib/site";
import { FL_CITIES, FL_COUNTIES, FL_REGIONS, FL_MAP, countyByName, citiesInCounty, nearbyCities, wikiSrc, wikiSrcSet } from "@/lib/florida";
import { TOWNS } from "@/lib/towns";
import { FL_ZIPS } from "@/lib/floridaZips";
import { FL_VISITS } from "@/lib/floridaVisits";

// Statewide city and county pages (Dec 2026). Data in lib/florida.js comes from:
// Medicare (CMS) hospital and nursing home lists, Wikipedia/Wikimedia Commons photos (credited on the page),
// the 2020 Census county figures, and local details written for each city.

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
              <strong>{p.name}</strong>
              <span className="muted small">{p.address}, {p.city}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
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

export function FlCityPage({ c }) {
  const county = countyByName(c.county);
  const zips = FL_ZIPS[c.slug] || [];
  const isSeat = county.seat === c.name;
  const near = nearbyCities(c, 8);
  const hospNames = c.hospitals.slice(0, 3).map((h) => h.name);
  const faqs = [
    [`Do you really come to ${c.name}?`, `Yes. Stratton Collective sends a commissioned Florida mobile notary to homes, offices, hospitals, nursing homes and jails in ${c.name} and across ${c.county} County. Book online, or call or text ${SITE.phone} and we confirm a time.`],
    hospNames.length
      ? [`Can you notarize at a hospital ${c.hospFar ? "near" : "in or near"} ${c.name}?`, `Yes. We do bedside visits at hospitals ${c.hospFar ? "serving" : "in and near"} ${c.name}, including ${hospNames.join(", ")}. Bring the patient's photo ID, and tell us if you need witnesses; we can bring them.`]
      : [`Can you notarize at a hospital near ${c.name}?`, `Yes. We do bedside visits at hospitals across ${c.county} County. Bring the patient's photo ID, and tell us if you need witnesses; we can bring them.`],
    [`Where are deeds from ${c.name} recorded?`, `Deeds, mortgages and other real estate documents for property in ${c.name} are recorded in ${c.county} County's official records (county seat: ${county.seat}). We notarize the signatures; recording is a separate step done with the county.`],
    [`Is there a weekend or evening notary in ${c.name}?`, `Yes. We work 7 days a week, 6am to 10pm. Same-day visits depend on the schedule, so call or text for the fastest answer.`],
    [`Can I get it done online instead?`, `Yes. Florida online notarization by live video works from anywhere in ${c.name} or out of state, 7 days a week. Most documents can be signed online.`],
  ];
  return (
    <>
      <Breadcrumbs items={[HUB, { name: `${c.county} County`, path: `/${county.slug}` }, { name: `${c.name}, FL`, path: `/${c.slug}` }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", serviceType: "Mobile notary", name: `Mobile notary in ${c.name}, FL`, provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "City", name: `${c.name}, FL`, containedInPlace: { "@type": "AdministrativeArea", name: `${c.county} County, Florida` } } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />

      <section className="fl-hero">
        <WikiPhoto photo={c.photo} alt={c.photo ? c.photo.alt : `${c.name}, Florida`} className="fl-hero-img" priority />
        <div className="fl-hero-shade" />
        <div className="wrap fl-hero-inner">
          <div className="fl-card">
            <p className="fl-kicker">Mobile notary · {c.county} County</p>
            <h1>Mobile notary in {c.name}, Florida</h1>
            <p className="fl-lead">{c.intro}</p>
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
            <h2>{c.name} at a glance</h2>
            <Ledger
              rows={[
                ["County", <Link key="c" href={`/${county.slug}`}>{c.county} County</Link>],
                ["County seat", isSeat ? `${c.name} is the county seat` : c.seatMiles ? `${county.seat}, about ${c.seatMiles} miles away in a straight line` : county.seat],
                ["Deeds recorded in", `${c.county} County official records`],
                ...(zips.length ? [[`${c.name} mailing ZIPs`, zips.length > 14 ? `${zips.slice(0, 14).join(", ")} and more` : zips.join(", ")]] : []),
                ["Hours", "7 days, 6am to 10pm"],
                ["In person", "Home, office, hospital, nursing home, jail"],
                ["Online", "Live video, anywhere"],
              ]}
            />
          </div>
          <figure className="fl-mapfig">
            <FloridaMap county={c.county} dot={c.xy} label={`Map of Florida showing ${c.name} in ${c.county} County`} />
            <figcaption>{c.name} in {c.county} County. Our team is based in Gainesville and covers all of Florida.</figcaption>
          </figure>
        </div>
      </section>

      <section className="band tone-mist">
        <div className="wrap">
          <h2>Where we meet you in {c.name}</h2>
          <p className="muted">We come to your door anywhere in town. Neighborhoods and areas we cover include:</p>
          <div className="chips fl-chips">
            {c.areas.map((a) => <span className="chip" key={a}>{a}</span>)}
          </div>
          <p className="fl-spots"><strong>Well-known places nearby:</strong> {c.spots.join(" · ")}. Pick a coffee shop, a parking lot or your office; wherever is easiest.</p>
        </div>
      </section>

      {c.local && (
        <section className="band">
          <div className="wrap fl-tip">
            <h2>Before you sign in {c.name}</h2>
            <p>{c.local}</p>
            <p className="muted small">General information, not legal advice. For questions about what a document means, ask an attorney.</p>
          </div>
        </section>
      )}
      <RecentVisits slug={c.slug} name={c.name} />

      <section className="band">
        <div className="wrap fl-two">
          <Places
            title={c.hospFar ? `Hospitals closest to ${c.name}` : `Hospitals in and near ${c.name}`}
            intro="Bedside notarizations for patients: powers of attorney, health care surrogates, living wills and affidavits. Witnesses available."
            items={c.hospitals}
            kind="h"
          />
          <Places
            title={`Nursing homes and rehab near ${c.name}`}
            intro="We visit residents in their rooms and can bring two witnesses for wills and health care documents."
            items={c.nursing}
            kind="n"
          />
        </div>
        <div className="wrap">
          <p className="small muted fl-src">Hospital and nursing home names and addresses are from Medicare's public provider lists. We are not affiliated with these facilities; call ahead so staff know you have a notary visiting.</p>
          <div className="fl-jail">
            <h3>Jail visits in {c.county} County</h3>
            <p>We notarize for people held in county jails and detention centers: powers of attorney, affidavits and bond paperwork. Jail visits are $175. Call first so we can check the facility's visiting rules and ID requirements.</p>
          </div>
        </div>
      </section>

      <DocTiles uf={false} title={`Documents we notarize in ${c.name}`} />
      <Pricing tone="tone-mist" title={`Mobile notary pricing in ${c.name}`} />
      <Reviews count={3} />
      <Faq items={faqs} title={`${c.name} notary questions`} />

      <section className="band tone-mist">
        <div className="wrap">
          <h2>Nearby cities we serve</h2>
          <div className="chips">
            {near.map((n) => <Link className="chip" key={n.slug} href={`/${n.slug}`}>{n.name}</Link>)}
            <Link className="chip chip-strong" href={`/${county.slug}`}>All of {c.county} County</Link>
            <Link className="chip chip-strong" href={HUB.path}>All of Florida</Link>
          </div>
          <Credit photo={c.photo} what={c.photo ? c.photo.alt : ""} />
        </div>
      </section>
      <CtaBand title={`Need a notary in ${c.name}?`} />
    </>
  );
}

export function FlCountyPage({ k }) {
  const cities = citiesInCounty(k.name);
  const local = TOWNS.filter((t) => t.county === `${k.name} County`);
  const otherTowns = k.towns.filter((t) => !cities.some((x) => x.name === t));
  const faqs = [
    [`Do you serve all of ${k.name} County?`, `Yes. We send mobile notaries to homes, offices, hospitals, nursing homes and jails anywhere in ${k.name} County, 7 days a week, 6am to 10pm. Online notarization by video works from anywhere.`],
    [`Where are documents recorded in ${k.name} County?`, `Deeds, mortgages and other real estate documents are recorded in ${k.name} County's official records. The county seat is ${k.seat}. We notarize the signatures; recording is done with the county afterward.`],
    [`Can you come to a hospital in ${k.name} County?`, k.hospitals.length ? `Yes. We do bedside visits at hospitals in the county, including ${k.hospitals.slice(0, 3).map((h) => h.name).join(", ")}.` : `Yes. We visit patients at hospitals and care facilities serving ${k.name} County.`],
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
                ["Hospitals in the county", String(k.hospitals.length)],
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
            <Places title={`Hospitals in ${k.name} County`} intro="Bedside notarizations with witnesses available." items={k.hospitals.slice(0, 8)} kind="h" />
            <div className="fl-jail">
              <h3>Jail visits in {k.name} County</h3>
              <p>We notarize for people held in the county jail: powers of attorney, affidavits and bond paperwork. Jail visits are $175. Call first so we can check visiting rules.</p>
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
            <p className="fl-lead">Stratton Collective is based in Gainesville, and our team of commissioned Florida notaries travels to homes, offices, hospitals, nursing homes and jails in all 67 counties. Online notarization by live video works from anywhere, 7 days a week.</p>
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
