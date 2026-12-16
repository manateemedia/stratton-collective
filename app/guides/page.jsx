import Link from "next/link";
import { Hero, CtaBand, Breadcrumbs, Photo, JsonLd } from "@/components/ui";
import { GUIDES } from "@/lib/guides";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import GuideFilter from "@/components/GuideFilter";

const catId = (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const metadata = {
  title: "Florida Notary Guides | Plain-English Answers from a Homosassa Notary",
  description: "Free guides on Florida notary rules: ID requirements, powers of attorney, wills, healthcare surrogates, quit claim deeds, VIN verification, online notarization and more, from a Homosassa mobile notary.",
  alternates: { canonical: "/guides" },
};

export default function Page() {
  const cats = [...new Set(GUIDES.map((g) => g.category))];
  return (
    <>
      <Breadcrumbs items={[{ name: "Guides", path: "/guides" }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Florida notary guides", url: `${SITE.url}/guides`, hasPart: GUIDES.map((g) => ({ "@type": "Article", headline: g.title, url: `${SITE.url}/guides/${g.slug}` })) }} />
      <Hero kicker="Guides" title="Florida notary questions, answered" lead="Plain-English guides from a Homosassa mobile notary. Know exactly what Florida requires before your appointment." image={IMG.fountainPen} />
      <section className="band glib-band">
        <div className="wrap">
          <style>{cats.map((c) => `.glib[data-active="${catId(c)}"] .gcard:not([data-cat="${catId(c)}"]){display:none}`).join("")}</style>
          <GuideFilter cats={cats.map((c) => [catId(c), c, GUIDES.filter((g) => g.category === c).length])}>
            <p className="glib-count small muted">{GUIDES.length} guides</p>
            <div className="glib-grid">
              {GUIDES.map((g) => (
                <Link key={g.slug} href={`/guides/${g.slug}`} className="gcard" data-cat={catId(g.category)}>
                  <Photo image={g.image} ratio={0.56} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" />
                  <span className="gcard-body">
                    <span className="gcard-cat">{g.category}</span>
                    <span className="gcard-t">{g.title}</span>
                    <span className="gcard-d">{g.description}</span>
                    <span className="gcard-more">Read the guide <span aria-hidden="true">→</span></span>
                  </span>
                </Link>
              ))}
            </div>
          </GuideFilter>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
