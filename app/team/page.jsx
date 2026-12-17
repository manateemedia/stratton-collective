import Link from "next/link";
import { PhoneIcon, Breadcrumbs } from "@/components/ui";
import { SITE } from "@/lib/site";
import "./team.css";

export const metadata = {
  title: { absolute: `Our Team | Florida Notaries at ${SITE.name}` },
  description: `Meet the commissioned Florida notaries, online notaries and support team at ${SITE.name}. Mobile and online notary 7 days a week, 6am to 10pm.`,
  alternates: { canonical: "/team" },
};

// Roles from team-roles.md (Nicolette, Dec 11 and 13, 2026). Nicolette is not one of the Florida online notaries.
// photo: null shows a monogram until a headshot is sent.
const TEAM = [
  { name: "Nicolette Stratton", role: "Founder and notary", area: "Gainesville and Alachua County", photo: "/team/nicolette.jpg", bio: "Nicolette founded Stratton Collective and holds notary commissions in Florida and Texas." },
  { name: "Tara Lindberg", role: "Head notary, Homosassa", area: "Citrus County · Online", photo: "/team/tara.jpg", bio: "Tara is a commissioned Florida notary and a registered Florida online notary. She leads our Homosassa team." },
  { name: "Ross McWhinney", role: "Florida notary", area: "Citrus County · Online", photo: "/team/ross.jpg", bio: "Ross is a commissioned Florida notary and a registered Florida online notary." },
  { name: "Chad", role: "Florida notary", area: "Online", photo: "/team/chad.jpg", bio: "Chad is a commissioned Florida notary and a registered Florida online notary." },
  { name: "Desiree", role: "Florida notary", area: "In person · Online", photo: "/team/desiree-sm.jpg", bio: "Desiree is a commissioned Florida notary and a registered Florida online notary." },
  { name: "Maria", role: "Florida notary", area: "Online", photo: null, bio: "Maria is a commissioned Florida notary and a registered Florida online notary." },
  { name: "Christina", role: "Texas online notary", area: "Austin · Online", photo: "/team/christina.jpg", bio: "Christina is a commissioned Texas notary and online notary on our Austin team." },
  { name: "Sharon", role: "Online witness and support", area: "All locations", photo: "/team/sharon.jpg", bio: "Sharon serves as the witness on online signings and keeps appointments and paperwork moving." },
];

export default function Page() {
  return (
    <div className="tm">
      <Breadcrumbs items={[{ name: "Our team", path: "/team" }]} />
      <section className="tm-hero">
        <div className="wrap">
          <p className="kicker">Our team</p>
          <h1>Meet the team behind every signing</h1>
          <p className="lead">Commissioned Florida notaries, registered online notaries and a dedicated witness, working from Gainesville, Citrus County, Austin and online, 7 days a week.</p>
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
            <div><h3>Florida commissioned</h3><p>Each notary holds an active commission from the State of Florida.</p></div>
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
