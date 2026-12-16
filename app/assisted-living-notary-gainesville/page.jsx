import Link from "next/link";
import { Hero, Split, Pricing, Reviews, Faq, CtaBand, Breadcrumbs, FacilityList, PlaceTiles, JsonLd } from "@/components/ui";
import { careByKinds } from "@/lib/carehomes";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Assisted Living Notary Gainesville FL | Memory Care Visits",
  description: "Mobile notary at Gainesville assisted living and memory care: The Village, The Windsor, The Gables, The Glenwood, Oak Hammock and more. Witnesses brought for you. 7 days, 6am to 10pm.",
  alternates: { canonical: "/assisted-living-notary-gainesville" },
};

const faqs = [
  ["Can you notarize for a resident with memory loss?", "Only if the resident understands what they are signing when we meet. If we have doubts, we will not notarize, which protects the family from challenges later. Late morning is often the best time for residents in memory care."],
  ["Can staff at the community be witnesses?", "Many communities do not allow it. We bring two witnesses for $40 each, and they meet Florida's rule that at least one witness for a health care surrogate or living will is not a spouse or blood relative."],
  ["Can family members sign from out of town?", "Yes. They can sign their own documents online by video while we are with the resident in person."],
  ["Do you work with the community's office?", "Yes. We check in at the front desk, follow visitor rules and plan around meals, activities and medication times. Administrators and social workers can call or text us directly for residents and families."],
  ["How fast can you come?", "Most days we can be there the same day. Scheduled visits start at $75, same day is $200 flat."],
];

export default function Page() {
  const communities = careByKinds("ccrc", "assisted", "memory");
  return (
    <>
      <Breadcrumbs items={[{ name: "Places we go", path: "/places" }, { name: "Assisted living and memory care", path: "/assisted-living-notary-gainesville" }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", serviceType: "Mobile notary for assisted living and memory care", name: "Assisted living notary in Gainesville, FL", provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "AdministrativeArea", name: "Alachua County, FL" } }} />
      <Hero kicker="Assisted living notary" title="Notary visits at Gainesville assisted living and memory care" lead="We come to the resident's apartment, on their schedule, and bring witnesses when the document needs them." image={IMG.holdingHands} />
      <Reviews count={3} />
      <section className="band">
        <div className="wrap">
          <h2>Assisted living and memory care communities we visit</h2>
          <p className="muted section-lead">Pick a community for directions, check-in tips and what families usually sign there. Don't see yours? We go to every assisted living, memory care and adult family care home in Alachua County.</p>
          <FacilityList items={communities} />
          <p className="disclaimer">We are an independent mobile notary and are not affiliated with these communities.</p>
        </div>
      </section>
      <Split image={IMG.seniorCouple} title="What residents and families sign" tone="tone-mist">
        <ul>
          <li>Durable powers of attorney, signed with two witnesses and a notary</li>
          <li>Health care surrogate designations and living wills, which need two witnesses</li>
          <li>Wills and self-proving affidavits</li>
          <li>Deeds and closing papers when the family home is sold</li>
          <li>Vehicle titles, VIN verifications and the vehicle power of attorney when the car is sold</li>
          <li>Bank, insurance, pension and benefits forms that ask for a notary</li>
        </ul>
      </Split>
      <section className="band">
        <div className="wrap narrow">
          <h2>How a visit works</h2>
          <ul>
            <li><strong>Before:</strong> fill in the documents but leave them unsigned, and find the resident's ID. If the ID is lost or expired, tell us when you book and we will plan for credible witnesses.</li>
            <li><strong>At the community:</strong> we check in at the front desk and meet in the resident's apartment or a quiet common room.</li>
            <li><strong>With the resident:</strong> we talk with them first to make sure they understand and are signing willingly. We never rush.</li>
            <li><strong>Family elsewhere:</strong> they can sign their part online by video the same day.</li>
          </ul>
          <p>Helpful guides: <Link href="/guides/florida-designation-of-health-care-surrogate-form">signing a health care surrogate form</Link>, <Link href="/guides/does-a-living-will-need-to-be-notarized-in-florida">living will rules</Link>, and <Link href="/guides/how-to-notarize-a-power-of-attorney-in-florida">notarizing a power of attorney</Link>. Looking for a nursing home or rehab center? See <Link href="/nursing-home-notary-gainesville">nursing home notary</Link>.</p>
        </div>
      </section>
      <Pricing />
      <Faq items={faqs} />
      <PlaceTiles title="Other places we go" />
      <CtaBand />
    </>
  );
}
