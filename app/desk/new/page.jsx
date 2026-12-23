import Shell from "../shell";
import { PhoneBooking } from "@/components/booking/DeskForms";
import { SignIn } from "@/components/booking/NotaryPages";
import { isOwner } from "@/lib/booking/auth";
import { isDemo } from "@/lib/booking/config";
export const metadata = { title: "Phone booking", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default async function Page() { return <Shell>{(await isOwner()) ? <PhoneBooking /> : <SignIn who="owner" demo={isDemo} />}</Shell>; }
