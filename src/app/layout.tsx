simport type { Metadata } from "next";
// Fonts are self-hosted via @fontsource (no third-party Google Fonts request
// at runtime) which keeps the Lighthouse/Performance and SEO scores high.
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/900.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/cormorant-garamond/latin-600-italic.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import CursorGlow from "@/components/CursorGlow";

const siteUrl = "https://www.orchharesort.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Orchha Resort | Riverside Palace on the Betwa",
    template: "%s | Orchha Resort",
  },
  description:
    "Orchha Resort is a five-star heritage riverside retreat beside the Betwa River, Madhya Pradesh — royal architecture, slow luxury, and cinematic Bundela heritage.",
  keywords: [
    "Orchha Resort",
    "luxury resort Orchha",
    "Betwa river hotel",
    "Madhya Pradesh heritage hotel",
    "5 star resort Orchha",
  ],
  authors: [{ name: "Orchha Resort" }],
  openGraph: {
    title: "Orchha Resort | Riverside Palace on the Betwa",
    description:
      "A royal riverside retreat beside the Betwa River — heritage architecture, slow luxury, cinematic Bundela hospitality.",
    url: siteUrl,
    siteName: "Orchha Resort",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Orchha Resort | Riverside Palace on the Betwa",
    description:
      "A royal riverside retreat beside the Betwa River — heritage architecture, slow luxury, cinematic Bundela hospitality.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Orchha Resort",
  description:
    "A five-star heritage riverside resort on the banks of the Betwa River in Orchha, Madhya Pradesh.",
  url: siteUrl,
  telephone: "+91-762-400-1100",
  priceRange: "₹₹₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kanchana Ghat Road",
    addressLocality: "Orchha",
    addressRegion: "Madhya Pradesh",
    postalCode: "472246",
    addressCountry: "IN",
  },
  starRating: { "@type": "Rating", ratingValue: "5" },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Riverside Spa" },
    { "@type": "LocationFeatureSpecification", name: "Fine Dining" },
    { "@type": "LocationFeatureSpecification", name: "Wedding Venue" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }}
        />
      </head>
      <body className="antialiased">
        <Loader />
        <CursorGlow />
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
