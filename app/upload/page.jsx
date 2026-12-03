import { Breadcrumbs } from "@/components/ui";
import DocumentUpload from "@/components/DocumentUpload";
import { SITE } from "@/lib/site";

export const metadata = {
  title: `Send Us Your Documents | ${SITE.name}`,
  description: "Upload the documents for your notary appointment so your notary can review them ahead of time. Online and in-person signings.",
  alternates: { canonical: "/upload" },
  robots: { index: false },
};

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const kind = sp?.type === "online" ? "Online notary" : sp?.type === "mobile" ? "In-person mobile notary" : "";
  return (
    <>
      <Breadcrumbs items={[{ name: "Send documents", path: "/upload" }]} />
      <section className="band">
        <div className="wrap fa-wrap">
          <div className="fa-intro">
            <h1>Send us your documents</h1>
            <p className="lead">Upload them here so your notary can check everything before your appointment. For online signings we need the documents first. Not ready yet? Check the box and send them later.</p>
          </div>
          <DocumentUpload kind={kind} />
        </div>
      </section>
    </>
  );
}
