import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/au/wholesale-crockery-australia/";
const pageTitle = "Wholesale Crockery & Catering Plates Australia | JOZING";
const pageDescription =
  "Direct China wholesale crockery, cafe plates & catering dinnerware for Australia & NZ: white plates from US$0.17, 60-pc mug cartons & ton lots to Sydney/Melb.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20enquiring%20from%20Australia%20%2F%20NZ%20(page%20au%2Fwholesale-crockery-australia).%20Destination%20port%20(Sydney%20%2F%20Melbourne%20%2F%20Brisbane%20%2F%20Perth%20%2F%20Auckland)%3A%20___%20%2F%20Product%20or%20code%3A%20___%20%2F%20Quantity%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "en-AU": pagePath,
      "en-NZ": pagePath,
      en: "/stock/dinner-set-tableware/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "en_AU",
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

type AuRow = {
  slug: string;
  label: string;
  cells: string[];
};

const cateringPlateRows: AuRow[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White fluted ceramic ramekins (90 mm & 100 mm)",
    cells: ["90 mm · 100 mm", "US$ 0.10–0.12 / pc", "≥200 pcs", "Pubs, cafes & catering dips"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Plain & divided white catering plates (165 mm & 200 mm)",
    cells: ["165 mm · 200 mm", "US$ 0.17–0.23 / pc", "≥200 pcs", "Cafeterias, clubs & value retail"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White ribbed hotel porcelain plates & bowls",
    cells: ["206 mm (8.1\") · 259 mm (10.2\")", "US$ 0.22 · 0.42 / pc", "≥200 pcs", "Commercial hospitality service"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Glossy white ceramic dinner plates 235 mm (9.3\")",
    cells: ["235 mm", "US$ 0.38 · 0.36 · 0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000", "Restaurants, cafes & catering"],
  },
  {
    slug: "white-square-pierced-ceramic-plates-in-two-lattice-designs",
    label: "White square lattice ceramic plates (190 mm & 270 mm)",
    cells: ["190 mm · 270 mm", "From US$ 0.32 / pc", "≥200 pcs", "Functions & banquet service"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "269 mm (10.6\") porcelain dinner plates in 5 designs",
    cells: ["269 mm", "US$ 0.51 / pc", "≥200 pcs", "Hotels, clubs & event venues"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "190 mm (7.5\") white porcelain shallow pasta & salad bowls",
    cells: ["190 mm · 0.53 kg", "US$ 0.39 · 0.37 · 0.36 / pc", "200–499 · 500–999 · ≥1,000", "Bistros, cafes & pasta mains"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "Curved rectangular white serving platters (310 / 370 / 470 mm)",
    cells: ["12\" · 15\" · 19\"", "US$ 0.40 · 0.54 · 1.26 / pc", "≥200 pcs per size", "Buffets & shared table service"],
  },
];

const cafeMugRows: AuRow[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Textured ceramic coffee mugs (300–350 ml, assorted)",
    cells: ["300–350 ml", "US$ 0.23 · 0.22 · 0.21 / pc", "200–1,999 · 2,000–9,999 · ≥10,000", "50–55 pcs / carton"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "12 oz white ceramic coffee mugs (350–400 ml)",
    cells: ["350–400 ml", "US$ 0.24 · 0.22 · 0.21 / pc", "1,000–2,999 · 3,000–9,999 · ≥10,000", "Offices, clubs & wholesalers"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz coffee mugs by the carton (60 pcs/ctn)",
    cells: ["60 mugs / carton", "US$ 16.10 · 14.60 · 13.40 · 12.70 / ctn", "6–39 · 40–99 · 100–999 · ≥1,000 ctns", "Discount & variety wholesalers"],
  },
  {
    slug: "wholesale-400-450-ml-round-belly-porcelain-coffee-mugs-with-color-matched-rims-handles",
    label: "400–450 ml round-belly porcelain cafe mugs (4 rim colours)",
    cells: ["400–450 ml", "US$ 0.42 / pc", "≥200 pcs", "Cafes & homewares retail"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 ml cafe coffee cup & saucer set",
    cells: ["220 ml + saucer", "US$ 0.45 · 0.40 · 0.35 / set", "200–999 · 1,000–4,999 · ≥5,000", "Flat white, cappuccino & tea"],
  },
  {
    slug: "250ml-white-ceramic-coffee-cup-and-saucer-set-in-three-styles",
    label: "250 ml white ceramic cup & saucer set (3 styles)",
    cells: ["250 ml + saucer", "US$ 0.45 / set", "≥200 sets", "Hotels, cafes & caterers"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "90 ml porcelain espresso cups & saucers sold by the ton",
    cells: ["90 ml (by ton)", "US$ 808.80 · 779.40 · 735.30 / t", "1–27 · 28–99 · ≥100 t", "Confirm matching pair count"],
  },
];

const tonLotRows: AuRow[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Mixed white ceramic plates, bowls & dishes by the ton",
    cells: ["Assorted white stocklot", "US$ 258 · 242 · 228 / ton", "1–9 · 10–27 · ≥28 t", "Discount chains & liquidators"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Large white ceramic dinnerware stocklot by the ton",
    cells: ["Assorted plates & bowls", "US$ 299 · 284 · 269 / ton", "1–14 · 15–27 · ≥28 t", "60–70 pcs / carton"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "White hotel porcelain dinnerware stocklots by the ton",
    cells: ["Plates, bowls & platters", "US$ 460 · 450 · 435 / ton", "1–27 · 28–99 · ≥100 t", "Hospitality & catering stockists"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colourful porcelain mix: mugs, bowls & plates by ton",
    cells: ["High-turn retail assortment", "US$ 588 · 559 · 529 / ton", "1–4 · 5–27 · ≥28 t", "60–70 pcs / carton"],
  },
];

const faqs = [
  {
    q: "What are your minimum order quantities for Australian & New Zealand wholesale crockery buyers?",
    a: "JOZING supplies trade and wholesale buyers only (no single-piece retail). Most ready-stock catering plates, shallow bowls, platters and 220–250 ml cafe cup-and-saucer sets start at 200 pieces or sets per item; 60-piece coffee mug cartons start at 6 cartons (360 mugs); and mixed clearance stocklots start at 1 metric ton.",
  },
  {
    q: "How does JOZING handle packaging and Australian DAFF / NZ biosecurity pallet requirements?",
    a: "Australia (DAFF) and New Zealand (MPI) enforce strict timber biosecurity rules. Let us know during quotation whether you prefer floor-loaded export cartons (no wood pallets), plastic pallets, or heat-treated ISPM-15 stamped pallets with packing declarations for Port Botany (Sydney), Melbourne, Brisbane, Fremantle, Adelaide, Auckland or Tauranga.",
  },
  {
    q: "Can you support ChAFTA / NZ-China FTA Certificate of Origin documents?",
    a: "Discuss your destination customs paperwork—including ChAFTA or NZFTA Certificate of Origin, commercial invoice, packing list and HS 6911.10 / 6912.00 descriptions—before confirming your order. Always verify applicable duty rates, GST (10% AU / 15% NZ) and brokerage charges with your licensed customs broker.",
  },
  {
    q: "Are these wholesale prices in AUD or USD, and do they include sea freight?",
    a: "All published reference prices on jozing.com are in US dollars (USD) at origin by quantity tier. Final FOB China port or CIF Sydney / Melbourne / Brisbane / Auckland pricing, sea freight and live lot availability are reconfirmed in your written quotation.",
  },
  {
    q: "Can hospitality distributors reorder the same crockery shapes consistently?",
    a: "Ready-stock clearance lots are finite and patterns may not be repeatable once sold out. If your hospitality distribution business or restaurant group requires ongoing matching replenishment or custom backstamp logos, discuss our OEM/ODM production path against an approved sample.",
  },
  {
    q: "What food-contact test documentation is available for Australia & New Zealand?",
    a: "JOZING publishes two 2023 laboratory reports—SGS CANHG2307611901 (porcelain soup plate, ISO 6486-1 lead/cadmium migration) and ZTS23090909ZRCR1 (EU 84/500/EEC submitted samples). These cover the identified submitted samples only and do not certify every stock lot; request product-specific testing or pre-shipment inspection where needed.",
  },
];

function rowWhatsApp(code: string) {
  const msg = `Hello JOZING, please quote ${code} for Australia / NZ (page jozing.com${pagePath}). Destination port: ___ / Quantity: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

function AuTable({ headers, rows, label }: { headers: string[]; rows: AuRow[]; label: string }) {
  return (
    <div className={styles.tableWrap} role="region" aria-label={label} tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr>
            {headers.map((h) => (
              <th scope="col" key={h}>
                {h}
              </th>
            ))}
            <th scope="col">Quote</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const product = getEsProduct(row.slug);
            return (
              <tr key={`${row.slug}-${idx}`}>
                <td>
                  <div className={styles.productCell}>
                    <Image
                      src={product.image}
                      alt={row.label}
                      width={52}
                      height={52}
                      className={styles.productThumb}
                      loading="lazy"
                    />
                    <div className={styles.productMeta}>
                      <Link href={`/products/${row.slug}/`}>{row.label}</Link>
                      <small>Code: {product.code}</small>
                    </div>
                  </div>
                </td>
                {row.cells.map((cell, ci) => (
                  <td key={ci}>{cell}</td>
                ))}
                <td>
                  <a href={rowWhatsApp(product.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
                    WhatsApp ↗
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function AustraliaWholesaleCrockeryPage() {
  const heroProduct = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...cateringPlateRows, ...cafeMugRows, ...tonLotRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Wholesale Crockery Australia & NZ", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Wholesale crockery, catering plates and cafe mugs for Australia & New Zealand",
      inLanguage: "en-AU",
      numberOfItems: allSlugs.length,
      itemListElement: allSlugs.map((slug, i) => {
        const p = getEsProduct(slug);
        return {
          "@type": "ListItem",
          position: i + 1,
          name: p.name,
          sku: p.code,
          url: `https://www.jozing.com/products/${slug}/`,
        };
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];

  return (
    <main lang="en-AU" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>6,000 m² Chaozhou Warehouse → Australia &amp; New Zealand Hospitality, Catering &amp; Wholesale Buyers</span>
          <span>
            <a href={`mailto:${company.email}`}>{company.email}</a> ·{" "}
            <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp {company.whatsapp}
            </a>
          </span>
        </div>
      </div>

      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics home">
            JOZING
            <span>CERAMICS · AU / NZ B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Wholesale categories and regional hubs">
            <Link href={pagePath} aria-current="page">
              Australia &amp; NZ
            </Link>
            <Link href="/stock/ceramic-plates/">
              White Plates
            </Link>
            <Link href="/stock/ceramic-mug-cup/">
              Cafe Mugs
            </Link>
            <Link href="/stock/dinner-set-tableware/">
              Commercial Crockery
            </Link>
            <Link href="/oem-odm/">
              OEM / ODM
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Request a quote ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>DIRECT CHINA EXPORT → SYDNEY · MELBOURNE · BRISBANE · PERTH · AUCKLAND</p>
          <h1>Wholesale Crockery, Catering Plates &amp; Cafe Mugs for Australia &amp; New Zealand</h1>
          <p className={styles.badges}>Catering plates from US$0.17 · 220–250 ml cafe cups US$0.35–$0.45 · 60-pc mug cartons US$12.70 (1,000+ ctns) · Ton lots US$228/t (28+ t)</p>
          <p>
            JOZING Ceramics ({company.legalName}, ceramic trade experience since 2003) supplies{" "}
            <strong>wholesale crockery</strong>, <strong>commercial dinnerware</strong>,{" "}
            <strong>white catering plates</strong>, <strong>cafe crockery</strong> and{" "}
            <strong>clearance tableware stocklots</strong> from our 6,000 m² warehouse in Chaozhou, China to Australian
            and New Zealand hospitality distributors, catering suppliers, cafe groups and variety wholesalers.
          </p>
          <p>
            Compare published USD wholesale tiers across metric sizes (90 mm ramekins to 470 mm buffet platters),{" "}
            <strong>220 ml and 250 ml coffee cups &amp; saucers</strong>, <strong>60-piece mug cartons</strong> and
            mixed-container ton stocklots—with clear carton weights, CBM and DAFF-friendly packing options.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Quote on WhatsApp ↗
            </a>
            <a href="#quote" className={styles.secondaryButton}>
              Request FOB / CIF quote →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              2026 Stock Catalog (PDF)
            </a>
          </div>
          <p className={styles.heroCaption}>
            Trade &amp; wholesale only (starting MOQ from 200 pieces, 6 cartons or 1 metric ton depending on the listing).
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Wholesale white porcelain catering plates and commercial crockery for Australia JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Code {heroProduct.code}: 235 mm (9.3&quot;) glossy white ceramic dinner plate — US$0.38 (200–999 pcs) down to US$0.34 (≥5,000 pcs).
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. Wholesale Catering Plates, Cafe Plates, Bowls &amp; Buffet Platters</h2>
        <p>
          Sized in millimetres and inches to match Australian and New Zealand hospitality racks, bistro mains, shared
          plates and banquet service.
        </p>
        <p className={styles.disclaimer}>
          Published reference tiers in USD at origin. Confirm current lot availability, carton dimensions, gross weight
          and FOB/CIF shipping terms in your written quotation.
        </p>

        <AuTable
          label="Wholesale catering plates, cafe plates and commercial dinnerware for Australia"
          headers={["Item (Code)", "Metric / Imperial Size", "Published Price (USD)", "MOQ / Tiers", "Hospitality Use"]}
          rows={cateringPlateRows}
        />

        <h2>2. Cafe Crockery Wholesale: 220–250 ml Cups &amp; Saucers and 60-Pc Coffee Mugs</h2>
        <p>
          High-turnover cafe cups, saucers and bulk ceramic coffee mugs for espresso bars, corporate offices and
          homewares stockists. Need custom logo printing or house colour glazes?{" "}
          <Link href="/oem-odm/custom-ceramic-mugs/">Explore OEM custom ceramic mugs →</Link>
        </p>
        <AuTable
          label="Cafe crockery cups, saucers and wholesale coffee mugs for Australia"
          headers={["Item (Code)", "Capacity / Carton", "Published Price (USD)", "MOQ / Tiers", "Channel"]}
          rows={cafeMugRows}
        />

        <h2>3. Clearance Tableware &amp; White Hotel Crockery Sold by the Ton</h2>
        <p>
          Designed for Australian and New Zealand variety wholesalers, discount outlets and container importers looking
          to lower landed unit cost across 20GP or 40HQ shipments.{" "}
          <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">Calculate cost per saleable piece →</Link>
        </p>
        <AuTable
          label="Clearance wholesale crockery stocklots by the ton for Australia & NZ"
          headers={["Stock Lot (Code)", "Assortment", "Published Price (USD / ton)", "Volume Tiers", "Buyer Profile"]}
          rows={tonLotRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Shipping to Australia &amp; New Zealand: Ports, DAFF Packing &amp; ChAFTA</h2>
              <ol>
                <li>
                  <strong>Shortlist codes &amp; request the packing list:</strong> we provide dated stock photos, carton
                  counts, gross/net weights and CBM so you can plan LCL consolidation or a mixed 20GP / 40HQ container.
                </li>
                <li>
                  <strong>Biosecurity-ready loading (DAFF / MPI):</strong> specify floor-loaded export cartons, plastic
                  pallets or heat-treated ISPM-15 compliant pallets to prevent quarantine delays at{" "}
                  <strong>Port Botany (Sydney)</strong>, <strong>Melbourne</strong>, <strong>Brisbane</strong>,{" "}
                  <strong>Fremantle</strong>, <strong>Adelaide</strong>, <strong>Auckland</strong> or{" "}
                  <strong>Tauranga</strong>.
                </li>
                <li>
                  <strong>Customs &amp; origin documentation:</strong> discuss ChAFTA / NZ-China FTA Certificate of
                  Origin needs during quotation and confirm HS 6911.10 / 6912.00 tariff treatment and GST with your
                  customs broker.
                </li>
                <li>
                  <strong>Repeat supply vs clearance stock:</strong> use ready stock for fast-turn value assortments or
                  <Link href="/oem-odm/"> OEM/ODM production</Link> for repeatable hospitality ranges.
                </li>
              </ol>
            </div>

            <div className={styles.infoBox}>
              <h2>Quality Inspection &amp; Food-Contact Test Reports</h2>
              <p>
                JOZING publishes two 2023 food-contact laboratory reports: <strong>SGS CANHG2307611901</strong>{" "}
                (porcelain soup plate; leachable lead &lt;0.1 mg/L, cadmium &lt;0.01 mg/L with reference to ISO 6486-1)
                and <strong>ZTS23090909ZRCR1</strong> (&quot;Pass&quot; on the submitted ceramic cup and plate samples
                under EU 84/500/EEC).
              </p>
              <p>
                These reports apply <strong>only to the identified submitted samples</strong> and do not certify every
                current stock lot. Confirm applicability, pre-shipment inspection criteria or lot-specific testing with
                our team before ordering. <Link href="/factory/test-reports/">Review original SGS &amp; ZTS PDFs →</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="faq-au">
        <h2 id="faq-au">Frequently Asked Questions — Importing Wholesale Crockery to Australia &amp; NZ</h2>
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
            <p className={styles.eyebrow}>DIRECT EXPORT QUOTATION — AUSTRALIA &amp; NZ</p>
            <h2>Request live stock photos, carton specs &amp; FOB / CIF pricing</h2>
            <p>
              Share your shortlisted product codes, quantities (pieces, cartons or tons) and destination port (Sydney,
              Melbourne, Brisbane, Fremantle, Adelaide or Auckland).
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                Chat on WhatsApp ({company.whatsapp}) ↗
              </a>
            </p>
            <div className={styles.quoteContacts}>
              <p>
                <strong>WhatsApp B2B:</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </p>
              <p>
                <strong>Export email:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          </div>
          <InquiryForm locale="en" initialProduct="Wholesale crockery & catering plates for Australia / NZ" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>
              {company.facilityArea} Chaozhou Warehouse: {company.address}
            </p>
          </div>
          <nav className={styles.footerLinks} aria-label="Footer navigation">
            <Link href="/stock/dinner-set-tableware/">Wholesale Dinnerware</Link>
            <Link href="/stock/ceramic-plates/">White Catering Plates</Link>
            <Link href="/stock/ceramic-mug-cup/">Wholesale Coffee Mugs</Link>
            <Link href="/guides/ceramic-container-loading-guide/">Container Loading Guide</Link>
            <Link href="/inquiry-privacy/">Privacy</Link>
          </nav>
        </div>
      </footer>

      <a
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.waFloat}
        aria-label="Contact JOZING on WhatsApp"
      >
        <b>WA</b>
        <span>WhatsApp B2B</span>
      </a>
    </main>
  );
}
