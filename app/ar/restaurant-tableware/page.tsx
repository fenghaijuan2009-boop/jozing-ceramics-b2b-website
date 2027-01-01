import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const arabicPath = "/ar/restaurant-tableware/";
const englishPath = "/stock/dinner-set-tableware/";
const frenchPath = "/fr/vaisselle-professionnelle/";

const pageTitle = "أطباق سيراميك وبورسلين بالجملة بالطن | تصفية | JOZING";
const pageDescription =
  "جملة أطباق وصحون السيراميك الأبيض وأواني المطاعم بالطن والكرتون من الصين لمحلات التخفيضات في السعودية والإمارات ومصر والخليج.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20JOZING%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%B9%D8%B1%D8%B6%20%D8%B3%D8%B9%D8%B1%20%D8%A8%D8%A7%D9%84%D8%AC%D9%85%D9%84%D8%A9%20%D9%84%D8%A3%D8%B7%D8%A8%D8%A7%D9%82%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A7%D9%85%D9%8A%D9%83%20%D9%88%D8%A7%D9%84%D8%A8%D9%88%D8%B1%D8%B3%D9%84%D9%8A%D9%86%20%D8%A8%D8%A7%D9%84%D8%B7%D9%86%20%D8%A3%D9%88%20%D8%A7%D9%84%D9%83%D8%B1%D8%AA%D9%88%D9%86%20(ar%2Frestaurant-tableware).%20%D8%A7%D9%84%D8%AF%D9%88%D9%84%D8%A9%2F%D8%A7%D9%84%D9%85%D9%8A%D9%86%D8%A7%D8%A1%3A%20___%20%2F%20%D8%A7%D9%84%D9%83%D9%85%D9%8A%D8%A9%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: arabicPath,
    languages: {
      ar: arabicPath,
      "ar-SA": "/ar/saudi-ceramic-tableware-mugs-wholesale/",
      "ar-EG": "/ar/egypt-porcelain-plates-wholesale/",
      en: englishPath,
      fr: frenchPath,
      "x-default": englishPath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${arabicPath}`,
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

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "دفعة تصفية أطباق وصحون وزبديات سيراميك بيضاء مشكّلة",
    cells: ["تشكيلة بيضاء (أطباق وزبديات)", "$258 · $242 · $228 / طن", "1–9 · 10–27 · ≥28 طن", "محلات أبو 5 ريال و1–10 درهم"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "لوت صحون وزبديات سيراميك بيضاء مقاسات كبيرة بالطن",
    cells: ["أطباق بيضاء (60–70 قطعة/كرتون)", "$299 · $284 · $269 / طن", "1–14 · 15–27 · ≥28 طن", "مستوردو الحاويات وتجار الجملة"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "أطباق سيراميك بيضاء نقية مقاس 8–16 بوصة بالطن",
    cells: ["أطباق مسطحة ومجوفة بيضاء", "$430 · $418 · $398 / طن", "1–27 · 28–99 · ≥100 طن", "المطاعم وتجهيز الحفلات"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "أواني وبورسلين فندقي أبيض مشكّل للمطاعم بالطن",
    cells: ["أطباق فندقية وزبديات وسرافيس", "$460 · $450 · $435 / طن", "1–27 · 28–99 · ≥100 طن", "الفنادق وموزعو مستلزمات المطاعم"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "أطباق بورسلين سوداء للمطاعم والكافيهات بالطن",
    cells: ["تشكيلة أطباق وزبديات سوداء", "$515 · $485 · $455 / طن", "1–14 · 15–27 · ≥28 طن", "المطاعم الحديثة والكافيهات"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "لوت سيراميك ملون مشكّل (أطباق وزبديات وأكواب) بالطن",
    cells: ["تشكيلة ملونة (60–70 قطعة/كرتون)", "$588 · $559 · $529 / طن", "1–4 · 5–27 · ≥28 طن", "أسواق الجملة ومحلات التوفير"],
  },
];

const plateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "زبديات صوص ورامكين سيراميك بيضاء مضلعة (9 و10 سم)",
    cells: ["9 سم · 10 سم", "$0.10–$0.12 / قطعة", "≥200 قطعة", "المطاعم والمخابز ومحلات التوفير"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "أطباق سيراميك بيضاء سادة ومقسمة بسعر تصفية",
    cells: ["16.5 سم · 20 سم", "$0.17–$0.23 / قطعة", "≥200 قطعة", "محلات التخفيضات والإعاشة"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "أطباق وزبديات بورسلين أبيض بحافة مضلعة للفنادق",
    cells: ["20.6 سم · 25.9 سم", "$0.22 · $0.42 / قطعة", "≥200 قطعة", "مستلزمات الفنادق والمطاعم"],
  },
  {
    slug: "white-square-pierced-ceramic-plates-in-two-lattice-designs",
    label: "أطباق تقديم سيراميك بيضاء مربعة مفرغة (19 و27 سم)",
    cells: ["19 سم · 27 سم مربع", "$0.32–$0.56 / قطعة", "≥200 قطعة", "تقديم الحلويات والبوفيهات"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "أطباق عشاء سيراميك بيضاء لامعة مقاس 23.5 سم",
    cells: ["23.5 سم دائري", "$0.38 · $0.36 · $0.34 / قطعة", "200–999 · 1,000–4,999 · ≥5,000", "الموديل الأساسي لمطاعم الجملة"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "أطباق رئيسية بورسلين مقاس 26.9 سم (5 تصميمات)",
    cells: ["26.9 سم", "$0.51 / قطعة", "≥200 قطعة", "الفنادق وقاعات الأفراح"],
  },
];

const mugRows: Row[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "أكواب قهوة سيراميك بارزة الملمس (300–350 مل)",
    cells: ["300–350 مل", "$0.23 · $0.22 · $0.21 / قطعة", "200–1,999 · 2,000–9,999 · ≥10,000", "50–55 كوب / كرتون"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "أكواب قهوة سيراميك مشكّلة 12 أونصة بالكرتون",
    cells: ["350–400 مل", "$16.10 · $14.60 · $13.40 · $12.70 / كرتون", "6–39 · 40–99 · 100–999 · ≥1,000 كرتون", "60 كوب / كرتون"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "طقم كوب قهوة أبيض مع صحن 220 مل للمقاهي",
    cells: ["220 مل (كوب + صحن)", "$0.45 · $0.40 · $0.35 / طقم", "200–999 · 1,000–4,999 · ≥5,000 طقم", "الكافيهات والفنادق"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "فناجين إسبريسو وقهوة بورسلين أبيض 90 مل مع صحن بالطن",
    cells: ["90 مل بورسلين أبيض", "$808.80 · $779.40 · $735.30 / طن", "1–27 · 28–99 · ≥100 طن", "فناجين بالجملة للمقاهي والتجار"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "طقم صحون بورسلين أزرق نورديك 4 قطع في علبة",
    cells: ["طقم 4 قطع", "$2.32 / طقم", "≥200 طقم", "محلات الأدوات المنزلية والتخفيضات"],
  },
];

const faqs = [
  {
    q: "كيف أطلب أطباق وصحون سيراميك بالطن أو بالكرتون من مخزون جوزينغ الجاهز؟",
    a: "اختر رموز الأصناف المطلوبة من الجداول أعلاه وأرسل لنا الكمية (بالطن أو عدد الكراتين أو القطع) وميناء الوصول مثل جدة أو الدمام أو جبل علي أو الإسكندرية. نؤكد لك المخزون المتاح فعلياً مع صور حديثة وقائمة التعبئة (Packing List) والوزن الصافي والإجمالي قبل أي دفعة.",
  },
  {
    q: "هل تصلح لوتات التصفية بالطن لمحلات أبو 5 ريال في السعودية ومحلات 1–10 درهم في الإمارات؟",
    a: "نعم، الكثير من سلاسل التخفيضات وتجار الجملة يدمجون لوتات الصحون والزبديات البيضاء بالطن (تبدأ من $228 للطن عند طلب 28 طناً فأكثر) مع كراتين أكواب القهوة (60 كوباً في الكرتون بدءاً من $12.70 للكرتون) والأطباق الفردانية من $0.17 للقطعة لتحقيق أقل تكلفة للقطعة الواحدة.",
  },
  {
    q: "ما الفرق بين الوزن الصافي للخزف والوزن الإجمالي عند الشراء بالطن؟",
    a: "الطن المتري يساوي 1,000 كجم، لكن يجب دائماً التأكد كتابياً في عرض السعر هل السعر محسوب على الوزن الصافي للخزف أم الوزن الإجمالي شاملاً الكراتين، ومعرفة العدد التقريبي للقطع والمقاسات لحساب تكلفة الطبق الواحد بدقة.",
  },
  {
    q: "هل يمكن تحميل حاوية واحدة 20 قدم أو 40 قدم مشكّلة بين أطباق بالطن وأكواب بالكرتون؟",
    a: "نعم، يمكن تجميع عدة أصناف جاهزة من مستودعنا في تشاوتشو (6,000 متر مربع) داخل حاوية واحدة بشرط استيفاء الحد الأدنى لكل صنف ومراعاة الحد الأقصى للحمولة الوزنّية للحاوية (Payload) لأن السيراميك من البضائع الثقيلة.",
  },
  {
    q: "ماذا عن متطلبات سابر (SABER) في السعودية أو نظام التسجيل المسبق (ACI) في مصر؟",
    a: "الأسعار المنشورة هي أسعار مرجعية للبضاعة بالدولار ولا تشمل الشحن أو الجمارك أو رسوم شهادات المطابقة المحلية. نوفر الفاتورة التجارية وقائمة التعبئة وشهادة المنشأ ومستندات التصدير المعتادة، ويتولى المستورد التنسيق مع المخلص الجمركي لإتمام متطلبات SABER/SASO أو ACI قبل الشحن.",
  },
  {
    q: "هل تتوفر تقارير فحص مخبرية لسلامة ملامسة الغذاء؟",
    a: "تنشر جوزينغ تقريرين مخبريين لعام 2023 باسم شركة Xiamen Jozing Industrial Co., Ltd.: تقرير SGS (رقم CANHG2307611901 وفق معيار ISO 6486-1 لعينة طبق شوربة بورسلين) وتقرير ZTS (رقم ZTS23090909ZRCR1 وفق التوجيه الأوروبي 84/500/EEC لعينتي كوب أبيض وطبق ملون). هذه التقارير خاصة بالعينات المفحوصة فقط ولا تُعد شهادة شاملة لكل المخزون؛ يرجى التأكد مع مختص التخليص من الحاجة لفحص دفعة خاصة قبل الطلب.",
  },
];

function buildRowWa(code: string) {
  const msg = `مرحباً JOZING، أرغب في عرض سعر وصور وقائمة تعبئة للصنف ${code} (صفحة jozing.com${arabicPath}). الدولة/الميناء: ___ / الكمية: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function ArabicTableware() {
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const plateItems = plateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...tonItems, ...plateItems, ...mugItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${arabicPath}`,
        inLanguage: "ar",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "المخزون الجاهز", item: "https://www.jozing.com/stock/" },
          { "@type": "ListItem", position: 3, name: "أطباق سيراميك وأواني مطاعم بالجملة", item: `https://www.jozing.com${arabicPath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "أطباق وصحون سيراميك وبورسلين بالجملة بالطن والكرتون من JOZING",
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
    <main className={styles.page} lang="ar" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>من مصنع تشاوتشو بالصين ← السعودية · الإمارات · مصر · الكويت · قطر · عُمان · الأردن · العراق</span>
          <span dir="ltr">
            <a href={`mailto:${company.email}`}>{company.email}</a> ·{" "}
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
              WhatsApp {company.whatsapp}
            </a>
          </span>
        </div>
      </div>

      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" className={styles.brand} dir="ltr" aria-label="JOZING Ceramics الرئيسية">
            JOZING
            <span>CERAMICS · B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="التنقل باللغة العربية">
            <Link href={arabicPath} aria-current="page">
              أطباق ومستلزمات مطاعم
            </Link>
            <Link href="/ar/import-ceramic-china-wholesale/">استيراد بالطن من الصين</Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/">مصر وشمال أفريقيا</Link>
            <Link href="/mena/wholesale-crockery-dubai/" lang="en" dir="ltr">
              Dubai &amp; GCC (EN)
            </Link>
            <Link href="/fr/grossiste-vaisselle-maroc-maghreb/" lang="fr" dir="ltr">
              Maroc &amp; Maghreb (FR)
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            اطلب عرض سعر الآن ←
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>مخزون تصفية جاهز من الصين · بيع بالطن والكرتون لتجار الجملة</span>
          <h1>
            أطباق وصحون سيراميك وبورسلين بالجملة بالطن والكرتون لمحلات التخفيضات والمطاعم
          </h1>
          <p>
            مباشرة من مستودعنا في تشاوتشو (6,000 متر مربع): لوتات تصفية أطباق وصحون وزبديات سيراميك بيضاء تبدأ من{" "}
            <strong dir="ltr">$228/ton</strong> عند طلب 28 طنًا فأكثر، أطباق فردانية من <strong dir="ltr">$0.17</strong> للقطعة، زبديات رامكين
            من <strong dir="ltr">$0.10</strong>، وأكواب قهوة سيراميك بالكرتون (60 كوباً/كرتون) من{" "}
            <strong dir="ltr">$12.70</strong> للكرتون. مخصص لمحلات أبو 5 ريال و1–10 درهم وتجار الجملة وموردي المطاعم
            والفنادق.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              تواصل واتساب للحصول على الأسعار والصور الحديثة
            </a>
            <a href="#ton-lots" className={styles.secondaryButton}>
              استعرض أسعار الطن والكرتون ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              تنزيل كتالوج 2026 (PDF)
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong dir="ltr">$228 / طن</strong> عند طلب 28 طنًا فأكثر
              <span>أطباق وزبديات سيراميك بيضاء تصفية (≥28 طن)</span>
            </div>
            <div className={styles.trustItem}>
              <strong dir="ltr">من $12.70 / كرتون</strong>
              <span>60 كوب قهوة سيراميك 12 أونصة في الكرتون</span>
            </div>
            <div className={styles.trustItem}>
              <strong>مستودع تشاوتشو 6,000 م²</strong>
              <span>تحميل حاويات 20 قدم و40 قدم مشكّلة للشحن البحري</span>
            </div>
            <div className={styles.trustItem}>
              <strong>خبرة منذ 2003</strong>
              <span>شركة Xiamen Jozing Industrial (مسجلة 2017)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={tonItems[0].product.image}
            alt="أطباق وصحون سيراميك بيضاء بالجملة بالطن من مصنع جوزينغ في الصين لمحلات التخفيضات والمطاعم"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>لوتات تصفية ومخزون جاهز:</strong> نؤكد الصور الحديثة للمخزون والوزن الصافي والإجمالي وقائمة التعبئة
            قبل حجز الحاوية.
          </figcaption>
        </figure>
      </section>

      <div className={styles.section}>
        <div className={styles.disclaimer}>
          <strong>هل تبحث عن خطوات الاستيراد بالطن والصحون الفردانية من الصين؟</strong> راجع صفحتنا المخصصة للمستوردين:{" "}
          <Link href="/ar/import-ceramic-china-wholesale/">
            دليل استيراد أواني وصحون السيراميك والبورسلين الفرداني بالجملة من الصين
          </Link>{" "}
          أو النسخة الإنجليزية لأسواق دبي والخليج:{" "}
          <Link href="/mena/wholesale-crockery-dubai/" lang="en" dir="ltr">
            Wholesale Crockery Dubai &amp; GCC (English)
          </Link>
          .
        </div>
      </div>

      <section id="ton-lots" className={styles.section}>
        <h2>1. لوتات أطباق وصحون سيراميك وبورسلين بالطن (تبدأ من $228/طن عند طلب 28 طنًا فأكثر)</h2>
        <p>
          الخيار الأكثر توفيراً لسلاسل التخفيضات (5 ريال / 1–10 درهم) ومستوردي الحاويات الكاملة وموردي مستلزمات المطاعم
          في الخليج ومصر. تأكد دائماً من أساس الوزن (صافي الخزف أم إجمالي بالكراتين) وتوزيع المقاسات في عرض السعر.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">الصنف والمرجع</th>
                <th scope="col">الوصف / التعبئة</th>
                <th scope="col">السعر المرجعي (USD/طن)</th>
                <th scope="col">شرائح الكمية</th>
                <th scope="col">أنسب قناة بيع</th>
                <th scope="col">استعلام</th>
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
                        <small dir="ltr">{item.product.code}</small>
                      </div>
                    </div>
                  </td>
                  <td>{item.cells[0]}</td>
                  <td className={styles.price} dir="ltr">
                    {item.cells[1]}
                  </td>
                  <td>{item.cells[2]}</td>
                  <td>{item.cells[3]}</td>
                  <td>
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.rowWa}
                    >
                      طلب سعر
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="plates" className={styles.section}>
        <h2>2. أطباق وصحون سيراميك بيضاء وزبديات رامكين بالقطعة (مقاسات محددة)</h2>
        <p>
          لتجهيز المطاعم والفنادق أو تجديد أرفف محلات الأدوات المنزلية بمقاسات ثابتة دون تشكيلة عشوائية، اختر من الصحون
          البيضاء المسطحة والمربعة والرامكين الجاهزة للشحن المشترك.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">المنتج والمرجع</th>
                <th scope="col">المقاس</th>
                <th scope="col">السعر المرجعي (USD)</th>
                <th scope="col">الحد الأدنى / الشرائح</th>
                <th scope="col">الاستخدام</th>
                <th scope="col">استعلام</th>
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
                        <small dir="ltr">{item.product.code}</small>
                      </div>
                    </div>
                  </td>
                  <td>{item.cells[0]}</td>
                  <td className={styles.price} dir="ltr">
                    {item.cells[1]}
                  </td>
                  <td>{item.cells[2]}</td>
                  <td>{item.cells[3]}</td>
                  <td>
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.rowWa}
                    >
                      طلب سعر
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mugs" className={styles.section}>
        <h2>3. أكواب قهوة سيراميك بالكرتون، فناجين بالطن وأطقم صحون</h2>
        <p>
          أضف كراتين أكواب القهوة (60 كوباً/كرتون) وفناجين البورسلين مع الصحون وأطقم السفرة المعبأة في علب لاستغلال
          الحجم العلوي داخل الحاوية وزيادة هامش الربح في التجزئة والمقاهي.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">المنتج والمرجع</th>
                <th scope="col">السعة / النوع</th>
                <th scope="col">السعر المرجعي (USD)</th>
                <th scope="col">الحد الأدنى / الشرائح</th>
                <th scope="col">التعبئة / القناة</th>
                <th scope="col">استعلام</th>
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
                        <small dir="ltr">{item.product.code}</small>
                      </div>
                    </div>
                  </td>
                  <td>{item.cells[0]}</td>
                  <td className={styles.price} dir="ltr">
                    {item.cells[1]}
                  </td>
                  <td>{item.cells[2]}</td>
                  <td>{item.cells[3]}</td>
                  <td>
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.rowWa}
                    >
                      طلب سعر
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>ملاحظة تسعير مهمة:</strong> الأسعار المعروضة هي أسعار مرجعية للكتالوج المنشور بالدولار الأمريكي وفق
          وحدة البيع والحد الأدنى لكل صنف، ويتم تأكيد توفر الكمية وتكلفة الشحن البحري FOB أو CIF كتابياً في عرض السعر
          الرسمي.
        </p>
      </section>

      <section id="ports" className={styles.section}>
        <h2>4. الشحن البحري للموانئ العربية وفحوصات الجودة</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>السعودية (جدة والدمام)</h3>
            <p>
              شحن حاويات 20GP و40HQ إلى ميناء جدة الإسلامي وميناء الملك عبدالعزيز بالدمام. نجهز الفاتورة وقائمة التعبئة
              ويتولى المستورد مطابقة منصة سابر (SABER) عبر مخلصه.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>الإمارات والخليج (جبل علي، الدوحة، الشويخ)</h3>
            <p>
              خطوط مباشرة إلى جبل علي في دبي للتوزيع وإعادة التصدير، وكذلك موانئ حمد بقطر والشويخ بالكويت وصحار بعُمان
              وخليفة بالبحرين.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>مصر والأردن والعراق</h3>
            <p>
              شحن إلى الإسكندرية والعين السخنة (يتولى المستورد المصري رقم ACID عبر نافذة)، والعقبة بالأردن، وميناء أم
              قصر بالعراق.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>تقارير SGS وZTS للعينات (2023)</h3>
            <p>
              راجع{" "}
              <Link href="/factory/test-reports/">
                تقرير SGS (CANHG2307611901) وتقرير ZTS (ZTS23090909ZRCR1)
              </Link>{" "}
              المنشورين بالنسخة الأصلية، وتأكد من نطاق انطباقهما أو الحاجة لفحص دفعة محددة لبلدك.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. الأسئلة الشائعة لتجار الجملة ومشتري المطاعم</h2>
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
            <span className={styles.eyebrow}>عرض سعر مباشر من مستودع تشاوتشو بالصين</span>
            <h2>اطلب صور المخزون الحالية وعرض سعر FOB أو CIF إلى مينائك</h2>
            <p>
              أرسل لنا رموز الأصناف والكمية المطلوبة (بالطن أو الكرتون أو القطعة) وميناء الوصول. سنعود إليك بالتوفر
              الفعلي وتفاصيل التعبئة وخطة تحميل الحاوية.
            </p>
            <ul>
              <li>
                <strong>واتساب:</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" dir="ltr">
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <strong>البريد الإلكتروني:</strong>{" "}
                <a href={`mailto:${company.email}`} dir="ltr">
                  {company.email}
                </a>
              </li>
              <li>
                <strong>الشركة:</strong> <span dir="ltr">{company.legalName}</span> (خبرة سيراميك منذ 2003، مسجلة 2017)
              </li>
            </ul>
            <p>
              صفحات مفيدة:{" "}
              <Link href="/ar/import-ceramic-china-wholesale/">دليل الاستيراد بالطن من الصين</Link> ·{" "}
              <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/" lang="en">
                حساب تكلفة القطعة من سعر الطن (EN)
              </Link>{" "}
              · <Link href="/factory/test-reports/">تقارير الفحص المخبرية</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="ar"
              initialProduct="أطباق سيراميك وبورسلين بالجملة بالطن والكرتون"
              compact
            />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span dir="ltr">© 2026 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">الرئيسية (EN)</Link>
            <Link href="/ar/import-ceramic-china-wholesale/">استيراد بالطن من الصين</Link>
            <Link href="/mena/wholesale-crockery-dubai/" lang="en">
              Dubai &amp; GCC Wholesale
            </Link>
            <Link href={englishPath} lang="en">
              Wholesale Dinnerware
            </Link>
            <Link href={frenchPath} lang="fr">
              Vaisselle en gros (FR)
            </Link>
            <Link href="/factory/test-reports/">تقارير SGS وZTS</Link>
          </div>
        </div>
      </footer>
      <a className={styles.waFloat} href={pageWhatsApp} target="_blank" rel="noopener noreferrer" aria-label="تواصل مع جوزينغ عبر واتساب">
        <b>WA</b>
        <span>واتساب طلب سعر</span>
      </a>
    </main>
  );
}
