import Link from "next/link";
import "@/app/florida.css";
import { Reviews, Faq, CtaBand, Breadcrumbs, JsonLd, DocTiles, Pricing, Photo, Split, Steps } from "@/components/ui";
import { IMG } from "@/lib/images";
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
  care: [IMG.holdingHands, IMG.hospitalRoom, IMG.laughingTogether, IMG.walkerAssist],
};
const pick = (set, slug, shift = 0) => PICS[set][([...slug].reduce((n, ch) => n + ch.charCodeAt(0), 0) + shift) % PICS[set].length];

function MainDocs({ c }) {
  const docs = [
    [pick("poa", c.slug), "Powers of attorney", "/power-of-attorney-in-florida", "For a parent, a closing or time away. We can bring the two witnesses."],
    [IMG.carDealer, "Car titles and VIN checks", "/vin-verification-vehicle-title-notary", "Selling a car, or bringing one in from another state."],
    [pick("deed", c.slug), "Deeds", "/quit-claim-deed-notary", `Signed with two witnesses, then recorded with ${c.county} County.`],
    [pick("will", c.slug), "Wills and trusts", "/will-and-estate-notary", "Sign at your own kitchen table, with witnesses if you need them."],
    [IMG.passport, "Child travel consent", "/travel-consent-letter-notary", "For trips with one parent, grandparents or a school group."],
    [pick("close", c.slug), "Closings and loan papers", "/real-estate", "Buying, selling or refinancing. We go through the full package with you."],
    [IMG.penOnPaper, "Affidavits and sworn statements", "/affidavit-notary", "Residency, name, support, school, work and court forms."],
    [IMG.reviewingDocs, "Divorce and family papers", "/divorce-documents-notary", "Private and at a time that works. Each person can sign separately."],
  ];
  return (
    <section className="band">
      <div className="wrap">
        <h2>What do you need notarized in {c.name}?</h2>
        <p className="muted section-lead">These are some of the most common ones. Tap yours to see what to have ready.</p>
        <div className="fl-docs">
          {docs.map(([image, h, href, text]) => (
            <Link className="fl-doc" key={h} href={href}>
              <Photo image={image} ratio={0.62} sizes="(max-width: 900px) 50vw, 25vw" />
              <span className="fl-doc-copy">
                <strong>{h}</strong>
                <span>{text}</span>
              </span>
            </Link>
          ))}
        </div>
        <p className="fl-more">We also do <Link href="/healthcare-documents-notary">health care forms</Link>, <Link href="/apostille">apostilles</Link>, business contracts, permission forms and most other papers with a notary block. Not sure? Text us a photo at <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
        <p className="muted small">We notarize documents. We do not give legal advice or choose documents for you.</p>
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

export function FlCityPage({ c }) {
  const county = countyByName(c.county);
  const zips = FL_ZIPS[c.slug] || [];
  const isSeat = county.seat === c.name;
  const near = nearbyCities(c, 8);
  const hospNames = c.hospitals.slice(0, 3).map((h) => h.name);
  const faqs = [
    [`Do you really come to ${c.name}?`, `Yes. Stratton Collective sends a commissioned Florida mobile notary to homes, offices, hospitals and nursing homes in ${c.name} and across ${c.county} County. Book online, or call or text ${SITE.phone} and we confirm a time.`],
    hospNames.length
      ? [`Can you notarize at a hospital ${c.hospFar ? "near" : "in or near"} ${c.name}?`, `Yes. We do bedside visits at hospitals ${c.hospFar ? "serving" : "in and near"} ${c.name}, including ${hospNames.join(", ")}. Bring the patient's photo ID, and tell us if you need witnesses; we can bring them.`]
      : [`Can you notarize at a hospital near ${c.name}?`, `Yes. We do bedside visits at hospitals across ${c.county} County. Bring the patient's photo ID, and tell us if you need witnesses; we can bring them.`],
    [`Do I need witnesses for a power of attorney or a deed?`, `Yes. In Florida, a power of attorney needs two witnesses and a notary. A deed needs two witnesses too, and a notary so the county will record it. If you don't have witnesses, we can bring them for a fee.`],
    [`Where are deeds from ${c.name} recorded?`, `Deeds, mortgages and other real estate documents for property in ${c.name} are recorded in ${c.county} County's official records (county seat: ${county.seat}). We notarize the signatures; recording is a separate step done with the county.`],
    [`Is there a weekend or evening notary in ${c.name}?`, `Yes. We work 7 days a week, 6am to 10pm. Same-day visits depend on the schedule, so call or text for the fastest answer.`],
    [`Can I get it done online instead?`, `Yes. Florida online notarization by live video works from anywhere in ${c.name} or out of state, 7 days a week. Most documents can be signed online.`],
  ];
  return (
    <div className="fl-page">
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

      <MainDocs c={c} />

      {c.local && (
        <Split image={pick("close", c.slug, 1)} title={`Before you sign in ${c.name}`} tone="tone-mist">
          <p className="fl-tiptext">{c.local}</p>
        </Split>
      )}

      <section className="band">
        <div className="wrap">
          <h2>How your visit works</h2>
          <Steps items={[
            ["Tell us what you have", "Book online, call or text. A photo of the document helps us tell you what to have ready."],
            [`We come to you in ${c.name}`, "Your home, office, a coffee shop or a bedside. Keep the papers unsigned until we arrive."],
            ["Sign and you're done", "We check ID, watch you sign and notarize. You keep the finished originals."],
          ]} />
        </div>
      </section>

      <section className="band tone-mist">
        <div className="wrap fl-grid">
          <div>
            <h2>We come to you, all over {c.name}</h2>
            <p className="muted">Pick the spot that's easiest. Areas we cover include:</p>
            <div className="chips fl-chips">
              {c.areas.map((a) => <span className="chip" key={a}>{a}</span>)}
            </div>
            <p className="fl-spots"><strong>Nearby landmarks:</strong> {c.spots.join(", ")}.</p>
            <Ledger
              rows={[
                ["Deeds are recorded in", <Link key="c" href={`/${county.slug}`}>{c.county} County</Link>],
                ["County seat", isSeat ? `${c.name} is the county seat` : c.seatMiles ? `${county.seat}, about ${c.seatMiles} miles away in a straight line` : county.seat],
                ...(zips.length ? [[`${c.name} mailing ZIPs`, zips.length > 14 ? `${zips.slice(0, 14).join(", ")} and more` : zips.join(", ")]] : []),
              ]}
            />
          </div>
          <figure className="fl-mapfig">
            <LocalMap c={c} />
            <figcaption>{c.name} is in {c.county} County, shown in blue.</figcaption>
          </figure>
        </div>
      </section>

      <RecentVisits slug={c.slug} name={c.name} />

      {(c.hospitals.length > 0 || c.nursing.length > 0) && (
        <Split image={pick("care", c.slug)} title="Signing for a parent or a patient" flip>
          <p>When someone can't get out, we come to the room. Bring the patient's photo ID. The patient has to be awake and understand what they are signing. We can bring two witnesses.</p>
          {c.hospitals.length > 0 && <Places title={c.hospFar ? `Hospitals closest to ${c.name}` : `Hospitals in and near ${c.name}`} items={c.hospitals.slice(0, 3)} kind="h" />}
          {c.nursing.length > 0 && <Places title="Nursing homes and rehab" items={c.nursing.slice(0, 3)} kind="n" />}
          <p className="small muted fl-src">Names and addresses come from Medicare's public lists. We are not affiliated with these facilities.</p>
        </Split>
      )}

      <Pricing tone="tone-mist" title={`Mobile notary pricing in ${c.name}`} />
      <Reviews count={3} />
      <Split image={IMG.videoCall} title="Not everyone in the same place?" tone="tone-mist">
        <p>One person can sign with us in {c.name} while another signs online by live video from a different city or state. Most documents can be signed online, 7 days a week.</p>
        <p><a className="btn btn-line" href={SITE.bookOnline}>Notarize online</a></p>
      </Split>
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
