import { SetupForm } from "@/components/connect/PortalForms";

export const metadata = { title: "Set your password", robots: { index: false, follow: false }, referrer: "no-referrer" };
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }) {
  const { token = "" } = await searchParams;
  return (
    <section className="band portal-band">
      <div className="wrap"><SetupForm token={String(token)} /></div>
    </section>
  );
}
