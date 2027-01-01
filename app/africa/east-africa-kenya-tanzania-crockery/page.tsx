import { CountryExamples, east, marketFaqs } from "../country-examples";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/africa/east-africa-kenya-tanzania-crockery/";
const pageTitle = "Wholesale Crockery from China to Kenya & Tanzania | JOZING";
const pageDescription =
  "Compare ceramic stocklots by the ton from China to Mombasa and Dar es Salaam. Check goods costs, packing details and FOB or CIF quote options.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20importing%20wholesale%20crockery%20to%20East%20Africa%20(page%20africa%2Feast-africa-kenya-tanzania-crockery).%20Country%20%2F%20Port%20(Mombasa%20%2F%20Dar%20es%20Salaam%20%2F%20Djibouti)%3A%20___%20%2F%20Product%20code%3A%20___%20%2F%20Quantity%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "en-KE": "/ke/wholesale-ceramic-plates-crockery-kenya/",
      "en-TZ": "/tz/wholesale-ceramic-plates-crockery-tanzania/",
      "en-UG": pagePath,
      "en-RW": pagePath,
      "en-ET": pagePath,
      "en-ZM": pagePath,
      "en-ZA": "/africa/south-africa-wholesale-crockery/",
      "en-NG": "/africa/nigeria-wholesale-ceramic-plates/",
      "en-GH": "/africa/nigeria-wholesale-ceramic-plates/",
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
    label: "White Assorted Ceramic Plates, Bowls & Dishes",
    cells: ["Mixed white tableware", "$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "Mixed resale lots for Kamukunji & Kariakoo"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Large White Ceramic Dinnerware Mixed Stocklot",
    cells: ["60–70 pcs / carton", "$299 · $284 · $269 / ton", "1–14 · 15–27 · ≥28 tons", "20GP / 40HQ container distributors"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "White Hotel Porcelain Crockery Stocklot",
    cells: ["Hotel plates, bowls & platters", "$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Safari lodges, hotels & restaurants"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Assorted Mugs, Bowls & Plates",
    cells: ["60–70 pcs / carton", "$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "Supermarkets & open-market resale"],
  },
];

const plateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White Fluted Ceramic Ramekins (9 cm & 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / pc", "≥200 pcs", "Hotels, bakeries & catering"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "White Divided & Plain Ceramic Plates (16.5 / 20 cm)",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc", "≥200 pcs", "Discount stores, schools & canteens"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Hotel Porcelain Plates (20.6 / 25.9 cm)",
    cells: ["8.1\" · 10.2\"", "$0.22 · $0.42 / pc", "≥200 pcs", "East African hotels & restaurants"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" (23.5 cm) Glossy White Ceramic Dinner Plates",
    cells: ["23.5 cm", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000 pcs", "Core wholesale dinner plate"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" (26.9 cm) Porcelain Dinner Plates (5 Designs)",
    cells: ["26.9 cm", "$0.51 / pc", "≥200 pcs", "Banquets, weddings & hospitality"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "8\" + 10\" Vintage Embossed White Wedding Plate Set",
    cells: ["2-plate set", "$0.90 · $0.80 · $0.70 / set", "200–999 · 1,000–4,999 · ≥5,000 sets", "Event hire & hospitality chains"],
  },
];

const mugRows: Row[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "300–350 ml Textured Assorted Ceramic Mugs",
    cells: ["300–350 ml", "$0.23 · $0.22 · $0.21 / pc", "200–1,999 · 2,000–9,999 · ≥10,000 pcs", "50–55 pcs / carton"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Ceramic Coffee Mugs by Carton",
    cells: ["350–400 ml", "$16.10 · $14.60 · $13.40 · $12.70 / carton", "6–39 · 40–99 · 100–999 · ≥1,000 cartons", "60 mugs / carton (LCL & FCL)"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 ml White Coffee Cup & Saucer Set",
    cells: ["220 ml set", "$0.45 · $0.40 · $0.35 / set", "200–999 · 1,000–4,999 · ≥5,000 sets", "Cafes, tea service & hotels"],
  },
  {
    slug: "wholesale-white-porcelain-tea-set-with-900ml-teapot-six-cups-and-tray",
    label: "White Porcelain Tea Set (900 ml Pot + 6 Cups + Tray)",
    cells: ["Tea pot + 6 cups", "$2.99 · $2.84 · $2.54 / set", "48–103 · 104–299 · ≥300 sets", "East African tea & gift retail"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-Piece Nordic Blue Porcelain Dinnerware Set",
    cells: ["4-piece boxed set", "$2.32 / set", "≥200 sets", "Supermarkets & homeware stores"],
  },
];

const faqs = [
  ...marketFaqs(east),
  {
    q: "How do importers ship wholesale ceramic plates and crockery from China to Kenya and Tanzania?",
    a: "Choose ready-stock SKUs (from 200 pieces per design, 6 cartons of 60 mugs, or 1+ metric ton for mixed stocklots), review our dated stock photos and itemized packing list (carton counts, gross weight and CBM), and either deliver cartons to your East African LCL consolidator in Guangzhou/Yiwu or load a 20GP/40HQ container direct to the Port of Mombasa (Kenya) or Port of Dar es Salaam (Tanzania).",
  },
  {
    q: "How are Kenya KEBS PVoC and Tanzania TBS PVoC pre-shipment inspections handled?",
    a: "JOZING supplies the commercial invoice, detailed packing list and our two published 2023 sample food-contact laboratory reports (SGS CANHG2307611901 and ZTS23090909ZRCR1). Because those reports apply only to the tested 2023 samples and are not blanket lot certificates, notify us before confirming your order so your appointed PVoC inspection agency (such as SGS, Intertek, Bureau Veritas or CCIC for KEBS/TBS Certificate of Conformity) can inspect the lot prior to container loading.",
  },
  {
    q: "Can landlocked buyers in Uganda, Rwanda, Ethiopia, Zambia and eastern DR Congo order directly?",
    a: "Yes. We prepare FOB China or CIF quotations to Mombasa (for transit to Nairobi ICD, Kampala and Kigali), Dar es Salaam (for transit to Lusaka, Lilongwe and Lubumbashi) and Port of Djibouti (for Addis Ababa Merkato distributors). Reinforced 5-ply export cartons are recommended for long overland corridors.",
  },
  {
    q: "What is the typical HS code for porcelain and ceramic tableware in East Africa (EAC CET)?",
    a: "Porcelain or china tableware generally uses HS heading 6911.10, while other ceramic or stoneware tableware uses HS heading 6912.00. Confirm the exact East African Community Common External Tariff (EAC CET) duty rate, VAT and local levies with your licensed clearing agent in Mombasa, Dar es Salaam or Djibouti before shipment.",
  },
  {
    q: "Can I mix white hotel porcelain plates, tea sets and ton stocklots in one container?",
    a: "Yes. You can load heavy ceramic plates and ton stocklots on the lower tier within container payload limits and top up the remaining cubic volume with 60-mug cartons, tea sets or 4-piece boxed dinnerware sets from our 6,000 m² Chaozhou warehouse.",
  },
  {
    q: "Do you serve wholesale markets like Kamukunji, Eastleigh, Kariakoo and Merkato?",
    a: "Yes. We strictly supply B2B wholesalers, discount chains, hotel/safari-lodge distributors and container importers—not single-piece retail. Share your target price tier and market channel so we shortlist matching ready-stock SKUs.",
  },
];

function rowWa(code: string) {
  return `https://wa.me/8617825907898?text=${encodeURIComponent(
    `Hello JOZING, please quote code ${code} for East Africa (page jozing.com${pagePath}). Country/Port (Mombasa / Dar es Salaam / Djibouti): ___ / Quantity: ___`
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

export default function EastAfricaWholesaleCrockeryPage() {
  const hero = getEsProduct("wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters");
  const allSlugs = Array.from(new Set([...tonRows, ...plateRows, ...mugRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Africa Wholesale Crockery", item: "https://www.jozing.com/africa/wholesale-crockery/" },
        { "@type": "ListItem", position: 3, name: "East Africa (Kenya, Tanzania & Ethiopia)", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Wholesale Crockery & Bulk Ceramic Plates for Kenya, Tanzania & East Africa",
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
          <span>6,000 m² Chaozhou Warehouse, China → Mombasa · Dar es Salaam · Djibouti · Nairobi · Kampala · Kigali · Addis Ababa</span>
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
            <span>CERAMICS · EAST AFRICA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="African market hubs">
            <Link href="/africa/wholesale-crockery/">Africa Hub</Link>
            <Link href="/ke/wholesale-ceramic-plates-crockery-kenya/">Kenya (KE)</Link>
            <Link href="/tz/wholesale-ceramic-plates-crockery-tanzania/">Tanzania (TZ)</Link>
            <Link href={pagePath} aria-current="page">
              East Africa Hub
            </Link>
            <Link href="/africa/south-africa-wholesale-crockery/">South Africa</Link>
            <Link href="/africa/nigeria-wholesale-ceramic-plates/">Nigeria &amp; Ghana</Link>
            <Link href="/fr/vaisselle-professionnelle/" lang="fr">
              Français (Afrique)
            </Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">
              مصر وشمال أفريقيا
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Quote Mombasa / Dar ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>CHINA TO EAST AFRICA · KENYA · TANZANIA · UGANDA · RWANDA · ETHIOPIA · ZAMBIA</p>
          <h1>Wholesale Crockery from China to Kenya &amp; Tanzania</h1>
          <p className={styles.badges}>Stocklots from $228/ton at 28+ tons · Plates from $0.17/pc · 60-Mug Cartons from $12.70 at 1,000+ ctns</p>
          <p>From our Chaozhou warehouse, JOZING supplies ceramic plates, bowls and hotel porcelain by the piece or metric ton. Compare a one-ton mix for Mombasa with a two-ton lot for Dar es Salaam, then request current packing details and freight.</p>
          <p>
            Serving container and LCL buyers across <strong>Nairobi (Kamukunji &amp; Eastleigh), Mombasa, Dar es Salaam
            (Kariakoo), Arusha, Kampala, Kigali, Addis Ababa (Merkato) and Lusaka</strong>.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Quote on WhatsApp ↗
            </a>
            <a href="#quote" className={styles.secondaryButton}>
              Request Packing List →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              2026 PDF Catalog
            </a>
            <Link href="/ke/wholesale-ceramic-plates-crockery-kenya/" className={styles.textLink}>
              Dedicated Kenya Page →
            </Link>
            <Link href="/tz/wholesale-ceramic-plates-crockery-tanzania/" className={styles.textLink}>
              Dedicated Tanzania Page →
            </Link>
          </div>
          <p className={styles.heroCaption}>
            <span lang="sw">Kwa bei ya jumla, taja bidhaa, kiasi na bandari ya Mombasa au Dar es Salaam.</span>
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={hero.image}
            alt="Wholesale white hotel porcelain crockery stocklots for Kenya, Tanzania and East Africa importers"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Code {hero.code}: white hotel porcelain plates, bowls &amp; platters at $460/ton (1–27 t), $450/ton (28–99 t)
            and $435/ton at 100+ tons.
          </p>
        </div>
      </section>

      <CountryExamples markets={east} />

      <section className={styles.section}>
        <h2>1. Ceramic Stocklots by the Ton (For Mombasa, Dar es Salaam &amp; Djibouti Containers)</h2>
        <p>
          Built for volume wholesalers supplying Nairobi Kamukunji, Dar es Salaam Kariakoo, Kampala, Kigali and Addis
          Ababa Merkato. Compare the cost per usable plate or bowl before choosing a container size.
        </p>
        <p className={styles.disclaimer}>
          Published USD warehouse reference prices; Incoterm (FOB China, delivery to your Guangzhou/Yiwu LCL agent, or
          CIF Mombasa / Dar es Salaam / Djibouti), net vs. gross weight basis and stock availability are confirmed in
          writing on your quotation.
        </p>
        <Table
          label="Ceramic stocklots by the ton for East Africa"
          headers={["Stocklot (Code)", "Assortment / Packing", "Published USD Price / Ton", "Volume Tiers", "East Africa Fit"]}
          rows={tonRows}
        />

        <h2>2. Fixed-Size Catering Plates &amp; Hotel White Porcelain (USD)</h2>
        <p>
          Uniform diameters for East African hospitality groups, safari lodges, restaurants, wedding hire companies and
          supermarket shelves—mix from 200 pieces per SKU inside one shipment.
        </p>
        <Table
          label="Wholesale catering plates and hotel porcelain for East Africa"
          headers={["Product (Code)", "Size", "Published USD Price", "MOQ / Tiers", "Channel Fit"]}
          rows={plateRows}
        />

        <h2>3. Bulk Coffee Mugs by Carton, Tea Sets &amp; Boxed Dinnerware</h2>
        <p>
          Top up container cubic volume above heavy plates with 60-mug master cartons ($16.10/carton from 6 cartons down
          to $12.70/carton at 1,000+ cartons), classic white porcelain tea sets and boxed 4-piece retail sets.
        </p>
        <Table
          label="Bulk coffee mugs and tea sets for East Africa"
          headers={["Product (Code)", "Capacity / Format", "Published USD Price", "MOQ / Tiers", "Packing / Channel"]}
          rows={mugRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <h2>East African Ports, Transit Corridors &amp; PVoC Inspection Guidance</h2>
          <div className={styles.tableWrap} role="region" aria-label="East African shipping ports and corridors" tabIndex={0}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Country / Corridor</th>
                  <th scope="col">Discharge Port</th>
                  <th scope="col">Wholesale Hubs &amp; Customs Checkpoints</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Kenya</strong></td>
                  <td>Port of Mombasa (SGR to ICD Nairobi)</td>
                  <td>Nairobi Kamukunji, Eastleigh &amp; Mombasa distributors; advise early before loading so <strong>KEBS PVoC</strong> Certificate of Conformity inspection is scheduled.</td>
                </tr>
                <tr>
                  <td><strong>Tanzania</strong></td>
                  <td>Port of Dar es Salaam</td>
                  <td>Kariakoo wholesale district, Arusha &amp; Mwanza; advise early to coordinate <strong>TBS PVoC</strong> pre-shipment conformity verification before dispatch.</td>
                </tr>
                <tr>
                  <td><strong>Uganda &amp; Rwanda</strong></td>
                  <td>Transit via Mombasa or Dar es Salaam</td>
                  <td>Kampala (Kikuubo) &amp; Kigali wholesalers; reinforced export cartons &amp; detailed HS 6911.10 / 6912.00 packing lists for EAC transit clearance.</td>
                </tr>
                <tr>
                  <td><strong>Ethiopia</strong></td>
                  <td>Port of Djibouti (inland to Modjo / Addis Ababa)</td>
                  <td>Addis Ababa Merkato &amp; hospitality distributors; confirm bank/LC or import documentation requirements with your clearing agent prior to booking.</td>
                </tr>
                <tr>
                  <td><strong>Zambia, Malawi &amp; Eastern DRC</strong></td>
                  <td>Transit via Dar es Salaam (or Beira / Durban)</td>
                  <td>Lusaka, Lilongwe &amp; Lubumbashi wholesalers; request gross weight and carton CBM upfront for overland trucking weight limits.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.labBox}>
            <h3>2023 Sample Food-Contact Reports &amp; PVoC Scope</h3>
            <p>
              JOZING publishes two 2023 sample-specific laboratory reports: <strong>SGS CANHG2307611901</strong>{" "}
              (porcelain soup plate; ISO 6486-1 leachable lead &lt;0.1 mg/L, cadmium &lt;0.01 mg/L) and{" "}
              <strong>ZTS23090909ZRCR1</strong> (&quot;Pass&quot; on submitted white cup and color plate samples). These
              reports apply solely to the 2023 tested samples and are not blanket certificates for assorted stocklots.
              Where KEBS PVoC, TBS PVoC or consignment testing is required, confirm inspection scope and fees before
              order confirmation. <Link href="/factory/test-reports/">View original SGS &amp; ZTS PDFs →</Link>
            </p>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="ea-faq">
        <h2 id="ea-faq">Frequently Asked Questions — East Africa Crockery Importers</h2>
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
            <p className={styles.eyebrow}>EAST AFRICA B2B QUOTATION</p>
            <h2>Request Dated Stock Photos, Packing List &amp; FOB/CIF Pricing</h2>
            <p>
              Share your destination port (Mombasa, Dar es Salaam or Djibouti), preferred product codes, order volume
              (LCL cartons, tons, 20GP or 40HQ) and whether KEBS/TBS PVoC inspection is needed.
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                Quote on WhatsApp ({company.whatsapp}) ↗
              </a>
            </p>
          </div>
          <InquiryForm locale="en" initialProduct="East Africa (Kenya/Tanzania) wholesale crockery & plates" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>{company.address}</p>
          </div>
          <nav className={styles.footerLinks} aria-label="Footer links">
            <Link href="/africa/wholesale-crockery/">All-Africa Hub</Link>
            <Link href="/africa/south-africa-wholesale-crockery/">South Africa &amp; SADC</Link>
            <Link href="/africa/nigeria-wholesale-ceramic-plates/">Nigeria &amp; Ghana</Link>
            <Link href="/fr/vaisselle-professionnelle/" lang="fr">
              Afrique Francophone (FR)
            </Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">
              مصر وشمال أفريقيا
            </Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt">
              Angola &amp; Moçambique (PT)
            </Link>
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
