import { TeamForm } from "@/components/connect/PortalForms";

export const metadata = { title: "Add a notary", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <section className="band portal-band">
      <div className="wrap"><TeamForm /></div>
    </section>
  );
}
