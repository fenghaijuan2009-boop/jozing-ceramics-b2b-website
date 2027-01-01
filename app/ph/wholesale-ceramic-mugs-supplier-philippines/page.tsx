import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ph/wholesale-ceramic-mugs-supplier-philippines/";
const pageTitle = "Coffee Mug & Divisoria Mugs Supplier Philippines | JOZING";
const pageDescription =
  "China coffee mug supplier for Philippines: 60-pc Divisoria cartons ($12.70), 450 mL Bohemian & corporate gift mugs ($0.39–$0.52) & OEM kiln-fired logos.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20sourcing%20wholesale%20or%20OEM%20ceramic%20mugs%20for%20the%20Philippines%20(page%20ph%2Fwholesale-ceramic-mugs-supplier-philippines).%20City%2FForwarder%3A%20___%20%2F%20SKU%3A%20___%20%2F%20Qty%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "en-PH": pagePath,
      en: "/stock/ceramic-mug-cup/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "en_PH",
    type: "website",
    images: [{ url: "/og.png", width: 1734, height: 907, alt: pageTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/og.png"],
  },
};

type Row = { slug: string; label: string; cells: string[] };

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Ceramic Coffee Mugs (60 Pcs / Master Carton)",
    cells: ["350–400 ml (60/ctn)", "$16.10 · $14.60 · $13.40 · $12.70 / ctn", "6–39 · 40–99 · 100–999 · ≥1,000 ctns", "From ~$0.21/mug (Divisoria / wholesale resale)"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Textured Glazed Ceramic Coffee Mugs (300–350 mL)",
    cells: ["50–55 pcs / ctn", "$0.23 · $0.22 · $0.21 / pc", "200–1,999 · 2,000–9,999 · ≥10,000", "Cafés, souvenir shops & gift bundles"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "Classic White 12 oz Ceramic Coffee Mugs (350–400 mL)",
    cells: ["350–400 ml white", "$0.24 · $0.22 · $0.21 / pc", "1,000–2,999 · 3,000–9,999 · ≥10,000", "Office pantry, restaurants & wholesale"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "450 mL Bohemian Ceramic Coffee Mugs (5 Geometric Designs)",
    cells: ["450 ml (15.2 oz)", "$0.45 · $0.42 · $0.39 / pc", "200–999 · 1,000–4,899 · ≥4,900", "Modern cafés, lifestyle boutiques & online sellers"],
  },
  {
    slug: "wholesale-400-450-ml-round-belly-porcelain-coffee-mugs-with-color-matched-rims-handles",
    label: "400–450 mL Round-Belly Porcelain Mugs (4 Rim Colors)",
    cells: ["400–450 ml", "$0.42 / pc", "≥200 pcs", "Specialty coffee shops & corporate gifts"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Cute 3D Novelty Ceramic Coffee Mugs (54 Pcs / Carton)",
    cells: ["54 pcs/ctn (0.07 CBM)", "$0.42 · $0.38 · $0.33 / pc", "1,000–9,999 · 10,000–29,999 · ≥30,000", "Holiday giveaways & retail gift chains"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "450 mL Black Zodiac Mug with Individual Gift Box",
    cells: ["450 ml gift-boxed", "$0.52 · $0.51 · $0.49 / pc", "200–499 · 500–999 · ≥1,000", "Ready-to-gift corporate & Christmas boxes"],
  },
];

const faqs = [
  {
    q: "Are JOZING ready-stock ceramic mugs coated for heat-press sublimation in the Philippines?",
    a: "No. Ready-stock mugs listed on this page do NOT have a polymer sublimation coating. If you are a corporate giveaway supplier, coffee chain or brand in Metro Manila, Cebu or Davao looking for custom ceramic mugs with your logo, we manufacture OEM/ODM mugs with permanent kiln-fired ceramic decals (dishwasher-safe and fade-resistant).",
  },
  {
    q: "What is the minimum order for wholesale ceramic mugs shipped to the Philippines?",
    a: "Master cartons of 60 assorted 12 oz mugs start from just 6 cartons ($16.10/carton) and drop to $12.70/carton at 1,000+ cartons. Individual ready-stock styles (such as our 450 mL Bohemian mugs and gift-box zodiac mugs) start at 200 pieces per SKU. Small-to-medium batches can be delivered directly to your Guangzhou or Yiwu sea-cargo forwarder to Manila or Cebu.",
  },
  {
    q: "How many cartons of ceramic mugs fit in 1 CBM for China-to-Manila sea-cargo forwarders?",
    a: "Using published carton dimensions from our 3D novelty mugs (JZ-A1601655571782: 54 pcs/carton, 62 × 35 × 33 cm, 24–25 kg gross), one master carton equals 0.07161 CBM—roughly 13–14 cartons (~700–750 mugs) per cubic meter before palletizing. Always confirm exact carton dimensions and gross weight for your chosen SKU code before booking CBM space.",
  },
  {
    q: "Can I combine wholesale ceramic mugs with white hotel plates in one shipment?",
    a: "Yes. Mixing heavy ceramic plates on the lower layer with 60-piece coffee mug cartons above maximizes both weight and CBM efficiency in a 20GP/40HQ container or consolidated sea-cargo shipment. See our Philippines Ceramic Plates & Hotelware page for matching plate SKUs.",
  },
];

function buildRowWa(code: string) {
  const msg = `Hello JOZING, please send Philippines wholesale mug quote, dated photos and carton CBM for SKU ${code} (page jozing.com${pagePath}). City/Forwarder: ___ / Qty: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function PhilippinesCeramicMugsPage() {
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "en-PH",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "Philippines Wholesale Tableware", item: "https://www.jozing.com/ph/wholesale-ceramic-plates-dinnerware-philippines/" },
          { "@type": "ListItem", position: 3, name: "Philippines Ceramic Mugs Supplier", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Wholesale ceramic coffee mugs, gift mugs & OEM mugs for the Philippines — JOZING",
        numberOfItems: mugItems.length,
        itemListElement: mugItems.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${item.label} (${item.product.code})`,
          url: `https://www.jozing.com/products/${item.slug}/`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <main className={styles.page} lang="en-PH">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Chaozhou Factory &amp; Stock Warehouse → Manila · Makati · BGC · Divisoria · Cebu · Davao · Guangzhou CBM Forwarders</span>
          <span>
            <a href={`mailto:${company.email}`}>{company.email}</a> ·{" "}
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
              WhatsApp {company.whatsapp}
            </a>
          </span>
        </div>
      </div>

      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics Home">
            JOZING
            <span>CERAMICS · PH MUGS B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Philippines ceramic mugs navigation">
            <Link href={pagePath} aria-current="page">
              PH Ceramic Mugs
            </Link>
            <Link href="/ph/wholesale-ceramic-plates-dinnerware-philippines/">
              PH Plates &amp; Hotelware
            </Link>
            <Link href="/oem-odm/custom-ceramic-mugs/">OEM Logo Mugs</Link>
            <Link href="/stock/ceramic-mug-cup/">All Mugs</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Quote PH Mugs →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>PHILIPPINES · COFFEE MUG SUPPLIER, MUGS SUPPLIER DIVISORIA, CORPORATE &amp; GIFT MUGS</span>
          <h1>Direct China Coffee Mug &amp; Divisoria Mugs Supplier for the Philippines: Bulk Cartons, Gift Mugs &amp; Corporate OEM</h1>
          <p>
            Supply your Philippine corporate giveaway agency, café chain, boutique gift shop or{" "}
            <strong>Divisoria wholesale bodega</strong> direct from our Chaozhou factory warehouse:{" "}
            <strong>60-piece 12 oz ceramic coffee mug cartons from $12.70/ctn (≥1,000 ctns)</strong>,{" "}
            <strong>450 mL Bohemian geometric mugs ($0.39–$0.45/pc, MOQ 200)</strong>,{" "}
            <strong>gift-boxed zodiac mugs ($0.49–$0.52/pc)</strong> and{" "}
            <strong>corporate mugs with OEM kiln-fired logo decals</strong>. Ship LCL via your Guangzhou/Yiwu
            China-to-Manila CBM sea-cargo forwarder or full container to Manila, Cebu and Davao.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsApp for Mug Photos, CBM &amp; PH Quote
            </a>
            <a href="#ph-mug-prices" className={styles.secondaryButton}>
              View Wholesale Mug Prices ↓
            </a>
            <Link href="/oem-odm/custom-ceramic-mugs/" className={styles.textLink}>
              Custom Logo OEM Mugs Guide →
            </Link>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>From $12.70 / 60-pc ctn</strong>
              <span>~$0.21/mug at 1,000+ cartons (MOQ 6 ctns)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $0.39 / Bohemian mug</strong>
              <span>450 mL 5 geometric prints (MOQ 200 pcs)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Gift-Box &amp; 3D Novelty</strong>
              <span>Ready for corporate &amp; Christmas gifting</span>
            </div>
            <div className={styles.trustItem}>
              <strong>OEM Kiln-Fired Decals</strong>
              <span>Not sublimation — permanent custom logo firing</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={mugItems[3].product.image}
            alt="Wholesale 450 mL Bohemian ceramic coffee mugs and bulk gift mugs supplied from China to the Philippines — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Code {mugItems[3].product.code}:</strong> 450 mL Bohemian ceramic coffee mugs in 5 geometric designs
            — $0.45/pc (200–999 pcs) down to $0.39/pc (≥4,900 pcs). Microwave &amp; dishwasher safe.
          </figcaption>
        </figure>
      </section>

      <section id="ph-mug-prices" className={styles.section}>
        <h2>1. Wholesale Coffee Mugs, Divisoria 60-Piece Cartons &amp; Corporate Gift Mugs</h2>
        <p>
          Compare published USD origin reference prices across our fastest-moving ceramic mugs for Philippine wholesalers,
          café chains and gift resellers. <em>Important: none of these ready-stock mugs have sublimation coating; contact us for OEM kiln-fired logo branding.</em>
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Mug &amp; SKU Code</th>
                <th scope="col">Capacity / Carton</th>
                <th scope="col">Published USD Price</th>
                <th scope="col">MOQ / Tiers</th>
                <th scope="col">PH Wholesale Fit</th>
                <th scope="col">Quote</th>
              </tr>
            </thead>
            <tbody>
              {mugItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image src={item.product.image} alt={item.label} width={52} height={52} className={styles.productThumb} loading="lazy" />
                      <div className={styles.productMeta}>
                        <Link href={`/products/${item.slug}/`}>{item.label}</Link>
                        <small>{item.product.code}</small>
                      </div>
                    </div>
                  </td>
                  <td>{item.cells[0]}</td>
                  <td className={styles.price}>{item.cells[1]}</td>
                  <td>{item.cells[2]}</td>
                  <td>{item.cells[3]}</td>
                  <td>
                    <a href={buildRowWa(item.product.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
                      Quote
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>Packing &amp; pricing note:</strong> Published USD prices are origin catalog reference tiers. Exact
          pieces per carton, carton CBM, gross weight and delivery to your Guangzhou/Yiwu forwarder or Manila/Cebu port
          are confirmed in writing on your quotation.
        </p>
      </section>

      <section id="faq" className={styles.section}>
        <h2>2. Frequently Asked Questions — Buying Wholesale Ceramic Mugs in the Philippines</h2>
        <div className={styles.faqList}>
          {faqs.map((item) => (
            <article key={item.q} className={styles.faqItem}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="quote" className={styles.quoteSection}>
        <div className={styles.quoteGrid}>
          <div>
            <span className={styles.eyebrow}>DIRECT CHINA MUG SUPPLIER · PHILIPPINES B2B</span>
            <h2>Request Dated Stock Photos, Carton CBM &amp; OEM Mug Quotation</h2>
            <p>
              Share your required mug SKU or custom logo brief, quantity and destination (Guangzhou CBM forwarder or
              Manila/Cebu/Davao port).
            </p>
            <ul>
              <li>
                <strong>WhatsApp B2B:</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <strong>Email:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <strong>Supplier:</strong> {company.legalName} (ceramic experience since 2003; registered 2017)
              </li>
            </ul>
            <p>
              Related pages:{" "}
              <Link href="/ph/wholesale-ceramic-plates-dinnerware-philippines/">PH Plates &amp; Hotelware Hub</Link> ·{" "}
              <Link href="/oem-odm/custom-ceramic-mugs/">OEM Custom Ceramic Mugs</Link> ·{" "}
              <Link href="/blog/ceramic-mug-wholesale-guide/">Ceramic Mug Wholesale Pricing Guide</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="en" initialProduct="Wholesale & OEM ceramic mugs (Philippines)" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Home</Link>
            <Link href="/ph/wholesale-ceramic-plates-dinnerware-philippines/">PH Plates &amp; Hotelware</Link>
            <Link href="/oem-odm/custom-ceramic-mugs/">OEM Mugs</Link>
            <Link href="/sea/wholesale-ceramic-tableware/">ASEAN Hub</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact JOZING on WhatsApp for Philippines mugs"
      >
        <b>WA</b>
        <span>WhatsApp PH Mugs</span>
      </a>
    </main>
  );
}
