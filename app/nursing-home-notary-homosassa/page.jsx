import { Hero, Split, Pricing, Reviews, Faq, CtaBand, Breadcrumbs, FacilityList, PlaceTiles } from "@/components/ui";
import { IMG } from "@/lib/images";

export const metadata = {
  title: "Nursing Home and Assisted Living Notary Homosassa FL",
  description: "Mobile notary at Homosassa nursing homes, rehab centers, assisted living, memory care and hospice communities across Citrus and Hernando counties.",
  alternates: { canonical: "/nursing-home-notary-homosassa" },
};

const faqs = [
  ["Can you notarize for a resident with dementia?", "Only if the resident understands what they are signing at the time we meet. If we have doubts we will not notarize, which protects the family from challenges later. Morning visits often work best."],
  ["Do you coordinate with facility staff?", "Yes. We check in at the front desk, follow visitor rules and work around meals, therapy and medication times."],
  ["Can family members sign from out of town?", "Yes. They can join by video with online notarization while we are with the resident in person, or sign separately."],
  ["Do you bring witnesses?", "Yes, if your document needs them. Facility staff are often not allowed to witness, so we bring our own for $40 each. Florida powers of attorney, wills and healthcare surrogate forms all need two witnesses."],
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Places we go", path: "/places" }, { name: "Nursing homes and assisted living", path: "/nursing-home-notary-homosassa" }]} />
      <Hero kicker="Nursing home notary" title="Notary at nursing homes and assisted living in Homosassa" lead="We come to the resident's room, patiently and on their schedule. Witnesses included on request." image={IMG.seniorCouple} />
      <Reviews count={3} />
      <section className="band">
        <div className="wrap">
          <h2>Care communities we visit</h2>
          <p className="muted section-lead">We go to every kind of care community across Citrus County and the Nature Coast. Tell us the name and room number when you book.</p>
          <ul>
            <li>Skilled nursing and rehabilitation centers</li>
            <li>Assisted living and memory care communities</li>
            <li>Independent living and continuing care retirement communities</li>
            <li>Hospice care, at a facility or at home</li>
            <li>Group homes and personal care homes</li>
          </ul>
          <p className="disclaimer">We are an independent mobile notary and are not affiliated with these facilities.</p>
        </div>
      </section>
      <Split image={IMG.holdingHands} title="What residents and families sign" tone="tone-mist">
        <ul>
          <li>Powers of attorney and healthcare surrogate forms</li>
          <li>Living wills and other advance directives</li>
          <li>Wills, trusts and self-proving affidavits</li>
          <li>Admission, Medicaid and financial forms that require a notary</li>
          <li>Vehicle titles and property deeds when a home is sold</li>
        </ul>
      </Split>
      <Pricing />
      <Faq items={faqs} />
      <PlaceTiles title="Other places we go" />
      <CtaBand />
    </>
  );
}
