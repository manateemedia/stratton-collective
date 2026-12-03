import { handleUpload } from "@vercel/blob/client";

// Gives the browser a short-lived permission to upload one document straight to Vercel Blob
// (files skip our server, so large scans work). Needs BLOB_READ_WRITE_TOKEN, which Vercel adds
// when a Blob store is connected to this project.
const TYPES = [
  "application/pdf",
  "image/jpeg", "image/png", "image/heic", "image/heif", "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "bad request" }, { status: 400 }); }
  try {
    const json = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.startsWith("client-documents/")) throw new Error("bad path");
        return { allowedContentTypes: TYPES, maximumSizeInBytes: 30 * 1024 * 1024, addRandomSuffix: true };
      },
      onUploadCompleted: async () => {},
    });
    return Response.json(json);
  } catch (e) {
    return Response.json({ error: String(e?.message || e).slice(0, 200) }, { status: 400 });
  }
}
