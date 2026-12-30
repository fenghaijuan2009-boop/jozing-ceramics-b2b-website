import { GuideDirectory } from "../guides/guide-directory";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SiteFooter, SiteHeader } from "../site-shell";
import { catalogPdf } from "../catalog-pdf";
import styles from "./catalog.module.css";

const pdf = "/" + catalogPdf.filename;
const catalogTitle = "Download Wholesale Ceramic Tableware PDF Catalog | JOZING";
const catalogDescription = `View or download the ${catalogPdf.pages}-page 2026 JOZING wholesale ceramic tableware PDF catalog and price list. Send your selected product codes and quantities for a wholesale quotation.`;
export const metadata: Metadata = {
  title: catalogTitle,
  description: catalogDescription,
  alternates: { canonical: "https://www.jozing.com/guides/" },
  openGraph: { title: catalogTitle, description: catalogDescription, url: "https://www.jozing.com/guides/", type: "website", images: [{ url: "/catalog/jozing-product-catalog-2026-cover.webp", width: 778, height: 1100, alt: "2026 JOZING Wholesale Ceramic Tableware PDF Catalog" }] },
  twitter: { card: "summary_large_image", title: catalogTitle, description: catalogDescription, images: ["/catalog/jozing-product-catalog-2026-cover.webp"] },
};

export default function ProductCatalogPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "JOZING Product Catalog",
    url: "https://www.jozing.com/guides/",
    dateModified: catalogPdf.updated,
    mainEntity: {
      "@type": "DigitalDocument",
      name: "Product Catalog and Price from JOZING",
      url: `https://www.jozing.com${pdf}`,
      encodingFormat: "application/pdf",
      publisher: { "@id": "https://www.jozing.com/#organization" },
    },
  };
  return <main>
    <SiteHeader />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className={`shell ${styles.catalog}`}>
      <div className={styles.copy}>
        <p className="eyebrow">JOZING CERAMICS</p>
        <h1>Product Catalog (PDF)</h1>
        <p className={styles.intro}>Explore our ceramic collection and price list.</p>
        <p>Browse the catalog, save your preferred product codes and send us your quantities and destination port for a quotation.</p>
        <p className={styles.details}>2026 edition · {catalogPdf.pages} pages · PDF · {catalogPdf.size}</p>
        <div className={styles.actions}>
          <a className="btn primary" href={pdf} target="_blank" rel="noopener noreferrer" data-catalog-download>View catalog (PDF) ↗</a>
          <a className="btn" href={pdf} download={catalogPdf.filename} data-catalog-download>Download PDF ↓</a>
        </div>
        <p className={styles.notice}>Prices, stock availability, packing and delivery dates are subject to confirmation with your quotation.</p>
        <div className={styles.links}>
          <Link href="/stock/catalog/">Compare Ready Stock online →</Link>
          <Link href="/contact/?product=JOZING%20Product%20Catalog" rel="nofollow">Request a quotation →</Link>
        </div>
      </div>
      <a className={styles.cover} href={pdf} target="_blank" rel="noopener noreferrer" data-catalog-download aria-label="Open the JOZING product catalog PDF">
        <Image src="/catalog/jozing-product-catalog-2026-cover.webp" alt="Cover of Product Catalog and Price from JOZING, 2026 edition" width={778} height={1100} priority />
        <span>Product Catalog and Price from JOZING ↗</span>
      </a>
    </section>
    <GuideDirectory />
    <SiteFooter />
  </main>;
}
