import Link from "next/link";
import { SITE, PRICING, ADDONS, REVIEWS } from "@/lib/site";
import { INDUSTRIES } from "@/lib/enterprise";
import { TOWNS } from "@/lib/towns";
import { SERVICES } from "@/lib/services";
import { PLACE_HUBS, HOSPITALS, JAILS, AUSTIN_SPOTS } from "@/lib/places";
import { IMG, img, srcSet } from "@/lib/images";
import MobileMenu from "@/components/MobileMenu";
import ReviewCarousel from "@/components/ReviewCarousel";
import { GuaranteeLine, GUARANTEE } from "@/components/Offer";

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

// The ATX Notary mark: a round stamp with a Texas star. Decorative logo only, not an official notary seal.
export const STAR = "M100,62 L108.9,89.3 L137.6,89.3 L114.4,106.2 L123.3,133.5 L100,116.6 L76.7,133.5 L85.6,106.2 L62.4,89.3 L91.1,89.3 Z";
export function Seal({ size = 168, className = "" }) {
  return (
    <svg className={`seal ${className}`} width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="The ATX Notary logo">
      <defs>
        <path id="sealRing" d="M26,100 a74,74 0 1,1 148,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
      <circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text fontSize="15" fill="currentColor" fontFamily="var(--sans)" fontWeight="700">
        <textPath href="#sealRing" startOffset="50%" textAnchor="middle" letterSpacing="6.2">THE ATX NOTARY</textPath>
      </text>
      <path d="M169.54,119.81 Q169.54,125.31 175.04,125.31 Q169.54,125.31 169.54,130.81 Q169.54,125.31 164.04,125.31 Q169.54,125.31 169.54,119.81 Z M100.0,168.5 Q100.0,174.0 105.5,174.0 Q100.0,174.0 100.0,179.5 Q100.0,174.0 94.5,174.0 Q100.0,174.0 100.0,168.5 Z M30.46,119.81 Q30.46,125.31 35.96,125.31 Q30.46,125.31 30.46,130.81 Q30.46,125.31 24.96,125.31 Q30.46,125.31 30.46,119.81 Z" fill="currentColor" />
      <path d={STAR} transform="translate(0,-18)" fill="currentColor" />
      <text x="100" y="149" textAnchor="middle" fontFamily="var(--serif)" fontSize="26" fontWeight="700" letterSpacing="3" fill="currentColor">ATX</text>
    </svg>
  );
}

export function Header() {
  return (
    <header className="header">
      <div className="wrap nav">
        <Link href="/" className="brand" aria-label="The ATX Notary home">
          <Seal size={44} className="brand-seal" />
          <span className="brand-text">
            The ATX Notary
            <small>A Stratton Collective location · Austin TX</small>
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
        <a className="btn btn-ink nav-cta" href="#chat" data-cq-open>Book a notary</a>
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
          <p className="footer-name">The ATX Notary</p>
          <p>Mobile and online notary in Austin, Texas. Texas notary public and online notary, bonded and insured. Certified loan signing agent.</p>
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
            <li><Link href="/service-areas">All service areas</Link></li>
          </ul>
        </div>
        <div>
          <p className="footer-h">Company</p>
          <ul className="footer-gap">
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/team">Our team</Link></li>
            <li><Link href="/guides">Texas notary guides</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/enterprise">Enterprise accounts</Link></li>
            <li><Link href="/law-firms">For law firms</Link></li>
            <li><Link href="/business-rates">Law firm and business rates</Link></li>
            <li><Link href="/reviews">Reviews</Link></li>
            <li><Link href="/faq">Questions</Link></li>
            <li><Link href="/what-is-a-notary-how-does-an-online-notary-work">How notarization works</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
          {SITE.profiles.length > 0 && (
            <>
              <p className="footer-h">Find us on</p>
              <ul>
                {SITE.profiles.map((p) => (
                  <li key={p.url}><a href={p.url} target="_blank" rel="noopener">{p.name}</a></li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      <div className="wrap footer-legal">
        <p>© {new Date().getFullYear()} The ATX Notary, a <a href="https://strattoncollective.org/locations">Stratton Collective location</a>, Austin, Texas. I am not an attorney licensed to practice law in Texas and may not give legal advice or accept fees for legal advice.</p>
      </div>
    </footer>
  );
}

export function StickyBook() {
  return (
    <div className="sticky-book" role="region" aria-label="Quick booking">
      <a className="btn btn-line" href={SITE.phoneHref}>Call or text</a>
      {/* Opens the chat quiz, which asks in person or online first (see components/ChatQuiz.jsx) */}
      <a className="btn btn-ink" href="#chat" data-cq-open>Book a notary</a>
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
  const items = [["clock", "7 days, 6am to 10pm"], ["bolt", "Emergency within the hour"], ["people", "Witnesses available"], ["shield", "Texas commissioned, bonded"]];
  return (
    <ul className={`facts ${light ? "facts-light" : ""}`}>
      {items.map(([i, t]) => <li key={t}><Icon name={i} size={17} />{t}</li>)}
    </ul>
  );
}

const NEEDS = [
  ["Power of attorney", "/power-of-attorney-notary-austin", IMG.holdingHands],
  ["Someone is in the hospital", "/hospital-notary-austin", IMG.hospitalRoom],
  ["Nursing home or hospice", "/nursing-home-notary-austin", IMG.seniorCouple],
  ["Home sale or deed", "/deed-notary-austin", IMG.houseKeys],
  ["Will or trust", "/will-and-estate-notary-austin", IMG.lastWill],
  ["Medical power of attorney", "/medical-power-of-attorney-notary-austin", IMG.reviewingDocs],
  ["Apostille for overseas", "/apostille-austin", IMG.passport],
  ["Jail or prison visit", "/jail-notary-austin", IMG.courthouse],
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
          <h1>Notarized today, at your door.</h1>
          <p className="lead">Home, office, hospital bed or jail, anywhere in the Austin area. Or online from your phone in about 15 minutes, starting at $50.</p>
          <div className="cta-row">
            <a className="btn btn-call" href={SITE.phoneHref}><PhoneIcon /> Call or text {SITE.phone}</a>
            <a className="btn btn-paper" href="#chat" data-cq-open>Book a notary</a>
          </div>
          <p className="hero-rating">
            <span className="stars" aria-hidden>★★★★★</span>
            <span><strong>Texas commissioned</strong> notary, bonded and insured</span>
          </p>
          <p className="hero-note">{GUARANTEE.short} Open 7 days, 6am to 10pm. Emergency visits within the hour.</p>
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
    { kind: "Online", title: "Sign from anywhere", image: IMG.videoCall, steps: ["Pick a time", "Upload your PDF", "Open the video link"], promise: "A Texas online notary is waiting on the call at your time. Done in minutes.", href: SITE.bookOnline, cta: "Book an online notary" },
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
          {/* Hidden on phones and tablets, where the floating Call or text / Book a notary bar is always on screen (Nicolette, Dec 11). */}
          {showBook && <div className="hero-book"><BookButtons primary={primary} /><a className="call-link" href={SITE.phoneHref}><PhoneIcon /> Call or text {SITE.phone}</a></div>}
          {showBook && <GuaranteeLine />}
          {children}
        </div>
        <div className="hero-media">
          <Photo image={image} ratio={1.25} priority sizes="(max-width: 900px) 100vw, 46vw" />
          <a href="/about" className="hero-seal-link" aria-label="About The ATX Notary">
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
        <p className="muted section-lead">Pick your document for what Texas requires, what to bring and how fast we can come.</p>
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

// local: the home page version, with Austin favorites between the everyday places and the hospital, jail and care home tiles.
export function PlaceTiles({ local = false, title = local ? "Where in Austin should we meet you?" : "Where should we meet you?", lead = local ? "Your porch, your office, or your favorite Austin spot. And when someone can't leave, we come to the hospital bed, the care home or the jail visiting room." : "Your home, your office, a coffee shop or a parking lot. And when someone can't leave, we come to the hospital bed, the care home or the jail visiting room." }) {
  const hubs = local ? PLACE_HUBS.filter((h) => !["notary-at-coffee-shop", "notary-in-parking-lot"].includes(h.slug)) : PLACE_HUBS;
  const spots = local ? AUSTIN_SPOTS : [];
  const Spot = (sp) => sp.image ? (
    <a key={sp.title} href="#chat" data-cq-open data-cq-kind="mobile" data-cq-place={sp.title} className="tile">
      <Photo image={sp.image} ratio={0.7} sizes="(max-width: 700px) 50vw, 25vw" />
      <span className="tile-label">{sp.title}</span>
    </a>
  ) : (
    <a key={sp.title} href="#chat" data-cq-open data-cq-kind="mobile" data-cq-place={sp.title} className="tile tile-text">
      <span className="tile-text-h">{sp.title}</span>
      <span>{sp.note}</span>
    </a>
  );
  return (
    <section className="band tone-mist">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="muted section-lead">{lead}</p>
        <div className="tiles">
          {hubs.slice(0, 2).map((h) => (
            <Link key={h.slug} href={`/${h.slug}`} className="tile">
              <Photo image={h.image} ratio={0.7} sizes="(max-width: 700px) 100vw, 33vw" />
              <span className="tile-label">{h.title}</span>
            </Link>
          ))}
          {spots.filter((sp) => sp.image).map(Spot)}
          {hubs.slice(2).map((h) => (
            <Link key={h.slug} href={`/${h.slug}`} className="tile">
              <Photo image={h.image} ratio={0.7} sizes="(max-width: 700px) 100vw, 33vw" />
              <span className="tile-label">{h.title}</span>
            </Link>
          ))}
          {/* tiles without a photo sit together at the end, next to "Other place" */}
          {spots.filter((sp) => !sp.image).map(Spot)}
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
            <h2>What clients say about {SITE.name}</h2>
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
          <p className="small muted">Texas law sets the maximum notary fee for each notarial act (for example, $10 for an acknowledgment, plus up to $25 for an online notarization). Travel, time and printing are separate service fees agreed before we come.</p>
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
        {items.map(([q, a, link]) => (
          <details className="faq" key={q}>
            <summary>{q}</summary>
            <p>{a}{link && <> <a href={link.href} download={link.download}>{link.label}</a></>}</p>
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
          <h2>Mobile notary across the Austin area</h2>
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
