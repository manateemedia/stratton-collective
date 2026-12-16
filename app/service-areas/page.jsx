import Link from "next/link";
import { Hero, CtaBand, Breadcrumbs } from "@/components/ui";
import { COUNTIES, TOWNS } from "@/lib/towns";
import { IMG } from "@/lib/images";
import { TownList } from "../[slug]/page";

export const metadata = {
  title: "Mobile Notary Service Areas | Travis, Williamson, Hays, Bastrop and Caldwell Counties",
  description: `Mobile notary in ${TOWNS.length} Central Texas towns: ${TOWNS.map((t) => t.name).slice(0, 12).join(", ")} and more. Local notaries in every county, 7 days a week. Online notary anywhere in Texas.`,
  alternates: { canonical: "/service-areas" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Service Areas", path: "/service-areas" }]} />
      <Hero kicker="Service areas" title="Where we come to you" lead={`Local notaries in ${TOWNS.length} towns across five Central Texas counties, plus online notarization anywhere in Texas.`} image={IMG.houseKeys} />
      <section className="sa-index">
        <div className="wrap">
          <div className="sa-index-grid">
            {COUNTIES.map((c) => (
              <a key={c.slug} href={`#${c.slug}`} className="sa-index-card">
                <span className="sa-index-n">{c.towns.length}</span>
                <span className="sa-index-t">{c.name}</span>
                <span className="sa-index-s">Seat: {c.seat}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      {COUNTIES.map((c, i) => (
        <section className={`sa-county ${i % 2 ? "" : "tone-mist"}`} id={c.slug} key={c.slug}>
          <div className="wrap sa-county-grid">
            <div className="sa-county-side">
              <p className="lp-kicker">{c.towns.length} {c.towns.length === 1 ? "town" : "towns"} · Seat: {c.seat}</p>
              <h2>{c.name}</h2>
              <p className="muted">{c.intro}</p>
              <Link className="btn btn-line" href={`/${c.slug}`}>{c.name} page</Link>
            </div>
            <TownList towns={c.towns} />
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
