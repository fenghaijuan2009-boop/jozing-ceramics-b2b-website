import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { CountryExamples, marketFaqs } from "../../africa/country-examples";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ke/wholesale-ceramic-plates-crockery-kenya/";
const pageTitle = "Wholesale Ceramic Plates & Hotel Crockery Kenya | JOZING";
const pageDescription =
  "China wholesale ceramic plates ($0.17–$0.51), hotel crockery, 60-mug cartons ($12.70) & ton lots ($228/t) for Nairobi Kamukunji, Mombasa & KEBS PVoC.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20a%20wholesale%20crockery%20importer%20in%20Kenya%20(page%20ke%2Fwholesale-ceramic-plates-crockery-kenya).%20Destination%20(Mombasa%20%2F%20Nairobi%20ICD%20%2F%20Guangzhou%20LCL)%3A%20___%20%2F%20SKU%3A%20___%20%2F%20Qty%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "en-KE": pagePath,
      "en-TZ": "/tz/wholesale-ceramic-plates-crockery-tanzania/",
      "en-UG": "/africa/east-africa-kenya-tanzania-crockery/",
      "en-ZA": "/africa/south-africa-wholesale-crockery/",
      "en-NG": "/africa/nigeria-wholesale-ceramic-plates/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "en_KE",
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

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "White Assorted Ceramic Plates, Bowls & Dishes by Ton",
    cells: ["Mixed white tableware", "$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "Kamukunji, Eastleigh & Gikomba wholesalers"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Large White Ceramic Dinnerware Mixed Stocklot",
    cells: ["60–70 pcs / carton", "$299 · $284 · $269 / ton", "1–14 · 15–27 · ≥28 tons", "20GP / 40HQ Mombasa & Nairobi ICD importers"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "White Hotel Porcelain Crockery Stocklot by Ton",
    cells: ["Hotel plates, bowls & trays", "$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Kenya hotel chains, catering & safari lodges"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Assorted Mugs, Bowls & Plates by Ton",
    cells: ["60–70 pcs / carton", "$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "Supermarkets, Eldoret, Kisumu & Nakuru trade"],
  },
];

const plateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White Fluted Ceramic Ramekins (9 cm & 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / pc", "≥200 pcs", "Nairobi cafés, hotels & outside catering"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "White Divided & Plain Ceramic Plates (16.5 / 20 cm)",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc", "≥200 pcs", "Schools, canteens & high-volume discount retail"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Hotel Porcelain Plates & Bowls (8.1\" / 10.2\")",
    cells: ["20.6 cm · 25.9 cm", "$0.22 · $0.42 / pc", "≥200 pcs", "Nairobi, Mombasa & Maasai Mara hospitality"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" (23.5 cm) Glossy White Ceramic Dinner Plates",
    cells: ["23.5 cm round", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000", "Core restaurant, wedding & event hire plate"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" (26.9 cm) White Porcelain Hotel Dinner Plates",
    cells: ["26.9 cm (5 designs)", "$0.51 / pc", "≥200 pcs", "Banquets, conference hotels & resorts"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "7.5\" White Porcelain Shallow Serving & Pasta Bowls",
    cells: ["19 cm · 0.53 kg", "$0.39 · $0.37 · $0.36 / pc", "200–499 · 500–999 · ≥1,000", "Restaurants, lodges & buffet catering"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "8\" + 10\" Vintage Embossed White Wedding Plate Set",
    cells: ["2-plate set", "$0.90 · $0.80 · $0.70 / set", "200–999 · 1,000–4,999 · ≥5,000", "Kenya wedding planners & tent/event hire"],
  },
];

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Ceramic Coffee Mugs (60 Pcs / Master Carton)",
    cells: ["350–400 ml (60/ctn)", "$16.10 · $14.60 · $13.40 · $12.70 / ctn", "6–39 · 40–99 · 100–999 · ≥1,000 ctns", "From ~$0.21/mug · LCL & container top-up"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "300–350 mL Textured Glazed Ceramic Mugs",
    cells: ["50–55 pcs / ctn", "$0.23 · $0.22 · $0.21 / pc", "200–1,999 · 2,000–9,999 · ≥10,000", "Kamukunji wholesale & supermarket aisles"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "450 mL Bohemian Ceramic Coffee Mugs (5 Designs)",
    cells: ["450 ml (15.2 oz)", "$0.45 · $0.42 · $0.39 / pc", "200–999 · 1,000–4,899 · ≥4,900", "Lifestyle shops, cafés & gift bundles"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 mL White Hotel Coffee Cup & Saucer Set",
    cells: ["220 ml cup + saucer", "$0.45 · $0.40 · $0.35 / set", "200–999 · 1,000–4,999 · ≥5,000", "Kenyan tea & coffee service for hotels"],
  },
  {
    slug: "wholesale-white-porcelain-tea-set-with-900ml-teapot-six-cups-and-tray",
    label: "White Porcelain Tea Set (900 mL Pot + 6 Cups + Tray)",
    cells: ["Teapot + 6 cups + tray", "$2.99 · $2.84 · $2.54 / set", "48–103 · 104–299 · ≥300 sets", "East African tea & household gift retail"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-Piece Nordic Blue Porcelain Dinnerware Set (Boxed)",
    cells: ["4-piece retail box", "$2.32 / set", "≥200 sets", "Nairobi homeware stores & supermarkets"],
  },
];

const faqs = [
  ...marketFaqs(["kenya"]),
  {
    q: "How do Kenyan importers arrange KEBS PVoC Certificate of Conformity before shipment?",
    a: "Inform JOZING before confirming your order if your Mombasa or Nairobi ICD consignment requires a KEBS PVoC Certificate of Conformity (CoC). We supply the commercial invoice, detailed packing list and our two published 2023 sample food-contact laboratory reports (SGS CANHG2307611901 and ZTS23090909ZRCR1), and coordinate warehouse access in Chaozhou so your appointed PVoC agency (SGS, Intertek, Bureau Veritas or CCIC) can inspect the lot before container loading. Because our 2023 PDFs apply only to the tested 2023 samples, confirm lot-specific inspection and fees upfront.",
  },
  {
    q: "Can Kamukunji, Eastleigh or regional wholesalers ship LCL through a Guangzhou consolidator instead of a full container?",
    a: "Yes. You can start from 200 pieces per plate/bowl SKU, 6 master cartons of 60 coffee mugs, or 1+ metric ton of mixed stocklots and instruct us to deliver export-packed cartons to your nominated China-to-Kenya LCL consolidator in Guangzhou or Yiwu—or load a mixed 20GP/40HQ container direct to the Port of Mombasa (with SGR haulage to Nairobi ICD).",
  },
  {
    q: "What HS codes apply for porcelain and ceramic crockery under KRA and EAC CET?",
    a: "Porcelain or china tableware generally falls under HS 6911.10 and other ceramic or stoneware tableware under HS 6912.00. Confirm the applicable East African Community Common External Tariff (EAC CET), Kenya VAT, IDF and RDL fees with your licensed clearing agent in Mombasa or Nairobi before placing your order. Published JOZING USD prices are origin goods prices excluding freight, insurance and destination taxes.",
  },
  {
    q: "Are JOZING ready-stock ceramic mugs coated for sublimation printing in Kenya?",
    a: "No. Ready-stock mugs listed on this page are glazed for wholesale resale and hospitality use—not polymer-coated for heat-press sublimation. For branded hotel, corporate or safari-lodge logo mugs, we manufacture OEM/ODM batches with kiln-fired ceramic decals.",
  },
];

function rowWa(code: string) {
  return `https://wa.me/8617825907898?text=${encodeURIComponent(
    `Hello JOZING, please quote SKU ${code} for Kenya (page jozing.com${pagePath}). Destination (Mombasa / Nairobi ICD / Guangzhou LCL): ___ / Qty: ___`
  )}`;
}

function Table({ headers, rows, label }: { headers: string[]; rows: Row[]; label: string }) {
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
          {rows.map((r, i) => {
            const p = getEsProduct(r.slug);
            return (
              <tr key={`${r.slug}-${i}`}>
                <td>
                  <div className={styles.productCell}>
                    <Image src={p.image} alt={r.label} width={52} height={52} className={styles.productThumb} loading="lazy" />
                    <div className={styles.productMeta}>
                      <Link href={`/products/${r.slug}/`}>{r.label}</Link>
                      <small>Code: {p.code}</small>
                    </div>
                  </div>
                </td>
                {r.cells.map((c, ci) => (
                  <td key={ci} className={ci === 1 ? styles.price : undefined}>
                    {c}
                  </td>
                ))}
                <td>
                  <a href={rowWa(p.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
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

export default function KenyaWholesaleCrockeryPage() {
  const hero = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...tonRows, ...plateRows, ...mugRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: pageTitle,
      description: pageDescription,
      url: `https://www.jozing.com${pagePath}`,
      inLanguage: "en-KE",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Africa Wholesale Crockery", item: "https://www.jozing.com/africa/wholesale-crockery/" },
        { "@type": "ListItem", position: 3, name: "Kenya Wholesale Ceramic Plates & Crockery", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Wholesale Ceramic Plates, Hotel Crockery & Bulk Mugs for Kenya — JOZING",
      numberOfItems: allSlugs.length,
      itemListElement: allSlugs.map((slug, idx) => {
        const p = getEsProduct(slug);
        return { "@type": "ListItem", position: idx + 1, name: p.name, sku: p.code, url: `https://www.jozing.com/products/${slug}/` };
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <main lang="en-KE" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>6,000 m² Chaozhou Warehouse, China → Port of Mombasa · Nairobi ICD · Kamukunji · Eastleigh · Kisumu · Eldoret · Nakuru</span>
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
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics home">
            JOZING
            <span>CERAMICS · KENYA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Kenya and East Africa navigation">
            <Link href={pagePath} aria-current="page">
              Kenya (KE)
            </Link>
            <Link href="/tz/wholesale-ceramic-plates-crockery-tanzania/">Tanzania (TZ)</Link>
            <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa Hub</Link>
            <Link href="/africa/wholesale-crockery/">Africa Hub</Link>
            <Link href="/stock/hot-sale-by-ton-carton/">Ton Stocklots</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Quote Mombasa / Nairobi ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>KENYA B2B · KAMUKUNJI WHOLESALERS, HOTEL CROCKERY &amp; MOMBASA CONTAINER IMPORTERS</span>
          <h1>Wholesale Ceramic Plates, Hotel Porcelain &amp; Bulk Mugs from China to Kenya</h1>
          <p className={styles.badges}>
            Ton stocklots from $228/t (≥28 t) · White plates from $0.17/pc (MOQ 200) · 60-mug cartons from $12.70 (≥1,000 ctns)
          </p>
          <p>
            Import factory-direct <strong>wholesale ceramic plates</strong>, <strong>white hotel porcelain crockery</strong>,{" "}
            <strong>bulk coffee mugs</strong>, tea sets and clearance ton stocklots from our 6,000 m² Chaozhou warehouse
            straight to <strong>Port of Mombasa</strong>, <strong>Nairobi ICD (via SGR)</strong> or your trusted{" "}
            <strong>Guangzhou/Yiwu China-to-Kenya LCL consolidator</strong>. Built for Kamukunji and Eastleigh crockery
            wholesalers, Nairobi/Mombasa hotels, safari lodges, supermarkets and wedding/event hire companies.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsApp for Dated Photos &amp; Mombasa Quote ↗
            </a>
            <a href="#ke-ton-lots" className={styles.secondaryButton}>
              Ton Stocklots ↓
            </a>
            <a href="#ke-plates" className={styles.secondaryButton}>
              Hotel Plates &amp; Bowls ↓
            </a>
            <a href="#ke-mugs" className={styles.secondaryButton}>
              60-Mug Cartons &amp; Tea Sets ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              2026 PDF Catalog
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>From $228 / ton (≥28 t)</strong>
              <span>Mixed white stocklots for Kamukunji &amp; Eastleigh</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $0.17 – $0.51 / pc</strong>
              <span>Uniform white hotel &amp; catering plates (MOQ 200)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $12.70 / 60-pc ctn</strong>
              <span>12 oz mug cases to top up 20GP / 40HQ volume</span>
            </div>
            <div className={styles.trustItem}>
              <strong>KEBS PVoC Ready</strong>
              <span>SGS/Intertek/BV/CCIC pre-loading inspection access</span>
            </div>
          </div>
        </div>
        <figure className={styles.heroMedia}>
          <Image
            src={hero.image}
            alt="Wholesale white ceramic dinner plates and hotel porcelain crockery exported from China to Mombasa and Nairobi Kenya — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Code {hero.code}:</strong> 9.3&quot; (23.5 cm) glossy white ceramic dinner plates — $0.38 (200–999 pcs),
            $0.36 (1,000–4,999 pcs), $0.34 (≥5,000 pcs). Mix with ton lots or 60-mug cartons in one Mombasa shipment.
          </figcaption>
        </figure>
      </section>

      <CountryExamples markets={["kenya"]} />

      <section id="ke-ton-lots" className={styles.section}>
        <h2>1. Clearance Ceramic Stocklots by the Ton for Kamukunji, Eastleigh &amp; Mombasa Importers</h2>
        <p>
          Maximum pieces per dollar for Kenyan volume distributors supplying Kamukunji, Biashara Street, Eastleigh,
          Gikomba, Kisumu, Nakuru and Eldoret. Estimate your landed cost per usable plate with our{" "}
          <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">ton-to-piece calculator →</Link>
        </p>
        <p className={styles.disclaimer}>
          Published USD origin catalog prices (excluding ocean freight, marine insurance, KEBS PVoC inspection fees, KRA
          EAC CET duties, VAT, IDF and RDL). Confirm current stock, weight basis and Incoterm (FOB China / CIF Mombasa /
          Guangzhou consolidator delivery) in writing on your quotation.
        </p>
        <Table
          label="Ceramic stocklots by the ton for Kenya wholesalers"
          headers={["Stocklot (Code)", "Assortment / Packing", "Published USD / Ton", "Tonnage Tiers", "Kenya Channel Fit"]}
          rows={tonRows}
        />
      </section>

      <section id="ke-plates" className={styles.section}>
        <h2>2. Uniform Hotel Porcelain Plates, Catering Platters &amp; Bowls (MOQ 200 Pcs)</h2>
        <p>
          Matching diameters for Nairobi, Mombasa, Diani, Naivasha and Maasai Mara hotels, safari lodges, restaurants,
          schools and outside caterers—mix from 200 pieces per SKU inside one 20GP/40HQ container or consolidated LCL
          shipment. Browse <Link href="/stock/ceramic-plates/">all wholesale ceramic plates →</Link>
        </p>
        <Table
          label="Hotel white ceramic plates and bowls for Kenya"
          headers={["Product (Code)", "Size", "Published USD Price", "MOQ / Tiers", "Kenya Hospitality Fit"]}
          rows={plateRows}
        />
      </section>

      <section id="ke-mugs" className={styles.section}>
        <h2>3. Bulk 60-Mug Cartons, Tea Sets &amp; Boxed Dinnerware Sets for Kenya</h2>
        <p>
          Pair heavy ceramic plates on the lower container tier with lighter 60-mug export cartons, white porcelain tea
          sets and 4-piece boxed dinnerware sets to maximize both payload weight and cubic capacity. See also{" "}
          <Link href="/stock/ceramic-mug-cup/">all wholesale coffee mugs</Link> and{" "}
          <Link href="/guides/ceramic-container-loading-guide/">20GP/40HQ container loading guide →</Link>
        </p>
        <Table
          label="Wholesale coffee mugs and tea sets for Kenya"
          headers={["Product (Code)", "Capacity / Format", "Published USD Price", "MOQ / Tiers", "Packing / Channel"]}
          rows={mugRows}
        />
      </section>

      <section id="ke-shipping" className={styles.section}>
        <h2>4. Importing Crockery from China to Kenya — Mombasa, Nairobi ICD &amp; KEBS PVoC (4 Steps)</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Choose FCL Mombasa or Guangzhou LCL</h3>
            <p>
              Order from 200 pcs/SKU or 6 mug cartons via your Guangzhou/Yiwu China-to-Kenya LCL consolidator, or book a
              mixed 20GP/40HQ container to Port of Mombasa (with SGR rail transfer to Nairobi ICD).
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Verify Dated Stock Photos &amp; Packing List</h3>
            <p>
              Review dated Chaozhou warehouse photos, exact carton counts, gross/net weight and total CBM before deposit
              so your clearing agent can quote freight and local port charges accurately.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Schedule KEBS PVoC &amp; KRA Docs</h3>
            <p>
              Advise early if KEBS PVoC CoC inspection (SGS, Intertek, BV or CCIC) is required before loading, and
              verify HS 6911.10 / 6912.00 EAC CET duties with your customs broker.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>5-Ply Export Cartons for Inland Transit</h3>
            <p>
              We recommend reinforced 5-ply export cartons and tight container bracing for SGR/highway transit to
              Nairobi, Nakuru, Eldoret, Kisumu, Kampala or Kigali.
            </p>
          </div>
        </div>
        <div className={styles.labBox}>
          <h3>2023 Sample Food-Contact Lab Reports &amp; KEBS PVoC Scope</h3>
          <p>
            JOZING publishes two unmodified 2023 laboratory reports naming {company.legalName}:{" "}
            <strong>SGS CANHG2307611901</strong> (ISO 6486-1 porcelain soup plate sample) and{" "}
            <strong>ZTS23090909ZRCR1</strong> (EU 84/500/EEC white cup and color plate samples). These reports apply
            solely to the tested 2023 samples and are not blanket certificates for assorted stocklots. Confirm KEBS PVoC
            inspection and any batch testing before order confirmation.{" "}
            <Link href="/factory/test-reports/">View original SGS &amp; ZTS PDFs →</Link>
          </p>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Frequently Asked Questions — Kenya Wholesale Crockery Buyers</h2>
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
            <span className={styles.eyebrow}>DIRECT CHINA FACTORY QUOTE · KENYA B2B</span>
            <h2>Get Dated Stock Photos, Packing List &amp; FOB / CIF Mombasa Quotation</h2>
            <p>
              Share your target SKU codes, order volume (LCL cartons, metric tons, 20GP or 40HQ), destination (Mombasa /
              Nairobi ICD / Guangzhou consolidator) and KEBS PVoC requirement.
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
              <Link href="/tz/wholesale-ceramic-plates-crockery-tanzania/">Tanzania Wholesale Crockery</Link> ·{" "}
              <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa Regional Hub</Link> ·{" "}
              <Link href="/africa/wholesale-crockery/">Pan-Africa Hub</Link> ·{" "}
              <Link href="/stock/hot-sale-by-ton-carton/">All Ton Stocklots</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="en" initialProduct="Kenya wholesale ceramic plates, hotel crockery & bulk mugs" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <nav className={styles.footerLinks} aria-label="Footer links">
            <Link href="/">Home</Link>
            <Link href="/tz/wholesale-ceramic-plates-crockery-tanzania/">Tanzania (TZ)</Link>
            <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa Hub</Link>
            <Link href="/africa/south-africa-wholesale-crockery/">South Africa</Link>
            <Link href="/africa/nigeria-wholesale-ceramic-plates/">Nigeria &amp; Ghana</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </nav>
        </div>
      </footer>

      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact JOZING on WhatsApp for Kenya wholesale crockery"
      >
        <b>WA</b>
        <span>WhatsApp KE B2B</span>
      </a>
    </main>
  );
}
