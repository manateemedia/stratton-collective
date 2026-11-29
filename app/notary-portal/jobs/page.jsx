import { OwnerJobs } from "@/components/jobs/JobsUI";

export const metadata = { title: "Jobs board", robots: { index: false, follow: false } };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  return (
    <section className="band portal-band">
      <div className="wrap"><OwnerJobs focus={String(sp?.job || "")} /></div>
    </section>
  );
}
