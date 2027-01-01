import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/in/wholesale-crockery-ceramic-plates-india/";
const pageTitle = "Wholesale Crockery, Ceramic Plates & Mugs India | JOZING";
const pageDescription =
  "Wholesale crockery, ceramic plates ($0.17–$0.51), bulk coffee mugs (60-pc cases) & ton stocklots ($228/t) from China to Nhava Sheva, Mundra & Chennai.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20an%20importer%20%2F%20wholesaler%20in%20India%20(page%20in%2Fwholesale-crockery-ceramic-plates-india).%20City%2FPort%3A%20___%20%2F%20SKU%3A%20___%20%2F%20Qty%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "en-IN": pagePath,
      en: "/stock/ceramic-plates/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "en_IN",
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

const plateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White Fluted Ceramic Ramekins & Chutney Bowls (9 & 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / pc", "≥200 pcs", "Hotels, cafés & banquet catering"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Plain & Divided White Ceramic Plates (16.5 & 20 cm)",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc", "≥200 pcs", "Canteens, thali/snack & discount trade"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Hotel Porcelain Plates & Bowls",
    cells: ["20.6 cm · 25.9 cm", "$0.22 · $0.42 / pc", "≥200 pcs", "Restaurant crockery wholesale"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" Glossy White Ceramic Dinner Plates (23.5 cm)",
    cells: ["23.5 cm round", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000", "High-turn restaurant & catering"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" Commercial Porcelain Dinner Plates (5 Designs)",
    cells: ["26.9 cm", "$0.51 / pc", "≥200 pcs", "Banquets, weddings & 4–5 star hotels"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "White Porcelain Curved Rectangular Serving Platters",
    cells: ["31 · 37 · 47 cm", "$0.40 · $0.54 · $1.26 / pc", "≥200 pcs / size", "Buffet tables & starter platters"],
  },
];

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Ceramic Coffee Mugs (60 Pcs/Master Carton)",
    cells: ["350–400 ml (60/ctn)", "$16.10 · $14.60 · $13.40 · $12.70 / ctn", "6–39 · 40–99 · 100–999 · ≥1,000 ctns", "From ~$0.21/mug (Sadar Bazar / bulk trade)"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Textured Ceramic Coffee Mugs (300–350 ml)",
    cells: ["50–55 pcs / ctn", "$0.23 · $0.22 · $0.21 / pc", "200–1,999 · 2,000–9,999 · ≥10,000", "Gift shops, cafés & retail chains"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "450 mL Bohemian Ceramic Coffee Mugs (5 Geometric Designs)",
    cells: ["450 ml (15.2 oz)", "$0.45 · $0.42 · $0.39 / pc", "200–999 · 1,000–4,899 · ≥4,900", "Modern cafés, gifting & boutique retail"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "3D Novelty Ceramic Coffee Mugs (54 Pcs/Carton)",
    cells: ["54 pcs/ctn (0.07 CBM)", "$0.42 · $0.38 · $0.33 / pc", "1,000–9,999 · 10,000–29,999 · ≥30,000", "Seasonal gifting & online wholesale"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "450 mL Black Zodiac Ceramic Mug in Individual Gift Box",
    cells: ["450 ml gift-boxed", "$0.52 · $0.51 · $0.49 / pc", "200–499 · 500–999 · ≥1,000", "Corporate & festive gift packs"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 mL White Café Cup & Saucer Set",
    cells: ["220 ml cup + saucer", "$0.45 · $0.40 · $0.35 / set", "200–999 · 1,000–4,999 · ≥5,000", "Hotels, tea lounges & restaurants"],
  },
];

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Mixed White Ceramic Plates & Bowls Stocklot by Ton",
    cells: ["Assorted white stocklot", "$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "High-volume crockery wholesalers"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "White Hotel Porcelain Plates, Bowls & Platters by Ton",
    cells: ["Hotel white assortment", "$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Hospitality & catering dealers"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Black Restaurant Porcelain Dinnerware by Ton",
    cells: ["Assorted black plates/bowls", "$515 · $485 · $455 / ton", "1–14 · 15–27 · ≥28 tons", "Modern dining & lounge chains"],
  },
];

const faqs = [
  {
    q: "How do Indian crockery importers buy wholesale ceramic plates and mugs direct from China?",
    a: "Share your required SKU codes, quantities (from 200 pcs per design, 6+ master cartons of 60 mugs, or 1+ metric tons) and Indian discharge port (Nhava Sheva / JNPT Mumbai, Mundra, Chennai or Kolkata). We confirm live Chaozhou warehouse availability, dated photos, carton CBM/gross weight and FOB or CIF quotation.",
  },
  {
    q: "What Indian customs, HS code and BIS/anti-dumping checks apply to Chinese ceramic tableware?",
    a: "Porcelain tableware generally falls under HS 6911.10 and non-porcelain ceramic tableware under HS 6912.00. Published JOZING USD tiers are origin goods prices excluding ocean freight, Basic Customs Duty (BCD), IGST, anti-dumping notifications or BIS Quality Control Orders where applicable. Always confirm live Indian tariff rates, anti-dumping duty status and BIS requirements with your licensed CHA (Customs House Agent) in Mumbai, Delhi or Chennai before booking.",
  },
  {
    q: "Are your ready-stock wholesale ceramic mugs coated for sublimation printing?",
    a: "No. Ready-stock mugs listed on this page are not sublimation-coated. For branded café or corporate promotional mugs, we offer OEM/ODM kiln-fired decal printing with custom packaging—see our OEM Custom Ceramic Mugs page for sampling and MOQ details.",
  },
  {
    q: "Can we mix restaurant white porcelain plates with 60-piece mug cartons in one 20GP or 40HQ container?",
    a: "Yes. Consolidating dense white plates on the bottom layer with lighter 60-piece coffee mug cartons or gift-boxed mugs above improves container utilization and landed cost per piece. For smaller trial orders, we can also quote local delivery to your appointed Guangzhou or Yiwu LCL consolidator.",
  },
  {
    q: "What food-contact test reports does JOZING publish?",
    a: "JOZING publishes two unmodified 2023 laboratory reports naming Xiamen Jozing Industrial Co., Ltd.: SGS CANHG2307611901 (ISO 6486-1 porcelain soup plate sample) and ZTS ZTS23090909ZRCR1 (EU 84/500/EEC white cup and color plate samples). These reports cover the identified 2023 samples only and do not constitute Indian BIS certification or blanket lot certificates.",
  },
];

function buildRowWa(code: string) {
  const msg = `Hello JOZING, please share India wholesale quote, dated photos and packing specs for SKU ${code} (page jozing.com${pagePath}). Port/City: ___ / Quantity: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function IndiaWholesaleCrockeryPage() {
  const plateItems = plateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...plateItems, ...mugItems, ...tonItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "Wholesale Ceramic Plates", item: "https://www.jozing.com/stock/ceramic-plates/" },
          { "@type": "ListItem", position: 3, name: "India Wholesale Crockery", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Wholesale crockery, ceramic plates and bulk coffee mugs for India — JOZING",
        numberOfItems: allItems.length,
        itemListElement: allItems.map((item, idx) => ({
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
    <main className={styles.page} lang="en-IN">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Chaozhou Warehouse (China) → Nhava Sheva (Mumbai) · Mundra · Chennai · Kolkata · Delhi NCR · Bengaluru</span>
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
            <span>CERAMICS · INDIA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="India wholesale crockery navigation">
            <Link href={pagePath} aria-current="page">
              India Wholesale
            </Link>
            <Link href="/stock/ceramic-plates/">Ceramic Plates</Link>
            <Link href="/stock/ceramic-mug-cup/">Ceramic Mugs</Link>
            <Link href="/stock/hot-sale-by-ton-carton/">Ton Stocklots</Link>
            <Link href="/sea/wholesale-ceramic-tableware/">South &amp; SE Asia</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Request India Quote →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>INDIA B2B · CROCKERY WHOLESALE, CERAMIC PLATES &amp; BULK COFFEE MUGS</span>
          <h1>Wholesale Crockery, Ceramic Plates &amp; Bulk Coffee Mugs from China to India</h1>
          <p>
            Source <strong>crockery wholesale</strong>, <strong>ceramic plates wholesale</strong>,{" "}
            <strong>restaurant crockery wholesale</strong> and <strong>wholesale ceramic mugs</strong> directly from our
            6,000 m² warehouse in Chaozhou: fixed-size white restaurant plates from <strong>$0.17 to $0.51/pc</strong>{" "}
            (MOQ 200 pcs), 60-piece 12 oz mug cartons from <strong>$12.70/carton (≥1,000 ctns)</strong>, new{" "}
            <strong>450 mL Bohemian mugs ($0.39–$0.45/pc)</strong> and clearance white ceramic stocklots from{" "}
            <strong>$228/ton (≥28 tons)</strong>. Built for Indian hotel suppliers, catering distributors, gift wholesalers
            and container buyers across Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai and Ahmedabad.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsApp for Dated Photos &amp; India FOB/CIF Quote
            </a>
            <a href="#plates-india" className={styles.secondaryButton}>
              View Plates, Mugs &amp; Ton Prices ↓
            </a>
            <Link href="/blog/how-many-plates-does-a-restaurant-need/" className={styles.textLink}>
              Free Restaurant Plate Calculator →
            </Link>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>From $0.17 – $0.51 / pc</strong>
              <span>White hotel &amp; restaurant ceramic plates (MOQ 200)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $12.70 / carton</strong>
              <span>60 pcs/carton 12 oz coffee mugs (≥1,000 ctns)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $228 / ton (≥28 t)</strong>
              <span>Clearance mixed white ceramic stocklots</span>
            </div>
            <div className={styles.trustItem}>
              <strong>6,000 m² Chaozhou Hub</strong>
              <span>{company.legalName} (exp. 2003; reg. 2017)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={mugItems[2].product.image}
            alt="Wholesale ceramic plates, hotel crockery and 450 mL Bohemian coffee mugs exported from China to India — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Ready-stock &amp; OEM export:</strong> Dated stock photos, carton CBM and net/gross weight packing
            list issued before booking FCL to Nhava Sheva, Mundra or Chennai.
          </figcaption>
        </figure>
      </section>

      <section id="plates-india" className={styles.section}>
        <h2>1. Ceramic Plates Wholesale &amp; Restaurant Crockery (MOQ 200 Pcs)</h2>
        <p>
          Uniform white hotel porcelain dinner plates, ribbed bowls, ramekins and serving platters for Indian hotel
          distributors, banquet caterers and crockery dealers.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Product &amp; SKU Code</th>
                <th scope="col">Size / Spec</th>
                <th scope="col">Published USD Price</th>
                <th scope="col">MOQ / Tiers</th>
                <th scope="col">Best Fit in India</th>
                <th scope="col">Quote</th>
              </tr>
            </thead>
            <tbody>
              {plateItems.map((item) => (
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
      </section>

      <section id="mugs-india" className={styles.section}>
        <h2>2. Wholesale Ceramic Mugs, Café Cup Sets &amp; Gift-Box Mugs</h2>
        <p>
          Fast-moving 60-piece 12 oz mug cartons, 450 mL Bohemian geometric mugs, 3D novelty mugs and individual
          gift-box zodiac mugs. <em>Note: ready-stock mugs are not sublimation-coated; ask for OEM kiln-fired decal printing for custom logos.</em>
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Product &amp; SKU Code</th>
                <th scope="col">Capacity / Pack</th>
                <th scope="col">Published USD Price</th>
                <th scope="col">MOQ / Tiers</th>
                <th scope="col">Channel Fit</th>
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
      </section>

      <section id="ton-india" className={styles.section}>
        <h2>3. Bulk Crockery Stocklots by the Metric Ton (From $228/Ton at 28+ Tons)</h2>
        <p>
          For high-volume crockery importers seeking maximum margin per piece on mixed white and hotel porcelain
          assortments. Model unit economics with our{" "}
          <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">ton-to-piece calculator →</Link>
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Stocklot &amp; SKU Code</th>
                <th scope="col">Assortment</th>
                <th scope="col">Published USD / Ton</th>
                <th scope="col">Tonnage Tiers</th>
                <th scope="col">Buyer Profile</th>
                <th scope="col">Quote</th>
              </tr>
            </thead>
            <tbody>
              {tonItems.map((item) => (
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
          <strong>India import notice:</strong> All USD prices above are published origin catalog tiers (ex-freight,
          duties, IGST and clearance). Confirm live stock, HS 6911.10/6912.00 duties, anti-dumping notifications and any
          BIS/IS compliance with your licensed Indian CHA prior to container booking.
        </p>
      </section>

      <section id="faq" className={styles.section}>
        <h2>4. Frequently Asked Questions for Indian Crockery Importers</h2>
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
            <span className={styles.eyebrow}>DIRECT FACTORY QUOTE · CHAOZHOU TO INDIA</span>
            <h2>Request Dated Stock Photos, Packing Specs &amp; FOB/CIF India Quote</h2>
            <p>
              Share your discharge port (Nhava Sheva, Mundra, Chennai or Kolkata), SKU codes and order volume for a
              written quotation and container loading plan.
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
              Related sourcing resources: <Link href="/stock/ceramic-plates/">Bulk Ceramic Plates</Link> ·{" "}
              <Link href="/stock/ceramic-mug-cup/">Wholesale Ceramic Mugs</Link> ·{" "}
              <Link href="/guides/chaozhou-ceramic-container-ton-benchmark-2026/">2026 Container &amp; Ton Guide</Link> ·{" "}
              <Link href="/factory/test-reports/">2023 SGS &amp; ZTS Reports</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="en" initialProduct="Wholesale crockery, ceramic plates & coffee mugs (India)" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Home</Link>
            <Link href="/stock/ceramic-plates/">Ceramic Plates</Link>
            <Link href="/stock/ceramic-mug-cup/">Ceramic Mugs</Link>
            <Link href="/sea/wholesale-ceramic-tableware/">South &amp; SE Asia</Link>
            <Link href="/mena/wholesale-crockery-dubai/">Dubai &amp; GCC</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact JOZING on WhatsApp for India wholesale"
      >
        <b>WA</b>
        <span>WhatsApp India B2B</span>
      </a>
    </main>
  );
}
