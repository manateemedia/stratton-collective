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
import ReviewStrip, { StarBar } from "./ReviewStrip";
import { huntOpen } from "@/lib/hunt";
import { STICKERS } from "@/lib/infoEmail";
import { MANATEE, MANATEE_FLIPPER } from "@/components/ui";

// Landing page for the QR stickers. Point every printed QR code here, never straight at Calendly,
// so booking links can change without reprinting. Kept out of the sitemap and search results.
// Each sticker's QR code adds ?s=postcard, ?s=zone or ?s=manatee; the hero changes to match the sticker,
// and the code rides along to the Save for later and Sticker Hunt forms so we know which design was scanned.
export const metadata = {
  title: "Book a Notary in Homosassa | The No Wait Notary",
  description: "Book a mobile notary who comes to you, or an online notary by video. Homosassa, 7 days, 6am to 10pm.",
  alternates: { canonical: "/book" },
  robots: { index: false, follow: true },
};

const Manatee = ({ style }) => (
  <svg viewBox="50 76 122 52" className="bk-manatee" style={style} aria-hidden="true"><path d={MANATEE} /><path d={MANATEE_FLIPPER} /></svg>
);

const PALM = "M31,88 C33,60 34,40 30,22 M30,22 C20,12 8,14 2,22 C12,18 22,20 30,24Z M30,22 C40,10 52,12 58,20 C48,17 38,19 30,24Z M30,22 C24,6 14,2 6,4 C16,8 24,14 30,24Z M30,22 C36,6 46,2 54,6 C44,8 36,14 30,24Z M30,22 C22,28 18,38 18,46 C22,36 26,30 31,25Z M30,22 C38,28 44,36 44,46 C40,36 35,30 30,25Z";
const Palm = ({ style }) => <svg viewBox="0 0 60 90" className="bk-palm" style={style} aria-hidden="true"><path d={PALM} /></svg>;

const HERO = {
  postcard: { cls: "bk-postcard", kicker: "Greetings from", h1: "Homosassa", lead: "Old Florida charm, no-wait notary. We come to your home, dock or hospital room anywhere in Citrus County, or meet you on video in minutes." },
  zone: { cls: "bk-zone", kicker: "Manatee zone:", h1: "No Wait Notary", lead: "Mobile and online notary in Homosassa and all of Citrus County. We come to your home, dock or hospital room, or meet you on video in minutes." },
  manatee: { cls: "bk-heyman", kicker: "Hey Manatee!", h1: "Need a notary?", lead: "Slow swimmers, fast notaries. We come to y'all anywhere in Citrus County, or meet you on video in minutes." },
};

export default async function Page({ searchParams }) {
  const sp = (await searchParams) || {};
  const s = STICKERS[sp.s] ? sp.s : "zone";
  const h = HERO[s];
  const fast = HOSPITALS.filter((h) => h.withinHour).map((h) => h.short);
  return (
    <div className="bk">
      <ScanPing />
      <section className={`bk-hero ${h.cls}`}>
        <div className="bk-sun" aria-hidden="true" />
        {s === "zone" && <div className="bk-sign" aria-hidden="true"><b>MANATEE ZONE</b><span>NO WAKE · NO WAIT</span></div>}
        {s === "postcard" && <><div className="bk-sunball" aria-hidden="true" />{[[60, 6, 200], [63, 9, 150], [66, 12, 100]].map(([t, r, w], i) => <span key={i} className="bk-glint" aria-hidden="true" style={{ top: `${t}%`, right: `calc(8% + ${150 - w / 2}px)`, width: w }} />)}<Palm style={{ right: "4%", bottom: 0, width: 120 }} /><Palm style={{ right: "18%", bottom: 0, width: 80, transform: "scaleX(-1)" }} /></>}
        {s === "manatee" && <><img className="bk-mascot" src="/manatee-notary.png" alt="" aria-hidden="true" />{[[14, 30, 18], [22, 70, 12], [9, 110, 10], [30, 40, 8]].map(([r, t, d], i) => <span key={i} className="bk-bubble" style={{ right: `${r}%`, top: t, width: d, height: d }} />)}</>}
        {s !== "postcard" && <><Manatee style={{ right: s === "manatee" ? "36%" : "8%", bottom: 34, width: s === "manatee" ? 90 : 150 }} /><Manatee style={{ right: "30%", bottom: 12, width: 80, transform: "scaleX(-1)" }} /></>}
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
            <li>Florida notary, bonded and insured</li>
            <li>Witnesses brought along</li>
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


      {huntOpen() && (
        <section className="wrap hunt-wrap" id="win">
          <HuntForm />
        </section>
      )}

      <section className="wrap bk-foot">
        <p className="bk-hand">thanks for scanning! 🌊</p>
        <p className="small muted">{SITE.commissionText}</p>
        <Link href="/" className="bk-more">See everything we do at thehomosassanotary.com</Link>
      </section>
    </div>
  );
}
