import { vcard } from "@/lib/vcard";

export const dynamic = "force-static";
export function GET() {
  return new Response(vcard(), {
    headers: { "Content-Type": "text/vcard; charset=utf-8", "Content-Disposition": 'attachment; filename="the-homosassa-notary.vcf"' },
  });
}
