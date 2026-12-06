import "@fontsource/shrikhand/400.css";
import "@fontsource/caveat-brush/400.css";
import "./book.css";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { HOSPITALS } from "@/lib/places";
import BookingPicker from "./BookingPicker";
import SaveInfo from "./SaveInfo";
import HuntForm from "./HuntForm";
import ScanPing from "./ScanPing";
import { huntOpen } from "@/lib/hunt";

// Landing page for the QR stickers. Point every printed QR code here, never straight at Calendly,
// so booking links can change without reprinting. Kept out of the sitemap and search results.
export const revalidate = 3600;
export const metadata = {
  title: "Book a Notary in Austin | Keep Austin Notarized",
  description: "Book a mobile notary who comes to you, or an online notary by video. Austin, 7 days, 8am to 8pm.",
  alternates: { canonical: "/book" },
  robots: { index: false, follow: true },
};

const BAT = "M0,6 C2,2 5,1 7,4 C8,2 9,2 10,4 C11,2 12,2 13,4 C15,1 18,2 20,6 C17,5 15,6 14,8 C12,7 11,8 10,10 C9,8 8,7 6,8 C5,6 3,5 0,6 Z";
const Bat = ({ style }) => <svg viewBox="0 0 20 11" className="bk-bat" style={style} aria-hidden="true"><path d={BAT} /></svg>;

export default function Page() {
  const fast = HOSPITALS.filter((h) => h.withinHour).map((h) => h.short);
  return (
    <div className="bk">
      <ScanPing />
      <section className="bk-hero">
        <div className="bk-sun" aria-hidden="true" />
        <Bat style={{ right: "12%", top: 28, width: 46, transform: "rotate(-10deg)" }} />
        <Bat style={{ right: "4%", top: 70, width: 30, transform: "rotate(8deg)" }} />
        <Bat style={{ right: "20%", top: 96, width: 22 }} />
        <div className="wrap bk-hero-in">
          <p className="bk-kicker">Keep Austin</p>
          <h1 className="bk-h1">Notarized</h1>
          <p className="bk-lead">Mobile notary and online notary in Austin. We come to you, y&apos;all, or meet you on video in minutes.</p>
          <div className="bk-ctas">
            <a className="bk-btn bk-btn-main" href="#book">Book a time</a>
            <a className="bk-btn bk-btn-call" href={SITE.phoneHref}>Call {SITE.phone}</a>
            <a className="bk-btn bk-btn-text" href={SITE.smsHref}>Text us</a>
          </div>
          <p className="bk-later"><a href="#save">Not ready to notarize yet? Save us for later</a></p>
          <ul className="bk-chips">
            <li>Open 7 days, 8am to 8pm</li>
            <li>From $75, we come to you</li>
            <li>Texas notary, bonded and insured</li>
          </ul>
        </div>
      </section>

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
