import "@fontsource/alfa-slab-one/400.css";
import "@fontsource/caveat-brush/400.css";
import "@fontsource/luckiest-guy/400.css";
import "@fontsource/bungee/400.css";
import "./book.css";
import Link from "next/link";
import { SITE } from "@/lib/site";
import BookingPicker from "./BookingPicker";
import SaveInfo from "./SaveInfo";
import ScanPing from "./ScanPing";
import ReviewStrip, { StarBar } from "./ReviewStrip";
import { STICKERS } from "@/lib/infoEmail";

// Landing page for the Gainesville QR stickers. Point every printed QR code here, never straight at Calendly,
// so booking links can change without reprinting. Kept out of the sitemap and search results.
// Each sticker's QR code adds ?s=chomp, ?s=swamp or ?s=later; the hero changes to match the sticker,
// and the code rides along to the Save for later form and the scan alert so we know which design was scanned.
// Links in social posts add &via=fb so a tap from Facebook is not counted as a scan of a printed sticker.
// The gators are our own drawings. Do not add University of Florida logos, mascots or slogans.
export const metadata = {
  title: "Book a Notary in Gainesville | Fastest Stamp in the Swamp",
  description: "Book a mobile notary who comes to you, or an online notary by video. Gainesville, 7 days, 6am to 10pm.",
  alternates: { canonical: "/book" },
  robots: { index: false, follow: true },
};

const GATOR_WALK = "M4,50 C28,40 52,38 72,36 L78,29 L84,36 L90,28 L96,35 L102,27 L108,34 L114,27 L120,34 L126,28 L132,34 L140,33 C143,24 153,23 156,31 L176,33 C186,32 196,34 198,39 C198,43 194,46 188,46 L152,49 L148,53 L152,62 L160,62 L160,68 L141,68 L135,55 L101,56 L98,62 L106,62 L106,68 L87,68 L85,55 C60,55 30,55 4,50 Z";
const Stroller = () => (
  <svg viewBox="0 20 202 52" className="bk-art bk-stroller" aria-hidden="true">
    <path d={GATOR_WALK} fill="#3c9a4c" stroke="#1f6b34" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="150" cy="31" r="3" fill="#fff" /><circle cx="150.8" cy="31" r="1.5" fill="#0b1c5c" />
    <path d="M160,46.5 l2.5,4 l2.5,-4.4 M170,45.8 l2.5,4 l2.5,-4.4 M180,45 l2.5,4 l2.5,-4.4" fill="#fff" stroke="#1f6b34" strokeWidth="1" strokeLinejoin="round" />
  </svg>
);
const Floater = () => (
  <svg viewBox="24 60 470 68" className="bk-art bk-floater" aria-hidden="true">
    {[[50, 16], [80, 22], [110, 26], [140, 24], [170, 18]].map(([x, h]) => <path key={x} d={`M${x},118 l13,-${h} l13,${h} Z`} fill="#3c9a4c" stroke="#1f6b34" strokeWidth="4" strokeLinejoin="round" />)}
    <path d="M30,122 C120,96 190,104 214,104 C220,70 276,66 286,100 L420,108 C426,92 462,90 468,108 C482,110 488,116 488,124 L30,124 Z" fill="#3c9a4c" stroke="#1f6b34" strokeWidth="5" strokeLinejoin="round" />
    <ellipse cx="250" cy="94" rx="17" ry="14" fill="#ffe45c" /><ellipse cx="252" cy="94" rx="4.5" ry="12" fill="#0b1c5c" />
    <ellipse cx="446" cy="106" rx="6" ry="4" fill="#1f6b34" />
  </svg>
);
const Teeth = ({ where }) => (
  <svg className={`bk-art bk-teeth bk-teeth-${where}`} aria-hidden="true">
    <defs><pattern id={`teeth-${where}`} width="64" height="40" patternUnits="userSpaceOnUse"><path d="M5,0 L32,36 L59,0 Z" fill="#fff" stroke="#0b1c5c" strokeWidth="4" strokeLinejoin="round" /></pattern></defs>
    <rect width="100%" height="40" fill={`url(#teeth-${where})`} />
  </svg>
);

const HERO = {
  chomp: { cls: "bk-chomp", kicker: "Hey Gainesville, need a notary?", h1: <><span>Chomp.</span> <em>Stamp.</em> <span>Done.</span></>, lead: "Mobile and online notary in Gainesville. We come to your home, office or hospital room, or meet you on video in minutes." },
  swamp: { cls: "bk-swamp", kicker: "Gainesville, we come to you", h1: <>Fastest stamp <em>in the swamp</em></>, lead: "Mobile and online notary in Gainesville and all of Alachua County. We come to your home, office or hospital room, or meet you on video in minutes." },
  brand: { cls: "bk-brand", kicker: "Mobile and online notary, Gainesville FL", h1: <>Notarized today, <em>wherever you are.</em></>, lead: "We come to your home, office or hospital room, or meet you on video in minutes. Open 7 days, 6am to 10pm." },
  later: { cls: "bk-later-hero", kicker: "Later, gator?", h1: <>Nope. <em>Notarized today.</em></>, lead: "Snappy service, no bite. We come to you anywhere around Gainesville, or meet you on video in minutes." },
};

export default async function Page({ searchParams }) {
  const sp = (await searchParams) || {};
  // ?s=brand is the regular Stratton Collective look, for posts in the website branding (no gators).
  const s = sp.s === "brand" ? "brand" : STICKERS[sp.s] ? sp.s : "chomp";
  const brand = s === "brand";
  const h = HERO[s];
  const body = (
    <>
      <StarBar />
      <p className="bk-kicker">{h.kicker}</p>
      <h1 className="bk-h1">{h.h1}</h1>
      <p className="bk-lead">{h.lead}</p>
      <div className="bk-ctas">
        <a className="bk-btn bk-btn-main" href="#book">Book a time</a>
        <a className="bk-btn bk-btn-call" href={SITE.phoneHref}>Call {SITE.phone}</a>
        <a className="bk-btn bk-btn-text" href={SITE.smsHref}>Text us</a>
      </div>
      <p className="bk-later"><a href="#save">Not ready to notarize yet? Save us for later</a></p>
      <ul className="bk-chips">
        <li>Open 7 days, 6am to 10pm</li>
        <li>From $75, we come to you</li>
        <li>Florida notary public</li>
        <li>Witnesses available</li>
      </ul>
    </>
  );
  return (
    <div className={brand ? "bk bk-brandpage" : "bk"}>
      <ScanPing />
      <section className={`bk-hero ${h.cls}`}>
        {s === "swamp" && <><div className="bk-art bk-moon" /><Floater /><div className="bk-art bk-waterline" /></>}
        {s === "later" && <Stroller />}
        {s === "chomp" ? (
          <div className="wrap">
            <div className="bk-mouth">
              <div className="bk-art bk-jaw bk-jaw-top" /><Teeth where="top" /><div className="bk-art bk-jaw bk-jaw-bot" /><Teeth where="bot" />
              <div className="bk-mouth-grid">
                <div className="bk-hero-in">{body}</div>
                <img className="bk-mouth-sticker" src="/stickers/chomp-lg.png" alt="" width="340" height="340" />
              </div>
            </div>
          </div>
        ) : (
          <div className="wrap bk-hero-in">{body}</div>
        )}
      </section>

      <ReviewStrip />

      <section className="wrap bk-book" id="book">
        <h2 className="bk-h2">Pick a time</h2>
        <p className="bk-sub">Choose in person or online, then pick a slot. You get a confirmation by email.</p>
        <BookingPicker mobileUrl={SITE.bookMobile} onlineUrl={SITE.bookOnline} />
      </section>

      <section className="wrap bk-book" id="save">
        <h2 className="bk-h2">Save us for later</h2>
        <p className="bk-sub">Not ready to notarize yet? We&apos;ll email you our info and prices, plus a contact card for your phone.</p>
        <SaveInfo phone={SITE.phone} phoneHref={SITE.phoneHref} />
      </section>

      <section className="bk-band">
        <div className="wrap bk-cards">
          <div className="bk-card">
            <p className="bk-card-h">In the hospital?</p>
            <p>UF Health Shands, HCA Florida North Florida Hospital, the Malcom Randall VA and more. We come to the bedside, same day or emergency.</p>
            <Link href="/hospital-notary-gainesville">Hospital notary</Link>
          </div>
          <div className="bk-card">
            <p className="bk-card-h">What to have ready</p>
            <p>A current photo ID for every signer and your documents, unsigned. Need witnesses? We can bring them.</p>
            <Link href="/faq">Questions</Link>
          </div>
          <div className="bk-card">
            <p className="bk-card-h">Clear prices</p>
            <p>From $75 scheduled, $125 next day, $200 same day, $275 within the hour.</p>
            <Link href="/pricing">See pricing</Link>
          </div>
        </div>
      </section>

      <section className="wrap bk-foot">
        {!brand && <p className="bk-hand">thanks for stopping by! 🐊</p>}
        <Link href="/" className="bk-more">See everything we do at strattoncollective.org</Link>
      </section>
    </div>
  );
}
