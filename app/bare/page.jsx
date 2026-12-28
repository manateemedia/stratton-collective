import { SITE } from "@/lib/site";
import { PARTNERS } from "@/lib/partners";
import { Steps, Faq, Reviews } from "@/components/ui";
import "./bare.css";

const CODE = "BARENUTRITION";
const P = PARTNERS[CODE];

export const metadata = {
  title: `Book a notary with code ${CODE}`,
  description: "Online by video from your phone, or in person across Florida and the Austin area.",
  alternates: { canonical: "/bare" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <section className="pc-hero">
        <div className="wrap narrow">
          <p className="pc-code"><span>Code applied</span><b>{CODE}</b></p>
          <h1>Need something notarized?</h1>
          <p className="lead">Sign online by video from your phone, from $50. Or we come to you anywhere in Florida and around Austin, Texas, from $75.</p>
          {P.clientOffer && <p className="pc-offer">{P.clientOffer} with this code.</p>}
          <div className="cta-row">
            <a className="btn btn-call" href={SITE.bookOnline}>Book online notary</a>
            <a className="btn btn-paper" href={SITE.bookMobile}>Book mobile notary</a>
          </div>
          <p className="pc-disclose">{P.partner} earns {P.share} of your booking (before tax) when you use this code, and can choose to donate it.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>How it works</h2>
          <Steps items={[
            ["Tell us what you're signing", "A few quick questions. Your code is already in."],
            ["Pick a time", "Open 7 days, 6am to 10pm. A $25 deposit holds your spot and goes toward your total."],
            ["Get it notarized", "On video, or at your home, office or hospital room."],
          ]} />
        </div>
      </section>
      <Reviews />
      <Faq title="About the code" items={[
        ["Do I need to type the code?", "No. Opening this page adds it, and it stays on this phone for 30 days. If you book from another device, type it in the booking chat where it asks for your name."],
        ["What if I call or text instead?", `That works too. Tell us the code is ${CODE} and we will add it to your booking.`],
      ]} />
    </>
  );
}
