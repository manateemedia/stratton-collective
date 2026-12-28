import { SITE } from "@/lib/site";
import { EsNotice, SMS_ES, P } from "@/components/Es";
export const metadata = {
  title: { absolute: "Reserve una cita para notarizar | Stratton Collective" },
  description: `Reserve una visita a domicilio en Florida o una sesión por video. También puede llamar o escribir en español al ${SITE.phone}.`,
  alternates: { canonical: "/es/reservar" },
};
const CARDS = [
  ["En persona", "Vamos a donde usted esté", `Desde ${P.basic}`, SITE.bookMobile, "Elegir hora para una visita"],
  ["En línea", "Firme por video", "Desde $50", SITE.bookOnline, "Elegir hora en línea"],
];
export default function Page() {
  return (
    <>
      <section className="price-head"><div className="wrap">
        <p className="kicker">Reservar</p>
        <h1>¿Cómo prefiere firmar?</h1>
        <p className="lead">Elija una opción, o llámenos y reservamos la cita con usted.</p>
      </div></section>
      <EsNotice />
      <section className="band es-book"><div className="wrap">
        <div className="offer-stack">
          {CARDS.map(([k, t, p, h, c]) => (
            <div className="offer-card" key={k}>
              <div className="offer-card-head"><div><p className="kicker">{k}</p><h2>{t}</h2></div><p className="offer-price">{p}</p></div>
              <a className="btn btn-call" href={h}>{c}</a>
            </div>
          ))}
        </div>
        <p className="es-form-note">El calendario está en inglés. Se paga un depósito de $25 para guardar la cita. En sus notas, escriba <strong>“Español”</strong> para que le atienda alguien que lo hable.</p>
        <h2>¿Prefiere hablar con una persona?</h2>
        <div className="cta-row">
          <a className="btn btn-ink" href={SITE.phoneHref}>Llamar al {SITE.phone}</a>
          <a className="btn btn-line" href={SMS_ES}>Enviar un texto en español</a>
        </div>
        <h2>Antes de su cita</h2>
        <ul className="es-list"><li>Tenga lista una identificación vigente con foto para cada persona que firma.</li><li>No firme los documentos todavía.</li><li>Si necesita testigos, avísenos al reservar.</li></ul>
      </div></section>
    </>
  );
}
