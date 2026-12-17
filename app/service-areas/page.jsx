import Link from "next/link";
import { Hero, CtaBand, Breadcrumbs, Photo } from "@/components/ui";
import { TOWNS } from "@/lib/towns";
import { IMG } from "@/lib/images";

const PICS = [IMG.officeMeeting, IMG.houseKeys, IMG.livingRoom, IMG.houseModel, IMG.seniorCouple, IMG.houseBlueprint, IMG.hospitalLobby, IMG.cafeTable, IMG.lastWill, IMG.businessDoc, IMG.signingTable];

export const metadata = {
  title: "Mobile Notary Service Areas | Homosassa, Citrus and Hernando Counties",
  description: "Mobile notary across Homosassa, Crystal River, Inverness, Lecanto, Beverly Hills, Citrus Springs, Hernando and Weeki Wachee. Online notary anywhere.",
  alternates: { canonical: "/service-areas" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Service Areas", path: "/service-areas" }]} />
      <Hero kicker="Service areas" title="Where we come to you" lead="Mobile notary across Citrus County and the Nature Coast, plus online notarization anywhere." image={IMG.houseKeys} />
      <section className="band">
        <div className="wrap cards">
          {TOWNS.map((t, i) => (
            <Link key={t.slug} href={`/${t.slug}`} className="area-card">
              <Photo image={PICS[i] || IMG.stampOnDoc} ratio={0.75} sizes="(max-width: 700px) 100vw, 33vw" />
              <h3>{t.name}, FL</h3>
              <p className="small muted">{t.county}</p>
              <p className="small">{t.intro}</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
