import { post } from "@/lib/booking/route";
import { days, byToken } from "@/lib/booking/engine";
export const POST = post(async (b) => ({ days: await days(b.kind === "online" ? "online" : "mobile", b.token ? (await byToken(b.token))?.id || "" : "") }));
