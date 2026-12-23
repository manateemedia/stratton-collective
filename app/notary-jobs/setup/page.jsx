import Shell from "@/app/desk/shell";
import { SignIn } from "@/components/booking/NotaryPages";
export const metadata = { title: "Notary setup", robots: { index: false, follow: false }, referrer: "no-referrer" };
export const dynamic = "force-dynamic";
export default async function Page({ searchParams }) { return <Shell work="notary"><SignIn who="notary" setup={String((await searchParams)?.t || "missing")} /></Shell>; }
