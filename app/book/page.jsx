import "@fontsource/shrikhand/400.css";
import "@fontsource/caveat-brush/400.css";
import "./book.css";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { HOSPITALS } from "@/lib/places";
import BookingPicker from "./BookingPicker";
import SaveInfo from "./SaveInfo";
import { MANATEE, MANATEE_FLIPPER } from "@/components/ui";

// Landing page for the QR stickers. Point every printed QR code here, never straight at Calendly,
// so booking links can change without reprinting. Kept out of the sitemap and search results.
export const revalidate = 3600;
export const metadata = {
  title: "Book a Notary in Homosassa | The No Wait Notary",
  description: "Book a mobile notary who comes to you, or an online notary by video. Homosassa, 7 days, 8am to 8pm.",
  alternates: { canonical: "/book" },
  robots: { index: false, follow: true },
};

const Manatee = ({ style }) => (
  <svg viewBox="50 76 122 52" className="bk-manatee" style={style} aria-hidden="true"><path d={MANATEE} /><path d={MANATEE_FLIPPER} /></svg>
);

export default function Page() {
  const fast = HOSPITALS.filter((h) => h.withinHour).map((h) => h.short);
  return (
    <div className="bk">
      <section className="bk-hero">
        <div className="bk-sun" aria-hidden="true" />
        <div className="bk-sign" aria-hidden="true"><b>NOTARY ZONE</b><span>NO WAKE · NO WAIT</span></div>
        <Manatee style={{ right: "8%", bottom: 34, width: 150 }} />
        <Manatee style={{ right: "30%", bottom: 12, width: 80, transform: "scaleX(-1)" }} />
        <div className="wrap bk-hero-in">
          <p className="bk-kicker">Manatee zone:</p>
          <h1 className="bk-h1">No Wait Notary</h1>
          <p className="bk-lead">Mobile and online notary in Homosassa and all of Citrus County. We come to your home, dock or hospital room, or meet you on video in minutes.</p>
          <div className="bk-ctas">
            <a className="bk-btn bk-btn-main" href="#book">Book a time</a>
            <a className="bk-btn bk-btn-call" href={SITE.phoneHref}>Call {SITE.phone}</a>
            <a className="bk-btn bk-btn-text" href={SITE.smsHref}>Text us</a>
          </div>
          <p className="bk-later"><a href="#save">Not ready to notarize yet? Save us for later</a></p>
          <ul className="bk-chips">
            <li>Open 7 days, 8am to 8pm</li>
            <li>From $75, we come to you</li>
            <li>Florida notary, bonded and insured</li>
            <li>Witnesses brought along</li>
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
            <Link href="/hospital-notary-homosassa">Hospital notary</Link>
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
        <p className="bk-hand">thanks for scanning! 🌊</p>
        <p className="small muted">{SITE.commissionText}</p>
        <Link href="/" className="bk-more">See everything we do at thehomosassanotary.com</Link>
      </section>
    </div>
  );
}
