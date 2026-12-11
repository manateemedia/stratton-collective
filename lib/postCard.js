import { SITE } from "@/lib/site";
import { POSTS, postDest } from "@/lib/posts";

// A link post's short link. People are sent straight to the booking page. Facebook's own page reader gets a
// tiny page with the preview card details (wide image, title, description) so the whole card is tappable in the feed.
const CRAWLER = /facebookexternalhit|facebot|meta-external|twitterbot|linkedinbot|slackbot|whatsapp|telegram|discord|pinterest/i;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function cardRoute(key) {
  return function GET(req) {
    const p = POSTS[key];
    const dest = `${SITE.url}${postDest(key)}`;
    if (!CRAWLER.test(req.headers.get("user-agent") || "")) return Response.redirect(dest, 307);
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(p.title)} | ${esc(SITE.name)}</title>
<meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:url" content="${SITE.url}/${key}"><meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:image" content="${SITE.url}${p.image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
</head><body><a href="${dest}">${esc(p.title)}</a></body></html>`;
    return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300" } });
  };
}
