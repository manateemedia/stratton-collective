import { Hero, Split, Pricing, DocTiles, PlaceTiles, Reviews, Steps, Faq, CtaBand, AreaLinks, Breadcrumbs } from "@/components/ui";
import { IMG } from "@/lib/images";
import { Guarantee, ValueStack, GUARANTEE } from "@/components/Offer";

export const metadata = {
  title: "Mobile Notary Austin TX | We Come to You Today",
  description: "Mobile notary in Austin and the surrounding metro. Same day and emergency within the hour. Homes, offices, hospitals, jails. From $75. Book online or call (352) 443-6272.",
  alternates: { canonical: "/mobile-notary" },
};

const faqs = [
  GUARANTEE.faq,
  ["Where will you meet me?", "Anywhere that works for you: your home, office, a coffee shop, a hospital room, an assisted living community or a jail. We serve Austin, Round Rock, Cedar Park, Pflugerville, Georgetown, Leander, Kyle, Buda, Lakeway, Bee Cave and Manor, and travel farther by appointment."],
  ["Do you bring witnesses?", "Yes. Texas wills need two witnesses, and some banks and attorneys ask for witnesses on other documents. We bring them for $30 each."],
  ["Can you print my documents?", "Yes. Email them before the appointment and we print up to 20 pages free."],
  ["What ID is accepted?", "A current driver license, state ID, passport or military ID. Texas also allows identification by a credible witness in some cases. Ask us if you are not sure."],
  ["Do you charge for travel?", "Travel is built into the appointment price, which depends on how soon you need us and how far we drive. You see it before you book."],
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Mobile Notary", path: "/mobile-notary" }]} />
      <Hero kicker="Mobile notary" title="Notarized today, at your door in Austin" lead="Same day appointments most days, emergency service within the hour, evenings and weekends. We bring the stamp, the printer and witnesses if you need them." image={IMG.manSigning} />
      <Reviews />
      <section className="band">
        <div className="wrap">
          <h2>How a mobile appointment works</h2>
          <Steps items={[
            ["Book online or call", "Choose a time and tell us what you are signing. We call to confirm within the hour."],
            ["We travel to you", "Your home, office, hospital or anywhere in the Austin area."],
            ["Sign with confidence", "We check ID, witness the signing, stamp and record it in our Texas notary record book."],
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
