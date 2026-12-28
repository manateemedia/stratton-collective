// Every Spanish page must include <EsNotice /> once (see components/Es.jsx).
export const metadata = { openGraph: { locale: "es_US", siteName: "Stratton Collective", type: "website" } };
export default function EsLayout({ children }) {
  return <div lang="es" className="es">{children}</div>;
}
