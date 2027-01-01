import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/eu/wholesale-clearance-crockery-uk/";
const pageTitle = "Wholesale Clearance Crockery & White Plates UK/EU | JOZING";
const pageDescription =
  "Clearance white ceramic plates, bowls & mugs by ton or carton from China for UK, EU discount chains, job lot buyers & catering wholesalers.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20a%20UK%20%2F%20European%20B2B%20crockery%20buyer%20(page%20eu%2Fwholesale-clearance-crockery-uk).%20Country%20%2F%20Port%3A%20___%20%2F%20Product%20code%3A%20___%20%2F%20Quantity%3A%20___";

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
    cells: ["White clearance mix", "$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "Job lot buyers & pound/Euro shops"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Large White Ceramic Dinnerware Mixed Stocklot",
    cells: ["White plates & bowls (60–70/ctn)", "$299 · $284 · $269 / ton", "1–14 · 15–27 · ≥28 tons", "UK/EU wholesale container importers"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Pure White Assorted 8\"–16\" Ceramic Plates by Ton",
    cells: ["8–16 inch white plates", "$430 · $418 · $398 / ton", "1–27 · 28–99 · ≥100 tons", "Catering & bulk white plate resale"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "White Hotel Porcelain Crockery Stocklot by Ton",
    cells: ["Hotel plates, bowls & platters", "$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Catering crockery & HORECA trade"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Black Porcelain Restaurant Crockery by Ton",
    cells: ["Assorted black plates & bowls", "$515 · $485 · $455 / ton", "1–14 · 15–27 · ≥28 tons", "Modern UK/EU gastropubs & cafés"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Assorted Mugs, Bowls & Plates by Ton",
    cells: ["Discount mix (60–70/ctn)", "$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "Value chains & outlet wholesalers"],
  },
];

const whitePlateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White Fluted Ceramic Ramekins (9 cm & 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / pc", "≥200 pcs", "Catering, pubs & discount packs"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Cheap White Plain & Divided Ceramic Plates",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc", "≥200 pcs", "Cash-and-carry & budget retail"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Porcelain Plates & Bowls",
    cells: ["20.6 cm · 25.9 cm", "$0.22 · $0.42 / pc", "≥200 pcs", "Catering & restaurant tableware"],
  },
  {
    slug: "white-square-pierced-ceramic-plates-in-two-lattice-designs",
    label: "White Square Pierced Ceramic Plates (19 & 27 cm)",
    cells: ["19 cm · 27 cm square", "$0.32–$0.56 / pc", "≥200 pcs", "Buffet, afternoon tea & retail"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" (23.5 cm) Glossy White Dinner Plates",
    cells: ["23.5 cm round", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000 pcs", "High-volume catering dinner plate"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" (26.9 cm) Porcelain Restaurant Dinner Plates",
    cells: ["26.9 cm", "$0.51 / pc", "≥200 pcs", "Banqueting & hotel wholesalers"],
  },
];

const mugCartonRows: Row[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "300–350 ml Textured Ceramic Coffee Mugs",
    cells: ["300–350 ml", "$0.23 · $0.22 · $0.21 / pc", "200–1,999 · 2,000–9,999 · ≥10,000 pcs", "50–55 pcs / carton"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Ceramic Mugs Sold by Carton",
    cells: ["350–400 ml", "$16.10 · $14.60 · $13.40 · $12.70 / ctn", "6–39 · 40–99 · 100–999 · ≥1,000 cartons", "60 mugs / carton (clearance job lot)"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 ml White Coffee Cup & Saucer Set",
    cells: ["220 ml cup + saucer", "$0.45 · $0.40 · $0.35 / set", "200–999 · 1,000–4,999 · ≥5,000 sets", "Cafés, hotels & catering trade"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "90 ml Porcelain Espresso Cup & Saucer by Ton",
    cells: ["90 ml white porcelain", "$808.80 · $779.40 · $735.30 / ton", "1–27 · 28–99 · ≥100 tons", "European coffee & hospitality trade"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-Piece Nordic Blue Porcelain Dinnerware Set",
    cells: ["4-piece boxed set", "$2.32 / set", "≥200 sets", "Retail clearance & seasonal promos"],
  },
];

const faqs = [
  {
    q: "How can UK and EU discount chains buy clearance crockery and job lots by the ton or carton?",
    a: "Importers and liquidation wholesalers typically pair ton-priced white plate and bowl stocklots (starting from $228/ton at 28+ tons) with 60-piece coffee mug cartons ($12.70–$16.10/carton) and fixed-size white catering plates ($0.17–$0.34/pc). Request dated warehouse photos, net vs. gross weight basis and carton CBM before confirming your container mix.",
  },
  {
    q: "Are JOZING ceramic tableware lots tested to EU 84/500/EEC food-contact limits?",
    a: "JOZING publishes two complete 2023 laboratory reports naming Xiamen Jozing Industrial Co., Ltd.: ZTS report ZTS23090909ZRCR1 (lead & cadmium migration with reference to European Council Directive 84/500/EEC and amendment 2005/31/EC, concluded 'Pass' for the submitted white cup and colored plate samples) and SGS report CANHG2307611901 (ISO 6486-1:2019 porcelain soup plate sample). These are sample-specific reports—not blanket certificates for all clearance stocklots. For UK or EU import compliance, confirm batch-specific food-contact testing requirements with your lab or broker before shipment.",
  },
  {
    q: "What should EU and UK importers check regarding customs tariffs and EU anti-dumping duties?",
    a: "Chinese ceramic and porcelain tableware (commonly classified under CN 6911 10 00 / 6912 00) may be subject to EU anti-dumping duties depending on TARIC classification and company-specific duty status, while UK imports follow the UK Global Tariff and Trade Remedies Authority schedules. Because JOZING's published USD prices exclude destination duties and VAT, always confirm exact landed duty rates with your UK or EU customs broker prior to ordering.",
  },
  {
    q: "Can we combine white catering plates, ton clearance lots and mug cartons in one 20GP or 40HQ container?",
    a: "Yes. Mixed-SKU container loading from our 6,000 m² Chaozhou warehouse is available subject to each item's MOQ and current inventory. Heavy white plates are loaded low to respect container payload limits, with lighter mug cartons stacked safely above.",
  },
  {
    q: "How do I estimate landed cost per piece in GBP or EUR from a ton-priced crockery quote?",
    a: "Confirm whether the quoted ton is 1,000 kg of net ceramic weight or packed gross weight, and ask for the confirmed saleable piece count by diameter. Divide goods cost plus ocean freight, UK/EU customs duty and inland haulage by total saleable pieces to calculate exact landed unit cost.",
  },
  {
    q: "Can our UK or European QA inspector check the actual clearance lot before dispatch?",
    a: "Yes. Buyers are welcome to inspect the confirmed lot at our Chaozhou facility or appoint a third-party QA agency to verify glaze condition, carton strength, sorting ratio and loading count before final balance payment.",
  },
];

function buildRowWa(code: string) {
  const msg = `Hello JOZING, please send current UK / Europe wholesale quote, dated stock photos and packing list for code ${code} (page jozing.com${pagePath}). Country/Port: ___ / Quantity: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function EuUkWholesaleClearancePage() {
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
          { "@type": "ListItem", position: 3, name: "UK & Europe Wholesale Clearance Crockery", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "JOZING Wholesale Clearance Crockery, Cheap White Plates & Mugs for UK & Europe",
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
          <span>China → UK (Felixstowe) · Rotterdam · Hamburg · Le Havre · Gdansk · Valencia · Genoa</span>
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
            <span>CERAMICS · UK &amp; EU B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="European wholesale navigation">
            <Link href={pagePath} aria-current="page">
              UK &amp; Europe (EN)
            </Link>
            <Link href="/de/geschirr-restposten-grosshandel/" lang="de">
              Deutsch (Restposten)
            </Link>
            <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">
              Français (Déstockage)
            </Link>
            <Link href="/es/vajilla-hosteleria-espana/" lang="es-ES">
              Español (España)
            </Link>
            <Link href="/stock/hot-sale-by-ton-carton/">Ton Stocklots</Link>
            <Link href="/factory/test-reports/">EU Test Reports</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Request UK/EU Quote →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>UK &amp; EUROPE · WHOLESALE CLEARANCE CROCKERY &amp; CATERING PLATES</span>
          <h1>Wholesale Clearance Crockery, Cheap White Plates &amp; Stocklots for UK &amp; Europe</h1>
          <p>
            Source clearance ceramic tableware from our 6,000 m² Chaozhou warehouse: assorted white
            ceramic plates and bowls by the ton from <strong>$228/ton at 28+ tons</strong>, white fluted ramekins from{" "}
            <strong>$0.10/pc</strong>, cheap white plates from <strong>$0.17/pc</strong>, and 60-piece 12 oz ceramic mug
            cartons from <strong>$12.70/carton</strong>. Built for UK/EU discount chains, job-lot clearance wholesalers
            and trade catering crockery distributors.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsApp for Current Stock &amp; FOB/CIF Quote
            </a>
            <a href="#ton-lots" className={styles.secondaryButton}>
              View Ton &amp; Carton Price Tables ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Download 2026 Stock PDF
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>From $228 / ton at 28+ tons</strong>
              <span>Assorted white ceramic plates, bowls &amp; dishes (≥28 tons)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $12.70 / carton</strong>
              <span>60 pcs/carton assorted 12 oz coffee mugs (job-lot cartons)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>2023 ZTS EU 84/500/EEC</strong>
              <span>Published sample-specific lab report + batch testing option</span>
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
            alt="Clearance white ceramic plates, bowls and dishes sold by the ton for UK and European wholesale crockery and catering buyers"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Direct factory clearance lots:</strong> Dated lot photos, weight basis and carton packing lists
            confirmed before UK/EU container loading.
          </figcaption>
        </figure>
      </section>

      <div className={styles.section}>
        <div className={styles.disclaimer}>
          <strong>Prefer German or French?</strong> Visit our native European trade hubs:{" "}
          <Link href="/de/geschirr-restposten-grosshandel/" lang="de">
            Deutsch: Geschirr Restposten &amp; Keramik Großhandel (DE/AT/CH)
          </Link>{" "}
          ·{" "}
          <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">
            Français : Déstockage vaisselle &amp; grossiste assiettes (FR/BE/CH)
          </Link>{" "}
          ·{" "}
          <Link href="/es/vajilla-hosteleria-espana/" lang="es-ES">
            Español: Vajilla hostelería y platos al por mayor (España)
          </Link>{" "}
          ·{" "}
          <Link href="/nl/servies-horeca-groothandel/" lang="nl">
            Nederlands: Servies &amp; horeca groothandel (NL/BE)
          </Link>{" "}
          ·{" "}
          <Link href="/ro/farfurii-vesela-horeca-en-gros/" lang="ro">
            Română: Farfurii &amp; veselă HoReCa (RO)
          </Link>{" "}
          ·{" "}
          <Link href="/pt/loica-pratos-restaurante-portugal/" lang="pt-PT">
            Português: Loiça restaurante (Portugal)
          </Link>
          .
        </div>
      </div>

      <section id="ton-lots" className={styles.section}>
        <h2>1. Clearance Crockery &amp; Job-Lot Tableware Sold by the Ton (From $228/ton at 28+ tons)</h2>
        <p>
          Designed for UK job-lot wholesalers, pound/value retail groups, European liquidation buyers (Restposten /
          Partijhandel / Déstockage) and trade hospitality distributors. Confirm net vs. gross weight basis and current
          size mix in writing before ordering.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Stocklot &amp; SKU Code</th>
                <th scope="col">Assortment / Packing</th>
                <th scope="col">Published USD Price / Ton</th>
                <th scope="col">Quantity Tiers</th>
                <th scope="col">Best Fit in UK / EU</th>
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
        <h2>2. Cheap White Dinner Plates, Catering Plates &amp; Ramekins (By Piece)</h2>
        <p>
          Need fixed-diameter white catering plates, banquet plates or ramekins alongside clearance ton lots? Compare
          our highest-turnover ready-stock white plates starting from 200 pieces per design.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Product &amp; SKU Code</th>
                <th scope="col">Diameter / Size</th>
                <th scope="col">Published USD Price</th>
                <th scope="col">MOQ / Tiers</th>
                <th scope="col">UK / EU Channel</th>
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
        <h2>3. Wholesale Ceramic Mugs by Carton, Cup &amp; Saucer Sets &amp; Boxed Sets</h2>
        <p>
          Pair heavy plate pallets with high-margin carton coffee mugs (60 pcs/carton from $12.70/carton), 220 ml white
          coffee cups and saucers, 90 ml porcelain espresso sets by the ton, and 4-piece retail dinnerware sets.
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
          ocean freight to your UK or European port are confirmed in writing on your quotation.
        </p>
      </section>

      <section id="ports" className={styles.section}>
        <h2>4. UK &amp; European Sea Freight Hubs, Food-Contact Reports &amp; Tariff Verification</h2>
        <p>
          We export 20GP and 40HQ containers from our Chaozhou warehouse via South China deep-water ports to major UK
          and continental gateways. Review both food-contact testing scope and destination customs duties before
          confirming your landed cost model.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Region / Market</th>
                <th scope="col">Primary Sea Ports</th>
                <th scope="col">Local Wholesale Demand &amp; Buyers</th>
                <th scope="col">Customs &amp; Compliance Check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>United Kingdom &amp; Ireland</strong>
                </td>
                <td>Felixstowe, Southampton, London Gateway, Dublin</td>
                <td>Wholesale crockery, catering plates, clearance job lots &amp; pound/value chains</td>
                <td>Verify UK Global Tariff (6911.10 / 6912.00) &amp; UK food-contact rules with broker</td>
              </tr>
              <tr>
                <td>
                  <strong>Netherlands &amp; Belgium</strong>
                </td>
                <td>Rotterdam, Antwerp</td>
                <td>
                  <em>Servies groothandel</em>, <em>horeca servies</em>, Benelux discount chains &amp; EU redistribution
                </td>
                <td>Verify EU TARIC anti-dumping duty status &amp; EU 84/500/EEC batch testing needs</td>
              </tr>
              <tr>
                <td>
                  <strong>Germany, Austria &amp; Switzerland</strong>
                </td>
                <td>Hamburg, Bremerhaven, Rotterdam transit</td>
                <td>
                  <em>Geschirr Restposten</em>, <em>Sonderposten</em> &amp; <em>Gastronomie Geschirr</em> (
                  <Link href="/de/geschirr-restposten-grosshandel/" lang="de">
                    DE hub →
                  </Link>
                  )
                </td>
                <td>Confirm TARIC CN 6911/6912 duty, EORI &amp; LFGB/EU 84/500/EEC scope</td>
              </tr>
              <tr>
                <td>
                  <strong>France</strong>
                </td>
                <td>Le Havre, Marseille (Fos-sur-Mer)</td>
                <td>
                  <em>Déstockage vaisselle</em>, <em>grossiste vaisselle</em> &amp; <em>lots d&rsquo;assiettes</em> (
                  <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">
                    FR hub →
                  </Link>
                  )
                </td>
                <td>Confirm EU TARIC duty rate, French Triman/packaging markings &amp; 84/500/EEC test scope</td>
              </tr>
              <tr>
                <td>
                  <strong>Poland, Spain &amp; Italy</strong>
                </td>
                <td>Gdansk/Gdynia, Valencia/Barcelona, Genoa/Trieste</td>
                <td>
                  <em>Porcelana hurtownia</em> (PL), <em>vajilla hostelería</em> (ES), <em>piatti ristorazione</em> (IT)
                </td>
                <td>Importer confirms EU TARIC duty, local VAT &amp; national food-contact declaration</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Shortlist Clearance &amp; Catering SKUs</h3>
            <p>
              Send the product codes, target tonnage or carton quantities and your destination port (Felixstowe,
              Rotterdam, Hamburg, Le Havre, Gdansk, Valencia or Genoa).
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Review 2023 ZTS EU 84/500/EEC &amp; SGS Reports</h3>
            <p>
              Download our original{" "}
              <Link href="/factory/test-reports/">
                ZTS EU 84/500/EEC report (ZTS23090909ZRCR1) and SGS ISO 6486-1 report (CANHG2307611901)
              </Link>
              . Both are sample-specific 2023 reports; confirm whether your batch requires fresh testing.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Confirm TARIC / UK Duty &amp; Lot Photos</h3>
            <p>
              Check exact UK Global Tariff or EU TARIC CN 6911/6912 duty rates with your broker while we provide dated
              Chaozhou warehouse photos and net/gross weight packing lists.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Pre-Shipment QA &amp; Container Loading</h3>
            <p>
              Arrange third-party inspection if required, approve your written FOB or CIF quote, and load heavy white
              plates below lighter mug cartons for safe arrival.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Frequently Asked Questions for UK &amp; European Buyers</h2>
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
            <h2>Request Current Stock Photos, Packing List &amp; UK/EU Quote</h2>
            <p>
              Share your destination port, product codes and required tonnage or carton counts. Our export team replies
              with real stock availability, carton CBM and container loading options.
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
              Related resources:{" "}
              <Link href="/factory/test-reports/">2023 ZTS EU 84/500/EEC &amp; SGS reports</Link> ·{" "}
              <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">Ton-to-piece calculator</Link> ·{" "}
              <Link href="/guides/ceramic-container-loading-guide/">20GP/40HQ loading guide</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="en"
              initialProduct="UK & Europe Clearance Ceramic Tableware & White Plates (Ton / Carton)"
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
            <Link href="/de/geschirr-restposten-grosshandel/" lang="de">
              Deutsch (Restposten)
            </Link>
            <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">
              Français (Déstockage)
            </Link>
            <Link href="/stock/hot-sale-by-ton-carton/">Ton Stocklots</Link>
            <Link href="/stock/ceramic-plates/">Ceramic Plates</Link>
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
        <span>WhatsApp UK/EU Quote</span>
      </a>
    </main>
  );
}
