import Link from "next/link";
import { Hero, CtaBand, Breadcrumbs } from "@/components/ui";
import { COUNTIES, TOWNS } from "@/lib/towns";
import { IMG } from "@/lib/images";

export const metadata = {
  title: "Mobile Notary Service Areas | Travis, Williamson, Hays, Bastrop and Caldwell Counties",
  description: `Mobile notary across the Austin metro: ${TOWNS.map((t) => t.name).slice(0, 12).join(", ")} and more. Same day flat rates within 20 miles of downtown Austin. Online notary anywhere.`,
  alternates: { canonical: "/service-areas" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Service Areas", path: "/service-areas" }]} />
      <Hero kicker="Service areas" title="Where we come to you" lead={`Mobile notary in ${TOWNS.length} towns across five counties of the Austin metro, plus online notarization anywhere in Texas.`} image={IMG.houseKeys} />
      <section className="band">
        <div className="wrap">
          <p className="sa-key"><span className="ct-town-r on">Same day flat rates</span> within 20 miles of downtown Austin <span className="ct-town-r">Scheduled visits</span> farther out, travel price confirmed first</p>
          {COUNTIES.map((c) => (
            <div className="sa-county" key={c.slug}>
              <div className="sa-county-h">
                <h2><Link href={`/${c.slug}`}>{c.name}</Link></h2>
                <p className="small muted">County seat: {c.seat} · {c.towns.length} {c.towns.length === 1 ? "town" : "towns"}</p>
              </div>
              <div className="county-towns">
                {c.towns.map((t) => (
                  <Link key={t.slug} href={`/${t.slug}`} className="ct-town">
                    <span className="ct-town-n">{t.name}</span>
                    <span className="ct-town-m">{t.miles === 0 ? "Home base" : `About ${t.miles} miles`}</span>
                    <span className={`ct-town-r ${t.flatRate ? "on" : ""}`}>{t.flatRate ? "Same day flat rates" : "Scheduled visits"}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
