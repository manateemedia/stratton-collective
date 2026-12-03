import { get } from "@vercel/blob";
import { checkDocLink } from "@/lib/docLink";

// Opens a client document from the private Blob store when the link's signature is valid.
const PATH = /^client-documents\/[A-Za-z0-9._-]{1,200}$/;
const INLINE = /^((image)\/[a-z0-9.-]+|application\/pdf)$/i;

export async function GET(request) {
  const q = new URL(request.url).searchParams;
  const pathname = q.get("p") || "";
  if (!PATH.test(pathname) || !checkDocLink(pathname, q.get("e"), q.get("s"))) {
    return new Response("This link is invalid or has expired. Ask the office to resend the document.", { status: 403 });
  }
  const result = await get(pathname, { access: "private" });
  if (result?.statusCode !== 200) return new Response("Not found", { status: 404 });
  const type = result.blob.contentType || "application/octet-stream";
  const name = pathname.split("/").pop();
  return new Response(result.stream, {
    headers: {
      "Content-Type": type,
      "Content-Disposition": `${INLINE.test(type) ? "inline" : "attachment"}; filename="${name}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    },
  });
}
