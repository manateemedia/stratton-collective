import Link from "next/link";
import { HomeHero, ThatEasy, Split, PlaceTiles, Reviews, Pricing, Faq, CtaBand, AreaLinks, MANATEE, MANATEE_FLIPPER } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import { Guarantee, ValueStack, GUARANTEE } from "@/components/Offer";
import { HowItWorks } from "@/components/HowItWorks";

export const metadata = {
  title: { absolute: "Mobile Notary Homosassa FL | Same Day, 7 Days | The Homosassa Notary" },
  description:
    "Homosassa mobile and online notary. We come to your home, office or hospital room the same day, or notarize online by video. Florida commissioned, bonded and insured. Call (352) 443-6272.",
  alternates: { canonical: "/" },
};

const faqs = [
  ["How fast can a mobile notary get to me in Homosassa?", "Most days we can be there the same day, often within a few hours. For emergencies we offer service within the hour. Call or text to confirm."],
  ["How much does a mobile notary cost in Homosassa?", "Scheduled visits start at $75. Next day starts at $125, same day is $200 flat and emergency service within the hour is $275 flat. Witnesses are $40 each in person."],
  ["What do I need to bring?", "A current government photo ID such as a driver license or passport, and your documents unsigned. Do not sign before we arrive. If your document needs witnesses, we can bring them."],
  ["Can you come to the hospital?", "Yes. We visit patients at TGH Crystal River, HCA Florida Citrus Hospital in Inverness, HCA Florida Oak Hill and the TGH hospitals in Brooksville and Spring Hill, plus nursing homes and assisted living. The signer must be alert and able to understand what they are signing."],
  GUARANTEE.faq,
  ["Can I get notarized online instead?", "Yes. Florida allows online notarization by a commissioned Florida online notary over live video. You need a phone or computer with a camera, a valid ID and your document as a PDF."],
  ["Are you licensed, bonded and insured?", `Yes. ${SITE.commissionText}`],
  ["Is there a notary open on weekends in Homosassa?", "Yes. We are open 7 days a week, 6am to 10pm, including weekends and most holidays."],
];

export default function Home() {
  return (
    <>
      <HomeHero />
      <HowItWorks />
      <Reviews />
      <ThatEasy />
      <Guarantee />
      <PlaceTiles />

      <section className="springs-band" aria-label="Local to Homosassa">
        <svg className="springs-manatee" viewBox="50 76 122 52" aria-hidden="true"><path d={MANATEE} /><path d={MANATEE_FLIPPER} /></svg>
        <div className="wrap springs-in">
          <p className="springs-kicker">From Old Homosassa to Kings Bay</p>
          <h2>Local to the springs</h2>
          <p>We travel everywhere. Whether you are on the river in Old Homosassa, in Sugarmill Woods, at a dock on Kings Bay or in a hospital bed in Inverness, a local notary can usually be there the same day. Snowbirds, boaters and families up north can sign online by video.</p>
          <ul className="springs-towns">
            {["Homosassa", "Crystal River", "Inverness", "Lecanto", "Beverly Hills", "Citrus Springs", "Hernando", "Weeki Wachee"].map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <svg className="springs-wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" /></svg>
      </section>


      <Split image={IMG.stampOnDoc} title="Mobile notary: we drive to you" tone="tone-mist">
        <p>Homes, offices, coffee shops, hospitals, senior living and jails across Homosassa, Crystal River, Inverness, Lecanto and the rest of Citrus County. We bring the stamp, a printer and, when you need them, witnesses.</p>
        <p>Scheduled visits start at $75, and same day service is available most days.</p>
        <div className="cta-row">
          <a className="btn btn-ink" href={SITE.bookMobile}>Book mobile notary</a>
          <Link className="btn btn-line" href="/mobile-notary">How mobile works</Link>
        </div>
      </Split>

      <Split image={IMG.videoCall} title="Online notary: sign from anywhere" flip>
        <p>Can't meet in person? Join a secure video call with a Florida online notary from your phone or laptop. Most sessions take under 15 minutes and your notarized PDF is ready right after.</p>
        <p>Perfect for out of state family members, busy professionals and travelers.</p>
        <div className="cta-row">
          <a className="btn btn-ink" href={SITE.bookOnline}>Book online notary</a>
          <Link className="btn btn-line" href="/online-notary">How online works</Link>
        </div>
      </Split>

      <Split image={IMG.hospitalRoom} title="Hospital notary within 1 hour" tone="tone-mist">
        <p>When someone you love is at TGH Crystal River or HCA Florida Citrus Hospital, we can be at the bedside within 1 hour. Powers of attorney, healthcare surrogates, living wills and HIPAA forms, with two witnesses brought along, handled calmly and kindly.</p>
        <div className="cta-row">
          <Link className="btn btn-ink" href="/tgh-crystal-river-hospital-notary">TGH Crystal River notary</Link>
          <Link className="btn btn-line" href="/hospital-notary-homosassa">All hospitals we visit</Link>
        </div>
      </Split>

      <ValueStack />

      <Pricing tone="tone-mist" />

      <Split image={IMG.houseKeys} title="Real estate closings and loan signings">
        <p>Certified loan signing agent for Homosassa title companies, lenders, buyers and sellers. Purchases, refinances and deeds, with dual tray printing and fast scan backs.</p>
        <Link className="btn btn-line" href="/real-estate">Loan signing details</Link>
      </Split>

      <Split image={IMG.officeMeeting} title="Licensed, bonded and insured" flip tone="tone-mist">
        <p>{SITE.commissionText}</p>
        <p>You can confirm any Florida notary's commission on the Florida Department of State notary search.</p>
        <Link className="btn btn-line" href="/about">About Tara</Link>
      </Split>

      <AreaLinks />
      <Faq items={faqs} />
      <CtaBand />
    </>
  );
}
