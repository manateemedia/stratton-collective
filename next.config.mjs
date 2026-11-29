/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  async redirects() {
    // Short town URLs.
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/austin", destination: "/austin-texas", permanent: true },
      { source: "/:town(round-rock|cedar-park|pflugerville|georgetown|leander|kyle|buda|lakeway|bee-cave|manor)", destination: "/:town-texas", permanent: true },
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
