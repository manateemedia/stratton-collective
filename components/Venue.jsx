import Link from "next/link";
import "@/app/venue.css";
import { Photo, Pricing, Reviews, Faq, CtaBand, Breadcrumbs, JsonLd, BookButtons } from "@/components/ui";
import { HOSPITALS } from "@/lib/places";
import { CARE_FACILITIES, KIND, VENUE } from "@/lib/carehomes";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import { FL_CITIES } from "@/lib/florida";

// Custom page for one care community or hospital (Dec 16, 2026).
// Pieces: a "visit slip" card in the hero, a live map, a navy step band, nearby hospitals.

const PHOTO_SETS = [
  [IMG.hospitalBuilding, IMG.holdingHands], [IMG.hospitalBuilding2, IMG.ivStand], [IMG.hospitalBuilding3, IMG.agedHands],
  [IMG.modernHospital, IMG.restingHand], [IMG.hospitalLobby, IMG.wheelchairRoom],
];

const Pin = () => <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>;
const Check = () => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M7.5 12.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

function Stamp() {
  const t = `WE COME TO YOU ✦ ${SITE.name.toUpperCase()} ✦ `;
  return (
    <svg className="vs-stamp" viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id="vsRing" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text fontSize={SITE.name.length > 19 ? 9.2 : 10.5} letterSpacing={SITE.name.length > 19 ? 1.1 : 1.6} fill="currentColor" fontWeight="700"><textPath href="#vsRing">{t}</textPath></text>
      <text x="60" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" letterSpacing="1">NOTARY</text>
      <text x="60" y="72" textAnchor="middle" fontSize="9" fill="currentColor" letterSpacing="1.5">ON SITE</text>
    </svg>
  );
}

function normalize(v) {
  const hospital = HOSPITALS.includes(v);
  if (hospital) {
    const i = HOSPITALS.indexOf(v);
    const set = PHOTO_SETS[i % PHOTO_SETS.length];
    const near = HOSPITALS.filter((h) => h.slug !== v.slug && h.city === v.city).slice(0, 3);
    return {
      hospital, kind: "hospital", label: "Hospital", hub: VENUE.hospitalHub, hubName: "Hospitals", who: "patient",
      name: v.name, short: v.short, address: v.address, formerly: null, area: v.area || v.city,
      blurb: v.intro, tips: v.notes, hero: v.image, side: v.side || set[1],
      local: VENUE.isLocal(v.address), near, others: HOSPITALS.filter((h) => h.slug !== v.slug), checkin: "Front desk, then the unit nurse",
    };
  }
  const k = KIND[v.kind];
  const local = VENUE.isLocal(v.address);
  return {
    hospital, kind: v.kind, label: k.label, hub: k.hub, hubName: k.hubName, who: k.resident,
    name: v.name, short: v.short, address: v.address, formerly: v.formerly, area: v.area,
    blurb: v.blurb, tips: null, hero: v.images[0], side: v.images[1], local,
    near: v.near.map((s) => HOSPITALS.find((h) => h.slug === s)).filter(Boolean),
    others: CARE_FACILITIES.filter((f) => f.slug !== v.slug && KIND[f.kind].hub === k.hub),
    checkin: v.kind === "hospice" ? "Front desk, then the nurse on duty" : "Front desk",
  };
}

function steps(d) {
  const room = d.hospital ? "the room number and unit" : "the resident's name and apartment or room";
  return [
    ["Tell us what you need", `Call, text or book online. Give us ${room}, what's being signed and who is signing.`],
    ["Get the papers ready", `Fill in the documents but leave them unsigned. Find the ${d.who}'s photo ID. Email us anything that needs printing.`],
    ["We check in", `We sign in at ${d.short}'s ${d.checkin.toLowerCase()} and follow their visitor rules. We bring witnesses if the document needs them.`],
    ["Signed and stamped", `We talk with the ${d.who} first, then everyone signs and we notarize. You keep every original.`],
  ];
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
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`${d.name}, ${d.address}`)}&output=embed`;
  const dirs = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${d.name}, ${d.address}`)}`;
  const slipNo = String((d.hospital ? HOSPITALS.indexOf(v) + 101 : CARE_FACILITIES.indexOf(v) + 201)).padStart(4, "0");
  const st = steps(d);
  const f = faqs(d);
  const cityPage = d.hospital && FL_CITIES.find((c) => c.name === v.city);
  return (
    <>
      <Breadcrumbs items={[{ name: "Places we go", path: "/places" }, { name: d.hubName, path: d.hub }, { name: d.short, path: `/${v.slug}` }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", serviceType: d.hospital ? "Hospital notary" : "Mobile notary for care communities", name: `Notary at ${d.name}`, provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "Place", name: d.name, address: d.address } }} />

      <section className="vh">
        <div className="wrap vh-grid">
          <div className="vh-copy">
            <p className="vh-kicker"><span className="vh-chip">{d.label}</span><span>{d.area}</span></p>
            <h1>Notary at {d.name}</h1>
            {d.formerly && <p className="vh-formerly">Formerly {d.formerly}</p>}
            <p className="vh-lead">{d.blurb}</p>
            <p className="vh-addr"><Pin /> {d.address}</p>
            <div className="vh-book"><BookButtons /><a className="call-link" href={SITE.phoneHref}>Call or text {SITE.phone}</a></div>
          </div>
          <div className="vh-media">
            <div className="vh-frame"><Photo image={d.hero} ratio={1.15} priority sizes="(max-width: 900px) 100vw, 44vw" /></div>
            <div className="vs">
              <Stamp />
              <p className="vs-top"><span>Visit slip</span><span>No. {slipNo}</span></p>
              <dl>
                <div><dt>Where</dt><dd>{d.short}</dd></div>
                <div><dt>Check in</dt><dd>{d.checkin}</dd></div>
                <div><dt>Witnesses</dt><dd>{VENUE.slipWitness}</dd></div>
                <div><dt>Timing</dt><dd>Same day services available</dd></div>
                <div><dt>Visits from</dt><dd>$75</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="vx">
        <div className="wrap vx-grid">
          <div>
            <p className="vx-kicker">What gets signed here</p>
            <h2>What {d.who}s and families sign at {d.short}</h2>
            <ul className="vx-list">{VENUE.signs[d.kind].map((s) => <li key={s}><Check />{s}</li>)}</ul>
            <p className="vx-guides">Before you sign: {VENUE.guides.map(([href, label], i) => <span key={href}>{i > 0 && " · "}<Link href={href}>{label}</Link></span>)}</p>
          </div>
          <figure className="vmap">
            <figcaption>
              <strong>Finding {d.short}</strong>
              <span>{d.address}</span>
            </figcaption>
            <iframe title={`Map of ${d.name}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a className="vmap-dir" href={dirs} target="_blank" rel="noopener noreferrer">Directions ↗</a>
          </figure>
        </div>
      </section>

      <section className="vsteps">
        <div className="wrap">
          <h2>How a visit at {d.short} works</h2>
          <ol>
            {st.map(([h, p], i) => (
              <li key={h}><span className="vsteps-n">{String(i + 1).padStart(2, "0")}</span><h3>{h}</h3><p>{p}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="vtips">
        <div className="wrap vtips-grid">
          <div className="vtips-photo"><Photo image={d.side} ratio={0.8} sizes="(max-width: 900px) 100vw, 40vw" /></div>
          <div>
            <p className="vx-kicker">Good to know</p>
            <h2>Tips for a smooth visit</h2>
            <div className="vtips-cards">{tips(d).map((t, i) => <p key={i}><span>{i + 1}</span>{t}</p>)}</div>
          </div>
        </div>
      </section>

      <Reviews count={3} />

      {(d.near.length > 0 || d.others.length > 0) && (
        <section className="vnear">
          <div className="wrap">
            {d.near.length > 0 && (
              <>
                <h2>{d.hospital ? "Other hospitals nearby" : `Hospitals near ${d.short}`}</h2>
                <div className="vnear-cards">
                  {d.near.map((h) => (
                    <Link key={h.slug} href={`/${h.slug}`} className="vnear-card"><span className="vnear-n">{h.name}</span><span className="vnear-a">{h.address}</span><span className="vnear-go" aria-hidden="true">→</span></Link>
                  ))}
                </div>
              </>
            )}
            <h3 className="vnear-h3">{d.hospital ? "All hospitals we visit" : `Other ${d.hubName.toLowerCase()} we visit`}</h3>
            <div className="vnear-chips">{cityPage && <Link href={`/${cityPage.slug}`}>Notary in {cityPage.name}</Link>}{d.others.map((o) => <Link key={o.slug} href={`/${o.slug}`}>{o.short}</Link>)}<Link href={d.hub} className="vnear-all">See all →</Link></div>
          </div>
        </section>
      )}

      <Pricing tone="tone-mist" />
      <Faq items={f} />
      <div className="wrap"><p className="disclaimer">{SITE.name} is an independent mobile notary and is not affiliated with {d.name}.</p></div>
      <CtaBand title={`Need a notary at ${d.short}?`} />
    </>
  );
}
