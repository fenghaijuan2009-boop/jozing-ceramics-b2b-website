import type { Metadata } from "next";
import Link from "next/link";
import { stockLots } from "../../page";
import { stockCategories } from "../../stock-categories";
import { ProductCard } from "../../product-card";
import { productSlug } from "../../product-utils";
import { PageHero, SiteFooter, SiteHeader } from "../../site-shell";

const pageTitle = "Custom Ceramic Mug Manufacturer (OEM & Wholesale) | JOZING";
const pageDescription = "Factory-direct ceramic mug manufacturer in Chaozhou, China. Custom logo coffee mugs, reactive glaze stoneware mugs, backstamps & export retail packaging for B2B buyers.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/oem-odm/custom-ceramic-mugs/" },
  openGraph: { title: pageTitle, description: pageDescription, url: "https://www.jozing.com/oem-odm/custom-ceramic-mugs/", type: "website", images: [{ url: "/og.png", width: 1734, height: 907, alt: "JOZING custom ceramic mug manufacturer OEM and wholesale" }] },
  twitter: { card: "summary_large_image", title: pageTitle, description: pageDescription, images: ["/og.png"] },
};

const mugFaqs = [
  {
    q: "What is the minimum order quantity (MOQ) for custom ceramic mugs?",
    a: "MOQ depends on the customization depth. Adding a single-color logo decal or bottom backstamp onto an existing ODM mug silhouette requires a smaller minimum than developing a bespoke OEM mug shape, multi-color wrap decal or custom color gift box. Send your mug reference and target quantity for a project-specific MOQ and sample quote.",
  },
  {
    q: "What mug capacities and materials can JOZING manufacture?",
    a: "We manufacture porcelain, stoneware and new bone china mugs across popular commercial sizes—including 8 oz (240 ml) espresso/tea cups, 11–12 oz (320–360 ml) classic coffee mugs, 14 oz café mugs and 16 oz (480 ml) large mugs.",
  },
  {
    q: "How are brand logos applied so they survive commercial dishwashers?",
    a: "For hospitality and retail durability, we apply kiln-fired ceramic decals (underglaze or high-temperature onglaze firing) and fired bottom backstamps rather than peelable surface stickers. Confirm any real-gold or metallic trim care limits during sampling.",
  },
  {
    q: "Can I buy ready-stock wholesale ceramic mugs if I need faster shipment?",
    a: "Yes. If you do not need custom branding, browse our Wholesale Ceramic Mugs & Cups ready-stock collection starting from 200 to 1,000 pieces per SKU for faster container consolidation.",
  },
];

export default function CustomCeramicMugsPage() {
  const mugCategory = stockCategories.find(c => c.slug === "ceramic-mug-cup");
  const featuredMugs = stockLots.filter(product => mugCategory?.codes.includes(product.code)).slice(0, 8);
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "OEM/ODM", item: "https://www.jozing.com/oem-odm/" },
        { "@type": "ListItem", position: 3, name: "Custom Ceramic Mugs", item: "https://www.jozing.com/oem-odm/custom-ceramic-mugs/" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "JOZING Ceramic Mug Reference Shapes & Wholesale Stock",
      numberOfItems: featuredMugs.length,
      itemListElement: featuredMugs.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: `https://www.jozing.com/products/${productSlug(p.name)}/`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: mugFaqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />
      <PageHero
        eyebrow="OEM / ODM · CERAMIC MUG MANUFACTURER"
        title="Custom ceramic mug manufacturing for brands, cafés & importers."
        intro="Develop private-label stoneware and porcelain coffee mugs directly with our Chaozhou factory. Customize silhouette, reactive or Pantone-matched glazes, kiln-fired logo decals, backstamps and drop-tested retail packaging."
      />
      <section className="shell stock-category-content">
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/oem-odm/">OEM/ODM</Link> / Custom Ceramic Mugs</nav>

        <section className="buying-comparison" aria-labelledby="mug-oem-specs">
          <h2 id="mug-oem-specs">Custom ceramic mug capabilities &amp; packaging specifications</h2>
          <p>Share your reference mug photo, target capacity, logo artwork (AI/PDF) and destination port so we can confirm tooling, strike-off sample timing and FOB/CIF container loading.</p>
          <div className="buying-table-scroll" role="region" aria-label="Custom ceramic mug OEM specifications" tabIndex={0}>
            <table>
              <caption>Factory OEM and ODM specifications for custom ceramic coffee mugs</caption>
              <thead>
                <tr><th scope="col">Specification</th><th scope="col">Available B2B options</th><th scope="col">Buyer checkpoint</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Capacities</th><td>8 oz (240 ml), 11 oz (320 ml), 12 oz (350 ml), 14 oz (420 ml), 16 oz (480 ml)</td><td>Confirm rim-full vs. usable fill volume &amp; espresso machine clearance.</td></tr>
                <tr><th scope="row">Clay bodies</th><td>Stoneware, high-white porcelain, new bone china</td><td>Match wall thickness and heat retention to café or retail use.</td></tr>
                <tr><th scope="row">Glazes &amp; decoration</th><td>Solid color glaze, two-tone interior/exterior, kiln-change reactive glaze, embossed relief, kiln-fired decals &amp; base backstamps</td><td>Approve physical fired samples for shade tolerance and decal alignment.</td></tr>
                <tr><th scope="row">Export packaging</th><td>5-ply partitioned bulk cartons (36–48 pcs/ctn), individual brown/color gift boxes, drop-test mail-order cartons &amp; export pallets</td><td>Request final carton dimensions, gross weight and 20GP/40HQ loading plan.</td></tr>
              </tbody>
            </table>
          </div>
          <div className="buying-links">
            <Link className="btn primary" href="/contact/?product=Custom%20ceramic%20mugs&purchaseType=OEM%20%2F%20ODM&source=%2Foem-odm%2Fcustom-ceramic-mugs%2F">Request a custom mug quotation</Link>
            <Link href="/stock/ceramic-mug-cup/">Need ready stock? Browse wholesale ceramic mugs →</Link>
            <Link href="/factory/test-reports/">Review SGS &amp; ZTS lab reports →</Link>
          </div>
        </section>

        <h2>Reference ceramic mug shapes &amp; ready-stock wholesale options</h2>
        <p>Start with an existing ready-stock mug for immediate bulk orders or use any silhouette below as a reference for ODM glaze, logo and packaging customization.</p>
        <div className="product-grid">{featuredMugs.map(product => <ProductCard key={product.code} item={product} category="oem-odm" />)}</div>
      </section>

      <section className="shell buying-guide" aria-labelledby="mug-oem-faq">
        <h2 id="mug-oem-faq">Frequently asked questions for ceramic mug buyers</h2>
        {mugFaqs.map(({ q, a }) => <article key={q}><h3>{q}</h3><p>{a}</p></article>)}
        <div className="buying-links">
          <Link href="/blog/ceramic-mug-wholesale-guide/">Read the ceramic mug wholesale pricing guide →</Link>
          <Link href="/blog/cafe-coffee-shop-mugs-wholesale/">Café &amp; coffee shop mug buying guide →</Link>
          <Link href="/oem-odm/">Explore all OEM/ODM tableware capabilities →</Link>
        </div>
      </section>

      <section className="page-cta">
        <div className="shell">
          <p className="eyebrow">CUSTOM CERAMIC MUGS</p>
          <h2>Send your mug reference, logo artwork and target quantity.</h2>
          <div>
            <Link className="btn primary" href="/contact/?product=Custom%20ceramic%20mugs&purchaseType=OEM%20%2F%20ODM&source=%2Foem-odm%2Fcustom-ceramic-mugs%2F">Discuss custom mugs</Link>
            <Link className="btn text" href="/stock/ceramic-mug-cup/">Browse ready-stock mugs instead →</Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
