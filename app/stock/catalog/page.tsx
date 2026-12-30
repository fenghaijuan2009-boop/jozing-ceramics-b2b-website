import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "../../site-shell";
import { catalogPdf } from "../../catalog-pdf";
import { CatalogBrowser } from "./catalog-browser";
import { PackingCalculator } from "./packing-calculator";
import { catalogPrepared, catalogRows, catalogNotice } from "./catalog-data";
import "./catalog.css";

export const metadata: Metadata = {
  title: "Ready Stock Ceramic Catalog | Prices, MOQ & Packing | JOZING",
  description: "Compare JOZING ready-stock ceramic mugs, plates and stock lots. Download the wholesale price and MOQ catalog, view packing details and estimate carton volume.",
  alternates: { canonical: "/stock/catalog/" },
  twitter: { card: "summary_large_image", title: "JOZING Ready Stock Procurement Catalog", description: "Compare published prices, minimum orders and packing. Download the ceramic wholesale catalog.", images: ["/products/mug-11000037532651/main-01.webp"] },
  openGraph: { title: "JOZING Ready Stock Procurement Catalog", description: "Compare published prices, minimum orders and packing. Download the ceramic wholesale catalog.", url: "https://www.jozing.com/stock/catalog/", images: [{ url: "https://www.jozing.com/products/mug-11000037532651/main-01.webp", width: 960, height: 960 }] },
};

export default function CatalogPage() {
  const dateModified = catalogPdf.updated > catalogPrepared ? catalogPdf.updated : catalogPrepared;
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: "JOZING Ready Stock Procurement Catalog", url: "https://www.jozing.com/stock/catalog/", dateModified, description: catalogNotice, mainEntity: { "@type": "ItemList", numberOfItems: catalogRows.length, itemListElement: catalogRows.map((row, index) => ({ "@type": "ListItem", position: index + 1, name: row.name, url: `https://www.jozing.com${row.href}` })) } };
  return <main><SiteHeader /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }} /><div className="shell procurement-catalog">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/stock/">Ready Stock</Link><span>/</span><span>Procurement catalog</span></nav>
    <header className="catalog-hero">
      <div>
        <p className="eyebrow">JOZING BUYER RESOURCES</p>
        <h1>Ready Stock<br />Procurement Catalog</h1>
        <p className="catalog-deck">Compare prices, minimum orders and packing details for the products on your shortlist.</p>
        <p className="catalog-date">Online catalog updated <time dateTime={catalogPrepared}>{new Date(catalogPrepared).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time> · {catalogRows.length} published products</p>
      </div>
      <aside className="catalog-download">
        <span className="eyebrow">DOWNLOADS</span>
        <h2>Compare prices offline</h2>
        <p>Get price tiers, order minimums and product links for all {catalogRows.length} listings.</p>
        <a className="btn primary" href="/stock/catalog/download.csv" download="jozing-ready-stock-catalog.csv">Download price list (CSV) ↓</a>
        <div className="catalog-reference">
          <a href={"/" + catalogPdf.filename} download={catalogPdf.filename} data-catalog-download>Product catalog (PDF, {catalogPdf.pages} pages, {catalogPdf.size}) ↓</a>
          <p>Use the PDF for designs. Printed prices may differ from online prices.</p>
        </div>
      </aside>
    </header>
    <p className="catalog-notice">{catalogNotice}</p>
    <CatalogBrowser rows={catalogRows} />
    <PackingCalculator />
    <section className="catalog-next"><div><p className="eyebrow">FROM SHORTLIST TO QUOTATION</p><h2>Send us your product codes.</h2><p>Include quantities, destination port and preferred assortment. We will confirm availability, the applicable price tier and the packing list for your order.</p><Link className="btn primary" href="/contact/?product=Ready%20Stock%20Procurement%20Catalog" rel="nofollow">Request availability & quotation →</Link></div><div><h3>Useful buying guides</h3><Link href="/guides/buy-ceramic-tableware-by-ton-from-china/">Compare ton-based offers →</Link><Link href="/guides/ceramic-container-loading-guide/">Plan cartons and mixed loading →</Link><Link href="/guides/ceramic-stock-lots-vs-regular-production/">Choose stock or OEM/ODM →</Link></div></section>
  </div><SiteFooter /></main>;
}

