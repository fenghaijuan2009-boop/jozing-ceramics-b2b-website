import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { CountryExamples, marketFaqs } from "../../africa/country-examples";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/tz/wholesale-ceramic-plates-crockery-tanzania/";
const pageTitle = "Wholesale Ceramic Plates & Crockery Tanzania | JOZING";
const pageDescription =
  "Wholesale ceramic plates ($0.17–$0.51), Zanzibar hotel porcelain, 60-mug cartons ($12.70) & Kariakoo ton lots ($228/t) to Dar es Salaam with TBS PVoC.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%20%2F%20Habari%20JOZING%2C%20I%20am%20importing%20wholesale%20crockery%20to%20Tanzania%20(page%20tz%2Fwholesale-ceramic-plates-crockery-tanzania).%20Destination%20(Dar%20es%20Salaam%20%2F%20Kariakoo%20%2F%20Zanzibar%20%2F%20Arusha)%3A%20___%20%2F%20SKU%3A%20___%20%2F%20Qty%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "en-TZ": pagePath,
      "sw-TZ": pagePath,
      "en-KE": "/ke/wholesale-ceramic-plates-crockery-kenya/",
      "en-UG": "/africa/east-africa-kenya-tanzania-crockery/",
      "en-ZA": "/africa/south-africa-wholesale-crockery/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "en_TZ",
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
    cells: ["Mixed white tableware", "$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "Kariakoo, Mwanza, Dodoma & Mbeya wholesalers"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Large White Ceramic Dinnerware Mixed Stocklot",
    cells: ["60–70 pcs / carton", "$299 · $284 · $269 / ton", "1–14 · 15–27 · ≥28 tons", "Dar es Salaam Port 20GP / 40HQ distributors"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "White Hotel Porcelain Crockery Stocklot by Ton",
    cells: ["Hotel plates, bowls & trays", "$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Zanzibar resorts, Arusha lodges & Dar hotels"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Assorted Mugs, Bowls & Plates by Ton",
    cells: ["60–70 pcs / carton", "$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "Kariakoo retail chains & regional markets"],
  },
];

const plateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White Fluted Ceramic Ramekins (9 cm & 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / pc", "≥200 pcs", "Zanzibar beach resorts, cafés & catering"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "White Divided & Plain Ceramic Plates (16.5 / 20 cm)",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc", "≥200 pcs", "Kariakoo volume resale, canteens & guesthouses"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Hotel Porcelain Plates & Bowls (8.1\" / 10.2\")",
    cells: ["20.6 cm · 25.9 cm", "$0.22 · $0.42 / pc", "≥200 pcs", "Dar es Salaam, Zanzibar & Serengeti lodges"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" (23.5 cm) Glossy White Ceramic Dinner Plates",
    cells: ["23.5 cm round", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000", "Core restaurant, banquet & hotel dinner plate"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" (26.9 cm) Commercial Hotel Porcelain Dinner Plates",
    cells: ["26.9 cm (5 designs)", "$0.51 / pc", "≥200 pcs", "Luxury lodges, resorts & event catering"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "7.5\" White Porcelain Shallow Serving & Pasta Bowls",
    cells: ["19 cm · 0.53 kg", "$0.39 · $0.37 · $0.36 / pc", "200–499 · 500–999 · ≥1,000", "Hospitality pasta, soup & rice service"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "White Porcelain Curved Rectangular Buffet Platters",
    cells: ["31 · 37 · 47 cm", "$0.40 · $0.54 · $1.26 / pc", "≥200 pcs / size", "Resort buffets, pilau platters & banquets"],
  },
];

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Ceramic Coffee Mugs (60 Pcs / Master Carton)",
    cells: ["350–400 ml (60/ctn)", "$16.10 · $14.60 · $13.40 · $12.70 / ctn", "6–39 · 40–99 · 100–999 · ≥1,000 ctns", "From ~$0.21/mug · Kariakoo & LCL consolidation"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "300–350 mL Textured Glazed Ceramic Mugs",
    cells: ["50–55 pcs / ctn", "$0.23 · $0.22 · $0.21 / pc", "200–1,999 · 2,000–9,999 · ≥10,000", "Supermarkets, cafés & Dar es Salaam trade"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 mL White Hotel Coffee Cup & Saucer Set",
    cells: ["220 ml cup + saucer", "$0.45 · $0.40 · $0.35 / set", "200–999 · 1,000–4,999 · ≥5,000", "Zanzibar & Arusha hotels, cafés & catering"],
  },
  {
    slug: "wholesale-white-porcelain-tea-set-with-900ml-teapot-six-cups-and-tray",
    label: "White Porcelain Tea Set (900 mL Pot + 6 Cups + Tray)",
    cells: ["Teapot + 6 cups + tray", "$2.99 · $2.84 · $2.54 / set", "48–103 · 104–299 · ≥300 sets", "Swahili tea service, Zanzibar & gift wholesale"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "450 mL Black Zodiac Mug with Individual Gift Box",
    cells: ["450 ml gift-boxed", "$0.52 · $0.51 · $0.49 / pc", "200–499 · 500–999 · ≥1,000", "Corporate gifts & holiday retail boxes"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-Piece Nordic Blue Porcelain Dinnerware Set (Boxed)",
    cells: ["4-piece retail box", "$2.32 / set", "≥200 sets", "Supermarkets & Dar es Salaam homeware stores"],
  },
];

const faqs = [
  ...marketFaqs(["tanzania"]),
  {
    q: "How do Tanzanian importers handle TBS PVoC Certificate of Conformity before loading?",
    a: "Notify JOZING before confirming your order if your Port of Dar es Salaam or Zanzibar consignment requires a Tanzania Bureau of Standards (TBS) PVoC Certificate of Conformity (CoC). We provide the commercial invoice, detailed packing list and our two published 2023 sample food-contact laboratory reports (SGS CANHG2307611901 and ZTS23090909ZRCR1), and support pre-shipment inspection access in Chaozhou for your appointed PVoC agency (such as SGS, Intertek, Bureau Veritas or CCIC). Confirm lot-specific inspection scope and fees before order confirmation.",
  },
  {
    q: "Je, wafanyabiashara wa Kariakoo, Zanzibar na Arusha wanaweza kuagiza LCL kupitia mawakala wa Guangzhou?",
    a: "Ndiyo (Yes). Unaweza kuanza na vipande 200 kwa kila muundo wa sahani, katoni 6 za vikombe 60 vya kahawa, au tani 1+ za vyombo vya kauri mchanganyiko na tukavipeleka kwa wakala wako wa usafirishaji (LCL consolidator) mjini Guangzhou au Yiwu, au tukapakia kontena zima la 20GP/40HQ moja kwa moja hadi Bandari ya Dar es Salaam.",
  },
  {
    q: "What HS codes apply for porcelain and ceramic plates at TRA (Tanzania Revenue Authority)?",
    a: "Porcelain or china tableware generally uses HS 6911.10 and other ceramic or stoneware tableware uses HS 6912.00. Always verify current East African Community Common External Tariff (EAC CET) duty, VAT and port charges with your licensed Dar es Salaam clearing agent before booking. Published JOZING USD prices are origin goods reference tiers excluding freight and taxes.",
  },
  {
    q: "Can Dar es Salaam transit buyers shipping onward to Zambia, Malawi or Eastern DRC order mixed containers?",
    a: "Yes. We regularly quote mixed 20GP and 40HQ containers discharging at Port of Dar es Salaam for overland transit to Lusaka, Lilongwe and Lubumbashi, with gross weight, carton CBM and 5-ply reinforced export carton options confirmed upfront.",
  },
];

function rowWa(code: string) {
  return `https://wa.me/8617825907898?text=${encodeURIComponent(
    `Hello JOZING / Habari, please quote SKU ${code} for Tanzania (page jozing.com${pagePath}). Destination (Dar es Salaam / Kariakoo / Zanzibar / Arusha): ___ / Qty: ___`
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

export default function TanzaniaWholesaleCrockeryPage() {
  const hero = getEsProduct("wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters");
  const allSlugs = Array.from(new Set([...tonRows, ...plateRows, ...mugRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: pageTitle,
      description: pageDescription,
      url: `https://www.jozing.com${pagePath}`,
      inLanguage: "en-TZ",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Africa Wholesale Crockery", item: "https://www.jozing.com/africa/wholesale-crockery/" },
        { "@type": "ListItem", position: 3, name: "Tanzania Wholesale Ceramic Plates & Crockery", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Wholesale Ceramic Plates, Hotel Crockery & Bulk Mugs for Tanzania — JOZING",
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
    <main lang="en-TZ" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>6,000 m² Chaozhou Warehouse, China → Port of Dar es Salaam · Kariakoo · Zanzibar · Arusha · Mwanza · Dodoma</span>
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
            <span>CERAMICS · TANZANIA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Tanzania and East Africa navigation">
            <Link href={pagePath} aria-current="page">
              Tanzania (TZ)
            </Link>
            <Link href="/ke/wholesale-ceramic-plates-crockery-kenya/">Kenya (KE)</Link>
            <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa Hub</Link>
            <Link href="/africa/wholesale-crockery/">Africa Hub</Link>
            <Link href="/stock/hot-sale-by-ton-carton/">Ton Stocklots</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Quote Dar es Salaam ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>TANZANIA B2B · KARIAKOO WHOLESALERS, ZANZIBAR HOTELS &amp; DAR ES SALAAM IMPORTERS</span>
          <h1>Wholesale Ceramic Plates, Hotel Crockery &amp; Bulk Mugs for Tanzania</h1>
          <p className={styles.badges}>
            Ton stocklots from $228/t (≥28 t) · White hotel plates from $0.17/pc · 60-mug cartons from $12.70 (≥1,000 ctns)
          </p>
          <p>
            Skip expensive local brand markups and import <strong>wholesale ceramic plates</strong>,{" "}
            <strong>white hotel porcelain crockery</strong>, <strong>bulk coffee mugs</strong> and clearance ton
            stocklots direct from our 6,000 m² Chaozhou factory warehouse to <strong>Port of Dar es Salaam</strong> or
            your <strong>Guangzhou/Yiwu China-to-Tanzania LCL consolidator</strong>. Serving Kariakoo wholesale
            importers, Zanzibar beach resorts, Arusha/Serengeti safari lodges, restaurants and supermarkets.
          </p>
          <p className={styles.heroCaption}>
            <span lang="sw">
              <strong>Kiswahili B2B:</strong> Vyombo vya kauri kwa bei ya jumla (sahani za hoteli, bakuli, vikombe vya
              kahawa na mzigo wa tani) moja kwa moja kutoka kiwandani China hadi Bandari ya Dar es Salaam, Kariakoo,
              Zanzibar na Arusha.
            </span>
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsApp for Dar es Salaam Quote ↗
            </a>
            <a href="#tz-ton-lots" className={styles.secondaryButton}>
              Kariakoo Ton Lots ↓
            </a>
            <a href="#tz-plates" className={styles.secondaryButton}>
              Zanzibar &amp; Hotel Plates ↓
            </a>
            <a href="#tz-mugs" className={styles.secondaryButton}>
              Coffee Mugs &amp; Tea Sets ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              2026 PDF Catalog
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>From $228 / ton (≥28 t)</strong>
              <span>Kariakoo &amp; Mwanza clearance white stocklots</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $0.17 – $0.51 / pc</strong>
              <span>Zanzibar &amp; Arusha hotel white porcelain plates</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $12.70 / 60-pc ctn</strong>
              <span>12 oz coffee mug master cartons (MOQ 6 ctns)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>TBS PVoC Coordination</strong>
              <span>Pre-loading inspection access in Chaozhou</span>
            </div>
          </div>
        </div>
        <figure className={styles.heroMedia}>
          <Image
            src={hero.image}
            alt="Wholesale white hotel porcelain plates, bowls and ceramic stocklots exported from China to Dar es Salaam and Zanzibar Tanzania — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Code {hero.code}:</strong> White hotel porcelain plates, bowls &amp; platters — $460/ton (1–27 t),
            $450/ton (28–99 t), $435/ton (≥100 t). Factory-direct value for Tanzania hospitality &amp; wholesale buyers.
          </figcaption>
        </figure>
      </section>

      <CountryExamples markets={["tanzania"]} />

      <section id="tz-ton-lots" className={styles.section}>
        <h2>1. Kariakoo &amp; Dar es Salaam Ceramic Stocklots by the Ton (Vyombo vya Kauri kwa Tani)</h2>
        <p>
          High-margin assorted white and colorful ceramic stocklots built for Kariakoo wholesale stores, regional
          traders in Mwanza, Dodoma and Mbeya, and Dar es Salaam transit buyers supplying Lusaka, Lilongwe and
          Lubumbashi. Model per-piece landed costs with our{" "}
          <Link href="/guides/buy-ceramic-tableware-by-ton-from-china/">China ton-buying guide →</Link>
        </p>
        <p className={styles.disclaimer}>
          Published USD origin reference prices (excluding ocean freight, marine insurance, TBS PVoC inspection fees,
          TRA EAC CET duties and VAT). Confirm live stock, chargeable weight basis and Incoterm (FOB China / CIF Dar es
          Salaam / Guangzhou consolidator delivery) in writing before payment.
        </p>
        <Table
          label="Ceramic stocklots by the ton for Tanzania wholesalers"
          headers={["Stocklot (Code)", "Assortment / Packing", "Published USD / Ton", "Tonnage Tiers", "Tanzania Channel Fit"]}
          rows={tonRows}
        />
      </section>

      <section id="tz-plates" className={styles.section}>
        <h2>2. Zanzibar, Arusha &amp; Dar es Salaam Hotel White Porcelain Plates &amp; Bowls (Sahani za Hoteli)</h2>
        <p>
          Uniform white porcelain plates, shallow pasta bowls and curved buffet platters direct from Chaozhou without
          imported-brand distributor markups—mix from 200 pieces per design inside a single container or LCL shipment.
          Browse <Link href="/stock/ceramic-plates/">all wholesale ceramic plates →</Link>
        </p>
        <Table
          label="Hotel white ceramic plates and bowls for Tanzania"
          headers={["Product (Code)", "Size", "Published USD Price", "MOQ / Tiers", "Tanzania Hospitality Fit"]}
          rows={plateRows}
        />
      </section>

      <section id="tz-mugs" className={styles.section}>
        <h2>3. Bulk 60-Mug Cartons, Tea Sets &amp; Gift-Box Coffee Mugs (Vikombe vya Kahawa Jumla)</h2>
        <p>
          Load 60-piece 12 oz mug cartons, hotel coffee cup-and-saucer sets and white porcelain tea sets above heavy
          plates to optimize Dar es Salaam container volume. <em>Note: ready-stock mugs are not sublimation-coated; OEM kiln-fired logo decals are available for hotel and corporate branding.</em>{" "}
          See also <Link href="/stock/ceramic-cup-saucers/">all cups &amp; saucers →</Link>
        </p>
        <Table
          label="Bulk coffee mugs and tea sets for Tanzania"
          headers={["Product (Code)", "Capacity / Format", "Published USD Price", "MOQ / Tiers", "Packing / Channel"]}
          rows={mugRows}
        />
      </section>

      <section id="tz-shipping" className={styles.section}>
        <h2>4. Shipping Crockery from China to Dar es Salaam &amp; Zanzibar — TBS PVoC Guide (4 Steps)</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Pick Dar es Salaam FCL or Guangzhou LCL</h3>
            <p>
              Start from 200 pcs/SKU or 6 mug cartons via your Guangzhou/Yiwu China-to-Tanzania consolidator, or load a
              full 20GP/40HQ container direct to Port of Dar es Salaam (with ferry/feeder onward to Zanzibar).
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Confirm Dated Photos, CBM &amp; Weight</h3>
            <p>
              We send dated Chaozhou warehouse photos, carton dimensions (CBM) and net/gross weight packing lists so
              your consolidator or clearing agent can price Dar es Salaam delivery upfront.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Coordinate TBS PVoC &amp; TRA Docs</h3>
            <p>
              Advise early if TBS PVoC Certificate of Conformity inspection (SGS, Intertek, BV or CCIC) is required
              prior to loading, and confirm HS 6911.10 / 6912.00 EAC CET duties with your broker.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Reinforced Packing for Inland &amp; Transit</h3>
            <p>
              5-ply export cartons and tight container stowage protect shipments heading to Arusha, Mwanza, Dodoma or
              overland transit corridors into Zambia, Malawi and eastern DR Congo.
            </p>
          </div>
        </div>
        <div className={styles.labBox}>
          <h3>2023 Sample Food-Contact Lab Reports &amp; TBS PVoC Scope</h3>
          <p>
            JOZING publishes two unmodified 2023 laboratory reports naming {company.legalName}:{" "}
            <strong>SGS CANHG2307611901</strong> (ISO 6486-1 porcelain soup plate sample) and{" "}
            <strong>ZTS23090909ZRCR1</strong> (EU 84/500/EEC white cup and color plate samples). These reports apply
            solely to the tested 2023 samples and are not blanket lot certificates. Confirm TBS PVoC inspection scope
            and fees prior to order confirmation.{" "}
            <Link href="/factory/test-reports/">View original SGS &amp; ZTS PDFs →</Link>
          </p>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Frequently Asked Questions — Tanzania Wholesale Crockery Importers</h2>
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
            <span className={styles.eyebrow}>DIRECT CHINA FACTORY QUOTE · TANZANIA B2B</span>
            <h2>Get Dated Stock Photos, Packing List &amp; FOB / CIF Dar es Salaam Quotation</h2>
            <p>
              Message us in English or Kiswahili with your SKU codes, quantity (LCL cartons, tons, 20GP or 40HQ),
              destination (Dar es Salaam / Kariakoo / Zanzibar / Arusha) and TBS PVoC requirement.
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
              <Link href="/ke/wholesale-ceramic-plates-crockery-kenya/">Kenya Wholesale Crockery</Link> ·{" "}
              <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa Regional Hub</Link> ·{" "}
              <Link href="/africa/wholesale-crockery/">Pan-Africa Hub</Link> ·{" "}
              <Link href="/stock/hot-sale-by-ton-carton/">All Ton Stocklots</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="en" initialProduct="Tanzania wholesale ceramic plates, hotel crockery & bulk mugs" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <nav className={styles.footerLinks} aria-label="Footer links">
            <Link href="/">Home</Link>
            <Link href="/ke/wholesale-ceramic-plates-crockery-kenya/">Kenya (KE)</Link>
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
        aria-label="Contact JOZING on WhatsApp for Tanzania wholesale crockery"
      >
        <b>WA</b>
        <span>WhatsApp TZ B2B</span>
      </a>
    </main>
  );
}
