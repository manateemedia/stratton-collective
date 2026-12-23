import { POSTS, postDest } from "./lib/posts.js";

const PG = ["./node_modules/@electric-sql/pglite/dist/*.{js,wasm,data}"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  // The demo database (previews without DATABASE_URL) needs its own files next to the server code.
  serverExternalPackages: ["@electric-sql/pglite"],
  ...(process.env.DATABASE_URL || process.env.VERCEL_ENV === "production" ? {} : { outputFileTracingIncludes: { "/api/bk/**": PG, "/b/**": PG, "/desk/**": PG, "/desk": PG, "/notary-jobs/**": PG, "/notary-jobs": PG } }),
  async redirects() {
    // Permanent (301) redirects from old Squarespace URLs so rankings carry over.
    return [
      // Short links for social posts of the Gainesville stickers. They open that sticker's landing page
      // and mark the visit as a Facebook tap. Temporary redirects so they can be re-pointed later.
      // Short links for the other social posts (lib/posts.js). Link posts with a preview card have their own route instead.
      ...Object.keys(POSTS).filter((k) => !POSTS[k].card).map((k) => ({ source: `/${k}`, destination: postDest(k), permanent: false })),
      { source: "/chomp", destination: "/book?s=chomp&via=fb", permanent: false },
      { source: "/swamp", destination: "/book?s=swamp&via=fb", permanent: false },
      { source: "/later", destination: "/book?s=later&via=fb", permanent: false },
      { source: "/home", destination: "/", permanent: true },
      { source: "/apostile", destination: "/apostille", permanent: true },
      { source: "/newberryflorida", destination: "/newberry-florida", permanent: true },
      { source: "/notary-locations-1", destination: "/service-areas", permanent: true },
      { source: "/notary-locations", destination: "/service-areas", permanent: true },
      { source: "/ineedanotary", destination: "/mobile-notary", permanent: true },
      { source: "/cart", destination: "/", permanent: true },
      { source: "/what-are-legal-document-preparers", destination: "/what-is-a-notary-how-does-an-online-notary-work", permanent: true },
      { source: "/what-is-a-notary-how-does-an-online-notary-work/:post+", destination: "/what-is-a-notary-how-does-an-online-notary-work", permanent: true },
      { source: "/blog/:path*", destination: "/what-is-a-notary-how-does-an-online-notary-work", permanent: true },
      { source: "/:town(gainesville|newberry|high-springs|alachua|lake-city|jacksonville|archer|hawthorne|micanopy|waldo)", destination: "/:town-florida", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
