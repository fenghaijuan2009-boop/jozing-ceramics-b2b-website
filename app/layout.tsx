import { company, companyHistory, companyFacility, companySameAs } from "../lib/company";
import { InquiryTracking } from "./inquiry-tracking";
import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { SiteAnalytics } from "./site-analytics";
import { QuoteListDrawer } from "./quote-list";

const sans = DM_Sans({ display: "optional", preload: false, variable: "--font-sans", subsets: ["latin"] });
const serif = Cormorant_Garamond({ display: "optional", preload: false, variable: "--font-serif", subsets: ["latin"], weight: ["500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jozing.com"),
  alternates: { canonical: "/" },
  verification: { google: ["PyzNVgmVXAYdBNxB2x4bVG306-fMzeVaKbCZH_98pQ0", "WG98Abrx_wPH8IVbfPUX7fCuSqpiD4-vaGrOmMYHELg"] },
  title: "Wholesale Ceramic Tableware from China | JOZING",
  description: "Source ceramic tableware from China by carton, pallet, ton or container. Ready stock, mixed loading and OEM/ODM sourcing for global B2B buyers.",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  icons: {
    icon: [
      { url: "/jozing-icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/jozing-icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/jozing-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/jozing-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  openGraph: { title: "JOZING Ceramics — Tableware supply, made flexible.", description: "Ready stock and OEM/ODM ceramic tableware manufacturing for global B2B buyers.", type: "website", images: [{ url: "/og.png", width: 1734, height: 907, alt: "JOZING Ceramics — Tableware supply, made flexible." }] },
  twitter: { card: "summary_large_image", title: "JOZING Ceramics — Tableware supply, made flexible.", description: "Ready stock and OEM/ODM ceramic tableware manufacturing for global B2B buyers.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const analyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-43Z67R5H54";
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.jozing.com/#organization",
    name: company.legalName,
    legalName: company.legalName,
    subjectOf: { "@id": "https://www.jozing.com/supplier-profile/#page", "@type": "ProfilePage", url: "https://www.jozing.com/supplier-profile/" },
    alternateName: ["JOZING", "JOZING Ceramics", "Jozing Wholesale"],
    brand: { "@type": "Brand", name: "JOZING Ceramics", alternateName: "JOZING" },
    url: company.website,
    logo: { "@type": "ImageObject", url: "https://www.jozing.com/jozing-logo.png", width: 240, height: 241 },
    image: "https://www.jozing.com/og.png",
    foundingDate: company.registrationYear,
    description: `${companyHistory} ${companyFacility}`,
    slogan: "Tableware supply, made flexible.",
    knowsAbout: [
      "ceramic tableware",
      "porcelain dinnerware",
      "hotel porcelain tableware",
      "ready-stock ceramic clearance lots",
      "bulk porcelain by the ton",
      "ceramic tableware OEM",
      "ceramic tableware ODM",
      "custom ceramic mug manufacturing",
      "ceramic export packing",
    ],
    knowsLanguage: ["en", "zh", "es", "fr", "pt", "ar", "vi", "id", "th", "de", "ru", "ja", "ko"],
    areaServed: "Worldwide",
    sameAs: companySameAs,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "JOZING B2B Ceramic Tableware Supply Catalog",
      url: "https://www.jozing.com/stock/catalog/",
      itemListElement: [
        { "@type": "OfferCatalog", name: "Wholesale Ready-Stock Ceramic Plates", url: "https://www.jozing.com/stock/ceramic-plates/" },
        { "@type": "OfferCatalog", name: "Wholesale Bulk Ceramic Mugs & Cups", url: "https://www.jozing.com/stock/ceramic-mug-cup/" },
        { "@type": "OfferCatalog", name: "Hotel & Restaurant Porcelain Dinnerware Sets", url: "https://www.jozing.com/stock/dinner-set-tableware/" },
        { "@type": "OfferCatalog", name: "Clearance Ceramic Stock Lots by Ton & Carton", url: "https://www.jozing.com/stock/hot-sale-by-ton-carton/" },
        { "@type": "OfferCatalog", name: "Custom OEM & ODM Ceramic Tableware Manufacturing", url: "https://www.jozing.com/oem-odm/" },
      ],
    },
    address: { "@type": "PostalAddress", streetAddress: company.streetAddress, addressLocality: company.addressLocality, addressRegion: company.addressRegion, addressCountry: company.addressCountry },
    contactPoint: { "@type": "ContactPoint", telephone: company.telephone, email: company.email, contactType: "sales", areaServed: "Worldwide", availableLanguage: ["English", "Chinese", "Spanish", "French", "Arabic", "Portuguese", "Vietnamese", "Indonesian", "Thai", "German", "Russian", "Japanese", "Korean"] },
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.jozing.com/#website",
    name: "JOZING - Wholesale Clearance Ceramic Tableware",
    alternateName: ["JOZING", "JOZING Ceramics", "Jozing Wholesale"],
    url: company.website,
    description: "Wholesale ready-stock clearance ceramic tableware and stocklot porcelain plates, bowls and mugs from China. Sourcing by carton, pallet, ton or container, with OEM/ODM sourcing for global B2B buyers.",
    publisher: { "@id": "https://www.jozing.com/#organization" },
    inLanguage: "en",
  };
  return <html lang="en"><head><link rel="alternate" type="text/plain" href="/llms.txt" title="JOZING Ceramics LLMs Summary" /><link rel="alternate" type="text/plain" href="/llms-full.txt" title="JOZING Ceramics Full Procurement Reference" /><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(website)}}/></head><body className={`${sans.variable} ${serif.variable}`}>{children}<QuoteListDrawer /><InquiryTracking />{analyticsId && /^G-[A-Z0-9]+$/.test(analyticsId) ? <SiteAnalytics measurementId={analyticsId} /> : null}</body></html>;
}
