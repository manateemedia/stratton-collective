import Link from "next/link";
import { SITE, PRICING } from "@/lib/site";
import { Photo, PhoneIcon } from "@/components/ui";
import { LangLink } from "@/components/LangSwap";

// Spanish pages (Dec 28, 2026). RULES, Florida Statutes 117.05(10) and (11):
// 1. Never write "notario", "notaria" or "notario publico". "Notary Public" and "notary" stay in English.
// 2. Every page shows the not-an-attorney notice, large, in English AND Spanish (EsNotice).
// 3. Never offer immigration help or suggest legal advice.
export const SMS_ES = `${SITE.smsHref}?&body=${encodeURIComponent("Hola, necesito notarizar un documento.")}`;
const amount = (n) => PRICING.find((p) => p.name === n).price.match(/\$\d+/)[0];
export const P = { basic: amount("Basic"), next: amount("Next day"), same: amount("Same day"), now: amount("Emergency") };
const NAV = [["Inicio", "/es"], ["Precios", "/es/precios"], ["Reservar", "/es/reservar"]];

export function EsHeader() {
  return (
    <header className="header" lang="es">
      <div className="wrap nav es-nav">
        <Link href="/es" className="brand">
          <img src="/stratton-collective-logo.png" width={54} height={54} alt="" className="brand-logo" />
          <span className="brand-text">Stratton Collective<small>Notary en toda Florida</small></span>
        </Link>
        <nav className="es-links" aria-label="Principal">{NAV.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</nav>
        <LangLink />
        <a className="nav-phone" href={SITE.phoneHref}>{SITE.phone}</a>
      </div>
    </header>
  );
}

export function EsNotice() {
  return (
    <section className="es-notice" aria-label="Aviso legal">
      <div className="wrap">
        <p>NO SOY ABOGADO CON LICENCIA PARA EJERCER LA ABOGACÍA EN EL ESTADO DE FLORIDA, Y NO PUEDO DAR CONSEJOS LEGALES NI ACEPTAR HONORARIOS POR CONSEJOS LEGALES.</p>
        <p lang="en">I AM NOT AN ATTORNEY LICENSED TO PRACTICE LAW IN THE STATE OF FLORIDA, AND I MAY NOT GIVE LEGAL ADVICE OR ACCEPT FEES FOR LEGAL ADVICE.</p>
      </div>
    </section>
  );
}

export function EsFooter() {
  return (
    <footer className="footer" lang="es">
      <div className="wrap es-foot">
        <div>
          <p className="footer-name">Stratton Collective</p>
          <p>Notarizamos sus documentos en persona en toda Florida, o en línea por video.</p>
          <p><a href={SITE.phoneHref}>{SITE.phone}</a> (llamadas o mensajes de texto)<br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />Abierto los 7 días, de 6 a. m. a 10 p. m.</p>
        </div>
        <ul>{NAV.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}<li><Link href="/" hrefLang="en" lang="en">English</Link></li></ul>
      </div>
      <div className="wrap footer-legal"><p>© {new Date().getFullYear()} Stratton Collective.</p></div>
    </footer>
  );
}

export function EsSticky() {
  return (
    <div className="sticky-book" role="region" aria-label="Contacto rápido" lang="es">
      <a className="btn btn-line" href={SITE.phoneHref}>Llamar</a>
      <a className="btn btn-ink" href="/es/reservar">Reservar</a>
    </div>
  );
}

export function EsButtons() {
  return (
    <div className="cta-row">
      <a className="btn btn-call" href={SITE.phoneHref}><PhoneIcon /> Llamar al {SITE.phone}</a>
      <a className="btn btn-line" href={SMS_ES}>Enviar un texto</a>
      <Link className="btn btn-ink" href="/es/reservar">Reservar una cita</Link>
    </div>
  );
}

const TIERS = [
  ["Básica", "Con 72 horas de aviso", "Desde", P.basic, "", "Nuestro precio más bajo"],
  ["Al día siguiente", "Dentro de 24 horas", "Desde", P.next, "", "También noches y fines de semana"],
  ["El mismo día", "Dentro de 4 a 8 horas", "", P.same, "precio fijo", "Casas, oficinas y hospitales"],
  ["Emergencia", "En menos de una hora", "", P.now, "precio fijo", "Llámenos primero para confirmar"],
];
export function EsPrices({ title = "Precios de visitas en persona" }) {
  return (
    <section className="band" id="precios">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="muted">Usted elige qué tan pronto nos necesita. Verá el precio antes de confirmar.</p>
        <div className="tiers">
          {TIERS.map(([n, w, a, p, z, d]) => (
            <div className={`tier${n === "El mismo día" ? " tier-on" : ""}`} key={n}>
              {n === "El mismo día" && <p className="tier-tag">¿Lo necesita hoy?</p>}
              <div className="tier-head"><h3>{n}</h3><p>{w}</p></div>
              <p className="tier-price">{a && <small>{a}</small>}<b>{p}</b>{z && <small>{z}</small>}</p>
              <ul><li>{d}</li></ul>
              <a className="tier-btn" href={n === "Emergencia" ? SITE.phoneHref : "/es/reservar"}>{n === "Emergencia" ? "Llamar ahora" : "Reservar"}</a>
            </div>
          ))}
        </div>
        <ul className="es-list">
          <li>El precio incluye el viaje y la impresión de hasta 20 páginas.</li>
          <li>Testigos en persona: {SITE.witnessPrice.mobile} cada uno. Testigos en línea: {SITE.witnessPrice.online} cada uno.</li>
          <li>Sesión en línea por video: desde $50, con una persona que firma y hasta dos sellos. Cada sello o firmante adicional cuesta $10.</li>
          <li>Visitas a cárceles y prisiones: $175.</li>
        </ul>
        <p className="small muted">La ley de Florida limita la tarifa por cada acto a $10 en persona. El resto cubre el viaje, el tiempo y la impresión.</p>
      </div>
    </section>
  );
}

export function EsFaq({ items }) {
  return (
    <section className="band tone-mist"><div className="wrap narrow">
      <h2>Preguntas frecuentes</h2>
      {items.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </div></section>
  );
}

export function EsSplit({ image, alt, title, flip, children }) {
  return (
    <section className="band"><div className={`wrap split ${flip ? "flip" : ""}`}>
      <div className="split-media"><Photo image={{ ...image, alt }} ratio={0.75} /></div>
      <div className="split-copy"><h2>{title}</h2>{children}</div>
    </div></section>
  );
}
