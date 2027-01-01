import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ar/saudi-ceramic-tableware-mugs-wholesale/";
const pageTitle = "أكواب سيراميك وأطباق بورسلين بالجملة السعودية | JOZING";
const pageDescription =
  "جملة أكواب سيراميك (كرتون 60 كوب من $12.70)، أطباق بورسلين للمطاعم ($0.17+) ولوتات تصفية بالطن ($228/طن) من الصين إلى جدة والدمام والرياض مع تنسيق سابر.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20JOZING%D8%8C%20%D8%A3%D9%86%D8%A7%20%D9%85%D8%B3%D8%AA%D9%88%D8%B1%D8%AF%20%D8%A3%D9%88%20%D8%AA%D8%A7%D8%AC%D8%B1%20%D8%AC%D9%85%D9%84%D8%A9%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9%20(%D8%B5%D9%81%D8%AD%D8%A9%20ar%2Fsaudi-ceramic-tableware-mugs-wholesale).%20%D8%A7%D9%84%D9%85%D9%8A%D9%86%D8%A7%D8%A1%2F%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9%3A%20___%20%2F%20%D8%A7%D9%84%D9%83%D9%88%D8%AF%3A%20___%20%2F%20%D8%A7%D9%84%D9%83%D9%85%D9%8A%D8%A9%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "ar-SA": pagePath,
      ar: "/ar/restaurant-tableware/",
      "ar-EG": "/ar/egypt-porcelain-plates-wholesale/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "ar_SA",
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

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "أكواب سيراميك قهوة 12 أونصة مشكّلة بالكرتون (60 كوب/كرتون)",
    cells: ["350–400 مل (60/كرتون)", "$16.10 · $14.60 · $13.40 · $12.70 / كرتون", "6–39 · 40–99 · 100–999 · ≥1,000 كرتون", "محلات أبو 5 ريال ومجمعات التوفير"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "أكواب سيراميك محفّرة للقهوة 300–350 مل بالجملة",
    cells: ["50–55 كوب / كرتون", "$0.23 · $0.22 · $0.21 / كوب", "200–1,999 · 2,000–9,999 · ≥10,000", "تجار البطحاء وجدة والكافيهات"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "أكواب سيراميك بوهيمية 450 مل (5 نقوش هندسية)",
    cells: ["450 مل", "$0.45 · $0.42 · $0.39 / كوب", "200–999 · 1,000–4,899 · ≥4,900", "المقاهي المختصة ومتاجر الهدايا"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "كوب سيراميك أسود 450 مل بعلبة هدايا فاخرة",
    cells: ["450 مل مع علبة هدايا", "$0.52 · $0.51 · $0.49 / كوب", "200–499 · 500–999 · ≥1,000", "مواسم الهدايا والمتاجر الإلكترونية"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "طقم كوب قهوة/شاي أبيض 220 مل مع صحن",
    cells: ["220 مل + صحن", "$0.45 · $0.40 · $0.35 / طقم", "200–999 · 1,000–4,999 · ≥5,000", "الفنادق والمقاهي وتجهيز المطاعم"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "فناجين إسبريسو بورسلين أبيض 90 مل مع صحن بالطن",
    cells: ["90 مل بورسلين", "$808.80 · $779.40 · $735.30 / طن", "1–27 · 28–99 · ≥100 طن", "محامص القهوة وموزعو الكافيهات"],
  },
];

const plateTonRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "زبديات صوص ورامكين سيراميك أبيض مضلّع (9 و10 سم)",
    cells: ["9 سم · 10 سم", "$0.10–$0.12 / قطعة", "≥200 قطعة", "المطاعم والمخابز ومحلات التوفير"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "صحون وأطباق سيراميك بيضاء اقتصادية (16.5 و20 سم)",
    cells: ["16.5 سم · 20 سم", "$0.17–$0.23 / قطعة", "≥200 قطعة", "مجمعات أبو 5 ريال والمطاعم"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "طبق عشاء بورسلين/سيراميك أبيض لامع 23.5 سم",
    cells: ["23.5 سم دائري", "$0.38 · $0.36 · $0.34 / قطعة", "200–999 · 1,000–4,999 · ≥5,000", "تجهيز المطاعم والفنادق بالرياض وجدة"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "طبق فندقي بورسلين أبيض 26.9 سم (5 تصاميم)",
    cells: ["26.9 سم", "$0.51 / قطعة", "≥200 قطعة", "قاعات الأفراح والفنادق والمطاعم"],
  },
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "لوت تصفية أطباق وزبديات سيراميك بيضاء مشكّلة بالطن",
    cells: ["تشكيلة بيضاء اقتصادية", "$258 · $242 · $228 / طن", "1–9 · 10–27 · ≥28 طن", "أقل تكلفة للحاويات الكاملة 20GP/40HQ"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "بورسلين فندقي أبيض للمطاعم بالطن (أطباق وزبديات وسرافيس)",
    cells: ["بورسلين أبيض فندقي", "$460 · $450 · $435 / طن", "1–27 · 28–99 · ≥100 طن", "موزعو الفنادق وتجهيز المطاعم"],
  },
];

const faqs = [
  {
    q: "كيف أستورد أكواب السيراميك وأطباق البورسلين بالجملة من الصين إلى السعودية؟",
    a: "أرسل لنا أكواد المنتجات المطلوبة والكمية (بدءاً من 200 قطعة، 6 كراتين أكواب، أو لوتات بالطن) وميناء الوصول في المملكة (ميناء جدة الإسلامي، ميناء الملك عبدالعزيز بالدمام أو الميناء الجاف بالرياض). نرسل لك صوراً حديثة من مستودعنا في تشاوتشو بمساحة 6,000 متر مربع مع قائمة التعبئة (CBM والوزن الصافي/القائم) وعرض سعر FOB أو CIF.",
  },
  {
    q: "ماذا عن منصة سابر (SABER) والرمز المنسق الجمركي في السعودية؟",
    a: "الأسعار المنشورة بالدولار الأمريكي هي أسعار مرجعية في المنشأ (لا تشمل الشحن البحري، الرسوم الجمركية، ضريبة القيمة المضافة أو رسوم سابر). تُصنف أواني البورسلين عادةً تحت البند 6911.10 والسيراميك تحت 6912.00؛ يجب على المستورد في المملكة التحقق مع مخلصه الجمركي ومنصة سابر (SABER / SASO) من متطلبات شهادة المطابقة واختبار ملامسة الغذاء قبل شحن الحاوية.",
  },
  {
    q: "هل أكواب السيراميك الجاهزة في المخزون مخصصة للطباعة الحرارية (سبليميشن)؟",
    a: "لا، الأكواب الجاهزة في المخزون لا تحتوي على طبقة سبليميشن. إذا كنت تبحث عن أكواب مقاهي أو شركات بشعار مخصص (ثابت في غسالة الصحون)، نوفر تصنيع OEM/ODM بطباعة ديكال محروق في الفرن.",
  },
  {
    q: "هل تغني تقارير SGS و ZTS المنشورة في الموقع عن شهادة سابر السعودية؟",
    a: "لا. تنشر جوزينغ تقريرين مخبريين من عام 2023 باسم Xiamen Jozing Industrial Co., Ltd. (SGS CANHG2307611901 و ZTS23090909ZRCR1)، وهما يخصان العينات المفحوصة في 2023 فقط ولا يعدّان شهادة سابر تلقائية لكل شحنة؛ ننسّق معك ومع شركة الفحص قبل الشحن عند الحاجة.",
  },
];

function buildRowWa(code: string) {
  const msg = `مرحباً JOZING، أرغب بعرض سعر جملة للسعودية للكود ${code} (صفحة jozing.com${pagePath}). المدينة/الميناء: ___ / الكمية: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function SaudiCeramicWholesalePage() {
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const plateTonItems = plateTonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...mugItems, ...plateTonItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "ar-SA",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "أواني ومطاعم بالجملة", item: "https://www.jozing.com/ar/restaurant-tableware/" },
          { "@type": "ListItem", position: 3, name: "جملة أكواب وأطباق السعودية", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "أكواب سيراميك وأطباق بورسلين بالجملة من الصين للسعودية — JOZING",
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
    <main className={styles.page} lang="ar-SA" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>مستودع تشاوتشو (الصين) ← ميناء جدة الإسلامي · ميناء الدمام · الرياض · مكة والمدينة · الخبر</span>
          <span>
            <a href={`mailto:${company.email}`}>{company.email}</a> ·{" "}
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" dir="ltr">
              WhatsApp {company.whatsapp}
            </a>
          </span>
        </div>
      </div>

      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics الرئيسية">
            JOZING
            <span>CERAMICS · السعودية B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="التنقل لجملة السعودية">
            <Link href={pagePath} aria-current="page">
              السعودية (جملة)
            </Link>
            <Link href="/ar/restaurant-tableware/">أطباق بالطن (الخليج)</Link>
            <Link href="/ar/import-ceramic-china-wholesale/">دليل الاستيراد</Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/">مصر</Link>
            <Link href="/mena/wholesale-crockery-dubai/" lang="en">Dubai / GCC (EN)</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            اطلب عرض سعر ←
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>السعودية B2B · أكواب سيراميك بالجملة، أطباق بورسلين للمطاعم ولوتات بالطن</span>
          <h1>أكواب سيراميك وأطباق بورسلين بالجملة من الصين لتجار ومقاهي السعودية</h1>
          <p>
            استورد مباشرة من مستودعنا بمساحة 6,000 متر مربع في تشاوتشو لتجار الجملة في الرياض (البطحاء) وجدة (البلد)
            والدمام، محلات أبو 5 ريال، والمقاهي والفنادق: <strong>أكواب سيراميك بالجملة في كرتون 60 كوب من $12.70/كرتون (≥1,000 كرتون)</strong>،{" "}
            <strong>أكواب بوهيمية 450 مل ($0.39–$0.45)</strong>، <strong>أطباق بورسلين للمطاعم من $0.17–$0.51</strong>،{" "}
            و<strong>لوتات تصفية بالطن من $228/طن (≥28 طن)</strong> مع إمكانية دمج الحاويات 20GP/40HQ.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              اطلب صور المخزون وعرض سعر جدة/الدمام عبر واتساب
            </a>
            <a href="#akwab-saudi" className={styles.secondaryButton}>
              تصفح أسعار الأكواب والأطباق ↓
            </a>
            <Link href="/factory/test-reports/" className={styles.textLink} lang="en">
              تقارير فحص العينات 2023 SGS و ZTS ←
            </Link>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>من $12.70 / كرتون (60 كوب)</strong>
              <span>أكواب سيراميك 12 أونصة بالجملة (≥1,000 كرتون)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>من $0.17 – $0.51 / طبق</strong>
              <span>أطباق بورسلين بيضاء للمطاعم والفنادق</span>
            </div>
            <div className={styles.trustItem}>
              <strong>من $228 / طن (≥28 طن)</strong>
              <span>لوتات تصفية بيضاء لمحلات التوفير</span>
            </div>
            <div className={styles.trustItem}>
              <strong>شحن جدة / الدمام / الرياض</strong>
              <span>{company.legalName} (خبرة 2003؛ مسجلة 2017)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={mugItems[2].product.image}
            alt="أكواب سيراميك بالجملة 450 مل وأطباق بورسلين للمطاعم من الصين إلى السعودية — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>جاهز للتحميل من تشاوتشو:</strong> صور حديثة للمخزون، قائمة تعبئة بالأوزان وCBM للتنسيق المسبق مع
            مخلصك ومنصة سابر قبل شحن الحاوية.
          </figcaption>
        </figure>
      </section>

      <section id="akwab-saudi" className={styles.section}>
        <h2>1. أكواب سيراميك بالجملة، مجات الهدايا وأطقم القهوة والإسبريسو</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">المنتج وكود SKU</th>
                <th scope="col">السعة / التعبئة</th>
                <th scope="col">السعر المنشور (USD)</th>
                <th scope="col">الحد الأدنى / الشرائح</th>
                <th scope="col">القناة المناسبة بالسعودية</th>
                <th scope="col">عرض سعر</th>
              </tr>
            </thead>
            <tbody>
              {mugItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image src={item.product.image} alt={item.label} width={52} height={52} className={styles.productThumb} loading="lazy" />
                      <div className={styles.productMeta}>
                        <Link href={`/products/${item.slug}/`}>{item.label}</Link>
                        <small dir="ltr">{item.product.code}</small>
                      </div>
                    </div>
                  </td>
                  <td>{item.cells[0]}</td>
                  <td className={styles.price} dir="ltr">{item.cells[1]}</td>
                  <td>{item.cells[2]}</td>
                  <td>{item.cells[3]}</td>
                  <td>
                    <a href={buildRowWa(item.product.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
                      اطلب سعر
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="atbaq-saudi" className={styles.section}>
        <h2>2. أطباق بورسلين للمطاعم والفنادق ولوتات التصفية بالطن</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">الصنف / اللوت SKU</th>
                <th scope="col">المقاس / التشكيلة</th>
                <th scope="col">السعر المنشور (USD)</th>
                <th scope="col">الحد الأدنى / الشرائح</th>
                <th scope="col">الاستخدام</th>
                <th scope="col">عرض سعر</th>
              </tr>
            </thead>
            <tbody>
              {plateTonItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image src={item.product.image} alt={item.label} width={52} height={52} className={styles.productThumb} loading="lazy" />
                      <div className={styles.productMeta}>
                        <Link href={`/products/${item.slug}/`}>{item.label}</Link>
                        <small dir="ltr">{item.product.code}</small>
                      </div>
                    </div>
                  </td>
                  <td>{item.cells[0]}</td>
                  <td className={styles.price} dir="ltr">{item.cells[1]}</td>
                  <td>{item.cells[2]}</td>
                  <td>{item.cells[3]}</td>
                  <td>
                    <a href={buildRowWa(item.product.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
                      اطلب سعر
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>ملاحظة جمركية للسعودية (سابر / SABER):</strong> الأسعار بالدولار في المنشأ (غير شاملة الشحن البحري أو
          الجمارك أو ضريبة القيمة المضافة). يرجى التحقق من متطلبات سابر والرمز الجمركي 6911.10 / 6912.00 قبل تحميل
          الحاوية.
        </p>
      </section>

      <section id="faq" className={styles.section}>
        <h2>3. الأسئلة الشائعة لمستوردي الأواني والأكواب في السعودية</h2>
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
            <span className={styles.eyebrow}>عرض سعر مباشر من المستودع · تشاوتشو ← السعودية</span>
            <h2>احصل على صور المخزون الحديثة وعرض سعر FOB/CIF لجدة أو الدمام</h2>
            <p>أرسل لنا المدينة أو الميناء، أكواد الأكواب أو الأطباق، والكمية التقريبية.</p>
            <ul>
              <li>
                <strong>واتساب الجملة:</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" dir="ltr">
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <strong>البريد:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <strong>الشركة:</strong> {company.legalName} (خبرة سيراميك منذ 2003؛ مسجلة 2017)
              </li>
            </ul>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="ar" initialProduct="أكواب سيراميك وأطباق بورسلين بالجملة (السعودية)" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">الرئيسية (EN)</Link>
            <Link href="/ar/restaurant-tableware/">أطباق بالطن (الخليج)</Link>
            <Link href="/ar/import-ceramic-china-wholesale/">دليل الاستيراد</Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/">مصر</Link>
            <Link href="/mena/wholesale-crockery-dubai/" lang="en">Dubai &amp; GCC</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل مع JOZING عبر واتساب للسعودية"
      >
        <b>WA</b>
        <span>واتساب السعودية</span>
      </a>
    </main>
  );
}
