import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/mena/wholesale-crockery-dubai/";
const pageTitle = "Wholesale Crockery & Clearance Plates Dubai/GCC | JOZING";
const pageDescription =
  "Clearance white ceramic plates, bowls & mugs by ton ($228/t+) or carton from China for Dubai, UAE, Saudi & GCC discount chains, wholesalers & hotels.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20a%20B2B%20crockery%20%26%20ceramic%20tableware%20buyer%20in%20the%20Middle%20East%20(page%20mena%2Fwholesale-crockery-dubai).%20Country%20%2F%20Port%3A%20___%20%2F%20Product%20code%3A%20___%20%2F%20Quantity%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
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

type Row = { slug: string; label: string; cells: string[] };

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Cheap White Assorted Ceramic Plates, Bowls & Dishes",
    cells: ["White clearance mix", "$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "1–10 AED / 5 SAR discount stores"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Large White Ceramic Dinnerware Mixed Stocklot",
    cells: ["White plates & bowls (60–70/ctn)", "$299 · $284 · $269 / ton", "1–14 · 15–27 · ≥28 tons", "Jebel Ali re-exporters & wholesalers"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Pure White Assorted 8\"–16\" Ceramic Plates by Ton",
    cells: ["8–16 inch white plates", "$430 · $418 · $398 / ton", "1–27 · 28–99 · ≥100 tons", "Catering & bulk plate resale"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Hotel White Porcelain Tableware Stocklot by Ton",
    cells: ["Hotel plates, bowls & platters", "$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Hotels, banquets & HORECA supply"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Black Porcelain Restaurant Dinnerware by Ton",
    cells: ["Assorted black plates & bowls", "$515 · $485 · $455 / ton", "1–14 · 15–27 · ≥28 tons", "Modern GCC cafés & lounges"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Assorted Mugs, Bowls & Plates by Ton",
    cells: ["Discount mix (60–70/ctn)", "$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "Hypermarkets & value retail"],
  },
];

const discountPlateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White Fluted Ceramic Ramekins (9 cm & 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / pc", "≥200 pcs", "High-volume dipping & buffet bowls"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Cheap White Plain & Divided Ceramic Plates",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc", "≥200 pcs", "Discount chains & staff canteens"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Porcelain Plates & Bowls",
    cells: ["8.1\" (20.6 cm) · 10.2\" (25.9 cm)", "$0.22 · $0.42 / pc", "≥200 pcs", "Restaurants & hotel catering"],
  },
  {
    slug: "white-square-pierced-ceramic-plates-in-two-lattice-designs",
    label: "White Square Pierced Ceramic Plates (19 & 27 cm)",
    cells: ["19 cm · 27 cm square", "$0.32–$0.56 / pc", "≥200 pcs", "GCC serving & banquet displays"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" (23.5 cm) Glossy White Ceramic Dinner Plates",
    cells: ["23.5 cm round", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000 pcs", "Core wholesale white dinner plate"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" (26.9 cm) Porcelain Hotel Dinner Plates",
    cells: ["26.9 cm", "$0.51 / pc", "≥200 pcs", "Hotels, banquets & HORECA stock"],
  },
];

const mugCupRows: Row[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "300–350 ml Textured Ceramic Coffee Mugs",
    cells: ["300–350 ml", "$0.23 · $0.22 · $0.21 / pc", "200–1,999 · 2,000–9,999 · ≥10,000 pcs", "50–55 pcs / carton"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Ceramic Coffee Mugs by Carton",
    cells: ["350–400 ml", "$16.10 · $14.60 · $13.40 · $12.70 / ctn", "6–39 · 40–99 · 100–999 · ≥1,000 cartons", "60 mugs / carton (cheap coffee cups)"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 ml White Coffee Cup & Saucer Set",
    cells: ["220 ml cup + saucer", "$0.45 · $0.40 · $0.35 / set", "200–999 · 1,000–4,999 · ≥5,000 sets", "Cafés, hotels & catering"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "90 ml Porcelain Espresso / Coffee Cup & Saucer by Ton",
    cells: ["90 ml white porcelain", "$808.80 · $779.40 · $735.30 / ton", "1–27 · 28–99 · ≥100 tons", "Hospitality & GCC coffee service"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-Piece Nordic Blue Porcelain Dinnerware Set",
    cells: ["4-piece boxed set", "$2.32 / set", "≥200 sets", "Discount & retail dinnerware promotions"],
  },
];

const faqs = [
  {
    q: "How can Dubai and GCC discount chains buy cheap white ceramic plates and mugs in bulk?",
    a: "Discount retailers (such as 1–10 AED or 5 SAR chains) and cash-and-carry wholesalers typically combine ton-priced clearance lots (starting from $228/ton at 28+ tons for assorted white plates and bowls) with carton-packed coffee mugs ($12.70–$16.10 per 60-piece carton) and fixed-size white plates ($0.17–$0.34/pc). Request current dated warehouse photos and a packing list before ordering.",
  },
  {
    q: "What is the usual HS code for importing ceramic and porcelain plates into the UAE, Saudi Arabia or Qatar?",
    a: "Importers commonly classify porcelain or china tableware under HS 6911.10 and stoneware/earthenware ceramic tableware under HS 6912.00. Because customs tariffs and subheadings depend on exact body material and local GCC tariff schedules, always confirm the final HS code with your licensed customs broker before booking.",
  },
  {
    q: "Do JOZING prices include UAE Jebel Ali or Saudi Jeddah/Dammam freight and SABER/SASO certificates?",
    a: "Published catalog prices are ex-works/reference product tiers in USD and exclude ocean freight, marine insurance, local port charges, customs duties, and destination conformity registrations. We supply commercial invoices, packing lists and standard export documents; importers in Saudi Arabia, Egypt or Kuwait arrange SABER/SASO, ACI/NAFEZA or destination-specific clearances with their broker prior to shipment.",
  },
  {
    q: "Can we mix clearance ton-lots, white ceramic plates and carton coffee mugs in one 20GP or 40HQ container?",
    a: "Yes. Mixed-SKU container consolidation from our 6,000 m² Chaozhou warehouse is available subject to each selected lot's minimum quantity and current stock. Because ceramics are heavy cargo, we verify both total gross weight against the shipping line's payload cap and total carton CBM before finalizing your loading plan.",
  },
  {
    q: "What is the difference between net ceramic weight and gross packed weight on ton-priced crockery?",
    a: "Always confirm whether a quotation is based on 1,000 kg of net ceramic goods or gross packed weight including export cartons, and request an approximate piece count by shape and size. Dividing the confirmed lot cost by saleable pieces lets you accurately model landed cost per piece in AED, SAR, QAR or KWD.",
  },
  {
    q: "Are JOZING ceramic tableware products covered by SGS or EU food-contact lab test reports?",
    a: "JOZING publishes two downloadable 2023 laboratory reports naming Xiamen Jozing Industrial Co., Ltd.: SGS ISO 6486-1 report CANHG2307611901 (porcelain soup plate sample) and ZTS EU 84/500/EEC report ZTS23090909ZRCR1 (white cup and colored plate samples). These reports apply strictly to the tested samples and are not blanket certificates for all stocklots—confirm whether your destination requires batch-specific testing before ordering.",
  },
];

function buildRowWa(code: string) {
  const msg = `Hello JOZING, please send current Middle East / GCC wholesale quote, photos and packing list for code ${code} (page jozing.com${pagePath}). Country/Port: ___ / Quantity: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function MenaWholesaleCrockeryPage() {
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const plateItems = discountPlateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const mugItems = mugCupRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...tonItems, ...plateItems, ...mugItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "Ready Stock", item: "https://www.jozing.com/stock/" },
          { "@type": "ListItem", position: 3, name: "Middle East & GCC Wholesale Crockery", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "JOZING Clearance Ceramic Tableware & White Plates for Dubai, UAE, Saudi Arabia & GCC",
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
    <main className={styles.page} lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>China Factory-Direct → Dubai (Jebel Ali) · Saudi Arabia · Qatar · Kuwait · Oman · Bahrain · Egypt</span>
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
            <span>CERAMICS · MENA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Middle East wholesale navigation">
            <Link href={pagePath} aria-current="page">
              Dubai &amp; GCC (EN)
            </Link>
            <Link href="/ar/restaurant-tableware/" lang="ar">
              العربية: أطباق بالجملة
            </Link>
            <Link href="/ar/import-ceramic-china-wholesale/" lang="ar">
              العربية: استيراد من الصين
            </Link>
            <Link href="/stock/hot-sale-by-ton-carton/">Ton Stocklots</Link>
            <Link href="/stock/ceramic-plates/">Plates</Link>
            <Link href="/fr/vaisselle-professionnelle/" lang="fr">
              Maroc (FR)
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Get GCC Quote →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>MIDDLE EAST &amp; GCC · CLEARANCE CROCKERY BY TON &amp; CARTON</span>
          <h1 className={styles.h1}>
            Wholesale Crockery, Cheap White Ceramic Plates &amp; Stocklots for Dubai, Saudi Arabia &amp; GCC
          </h1>
          <p className={styles.lead}>
            Source factory-direct clearance ceramic tableware from our 6,000 m² Chaozhou warehouse: white ceramic plates
            and bowls by the ton from <strong>$228/ton</strong>, white ramekins from <strong>$0.10/pc</strong>, plain
            white plates from <strong>$0.17/pc</strong>, and 60-piece coffee mug cartons from{" "}
            <strong>$12.70/carton</strong>. Built for 1–10 AED / 5 SAR discount chains, Dubai re-exporters, wholesale
            crockery markets and HORECA distributors.
          </p>
          <div className={styles.ctaRow}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
              WhatsApp for Current Stock &amp; FOB/CIF Quote
            </a>
            <a href="#ton-lots" className={styles.btnSecondary}>
              View Ton &amp; Carton Price Tables ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.btnGhost}>
              Download 2026 Stock PDF
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>From $228 / ton</strong>
              <span>Assorted white ceramic plates, bowls &amp; dishes (≥28 tons)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $12.70 / carton</strong>
              <span>60 pcs/carton assorted 12 oz ceramic coffee mugs</span>
            </div>
            <div className={styles.trustItem}>
              <strong>6,000 m² Chaozhou Hub</strong>
              <span>Ready-stock loading for 20GP / 40HQ mixed containers</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Since 2003 Experience</strong>
              <span>Xiamen Jozing Industrial Co., Ltd. (registered 2017)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src="/products/import-11000037703372/main-01.webp"
            alt="Clearance white ceramic plates, bowls and dishes sold by the ton for Dubai, UAE, Saudi Arabia and GCC wholesale crockery buyers"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Ready-stock white plates &amp; mixed crockery stocklots:</strong> Dated lot photos, weight basis and
            carton packing lists confirmed prior to container booking.
          </figcaption>
        </figure>
      </section>

      <div className={styles.section}>
        <div className={styles.noteBox}>
          <strong>Arabic buyer or Moroccan French importer?</strong> Read our Arabic B2B hubs at{" "}
          <Link href="/ar/restaurant-tableware/" lang="ar">
            أطباق سيراميك وبورسلين بالجملة بالطن (العربية)
          </Link>{" "}
          and{" "}
          <Link href="/ar/import-ceramic-china-wholesale/" lang="ar">
            دليل استيراد الأواني والصحون من الصين لتجار الجملة
          </Link>
          , or our French wholesale page for Morocco at{" "}
          <Link href="/fr/vaisselle-professionnelle/" lang="fr">
            Vaisselle en gros depuis la Chine (Français)
          </Link>
          .
        </div>
      </div>

      <section id="ton-lots" className={styles.section}>
        <h2 className={styles.sectionTitle}>1. Clearance Ceramic Tableware Sold by the Ton (From $228/Ton)</h2>
        <p className={styles.sectionIntro}>
          Designed for Dubai Jebel Ali re-exporters, 1–10 AED and 5 SAR discount store groups, open-market wholesalers
          and commercial kitchen distributors seeking low landed unit cost per plate or bowl. Confirm net vs. gross
          weight basis and current assortment mix on your written quotation.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Stocklot &amp; SKU Code</th>
                <th scope="col">Assortment / Packing</th>
                <th scope="col">Published USD Price / Ton</th>
                <th scope="col">Quantity Tiers</th>
                <th scope="col">Best Fit in MENA</th>
                <th scope="col">Inquiry</th>
              </tr>
            </thead>
            <tbody>
              {tonItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image
                        src={item.product.image}
                        alt={item.label}
                        width={52}
                        height={52}
                        className={styles.productThumb}
                      />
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
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.waBtn}
                    >
                      Quote
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="plates" className={styles.section}>
        <h2 className={styles.sectionTitle}>2. Cheap White Ceramic Plates, Square Plates &amp; Ramekins (By Piece)</h2>
        <p className={styles.sectionIntro}>
          When your retail shelves or catering clients need fixed diameters instead of mixed ton-lots, compare our
          fastest-moving white ceramic plates, square pierced plates and white fluted ramekins—all available for mixed
          container loading alongside ton stocklots.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Product &amp; SKU Code</th>
                <th scope="col">Diameter / Size</th>
                <th scope="col">Published USD Price</th>
                <th scope="col">MOQ / Tiers</th>
                <th scope="col">Wholesale Application</th>
                <th scope="col">Inquiry</th>
              </tr>
            </thead>
            <tbody>
              {plateItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image
                        src={item.product.image}
                        alt={item.label}
                        width={52}
                        height={52}
                        className={styles.productThumb}
                      />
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
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.waBtn}
                    >
                      Quote
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mugs" className={styles.section}>
        <h2 className={styles.sectionTitle}>3. Wholesale Coffee Mugs by Carton, Cup &amp; Saucer Sets &amp; Promo Sets</h2>
        <p className={styles.sectionIntro}>
          Fill upper container volume efficiently with carton-packed coffee mugs (60 pcs/carton from $12.70/carton),
          white 220 ml cup-and-saucer sets, 90 ml porcelain espresso sets sold by the ton, and boxed 4-piece dinnerware
          sets for seasonal promotions.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Product &amp; SKU Code</th>
                <th scope="col">Capacity / Type</th>
                <th scope="col">Published USD Price</th>
                <th scope="col">MOQ / Tiers</th>
                <th scope="col">Packing / Channel</th>
                <th scope="col">Inquiry</th>
              </tr>
            </thead>
            <tbody>
              {mugItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image
                        src={item.product.image}
                        alt={item.label}
                        width={52}
                        height={52}
                        className={styles.productThumb}
                      />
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
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.waBtn}
                    >
                      Quote
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.noteBox}>
          <strong>Pricing accuracy notice:</strong> All USD prices above reflect published catalog reference tiers for
          the specific SKU code and selling unit shown. Current warehouse stock, carton CBM, net/gross weight and FOB
          or CIF freight to your Middle East port are confirmed in writing on your quotation.
        </p>
      </section>

      <section id="ports" className={styles.section}>
        <h2 className={styles.sectionTitle}>4. Middle East Shipping Corridors, HS Code Reference &amp; Import Checklist</h2>
        <p className={styles.sectionIntro}>
          We load 20GP and 40HQ export containers from Chaozhou via nearby South China ports (Shantou, Shenzhen or
          Xiamen, confirmed per booking) and coordinate standard export documents for buyers across the GCC, Levant and
          North Africa.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Destination Market</th>
                <th scope="col">Primary Sea Ports / Hubs</th>
                <th scope="col">Typical Buyer Profile</th>
                <th scope="col">Customs &amp; HS Code Reference</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>United Arab Emirates</strong>
                </td>
                <td>Jebel Ali (Dubai), Port Khalifa (Abu Dhabi), Sharjah</td>
                <td>1–10 AED discount chains, Deira/Dragon Mart wholesalers, MENA/Africa re-exporters &amp; hotels</td>
                <td>HS 6911.10 (porcelain) / 6912.00 (ceramic); commercial invoice, packing list &amp; CO</td>
              </tr>
              <tr>
                <td>
                  <strong>Saudi Arabia</strong>
                </td>
                <td>Jeddah Islamic Port, King Abdulaziz Port (Dammam)</td>
                <td>5 SAR discount networks, Riyadh/Jeddah wholesale markets &amp; HORECA distributors</td>
                <td>Importer confirms SABER / SASO registration &amp; Arabic labeling rules before loading</td>
              </tr>
              <tr>
                <td>
                  <strong>Qatar, Kuwait, Oman &amp; Bahrain</strong>
                </td>
                <td>Hamad Port (Doha), Shuwaikh, Sohar, Khalifa Bin Salman</td>
                <td>Catering suppliers, hotel groups, hypermarkets &amp; regional crockery importers</td>
                <td>Confirm HS 6911.10 / 6912.00 classification &amp; country-of-origin marking with broker</td>
              </tr>
              <tr>
                <td>
                  <strong>Egypt, Jordan &amp; Iraq</strong>
                </td>
                <td>Alexandria, Ain Sokhna, Aqaba, Umm Qasr</td>
                <td>Loose porcelain plate (&ldquo;fardani&rdquo;) wholesalers &amp; full-container distributors</td>
                <td>Egypt importers provide ACID (NAFEZA) pre-registration; Iraq/Jordan confirm COC if required</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Shortlist Ton &amp; Carton SKUs</h3>
            <p>
              Send your selected product codes, target tonnage or carton counts, and whether you sell to discount retail
              or HORECA catering.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Verify Dated Lot Photos &amp; Weight</h3>
            <p>
              We confirm real-time Chaozhou stock, dated photos, net vs. gross weight basis and carton dimensions so you
              can calculate exact per-piece landed cost.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Review Lab Reports &amp; Broker Rules</h3>
            <p>
              Check our published 2023{" "}
              <Link href="/factory/test-reports/">SGS (CANHG2307611901) &amp; ZTS (ZTS23090909ZRCR1)</Link> sample test
              reports and confirm with your broker whether SABER, ACI or batch testing applies.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Mixed Container Loading &amp; Dispatch</h3>
            <p>
              Approve your itemized FOB or CIF quote, packing list and vessel booking; we load heavy white plates low
              and lightweight mug cartons safely above.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2 className={styles.sectionTitle}>5. Frequently Asked Questions for Middle East &amp; GCC Buyers</h2>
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
          <div className={styles.quoteCopy}>
            <span className={styles.eyebrow}>DIRECT B2B QUOTATION · CHAOZHOU WAREHOUSE</span>
            <h2>Request Current Stock Photos, Packing List &amp; FOB/CIF GCC Quote</h2>
            <p>
              Share your destination port (Jebel Ali, Jeddah, Dammam, Doha, Shuwaikh, Sohar, Alexandria or Aqaba),
              product codes and target tonnage or carton quantities. Our export team replies with real availability and
              container loading options.
            </p>
            <ul>
              <li>
                <strong>WhatsApp:</strong>{" "}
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
              Explore related guides:{" "}
              <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">Ton-to-piece cost calculator</Link> ·{" "}
              <Link href="/guides/ceramic-container-loading-guide/">20GP/40HQ loading guide</Link> ·{" "}
              <Link href="/factory/test-reports/">2023 SGS &amp; ZTS sample test reports</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="en"
              initialProduct="Middle East & GCC Clearance Ceramic Tableware (Ton / Carton)"
              compact
            />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2026 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Home</Link>
            <Link href="/stock/hot-sale-by-ton-carton/">Ton Stocklots</Link>
            <Link href="/ar/restaurant-tableware/" lang="ar">
              العربية: أطباق بالجملة
            </Link>
            <Link href="/ar/import-ceramic-china-wholesale/" lang="ar">
              العربية: استيراد من الصين
            </Link>
            <Link href="/sea/wholesale-ceramic-tableware/">Southeast Asia</Link>
            <Link href="/africa/wholesale-crockery/">Africa Crockery</Link>
            <Link href="/factory/test-reports/">Test Reports</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
