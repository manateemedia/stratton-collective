import Link from "next/link";
import { HomeHero, ThatEasy, Split, PlaceTiles, Reviews, Pricing, Faq, CtaBand, AreaLinks } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import { Guarantee, ValueStack, GUARANTEE } from "@/components/Offer";
import { HowItWorks } from "@/components/HowItWorks";

export const metadata = {
  title: { absolute: "Notary Austin TX | Same Day Notary Near You | The ATX Notary" },
  description:
    "Need a notary near you in Austin, TX? We come to your home, office or hospital room the same day, or notarize online by video. Texas commissioned, bonded and insured. Call (352) 443-6272.",
  alternates: { canonical: "/" },
};

const faqs = [
  ["How fast can a mobile notary get to me in Austin?", "Most days we can be there the same day, often within a few hours. For emergencies we offer service within the hour. Call or text to confirm."],
  ["How much does a mobile notary cost in Austin?", "Scheduled visits start at $75. Next day starts at $125, same day is $200 flat and emergency service within the hour is $275 flat. Witnesses are $40 each in person."],
  ["What do I need to bring?", "A current government photo ID such as a driver license or passport, and your documents unsigned. Do not sign before we arrive. If your document needs witnesses, we can bring them."],
  ["Can you come to the hospital?", "Yes. We visit patients at Dell Seton, St. David's, Ascension Seton, Dell Children's, Heart Hospital of Austin and senior living communities. The signer must be alert and able to understand what they are signing."],
  GUARANTEE.faq,
  ["Can I get notarized online instead?", "Yes. Texas allows online notarization by a commissioned Texas online notary over live video. You need a phone or computer with a camera, a valid ID and your document as a PDF."],
  ["Are you licensed, bonded and insured?", `Yes. ${SITE.commissionText}`],
  ["Where can I find a notary near me in Austin?", "You do not have to go anywhere. One of our notaries comes to your home, office, hospital room or a coffee shop near you, often the same day. If you would rather not wait, you can be notarized online by video in about 15 minutes."],
  ["Is there a notary open on weekends in Austin?", "Yes. We are open 7 days a week, 6am to 10pm, including weekends and most holidays."],
];

export default function Home() {
  return (
    <>
      <HomeHero />
      <HowItWorks />
      <Reviews />
      <ThatEasy />
      <Guarantee />
      <PlaceTiles local />

      <Split image={IMG.stampOnDoc} title="Mobile notary: we drive to you" tone="tone-mist">
        <p>Homes, offices, coffee shops, hospitals, senior living and jails across Austin, Round Rock, Georgetown, San Antonio, Waco and anywhere else in Texas. We bring the stamp, a printer and, when you need them, witnesses.</p>
        <p>Scheduled visits start at $75, and same day service is available most days.</p>
        <div className="cta-row">
          <a className="btn btn-ink" href={SITE.bookMobile}>Book mobile notary</a>
          <Link className="btn btn-line" href="/mobile-notary">How mobile works</Link>
        </div>
      </Split>

      <Split image={IMG.videoCall} title="Online notary: sign from anywhere" flip>
        <p>Can't meet in person? Join a secure video call with a Texas online notary from your phone or laptop. Most sessions take under 15 minutes and your notarized PDF is ready right after.</p>
        <p>Perfect for out of state family members, busy professionals and travelers.</p>
        <div className="cta-row">
          <a className="btn btn-ink" href={SITE.bookOnline}>Book online notary</a>
          <Link className="btn btn-line" href="/online-notary">How online works</Link>
        </div>
      </Split>

      <Split image={IMG.hospitalRoom} title="Hospital notary within 1 hour" tone="tone-mist">
        <p>When someone you love is at Dell Seton, St. David's, Ascension Seton, Dell Children's or Heart Hospital of Austin, we can be at the bedside within 1 hour. Powers of attorney, medical powers of attorney, directives to physicians and HIPAA forms, handled calmly and kindly.</p>
        <div className="cta-row">
          <Link className="btn btn-ink" href="/dell-seton-medical-center-notary">Dell Seton notary</Link>
          <Link className="btn btn-line" href="/hospital-notary-austin">All hospitals we visit</Link>
        </div>
      </Split>

      <ValueStack />

      <Pricing tone="tone-mist" />

      <Split image={IMG.houseKeys} title="Real estate closings and loan signings">
        <p>Certified loan signing agent for Austin title companies, lenders, buyers and sellers. Purchases, refinances and deeds, with dual tray printing and fast scan backs.</p>
        <Link className="btn btn-line" href="/real-estate-loan-signing-austin">Loan signing details</Link>
      </Split>

      <Split image={IMG.officeMeeting} title="Licensed, bonded and insured" flip tone="tone-mist">
        <p>{SITE.commissionText}</p>
        <p>You can confirm any Texas notary's commission on the Texas Secretary of State's notary search.</p>
        <Link className="btn btn-line" href="/about">About us</Link>
      </Split>

      <AreaLinks />
      <Faq items={faqs} />
      <CtaBand />
    </>
  );
}
