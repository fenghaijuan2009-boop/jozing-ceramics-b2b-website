import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/th/ceramic-tableware-wholesale/";
const pageTitle = "จานชามเซรามิค ราคาส่ง ขายเหมาเป็นตัน จากจีน | JOZING";
const pageDescription =
  "ขายส่งจานชามเซรามิค จานสีขาวราคาถูก และแก้วเซรามิคจากจีน ราคาเหมาเป็นตัน หรือยกลัง สำหรับผู้ค้าส่งและโรงแรมในไทยและลาว";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=%E0%B8%AA%E0%B8%A7%E0%B8%B1%E0%B8%AA%E0%B8%94%E0%B8%B5%20JOZING%20%E0%B8%AA%E0%B8%99%E0%B9%83%E0%B8%88%E0%B8%82%E0%B8%AD%E0%B9%83%E0%B8%9A%E0%B9%80%E0%B8%AA%E0%B8%99%E0%B8%AD%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B8%B2%E0%B8%88%E0%B8%B2%E0%B8%99%E0%B8%8A%E0%B8%B2%E0%B8%A1%E0%B9%80%E0%B8%8B%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%B4%E0%B8%84%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B8%B2%E0%B8%AA%E0%B9%88%E0%B8%87%20(th%2Fceramic-tableware-wholesale)%20%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%97%E0%B8%A8%2F%E0%B8%97%E0%B9%88%E0%B8%B2%E0%B9%80%E0%B8%A3%E0%B8%B7%E0%B8%AD%3A%20___%20%2F%20%E0%B8%A3%E0%B8%AB%E0%B8%B1%E0%B8%AA%E0%B8%AA%E0%B8%B4%E0%B8%99%E0%B8%84%E0%B9%89%E0%B8%B2%3A%20___%20%2F%20%E0%B8%88%E0%B8%B3%E0%B8%99%E0%B8%A7%E0%B8%99%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "th-TH": pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "th_TH",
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
    label: "ล็อตจานชามเซรามิคสีขาวคละแบบ (จาน ชาม ถาด)",
    cells: ["เซรามิคสีขาวคละแบบ", "$258 · $242 · $228 / ตัน", "1–9 · 10–27 · ≥28 ตัน", "ยืนยันตาม Packing List"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "ล็อตจานชามสีขาวขนาดใหญ่ ขายเหมาเป็นตัน",
    cells: ["จานและชามสีขาวคละ", "$299 · $284 · $269 / ตัน", "1–14 · 15–27 · ≥28 ตัน", "60–70 ชิ้น / ลัง"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "จานเซรามิคสีขาวล้วนคละขนาด 8\"–16\" ขายเป็นตัน",
    cells: ["จานสีขาว 8–16 นิ้ว", "$430 · $418 · $398 / ตัน", "1–27 · 28–99 · ≥100 ตัน", "ยืนยันตาม Packing List"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "จานชามพอร์ซเลนสีขาวสำหรับโรงแรม ขายเหมาเป็นตัน",
    cells: ["จาน ชาม ถาดโรงแรม", "$460 · $450 · $435 / ตัน", "1–27 · 28–99 · ≥100 ตัน", "ยืนยันตาม Packing List"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "ล็อตเซรามิคหลากสีคละแบบ (แก้ว ชาม จาน)",
    cells: ["ร้านขายส่งและร้านทุกอย่างราคาถูก", "$588 · $559 · $529 / ตัน", "1–4 · 5–27 · ≥28 ตัน", "60–70 ชิ้น / ลัง"],
  },
];

const plateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "ถ้วยอบ/ถ้วยน้ำจิ้มเซรามิคสีขาวลายริ้ว (9 และ 10 ซม.)",
    cells: ["9 ซม. · 10 ซม.", "$0.10–$0.12 / ชิ้น", "≥200 ชิ้น", "ร้านอาหาร บุฟเฟต์ เบเกอรี่"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "จานเซรามิคสีขาวเรียบและจานหลุมราคาส่ง",
    cells: ["16.5 ซม. · 20 ซม.", "$0.17–$0.23 / ชิ้น", "≥200 ชิ้น", "ร้านขายส่งและศูนย์อาหาร"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "จานพอร์ซเลนสีขาวขอบริ้วสำหรับโรงแรม",
    cells: ["8.1\" (20.6 ซม.) · 10.2\" (25.9 ซม.)", "$0.22 · $0.42 / ชิ้น", "≥200 ชิ้น", "โรงแรมและร้านอาหาร"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "จานเปล/จานข้าวเซรามิคสีขาวเงา 9.3 นิ้ว (23.5 ซม.)",
    cells: ["23.5 ซม.", "$0.38 · $0.36 · $0.34 / ชิ้น", "200–999 · 1,000–4,999 · ≥5,000 ชิ้น", "ร้านอาหาร จัดเลี้ยง และค้าส่ง"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "จานพอร์ซเลนสีขาวโรงแรม 10.6 นิ้ว (26.9 ซม.) 5 แบบ",
    cells: ["26.9 ซม.", "$0.51 / ชิ้น", "≥200 ชิ้น", "โรงแรมและโต๊ะจีน/งานเลี้ยง"],
  },
];

const mugRows: Row[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "แก้วเซรามิคมีลวดลายคละแบบ 300–350 มล. ราคาส่ง",
    cells: ["300–350 มล.", "$0.23 · $0.22 · $0.21 / ใบ", "200–1,999 · 2,000–9,999 · ≥10,000 ใบ", "50–55 ใบ / ลัง"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "แก้วเซรามิค 12 ออนซ์ คละแบบ ขายยกลัง (60 ใบ/ลัง)",
    cells: ["350–400 มล.", "$16.10 · $14.60 · $13.40 · $12.70 / ลัง", "6–39 · 40–99 · 100–999 · ≥1,000 ลัง", "60 ใบ / ลัง"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "แก้วมัคเซรามิค 3D รูปสัตว์น่ารัก (งานกิ๊ฟช็อป)",
    cells: ["300–400 มล.", "$0.42 · $0.38 · $0.33 / ใบ", "1,000–9,999 · 10,000–29,999 · ≥30,000 ใบ", "54 ใบ / ลัง (0.07 CBM)"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "ชุดแก้วกาแฟเซรามิคสีขาว 220 มล. พร้อมจานรอง",
    cells: ["220 มล.", "$0.45 · $0.40 · $0.35 / ชุด", "200–999 · 1,000–4,999 · ≥5,000 ชุด", "คาเฟ่ โรงแรม และร้านส่ง"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "แก้วเซรามิคสีดำลายจักรราศี 450 มล. พร้อมกล่องของขวัญ",
    cells: ["450 มล. + กล่อง", "$0.52 · $0.51 · $0.49 / ใบ", "200–499 · 500–999 · ≥1,000 ใบ", "ของขวัญและของชำร่วย"],
  },
];

const faqs = [
  {
    q: "ขั้นต่ำในการสั่งซื้อจานชามและแก้วเซรามิคราคาส่งจากจีนเท่าไร?",
    a: "สินค้าขายเป็นชิ้นส่วนใหญ่เริ่มต้นที่ 200 ชิ้นต่อรหัส แก้วเซรามิค 12 ออนซ์ขายยกลังเริ่มต้น 6 ลัง (60 ใบ/ลัง) และล็อตสต็อกล้างสต็อกขายเหมาเป็นตันเริ่มต้นที่ 1 ตัน ขายส่งเฉพาะ B2B ไม่จำหน่ายปลีกทีละชิ้น",
  },
  {
    q: "จัดส่งไปท่าเรือแหลมฉบัง กรุงเทพฯ หรือส่งต่อไป สปป.ลาว (เวียงจันทน์) ได้หรือไม่?",
    a: "ได้ครับ เราเสนอราคาทั้งแบบ FOB ท่าเรือจีน หรือ CIF ท่าเรือแหลมฉบัง / ท่าเรือกรุงเทพฯ สำหรับผู้ค้าส่งในไทย รวมถึงรองรับการจัดส่งเข้าโกดังชิปปิ้งของลูกค้าในกว่างโจวหรือเซินเจิ้นเพื่อส่งต่อทางเรือหรือทางบกเข้าไทยและ สปป.ลาว",
  },
  {
    q: "ราคาที่แสดงบนเว็บรวมค่าขนส่งและภาษีนำเข้าแล้วหรือยัง?",
    a: "ยังครับ ราคาเป็นราคาอ้างอิงสกุลเงินดอลลาร์สหรัฐ (USD) ณ คลังสินค้า ส่วนเงื่อนไขการส่งมอบ (FOB/CIF) ค่าขนส่ง เอกสาร Form E และสต็อกจริงจะยืนยันในใบเสนอราคาอย่างเป็นทางการ",
  },
  {
    q: "ซื้อจานชามเหมาเป็นตัน 1 ตันได้กี่ชิ้น?",
    a: "จำนวนชิ้นขึ้นอยู่กับขนาดและน้ำหนักของสินค้าในล็อต เช่น จานขนาดใหญ่จะได้จำนวนชิ้นต่อตันน้อยกว่าถ้วยหรือแก้ว เราจะส่งภาพถ่ายล็อตจริงและ Packing List ที่ระบุจำนวนชิ้น น้ำหนักสุทธิ และน้ำหนักรวมก่อนยืนยันสั่งซื้อ",
  },
  {
    q: "รับสกรีนโลโก้บนแก้วเซรามิคหรือจานโรงแรมหรือไม่?",
    a: "แก้วสต็อกพร้อมส่งในหน้านี้ไม่ได้เคลือบสำหรับงานซับลิเมชัน (Sublimation) แต่หากร้านกาแฟ โรงแรม หรือบริษัทต้องการสั่งทำแก้วหรือจานสกรีนโลโก้แบบอบความร้อนสูง (OEM/ODM) สามารถส่งโลโก้และจำนวนเพื่อขอใบเสนอราคาผลิตใหม่ได้",
  },
  {
    q: "มีเอกสารทดสอบความปลอดภัยสัมผัสอาหาร (ตะกั่วและแคดเมียม) หรือไม่?",
    a: "เราเผยแพร่รายงานผลทดสอบจากห้องปฏิบัติการอิสระปี 2023 จำนวน 2 ฉบับ ได้แก่ SGS CANHG2307611901 และ ZTS23090909ZRCR1 ซึ่งครอบคลุมเฉพาะตัวอย่างที่ส่งตรวจเท่านั้น หากลูกค้าต้องการผลตรวจเฉพาะล็อตหรือเอกสารนำเข้าเพิ่มเติม กรุณาแจ้งก่อนยืนยันคำสั่งซื้อ",
  },
];

function rowWa(code: string) {
  return `https://wa.me/8617825907898?text=${encodeURIComponent(
    `สวัสดี JOZING สนใจขอราคาส่งรหัส ${code} (หน้า jozing.com${pagePath}) ประเทศ/ท่าเรือ: ___ / จำนวน: ___`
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
            <th scope="col">ขอราคา</th>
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
                      <small>รหัส: {p.code}</small>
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

export default function ThailandWholesaleCeramicPage() {
  const hero = getEsProduct("manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs");
  const allSlugs = Array.from(new Set([...tonRows, ...plateRows, ...mugRows].map((r) => r.slug)));
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Southeast Asia B2B", item: "https://www.jozing.com/sea/wholesale-ceramic-tableware/" },
        { "@type": "ListItem", position: 3, name: "จานชามเซรามิคราคาส่ง (ไทย/ลาว)", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "จานชามเซรามิคราคาส่งและแก้วเซรามิคขายเหมาเป็นตันจากจีน",
      inLanguage: "th",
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
    <main lang="th" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>คลังสินค้า 6,000 ตร.ม. เมืองเฉาโจว ประเทศจีน → ผู้ค้าส่งรายใหญ่ ร้านขายจานเซรามิค และโรงแรมในไทยและลาว</span>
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
            <span>CERAMICS · ไทย &amp; ลาว B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="ตลาดเอเชียตะวันออกเฉียงใต้">
            <Link href={pagePath} aria-current="page">
              ภาษาไทย (ไทย / ลาว)
            </Link>
            <Link href="/sea/wholesale-ceramic-tableware/" lang="en">
              English (ASEAN)
            </Link>
            <Link href="/vi/bat-dia-nha-hang-gia-si/" lang="vi">
              Tiếng Việt
            </Link>
            <Link href="/id/grosir-piring-keramik-hotel/" lang="id">
              Indonesia
            </Link>
          </nav>
          <a href="#quote-th" className={styles.navCta}>
            ขอใบเสนอราคา ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>ขายส่งตรงจากคลังเฉาโจว ประเทศจีน → ประเทศไทย &amp; สปป.ลาว</p>
          <h1>จานชามเซรามิค ราคาส่ง จานสีขาวโรงแรม และแก้วเซรามิคขายเหมาเป็นตันจากจีน</h1>
          <p className={styles.badges}>เหมาเป็นตันเริ่มต้น $228/ตัน เมื่อสั่งตั้งแต่ 28 ตัน · จานขาวเริ่ม $0.17/ชิ้น · แก้วเซรามิคยกลัง 60 ใบ</p>
          <p>
            JOZING Ceramics ({company.legalName} ประสบการณ์ด้านเซรามิคตั้งแต่ปี 2003) เป็นแหล่งขายส่ง{" "}
            <strong>จานชามเซรามิคราคาโรงงาน</strong> สต็อกพร้อมส่ง จานเซรามิคสีขาวราคาถูกสำหรับโรงแรมและร้านอาหาร
            รวมถึง <strong>แก้วเซรามิค</strong> ขายยกลังและเหมาเป็นตัน จากคลังสินค้าขนาด 6,000 ตร.ม. ในเมืองเฉาโจว
            มณฑลกวางตุ้ง ประเทศจีน รองรับผู้นำเข้ารายใหญ่ในกรุงเทพฯ แหลมฉบัง เชียงใหม่ และ สปป.ลาว
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              ติดต่อขอภาพสต็อกทาง WhatsApp ↗
            </a>
            <a href="#quote-th" className={styles.secondaryButton}>
              กรอกฟอร์มขอใบเสนอราคา →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              ดาวน์โหลดแคตตาล็อก 2026 (PDF)
            </a>
          </div>
          <p className={styles.heroCaption}>
            จำหน่ายเฉพาะราคาส่ง B2B (ขั้นต่ำ 200 ชิ้น, 6 ลัง หรือ 1 ตัน) ไม่จำหน่ายปลีกทีละชิ้น
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image src={hero.image} alt="แก้วเซรามิคและจานชามเซรามิคราคาส่งจากจีน JOZING" width={760} height={700} priority />
          <p className={styles.heroCaption}>
            รหัส {hero.code}: แก้วเซรามิคลายริ้ว 300–350 มล. ราคาส่งเริ่มต้น $0.21–$0.23/ใบ (50–55 ใบ/ลัง)
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. ล็อตจานชามเซรามิคสีขาวและจานโรงแรม ขายเหมาเป็นตัน</h2>
        <p className={styles.disclaimer}>
          ราคาอ้างอิงเป็นเงินดอลลาร์สหรัฐ (USD) ณ คลังสินค้า เงื่อนไข FOB/CIF แหลมฉบัง ค่าขนส่ง และสต็อกปัจจุบันจะยืนยันในใบเสนอราคา
        </p>
        <Table
          label="ราคาจานชามเซรามิคขายเหมาเป็นตัน"
          headers={["ล็อตสินค้า (รหัส)", "รายละเอียดสินค้า", "ราคาต่อตัน (USD)", "ระดับปริมาณ", "การบรรจุ"]}
          rows={tonRows}
        />

        <h2>2. จานเซรามิคสีขาวและชุดจานโรงแรม (ขายส่งเป็นชิ้น ขั้นต่ำ 200 ชิ้น)</h2>
        <Table
          label="ราคาส่งจานเซรามิคสีขาวและจานโรงแรม"
          headers={["สินค้า (รหัส)", "ขนาด", "ราคาอ้างอิง (USD)", "ขั้นต่ำ / ระดับราคา", "กลุ่มลูกค้า"]}
          rows={plateRows}
        />

        <h2>3. ขายส่งแก้วเซรามิค ยกลัง 60 ใบ และแก้วของขวัญ 3D</h2>
        <Table
          label="ราคาขายส่งแก้วเซรามิคและแก้วกาแฟ"
          headers={["สินค้า (รหัส)", "ความจุ", "ราคาอ้างอิง (USD)", "ขั้นต่ำ / ระดับราคา", "การบรรจุ / ช่องทาง"]}
          rows={mugRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>การขนส่งจากจีนสู่ประเทศไทยและ สปป.ลาว</h2>
              <ul>
                <li>
                  <strong>ทางเรือเต็มตู้ (FCL 20GP / 40HQ):</strong> ส่งตรงท่าเรือ<strong>แหลมฉบัง</strong> หรือ{" "}
                  <strong>ท่าเรือกรุงเทพฯ</strong> เหมาะสำหรับผู้ค้าส่งที่สั่งซื้อเป็นตันหรือคละหลายรหัส
                </li>
                <li>
                  <strong>ส่งผ่านชิปปิ้ง (LCL / ทางรถ):</strong> เราสามารถส่งสินค้าเข้าโกดังชิปปิ้งของลูกค้าในกว่างโจว
                  หรือเซินเจิ้น เพื่อขนส่งเข้าไทยหรือต่อไปยัง<strong>เวียงจันทน์ (สปป.ลาว)</strong>
                </li>
                <li>
                  <strong>เอกสารนำเข้า:</strong> ออกใบกำกับสินค้า (Commercial Invoice) และ Packing List (จำนวนลัง
                  น้ำหนัก และ CBM) แจ้งล่วงหน้าหากต้องการสอบถามเงื่อนไขใบรับรองแหล่งกำเนิดสินค้า <strong>Form E</strong>
                </li>
              </ul>
            </div>

            <div className={styles.infoBox}>
              <h2>รายงานทดสอบความปลอดภัยอาหาร (SGS &amp; ZTS)</h2>
              <p>
                JOZING เผยแพร่รายงานผลทดสอบห้องปฏิบัติการปี 2023 จำนวน 2 ฉบับ ได้แก่{" "}
                <strong>SGS CANHG2307611901</strong> (จานก้นลึกพอร์ซเลน ค่าตะกั่ว &lt;0.1 mg/L และแคดเมียม &lt;0.01
                mg/L อ้างอิง ISO 6486-1) และ <strong>ZTS23090909ZRCR1</strong> (ผล &quot;Pass&quot; สำหรับตัวอย่างที่ส่งตรวจ)
                รายงานครอบคลุมเฉพาะตัวอย่างที่ทดสอบเท่านั้น{" "}
                <Link href="/factory/test-reports/">ดูเอกสาร PDF ต้นฉบับ (ภาษาอังกฤษ) →</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="th-faq">
        <h2 id="th-faq">คำถามที่พบบ่อย — นำเข้าจานชามและแก้วเซรามิคราคาส่ง</h2>
        <div className={styles.faqList}>
          {faqs.map((f) => (
            <article key={f.q} className={styles.faqItem}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="quote-th" className={styles.quoteSection}>
        <div className={styles.quoteGrid}>
          <div>
            <p className={styles.eyebrow}>ใบเสนอราคาตรงจากคลังสินค้าเฉาโจว</p>
            <h2>ขอภาพถ่ายสต็อกล่าสุด Packing List และราคา FOB / CIF</h2>
            <p>
              แจ้งท่าเรือหรือจังหวัดปลายทาง (แหลมฉบัง กรุงเทพฯ เวียงจันทน์ ฯลฯ) รหัสสินค้า และปริมาณที่ต้องการ (ลัง
              ตัน หรือตู้คอนเทนเนอร์) เพื่อให้ทีมส่งออกตอบกลับอย่างรวดเร็ว
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                แชท WhatsApp ({company.whatsapp}) ↗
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
                <strong>อีเมลส่งออก:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          </div>
          <InquiryForm locale="th" initialProduct="จานชามเซรามิคราคาส่ง ขายเหมาเป็นตัน" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>{company.address}</p>
          </div>
          <nav className={styles.footerLinks}>
            <Link href="/sea/wholesale-ceramic-tableware/" lang="en">
              Southeast Asia Hub (EN)
            </Link>
            <Link href="/vi/bat-dia-nha-hang-gia-si/" lang="vi">
              Vietnam (VI)
            </Link>
            <Link href="/id/grosir-piring-keramik-hotel/" lang="id">
              Indonesia (ID)
            </Link>
            <Link href="/stock/hot-sale-by-ton-carton/" lang="en">
              All Stocklots by Ton
            </Link>
            <Link href="/inquiry-privacy/">ความเป็นส่วนตัว</Link>
          </nav>
        </div>
      </footer>

      <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waFloat} aria-label="WhatsApp JOZING">
        <b>WA</b>
        <span>WhatsApp B2B</span>
      </a>
    </main>
  );
}
