import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/na/wholesale-closeout-dinnerware-us-canada/";
const pageTitle = "Restaurant Plates Wholesale & Bulk Mugs US/CA | JOZING";
const pageDescription =
  "Restaurant plates wholesale ($0.17–$0.51), bulk ceramic coffee mugs (60-pc cases from $12.70) & closeout dinnerware by ton ($228/t) from China for US & Canada.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20a%20US%20%2F%20Canada%20B2B%20dinnerware%20buyer%20(page%20na%2Fwholesale-closeout-dinnerware-us-canada).%20Port%20%2F%20State%3A%20___%20%2F%20Product%20code%3A%20___%20%2F%20Quantity%3A%20___";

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
    locale: "en_US",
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
    label: "Closeout White Assorted Ceramic Plates, Bowls & Dishes",
    cells: ["White closeout mix", "$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "Dollar stores & liquidation chains"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Large White Ceramic Dinnerware Mixed Stocklot",
    cells: ["White plates & bowls (60–70/ctn)", "$299 · $284 · $269 / ton", "1–14 · 15–27 · ≥28 tons", "US/CA container liquidators"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Pure White Assorted 8\"–16\" Ceramic Plates by Ton",
    cells: ["8–16 inch white plates", "$430 · $418 · $398 / ton", "1–27 · 28–99 · ≥100 tons", "Catering & bulk white plate resale"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "White Hotel & Restaurant Porcelain Stocklot by Ton",
    cells: ["Commercial plates, bowls & platters", "$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Restaurant supply distributors"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Black Porcelain Restaurant Dinnerware by Ton",
    cells: ["Assorted black plates & bowls", "$515 · $485 · $455 / ton", "1–14 · 15–27 · ≥28 tons", "Modern dining & hospitality chains"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Assorted Mugs, Bowls & Plates by Ton",
    cells: ["Value store mix (60–70/ctn)", "$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "Closeout chains & regional outlets"],
  },
];

const whitePlateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White Fluted Ceramic Ramekins (9 cm & 10 cm)",
    cells: ["3.5\" (9 cm) · 4\" (10 cm)", "$0.10–$0.12 / pc", "≥200 pcs", "Restaurants, diners & value retail"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Cheap White Plain & Divided Ceramic Plates",
    cells: ["6.5\" (16.5 cm) · 8\" (20 cm)", "$0.17–$0.23 / pc", "≥200 pcs", "Dollar stores & cafeteria supply"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Restaurant Porcelain Plates & Bowls",
    cells: ["8.1\" (20.6 cm) · 10.2\" (25.9 cm)", "$0.22 · $0.42 / pc", "≥200 pcs", "Bulk restaurant plates & catering"],
  },
  {
    slug: "white-square-pierced-ceramic-plates-in-two-lattice-designs",
    label: "White Square Pierced Ceramic Plates (7.5\" & 10.6\")",
    cells: ["19 cm · 27 cm square", "$0.32–$0.56 / pc", "≥200 pcs", "Banquets, weddings & gift retail"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" Glossy White Ceramic Dinner Plates (Bulk)",
    cells: ["9.3\" (23.5 cm) round", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000 pcs", "Core bulk white dinner plate"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" Porcelain Restaurant Dinner Plates",
    cells: ["10.6\" (26.9 cm)", "$0.51 / pc", "≥200 pcs", "Hotels, catering & event rentals"],
  },
];

const mugCartonRows: Row[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "300–350 ml Textured Ceramic Coffee Mugs",
    cells: ["10–12 oz (300–350 ml)", "$0.23 · $0.22 · $0.21 / pc", "200–1,999 · 2,000–9,999 · ≥10,000 pcs", "50–55 pcs / case"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Ceramic Coffee Mugs by Case / Carton",
    cells: ["12–13.5 oz (350–400 ml)", "$16.10 · $14.60 · $13.40 · $12.70 / ctn", "6–39 · 40–99 · 100–999 · ≥1,000 cartons", "60 mugs / case (dollar store closeout)"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "450 mL Bohemian Ceramic Coffee Mugs (5 Geometric Designs)",
    cells: ["15.2 oz (450 ml)", "$0.45 · $0.42 · $0.39 / pc", "200–999 · 1,000–4,899 · ≥4,900 pcs", "Gift shops, cafés & boutique retail"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Cute 3D Novelty Ceramic Coffee Mugs (Case Pack)",
    cells: ["10–13.5 oz (300–400 ml)", "$0.42 · $0.38 · $0.33 / pc", "1,000–9,999 · 10,000–29,999 · ≥30,000 pcs", "54 pcs / carton (0.07 CBM)"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 ml White Coffee Cup & Saucer Set",
    cells: ["7.4 oz cup + saucer", "$0.45 · $0.40 · $0.35 / set", "200–999 · 1,000–4,999 · ≥5,000 sets", "Diners, cafés & hotel service"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "90 ml Porcelain Espresso Cup & Saucer by Ton",
    cells: ["3 oz white porcelain", "$808.80 · $779.40 · $735.30 / ton", "1–27 · 28–99 · ≥100 tons", "Coffee wholesalers & hospitality"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-Piece Nordic Blue Porcelain Dinnerware Set",
    cells: ["4-piece retail box", "$2.32 / set", "≥200 sets", "Discount chains & promo endcaps"],
  },
];

const faqs = [
  {
    q: "How do US and Canadian closeout wholesalers buy bulk white plates and mugs by the ton or case?",
    a: "Dollar-store distributors, closeout liquidators and restaurant wholesalers typically combine ton-priced white plate and bowl stocklots (starting from $228/ton at 28+ tons) with 60-piece 12 oz coffee mug cases ($12.70–$16.10/carton) and fixed-diameter white dinner plates ($0.17–$0.34/pc). Request current dated warehouse photos, net vs. gross weight basis and carton dimensions before booking a container.",
  },
  {
    q: "Do JOZING ceramic lots include FDA CPG 7117.06/07, California Prop 65 or Health Canada lab certificates?",
    a: "JOZING publishes two 2023 laboratory reports naming Xiamen Jozing Industrial Co., Ltd.: SGS ISO 6486-1 report CANHG2307611901 (porcelain soup plate sample) and ZTS EU 84/500/EEC report ZTS23090909ZRCR1 (white cup and colored plate samples). These reports cover those specific 2023 samples only and are NOT blanket FDA, California Proposition 65 or Health Canada Glazed Ceramics Regulations certificates. For US or Canadian retail import, confirm batch-specific FDA/Prop 65/Health Canada testing with your third-party lab prior to dispatch.",
  },
  {
    q: "What should US and Canadian importers check regarding HTS codes and Section 301 tariffs?",
    a: "Porcelain tableware is commonly classified under HTS 6911.10 and non-porcelain ceramic tableware under HTS 6912.00. US shipments from China may incur regular duties plus Section 301 or current US tariff measures, while Canadian shipments follow CBSA tariff schedules. Published JOZING USD prices exclude ocean freight, customs duties and brokerage—always verify exact landed duty rates with your licensed US or Canadian customs broker before ordering.",
  },
  {
    q: "Can we mix heavy bulk white plates with lightweight 60-piece coffee mug cases in one 40HQ container?",
    a: "Yes. From our 6,000 m² Chaozhou warehouse, we consolidate mixed-SKU 20GP or 40HQ containers subject to each listing's MOQ and live inventory. Heavy plate cartons are loaded low within the carrier's road-weight and payload limits (critical for US/Canada intermodal rail and chassis weight limits), with 60-piece mug cases stacked above.",
  },
  {
    q: "How do I calculate landed cost per plate from a ton-priced closeout offer?",
    a: "Confirm in writing whether the ton quote covers 1,000 kg of net ceramic weight or packed gross weight, and request the estimated saleable piece count by size. Add product cost, ocean freight to Los Angeles/Long Beach, Savannah, NY/NJ or Vancouver, plus customs duty and drayage, then divide by saleable pieces.",
  },
  {
    q: "Do you also supply Mexican importers in Spanish?",
    a: "Yes—buyers in Mexico (CDMX, Guadalajara, Monterrey) importing via Manzanillo, Lázaro Cárdenas or Veracruz can visit our dedicated Mexican Spanish hub at /es/vajillas-mayoreo-mexico/ for mayoreo pricing and NOM/aduanas guidance.",
  },
];

function buildRowWa(code: string) {
  const msg = `Hello JOZING, please send current US / Canada wholesale closeout quote, dated photos and packing list for code ${code} (page jozing.com${pagePath}). Port/State: ___ / Quantity: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function NorthAmericaCloseoutDinnerwarePage() {
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const plateItems = whitePlateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const mugItems = mugCartonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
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
          { "@type": "ListItem", position: 3, name: "US & Canada Wholesale Closeout Dinnerware", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "JOZING Wholesale Closeout Ceramic Dinnerware, Bulk White Plates & Coffee Mugs for US & Canada",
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
          <span>China → LA/Long Beach · Savannah · NY/NJ · Houston · Vancouver · Montreal</span>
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
            <span>CERAMICS · US &amp; CA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="North America wholesale navigation">
            <Link href={pagePath} aria-current="page">
              US &amp; Canada Closeouts
            </Link>
            <Link href="/es/vajillas-mayoreo-mexico/" lang="es">
              México (Mayoreo ES)
            </Link>
            <Link href="/stock/ceramic-plates/">Bulk Plates</Link>
            <Link href="/stock/ceramic-mug-cup/">Bulk Mugs</Link>
            <Link href="/stock/hot-sale-by-ton-carton/">Ton Stocklots</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Request US/CA Quote →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>US &amp; CANADA · RESTAURANT PLATES WHOLESALE, BULK CERAMIC MUGS &amp; CLOSEOUTS</span>
          <h1>Restaurant Plates Wholesale, Bulk Ceramic Coffee Mugs &amp; Closeout Dinnerware for US &amp; Canada</h1>
          <p>
            Source <strong>restaurant plates wholesale</strong>, <strong>bulk ceramic coffee mugs</strong> and closeout
            dinnerware direct from our 6,000 m² Chaozhou warehouse: fixed-size white restaurant plates from{" "}
            <strong>$0.17 to $0.51/pc</strong> (MOQ 200 pcs), 60-piece 12 oz bulk ceramic coffee mug cases from{" "}
            <strong>$12.70/carton at 1,000+ cartons</strong>, white ramekins from <strong>$0.10/pc</strong>, and
            assorted closeout white plates by the ton from <strong>$228/ton at 28+ tons</strong>. Built for US &amp;
            Canadian restaurant supply dealers, dollar-store chains, closeout liquidators and hospitality importers.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsApp for Current Closeout Stock &amp; FOB/CIF Quote
            </a>
            <a href="#ton-lots" className={styles.secondaryButton}>
              View Ton &amp; Case-Pack Pricing ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Download 2026 Stock PDF
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>From $228 / ton at 28+ tons</strong>
              <span>Closeout white plates, bowls &amp; dishes (≥28 tons)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $12.70 / case at 1,000+ ctns</strong>
              <span>60 pcs/carton 12 oz assorted coffee mugs</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $0.17 / plate</strong>
              <span>Fixed-size white ceramic plates (MOQ 200 pcs)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>6,000 m² Chaozhou Hub</strong>
              <span>Xiamen Jozing Industrial Co., Ltd. (experience since 2003)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={tonItems[0].product.image}
            alt="Factory-direct closeout white ceramic plates, bowls and coffee mugs sold by the ton and carton for US and Canadian wholesale buyers"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Ready-stock closeouts &amp; bulk whiteware:</strong> Dated lot photos, weight basis and carton CBM
            confirmed prior to container loading.
          </figcaption>
        </figure>
      </section>

      <div className={styles.section}>
        <div className={styles.disclaimer}>
          <strong>Importing into Mexico or Quebec?</strong> Visit our Mexican Spanish hub{" "}
          <Link href="/es/vajillas-mayoreo-mexico/" lang="es">
            Vajillas, platos y tazas por mayoreo México (Español)
          </Link>{" "}
          or our French clearance hub{" "}
          <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">
            Déstockage vaisselle &amp; lots d&rsquo;assiettes (Français)
          </Link>
          .
        </div>
      </div>

      <section id="ton-lots" className={styles.section}>
        <h2>1. Closeout Ceramic Tableware Sold by the Ton (From $228/ton at 28+ tons)</h2>
        <p>
          Ideal for dollar-store importers, regional closeout liquidators, flea-market wholesale warehouses and value
          retail chains seeking the lowest ex-factory cost per piece. Always verify net ceramic weight versus packed
          gross weight and confirmed assortment before booking.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Stocklot &amp; SKU Code</th>
                <th scope="col">Assortment / Packing</th>
                <th scope="col">Published USD Price / Ton</th>
                <th scope="col">Quantity Tiers</th>
                <th scope="col">Best Fit in US / Canada</th>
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
                      className={styles.rowWa}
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
        <h2>2. Restaurant Plates Wholesale: Bulk White Dinner Plates &amp; Ramekins (By Piece)</h2>
        <p>
          For restaurant supply dealers, catering rental houses and discount stores requiring uniform diameters rather
          than assorted ton lots, combine these fast-moving commercial white plates starting from 200 pieces per SKU.
          Planning an opening order? Use our free{" "}
          <Link href="/blog/how-many-plates-does-a-restaurant-need/">
            interactive restaurant plate count &amp; 4-item opening mix calculator →
          </Link>
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Product &amp; SKU Code</th>
                <th scope="col">Diameter / Size</th>
                <th scope="col">Published USD Price</th>
                <th scope="col">MOQ / Tiers</th>
                <th scope="col">US / CA Wholesale Use</th>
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
                      className={styles.rowWa}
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
        <h2>3. Bulk Ceramic Coffee Mugs (60-Pc Cases &amp; 450 mL Bohemian), Espresso &amp; Boxed Sets</h2>
        <p>
          Balance heavy ceramic plate tonnage with high-turn 60-piece 12 oz mug cartons (from $12.70/carton at 1,000+
          cartons), novelty 3D gift mugs, white café cup-and-saucer sets and 4-piece boxed dinnerware sets.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Product &amp; SKU Code</th>
                <th scope="col">Capacity / Pack</th>
                <th scope="col">Published USD Price</th>
                <th scope="col">MOQ / Tiers</th>
                <th scope="col">Case Spec / Channel</th>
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
                      className={styles.rowWa}
                    >
                      Quote
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>Pricing accuracy notice:</strong> All USD prices above reflect published catalog reference tiers for
          the specific SKU code and selling unit shown. Live inventory, carton CBM, net/gross weight, and FOB or CIF
          freight to US or Canadian ports are confirmed in writing on your quotation.
        </p>
      </section>

      <section id="import" className={styles.section}>
        <h2>4. US &amp; Canada Ports, Food-Contact Testing Scope &amp; Customs Checklist</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Market</th>
                <th scope="col">Key Ocean Gateways</th>
                <th scope="col">Food-Contact &amp; Labeling Check</th>
                <th scope="col">Tariff &amp; Customs Check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>United States</strong>
                </td>
                <td>Los Angeles / Long Beach, Savannah, NY/NJ, Houston</td>
                <td>
                  Confirm batch FDA CPG 7117.06/07 &amp; CA Prop 65 testing needs + &ldquo;Made in China&rdquo; country
                  of origin marking
                </td>
                <td>Verify HTS 6911.10 / 6912.00 + current US Section 301 / tariff rates &amp; ISF 10+2 with broker</td>
              </tr>
              <tr>
                <td>
                  <strong>Canada</strong>
                </td>
                <td>Vancouver, Prince Rupert, Montreal, Halifax</td>
                <td>
                  Confirm Health Canada Glazed Ceramics &amp; Glassware Regulations limits &amp; bilingual EN/FR retail
                  labeling where applicable
                </td>
                <td>Verify CBSA tariff classification, GST &amp; intermodal weight limits with Canadian broker</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Send SKU Codes &amp; Target Port</h3>
            <p>
              Share your desired ton lots, bulk white plates or 60-piece mug cases along with your discharge port
              (LA/Long Beach, Savannah, NY/NJ, Houston, Vancouver or Montreal).
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Verify Dated Stock &amp; Payload Weight</h3>
            <p>
              We supply dated Chaozhou warehouse photos, carton CBM and net/gross weight so your freight forwarder can
              keep heavy ceramic loads within US/Canada road &amp; chassis weight limits.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Confirm Lab Reports &amp; Batch Testing</h3>
            <p>
              Review our published 2023{" "}
              <Link href="/factory/test-reports/">SGS (CANHG2307611901) &amp; ZTS (ZTS23090909ZRCR1)</Link>{" "}
              sample-specific reports and arrange FDA, Prop 65 or Health Canada batch testing if required for your
              channel.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Pre-Shipment QA &amp; Container Loading</h3>
            <p>
              Complete optional third-party QA inspection in Chaozhou, approve your FOB or CIF quote, and receive
              commercial invoice, packing list and Bill of Lading for ISF/customs filing.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Frequently Asked Questions for US &amp; Canadian Importers</h2>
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
            <span className={styles.eyebrow}>DIRECT B2B QUOTATION · CHAOZHOU WAREHOUSE</span>
            <h2>Request Current Closeout Photos, Packing List &amp; US/Canada Quote</h2>
            <p>
              Tell us your destination port, target SKU codes and tonnage or case quantities. Our export team responds
              with live inventory availability and container loading plans.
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
              Explore related pages: <Link href="/stock/ceramic-plates/">Wholesale Ceramic Plates</Link> ·{" "}
              <Link href="/stock/ceramic-mug-cup/">Bulk Ceramic Mugs</Link> ·{" "}
              <Link href="/blog/how-many-plates-does-a-restaurant-need/">Restaurant Plate Calculator</Link> ·{" "}
              <Link href="/guides/chaozhou-ceramic-container-ton-benchmark-2026/">2026 Container &amp; Ton Guide</Link> ·{" "}
              <Link href="/es/vajillas-mayoreo-mexico/" lang="es">
                Vajillas por Mayoreo México
              </Link>{" "}
              · <Link href="/factory/test-reports/">2023 SGS &amp; ZTS Reports</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="en"
              initialProduct="US & Canada Closeout White Ceramic Plates & Bulk Mugs (Ton / Case)"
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
            <Link href="/stock/ceramic-plates/">Bulk Ceramic Plates</Link>
            <Link href="/stock/ceramic-mug-cup/">Bulk Ceramic Mugs</Link>
            <Link href="/stock/hot-sale-by-ton-carton/">Ton Stocklots</Link>
            <Link href="/es/vajillas-mayoreo-mexico/" lang="es">
              México (Mayoreo)
            </Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/">UK &amp; Europe</Link>
            <Link href="/factory/test-reports/">Test Reports</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact JOZING on WhatsApp"
      >
        <b>WA</b>
        <span>WhatsApp US/CA Quote</span>
      </a>
    </main>
  );
}
