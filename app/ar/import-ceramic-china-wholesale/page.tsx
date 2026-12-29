import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ar/import-ceramic-china-wholesale/";
const pageTitle = "استيراد أواني وصحون سيراميك بالجملة من الصين | JOZING";
const pageDescription =
  "دليل استيراد أطباق البورسلين الفرداني وصحون السيراميك وأكواب القهوة بالطن من الصين لتجار الجملة في السعودية والإمارات ومصر والأردن والعراق.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20JOZING%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D8%B3%D8%AA%D9%8A%D8%B1%D8%A7%D8%AF%20%D8%A3%D8%B7%D8%A8%D8%A7%D9%82%20%D8%A8%D9%88%D8%B1%D8%B3%D9%84%D9%8A%D9%86%20%D9%81%D8%B1%D8%AF%D8%A7%D9%86%D9%8A%20%D9%88%D8%B5%D8%AD%D9%88%D9%86%20%D8%B3%D9%8A%D8%B1%D8%A7%D9%85%D9%8A%D9%83%20%D8%A8%D8%A7%D9%84%D8%B7%D9%86%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B5%D9%8A%D9%86%20(ar%2Fimport-ceramic-china-wholesale).%20%D8%A7%D9%84%D8%AF%D9%88%D9%84%D8%A9%2F%D8%A7%D9%84%D9%85%D9%8A%D9%86%D8%A7%D8%A1%3A%20___%20%2F%20%D8%A7%D9%84%D9%83%D9%85%D9%8A%D8%A9%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      ar: pagePath,
      "ar-EG": "/ar/egypt-porcelain-plates-wholesale/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "ar_EG",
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

const clearanceRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "أطباق وصحون وزبديات سيراميك بيضاء فرداني بالطن (تصفية)",
    cells: ["تشكيلة بيضاء اقتصادية", "$258 · $242 · $228 / طن", "1–9 · 10–27 · ≥28 طن", "أقل سعر طن لمحلات التخفيضات"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "صحون وزبديات بيضاء مقاسات كبيرة بالطن (60–70 قطعة/كرتون)",
    cells: ["أطباق وبولات بيضاء", "$299 · $284 · $269 / طن", "1–14 · 15–27 · ≥28 طن", "تجار الجملة ومستوردو الحاويات"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "أطباق بيضاء صافية مقاس 8–16 بوصة بالطن",
    cells: ["أطباق بيضاء متنوعة", "$430 · $418 · $398 / طن", "1–27 · 28–99 · ≥100 طن", "أسواق الأدوات المنزلية والمطاعم"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "بورسلين فندقي أبيض بالطن (أطباق وسرافيس وزبديات)",
    cells: ["بورسلين أبيض فندقي", "$460 · $450 · $435 / طن", "1–27 · 28–99 · ≥100 طن", "موزعو الفنادق وتجهيز المطاعم"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "تشكيلة سيراميك ملون (أكواب وصحون وزبديات) بالطن",
    cells: ["60–70 قطعة / كرتون", "$588 · $559 · $529 / طن", "1–4 · 5–27 · ≥28 طن", "مجمعات التوفير والبيع الشعبي"],
  },
];

const fardaniCartonRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "زبدية صوص ورامكين سيراميك أبيض (9 و10 سم)",
    cells: ["9 سم · 10 سم", "$0.10–$0.12 / قطعة", "≥200 قطعة", "صنف سريع الدوران في محلات التوفير"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "أطباق بيضاء فرداني سادة ومقسمة (16.5 و20 سم)",
    cells: ["16.5 سم · 20 سم", "$0.17–$0.23 / قطعة", "≥200 قطعة", "بيع فرداني بسعر شعبي"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "طبق عشاء أبيض لامع 23.5 سم فرداني",
    cells: ["23.5 سم", "$0.38 · $0.36 · $0.34 / قطعة", "200–999 · 1,000–4,999 · ≥5,000", "أكثر مقاس طلباً بالجملة"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "كرتون 60 كوب قهوة سيراميك مشكّل 12 أونصة",
    cells: ["60 كوب / كرتون", "$16.10 · $14.60 · $13.40 · $12.70 / كرتون", "6–39 · 40–99 · 100–999 · ≥1,000 كرتون", "ملء فراغ الحاوية بأكواب رخيصة"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "أكواب قهوة سيراميك 300–350 مل بسعر المصنع",
    cells: ["50–55 كوب / كرتون", "$0.23 · $0.22 · $0.21 / قطعة", "200–1,999 · 2,000–9,999 · ≥10,000", "محلات الهدايا وأبو 5 ريال"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "أكواب ومجات سيراميك هدايا ثلاثية الأبعاد 3D",
    cells: ["54 كوب / كرتون (0.07 CBM)", "$0.42 · $0.38 · $0.33 / قطعة", "1,000–9,999 · 10,000–29,999 · ≥30,000", "متاجر الهدايا والتخفيضات"],
  },
];

const faqs = [
  {
    q: "ما هو أقل طلب لاستيراد أطباق البورسلين الفرداني وصحون السيراميك من الصين؟",
    a: "تبدأ لوتات التصفية بالطن من 1 طن لبعض الأصناف، بينما تبدأ أسعار الشرائح الكبرى من 10 أو 15 أو 28 طناً (حمولة حاوية تقريبية حسب الوزن المسموح). أما الأطباق الفردانية فتبدأ من 200 قطعة للصنف، وكراتين أكواب القهوة المشكّلة تبدأ من 6 كراتين (60 كوباً في الكرتون). يمكنك خلط عدة أصناف لتكوين شحنة مجدية للشحن البحري.",
  },
  {
    q: "كيف أحسب تكلفة الطبق الفرداني عند الشراء بالطن من تشاوتشو؟",
    a: "اطلب أولاً تأكيد الوزن الصافي للخزف مقابل الوزن الإجمالي بالكراتين والعدد التقديري للقطع الصالحة للبيع داخل الطن، ثم اقسم إجمالي تكلفة البضاعة والشحن والجمارك على عدد القطع الصالحة للبيع. على سبيل التوضيح الحسابي فقط (وليس عرض سعر): إذا كلّف لوت $600 وتضمّن 2,000 قطعة صالحة للبيع فإن تكلفة البضاعة قبل الشحن تكون $0.30 للقطعة.",
  },
  {
    q: "ما الرمز الجمركي (HS Code) المستخدم عادةً لاستيراد أطباق البورسلين والسيراميك؟",
    a: "يُستخدم البند الجمركي 6911.10 عادةً لأواني المائدة من البورسلين والصيني، والبند 6912.00 لأواني المائدة من السيراميك والخزف الآخر. يجب على المستورد مراجعة مخلصه الجمركي لتأكيد البند الجمركي الدقيق ونسبة الرسوم قبل الشحن.",
  },
  {
    q: "هل تتعاملون مع مكاتب الشحن والتجميع في قوانغتشو وإيوو؟",
    a: "يمكننا الشحن المباشر من مستودعنا في تشاوتشو بحاويات كاملة (20GP / 40HQ) بنظام FOB أو CIF، كما يمكن مناقشة التسليم إلى مستودع وكيل الشحن الخاص بك في قوانغتشو أو إيوو بعد تأكيد الكمية وأجرة النقل الداخلي كتابياً.",
  },
  {
    q: "ما الأوراق التي تقدمها جوزينغ للمخلص الجمركي في السعودية أو مصر أو الإمارات أو العراق؟",
    a: "نقدم الفاتورة التجارية (Commercial Invoice) وقائمة التعبئة (Packing List) وبوليصة الشحن وشهادة المنشأ حسب الاتفاق في العرض. أما التسجيل المسبق مثل منصة سابر (SABER) في السعودية أو رقم ACID عبر نافذة (NAFEZA) في مصر أو شهادات الفحص المسبق الخاصة ببلد الوصول، فيتولى المستورد التأكد من شروطها وترتيبها قبل تحميل الحاوية.",
  },
  {
    q: "هل يمكن فحص بضاعة التصفية قبل الشحن للتأكد من نسبة الكسر وجودة التزجيج؟",
    a: "نعم، نرحب بزيارة مستودعنا في تشاوتشو أو إرسال شركة فحص مستقلة لمعاينة الدفعة الفعلية ومراجعة معايير الفرز والتعبئة قبل الدفع النهائي والتحميل، ولا تعتمد على صور العينات وحدها عند شراء لوتات التصفية.",
  },
];

function buildRowWa(code: string) {
  const msg = `مرحباً JOZING، أريد استيراد الصنف ${code} من الصين (صفحة jozing.com${pagePath}). البلد/الميناء: ___ / الكمية المطلوبة: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function ArabicImportChinaWholesalePage() {
  const tonItems = clearanceRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const cartonItems = fardaniCartonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...tonItems, ...cartonItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "ar",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "أواني مطاعم بالجملة", item: "https://www.jozing.com/ar/restaurant-tableware/" },
          { "@type": "ListItem", position: 3, name: "استيراد أواني وسيراميك من الصين", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "أطباق بورسلين فرداني ولوتات سيراميك بالطن للاستيراد من الصين — JOZING",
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
          <span>استيراد مباشر من تشاوتشو (عاصمة السيراميك بالصين) ← السعودية · مصر · الإمارات · الأردن · العراق</span>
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
            <span>CERAMICS · CHINA STOCK</span>
          </Link>
          <nav className={styles.navLinks} aria-label="التنقل لاستيراد السيراميك من الصين">
            <Link href="/ar/restaurant-tableware/">أطباق ومستلزمات مطاعم</Link>
            <Link href={pagePath} aria-current="page">
              استيراد بالطن من الصين
            </Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/">مصر وشمال أفريقيا</Link>
            <Link href="/mena/wholesale-crockery-dubai/" lang="en" dir="ltr">
              Dubai &amp; GCC (EN)
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            اطلب قائمة التصفية ←
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>دليل المستوردين وتجار الجملة · استيراد أدوات منزلية وسيراميك من الصين</span>
          <h1>
            استيراد صحون وأواني السيراميك والبورسلين بالجملة من الصين بالطن والكرتون
          </h1>
          <p>
            موجّه لمستوردي الأدوات المنزلية بالجملة، وتجار <strong>أطباق البورسلين الفرداني</strong> في مصر والأردن
            والعراق، وسلاسل التخفيضات في السعودية والإمارات. اشترِ مباشرة من مخزون التصفية الجاهز في تشاوتشو بدءاً من{" "}
            <strong dir="ltr">$228/ton</strong> عند طلب 28 طنًا فأكثر للصحون البيضاء المشكّلة و<strong dir="ltr">$12.70</strong> لكرتون 60
            كوب قهوة، مع شفافية كاملة في الوزن والتعبئة قبل الشحن.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              اطلب أسعار الحاوية وصور المخزون عبر واتساب
            </a>
            <a href="#steps" className={styles.secondaryButton}>
              خطوات الاستيراد والتخليص ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              تحميل الكتالوج (PDF)
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong dir="ltr">$228 – $588 / طن</strong> (سعر 228 دولارًا يخص التشكيلة البيضاء من 28 طنًا)
              <span>لوتات تصفية بيضاء، فندقية، سوداء وملونة</span>
            </div>
            <div className={styles.trustItem}>
              <strong dir="ltr">$0.10 – $0.38 / قطعة</strong>
              <span>أطباق فرداني ورامكين أبيض بكميات تبدأ من 200 قطعة</span>
            </div>
            <div className={styles.trustItem}>
              <strong>تجميع 20GP / 40HQ</strong>
              <span>دمج الصحون الثقيلة بالأسفل مع كراتين الأكواب بالأعلى</span>
            </div>
            <div className={styles.trustItem}>
              <strong>فحص قبل التحميل</strong>
              <span>متاح معاينة البضاعة أو إرسال شركة فحص في تشاوتشو</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={tonItems[0].product.image}
            alt="استيراد أطباق بورسلين فرداني وصحون سيراميك بالجملة بالطن من الصين عبر مستودع جوزينغ"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>تعبئة تصدير من تشاوتشو:</strong> نوضح لك عدد القطع في الكرتون وأبعاد الكرتون والوزن الصافي والإجمالي
            قبل تثبيت الطلب.
          </figcaption>
        </figure>
      </section>

      <section id="ton-clearance" className={styles.section}>
        <h2>1. عروض لوتات السيراميك والبورسلين بالطن للاستيراد المباشر</h2>
        <p>
          قارن شرائح الطن الجاهزة في مخزوننا، واضغط على «طلب سعر» للحصول على الصور الحديثة وتوزيع المقاسات وتكلفة الشحن
          إلى ميناء بلدك.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">اللوت ورمز الصنف</th>
                <th scope="col">نوع التشكيلة</th>
                <th scope="col">السعر المرجعي (USD/طن)</th>
                <th scope="col">شرائح الطن</th>
                <th scope="col">الميزة للمستورد</th>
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

      <section id="fardani" className={styles.section}>
        <h2>2. أطباق فرداني وأكواب قهوة بالكرتون لمحلات التخفيضات وأسواق الجملة</h2>
        <p>
          مثالية لتجار الجملة الباحثين عن <strong>أطباق بورسلين فرداني</strong> بمقاسات واضحة وأكواب قهوة سيراميك رخيصة
          بالكرتون (60 كوباً/كرتون) لإكمال حمولة الحاوية.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">الصنف والمرجع</th>
                <th scope="col">المقاس / التعبئة</th>
                <th scope="col">السعر المرجعي (USD)</th>
                <th scope="col">الحد الأدنى / الشرائح</th>
                <th scope="col">نقطة البيع</th>
                <th scope="col">استعلام</th>
              </tr>
            </thead>
            <tbody>
              {cartonItems.map((item) => (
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

      <section id="steps" className={styles.section}>
        <h2>3. خطوات استيراد أواني السيراميك من الصين في 4 مراحل واضحة</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>تحديد الأصناف والميناء</h3>
            <p>
              أرسل رموز المنتجات والكمية المستهدفة (طن أو كرتون أو حاوية 20GP/40HQ) مع اسم الميناء (جدة، الدمام، جبل
              علي، الإسكندرية، العين السخنة، العقبة أو أم قصر).
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>مراجعة الصور والوزن الصافي</h3>
            <p>
              تستلم صوراً حديثة للمخزون وقائمة تعبئة مبدئية توضح الوزن الصافي والإجمالي وحجم الكرتون (CBM) لحساب تكلفة
              القطعة بدقة.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>التأكد من أوراق الجمارك</h3>
            <p>
              راجع مع مخلصك الجمركي البند الجمركي (6911.10 / 6912.00) ومتطلبات بلدك مثل SABER في السعودية أو ACID في مصر،
              وطالع{" "}
              <Link href="/factory/test-reports/">تقارير SGS وZTS لعينات 2023</Link> لتحديد مدى الحاجة لأي فحص إضافي.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>الفحص والتحميل البحري</h3>
            <p>
              بعد الفحص واعتماد عرض السعر المكتوب (FOB أو CIF)، يتم ترتيب تحميل الحاوية وإصدار الفاتورة وقائمة التعبئة
              وبوليصة الشحن.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>4. أسئلة المستوردين الشائعة حول الاستيراد من الصين</h2>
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
            <span className={styles.eyebrow}>مستودع جوزينغ تشاوتشو · تصدير مباشر للدول العربية</span>
            <h2>ابدأ طلبية الاستيراد واحصل على قائمة التصفية الحالية</h2>
            <p>
              شاركنا بلدك وميناء الوصول والأصناف المطلوبة (لوتات بالطن، أطباق فرداني، أو كراتين أكواب)، وسنرسل لك عرض
              السعر المحدّث وتفاصيل الشحن.
            </p>
            <ul>
              <li>
                <strong>واتساب مباشر:</strong>{" "}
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
                <strong>المصنع والشركة:</strong> <span dir="ltr">{company.legalName}</span> (خبرة منذ 2003، تسجيل 2017)
              </li>
            </ul>
            <p>
              روابط ذات صلة:{" "}
              <Link href="/ar/restaurant-tableware/">أطباق ومستلزمات مطاعم بالجملة</Link> ·{" "}
              <Link href="/mena/wholesale-crockery-dubai/" lang="en">
                Wholesale Crockery Dubai &amp; GCC (EN)
              </Link>{" "}
              · <Link href="/factory/test-reports/">تقارير الفحص المخبرية</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="ar"
              initialProduct="استيراد أطباق بورسلين فرداني وصحون سيراميك بالطن من الصين"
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
            <Link href="/ar/restaurant-tableware/">أطباق ومستلزمات مطاعم</Link>
            <Link href="/mena/wholesale-crockery-dubai/" lang="en">
              Dubai &amp; GCC Wholesale
            </Link>
            <Link href="/stock/hot-sale-by-ton-carton/" lang="en">
              Ton Stocklots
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
