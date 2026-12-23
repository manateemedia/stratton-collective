import { Hero, Split, Pricing, DocTiles, PlaceTiles, Reviews, Faq, CtaBand, AreaLinks, Breadcrumbs } from "@/components/ui";
import { IMG } from "@/lib/images";
import { Guarantee, ValueStack, GUARANTEE } from "@/components/Offer";
import { HowItWorks } from "@/components/HowItWorks";

export const metadata = {
  title: "Mobile Notary Homosassa FL | We Come to You Today",
  description: "Mobile notary in Homosassa, Crystal River, Inverness and all of Citrus County. Same day and emergency within the hour. Homes, offices, hospitals, jails. From $75. Book online or call (352) 443-6272.",
  alternates: { canonical: "/mobile-notary" },
};

const faqs = [
  GUARANTEE.faq,
  ["Where will you meet me?", "Anywhere that works for you: your home, office, a coffee shop, a hospital room, an assisted living community or a jail. We serve Homosassa, Crystal River, Inverness, Lecanto, Beverly Hills, Citrus Springs, Hernando and Weeki Wachee, and travel farther by appointment."],
  ["Do you bring witnesses?", "Yes. Florida wills, powers of attorney and deeds need two witnesses. We bring them for $40 each."],
  ["Can you print my documents?", "Yes. Email them before the appointment and we print up to 20 pages free."],
  ["What ID is accepted?", "A current driver license, state ID, passport or military ID. Florida also allows identification by a credible witness in some cases. Ask us if you are not sure."],
  ["Do you charge for travel?", "Travel is built into the appointment price, which depends on how soon you need us and how far we drive. You see it before you book."],
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Mobile Notary", path: "/mobile-notary" }]} />
      <Hero kicker="Mobile notary" title="Notarized today, at your door in Homosassa" lead="Same day appointments most days, emergency service within the hour, evenings and weekends. We bring the stamp, the printer and witnesses if you need them." image={IMG.manSigning} />
      <HowItWorks />
      <Reviews />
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
