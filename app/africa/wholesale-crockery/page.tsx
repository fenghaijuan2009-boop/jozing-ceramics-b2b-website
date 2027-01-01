import { PortLinks } from "../country-examples";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/africa/wholesale-crockery/";
const pageTitle = "Wholesale Crockery & Bulk Ceramic Plates for Africa | JOZING";
const pageDescription =
  "Wholesale crockery, bulk ceramic plates, mugs & stocklots by the ton for discount stores & importers across South Africa, Nigeria, Kenya, Ghana & Tanzania.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20a%20wholesale%20crockery%20importer%20in%20Africa.%20Country%3A%20___%20%2F%20Port%20or%20city%3A%20___%20%2F%20Product%20code%3A%20___%20%2F%20Quantity%20(tons%2C%20cartons%20or%20container)%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "en-ZA": "/africa/south-africa-wholesale-crockery/",
      "en-NA": "/africa/south-africa-wholesale-crockery/",
      "en-ZW": "/africa/south-africa-wholesale-crockery/",
      "en-NG": "/africa/nigeria-wholesale-ceramic-plates/",
      "en-GH": "/africa/nigeria-wholesale-ceramic-plates/",
      "en-KE": "/ke/wholesale-ceramic-plates-crockery-kenya/",
      "en-TZ": "/tz/wholesale-ceramic-plates-crockery-tanzania/",
      "en-UG": "/africa/east-africa-kenya-tanzania-crockery/",
      "en-ET": "/africa/east-africa-kenya-tanzania-crockery/",
      "fr-SN": "/fr/vaisselle-professionnelle/",
      "fr-MA": "/fr/grossiste-vaisselle-maroc-maghreb/",
      "ar-EG": "/ar/egypt-porcelain-plates-wholesale/",
      "pt-AO": "/pt/louca-por-grosso-angola/",
      "pt-MZ": "/pt/louca-por-grosso-angola/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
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

type AfricaRow = {
  slug: string;
  label: string;
  cells: string[];
};

const tonRows: AfricaRow[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "White Assorted Ceramic Plates, Bowls & Dishes",
    cells: ["Mixed white tableware", "$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "Confirm on packing list"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Large White Ceramic Dinnerware Mixed Stocklot",
    cells: ["Mixed white plates & bowls", "$299 · $284 · $269 / ton", "1–14 · 15–27 · ≥28 tons", "60–70 pcs / carton"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Pure White Assorted 8\"–16\" Ceramic Plates",
    cells: ["8–16 inch white plates", "$430 · $418 · $398 / ton", "1–27 · 28–99 · ≥100 tons", "Confirm on packing list"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "White Hotel Porcelain Crockery Stocklot",
    cells: ["Hotel plates, bowls & platters", "$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Confirm on packing list"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Black Porcelain Dinnerware Stocklot",
    cells: ["Assorted black crockery", "$515 · $485 · $455 / ton", "1–14 · 15–27 · ≥28 tons", "Confirm on packing list"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Assorted Mugs, Bowls & Plates",
    cells: ["High-turnover discount store mix", "$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "60–70 pcs / carton"],
  },
];

const plateRows: AfricaRow[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White Fluted Ceramic Ramekins (9 cm & 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / pc (by size)", "≥200 pcs", "Catering & cash-and-carry"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "White Divided & Plain Ceramic Plates",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc (by variant)", "≥200 pcs", "Discount stores & canteens"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Hotel Porcelain Plates & Bowls",
    cells: ["8.1\" (20.6 cm) · 10.2\" (25.9 cm)", "$0.22 · $0.42 / pc", "≥200 pcs", "Hospitality & continental crockery"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" (23.5 cm) Glossy White Dinner Plates",
    cells: ["23.5 cm (9.3\")", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000 pcs", "Restaurants, weddings & wholesale"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" (26.9 cm) White Porcelain Dinner Plates",
    cells: ["26.9 cm (10.6\")", "$0.51 / pc", "≥200 pcs", "Hotels, banquets & event rentals"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "8\" + 10\" Vintage Embossed White Plate Set",
    cells: ["2-plate wedding/event set", "$0.90 · $0.80 · $0.70 / set", "200–999 · 1,000–4,999 · ≥5,000 sets", "Weddings, churches & event hire"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-Piece Nordic Blue Porcelain Dinnerware Set",
    cells: ["4-piece retail set", "$2.32 / set", "≥200 sets", "Supermarkets & homeware chains"],
  },
];

const mugRows: AfricaRow[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "300–350 ml Textured Assorted Ceramic Mugs",
    cells: ["300–350 ml", "$0.23 · $0.22 · $0.21 / pc", "200–1,999 · 2,000–9,999 · ≥10,000 pcs", "50–55 pcs / carton"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "12 oz Ready-Stock Ceramic Coffee Mugs",
    cells: ["350–400 ml", "$0.24 · $0.22 · $0.21 / pc", "1,000–2,999 · 3,000–9,999 · ≥10,000 pcs", "Confirm on packing list"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Coffee Mugs Sold by Carton",
    cells: ["350–400 ml", "$16.10 · $14.60 · $13.40 · $12.70 / carton", "6–39 · 40–99 · 100–999 · ≥1,000 cartons", "60 mugs / carton"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "3D Animal & Novelty Ceramic Coffee Mugs",
    cells: ["300–400 ml", "$0.42 · $0.38 · $0.33 / pc", "1,000–9,999 · 10,000–29,999 · ≥30,000 pcs", "54 pcs / carton (0.07 CBM)"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 ml White Coffee Cup & Saucer Set",
    cells: ["220 ml set", "$0.45 · $0.40 · $0.35 / set", "200–999 · 1,000–4,999 · ≥5,000 sets", "Confirm on packing list"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "450 ml Zodiac Ceramic Mug with Gift Box",
    cells: ["450 ml gift-boxed", "$0.52 · $0.51 · $0.49 / pc", "200–499 · 500–999 · ≥1,000 pcs", "Confirm on packing list"],
  },
];

const faqs = [
  {
    q: "Why do African cash-and-carry discount stores and wholesalers buy crockery by the ton?",
    a: "Buying ready-stock ceramic tableware by the ton (starting from 1 ton, with mixed white ceramic stocklots listed at $258/ton for 1–9 tons or $228/ton for 28+ tons) can reduce your goods cost per piece depending on the saleable count and freight. Always check the confirmed saleable piece count, net vs. gross weight basis and carton CBM on the packing list before comparing offers.",
  },
  {
    q: "What is the minimum order quantity (MOQ) for shipping to South Africa, Nigeria, Kenya, Tanzania or Ghana?",
    a: "Most per-piece catering plates, bowls and mugs start at 200 pieces per SKU (selected stock mugs start at 6 cartons of 60 pieces or 1,000 pieces), while ton-priced stocklots start at 1 ton. You can combine multiple ready-stock SKUs into a 20GP or 40HQ mixed container, or ship smaller trial orders via your LCL freight consolidator in China.",
  },
  {
    q: "Which African ports and inland corridors does JOZING quote for?",
    a: "We prepare FOB China or CIF quotations for Durban and Cape Town (South Africa), Walvis Bay (Namibia), Beira or Durban transit corridors for Harare and Bulawayo (Zimbabwe), Dar es Salaam (Tanzania and eastern DR Congo), Mombasa (Kenya and East Africa), Lagos Apapa and Tin Can Island (Nigeria), and Tema (Ghana).",
  },
  {
    q: "How are SONCAP, KEBS / PVoC, TBS or pre-shipment inspections handled?",
    a: "JOZING supplies the commercial invoice, detailed packing list and published 2023 SGS (CANHG2307611901) and ZTS (ZTS23090909ZRCR1) sample laboratory reports. Where your destination customs requires order-specific conformity inspection—such as Nigeria SONCAP, Kenya KEBS PVoC or Tanzania TBS PVoC—inform us before order confirmation so pre-shipment inspection access and required testing are scheduled prior to container loading.",
  },
  {
    q: "Do you supply commercial white hotel crockery and event/wedding dinner plates in bulk?",
    a: "Yes. For catering equipment wholesalers, hotel suppliers and wedding/event rental businesses, we offer white ribbed hotel porcelain plates, 9.3-inch and 10.6-inch dinner plates, two-piece embossed wedding plate sets ($0.70–$0.90/set) and ton-priced white hotel dinnerware stocklots ($435–$460/ton).",
  },
  {
    q: "Do you also serve North Africa (Egypt, Morocco, Algeria, Tunisia), Francophone Africa and Lusophone Africa?",
    a: "Yes. We maintain dedicated regional pages across all five African sub-regions: East Africa (/africa/east-africa-kenya-tanzania-crockery/), South Africa & SADC (/africa/south-africa-wholesale-crockery/), Nigeria & Ghana (/africa/nigeria-wholesale-ceramic-plates/), Sub-Saharan Francophone Africa (/fr/vaisselle-professionnelle/), Morocco & Maghreb French (/fr/grossiste-vaisselle-maroc-maghreb/), Egypt & North Africa Arabic (/ar/egypt-porcelain-plates-wholesale/), and Angola & Mozambique Portuguese (/pt/louca-por-grosso-angola/).",
  },
];

function rowWhatsApp(code: string) {
  const msg = `Hello JOZING, please quote code ${code} (page jozing.com${pagePath}). Country: ___ / Port or city: ___ / Quantity: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

function AfricaTable({ headers, rows, label }: { headers: string[]; rows: AfricaRow[]; label: string }) {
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
          {rows.map((row, i) => {
            const product = getEsProduct(row.slug);
            return (
              <tr key={`${row.slug}-${i}`}>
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

export default function AfricaWholesaleCrockeryPage() {
  const heroProduct = getEsProduct("factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging");
  const allSlugs = Array.from(new Set([...tonRows, ...plateRows, ...mugRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Ready Stock", item: "https://www.jozing.com/stock/" },
        { "@type": "ListItem", position: 3, name: "Africa Wholesale Crockery", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "JOZING Wholesale Crockery & Stocklot Ceramics for Africa",
      numberOfItems: allSlugs.length,
      itemListElement: allSlugs.map((slug, idx) => {
        const p = getEsProduct(slug);
        return {
          "@type": "ListItem",
          position: idx + 1,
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
    <main lang="en" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>6,000 m² Chaozhou Warehouse, China → Direct B2B Crockery Supply for African Importers &amp; Wholesalers</span>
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
            <span>CERAMICS · AFRICA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="African market hubs">
            <Link href={pagePath} aria-current="page">
              All-Africa Hub
            </Link>
            <Link href="/africa/south-africa-wholesale-crockery/">South Africa</Link>
            <Link href="/africa/nigeria-wholesale-ceramic-plates/">Nigeria &amp; Ghana</Link>
            <Link href="/ke/wholesale-ceramic-plates-crockery-kenya/">Kenya</Link>
            <Link href="/tz/wholesale-ceramic-plates-crockery-tanzania/">Tanzania</Link>
            <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa</Link>
            <Link href="/fr/vaisselle-professionnelle/" lang="fr">
              Afrique (FR)
            </Link>
            <Link href="/fr/grossiste-vaisselle-maroc-maghreb/" lang="fr">
              Maghreb (FR)
            </Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">
              مصر وشمال أفريقيا
            </Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt">
              Angola &amp; MZ (PT)
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Get FOB / CIF Quote ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>DIRECT CHINA WAREHOUSE SUPPLY · DISCOUNT STORES &amp; LARGE WHOLESALERS</p>
          <h1>Wholesale Crockery, Bulk Ceramic Plates &amp; Stocklots by the Ton for African Importers</h1>
          <p className={styles.badges}>Stocklots from $228/ton at 28+ tons · Plates from $0.17/pc · Mugs from $0.21/pc · 20GP &amp; 40HQ Loading</p>
          <p>
            JOZING Ceramics ({company.legalName}, ceramic experience since 2003) supplies high-volume, low-cost{" "}
            <strong>wholesale crockery</strong>, <strong>catering plates wholesale</strong>,{" "}
            <strong>dinner plates for sale in bulk</strong> and <strong>bulk coffee mugs</strong> directly from our
            6,000 m² facility and warehouse in Chao&apos;an, Chaozhou, China.
          </p>
          <p>
            Built specifically for cash-and-carry discount chains, open-market wholesalers, hotel/catering equipment
            distributors and container importers across <strong>all five African sub-regions</strong>: Southern Africa
            (South Africa, Namibia, Zimbabwe, Botswana, Mozambique, Angola), West &amp; Central Africa (Nigeria, Ghana,
            Senegal, Côte d&apos;Ivoire, Benin, Cameroon, DR Congo), East Africa (Kenya, Tanzania, Uganda, Rwanda,
            Ethiopia, Zambia) and North Africa (Egypt, Morocco, Algeria, Tunisia, Libya).
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Quote on WhatsApp ↗
            </a>
            <a href="#quote" className={styles.secondaryButton}>
              Send Container / LCL Brief →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Download 2026 PDF Catalog
            </a>
          </div>
          <p className={styles.heroCaption}>
            Strictly B2B wholesale (no single-piece retail). Choose your local-language Africa hub below for exact port,
            tariff and pre-shipment inspection notes.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Wholesale ceramic crockery stocklots by the ton in JOZING Chaozhou warehouse"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Code {heroProduct.code}: white assorted ceramic plates, bowls and dishes sold by the ton at $258/ton for 1–9 tons or $228/ton for 28+ tons.
          </p>
        </div>
      </section>

      <PortLinks />

      <section className={styles.section} aria-labelledby="africa-regions">
        <h2 id="africa-regions">Choose Your African Sub-Region &amp; Local-Language B2B Hub</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>NORTH</span>
            <h3>Egypt &amp; Maghreb (AR / FR)</h3>
            <p>
              <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">
                مصر وشمال أفريقيا: اطباق بورسلين فرداني واطقم صيني (NAFEZA / ACID) →
              </Link>{" "}
              ·{" "}
              <Link href="/fr/grossiste-vaisselle-maroc-maghreb/" lang="fr">
                Maroc, Algérie &amp; Tunisie : Grossiste vaisselle Casablanca / Tanger Med →
              </Link>
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>EAST</span>
            <h3>Kenya, Tanzania, Ethiopia &amp; EAC</h3>
            <p>
              <Link href="/africa/east-africa-kenya-tanzania-crockery/">
                East Africa Wholesale Crockery (Mombasa, Dar es Salaam, Djibouti — KEBS &amp; TBS PVoC) →
              </Link>
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>WEST &amp; CENTRAL</span>
            <h3>Nigeria, Ghana &amp; Francophone Africa</h3>
            <p>
              <Link href="/africa/nigeria-wholesale-ceramic-plates/">
                Nigeria &amp; Ghana Plates &amp; Dinner Sets (Lagos Apapa/Tin Can, Tema, SONCAP) →
              </Link>{" "}
              ·{" "}
              <Link href="/fr/vaisselle-professionnelle/" lang="fr">
                Afrique Francophone : Dakar, Abidjan, Cotonou, Douala &amp; RDC (FR) →
              </Link>
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>SOUTHERN</span>
            <h3>South Africa, SADC, Angola &amp; Mozambique</h3>
            <p>
              <Link href="/africa/south-africa-wholesale-crockery/">
                South Africa, Namibia &amp; Zimbabwe Crockery (Durban, Cape Town, Walvis Bay) →
              </Link>{" "}
              ·{" "}
              <Link href="/pt/louca-por-grosso-angola/" lang="pt">
                Angola &amp; Moçambique : Louça e loiça por grosso (Luanda, Lobito, Maputo, Beira) →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. High-Margin Ceramic Stocklots by the Ton (For 20GP / 40HQ Container Importers)</h2>
        <p>
          For large wholesale distributors in Johannesburg, Cape Town, Durban, Lagos (Idumota / Trade Fair / Onitsha),
          Nairobi (Kamukunji / Eastleigh), Dar es Salaam (Kariakoo) and Accra (Makola), ton-priced clearance ceramic
          stocklots deliver the lowest goods cost per piece for discount retail resale.
        </p>
        <p className={styles.disclaimer}>
          Published USD reference prices; Incoterm (FOB / CIF), current lot photos, net vs. gross weight basis, carton
          CBM and freight are confirmed in your quotation.
        </p>

        <AfricaTable
          label="Wholesale ceramic crockery stocklots by the ton"
          headers={["Stocklot (Code)", "Assortment", "Published USD Price / Ton", "Volume Tiers", "Carton Packing"]}
          rows={tonRows}
        />

        <p>
          <strong>How to verify per-piece landed margin:</strong> Divide the lot goods cost by the confirmed saleable
          piece count on the packing list, then add ocean freight, marine insurance, port handling and local customs
          duty. Read our worked calculation in{" "}
          <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">
            Ceramic Price per Ton to Price per Piece →
          </Link>
        </p>

        <h2>2. Catering Plates Wholesale &amp; Bulk Ceramic Dinner Plates</h2>
        <p>
          Need uniform sizes for hospitality tenders, wedding/church event hire, restaurant supply or supermarket
          shelves? Compare per-piece <strong>catering plates</strong>, white hotel porcelain (an economical factory
          alternative for commercial continental crockery lines) and defined retail sets.
        </p>

        <AfricaTable
          label="Catering plates wholesale and bulk dinnerware prices"
          headers={["Product (Code)", "Dimensions", "Published USD Price", "MOQ / Tiers", "Target Channel"]}
          rows={plateRows}
        />

        <h2>3. Bulk Coffee Mugs, Carton-Packed Mugs &amp; Gift-Box Mugs</h2>
        <p>
          Fast-moving ceramic drinkware for discount stores, supermarkets and promotional distributors—available per
          piece from 200 units or in sealed 60-mug master cartons from 6 cartons.
        </p>

        <AfricaTable
          label="Wholesale ceramic mugs and coffee cups for Africa"
          headers={["Product (Code)", "Capacity", "Published USD Price", "MOQ / Tiers", "Packing"]}
          rows={mugRows}
        />
        <p>
          Need custom kiln-fired brand logos on ceramic mugs? Visit our{" "}
          <Link href="/oem-odm/custom-ceramic-mugs/">Custom Ceramic Mug Manufacturer (OEM/ODM) page →</Link>
        </p>
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <h2>African Ports, Wholesale Corridors &amp; Import Documentation</h2>
          <p>
            Whether you book your own freight forwarder in Guangzhou/Shenzhen (FOB China) or request a CIF discharge-port
            offer, share your destination port and target container size (LCL trial cartons, 20GP or 40HQ) so we can
            prepare an accurate packing list with carton counts, gross weight and CBM.
          </p>

          <div className={styles.tableWrap} role="region" aria-label="African ports and wholesale corridors" tabIndex={0}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Country / Market</th>
                  <th scope="col">Primary Discharge Port / Corridor</th>
                  <th scope="col">Wholesale Hubs &amp; Buyer Checkpoints</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>South Africa</strong></td>
                  <td>Durban, Cape Town, Port Elizabeth (Gqeberha)</td>
                  <td>Johannesburg, Durban &amp; Cape Town cash-and-carry &amp; catering wholesalers; confirm tariff heading &amp; duties with your clearing agent.</td>
                </tr>
                <tr>
                  <td><strong>Nigeria</strong></td>
                  <td>Lagos (Apapa &amp; Tin Can Island), Onne</td>
                  <td>Idumota, Lagos Trade Fair, Alaba &amp; Onitsha bulk distributors; advise early if <strong>SONCAP</strong> product/consignment certification is required before loading.</td>
                </tr>
                <tr>
                  <td><strong>Kenya</strong></td>
                  <td>Port of Mombasa (ICD Nairobi)</td>
                  <td>Nairobi Kamukunji &amp; Eastleigh wholesalers serving East Africa; advise early so <strong>KEBS PVoC</strong> pre-shipment inspection is scheduled prior to dispatch.</td>
                </tr>
                <tr>
                  <td><strong>Tanzania</strong></td>
                  <td>Port of Dar es Salaam</td>
                  <td>Kariakoo wholesale market &amp; transit cargo to Zambia, Malawi &amp; eastern DR Congo (Lubumbashi); confirm <strong>TBS PVoC</strong> inspection requirements before loading.</td>
                </tr>
                <tr>
                  <td><strong>Ghana</strong></td>
                  <td>Port of Tema, Takoradi</td>
                  <td>Accra (Makola) &amp; Kumasi central wholesale markets; confirm Ghana customs valuation &amp; packing list breakdown.</td>
                </tr>
                <tr>
                  <td><strong>Namibia</strong></td>
                  <td>Port of Walvis Bay</td>
                  <td>Windhoek &amp; northern retail/discount distributors; LCL or 20GP mixed-SKU loading available.</td>
                </tr>
                <tr>
                  <td><strong>Zimbabwe &amp; Botswana</strong></td>
                  <td>Transit via Beira (Mozambique) or Durban (South Africa)</td>
                  <td>Harare, Bulawayo &amp; Gaborone wholesale and hospitality buyers; reinforced 5-ply export cartons recommended for overland rail/road transit.</td>
                </tr>
                <tr>
                  <td><strong>Egypt &amp; Libya (North Africa)</strong></td>
                  <td>Alexandria, Ain Sokhna, Port Said · Misrata / Benghazi</td>
                  <td>Cairo (Abu El Nomros / El Ataba) &amp; Alexandria porcelain importers; confirm <strong>NAFEZA ACID</strong> registration and GOEIC rules early. <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">صفحة مصر بالعربية →</Link></td>
                </tr>
                <tr>
                  <td><strong>Morocco, Algeria &amp; Tunisia</strong></td>
                  <td>Casablanca, Tanger Med, Algiers, Oran, Radès (Tunis)</td>
                  <td>Derb Omar, Marrakech hospitality, El Eulma &amp; Sfax wholesalers; confirm CoC/customs documents upfront. <Link href="/fr/grossiste-vaisselle-maroc-maghreb/" lang="fr">Page Maghreb (FR) →</Link></td>
                </tr>
                <tr>
                  <td><strong>Senegal, Côte d&apos;Ivoire, Cameroon, Benin &amp; DRC</strong></td>
                  <td>Dakar, Abidjan, Douala, Cotonou, Matadi</td>
                  <td>Sandaga, Adjamé, Dantokpa, Douala &amp; Kinshasa bulk distributors; confirm VOC/pre-shipment inspection needs. <Link href="/fr/vaisselle-professionnelle/" lang="fr">Page Afrique (FR) →</Link></td>
                </tr>
                <tr>
                  <td><strong>Angola &amp; Mozambique</strong></td>
                  <td>Luanda, Lobito, Maputo &amp; Beira</td>
                  <td>Lusophone wholesale warehouses &amp; retail chains; full packing list in English/Portuguese. <Link href="/pt/louca-por-grosso-angola/" lang="pt">Página Angola &amp; Moçambique (PT) →</Link></td>
                </tr>
                <tr>
                  <td><strong>Ethiopia &amp; Landlocked East Africa</strong></td>
                  <td>Port of Djibouti (Addis Ababa) · Mombasa (Uganda/Rwanda)</td>
                  <td>Merkato, Kikuubo &amp; Kigali importers; see our <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa corridor guide →</Link></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.labBox}>
            <h3>Laboratory Test Reports &amp; Pre-Shipment Inspection Scope</h3>
            <p>
              JOZING publishes two sample-specific 2023 food-contact laboratory reports:{" "}
              <strong>SGS CANHG2307611901</strong> (porcelain soup plate; leachable lead &lt;0.1 mg/L and cadmium &lt;0.01
              mg/L under ISO 6486-1:2019 reference) and <strong>ZTS23090909ZRCR1</strong> (&quot;Pass&quot; conclusion on
              submitted white cup body and color plate body samples). These reports apply only to the tested samples and
              are not blanket certificates for assorted stocklots or all SKUs. Where SONCAP, KEBS/TBS PVoC or third-party
              inspection is required for your shipment, confirm scope and testing fees in writing before ordering.{" "}
              <Link href="/factory/test-reports/">Download original SGS &amp; ZTS PDFs →</Link> ·{" "}
              <Link href="/guides/importing-ceramic-tableware-to-africa-ports-compliance/">
                Read full Africa Ports, HS 6911/6912 &amp; Inspection Guide →
              </Link>
            </p>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="africa-faq">
        <h2 id="africa-faq">Frequently Asked Questions — Importing Wholesale Crockery to Africa</h2>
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
            <p className={styles.eyebrow}>DIRECT QUOTATION FROM CHAOZHOU, CHINA</p>
            <h2>Request Current Stocklot Photos, Packing List &amp; FOB/CIF Pricing</h2>
            <p>
              Send your country, discharge port, preferred product codes and target volume (cartons, tons, 20GP or 40HQ
              container). Our export team replies with dated warehouse photos, carton CBM/weights and pricing.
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
                <strong>Export Email:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
            <ul>
              <li>Country &amp; port (Durban, Cape Town, Lagos, Mombasa, Dar es Salaam, Tema, Walvis Bay, Beira, etc.)</li>
              <li>Product codes or stocklot type (white hotelware, mixed colorful crockery, plates or carton mugs)</li>
              <li>Order size (trial LCL cartons, tons, 20GP or 40HQ) &amp; any SONCAP / PVoC inspection requirement</li>
            </ul>
          </div>
          <InquiryForm locale="en" initialProduct="Africa wholesale crockery & stocklots" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>
              {company.facilityArea} facility &amp; warehouse: {company.address}
            </p>
          </div>
          <nav className={styles.footerLinks} aria-label="Footer links">
            <Link href="/africa/south-africa-wholesale-crockery/">South Africa &amp; SADC</Link>
            <Link href="/africa/nigeria-wholesale-ceramic-plates/">Nigeria &amp; Ghana</Link>
            <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa (KE / TZ / ET)</Link>
            <Link href="/fr/vaisselle-professionnelle/" lang="fr">
              Afrique Francophone (FR)
            </Link>
            <Link href="/fr/grossiste-vaisselle-maroc-maghreb/" lang="fr">
              Maroc &amp; Maghreb (FR)
            </Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">
              مصر وشمال أفريقيا (AR)
            </Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt">
              Angola &amp; Moçambique (PT)
            </Link>
            <Link href="/stock/">All Ready Stock</Link>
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
        <span>WhatsApp Quote</span>
      </a>
    </main>
  );
}
