import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/my/wholesale-ceramic-tableware-malaysia/";
const pageTitle = "Pinggan Mangkuk, Ceramic Plates & Mugs Malaysia | JOZING";
const pageDescription =
  "Direct China ceramic plates ($0.17–$0.51), coffee mugs ($12.70/ctn), pinggan seramik & ton stocklots ($228/t) to Port Klang, Penang & Johor with Form E.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20a%20wholesale%20buyer%20in%20Malaysia%20(page%20my%2Fwholesale-ceramic-tableware-malaysia).%20City%2FPort%20(Port%20Klang%20%2F%20Penang%20%2F%20Johor%20%2F%20Guangzhou%20CBM)%3A%20___%20%2F%20SKU%3A%20___%20%2F%20Qty%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "en-MY": pagePath,
      "ms-MY": pagePath,
      en: "/sea/wholesale-ceramic-tableware/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "en_MY",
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
    label: "White Fluted Ceramic Ramekins & Sauce Dishes (9 / 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / pc", "≥200 pcs", "Kopitiams, hotels, bakeries & F&B chains"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "White Plain & Divided Ceramic Plates (Pinggan Seramik 16.5 / 20 cm)",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc", "≥200 pcs", "Kedai RM2 / eco-value shops & canteens"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Hotel Porcelain Plates & Bowls (8.1\" / 10.2\")",
    cells: ["20.6 cm · 25.9 cm", "$0.22 · $0.42 / pc", "≥200 pcs", "KL, Penang, Langkawi & JB hotels"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" (23.5 cm) Glossy White Ceramic Dinner Plates",
    cells: ["23.5 cm round", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000", "Core Malaysian restaurant & catering plate"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" (26.9 cm) Porcelain Hotel Dinner Plates (5 Designs)",
    cells: ["26.9 cm", "$0.51 / pc", "≥200 pcs", "Banquets, Chinese restaurants & resorts"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "7.5\" White Porcelain Noodle, Rice & Pasta Bowls",
    cells: ["19 cm · 0.53 kg", "$0.39 · $0.37 · $0.36 / pc", "200–499 · 500–999 · ≥1,000", "Cafés, noodle bars & hotel buffets"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-Piece Nordic Blue Set Pinggan Mangkuk (Boxed)",
    cells: ["4-piece retail box", "$2.32 / set", "≥200 sets", "Department stores, Raya/wedding gifts & retail"],
  },
];

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Ceramic Coffee Mugs (60 Pcs / Master Carton)",
    cells: ["350–400 ml (60/ctn)", "$16.10 · $14.60 · $13.40 · $12.70 / ctn", "6–39 · 40–99 · 100–999 · ≥1,000 ctns", "From ~$0.21/mug · wholesale & RM2–RM5 chains"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "Classic White 12 oz Ceramic Coffee Mugs (350–400 mL)",
    cells: ["350–400 ml white", "$0.24 · $0.22 · $0.21 / pc", "1,000–2,999 · 3,000–9,999 · ≥10,000", "Office pantries, cafés & wholesale resale"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "450 mL Bohemian Ceramic Coffee Mugs (5 Geometric Designs)",
    cells: ["450 ml (15.2 oz)", "$0.45 · $0.42 · $0.39 / pc", "200–999 · 1,000–4,899 · ≥4,900", "Boutique cafés, homeware & online wholesalers"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 mL White Kopitiam & Hotel Coffee Cup + Saucer Set",
    cells: ["220 ml cup + saucer", "$0.45 · $0.40 · $0.35 / set", "200–999 · 1,000–4,999 · ≥5,000", "Hotels, kopitiams & restaurant chains"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Cute 3D Novelty Ceramic Mugs (54 Pcs / Carton)",
    cells: ["54 pcs/ctn (0.07 CBM)", "$0.42 · $0.38 · $0.33 / pc", "1,000–9,999 · 10,000–29,999 · ≥30,000", "Corporate door gifts & festive retail"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "450 mL Black Zodiac Ceramic Mug in Individual Gift Box",
    cells: ["450 ml gift-boxed", "$0.52 · $0.51 · $0.49 / pc", "200–499 · 500–999 · ≥1,000", "Corporate gifts & ready-to-sell gift boxes"],
  },
];

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Mixed White Ceramic Plates, Bowls & Dishes by Ton",
    cells: ["Assorted white clearance mix", "$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "Value chains, GM Klang & regional wholesalers"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Pure White Assorted 8\"–16\" Ceramic Plates by Ton",
    cells: ["Est. 1,000–1,100 pcs/ton", "$430 · $418 · $398 / ton", "1–27 · 28–99 · ≥100 tons", "Catering & bulk white plate distributors"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "White Hotel Porcelain Tableware Stocklot by Ton",
    cells: ["Hotel plates, bowls & trays", "$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Malaysian HORECA & banquet suppliers"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Ceramic Mix (Mugs, Bowls & Plates) by Ton",
    cells: ["60–70 pcs / carton", "$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "Peninsular, Sabah & Sarawak discount retail"],
  },
];

const faqs = [
  {
    q: "Does China-to-Malaysia ceramic tableware qualify for 0% duty under ACFTA (Form E) or RCEP?",
    a: "Most standard porcelain tableware (HS 6911.10) and ceramic/stoneware tableware (HS 6912.00) tariff lines qualify for 0% preferential import duty between China and Malaysia under ACFTA (Form E) or RCEP, subject to rules of origin and exact 8–10 digit Malaysian Customs classification. Confirm Form E vs. RCEP eligibility and applicable Malaysian SST with your licensed forwarding agent before booking. Published JOZING USD prices are origin goods prices excluding freight and local taxes.",
  },
  {
    q: "Can smaller Malaysian buyers ship via a Guangzhou or Yiwu sea-cargo forwarder instead of a full container?",
    a: "Yes. Because our 6,000 m² warehouse is in Chaozhou, Guangdong—right beside Guangzhou and Shenzhen—you can order from 200 pcs per plate SKU, 6 master cartons of 60 coffee mugs, or 1+ metric ton and have us deliver export cartons to your nominated China-to-Malaysia CBM forwarder (for Kuala Lumpur, Klang, Penang, Johor Bahru, Kuching or Kota Kinabalu), or load a mixed 20GP/40HQ container direct to Port Klang, Penang or Pasir Gudang.",
  },
  {
    q: "Are JOZING ready-stock coffee mugs sublimation-coated for heat-press printing in Malaysia?",
    a: "No. Ready-stock mugs listed on this page do NOT have a polymer sublimation coating. If you are a corporate gift agency or café brand in Malaysia looking for custom logo mugs, we manufacture OEM/ODM ceramic mugs with permanent kiln-fired decals (dishwasher-safe).",
  },
  {
    q: "What food-contact test reports does JOZING provide for Malaysian hotel and retail importers?",
    a: "JOZING publishes two unmodified 2023 lab reports naming Xiamen Jozing Industrial Co., Ltd.: SGS CANHG2307611901 (ISO 6486-1 porcelain soup plate sample) and ZTS ZTS23090909ZRCR1 (EU 84/500/EEC white cup and color plate samples). These reports apply strictly to the tested 2023 samples; confirm any buyer-specific or batch testing prior to shipment.",
  },
];

function buildRowWa(code: string) {
  const msg = `Hello JOZING, please send Malaysia wholesale quote, dated stock photos and carton CBM for SKU ${code} (page jozing.com${pagePath}). Port/Forwarder: ___ / Qty: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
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
                  <a href={buildRowWa(p.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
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

export default function MalaysiaWholesaleTablewarePage() {
  const hero = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...plateRows, ...mugRows, ...tonRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: pageTitle,
      description: pageDescription,
      url: `https://www.jozing.com${pagePath}`,
      inLanguage: "en-MY",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Southeast Asia Wholesale", item: "https://www.jozing.com/sea/wholesale-ceramic-tableware/" },
        { "@type": "ListItem", position: 3, name: "Malaysia Ceramic Tableware & Mugs", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Wholesale Pinggan Mangkuk, Ceramic Plates & Coffee Mugs Supplier for Malaysia — JOZING",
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
    <main lang="en-MY" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>6,000 m² Chaozhou Warehouse (Guangdong) → Port Klang · Penang · Johor Bahru · Kuching · Kota Kinabalu · Guangzhou CBM</span>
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
            <span>CERAMICS · MALAYSIA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Malaysia and ASEAN navigation">
            <Link href={pagePath} aria-current="page">
              Malaysia (MY)
            </Link>
            <Link href="/ph/wholesale-ceramic-plates-dinnerware-philippines/">Philippines (PH)</Link>
            <Link href="/sea/wholesale-ceramic-tableware/">ASEAN Hub</Link>
            <Link href="/stock/ceramic-plates/">All Plates</Link>
            <Link href="/stock/ceramic-mug-cup/">All Mugs</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Get MY Quote ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>MALAYSIA B2B · PINGGAN MANGKUK, CERAMIC PLATES &amp; COFFEE MUG SUPPLIER (ACFTA FORM E)</span>
          <h1>Wholesale Ceramic Plates, Pinggan Mangkuk &amp; Coffee Mugs Supplier for Malaysia</h1>
          <p className={styles.badges}>
            White plates from $0.17/pc (MOQ 200) · 60-mug cartons from $12.70 (≥1,000 ctns) · Ton stocklots from $228/t (≥28 t)
          </p>
          <p>
            Source <strong>ceramic plates</strong>, <strong>pinggan seramik</strong>,{" "}
            <strong>set pinggan mangkuk</strong>, <strong>hotel porcelain</strong> and{" "}
            <strong>wholesale coffee mugs</strong> direct from our 6,000 m² Chaozhou warehouse in Guangdong—supporting
            fast southern-China dispatch to <strong>Port Klang, Penang, Pasir Gudang (Johor), Kuching &amp; Kota Kinabalu</strong>{" "}
            or local delivery to your <strong>Guangzhou/Yiwu China-to-Malaysia sea-cargo forwarder</strong>. Built for
            GM Klang wholesalers, value-chain stores, kopitiams, hotels, catering suppliers and corporate gift agencies.
          </p>
          <p className={styles.heroCaption}>
            <span lang="ms">
              <strong>Bahasa Melayu B2B:</strong> Pembekal borong <em>pinggan mangkuk seramik</em>, pinggan putih hotel,
              cawan kopi dan stok seramik secara tan terus dari kilang Chaozhou ke Pelabuhan Klang, Pulau Pinang &amp; Johor.
            </span>
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsApp for Dated Photos &amp; MY Quote ↗
            </a>
            <a href="#my-plates" className={styles.secondaryButton}>
              Plates &amp; Sets ↓
            </a>
            <a href="#my-mugs" className={styles.secondaryButton}>
              Coffee Mugs Supplier ↓
            </a>
            <a href="#my-ton-lots" className={styles.secondaryButton}>
              Ton Stocklots ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              2026 PDF Catalog
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>From $0.17 – $0.51 / pc</strong>
              <span>Pinggan seramik &amp; hotel white plates (MOQ 200)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $12.70 / 60-pc ctn</strong>
              <span>12 oz coffee mug cases + OEM kiln-fired logos</span>
            </div>
            <div className={styles.trustItem}>
              <strong>From $228 / ton (≥28 t)</strong>
              <span>Clearance stocklots for discount &amp; Klang trade</span>
            </div>
            <div className={styles.trustItem}>
              <strong>ACFTA Form E / RCEP</strong>
              <span>Verify 0% preferential duty with your MY broker</span>
            </div>
          </div>
        </div>
        <figure className={styles.heroMedia}>
          <Image
            src={hero.image}
            alt="Wholesale ceramic plates, pinggan mangkuk and bulk coffee mugs supplied from China to Port Klang and Penang Malaysia — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Fast Guangdong-to-Malaysia transit:</strong> Dated warehouse photos, carton CBM and net/gross weight
            packing list ready for Port Klang/Penang FCL or Guangzhou LCL forwarders.
          </figcaption>
        </figure>
      </section>

      <section id="my-plates" className={styles.section}>
        <h2>1. Wholesale Ceramic Plates, Pinggan Seramik &amp; Set Pinggan Mangkuk (MOQ 200 Pcs)</h2>
        <p>
          Uniform white porcelain plates, deep bowls and boxed 4-piece dinnerware sets built for Malaysian hotels,
          banquet caterers, kopitiams, restaurants and retail distributors. See also{" "}
          <Link href="/stock/ceramic-plates/">all wholesale plates</Link> and{" "}
          <Link href="/stock/ceramic-bowl/">porcelain bowls →</Link>
        </p>
        <Table
          label="Wholesale ceramic plates and dinnerware sets for Malaysia"
          headers={["Product (Code)", "Size / Format", "Published USD Price", "MOQ / Tiers", "Malaysia Channel Fit"]}
          rows={plateRows}
        />
      </section>

      <section id="my-mugs" className={styles.section}>
        <h2>2. Ceramic &amp; Coffee Mug Supplier Malaysia — 60-Pc Cartons, Gift Boxes &amp; OEM Logos</h2>
        <p>
          Supply your corporate gift company, café chain or retail store with 60-piece 12 oz mug cartons, 450 mL
          Bohemian geometric mugs and gift-box zodiac mugs. <em>Note: ready-stock mugs are not sublimation-coated; custom logo branding uses OEM kiln-fired decals.</em>{" "}
          Explore <Link href="/oem-odm/custom-ceramic-mugs/">OEM custom ceramic mugs →</Link>
        </p>
        <Table
          label="Wholesale ceramic coffee mugs for Malaysia"
          headers={["Mug (Code)", "Capacity / Carton", "Published USD Price", "MOQ / Tiers", "Wholesale Fit"]}
          rows={mugRows}
        />
      </section>

      <section id="my-ton-lots" className={styles.section}>
        <h2>3. Clearance Ceramic Tableware Stocklots by the Ton (From $228/Ton at 28+ Tons)</h2>
        <p>
          Maximum value per ringgit for Klang Valley, Penang, Johor Bahru, Sabah and Sarawak value stores and wholesale
          bodegas. Estimate per-piece cost before booking space with our{" "}
          <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">ton-to-piece calculator →</Link>
        </p>
        <p className={styles.disclaimer}>
          Published USD origin catalog reference prices (excluding sea freight, CBM consolidation fees, Form E/RCEP
          documentation fees and Malaysian SST). Confirm live stock, CBM and customs classification (HS 6911.10 /
          6912.00) with your broker before order confirmation.
        </p>
        <Table
          label="Ceramic stocklots by the ton for Malaysia"
          headers={["Stocklot (Code)", "Assortment / Count", "Published USD / Ton", "Tonnage Tiers", "Malaysia Fit"]}
          rows={tonRows}
        />
      </section>

      <section id="my-shipping" className={styles.section}>
        <h2>4. Shipping from Chaozhou to Malaysia — Port Klang, Penang &amp; Guangzhou CBM (4 Steps)</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Choose Port FCL or Guangzhou CBM</h3>
            <p>
              Start from 200 pcs/SKU or 6 mug cartons delivered to your Guangzhou/Yiwu China-to-Malaysia sea-cargo
              forwarder, or book a mixed 20GP/40HQ container direct to Port Klang, Penang or Pasir Gudang.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Review Dated Stock Photos &amp; CBM</h3>
            <p>
              Confirm dated warehouse photos, carton dimensions (CBM) and net/gross weight packing lists so your MY
              forwarder can quote an exact landed MYR rate.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Confirm ACFTA Form E / RCEP &amp; Lab Scope</h3>
            <p>
              Verify 0% preferential duty under Form E or RCEP for HS 6911.10/6912.00 with your customs broker, and
              review our <Link href="/factory/test-reports/">2023 SGS &amp; ZTS sample test reports</Link>.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Reinforced Export Packing &amp; Loading</h3>
            <p>
              Heavy white plates load on the lower tier with 60-mug cartons above for optimal 20GP/40HQ weight and CBM
              balance. See our <Link href="/guides/ceramic-container-loading-guide/">container loading guide →</Link>
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Frequently Asked Questions — Malaysia Wholesale Ceramic Importers</h2>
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
            <span className={styles.eyebrow}>DIRECT CHINA FACTORY QUOTE · MALAYSIA B2B</span>
            <h2>Request Dated Stock Photos, Carton CBM &amp; Port Klang / Penang Quotation</h2>
            <p>
              Share your target SKU codes, volume (LCL cartons, metric tons, 20GP or 40HQ), destination (Klang / Penang
              / Johor / East Malaysia / Guangzhou forwarder) and Form E requirement.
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
              <Link href="/sea/wholesale-ceramic-tableware/">ASEAN Wholesale Hub</Link> ·{" "}
              <Link href="/ph/wholesale-ceramic-plates-dinnerware-philippines/">Philippines Plates &amp; Hotelware</Link> ·{" "}
              <Link href="/id/grosir-piring-keramik-hotel/">Indonesia (ID)</Link> ·{" "}
              <Link href="/factory/test-reports/">2023 SGS &amp; ZTS Reports</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="en" initialProduct="Malaysia wholesale ceramic plates, pinggan mangkuk & coffee mugs" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <nav className={styles.footerLinks} aria-label="Footer links">
            <Link href="/">Home</Link>
            <Link href="/sea/wholesale-ceramic-tableware/">ASEAN Hub</Link>
            <Link href="/ph/wholesale-ceramic-plates-dinnerware-philippines/">Philippines</Link>
            <Link href="/au/wholesale-crockery-australia/">Australia</Link>
            <Link href="/in/wholesale-crockery-ceramic-plates-india/">India</Link>
            <Link href="/factory/test-reports/">Lab Reports</Link>
          </nav>
        </div>
      </footer>

      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact JOZING on WhatsApp for Malaysia wholesale"
      >
        <b>WA</b>
        <span>WhatsApp MY B2B</span>
      </a>
    </main>
  );
}
