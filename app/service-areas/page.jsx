import Link from "next/link";
import "@/app/city.css";
import { SITE } from "@/lib/site";
import { Hero, CtaBand, Breadcrumbs } from "@/components/ui";
import { TX_TOWNS, TX_COUNTIES } from "@/lib/texasTowns";
import { IMG } from "@/lib/images";


export const metadata = {
  title: "Mobile Notary Service Areas | Austin and Central Texas",
  description: "Mobile notary across Austin, Round Rock, Cedar Park, Pflugerville, Georgetown, Leander, Kyle, Buda, Lakeway, San Marcos, Temple, Waco, San Antonio and more. Online notary anywhere.",
  alternates: { canonical: "/service-areas" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Service Areas", path: "/service-areas" }]} />
      <Hero kicker="Service areas" title="Where we come to you" lead="Mobile notary across Austin and Central Texas, plus online notarization anywhere." image={IMG.houseKeys} />
      <section className="band">
        <div className="wrap">
          {TX_COUNTIES.map((c) => (
            <div className="tx-county" key={c}>
              <h2>{c} County</h2>
              <div className="chips">
                {TX_TOWNS.filter((t) => t.county === c).map((t) => <Link className="chip" key={t.slug} href={`/${t.slug}`}>{t.name}</Link>)}
              </div>
            </div>
          ))}
          <p>Don't see your town? Call or text <a href={SITE.phoneHref}>{SITE.phone}</a>. We may still have a notary near you.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
