import { Hero, Split, Reviews, CtaBand, Breadcrumbs } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "About The ATX Notary | Austin Mobile Notary Nicolette Stratton",
  description: `The ATX Notary is an Austin mobile and online notary run by Nicolette Stratton. Texas Notary ID ${SITE.notaryId}, bonded and insured, certified loan signing agent.`,
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
      <Hero kicker="About us" title="An Austin notary who comes to you" lead="The ATX Notary is run by Nicolette Stratton, who also runs Stratton Collective, a 5-star mobile notary in Gainesville, Florida. Now she brings the same care to Austin families, hospital patients and real estate professionals." image={IMG.writingClose} />
      <Reviews count={3} />
      <Split image={IMG.brassSeal} title="Credentials">
        <ul>
          <li>Commissioned Texas notary public, Notary ID {SITE.notaryId}, commission expires {SITE.commissionExpires}</li>
          <li>Texas online notary for remote notarization by video</li>
          <li>Bonded: $10,000 Texas notary bond through {SITE.bondCompany}</li>
          <li>Insured</li>
          <li>Certified notary signing agent for loan closings</li>
          <li>A record book entry for every notarization, as Texas law requires</li>
        </ul>
        <p className="small muted">You can confirm any Texas notary's commission with the Texas Secretary of State.</p>
      </Split>
      <Split image={IMG.officeMeeting} title="Local to Austin" flip tone="tone-mist">
        <p>Nicolette lives in Austin. She knows the hospitals, the title companies and how long it really takes to get across town on I-35 and MoPac. That is why we can usually be there the same day.</p>
      </Split>
      <CtaBand />
    </>
  );
}
