import Link from "next/link";
import { SITE, PRICING, ADDONS, REVIEWS } from "@/lib/site";
import { INDUSTRIES } from "@/lib/enterprise";
import { TOWNS } from "@/lib/towns";
import { SERVICES } from "@/lib/services";
import { PLACE_HUBS, HOSPITALS, JAILS } from "@/lib/places";
import { IMG, img, srcSet } from "@/lib/images";
import MobileMenu from "@/components/MobileMenu";
import ReviewCarousel from "@/components/ReviewCarousel";

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Photo({ image, ratio = 0.66, sizes = "(max-width: 900px) 100vw, 50vw", priority = false, className = "" }) {
  return (
    <img
      className={`photo ${className}`}
      src={img(image, 1200, Math.round(1200 * ratio))}
      srcSet={srcSet(image, ratio)}
      sizes={sizes}
      alt={image.alt}
      width={1200}
      height={Math.round(1200 * ratio)}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}

// The Homosassa Notary mark: a round stamp with a manatee over spring water. Decorative logo only, not an official notary seal.
export const MANATEE = "M57,91 C59,86 64,84 70,84 C80,79 94,77 107,79 C119,81 127,87 134,93 C137,95 139,95 142,93 C147,89 153,86 159,86 C167,86 170,95 166,102 C162,109 151,108 142,103 C135,109 123,115 106,116 C90,117 76,114 68,110 C64,109 61,108 58,107 C53,106 51,101 52,97 C53,94 55,92 57,91 Z";
export const MANATEE_FLIPPER = "M79,110 C76,119 80,126 87,124 C90,119 89,113 87,110 Z";
export function Seal({ size = 168, className = "" }) {
  const ring = "THE HOMOSASSA NOTARY \u2726 HOMOSASSA, FLORIDA \u2726 ";
  return (
    <svg className={`seal ${className}`} width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="The Homosassa Notary logo">
      <defs>
        <path id="sealRing" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
      <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text fontSize="13.2" fill="currentColor" fontFamily="var(--sans)" fontWeight="700">
        <textPath href="#sealRing" textLength="458" lengthAdjust="spacing">{ring}</textPath>
      </text>
      <circle cx="100" cy="100" r="59" fill="#e2f4f1"/>
      <g transform="translate(100,101) scale(.8) translate(-105,-102)" strokeLinejoin="round" strokeLinecap="round">
        <path d="M78,120 C73,128 77,137 86,135 C91,131 91,124 89,120 Z" fill="#8aa7bd" stroke="#1d3a5f" strokeWidth="2.6"/>
        <path d="M58,80 C72,65 99,65 119,76 C129,82 134,90 138,96 C142,93 146,89 153,89 C163,89 171,95 171,103 C171,111 163,117 153,117 C146,117 142,112 137,108 C130,120 114,129 94,129 C78,129 64,124 56,117 C49,117 41,112 40,104 C39,96 45,90 52,89 C54,86 56,83 58,80 Z" fill="#8aa7bd" stroke="#1d3a5f" strokeWidth="2.6"/>
        <path d="M64,118 C80,126 108,127 128,114 C117,124 103,129 90,129 C78,128 70,124 64,118 Z" fill="#c9d9e4"/>
        <ellipse cx="50" cy="104" rx="9.5" ry="8.5" fill="#c9d9e4"/>
        <circle cx="67" cy="91" r="4.2" fill="#1d3a5f"/><circle cx="68.5" cy="89.5" r="1.4" fill="#fff"/>
        <ellipse cx="66" cy="103" rx="5.5" ry="3.4" fill="#f3a5a5" opacity=".85"/>
        <circle cx="45" cy="101" r="1.1" fill="#1d3a5f"/><circle cx="49.5" cy="99.5" r="1.1" fill="#1d3a5f"/><circle cx="54" cy="101" r="1.1" fill="#1d3a5f"/>
        <path d="M45,108.5 Q49.5,112.5 54,108.5" fill="none" stroke="#1d3a5f" strokeWidth="2"/>
        <path d="M96,80 C104,79 112,80 118,83" fill="none" stroke="#ffffff" strokeWidth="2.2" opacity=".5"/>
      </g>
    </svg>
  );
}

export function Header() {
  return (
    <header className="header">
      <div className="wrap nav">
        <Link href="/" className="brand" aria-label="The Homosassa Notary home">
          <Seal size={44} className="brand-seal" />
          <span className="brand-text">
            The Homosassa Notary
            <small>Mobile and online notary, Homosassa FL</small>
          </span>
        </Link>
        <nav className="links" aria-label="Main">
          <Link href="/mobile-notary">Mobile</Link>
          <Link href="/online-notary">Online</Link>
          <Link href="/services">Documents</Link>
          <Link href="/places">Places</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/service-areas">Areas</Link>
          <Link href="/guides">Guides</Link>
          <div className="nav-drop">
            <Link href="/enterprise" className="nav-drop-btn" aria-haspopup="true">Enterprise</Link>
            <div className="nav-drop-menu">
              <div>
                {INDUSTRIES.map((i) => <Link key={i.slug} href={`/${i.slug}`}>{i.nav}</Link>)}
                <Link href="/enterprise" className="nav-drop-all">All enterprise accounts</Link>
              </div>
            </div>
          </div>
        </nav>
        <a className="nav-phone" href={SITE.phoneHref}>{SITE.phone}</a>
        <a className="btn btn-ink nav-cta" href={SITE.bookMobile}>Book a notary</a>
        <MobileMenu phone={SITE.phone} phoneHref={SITE.phoneHref} bookHref={SITE.bookMobile} />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Seal size={96} className="footer-seal" />
          <p className="footer-name">The Homosassa Notary</p>
          <p>Mobile and online notary in Homosassa, Florida. Part of Stratton Collective. Florida commissioned notaries, bonded and insured.</p>
          <p className="small">{SITE.commissionText}</p>
          <p>
            <a href={SITE.phoneHref}>{SITE.phone}</a> (call or text)
            <br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            {SITE.hoursText}
          </p>
        </div>
        <div>
          <p className="footer-h">Documents</p>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={`/${s.slug}`}>{s.short}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-h">Places we go</p>
          <ul className="footer-gap">
            {PLACE_HUBS.map((h) => (
              <li key={h.slug}><Link href={`/${h.slug}`}>{h.title}</Link></li>
            ))}
          </ul>
          <p className="footer-h">Service areas</p>
          <ul>
            {TOWNS.map((t) => (
              <li key={t.slug}><Link href={`/${t.slug}`}>Notary in {t.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-h">Company</p>
          <ul>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/guides">Florida notary guides</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/enterprise">Enterprise accounts</Link></li>
            <li><Link href="/law-firms">For law firms</Link></li>
            <li><Link href="/business-rates">Law firm and business rates</Link></li>
            <li><Link href="/reviews">Reviews</Link></li>
            <li><Link href="/faq">Questions</Link></li>
            <li><Link href="/what-is-a-notary-how-does-an-online-notary-work">How notarization works</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-legal">
        <p>© {new Date().getFullYear()} The Homosassa Notary by Stratton Collective, Homosassa, Florida. I am not an attorney licensed to practice law in the State of Florida, and I may not give legal advice or accept fees for legal advice.</p>
      </div>
    </footer>
  );
}

export function StickyBook() {
  return (
    <div className="sticky-book" role="region" aria-label="Quick booking">
      <a className="btn btn-line" href={SITE.phoneHref}>Call or text</a>
      <a className="btn btn-ink" href={SITE.bookMobile}>Book a notary</a>
    </div>
  );
}

export function BookButtons({ primary = "mobile", light = false }) {
  const mobile = <a key="m" className={`btn ${primary === "mobile" ? "btn-ink" : light ? "btn-paper" : "btn-line"}`} href={SITE.bookMobile}>Book mobile notary</a>;
  const online = <a key="o" className={`btn ${primary === "online" ? "btn-ink" : light ? "btn-paper" : "btn-line"}`} href={SITE.bookOnline}>Book online notary</a>;
  return <div className="cta-row">{primary === "online" ? [online, mobile] : [mobile, online]}</div>;
}

const ICONS = {
  phone: "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.4V6h-2v7.4l5.2 3.1 1-1.7z",
  bolt: "M13 2 4 14h7l-1 8 9-12h-7z",
  people: "M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-2.7 0-8 1.3-8 4v3h16v-3c0-2.7-5.3-4-8-4zm8 0c-.3 0-.7 0-1.1.1 1.3.9 2.1 2.2 2.1 3.9v3h7v-3c0-2.7-5.3-4-8-4z",
  shield: "M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5zm-1.2 14.2-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4z",
};
export function Icon({ name, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={ICONS[name]} /></svg>;
}
export function PhoneIcon() { return <Icon name="phone" size={18} />; }

export function Facts({ light = false }) {
  const items = [["clock", "7 days, 8am to 8pm"], ["bolt", "Emergency within the hour"], ["people", "Witnesses available"], ["shield", "Florida commissioned, bonded"]];
  return (
    <ul className={`facts ${light ? "facts-light" : ""}`}>
      {items.map(([i, t]) => <li key={t}><Icon name={i} size={17} />{t}</li>)}
    </ul>
  );
}

const NEEDS = [
  ["Power of attorney", "/power-of-attorney-in-florida", IMG.holdingHands],
  ["Someone is in the hospital", "/hospital-notary-homosassa", IMG.hospitalRoom],
  ["Nursing home or hospice", "/nursing-home-notary-homosassa", IMG.seniorCouple],
  ["Home sale or deed", "/quit-claim-deed-notary", IMG.houseKeys],
  ["Will or trust", "/will-and-estate-notary", IMG.lastWill],
  ["Healthcare surrogate or living will", "/healthcare-documents-notary", IMG.reviewingDocs],
  ["Apostille for overseas", "/apostille", IMG.passport],
  ["Jail or prison visit", "/jail-notary-homosassa", IMG.courthouse],
  ["Something else", "/contact", IMG.paperStack],
];

// Home hero: full-bleed photo, live status, big call button and a "what do you need" picker.
export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="home-hero-bg"><Photo image={IMG.twoWomenSigning} ratio={0.5} priority sizes="100vw" /></div>
      <div className="hh-photo">
        <Photo image={IMG.twoWomenSigning} ratio={0.62} priority sizes="100vw" />
        <span className="hh-seal"><Seal size={104} /></span>
      </div>
      <div className="wrap home-hero-in">
        <div className="home-hero-copy">
          <h1>Need a notary today? We come to you.</h1>
          <p className="lead">Home, office, hospital bed or jail, anywhere in Citrus County. Or sign online in minutes.</p>
          <div className="cta-row">
            <a className="btn btn-call" href={SITE.phoneHref}><PhoneIcon /> Call or text {SITE.phone}</a>
            <a className="btn btn-paper" href={SITE.bookMobile}>Book online</a>
          </div>
          <p className="hero-rating">
            <span className="stars" aria-hidden>★★★★★</span>
            <span><strong>Florida commissioned</strong> notary, bonded and insured</span>
          </p>
          <p className="hero-note">Open 7 days, 8am to 8pm. Emergency visits within the hour.</p>
        </div>
        <div className="needs-card">
          <p className="needs-title">What do you need notarized?</p>
          <p className="needs-sub">Tell us when, where and what. One of our notaries will be there.</p>
          <ul className="need-list">
            {NEEDS.map(([t, href, im]) => (
              <li key={href}>
                <Link href={href} className="need-row">
                  <img src={img(im, 120, 120)} alt="" width={44} height={44} loading="lazy" />
                  <span>{t}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/services" className="need-all">See every document we notarize</Link>
        </div>
      </div>
    </section>
  );
}

export function ThatEasy() {
  const cards = [
    { kind: "In person", title: "We come to you", image: IMG.stampOnDoc, steps: ["Pick a day and time", "Give us the address", "Tell us what you're signing"], promise: "One of our notaries shows up with the stamp, a printer and witnesses if you need them.", href: SITE.bookMobile, cta: "Book a mobile notary" },
    { kind: "Online", title: "Sign from anywhere", image: IMG.videoCall, steps: ["Pick a time", "Upload your PDF", "Open the video link"], promise: "A Florida online notary is waiting on the call at your time. Done in minutes.", href: SITE.bookOnline, cta: "Book an online notary" },
  ];
  return (
    <section className="easy">
      <div className="wrap">
        <h2 className="easy-h">Book in two minutes. We handle the rest.</h2>
        <div className="easy-grid">
          {cards.map((c) => (
            <div className="easy-card" key={c.kind}>
              <div className="easy-photo"><Photo image={c.image} ratio={0.5} sizes="(max-width: 860px) 100vw, 50vw" /><span className="easy-kind">{c.kind}</span></div>
              <div className="easy-body">
                <h3>{c.title}</h3>
                <ol className="easy-steps">{c.steps.map((st, n) => <li key={st}><span>{n + 1}</span>{st}</li>)}</ol>
                <p className="easy-promise">{c.promise}</p>
                <a className="btn btn-call" href={c.href}>{c.cta}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Page hero: text on paper, a large photo, and the seal pressed onto the photo's corner.
export function Hero({ kicker, title, lead, image, primary = "mobile", showBook = true, children }) {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          {kicker && <p className="kicker">{kicker}</p>}
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {showBook && <BookButtons primary={primary} />}
          {showBook && <a className="call-link" href={SITE.phoneHref}><PhoneIcon /> Call or text {SITE.phone}</a>}
          {children}
        </div>
        <div className="hero-media">
          <Photo image={image} ratio={1.25} priority sizes="(max-width: 900px) 100vw, 46vw" />
          <a href="/about" className="hero-seal-link" aria-label="About The Homosassa Notary">
            <Seal size={150} className="hero-seal" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Split({ image, title, children, flip = false, tone = "" }) {
  return (
    <section className={`band ${tone}`}>
      <div className={`wrap split ${flip ? "flip" : ""}`}>
        <div className="split-media"><Photo image={image} ratio={0.75} /></div>
        <div className="split-copy">
          <h2>{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export function DocTiles({ title = "What are you signing?", limit }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <section className="band">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="muted section-lead">Pick your document for what Florida requires, what to bring and how fast we can come.</p>
        <div className="tiles">
          {list.map((s) => (
            <Link key={s.slug} href={`/${s.slug}`} className="tile">
              <Photo image={s.hero} ratio={0.7} sizes="(max-width: 700px) 50vw, 25vw" />
              <span className="tile-label">{s.short}</span>
            </Link>
          ))}
          <Link href="/contact" className="tile tile-text">
            <span className="tile-text-h">Other document</span>
            <span>Don't see yours? Call or text and tell us what you have. If it needs a notary, we can do it.</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PlaceTiles({ title = "Where should we meet you?", lead = "Your home, your office, a coffee shop or a parking lot. And when someone can't leave, we come to the hospital bed, the care home or the jail visiting room." }) {
  return (
    <section className="band tone-mist">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="muted section-lead">{lead}</p>
        <div className="tiles">
          {PLACE_HUBS.map((h) => (
            <Link key={h.slug} href={`/${h.slug}`} className="tile">
              <Photo image={h.image} ratio={0.7} sizes="(max-width: 700px) 100vw, 33vw" />
              <span className="tile-label">{h.title}</span>
            </Link>
          ))}
          <Link href="/contact" className="tile tile-text">
            <span className="tile-text-h">Other place</span>
            <span>Church, school, a friend's house, a job site. Tell us where and we'll be there.</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function FacilityList({ items, linkBase = true }) {
  return (
    <ul className="facility-list">
      {items.map((f) => (
        <li key={f.slug || f[0]}>
          {f.slug ? <Link href={`/${f.slug}`}><strong>{f.name}</strong></Link> : <strong>{f[0]}</strong>}
          <span>{f.address || f[1]}</span>
        </li>
      ))}
    </ul>
  );
}

export function Reviews({ count }) {
  const list = count ? REVIEWS.slice(0, Math.max(count, 6)) : REVIEWS;
  return (
    <section className="band tone-mist" id="reviews">
      <div className="wrap">
        <div className="reviews-head">
          <div>
            <h2>What clients say about Stratton Collective</h2>
          </div>
        </div>
        <ReviewCarousel reviews={list} googleUrl={SITE.googleReviews} />
      </div>
    </section>
  );
}

export function Pricing({ title = "Mobile notary pricing", tone = "" }) {
  return (
    <section className={`band ${tone}`} id="pricing">
      <div className="wrap price-wrap">
        <div>
          <h2>{title}</h2>
          <p className="muted">Choose how soon you need us. The exact price shows before you confirm.</p>
          <Photo image={IMG.inkStamps} ratio={0.6} className="price-photo" sizes="(max-width: 900px) 100vw, 40vw" />
        </div>
        <div className="fee-sheet">
          <p className="fee-title">Fee schedule</p>
          <table>
            <tbody>
              {PRICING.map((p) => (
                <tr key={p.name}>
                  <th scope="row">{p.name}<span>{p.when}</span></th>
                  <td>{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul>
            {ADDONS.map((a) => <li key={a}>{a}</li>)}
          </ul>
          <p className="small muted">Same day and emergency rates apply within 20 miles of Homosassa. Florida law sets the maximum notary fee for each notarial act ($10 per act, up to $25 for an online notarization). Travel, time and printing are separate service fees agreed before we come.</p>
          <a className="btn btn-ink" href={SITE.bookMobile}>See open times</a>
        </div>
      </div>
    </section>
  );
}

export function Steps({ items }) {
  return (
    <ol className={`steps${items.length === 4 ? " steps-4" : ""}`}>
      {items.map(([t, d], i) => (
        <li key={t}>
          <span className="step-n" aria-hidden>{i + 1}</span>
          <h3>{t}</h3>
          <p>{d}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items, title = "Questions people ask" }) {
  return (
    <section className="band">
      <div className="wrap narrow">
        <h2>{title}</h2>
        {items.map(([q, a]) => (
          <details className="faq" key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }}
      />
    </section>
  );
}

export function CtaBand({ title = "Need a notary today?", sub = "Book online in two minutes, or call or text and we will confirm a time within the hour." }) {
  return (
    <section className="cta-band">
      <div className="cta-bg"><Photo image={IMG.stampOnDoc} ratio={0.4} sizes="100vw" /></div>
      <div className="wrap cta-inner">
        <h2>{title}</h2>
        <p>{sub}</p>
        <div className="cta-row">
          <a className="btn btn-paper" href={SITE.bookMobile}>Book mobile</a>
          <a className="btn btn-paper" href={SITE.bookOnline}>Book online</a>
          <a className="btn btn-line-light" href={SITE.phoneHref}>{SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          item: `${SITE.url}${it.path}`,
        })),
      }}
    />
  );
}

export function AreaLinks({ current }) {
  return (
    <section className="band tone-mist">
      <div className="wrap split">
        <div className="split-media"><Photo image={IMG.paynesPrairie} ratio={0.62} /></div>
        <div className="split-copy">
          <h2>Mobile notary across Citrus County</h2>
          <p>We drive to you in all of these towns, and online notarization works from anywhere.</p>
          <div className="chips">
            {TOWNS.filter((t) => t.slug !== current).map((t) => (
              <Link className="chip" key={t.slug} href={`/${t.slug}`}>{t.name}</Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Bring({ items }) {
  return (
    <div className="bring">
      <p className="bring-h">What to have ready</p>
      <ul>{items.map((b) => <li key={b}>{b}</li>)}</ul>
    </div>
  );
}
