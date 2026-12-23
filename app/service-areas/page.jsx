import Link from "next/link";
import { Hero, CtaBand, Breadcrumbs } from "@/components/ui";
import { TownPhoto, TownCredit } from "@/components/TownPhoto";
import { TOWNS } from "@/lib/towns";
import { IMG } from "@/lib/images";

export const metadata = {
  title: "Mobile Notary Service Areas | Homosassa, Citrus and Hernando Counties",
  description: "Mobile notary across Homosassa, Crystal River, Inverness, Lecanto, Spring Hill, Brooksville, Dunnellon and more. We come to you, 7 days a week. Online notary anywhere.",
  alternates: { canonical: "/service-areas" },
};

const GROUPS = [
  ["Citrus County", (t) => t.county === "Citrus County"],
  ["Hernando County", (t) => t.county === "Hernando County"],
  ["Just north of us: Marion and Levy counties", (t) => ["Marion County", "Levy County"].includes(t.county)],
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Service Areas", path: "/service-areas" }]} />
      <Hero kicker="Service areas" title="Where we come to you" lead="Mobile notary across Citrus and Hernando counties and the Nature Coast, plus online notarization anywhere." image={IMG.manateesSpring} />
      {GROUPS.map(([title, pick], g) => (
        <section className={`band${g % 2 ? " tone-mist" : ""}`} key={title}>
          <div className="wrap">
            <h2>{title}</h2>
            <div className="cards area-grid">
              {TOWNS.filter(pick).map((t) => (
                <Link key={t.slug} href={`/${t.slug}`} className="area-card">
                  <TownPhoto slug={t.slug} ratio={0.62} sizes="(max-width: 700px) 100vw, 33vw" />
                  <h3>{t.name}</h3>
                  <p className="small">{t.intro}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <div className="wrap" style={{ paddingBottom: 32 }}>{TOWNS.map((t) => <TownCredit key={t.slug} slug={t.slug} />)}</div>
      <CtaBand />
    </>
  );
}
