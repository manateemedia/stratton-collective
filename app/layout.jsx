import "./globals.css";
import { SITE, PRICING } from "@/lib/site";
import { TOWNS } from "@/lib/towns";
import { Header, Footer, StickyBook, JsonLd } from "@/components/ui";
import BackToTop from "@/components/BackToTop";
import Analytics from "@/components/Analytics";
import MetaPixel from "@/components/MetaPixel";
import { META_SKIP } from "@/lib/metaPages";
import ChatQuiz from "@/components/ChatQuiz";
import { IMG, img } from "@/lib/images";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Mobile Notary Homosassa FL | Same Day | The Homosassa Notary",
    template: "%s | The Homosassa Notary",
  },
  description:
    "Same day mobile and online notary in Homosassa, FL. We come to your home, office or hospital room. Florida commissioned, bonded and insured. Call (352) 443-6272.",
  openGraph: { siteName: SITE.name, type: "website", locale: "en_US", images: ["/og.png?v=manatee"] },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#262f6b" };

const business = {
  "@context": "https://schema.org",
  "@type": "Notary",
  "@id": `${SITE.url}/#business`,
  name: SITE.legalName,
  alternateName: SITE.name,
  url: SITE.url,
  telephone: "+1-352-443-6272",
  email: SITE.email,
  priceRange: "$75-$275",
  image: `${SITE.url}/homosassa-notary-logo-wide.png`,
  address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.region, postalCode: SITE.postalCode, addressCountry: "US" },
  geo: { "@type": "GeoCoordinates", latitude: 28.7997, longitude: -82.5762 },
  logo: `${SITE.url}/homosassa-notary-logo-square.png`,
  openingHours: SITE.hoursSchema,
  areaServed: [
    ...TOWNS.map((t) => ({ "@type": "City", name: `${t.name}, FL` })),
    { "@type": "AdministrativeArea", name: "Citrus County, FL" },
    { "@type": "AdministrativeArea", name: "Hernando County, FL" },
    { "@type": "State", name: "Florida" },
  ],
  makesOffer: [
    "Mobile notary",
    "Remote online notarization",
    "Loan signing agent",
    "Apostille assistance",
    "Hospital notary",
  ].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
  aggregateRating: undefined,
  ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Public+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyBook />
        <BackToTop />
        <ChatQuiz site={{ name: SITE.name, phone: SITE.phone, phoneHref: SITE.phoneHref, smsHref: SITE.smsHref, bookMobile: SITE.bookMobile, bookOnline: SITE.bookOnline, slots: SITE.chatSlots || {}, tz: SITE.chatTimeZone, team: SITE.chatTeam, prices: PRICING.map(({ name, when, price }) => ({ name, when, price })), onlinePrice: SITE.onlinePrice, rating: SITE.rating, reviews: SITE.reviewCount, witness: SITE.witnessPrice, region: SITE.region, email: SITE.email, photos: { mobile: img(IMG.livingRoom, 500, 560), online: img(IMG.videoCall, 500, 560) } }} />
        <JsonLd data={business} />
        <Analytics />
        {SITE.metaPixelId && <MetaPixel id={SITE.metaPixelId} skip={META_SKIP} />}
      </body>
    </html>
  );
}
