import Portal, { PortalLogin } from "@/components/connect/Portal";
import { currentNotary } from "@/lib/connect/auth";

export const metadata = { title: "Notary portal", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Page() {
  const me = await currentNotary();
  return (
    <section className="band portal-band">
      <div className="wrap">{me ? <Portal initialName={me.name} /> : <PortalLogin />}</div>
    </section>
  );
}
