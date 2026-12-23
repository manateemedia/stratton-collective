import Shell from "./shell";
import Desk from "@/components/booking/Desk";
import { SignIn, SignOut } from "@/components/booking/NotaryPages";
import { isOwner } from "@/lib/booking/auth";
import { isDemo } from "@/lib/booking/config";
export const metadata = { title: "Job desk", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default async function Page({ searchParams }) {
  const job = String((await searchParams)?.job || "");
  return (await isOwner()) ? <Shell work="desk" at="/desk"><Desk focus={job} /><SignOut /></Shell> : <Shell work="desk"><SignIn who="owner" demo={isDemo} /></Shell>;
}
