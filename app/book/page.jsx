import "@fontsource/shrikhand/400.css";
import "@fontsource/caveat-brush/400.css";
import "@fontsource/rye/400.css";
import "@fontsource/bagel-fat-one/400.css";
import "./book.css";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { HOSPITALS } from "@/lib/places";
import BookingPicker from "./BookingPicker";
import SaveInfo from "./SaveInfo";
import HuntForm from "./HuntForm";
import ScanPing from "./ScanPing";
import ReviewStrip, { StarBar } from "./ReviewStrip";
import { huntOpen } from "@/lib/hunt";
import { STICKERS } from "@/lib/infoEmail";

// Landing page for the QR stickers. Point every printed QR code here, never straight at Calendly,
// so booking links can change without reprinting. Kept out of the sitemap and search results.
// Newer stickers add ?s=sunset, ?s=howdy or ?s=weird to the same /book address; the top of the page
// changes to match the sticker. Older stickers (plain /book) keep the original Keep Austin Notarized look.
export const metadata = {
  title: "Book a Notary in Austin | Keep Austin Notarized",
  description: "Book a mobile notary who comes to you, or an online notary by video. Austin, 7 days, 6am to 10pm.",
  alternates: { canonical: "/book" },
  robots: { index: false, follow: true },
};

const BAT = "M0,6 C2,2 5,1 7,4 C8,2 9,2 10,4 C11,2 12,2 13,4 C15,1 18,2 20,6 C17,5 15,6 14,8 C12,7 11,8 10,10 C9,8 8,7 6,8 C5,6 3,5 0,6 Z";
const Bat = ({ style }) => <svg viewBox="0 0 20 11" className="bk-bat" style={style} aria-hidden="true"><path d={BAT} /></svg>;

const HERO = {
  sunset: { cls: "", kicker: "Keep Austin", h1: "Notarized", lead: "Mobile notary and online notary in Austin. We come to you, y'all, or meet you on video in minutes." },
  howdy: { cls: "bk-howdy", kicker: "★ Howdy! ★", h1: "Y'all need a notary?", lead: "Mobile notary and online notary in Austin. We ride out to your home, office or hospital room, or meet you on video in minutes." },
  weird: { cls: "bk-weird", kicker: "Weirdly fast", h1: "Notary", lead: "Mobile and online notary in Austin, as fast as the Congress Avenue bats at dusk. We come to y'all, or meet you on video in minutes." },
};

export default async function Page({ searchParams }) {
  const sp = (await searchParams) || {};
  const s = STICKERS[sp.s] ? sp.s : "sunset";
  const h = HERO[s] || HERO.sunset;
  const fast = HOSPITALS.filter((h) => h.withinHour).map((h) => h.short);
  return (
    <div className="bk">
      <ScanPing />
      <section className={`bk-hero ${h.cls}`}>
        {(s === "sunset" || !HERO[s]) && <>
          <div className="bk-sun" aria-hidden="true" />
          <Bat style={{ right: "12%", top: 28, width: 46, transform: "rotate(-10deg)" }} />
          <Bat style={{ right: "4%", top: 70, width: 30, transform: "rotate(8deg)" }} />
          <Bat style={{ right: "20%", top: 96, width: 22 }} />
        </>}
        {s === "howdy" && <>
          <img className="bk-hat" src="/stickers/cowboy-hat.png" alt="" aria-hidden="true" />
          {[[8, 18, 22], [22, 120, 14], [4, 170, 12]].map(([r, t, d], i) => <span key={i} className="bk-star" style={{ right: `${r}%`, top: t, fontSize: d }} aria-hidden="true">★</span>)}
        </>}
        {s === "weird" && <>
          <div className="bk-moon" aria-hidden="true" />
          <Bat style={{ right: "9%", top: 40, width: 50, transform: "rotate(-8deg)" }} />
          <Bat style={{ right: "22%", top: 26, width: 30, transform: "rotate(10deg)" }} />
          <Bat style={{ right: "3%", top: 120, width: 26 }} />
          <Bat style={{ right: "28%", top: 104, width: 20, transform: "rotate(-14deg)" }} />
        </>}
        <div className="wrap bk-hero-in">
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
            <li>Texas notary, bonded and insured</li>
          </ul>
        </div>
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
            <p className="bk-card-h">Hospital? Within 1 hour.</p>
            <p>{fast.join(", ")}. We can be at the bedside within 1 hour.</p>
            <Link href="/hospital-notary-austin">Hospital notary</Link>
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

      {huntOpen() && (
        <section className="wrap hunt-wrap" id="win">
          <HuntForm />
        </section>
      )}

      <section className="wrap bk-foot">
        <p className="bk-hand">thanks for scanning!</p>
        <p className="small muted">{SITE.commissionText}</p>
        <Link href="/" className="bk-more">See everything we do at theatxnotary.com</Link>
      </section>
    </div>
  );
}
