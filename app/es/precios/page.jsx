import { SITE } from "@/lib/site";
import { EsButtons, EsNotice, EsPrices, EsFaq, P } from "@/components/Es";
export const metadata = {
  title: { absolute: "Precios para notarizar documentos en Florida | Stratton Collective" },
  description: `Visitas desde ${P.basic}, al día siguiente desde ${P.next}, el mismo día ${P.same} y emergencia ${P.now}. En línea desde $50. Llame al ${SITE.phone}.`,
  alternates: { canonical: "/es/precios", languages: { en: "/pricing", es: "/es/precios" } },
};
export default function Page() {
  return (
    <>
      <section className="price-head"><div className="wrap">
        <p className="kicker">Precios</p>
        <h1>Precios claros, sin sorpresas</h1>
        <p className="lead">Usted paga según qué tan pronto nos necesita.</p>
        <EsButtons />
      </div></section>
      <EsPrices />
      <EsNotice />
      <EsFaq items={[
        ["¿Por qué cuesta más que en un banco?", "Porque vamos a donde usted esté, a la hora que le convenga. El precio cubre el viaje, el tiempo y la impresión."],
        ["¿Cobran por cada firma?", "El precio cubre la visita. Los paquetes muy grandes o con muchos firmantes pueden costar más, y se lo diremos antes de reservar."],
        ["¿Cómo se paga?", "Con tarjeta al reservar."],
      ]} />
    </>
  );
}
