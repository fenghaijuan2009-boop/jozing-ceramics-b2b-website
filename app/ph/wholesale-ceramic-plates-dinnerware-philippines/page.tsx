import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ph/wholesale-ceramic-plates-dinnerware-philippines/";
const pageTitle = "Ceramic Plates, Hotelware & Dinnerware Philippines | JOZING";
const pageDescription =
  "Wholesale ceramic plates ($0.17–$0.51), porcelain dinnerware sets, hotel cups & saucers & Divisoria ton lots ($228/t) from China to Manila, Cebu & Davao.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20a%20buyer%20%2F%20importer%20in%20the%20Philippines%20(page%20ph%2Fwholesale-ceramic-plates-dinnerware-philippines).%20City%2FPort%3A%20___%20%2F%20SKU%3A%20___%20%2F%20Qty%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "en-PH": pagePath,
      en: "/sea/wholesale-ceramic-tableware/",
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

const plateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White Fluted Ceramic Ramekins & Sauce Bowls (9 & 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / pc", "≥200 pcs", "Catering, samgyupsal & restaurants"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Cheap White Ceramic Plates — Plain & Divided (16.5 & 20 cm)",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc", "≥200 pcs", "Divisoria wholesale, canteens & fast-casual"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Hotelware Porcelain Plates & Bowls",
    cells: ["20.6 cm · 25.9 cm", "$0.22 · $0.42 / pc", "≥200 pcs", "Resorts, hotels & catering rentals"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" Glossy White Ceramic Dinner Plates (23.5 cm)",
    cells: ["23.5 cm round", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000", "Core restaurant & event dinner plate"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" Commercial Porcelain Dinner Plates (5 Hotel Designs)",
    cells: ["26.9 cm", "$0.51 / pc", "≥200 pcs", "Manila, Cebu & Boracay hotels/banquets"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "7.5\" White Porcelain Pasta & Rice Bowl with Banded Rim",
    cells: ["19 cm · 0.53 kg", "$0.39 · $0.37 · $0.36 / pc", "200–499 · 500–999 · ≥1,000", "Cafés, pasta, rice bowls & catering"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "White Porcelain Curved Rectangular Buffet Platters",
    cells: ["31 · 37 · 47 cm", "$0.40 · $0.54 · $1.26 / pc", "≥200 pcs / size", "Hotel buffets, fiesta & banquet platters"],
  },
];

const cupSetRows: Row[] = [
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 mL White Hotel Coffee Cup & Saucer Set",
    cells: ["220 ml cup + saucer", "$0.45 · $0.40 · $0.35 / set", "200–999 · 1,000–4,999 · ≥5,000", "Hotel breakfast, cafés & catering"],
  },
  {
    slug: "250ml-white-ceramic-coffee-cup-and-saucer-set-in-three-styles",
    label: "250 mL White Ceramic Cup & Saucer Set (3 Styles)",
    cells: ["250 ml cup + saucer", "$0.45 / set", "≥200 sets", "Metro Manila & Cebu coffee shops"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "90 mL White Porcelain Espresso Cup & Saucer (By Ton)",
    cells: ["90 ml porcelain", "$808.80 · $779.40 · $735.30 / ton", "1–27 · 28–99 · ≥100 tons", "Coffee distributors & hotel chains"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "Vintage Embossed White 2-Plate Set (8\" + 10\") for Events",
    cells: ["2 plates / set", "$0.90 · $0.80 · $0.70 / set", "200–999 · 1,000–4,999 · ≥5,000", "Wedding stylists & event caterers"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-Piece Nordic Blue Porcelain Dinnerware Plate Set (Boxed)",
    cells: ["4-piece retail box", "$2.32 / set", "≥200 sets", "Department stores, homeware & gifting"],
  },
];

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Divisoria & Discount-Store Mixed White Ceramic Stocklot by Ton",
    cells: ["Assorted white plates/bowls", "$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "Divisoria, Baclaran & regional bodegas"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Pure White Assorted 8\"–16\" Ceramic Plates by Ton",
    cells: ["Est. 1,000–1,100 pcs/ton", "$430 · $418 · $398 / ton", "1–27 · 28–99 · ≥100 tons", "Cheap ceramic plates & banquet supply"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "White Hotelware Porcelain Dinnerware by Ton",
    cells: ["Commercial plates, bowls & trays", "$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Philippine hotel & restaurant dealers"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Ceramic Mix (Mugs, Bowls & Plates) by Ton",
    cells: ["60–70 pcs / carton", "$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "Provincial wholesalers & value retail"],
  },
];

const faqs = [
  {
    q: "How can Philippine buyers import wholesale ceramic plates and dinnerware direct from China?",
    a: "Send us your shortlisted SKU codes, estimated volume (from 200 pcs per plate size, 6+ cartons of mugs, or 1+ metric tons) and preferred shipping route—either full 20GP/40HQ container to Manila (MICP/South Harbor), Cebu, Subic or Davao, OR local delivery to your trusted China-to-Manila CBM sea-cargo forwarder in Guangzhou or Yiwu. Because Chaozhou is in Guangdong (near Guangzhou/Shenzhen), transit times to the Philippines are among the shortest in Asia.",
  },
  {
    q: "Can smaller Divisoria, Cebu or Davao wholesalers ship via China-to-Manila CBM forwarders instead of a full container?",
    a: "Yes. Many Philippine resellers, caterers and provincial wholesalers start with 200–1,000 pieces per design or 6–40 cartons and instruct us to deliver packed cartons to their nominated Guangzhou or Yiwu sea-cargo forwarder warehouse for consolidated CBM shipping to Manila or Cebu. Local trucking from Chaozhou to Guangzhou/Yiwu is quoted transparently based on carton volume.",
  },
  {
    q: "Does China-to-Philippines ceramic tableware qualify for ASEAN-China FTA (ACFTA Form E)?",
    a: "Porcelain dinnerware is typically classified under HS 6911.10 and stoneware/ceramic tableware under HS 6912.00. Because China and the Philippines are parties to ACFTA, importers bringing full containers through the Bureau of Customs (BOC) should verify current tariff rates, VAT and Form E Certificate of Origin eligibility with their licensed Philippine customs broker before booking. Published JOZING USD prices are origin goods prices excluding freight, customs duty and VAT.",
  },
  {
    q: "Do you also supply wholesale ceramic mugs and corporate giveaway mugs for the Philippines?",
    a: "Yes—visit our dedicated Philippines ceramic mug page (/ph/wholesale-ceramic-mugs-supplier-philippines/) for 60-piece 12 oz mug cartons ($12.70 at 1,000+ ctns), 450 mL Bohemian mugs, 3D gift mugs and OEM kiln-fired corporate logo mugs. Ready-stock mugs are not sublimation-coated.",
  },
  {
    q: "What food-contact laboratory test reports does JOZING provide?",
    a: "JOZING publishes two unmodified 2023 lab reports naming Xiamen Jozing Industrial Co., Ltd.: SGS CANHG2307611901 (ISO 6486-1 porcelain soup plate sample) and ZTS ZTS23090909ZRCR1 (EU 84/500/EEC white cup and color plate samples). These reports cover the specific 2023 tested samples only; confirm any buyer-specific or batch laboratory testing requirements prior to loading.",
  },
];

function buildRowWa(code: string) {
  const msg = `Hello JOZING, please send Philippines wholesale quote, dated photos and carton CBM for SKU ${code} (page jozing.com${pagePath}). City/Forwarder or Port: ___ / Qty: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function PhilippinesCeramicPlatesPage() {
  const plateItems = plateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const cupItems = cupSetRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...plateItems, ...cupItems, ...tonItems];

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
          { "@type": "ListItem", position: 2, name: "Southeast Asia Wholesale", item: "https://www.jozing.com/sea/wholesale-ceramic-tableware/" },
          { "@type": "ListItem", position: 3, name: "Philippines Ceramic Plates & Hotelware", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Wholesale ceramic plates, porcelain dinnerware sets, hotelware cups & saucers for the Philippines — JOZING",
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
    <main className={styles.page} lang="en-PH">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Chaozhou Warehouse (Guangdong, China) → Manila (MICP / Divisoria) · Cebu · Davao · Subic · Guangzhou CBM Forwarders</span>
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
            <span>CERAMICS · PHILIPPINES B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Philippines wholesale ceramic navigation">
            <Link href={pagePath} aria-current="page">
              PH Plates &amp; Hotelware
            </Link>
            <Link href="/ph/wholesale-ceramic-mugs-supplier-philippines/">
              PH Ceramic Mugs
            </Link>
            <Link href="/sea/wholesale-ceramic-tableware/">ASEAN Hub</Link>
            <Link href="/stock/ceramic-plates/">All Plates</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Get PH Quote →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>PHILIPPINES B2B · CERAMIC PLATES, HOTELWARE, DINNERWARE SETS &amp; DIVISORIA STOCK</span>
          <h1>Wholesale Ceramic Plates, Porcelain Dinnerware &amp; Hotelware Direct from China to the Philippines</h1>
          <p>
            Skip extra trading layers and buy <strong>ceramic plates</strong>, <strong>porcelain dinnerware sets</strong>,{" "}
            <strong>white hotelware cups &amp; saucers</strong> and <strong>cheap ceramic plates</strong> (<em>pinggan / plato wholesale</em>)
            direct from our 6,000 m² Chaozhou warehouse in Guangdong—just a short sea transit from Manila and Cebu. Order
            uniform white restaurant plates from <strong>$0.17–$0.51/pc</strong> (MOQ 200 pcs), boxed 4-piece dinnerware
            sets at <strong>$2.32/set</strong>, or clearance ton stocklots from <strong>$228/ton (≥28 tons)</strong> via
            full container or your Guangzhou/Yiwu CBM sea-cargo forwarder.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsApp for Dated Stock Photos &amp; PH Quote
            </a>
            <a href="#ph-plates" className={styles.secondaryButton}>
              View Plates, Hotelware &amp; Ton Prices ↓
            </a>
            <Link href="/ph/wholesale-ceramic-mugs-supplier-philippines/" className={styles.textLink}>
              Looking for Bulk Ceramic Mugs PH? →
            </Link>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>From $0.17 – $0.51 / pc</strong>
              <span>White ceramic dinner plates &amp; hotelware (MOQ 200)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $0.35 / cup &amp; saucer</strong>
              <span>Hotel &amp; café porcelain cup-and-saucer sets</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $228 / ton (≥28 t)</strong>
              <span>Divisoria &amp; discount-chain white stocklots</span>
            </div>
            <div className={styles.trustItem}>
              <strong>FCL or Guangzhou CBM</strong>
              <span>{company.legalName} (exp. 2003; reg. 2017)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={plateItems[3].product.image}
            alt="Wholesale white ceramic dinner plates, hotelware and porcelain dinnerware exported from China to Manila and Cebu Philippines — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Fast southern China dispatch to PH:</strong> Dated warehouse photos, carton CBM and net/gross weight
            packing list ready for Manila, Cebu, Davao FCL or Guangzhou LCL forwarders.
          </figcaption>
        </figure>
      </section>

      <section id="ph-plates" className={styles.section}>
        <h2>1. White Ceramic Dinner Plates, Catering Platters &amp; Restaurant Plates (MOQ 200 Pcs)</h2>
        <p>
          Designed for Philippine hotels, resorts (Boracay, Palawan, Cebu, Tagaytay), event caterers, restaurant groups
          and wholesale kitchenware dealers needing uniform diameters and durable rims. Opening or restocking a venue?
          Use our free{" "}
          <Link href="/blog/how-many-plates-does-a-restaurant-need/">
            restaurant plate count &amp; 4-item opening mix calculator →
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
                <th scope="col">Best Fit in PH</th>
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

      <section id="ph-hotelware" className={styles.section}>
        <h2>2. Hotelware Cups &amp; Saucers, Wedding Plate Sets &amp; Boxed Dinnerware Sets</h2>
        <p>
          Complete hotel coffee service, embossed banquet charger/dinner plate sets and retail-ready 4-piece porcelain
          dinnerware sets. Need bulk 12 oz mugs, Bohemian mugs or corporate giveaway mugs? View our{" "}
          <Link href="/ph/wholesale-ceramic-mugs-supplier-philippines/">Philippines Ceramic Mug Supplier page →</Link>
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Product &amp; SKU Code</th>
                <th scope="col">Set / Capacity</th>
                <th scope="col">Published USD Price</th>
                <th scope="col">MOQ / Tiers</th>
                <th scope="col">PH Channel</th>
                <th scope="col">Quote</th>
              </tr>
            </thead>
            <tbody>
              {cupItems.map((item) => (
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

      <section id="ph-ton-lots" className={styles.section}>
        <h2>3. Divisoria &amp; Bodega Cheap Ceramic Plates Sold by the Ton (From $228/Ton at 28+ Tons)</h2>
        <p>
          Built for Divisoria, Tutuban, Baclaran, Cebu Carbon and Davao bodega wholesalers competing on lowest unit cost.
          Estimate landed cost per piece before shipping with our{" "}
          <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">interactive ton-to-piece calculator →</Link>
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Stocklot &amp; SKU Code</th>
                <th scope="col">Assortment / Count</th>
                <th scope="col">Published USD / Ton</th>
                <th scope="col">Tonnage Tiers</th>
                <th scope="col">Wholesale Channel</th>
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
          <strong>Philippines import &amp; BOC notice:</strong> All USD prices above are published origin catalog tiers
          (excluding sea freight, CBM consolidation fees, BOC duties, VAT and local trucking). Confirm live stock, CBM,
          HS 6911.10/6912.00 tariff and ACFTA Form E eligibility with your Philippine customs broker or forwarder.
        </p>
      </section>

      <section id="ph-shipping" className={styles.section}>
        <h2>4. Shipping Ceramic Plates from Chaozhou to Manila, Cebu &amp; Davao (4 Steps)</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Pick FCL Container or CBM Forwarder</h3>
            <p>
              Order from 200 pcs/SKU or 6 cartons via your Guangzhou/Yiwu China-to-Manila sea-cargo forwarder, or book a
              mixed 20GP/40HQ container direct to Manila (MICP/South Harbor), Cebu, Subic or Davao.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Verify Dated Warehouse Photos &amp; CBM</h3>
            <p>
              We confirm live Chaozhou inventory photos, exact carton dimensions (CBM) and net/gross weight so your PH
              forwarder can give you an accurate door-to-door peso rate.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Confirm BOC Docs, Form E &amp; Lab Scope</h3>
            <p>
              Check HS 6911.10 / 6912.00 and ACFTA Form E requirements with your customs broker, and review our{" "}
              <Link href="/factory/test-reports/">2023 SGS &amp; ZTS sample test reports</Link>.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Reinforced Packing &amp; Dispatch</h3>
            <p>
              Export cartons are packed for sea transit with optional pre-shipment inspection in Chaozhou. See our{" "}
              <Link href="/guides/chaozhou-ceramic-container-ton-benchmark-2026/">2026 container loading guide →</Link>
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Frequently Asked Questions — Philippine Ceramic Tableware Buyers</h2>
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
            <span className={styles.eyebrow}>DIRECT FACTORY QUOTE · CHAOZHOU TO MANILA, CEBU &amp; DAVAO</span>
            <h2>Get Dated Stock Photos, Carton CBM &amp; FOB/CIF Philippines Quotation</h2>
            <p>
              Tell us your city (Metro Manila, Cebu, Davao, Iloilo, CDO), whether you use a Guangzhou CBM forwarder or
              full container, plus target SKU codes and quantities.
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
              <Link href="/ph/wholesale-ceramic-mugs-supplier-philippines/">PH Ceramic Mugs Supplier</Link> ·{" "}
              <Link href="/sea/wholesale-ceramic-tableware/">Southeast Asia Hub</Link> ·{" "}
              <Link href="/stock/ceramic-plates/">All Wholesale Plates</Link> ·{" "}
              <Link href="/factory/test-reports/">2023 SGS &amp; ZTS Reports</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="en" initialProduct="Wholesale ceramic plates, hotelware & dinnerware (Philippines)" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Home</Link>
            <Link href="/ph/wholesale-ceramic-mugs-supplier-philippines/">PH Ceramic Mugs</Link>
            <Link href="/sea/wholesale-ceramic-tableware/">ASEAN Hub</Link>
            <Link href="/in/wholesale-crockery-ceramic-plates-india/">India</Link>
            <Link href="/au/wholesale-crockery-australia/">Australia</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact JOZING on WhatsApp for Philippines wholesale"
      >
        <b>WA</b>
        <span>WhatsApp PH B2B</span>
      </a>
    </main>
  );
}
