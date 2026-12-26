import Link from "next/link";
import { ProcurementNav } from "../procurement-nav";
import type { Metadata } from "next";
import { ProductCard } from "../product-card";
import { stockLots } from "../page";
import { productSlug } from "../product-utils";
import { SiteFooter, SiteHeader } from "../site-shell";
import { ListingUpdate } from "../listing-update";
import { CatalogLink } from "./catalog-link";

const stockTitle = "Wholesale Ceramic Tableware Ready Stock: Prices & MOQ | JOZING";
const stockDescription = "Source wholesale ceramics and ready-stock tableware direct from Chaozhou ceramic wholesalers. Compare bulk plates, mugs, bowls & dinnerware sets by piece, carton or ton.";

export const metadata: Metadata = {
  alternates: { canonical: "/stock/" },
  title: stockTitle,
  description: stockDescription,
  openGraph: { title: stockTitle, description: stockDescription, url: "https://www.jozing.com/stock/", type: "website", images: [{ url: "/og.png", width: 1734, height: 907, alt: "JOZING wholesale ceramic tableware ready stock" }] },
  twitter: { card: "summary_large_image", title: stockTitle, description: stockDescription, images: ["/og.png"] },
};

const stockFaqs = [
  {
    q: "What is the minimum order quantity (MOQ) for ready-stock wholesale ceramics?",
    a: "MOQ depends on the selected listing and selling unit. Many ready-stock plates, bowls and sets start from 48 to 200 pieces or sets, bulk mug lots start from 200 to 1,000 pieces, and mixed ton-priced stocklots start from 1 ton. Multiple in-stock SKUs can be combined for LCL pallets or mixed 20GP/40HQ containers.",
  },
  {
    q: "How should B2B buyers choose between buying by piece, by carton or by ton?",
    a: "Per-piece and per-set listings suit restaurants, boutiques and retailers needing specific shapes and counts. Carton pricing simplifies small wholesale assortments, while ton-based stocklots offer the lowest entry cost per piece for importers and discount chains able to take mixed shapes.",
  },
  {
    q: "Can I verify food-contact safety and export packing before confirming a stock order?",
    a: "Yes. Request dated stock photos, carton dimensions, gross weight and CBM for your shortlist, and review JOZING's published SGS (CANHG2307611901) and ZTS (ZTS23090909ZRCR1) food-contact reports to verify whether the tested samples match your selected items.",
  },
  {
    q: "When should I choose OEM/ODM custom production instead of ready stock?",
    a: "Choose ready stock when speed, low MOQ or clearance value matters most. Choose OEM/ODM manufacturing when you need repeatable reorders, custom brand backstamps, exclusive Pantone or reactive glazes, or custom retail gift packaging.",
  },
];

export default function StockPage() {
  const url = "https://www.jozing.com/stock/";
  const itemListSchema = { "@id": url + "#items", "@context": "https://schema.org", "@type": "ItemList", name: "JOZING Wholesale Ceramic Tableware Ready Stock", numberOfItems: stockLots.length, itemListElement: stockLots.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, url: `https://www.jozing.com/products/${productSlug(product.name)}/` })) };
  const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" }, { "@type": "ListItem", position: 2, name: "Wholesale Ready Stock", item: "https://www.jozing.com/stock/" }] };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: stockFaqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SiteHeader />
      <h1 className="shell listing-heading">Wholesale Ceramic Tableware Ready Stock</h1>
      <section className="shell stock-category-content">
        <p className="section-intro">Compare ceramic tableware by piece, set, carton or ton. Check the minimum order and USD price for each lot before planning a mixed container.</p>
        <p><small><ListingUpdate url={url} name="Wholesale Ceramic Tableware Ready Stock" /> · Ask for a dated packing list and a quote for the available quantity.</small></p>
        <ProcurementNav /><CatalogLink />
        <div className="buying-links">
          <Link href="/stock/stock-best-sale/">Ready stock picks →</Link>
          <Link href="/fr/vaisselle-professionnelle/" lang="fr">Vaisselle pour restaurants en gros →</Link>
          <Link href="/ar/restaurant-tableware/" lang="ar" dir="rtl">أواني المطاعم بالجملة</Link>
        </div>
        <nav className="stock-buying-nav" aria-label="Popular wholesale categories"><Link href="/stock/ceramic-plates/">Wholesale ceramic plates</Link><Link href="/stock/ceramic-mug-cup/">Wholesale ceramic mugs</Link><Link href="/stock/dinner-set-tableware/">Wholesale dinnerware &amp; crockery</Link><Link href="/stock/ceramic-bowl/">Wholesale ceramic bowls</Link><Link href="/stock/hot-sale-by-ton-carton/">Stock lots by ton &amp; carton</Link><Link href="/es/vajilla-por-tonelada/" hrefLang="es">Tableware by the ton (Spanish)</Link></nav>
        <p>{stockLots.length} ready-stock products</p>
        <div className="product-grid">{stockLots.map(product => <ProductCard key={product.code} item={product} category={"ready-stock"} />)}</div>

        <section className="buying-comparison" aria-labelledby="stock-formats-title">
          <h2 id="stock-formats-title">Compare wholesale ceramic buying formats: piece, carton or ton</h2>
          <p>Use the same selling unit when comparing ceramic wholesalers. Confirm net ceramic weight versus gross packed weight, carton CBM and saleable assortment before finalizing your shipment.</p>
          <div className="buying-table-scroll" role="region" aria-label="Wholesale buying format comparison" tabIndex={0}>
            <table>
              <caption>How JOZING ready-stock ceramic lots are structured for B2B buyers</caption>
              <thead>
                <tr><th scope="col">Buying format</th><th scope="col">Best for</th><th scope="col">Typical starting MOQ</th><th scope="col">Key check before ordering</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">By Piece / Set</th><td>Restaurants, cafés, wedding planners &amp; retail test orders</td><td>48–200 pieces or sets (item-specific)</td><td>Confirm matching diameter/capacity, glaze consistency &amp; spares.</td></tr>
                <tr><th scope="row">By Carton</th><td>Regional wholesalers &amp; multi-SKU gift/homeware importers</td><td>Item-specific carton minimum</td><td>Compare pieces per carton, carton CBM and gross weight.</td></tr>
                <tr><th scope="row">By Ton (Stocklot)</th><td>Liquidation buyers, discount chains &amp; high-volume importers</td><td>From 1 ton (mixed-container options)</td><td>Verify net vs. gross weight basis, dated lot photos &amp; shape mix.</td></tr>
              </tbody>
            </table>
          </div>
          <div className="buying-links">
            <Link href="/oem-odm/">Need repeatable branding or custom molds? Explore OEM/ODM →</Link>
            <Link href="/blog/how-many-plates-does-a-restaurant-need/">B2B plate sizing standards &amp; restaurant counts →</Link>
            <Link href="/order-information/">Payment, FOB/CIF shipping &amp; breakage claims →</Link>
          </div>
        </section>
      </section>

      <section className="shell buying-guide" aria-labelledby="stock-faq-heading">
        <h2 id="stock-faq-heading">Frequently asked questions about buying wholesale ceramics from stock</h2>
        {stockFaqs.map(({ q, a }) => <article key={q}><h3>{q}</h3><p>{a}</p></article>)}
        <div className="buying-links">
          <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">Convert price per ton to cost per piece →</Link>
          <Link href="/factory/test-reports/">Review SGS &amp; ZTS lab reports →</Link>
        </div>
      </section>

      <section className="page-cta">
        <div className="shell">
          <p className="eyebrow">LIVE AVAILABILITY</p>
          <h2>Tell us what you need and where it is shipping.</h2>
          <p>Include the product category, estimated quantity, target price and destination port so we can match the right stock lot.</p>
          <div>
            <a className="btn primary" href="/contact/">Request the current stock list</a>
            <a className="btn text" href="https://wa.me/8617825907898?text=Hello%20JOZING%2C%20please%20send%20me%20your%20current%20ceramic%20tableware%20stock%20list." target="_blank" rel="noreferrer">Ask on WhatsApp →</a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

