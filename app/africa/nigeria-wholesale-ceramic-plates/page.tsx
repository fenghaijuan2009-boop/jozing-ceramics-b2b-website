import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/africa/nigeria-wholesale-ceramic-plates/";
const pageTitle = "Wholesale Ceramic Plates Nigeria & Ghana | JOZING";
const pageDescription =
  "Import ceramic plates, dinner sets, bulk coffee mugs & ton stocklots from China to Lagos (Apapa/Tin Can), Onitsha & Tema Ghana. HS 6911/6912 & SONCAP.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20importing%20ceramic%20plates%20and%20crockery%20to%20Nigeria%20(page%20africa%2Fnigeria-wholesale-ceramic-plates).%20City%20%2F%20Port%20(Lagos%20%2F%20Onitsha%20%2F%20Tema)%3A%20___%20%2F%20Product%20code%3A%20___%20%2F%20Quantity%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "en-NG": pagePath,
      "en-GH": pagePath,
      "en-ZA": "/africa/south-africa-wholesale-crockery/",
      "en-KE": "/africa/east-africa-kenya-tanzania-crockery/",
      "en-TZ": "/africa/east-africa-kenya-tanzania-crockery/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "en_NG",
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
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "White Divided & Plain Ceramic Plates (16.5 / 20 cm)",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc", "≥200 pcs", "Fast-moving wholesale resale"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Porcelain Plates (8.1\" & 10.2\")",
    cells: ["20.6 cm · 25.9 cm", "$0.22 · $0.42 / pc", "≥200 pcs", "Restaurants, hotels & caterers"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" (23.5 cm) Glossy White Ceramic Dinner Plates",
    cells: ["23.5 cm", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000 pcs", "Open markets & supermarkets"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" (26.9 cm) Porcelain Dinner Plates (5 Designs)",
    cells: ["26.9 cm", "$0.51 / pc", "≥200 pcs", "Events, hotels & gift retail"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "8\" + 10\" Vintage Embossed White Wedding Plate Set",
    cells: ["2-plate set", "$0.90 · $0.80 · $0.70 / set", "200–999 · 1,000–4,999 · ≥5,000 sets", "Owambe / weddings & event hire"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-Piece Nordic Blue Porcelain Dinnerware Set",
    cells: ["4-piece boxed set", "$2.32 / set", "≥200 sets", "Supermarkets & gift stores"],
  },
];

const bulkTonMugRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "White Assorted Ceramic Plates, Bowls & Platters (By Ton)",
    cells: ["$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "Lowest per-piece cost for container buyers"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Assorted Mugs, Bowls & Plates (By Ton)",
    cells: ["$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "60–70 pcs / carton"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Bulk Ceramic Mugs (60 pcs/carton)",
    cells: ["$16.10 · $14.60 · $13.40 · $12.70 / carton", "6–39 · 40–99 · 100–999 · ≥1,000 cartons", "Ideal for Guangzhou LCL consolidation"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "3D Animal & Novelty Ceramic Coffee Mugs",
    cells: ["$0.42 · $0.38 · $0.33 / pc", "1,000–9,999 · 10,000–29,999 · ≥30,000 pcs", "54 pcs / carton (0.07 CBM)"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "450 ml Zodiac Ceramic Mug with Gift Box",
    cells: ["$0.52 · $0.51 · $0.49 / pc", "200–499 · 500–999 · ≥1,000 pcs", "Corporate & holiday souvenirs"],
  },
];

const faqs = [
  {
    q: "How to import ceramic plates and crockery from China to Nigeria?",
    a: "Choose your ready-stock SKUs or ton-priced stocklots, confirm available stock and the packing list (carton counts, gross weight and CBM), and decide between delivering cartons to your Nigerian LCL shipping agent in Guangzhou/Shenzhen or loading a 20GP / 40HQ container direct to Apapa or Tin Can Island Port, Lagos.",
  },
  {
    q: "Can JOZING deliver cartons to my shipping agent's warehouse in Guangzhou for sea consolidation to Lagos?",
    a: "Yes. Many Nigerian and Ghanaian wholesalers consolidate smaller orders (such as 6–50 cartons of mugs or 200–1,000 plates) through their appointed freight forwarder in China. Share your agent's warehouse details during quotation so we confirm domestic delivery terms and carton packing.",
  },
  {
    q: "What about SONCAP certification for importing ceramic tableware into Nigeria?",
    a: "JOZING supplies the commercial invoice, detailed packing list and our published 2023 SGS and ZTS sample food-contact laboratory reports. Where your customs broker requires a consignment-specific SONCAP Product Certificate / SONCAP Certificate, advise us before confirming the order so required inspection and testing are arranged prior to loading.",
  },
  {
    q: "Why do Idumota, Trade Fair and Onitsha wholesalers buy ceramic stocklots by the ton?",
    a: "Ton-priced ready-stock lots (at $258/ton for 1–9 tons or $228/ton for 28+ tons for mixed white ceramic tableware) lower unit goods cost for high-volume market distribution and discount stores. Always request dated lot photos and confirmed saleable piece counts on the packing list before placing an order.",
  },
  {
    q: "Do you also supply importers in Ghana (Tema) and Benin (Cotonou)?",
    a: "Yes. We quote FOB China or CIF to Port of Tema (Ghana) and Port of Cotonou (Benin). French-speaking buyers in Benin, Côte d'Ivoire and Senegal can also browse our French wholesale hub (/fr/vaisselle-professionnelle/).",
  },
];

function rowWa(code: string) {
  return `https://wa.me/8617825907898?text=${encodeURIComponent(
    `Hello JOZING, please quote code ${code} for Nigeria / West Africa (page jozing.com${pagePath}). City/Port: ___ / Quantity: ___`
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
                  <td key={ci}>{c}</td>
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

export default function NigeriaWholesaleCeramicPlatesPage() {
  const hero = getEsProduct("factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging");
  const allSlugs = Array.from(new Set([...plateRows, ...bulkTonMugRows].map((r) => r.slug)));
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Africa Wholesale Crockery", item: "https://www.jozing.com/africa/wholesale-crockery/" },
        { "@type": "ListItem", position: 3, name: "Nigeria & West Africa", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Wholesale Ceramic Plates & Stocklots for Nigeria & Ghana",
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
    <main lang="en" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>6,000 m² Chaozhou Warehouse, China → Lagos, Onitsha, Abuja, Kano &amp; Accra Wholesale Buyers</span>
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
          <Link href="/" className={styles.brand}>
            JOZING
            <span>CERAMICS · NIGERIA &amp; WEST AFRICA</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Africa hubs">
            <Link href="/africa/wholesale-crockery/">Africa Hub</Link>
            <Link href="/africa/south-africa-wholesale-crockery/">South Africa</Link>
            <Link href={pagePath} aria-current="page">
              Nigeria &amp; Ghana
            </Link>
            <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa (KE / TZ)</Link>
            <Link href="/fr/vaisselle-professionnelle/" lang="fr">
              Français (Afrique Ouest)
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Quote Lagos / Tema ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>DIRECT CHINA CERAMIC SUPPLIER → LAGOS · ONITSHA · ABUJA · ACCRA</p>
          <h1>Wholesale Ceramic Plates, Bulk Mugs &amp; Stocklots from China to Nigeria &amp; Ghana</h1>
          <p className={styles.badges}>Plates from $0.17/pc · Stocklots from $228/ton at 28+ tons · LCL Guangzhou Agents or 20GP/40HQ</p>
          <p>
            Looking for <strong>wholesale ceramic plates</strong>, <strong>dinnerware sets</strong>,{" "}
            <strong>dinner sets</strong>, <strong>crockery</strong>, <strong>coffee mugs</strong> or{" "}
            <strong>how to import goods from China to Nigeria and Ghana</strong> directly from the source? JOZING
            Ceramics ({company.legalName}) supplies published-price ready stock from our 6,000 m² Chaozhou warehouse
            for distributors in Lagos (Idumota, Trade Fair Complex, Alaba), Onitsha, Abuja, Kano, Accra (Makola / Tema)
            and Kumasi.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsApp Export Team ↗
            </a>
            <a href="#quote" className={styles.secondaryButton}>
              Request Packing List →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              2026 PDF Catalog
            </a>
          </div>
        </div>
        <div className={styles.heroMedia}>
          <Image src={hero.image} alt="Wholesale ceramic plates and crockery stocklots for Nigeria importers" width={760} height={700} priority />
          <p className={styles.heroCaption}>
            Code {hero.code}: mixed white ceramic plates, bowls and dishes at $258/ton for 1–9 tons or $228/ton for 28+ tons.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Wholesale Ceramic Plates &amp; Dinnerware Sets (Published USD)</h2>
        <p className={styles.disclaimer}>
          Published USD warehouse reference prices; Incoterm (FOB China, delivery to your Guangzhou agent, or CIF
          Lagos/Tema), carton CBM and stock availability are confirmed in your quotation.
        </p>
        <Table
          label="Wholesale ceramic plates prices for Nigeria and Ghana"
          headers={["Product (Code)", "Size", "Published USD Price", "MOQ / Tiers", "Market Use"]}
          rows={plateRows}
        />

        <h2>Bulk Ceramic Stocklots by the Ton &amp; Carton Mugs (For Containers &amp; LCL)</h2>
        <Table
          label="Stocklots by the ton and carton mugs for West Africa"
          headers={["Offer (Code)", "Published USD Price", "Volume Tiers", "Packing / Channel"]}
          rows={bulkTonMugRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>How to Import from China to Nigeria &amp; Ghana (Step-by-Step)</h2>
              <ol>
                <li>
                  <strong>Select SKUs or ton lots:</strong> Send your target product codes and quantity (from 6 cartons
                  of mugs, 200 plates per SKU, or 1+ ton stocklots).
                </li>
                <li>
                  <strong>Confirm packing list &amp; CBM:</strong> We send dated warehouse photos, carton count, gross
                  weight and CBM so your shipping agent quotes exact sea freight.
                </li>
                <li>
                  <strong>Choose LCL agent or full container:</strong> Ship trial cartons via your Guangzhou/Shenzhen
                  consolidator to Lagos/Accra, or book a 20GP/40HQ container to <strong>Apapa / Tin Can Island</strong>{" "}
                  or <strong>Port of Tema</strong>.
                </li>
              </ol>
            </div>

            <div className={styles.infoBox}>
              <h2>HS Codes (6911 / 6912), SONCAP &amp; Food-Contact Test Reports</h2>
              <p>
                For Nigeria Customs and Ghana Customs (ICUMS) duty checks, porcelain/china tableware is commonly
                classified under <strong>HS 6911.10</strong> and stoneware/ceramic plates under{" "}
                <strong>HS 6912.00</strong>—confirm exact tariff duties with your clearing agent in Lagos or Tema. We
                provide commercial invoices, packing lists and two published 2023 sample reports:{" "}
                <strong>SGS CANHG2307611901</strong> and <strong>ZTS23090909ZRCR1</strong> (sample-specific reports, not
                blanket lot certificates). If your shipment requires <strong>SONCAP</strong> conformity documentation or
                third-party pre-shipment inspection, notify us before order confirmation so inspection is scheduled
                prior to loading. <Link href="/factory/test-reports/">View SGS &amp; ZTS reports →</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="ng-faq">
        <h2 id="ng-faq">Frequently Asked Questions — Nigeria &amp; West Africa Importers</h2>
        <div className={styles.faqList}>
          {faqs.map((f) => (
            <article key={f.q} className={styles.faqItem}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="quote" className={styles.quoteSection}>
        <div className={styles.quoteGrid}>
          <div>
            <p className={styles.eyebrow}>NIGERIA &amp; GHANA B2B QUOTATION</p>
            <h2>Request Current Stock Photos &amp; Packing List</h2>
            <p>
              Tell us whether you ship via your Guangzhou LCL agent or a full container to Lagos (Apapa/Tin Can) or Tema
              (Ghana) for an itemized USD quotation.
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                Quote on WhatsApp ({company.whatsapp}) ↗
              </a>
            </p>
          </div>
          <InquiryForm locale="en" initialProduct="Nigeria wholesale ceramic plates & stocklots" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>{company.address}</p>
          </div>
          <nav className={styles.footerLinks}>
            <Link href="/africa/wholesale-crockery/">Africa Wholesale Hub</Link>
            <Link href="/africa/south-africa-wholesale-crockery/">South Africa Crockery</Link>
            <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa (KE / TZ / ET)</Link>
            <Link href="/fr/vaisselle-professionnelle/" lang="fr">
              Français (Bénin / Côte d&apos;Ivoire / Cameroun)
            </Link>
            <Link href="/stock/ceramic-plates/">All Bulk Plates</Link>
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
