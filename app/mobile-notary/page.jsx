import { Hero, Split, Pricing, DocTiles, PlaceTiles, Reviews, Steps, Faq, CtaBand, AreaLinks, Breadcrumbs } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import { Guarantee, ValueStack, GUARANTEE } from "@/components/Offer";

export const metadata = {
  title: { absolute: `Mobile Notary Gainesville FL | From $75 | ${SITE.rating} Stars` },
  description: `Mobile notary in Gainesville, FL who comes to your home, office, hospital or jail. From $75, same day available, emergency within the hour. ${SITE.rating} stars from ${SITE.reviewCount} Google reviews. Call (352) 443-6272.`,
  alternates: { canonical: "/mobile-notary" },
};

const faqs = [
  GUARANTEE.faq,
  ["Where will you meet me?", "Anywhere that works for you: your home, office, a coffee shop, a hospital room, an assisted living community or a jail. We serve all of Alachua County and travel farther by appointment."],
  ["Do you bring witnesses?", "Yes. Many Florida documents, like powers of attorney, wills and deeds, need two witnesses. We bring them for $40 each."],
  ["Can you print my documents?", "Yes. Email them before the appointment and we print up to 20 pages free."],
  ["What ID is accepted?", "A current driver license, state ID, passport or military ID. Florida accepts some other forms too. Ask us if you are not sure."],
  ["Do you charge for travel?", "Travel is built into the appointment price, which depends on how soon you need us and how far we drive. You see it before you book."],
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Mobile Notary", path: "/mobile-notary" }]} />
      <Hero kicker="Mobile notary" title="Mobile notary in Gainesville, FL" lead="We come to you, from $75. Same day appointments most days, emergency service within the hour, evenings and weekends. We bring the stamp, the printer and the witnesses." image={IMG.manSigning} />
      <Reviews />
      <section className="band">
        <div className="wrap">
          <h2>How a mobile appointment works</h2>
          <Steps items={[
            ["Book online or call", "Choose a time and tell us what you are signing. We call to confirm within the hour."],
            ["We travel to you", "Your home, office, hospital or anywhere in Alachua County."],
            ["Sign with confidence", "We check ID, witness the signing, stamp and record it in our journal."],
          ]} />
        </div>
      </section>
      <ValueStack only="In person" tone="tone-mist" title="Everything you get with a mobile visit" />
      <Guarantee />
      <Pricing />
      <DocTiles />
      <PlaceTiles />
      <AreaLinks />
      <Faq items={faqs} />
      <CtaBand />
    </>
  );
}
