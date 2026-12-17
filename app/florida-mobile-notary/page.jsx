import { FloridaHub } from "@/components/Florida";
import { SITE } from "@/lib/site";

export const metadata = {
  title: { absolute: "Mobile Notary Anywhere in Florida | All 67 Counties | Stratton Collective" },
  description: `Mobile notary in every Florida county: Miami, Tampa, Orlando, Jacksonville, Tallahassee, Pensacola and everywhere between. Homes, hospitals, nursing homes and jails, 7 days, 6am to 10pm, or online by video. Call ${SITE.phone}.`,
  alternates: { canonical: "/florida-mobile-notary" },
};

export default function Page() {
  return <FloridaHub />;
}
