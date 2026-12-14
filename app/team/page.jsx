import Link from "next/link";
import { PhoneIcon } from "@/components/ui";
import { SITE } from "@/lib/site";
import "./team.css";

export const metadata = {
  title: `Our Team | ${SITE.name}`,
  description: `Meet the notaries and support team at ${SITE.name}.`,
  alternates: { canonical: "/team" },
};

const TEAM = [
  { name: "Nicolette Stratton", role: "Founder and notary", area: "Gainesville and Alachua County", photo: "/team/nicolette.jpg", bio: "Nicolette founded Stratton Collective and holds notary commissions in Florida and Texas." },
  { name: "Tara Lindberg", role: "Head notary", area: "Homosassa and Citrus County · Online", photo: "/team/tara.jpg", bio: "Tara is a commissioned Florida notary and a registered Florida online notary. She leads our Homosassa team." },
  { name: "Chad", role: "Florida notary", area: "Online", photo: "/team/chad.jpg", bio: "Chad is a commissioned Florida notary and a registered Florida online notary." },
  { name: "Ross McWhinney", role: "Florida notary", area: "Homosassa and Citrus County · Online", photo: "/team/ross.jpg", bio: "Ross is a commissioned Florida notary and a registered Florida online notary." },
  { name: "Sharon", role: "Online witness and administrative support", area: "Online signings, all locations", photo: "/team/sharon.jpg", bio: "Sharon serves as the witness on online signings and keeps appointments and paperwork moving." },
];

export default function Page() {
  return (
    <div className="tm">
      <section className="tm-hero">
        <div className="wrap">
          <p className="kicker">Our team</p>
          <h1>Meet the team behind every signing</h1>
          <p className="lead">Our notaries hold Florida commissions and follow the same checklist at every signing, with a dedicated witness and support team behind them.</p>
        </div>
      </section>
      <section className="tm-grid-wrap">
        <div className="wrap tm-grid">
          {TEAM.map((p) => (
            <article className="tm-card" key={p.name}>
              <img src={p.photo} alt={`${p.name.split(" ")[0]}, ${p.role.toLowerCase()}`} width={720} height={960} loading="lazy" />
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
            <div><h3>Open 7 days</h3><p>8am to 8pm at your home, office, hospital room or online.</p></div>
          </div>
          <div className="cta-row">
            <a className="btn btn-call" href={SITE.phoneHref}><PhoneIcon /> Call or text {SITE.phone}</a>
            <Link className="btn btn-paper" href="/contact">Book the first available notary</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
