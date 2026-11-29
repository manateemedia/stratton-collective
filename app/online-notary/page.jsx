import { Hero, Split, Reviews, Steps, Faq, CtaBand, Breadcrumbs } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import ConnectButton from "@/components/connect/ConnectButton";

export const metadata = {
  title: "Online Notary Texas | Notarize by Video in Minutes",
  description: "Texas online notarization by live video. Sign from anywhere in the US or abroad, 7 days a week. Most sessions under 15 minutes. Book now.",
  alternates: { canonical: "/online-notary" },
};

const faqs = [
  ["What is an online notary?", "A Texas commissioned online notary who notarizes your document over a secure live video call instead of in person."],
  ["Is online notarization legal?", "Yes. Texas law allows online notarization by notaries commissioned by the Texas Secretary of State as online notaries. Most documents work this way. A few, like wills, have extra rules, so ask us first."],
  ["What do I need?", "A phone or computer with a camera and microphone, a steady internet connection, a valid government photo ID and your document as a PDF."],
  ["How fast can I get it done?", "Often the same day. The session usually takes under 15 minutes and you download the notarized PDF right after."],
  ["Can I use it if I live in another state or country?", "Yes, you can sign from anywhere. Check that whoever receives your document accepts electronic notarization."],
  ["Is my information safe?", "Yes. Sessions run on an encrypted platform with identity checks, and the recording is kept securely for five years as Texas law requires."],
  ["What if I am not good with computers?", "We walk you through each step. If it is not working, we can switch you to a mobile visit in the Austin area."],
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Online Notary", path: "/online-notary" }]} />
      <Hero primary="online" kicker="Remote online notarization" title="Get notarized online in minutes" lead="A live video session with a Texas commissioned online notary. Sign from home, work or anywhere in the world." image={IMG.videoCall}>
        <ConnectButton offlineHref={SITE.bookOnline} offlineLabel="Book an online notary time" className="hero-connect" />
      </Hero>
      <Reviews />
      <section className="band">
        <div className="wrap">
          <h2>The online notary process</h2>
          <Steps items={[
            ["Schedule a time", "Pick a slot online. You get a link and a short checklist by email."],
            ["Join the video call", "Upload your document, confirm your identity and sign electronically while we watch."],
            ["Download your documents", "Your notarized PDF is ready right after the session."],
          ]} />
        </div>
      </section>
      <Split image={IMG.laptopCall} title="Who uses online notary" tone="tone-mist">
        <ul>
          <li>Family members out of state who need to sign a Texas document</li>
          <li>New Austin employees completing onboarding forms before they move</li>
          <li>Parents signing travel consent letters from work</li>
          <li>People handling paperwork for a Texas property or estate from another state</li>
          <li>Anyone who would rather not drive across town</li>
        </ul>
        <a className="btn btn-ink" href={SITE.bookOnline}>Book online notary</a>
      </Split>
      <Faq items={faqs} />
      <CtaBand title="Ready to sign online?" />
    </>
  );
}
