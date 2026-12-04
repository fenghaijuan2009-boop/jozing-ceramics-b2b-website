import Link from "next/link";
import { ProductCard } from "../product-card";
import { oemProducts } from "../page";
import { oemBakewareCodes } from "../product-classification";
import { productSlug } from "../product-utils";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../site-shell";

const oemTitle = "Custom Ceramic Dinnerware Manufacturer (OEM & ODM) | JOZING";
const oemDescription = "Chaozhou OEM & ODM ceramic dinnerware and ceramic mug manufacturer. Develop bespoke ceramic tableware with custom shapes, reactive glazes, brand backstamps & export packing.";

export const metadata: Metadata = {
  alternates: { canonical: "/oem-odm/" },
  title: oemTitle,
  description: oemDescription,
  openGraph: { title: oemTitle, description: oemDescription, url: "https://www.jozing.com/oem-odm/", type: "website", images: [{ url: "/og.png", width: 1734, height: 907, alt: "JOZING OEM and ODM custom ceramic dinnerware manufacturer" }] },
  twitter: { card: "summary_large_image", title: oemTitle, description: oemDescription, images: ["/og.png"] },
};

const oemFaqs = [
  {
    q: "What is the difference between OEM and ODM ceramic tableware manufacturing?",
    a: "OEM (Original Equipment Manufacturing) develops bespoke shapes, embossments and specifications from your proprietary drawings or reference samples using new molds. ODM (Original Design Manufacturing) starts from JOZING's existing plate, bowl, mug and bakeware molds and customizes the glaze color, reactive finish, decal artwork, backstamp logo and packaging—reducing tooling cost and sampling time.",
  },
  {
    q: "Does JOZING manufacture custom ceramic mugs as well as full dinnerware sets?",
    a: "Yes. As an integrated ceramic tableware and ceramic mug manufacturer in Chaozhou, we produce custom porcelain and stoneware coffee mugs, cups and saucers, dinner and dessert plates, bowls, baking dishes and complete 12-piece or 16-piece dinnerware sets.",
  },
  {
    q: "Can you develop custom reactive glazes or match brand colors?",
    a: "Yes. Our glaze workshops formulate solid glaze shades matched to your color references as well as kiln-change reactive glazes, speckled finishes, hand-painted rims and kiln-fired decals. Because fired ceramics show natural mineral variation, acceptable shade tolerance ranges are agreed on physical pre-production samples.",
  },
  {
    q: "How are MOQ, sampling fees and production lead times determined?",
    a: "MOQ and lead time depend on customization depth: adding a backstamp logo, color glaze or decal onto an existing ODM shape requires a lower MOQ and faster sampling than developing a brand-new OEM mold. Share your reference, target quantity and delivery window to receive a project-specific quotation and schedule.",
  },
  {
    q: "How do you handle food-contact compliance and retail drop-test packaging?",
    a: "Glazes and food-contact decorations are specified for your destination market (such as US FDA, California Prop 65 or EU LFGB requirements). You can review our published SGS and ZTS sample reports and arrange batch-specific third-party testing, along with color gift boxes or drop-tested mail-order cartons.",
  },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
    { "@type": "ListItem", position: 2, name: "OEM/ODM", item: "https://www.jozing.com/oem-odm/" },
  ],
};

const process = [
  ["01", "Share your brief", "A reference image, sketch, target market or existing product tells us where to start. Shape, glaze, decoration, logo and packaging goals are captured in a short commercial brief."],
  ["02", "Feasibility & quote", "We review the design against production capability, quantity, decoration method and target price, then confirm sampling cost, timeline and commercial terms."],
  ["03", "Sampling", "Prototype samples confirm shape, glaze and decoration. Adjustments are made until the sample matches your commercial and quality requirement."],
  ["04", "Bulk production", "Production is scheduled against the confirmed sample. In-process checks cover forming, glazing, firing and decoration quality."],
  ["05", "QC & export packing", "Finished goods are inspected, packed to export standard and prepared for container loading with inspection support if required."],
];

const customizations = [
  ["Shape & size", "Plates, bowls, cups, mugs, sets and tableware shapes developed to your drawings or reference."],
  ["Glaze & color", "Glaze colors, finishes and surface effects matched to your brand or market taste."],
  ["Decoration", "Decal, hand-painted, underglaze and logo decoration applied to your artwork."],
  ["Packaging", "Carton configuration, protective inserts, gift boxes and brand packaging."],
];

export default function OemOdmPage() {
  const itemListSchema = { "@context": "https://schema.org", "@type": "ItemList", name: "JOZING OEM/ODM Ceramic Tableware", numberOfItems: oemProducts.length, itemListElement: oemProducts.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, url: `https://www.jozing.com/products/${productSlug(product.name)}/` })) };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: oemFaqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SiteHeader />
      <h1 className="shell listing-heading">OEM &amp; ODM Custom Ceramic Dinnerware Manufacturing</h1>
      <section className="shell stock-category-content">
        <p className="section-intro">Partner directly with a Chaozhou ceramic dinnerware and ceramic mug manufacturer to build bespoke ceramic tableware for retail brands, hospitality groups and importers. Start from our proven ODM molds or commission exclusive OEM shapes with custom glazes, decals, backstamps and retail packaging.</p>
        <nav className="stock-buying-nav" aria-label="OEM and ODM custom ceramic categories">
          <Link href="/oem-odm/custom-ceramic-mugs/">Custom Ceramic Mug Manufacturer →</Link>
          <Link href="/oem-odm/bakeware/">Custom Ceramic Bakeware Sets →</Link>
          <Link href="/factory/test-reports/">SGS &amp; ZTS Lab Reports →</Link>
          <Link href="/stock/">Need fast dispatch? Browse Ready Stock →</Link>
        </nav>

        <section className="buying-comparison" aria-labelledby="oem-vs-odm-title">
          <h2 id="oem-vs-odm-title">OEM vs. ODM custom dinnerware: choose the right manufacturing route</h2>
          <p>Both paths include pre-production sample approval, in-process firing checks and export packing planning. Select the route that fits your launch schedule, tooling budget and reorder horizon.</p>
          <div className="buying-table-scroll" role="region" aria-label="OEM versus ODM ceramic tableware comparison" tabIndex={0}>
            <table>
              <caption>Comparison of OEM and ODM custom ceramic tableware manufacturing at JOZING</caption>
              <thead>
                <tr><th scope="col">Factor</th><th scope="col">OEM (Build to Your Shape)</th><th scope="col">ODM (Customize Existing Molds)</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Best for</th><td>Tableware brands &amp; hotel groups needing proprietary silhouettes</td><td>Importers, DTC brands &amp; caterers launching quickly without tooling cost</td></tr>
                <tr><th scope="row">Mold &amp; tooling</th><td>New 3D drawing &amp; plaster/working molds developed to your brief</td><td>Zero new shape mold fee — select from existing JOZING shapes</td></tr>
                <tr><th scope="row">Customization scope</th><td>Exclusive shapes, embossed relief, clay body, glaze, decal, backstamp &amp; box</td><td>Solid or reactive glaze, hand-painted rim, decal artwork, logo &amp; packaging</td></tr>
                <tr><th scope="row">MOQ &amp; lead time</th><td>Confirmed per shape, decoration method and packaging specification</td><td>Lower entry MOQ &amp; faster strike-off sampling than full mold development</td></tr>
              </tbody>
            </table>
          </div>
          <div className="buying-links">
            <Link className="btn primary" href="/contact/?product=Custom%20ceramic%20dinnerware&purchaseType=OEM%20%2F%20ODM&source=%2Foem-odm%2F">Submit an OEM/ODM brief</Link>
            <Link href="/guides/oem-ceramic-dinnerware-moq-sampling-lead-time/">Read the OEM MOQ &amp; sampling guide →</Link>
            <Link href="/blog/what-is-reactive-glaze-dinnerware-wholesale/">Explore reactive glaze customization →</Link>
          </div>
        </section>

        <div className="product-grid">{oemProducts.filter(product => oemBakewareCodes.includes(product.code)).map(product => <ProductCard key={product.code} item={product} category="oem-bakeware" />)}</div>
        <h2 style={{ marginTop: "3rem" }}>Tableware, Cups &amp; Serving Collections</h2>
        <div className="product-grid">{oemProducts.filter(product => !oemBakewareCodes.includes(product.code)).map(product => <ProductCard key={product.code} item={product} category={"oem-odm"} />)}</div>
      </section>

      <section className="shell" style={{ paddingBottom: "3rem" }}>
        <div className="oem-intro" style={{ marginBottom: "2rem" }}>
          <p className="eyebrow">WHAT WE CUSTOMIZE</p>
          <h2>Every element of the product.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
          {customizations.map(([t, d]) => (
            <article key={t} style={{ border: "1px solid #e5e7eb", borderRadius: "12px", padding: "1.25rem", background: "#fff" }}>
              <h3 style={{ margin: "0 0 0.5rem", fontSize: "1.05rem" }}>{t}</h3>
              <p style={{ margin: 0, fontSize: "0.9rem", color: "#4b5563", lineHeight: 1.6 }}>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell" style={{ paddingBottom: "3rem" }}>
        <p className="eyebrow">HOW IT WORKS</p>
        <h2 style={{ fontSize: "1.6rem", margin: "0 0 1.5rem" }}>From brief to bulk, in five steps.</h2>
        <div style={{ display: "grid", gap: "1rem" }}>
          {process.map(([n, t, d]) => (
            <article key={n} style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "1rem", alignItems: "start", borderBottom: "1px solid #e5e7eb", paddingBottom: "1rem" }}>
              <span style={{ fontSize: "1.4rem", fontWeight: 700, color: "#0030F8" }}>{n}</span>
              <div>
                <h3 style={{ margin: "0 0 0.35rem", fontSize: "1.1rem" }}>{t}</h3>
                <p style={{ margin: 0, color: "#4b5563", fontSize: "0.92rem", lineHeight: 1.6 }}>{d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>



      <section className="shell buying-guide" aria-labelledby="oem-faq-heading">
        <h2 id="oem-faq-heading">Frequently asked questions about OEM &amp; ODM custom dinnerware</h2>
        {oemFaqs.map(({ q, a }) => <article key={q}><h3>{q}</h3><p>{a}</p></article>)}
        <div className="buying-links">
          <Link href="/oem-odm/custom-ceramic-mugs/">Custom ceramic mug manufacturing →</Link>
          <Link href="/order-information/">Payment, FOB/CIF shipping &amp; quality inspection →</Link>
        </div>
      </section>

      <section className="page-cta">
        <div className="shell">
          <p className="eyebrow">START A CUSTOM PROJECT</p>
          <h2>Send your reference — we&apos;ll check feasibility.</h2>
          <div>
            <a className="btn primary" href="/contact/?product=Custom%20ceramic%20tableware&purchaseType=OEM%20%2F%20ODM&source=%2Foem-odm%2F">Discuss your project</a>
            <Link className="btn text" href="/stock/">Browse ready stock instead →</Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
