import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/africa/south-africa-wholesale-crockery/";
const pageTitle = "Wholesale Crockery South Africa | Bulk Plates | JOZING";
const pageDescription =
  "Import wholesale crockery, catering plates wholesale & dinner plates for sale in bulk from China to Durban & Cape Town. Stocklots by the ton for SA buyers.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20importing%20wholesale%20crockery%20to%20South%20Africa%20(page%20africa%2Fsouth-africa-wholesale-crockery).%20Port%20(Durban%20%2F%20Cape%20Town)%3A%20___%20%2F%20Product%20code%3A%20___%20%2F%20Quantity%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "en-ZA": pagePath,
      "en-NA": pagePath,
      "en-ZW": pagePath,
      "en-BW": pagePath,
      "en-NG": "/africa/nigeria-wholesale-ceramic-plates/",
      "en-GH": "/africa/nigeria-wholesale-ceramic-plates/",
      "en-KE": "/africa/east-africa-kenya-tanzania-crockery/",
      "en-TZ": "/africa/east-africa-kenya-tanzania-crockery/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "en_ZA",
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

const cateringRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White Fluted Ceramic Ramekins (9 cm & 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / pc", "≥200 pcs", "Catering & hospitality"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "White Divided & Plain Ceramic Plates (16.5 / 20 cm)",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc", "≥200 pcs", "Cash-and-carry discount chains"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Hotel Porcelain Plates (20.6 / 25.9 cm)",
    cells: ["8.1\" · 10.2\"", "$0.22 · $0.42 / pc", "≥200 pcs", "Commercial hotel & continental alternative"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "23.5 cm (9.3\") Glossy White Dinner Plates in Bulk",
    cells: ["23.5 cm", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000 pcs", "Catering plates wholesale & event hire"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "26.9 cm (10.6\") White Porcelain Dinner Plates",
    cells: ["26.9 cm", "$0.51 / pc", "≥200 pcs", "Banquets, hotels & restaurants"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "8\" + 10\" Vintage Embossed White Wedding Plate Set",
    cells: ["2-plate set", "$0.90 · $0.80 · $0.70 / set", "200–999 · 1,000–4,999 · ≥5,000 sets", "Wedding hire & underplate styling"],
  },
];

const stocklotRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "White Assorted Ceramic Plates, Bowls & Platters",
    cells: ["$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "Discount store container base"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Large White Ceramic Dinnerware Mixed Stock",
    cells: ["$299 · $284 · $269 / ton", "1–14 · 15–27 · ≥28 tons", "60–70 pcs / carton"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "White Hotel Porcelain Crockery Stocklot",
    cells: ["$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Hospitality & wholesale resale"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Assorted Mugs, Bowls & Plates",
    cells: ["$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "60–70 pcs / carton"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Bulk Coffee Mugs (60 pcs/carton)",
    cells: ["$16.10 · $14.60 · $13.40 · $12.70 / carton", "6–39 · 40–99 · 100–999 · ≥1,000 cartons", "60 mugs / carton"],
  },
];

const faqs = [
  {
    q: "How do South African wholesalers import bulk crockery and catering plates from China?",
    a: "Select ready-stock plates, mugs or ton-priced stocklots, confirm the itemized packing list (carton dimensions, gross weight and CBM), and choose FOB China (using your South African freight forwarder) or CIF Durban / Cape Town. Your local clearing agent handles SARS customs clearance using our commercial invoice, packing list and bill of lading.",
  },
  {
    q: "How are import duties from China to South Africa calculated on ceramic tableware?",
    a: "Import duties and VAT in South Africa depend on the exact SARS tariff classification (commonly under HS Chapter 69, such as 6911 for porcelain/china tableware and 6912 for ceramic/stoneware tableware) and declared customs value. Always confirm the exact tariff rate and VAT with your registered South African clearing agent before placing an order.",
  },
  {
    q: "Can cash-and-carry discount chains mix plates, bowls and bulk coffee mugs in one 20GP or 40HQ container?",
    a: "Yes. Most per-piece plates and mugs start at 200 pieces per SKU and carton mugs start at 6 cartons (60 pcs/carton), so you can consolidate multiple fast-moving SKUs alongside ton-priced white or colorful stocklots into one 20GP or 40HQ shipment.",
  },
  {
    q: "Do you supply commercial white hotel crockery similar to continental catering lines?",
    a: "Yes. We stock stackable white hotel porcelain plates, bowls and platters—both per piece (such as 23.5 cm glossy dinner plates from $0.34/pc and 26.9 cm porcelain plates at $0.51/pc) and in white hotel stocklots by the ton ($435–$460/ton)—plus OEM production for repeatable hospitality specifications.",
  },
  {
    q: "Can buyers in Namibia and Zimbabwe also ship via Walvis Bay or Durban?",
    a: "Yes. We quote FOB China or CIF to Durban (for overland transit to Johannesburg, Pretoria, Harare and Bulawayo) as well as CIF Walvis Bay (Namibia) and Beira (Mozambique corridor to Zimbabwe).",
  },
];

function rowWa(code: string) {
  return `https://wa.me/8617825907898?text=${encodeURIComponent(
    `Hello JOZING, please quote code ${code} for South Africa (page jozing.com${pagePath}). Port (Durban/Cape Town): ___ / Quantity: ___`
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

export default function SouthAfricaWholesaleCrockeryPage() {
  const hero = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...cateringRows, ...stocklotRows].map((r) => r.slug)));
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Africa Wholesale Crockery", item: "https://www.jozing.com/africa/wholesale-crockery/" },
        { "@type": "ListItem", position: 3, name: "South Africa", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Wholesale Crockery & Bulk Catering Plates for South Africa",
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
          <span>Direct Chaozhou Warehouse → Durban, Cape Town, Johannesburg &amp; Southern Africa B2B Wholesalers</span>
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
            <span>CERAMICS · SOUTH AFRICA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Africa hubs">
            <Link href="/africa/wholesale-crockery/">Africa Hub</Link>
            <Link href={pagePath} aria-current="page">
              South Africa &amp; SADC
            </Link>
            <Link href="/africa/nigeria-wholesale-ceramic-plates/">Nigeria &amp; Ghana</Link>
            <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa (KE / TZ)</Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt">
              Angola &amp; MZ (PT)
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Quote CIF Durban / CPT ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>CHINA TO SOUTH AFRICA · CASH &amp; CARRY · CATERING WHOLESALERS</p>
          <h1>Wholesale Crockery, Catering Plates &amp; Bulk Dinner Plates for South Africa</h1>
          <p className={styles.badges}>Stocklots from $228/ton at 28+ tons · Catering Plates from $0.17 · Durban &amp; Cape Town</p>
          <p>
            Skip middleman markups when sourcing <strong>catering plates wholesale</strong>,{" "}
            <strong>catering crockery for sale</strong>, <strong>dinner plates for sale in bulk</strong>,{" "}
            <strong>crockery sets</strong> and <strong>bulk coffee mugs</strong> for cash-and-carry discount chains,{" "}
            <strong>crockery wholesalers in Durban, Johannesburg and Cape Town</strong>, and hospitality equipment
            suppliers.
          </p>
          <p>
            JOZING Ceramics ({company.legalName}) supplies published-price ready stock directly from our 6,000 m²
            Chaozhou warehouse, serving buyers across South Africa, <strong>Namibia (Walvis Bay / Windhoek)</strong>,{" "}
            <strong>Zimbabwe (Harare / Bulawayo via Durban or Beira)</strong>, <strong>Botswana (Gaborone)</strong>{" "}
            and SADC wholesalers.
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
          <Image src={hero.image} alt="Bulk white ceramic dinner plates for South Africa catering wholesalers" width={760} height={700} priority />
          <p className={styles.heroCaption}>
            Code {hero.code}: 23.5 cm (9.3&quot;) glossy white dinner plates from $0.34–$0.38/pc (MOQ 200 pcs).
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Catering Plates Wholesale &amp; Commercial White Crockery (USD)</h2>
        <p className={styles.disclaimer}>
          Published USD factory/warehouse prices; Incoterm (FOB China or CIF Durban / Cape Town), carton CBM and
          availability are confirmed on your written quotation.
        </p>
        <Table
          label="Catering plates wholesale prices for South Africa"
          headers={["Product (Code)", "Size", "Published USD Price", "MOQ / Tiers", "Channel Fit"]}
          rows={cateringRows}
        />

        <h2>Discount Store Stocklots by the Ton &amp; Carton Mugs</h2>
        <Table
          label="Stocklot ceramic crockery by the ton for South Africa"
          headers={["Stocklot / Carton Offer (Code)", "Published USD Price", "Volume Tiers", "Packing / Channel"]}
          rows={stocklotRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Importing Crockery from China to South Africa</h2>
              <ul>
                <li>
                  <strong>Ports:</strong> Direct sea freight into <strong>Durban</strong> (for Gauteng / Johannesburg /
                  Pretoria and overland Zimbabwe transit) or <strong>Cape Town</strong> (Western Cape wholesalers).
                </li>
                <li>
                  <strong>Import duties &amp; SARS clearance:</strong> Ceramic tableware generally falls under HS
                  headings <strong>6911</strong> (porcelain/china) or <strong>6912</strong> (other ceramic/stoneware).
                  Share our commercial invoice and packing list with your South African clearing agent to verify exact
                  SARS customs duty and VAT before shipment.
                </li>
                <li>
                  <strong>Mixed loading:</strong> Combine plates, bowls, wedding sets, bulk mugs and ton-priced
                  stocklots in one 20GP or 40HQ container.
                </li>
              </ul>
            </div>

            <div className={styles.infoBox}>
              <h2>Quality, Packing &amp; Lab Test Reports</h2>
              <p>
                We publish two 2023 food-contact sample laboratory reports: <strong>SGS CANHG2307611901</strong>{" "}
                (porcelain soup plate, ISO 6486-1 lead &lt;0.1 mg/L &amp; cadmium &lt;0.01 mg/L) and{" "}
                <strong>ZTS23090909ZRCR1</strong> (&quot;Pass&quot; on submitted samples). Each report covers only the
                tested sample—request order-specific testing or pre-shipment inspection if required by your retail
                chain. <Link href="/factory/test-reports/">View SGS &amp; ZTS reports →</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="sa-faq">
        <h2 id="sa-faq">Frequently Asked Questions — South Africa Crockery Importers</h2>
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
            <p className={styles.eyebrow}>SOUTH AFRICA B2B QUOTATION</p>
            <h2>Get FOB China or CIF Durban / Cape Town Pricing</h2>
            <p>
              Tell us your discharge port, product codes and container or carton quantity to receive dated warehouse
              photos and a complete packing list.
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                Quote on WhatsApp ({company.whatsapp}) ↗
              </a>
            </p>
          </div>
          <InquiryForm locale="en" initialProduct="South Africa wholesale crockery & bulk plates" compact />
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
            <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa (KE / TZ / ET)</Link>
            <Link href="/africa/nigeria-wholesale-ceramic-plates/">Nigeria &amp; Ghana Plates</Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt">
              Angola &amp; Moçambique (PT)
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
