import Link from "next/link";
import { PhoneIcon, Breadcrumbs } from "@/components/ui";
import { SITE } from "@/lib/site";
import "./team.css";

export const metadata = {
  title: { absolute: `Our Team | Notaries at ${SITE.name}` },
  description: `Meet the notaries and support team at ${SITE.name}. Mobile and online notary 7 days a week, 6am to 10pm.`,
  alternates: { canonical: "/team" },
};

// Roles from team-roles.md (Nicolette, Dec 11 and 13, 2026). Nicolette is not one of the Florida online notaries.
// photo: null shows a monogram until a headshot is sent.
const TEAM = [
  { name: "Nicolette S.", role: "Founder and notary", area: "Gainesville and Alachua County", photo: "/team/nicolette.jpg", bio: "Nicolette founded Stratton Collective." },
  { name: "Sharon B.", role: "Administrative support", area: "All locations", photo: "/team/sharon.jpg", bio: "Sharon keeps appointments and paperwork moving for every location." },
  { name: "Tara L.", role: "Notary", area: "Citrus County · Online", photo: "/team/tara.jpg", bio: "Tara is a commissioned notary and online notary. She leads our Homosassa team." },
  { name: "Ross M.", role: "Notary", area: "Citrus County · Online", photo: "/team/ross.jpg", bio: "Ross is a commissioned notary and online notary." },
  { name: "Chad W.", role: "Notary", area: "Online", photo: "/team/chad.jpg", bio: "Chad is a commissioned notary and online notary." },
  { name: "Desirae B.", role: "Notary", area: "In person · Online", photo: "/team/desiree-sm.jpg", bio: "Desirae is a commissioned notary and online notary." },
  { name: "Maria G.", role: "Notary", area: "Online", photo: null, bio: "Maria is a commissioned notary and online notary." },
  { name: "Christina C.", role: "Notary", area: "Austin · Online", photo: "/team/christina.jpg", bio: "Christina is a commissioned notary and online notary." },
];

export default function Page() {
  return (
    <div className="tm">
      <Breadcrumbs items={[{ name: "Our team", path: "/team" }]} />
      <section className="tm-hero">
        <div className="wrap">
          <p className="kicker">Our team</p>
          <h1>Meet the team behind every signing</h1>
          <p className="lead">Commissioned notaries, online notaries and administrative support, working from Gainesville, Citrus County, Austin and online, 7 days a week.</p>
        </div>
      </section>
      <section className="tm-grid-wrap">
        <div className="wrap tm-grid">
          {TEAM.map((p) => (
            <article className="tm-card" key={p.name}>
              {p.photo ? (
                <img src={p.photo} alt={`${p.name}, ${p.role.toLowerCase()}`} width={720} height={960} loading="lazy" />
              ) : (
                <div className="tm-mono" aria-hidden><span>{p.name[0]}</span></div>
              )}
              <div className="tm-body">
                <h2>{p.name}</h2>
                <p className="tm-role">{p.role}</p>
                <p className="tm-area">{p.area}</p>
                <p className="tm-bio">{p.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="tm-band">
        <div className="wrap">
          <h2>The same standard, whoever shows up</h2>
          <div className="tm-facts">
            <div><h3>Commissioned</h3><p>Every notary on our team holds an active notary commission.</p></div>
            <div><h3>ID checked, every time</h3><p>We check government ID, watch every signature and record each act in our journal.</p></div>
            <div><h3>Open 7 days</h3><p>6am to 10pm at your home, office, hospital room or online.</p></div>
          </div>
          <div className="cta-row">
            <a className="btn btn-call" href={SITE.phoneHref}><PhoneIcon /> Call or text {SITE.phone}</a>
            <a className="btn btn-paper" href="#chat" data-cq-open>Book a notary</a>
          </div>
        </div>
      </section>
    </div>
  );
}
