import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/sea/wholesale-ceramic-tableware/";
const pageTitle = "Wholesale Ceramic Tableware & White Plates by Ton | JOZING";
const pageDescription =
  "Clearance ceramic tableware, cheap white plates & hotel porcelain by the ton or carton for Malaysia, Philippines, Bangladesh, Brunei & ASEAN buyers.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20a%20B2B%20ceramic%20tableware%20buyer%20in%20Southeast%20%2F%20South%20Asia%20(page%20sea%2Fwholesale-ceramic-tableware).%20Country%20%2F%20Port%3A%20___%20%2F%20Product%20code%3A%20___%20%2F%20Quantity%3A%20___";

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
    cells: ["White clearance mix", "$258 · $242 · $228 / ton", "1–9 · 10–27 · ≥28 tons", "Discount chains & importers"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Large White Ceramic Dinnerware Mixed Stocklot",
    cells: ["White plates & bowls (60–70/ctn)", "$299 · $284 · $269 / ton", "1–14 · 15–27 · ≥28 tons", "Container distributors"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Pure White Assorted 8\"–16\" Ceramic Plates by Ton",
    cells: ["8–16 inch white plates", "$430 · $418 · $398 / ton", "1–27 · 28–99 · ≥100 tons", "Catering & bulk plate resale"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Hotel White Porcelain Tableware Stocklot by Ton",
    cells: ["Hotel plates, bowls & platters", "$460 · $450 · $435 / ton", "1–27 · 28–99 · ≥100 tons", "Hotels, banquets & HORECA"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Black Porcelain Restaurant Dinnerware by Ton",
    cells: ["Assorted black plates & bowls", "$515 · $485 · $455 / ton", "1–14 · 15–27 · ≥28 tons", "Modern cafés & restaurants"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Colorful Assorted Mugs, Bowls & Plates by Ton",
    cells: ["Discount store mix (60–70/ctn)", "$588 · $559 · $529 / ton", "1–4 · 5–27 · ≥28 tons", "Retail markets & value stores"],
  },
];

const whiteHotelRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "White Fluted Ceramic Ramekins (9 cm & 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / pc", "≥200 pcs", "Hotels, bakeries & F&B"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Cheap White Plain & Divided Ceramic Plates",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / pc", "≥200 pcs", "Canteens & discount retail"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "White Ribbed Hotel Porcelain Plates & Bowls",
    cells: ["8.1\" (20.6 cm) · 10.2\" (25.9 cm)", "$0.22 · $0.42 / pc", "≥200 pcs", "Commercial hotel tableware"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "9.3\" (23.5 cm) Glossy White Ceramic Dinner Plates",
    cells: ["23.5 cm", "$0.38 · $0.36 · $0.34 / pc", "200–999 · 1,000–4,999 · ≥5,000 pcs", "Restaurants & wholesale"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "10.6\" (26.9 cm) Porcelain Hotel Dinner Plates",
    cells: ["26.9 cm", "$0.51 / pc", "≥200 pcs", "Hotels, banquets & events"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-Piece Nordic Blue Porcelain Dinner Set",
    cells: ["4-piece boxed set", "$2.32 / set", "≥200 sets", "Bangladesh & ASEAN retail sets"],
  },
];

const mugGiftRows: Row[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "300–350 ml Textured Ceramic Coffee Mugs",
    cells: ["300–350 ml", "$0.23 · $0.22 · $0.21 / pc", "200–1,999 · 2,000–9,999 · ≥10,000 pcs", "50–55 pcs / carton"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorted 12 oz Ceramic Mugs Sold by Carton",
    cells: ["350–400 ml", "$16.10 · $14.60 · $13.40 · $12.70 / carton", "6–39 · 40–99 · 100–999 · ≥1,000 cartons", "60 mugs / carton"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Cute 3D Animal & Novelty Ceramic Coffee Mugs",
    cells: ["300–400 ml", "$0.42 · $0.38 · $0.33 / pc", "1,000–9,999 · 10,000–29,999 · ≥30,000 pcs", "54 pcs / ctn (0.07 CBM)"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 ml White Coffee Cup & Saucer Set",
    cells: ["220 ml set", "$0.45 · $0.40 · $0.35 / set", "200–999 · 1,000–4,999 · ≥5,000 sets", "Cafés, kopitiams & hotels"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "450 ml Zodiac Ceramic Mug with Gift Box",
    cells: ["450 ml gift-boxed", "$0.52 · $0.51 · $0.49 / pc", "200–499 · 500–999 · ≥1,000 pcs", "Malaysia door gifts & corporate"],
  },
];

const faqs = [
  {
    q: "How cheap are JOZING's clearance white ceramic plates and hotel porcelain sold by the ton?",
    a: "Published ready-stock ton prices are $258/ton for 1–9 tons or $228/ton for 28+ tons for white assorted ceramic plates, bowls and dishes (STOCK · 15), $398–$430/ton for pure white 8–16 inch plates, and $435–$460/ton for white hotel porcelain dinnerware lots (MOQ 1 ton). Exact saleable piece counts and net vs. gross weight are confirmed on the lot packing list.",
  },
  {
    q: "Can buyers in Malaysia, Philippines, Brunei and Bangladesh mix cartons and ton lots in one container?",
    a: "Yes. You can combine per-piece white plates (MOQ 200 pcs), 60-piece carton mugs (MOQ 6 cartons) and ton-priced stocklots into a 20GP or 40HQ mixed container, or consolidate smaller trial orders via your LCL freight forwarder in Guangzhou or Shenzhen.",
  },
  {
    q: "Do ASEAN shipments qualify for Certificate of Origin Form E?",
    a: "Because JOZING ships from Guangdong, China, buyers in ASEAN countries (Malaysia, Philippines, Vietnam, Indonesia, Thailand, Brunei, Laos and Myanmar) often request Certificate of Origin Form E for customs tariff assessment. Advise us before order confirmation so we verify Form E availability and documentation fees for your specific lot.",
  },
  {
    q: "What payment and shipping terms apply for Bangladesh importers (Chittagong)?",
    a: "We quote FOB China or CIF Chattogram (Chittagong) for Bangladesh wholesalers importing ceramic dinner sets, plates and stocklots. Payment terms (such as T/T or L/C where applicable) and documentation requirements are confirmed in writing on your formal quotation.",
  },
  {
    q: "Do you have local-language wholesale pages for Vietnam, Indonesia and Thailand?",
    a: "Yes: visit our Vietnamese page (/vi/bat-dia-nha-hang-gia-si/), Indonesian page (/id/grosir-piring-keramik-hotel/) and Thai page (/th/ceramic-tableware-wholesale/) for localized USD pricing tables and port guides.",
  },
  {
    q: "Are your ceramic plates and cups food-contact tested?",
    a: "We publish two sample-specific 2023 laboratory reports: SGS CANHG2307611901 (porcelain soup plate; lead <0.1 mg/L, cadmium <0.01 mg/L under ISO 6486-1 reference) and ZTS23090909ZRCR1 ('Pass' on submitted samples). Confirm order-specific testing if required by your destination customs or hospitality chain.",
  },
];

function rowWa(code: string) {
  return `https://wa.me/8617825907898?text=${encodeURIComponent(
    `Hello JOZING, please quote code ${code} for Southeast/South Asia (page jozing.com${pagePath}). Country/Port: ___ / Quantity: ___`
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

export default function SeaWholesaleCeramicPage() {
  const hero = getEsProduct("factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging");
  const allSlugs = Array.from(new Set([...tonRows, ...whiteHotelRows, ...mugGiftRows].map((r) => r.slug)));
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Ready Stock", item: "https://www.jozing.com/stock/" },
        { "@type": "ListItem", position: 3, name: "Southeast & South Asia Wholesale", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Clearance Ceramic Tableware & White Hotel Plates by the Ton for Southeast Asia",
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
          <span>6,000 m² Chaozhou Warehouse, China → Direct B2B Ceramic Supply for ASEAN &amp; South Asia Importers</span>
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
            <span>CERAMICS · ASEAN &amp; ASIA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Southeast & South Asia hubs">
            <Link href={pagePath} aria-current="page">
              ASEAN Hub (BD / BN)
            </Link>
            <Link href="/my/wholesale-ceramic-tableware-malaysia/" lang="en-MY">
              Malaysia (MY)
            </Link>
            <Link href="/ph/wholesale-ceramic-plates-dinnerware-philippines/" lang="en-PH">
              Philippines (PH)
            </Link>
            <Link href="/in/wholesale-crockery-ceramic-plates-india/" lang="en-IN">
              India (IN)
            </Link>
            <Link href="/vi/bat-dia-nha-hang-gia-si/" lang="vi">
              Tiếng Việt (VN)
            </Link>
            <Link href="/id/grosir-piring-keramik-hotel/" lang="id">
              Indonesia (ID)
            </Link>
            <Link href="/th/ceramic-tableware-wholesale/" lang="th">
              ภาษาไทย (TH / LA)
            </Link>
            <Link href="/stock/hot-sale-by-ton-carton/">All Ton Lots</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Get FOB / CIF Quote ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>CHAOZHOU CLEARANCE WAREHOUSE → MALAYSIA · PHILIPPINES · BANGLADESH · BRUNEI · ASEAN</p>
          <h1>Clearance Ceramic Tableware, Cheap White Plates by the Ton &amp; Bulk Hotelware for Southeast Asia</h1>
          <p className={styles.badges}>White Plates &amp; Hotelware from $228/ton at 28+ tons · Per-Piece from $0.17 · 60-Mug Cartons</p>
          <p>
            JOZING Ceramics ({company.legalName}, ceramic experience since 2003) supplies factory-clearance{" "}
            <strong>wholesale ceramic tableware</strong>, cheap <strong>white ceramic plates by the ton</strong>,{" "}
            <strong>hotel porcelain dinnerware</strong> and carton-packed <strong>coffee mugs</strong> directly from our
            6,000 m² Chaozhou warehouse to medium and large B2B buyers across{" "}
            <strong>Malaysia, the Philippines, Bangladesh, Brunei, Thailand, Vietnam, Indonesia, Laos and Myanmar</strong>.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Quote on WhatsApp ↗
            </a>
            <a href="#quote" className={styles.secondaryButton}>
              Send Container / Ton Brief →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Download 2026 PDF Catalog
            </a>
          </div>
          <p className={styles.heroCaption}>
            <strong>Pembeli Malaysia &amp; Brunei:</strong> Kami membekalkan <em>pinggan mangkuk borong</em>, pinggan
            putih hotel dan cawan kopi terus dari gudang China ke Pelabuhan Klang, Pulau Pinang &amp; Muara.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image src={hero.image} alt="Clearance white ceramic plates and hotel tableware by the ton for Southeast Asia" width={760} height={700} priority />
          <p className={styles.heroCaption}>
            Code {hero.code}: cheap white assorted ceramic plates, bowls &amp; dishes sold by the ton at $258/ton for 1–9 tons or $228/ton for 28+ tons.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. Clearance White Ceramic Plates &amp; Hotel Tableware Sold by the Ton</h2>
        <p>
          Designed for high-volume importers, factory-outlet/local-grade wholesalers and hotel supply distributors
          loading 20GP or 40HQ containers from southern China—short sea transit to ASEAN ports keeps landed cost low.
        </p>
        <p className={styles.disclaimer}>
          Published USD warehouse prices; Incoterm (FOB China / CIF destination port), current lot photos, net vs. gross
          weight basis and Form E options are confirmed in your quotation.
        </p>
        <Table
          label="Clearance ceramic tableware and white hotelware by the ton"
          headers={["Stocklot (Code)", "Assortment", "Published USD Price / Ton", "Volume Tiers", "Best Fit"]}
          rows={tonRows}
        />

        <h2>2. Cheap White Ceramic Plates, Hotel Porcelain &amp; Dinner Sets (Per Piece / Set)</h2>
        <Table
          label="Wholesale white ceramic plates and dinner sets for ASEAN and Bangladesh"
          headers={["Product (Code)", "Dimensions", "Published USD Price", "MOQ / Tiers", "Target Buyer"]}
          rows={whiteHotelRows}
        />

        <h2>3. Bulk Coffee Mugs by the Carton &amp; Door-Gift Ceramic Cups</h2>
        <Table
          label="Wholesale ceramic mugs and door gift coffee cups"
          headers={["Product (Code)", "Capacity", "Published USD Price", "MOQ / Tiers", "Packing / Channel"]}
          rows={mugGiftRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <h2>Shipping Corridors Across Southeast &amp; South Asia (9 Markets)</h2>
          <div className={styles.tableWrap} role="region" aria-label="Southeast and South Asia shipping corridors" tabIndex={0}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Country</th>
                  <th scope="col">Primary Port / Corridor</th>
                  <th scope="col">B2B Notes &amp; Local Language Page</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Malaysia &amp; Brunei</strong></td>
                  <td>Port Klang, Penang, Pasir Gudang, Muara (Brunei)</td>
                  <td>Short transit from South China; popular for <em>pinggan mangkuk</em> wholesale, hotel whiteware &amp; gift-box door-gift mugs.</td>
                </tr>
                <tr>
                  <td><strong>Philippines</strong></td>
                  <td>Manila (North/South Harbor), Cebu, Davao</td>
                  <td>Strong demand for bulk ceramic plates, HORECA hotel dinnerware &amp; carton coffee mugs; LCL consolidators or 20GP/40HQ FCL.</td>
                </tr>
                <tr>
                  <td><strong>Bangladesh</strong></td>
                  <td>Port of Chattogram (Chittagong)</td>
                  <td>High demand for porcelain dinner sets, white plates &amp; ton stocklots; confirm L/C or T/T commercial terms on quotation.</td>
                </tr>
                <tr>
                  <td><strong>Vietnam</strong></td>
                  <td>Hai Phong, Ho Chi Minh (Cat Lai), overland border</td>
                  <td>
                    <Link href="/vi/bat-dia-nha-hang-gia-si/" lang="vi">
                      Xem trang tiếng Việt: Bát đĩa nhà hàng &amp; sứ trắng giá sỉ theo tấn →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td><strong>Indonesia</strong></td>
                  <td>Tanjung Priok (Jakarta), Tanjung Perak (Surabaya)</td>
                  <td>
                    <Link href="/id/grosir-piring-keramik-hotel/" lang="id">
                      Lihat halaman Bahasa Indonesia: Grosir piring keramik &amp; hotel →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td><strong>Thailand &amp; Laos</strong></td>
                  <td>Laem Chabang, Bangkok · Vientiane (via Thailand or China-Laos corridor)</td>
                  <td>
                    <Link href="/th/ceramic-tableware-wholesale/" lang="th">
                      ดูหน้าภาษาไทย: จานชามเซรามิค ราคาส่ง ขายเหมาเป็นตัน →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td><strong>Myanmar</strong></td>
                  <td>Port of Yangon or overland freight forwarder</td>
                  <td>Share your appointed forwarder or Yangon port details for FOB China or CIF container planning.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.labBox}>
            <h3>Food-Contact Test Reports &amp; Export Documentation</h3>
            <p>
              We supply commercial invoices, itemized packing lists and two published 2023 laboratory reports:{" "}
              <strong>SGS CANHG2307611901</strong> (porcelain soup plate; lead &lt;0.1 mg/L, cadmium &lt;0.01 mg/L)
              and <strong>ZTS23090909ZRCR1</strong> (&quot;Pass&quot; on submitted samples). Each report covers only the
              identified sample—confirm Form E, destination customs requirements or batch testing before placing your
              order. <Link href="/factory/test-reports/">View original SGS &amp; ZTS PDFs →</Link>
            </p>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="sea-faq">
        <h2 id="sea-faq">Frequently Asked Questions — Southeast &amp; South Asia Importers</h2>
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
            <p className={styles.eyebrow}>CHAOZHOU TO ASEAN &amp; SOUTH ASIA</p>
            <h2>Request Current Stocklot Photos, Carton CBM &amp; FOB/CIF Pricing</h2>
            <p>
              Send your destination port (Port Klang, Manila, Cebu, Chittagong, Muara, Yangon, Laem Chabang…), product
              codes and target volume (cartons, tons or 20GP/40HQ) for a fast B2B quotation.
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                Quote on WhatsApp ({company.whatsapp}) ↗
              </a>
            </p>
          </div>
          <InquiryForm locale="en" initialProduct="Southeast Asia clearance ceramic tableware by the ton" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>{company.address}</p>
          </div>
          <nav className={styles.footerLinks}>
            <Link href="/vi/bat-dia-nha-hang-gia-si/" lang="vi">
              Tiếng Việt
            </Link>
            <Link href="/id/grosir-piring-keramik-hotel/" lang="id">
              Bahasa Indonesia
            </Link>
            <Link href="/th/ceramic-tableware-wholesale/" lang="th">
              ภาษาไทย
            </Link>
            <Link href="/stock/hot-sale-by-ton-carton/">Stocklots by Ton</Link>
            <Link href="/stock/ceramic-plates/">Bulk Ceramic Plates</Link>
            <Link href="/inquiry-privacy/">Privacy</Link>
          </nav>
        </div>
      </footer>

      <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waFloat} aria-label="WhatsApp JOZING">
        <b>WA</b>
        <span>WhatsApp Quote</span>
      </a>
    </main>
  );
}
