import { SITE } from "@/lib/site";
import { IMG } from "@/lib/images";
import { Steps, Photo } from "@/components/ui";
import { EsButtons, EsNotice, EsPrices, EsFaq, EsSplit, P } from "@/components/Es";

export const metadata = {
  title: { absolute: "Notarizar documentos en Florida, a domicilio o en línea | Stratton Collective" },
  description: `Vamos a su casa, oficina u hospital en toda Florida, desde ${P.basic}, o por video desde $50. Abierto los 7 días. Llame o escriba al ${SITE.phone}. No somos abogados.`,
  alternates: { canonical: "/es", languages: { en: "/", es: "/es", "x-default": "/" } },
};

export default function Page() {
  return (
    <>
      <section className="hero"><div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">Notary a domicilio y en línea en toda Florida</p>
          <h1>Notarizamos sus documentos donde usted esté.</h1>
          <p className="lead">Vamos a su casa, oficina u hospital, desde {P.basic}. O firme por video desde su teléfono, desde $50. Hablamos español.</p>
          <EsButtons />
          <p className="es-rate"><span className="stars" aria-hidden>★★★★★</span> <a href={SITE.googleReviews}>{SITE.rating} en Google, {SITE.reviewCount} reseñas</a></p>
        </div>
        <div className="hero-media"><Photo image={{ ...IMG.twoWomenSigning, alt: "Dos mujeres firmando documentos en una mesa" }} ratio={0.9} priority /></div>
      </div></section>
      <EsNotice />
      <section className="band"><div className="wrap">
        <h2>Cómo funciona una visita</h2>
        <Steps items={[
          ["Reserve una cita", "Llame, escriba o reserve en línea. Díganos qué va a firmar y dónde nos vemos."],
          ["Prepare dos cosas", "Su identificación vigente con foto y sus documentos. Por favor, no los firme todavía."],
          ["Vamos a donde esté", "Su casa, su trabajo, un café o un hospital. Llevamos el sello y, si los pide, testigos."],
          ["Firme y listo", "Revisamos su identificación, usted firma y ponemos el sello. Los documentos se quedan con usted."],
        ]} />
      </div></section>
      <EsSplit image={IMG.stampOnDoc} alt="Un sello sobre un documento" title="En persona: vamos a donde usted esté">
        <p>Poderes, escrituras, títulos de vehículos, declaraciones juradas, permisos de viaje para menores y otros documentos. Si no tiene impresora, imprimimos hasta 20 páginas gratis.</p>
        <a className="btn btn-ink" href="/es/reservar">Reservar una visita</a>
      </EsSplit>
      <EsSplit flip image={IMG.videoCall} alt="Una persona en una videollamada" title="En línea: firme desde su teléfono">
        <p>Conéctese a una videollamada segura con su identificación y su documento en PDF. La mayoría de las sesiones duran unos 15 minutos.</p>
        <a className="btn btn-ink" href="/es/reservar">Reservar en línea</a>
      </EsSplit>
      <EsPrices />
      <EsFaq items={[
        ["¿Hablan español?", "Sí. Díganos al llamar, escribir o reservar que prefiere español, para enviarle a alguien que lo hable."],
        ["¿Qué necesito tener listo?", "Una identificación vigente con foto, como licencia de conducir o pasaporte, y sus documentos sin firmar."],
        ["¿Pueden ir al hospital?", "Sí. La persona que firma debe estar despierta, entender lo que firma y querer firmarlo."],
        ["¿Me pueden ayudar a llenar el documento o decirme cuál necesito?", "No. No somos abogados y no podemos dar consejos legales, elegir un formulario ni tramitar casos de inmigración. Para eso, consulte a un abogado con licencia."],
        ["¿Qué pasa si hay un error en la notarización?", "Lo arreglamos gratis. Si rechazan su documento por la notarización, volvemos o abrimos otra sesión en línea sin costo."],
      ]} />
    </>
  );
}
