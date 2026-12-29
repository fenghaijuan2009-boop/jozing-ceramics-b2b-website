import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ar/egypt-porcelain-plates-wholesale/";
const pageTitle = "اطباق بورسلين فرداني واطقم صيني جملة مصر | JOZING";
const pageDescription =
  "مصنع اطباق بورسلين فرداني واطقم صيني مودرن بالجملة بالطن والكرتون لمستوردي مصر وشمال أفريقيا (الإسكندرية والعين السخنة) مع تجهيز مستندات NAFEZA/ACID.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20JOZING%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D8%B3%D8%AA%D9%8A%D8%B1%D8%A7%D8%AF%20%D8%A7%D8%B7%D8%A8%D8%A7%D9%82%20%D8%A8%D9%88%D8%B1%D8%B3%D9%84%D9%8A%D9%86%20%D9%81%D8%B1%D8%AF%D8%A7%D9%86%D9%8A%20%D9%88%D8%A7%D8%B7%D9%82%D9%85%20%D8%B5%D9%8A%D9%86%D9%8A%20%D8%A8%D8%A7%D9%84%D8%AC%D9%85%D9%84%D8%A9%20%D9%84%D9%85%D8%B5%D8%B1%20(ar%2Fegypt-porcelain-plates-wholesale).%20%D8%A7%D9%84%D9%85%D9%8A%D9%86%D8%A7%D8%A1%20(%D8%A7%D9%84%D8%A5%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9%20%2F%20%D8%A7%D9%84%D8%B9%D9%8A%D9%86%20%D8%A7%D9%84%D8%B3%D8%AE%D9%86%D8%A9)%3A%20___%20%2F%20%D8%A7%D9%84%D9%83%D9%85%D9%8A%D8%A9%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "ar-EG": pagePath,
      "ar-LY": pagePath,
      "ar-MA": pagePath,
      "ar-DZ": pagePath,
      "ar-TN": pagePath,
      ar: "/ar/restaurant-tableware/",
      "fr-MA": "/fr/grossiste-vaisselle-maroc-maghreb/",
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

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "لوت اطباق بورسلين وسيراميك بيضاء فرداني بالطن (تصفية)",
    cells: ["تشكيلة بيضاء اقتصادية", "$258 · $242 · $228 / طن", "1–9 · 10–27 · ≥28 طن", "أقل سعر طن لتجار أبو النمرس والعتبة"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "اطباق وزبديات بيضاء مقاسات كبيرة بالطن (60–70 قطعة/كرتون)",
    cells: ["أطباق وبولات بيضاء", "$299 · $284 · $269 / طن", "1–14 · 15–27 · ≥28 طن", "مستوردو حاويات 20GP / 40HQ"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "بورسلين فندقي أبيض بالطن (اطباق وسرافيس وزبديات)",
    cells: ["بورسلين أبيض فندقي", "$460 · $450 · $435 / طن", "1–27 · 28–99 · ≥100 طن", "تجهيز الفنادق والقرى السياحية والمطاعم"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "تشكيلة سيراميك ملون (مجات واطباق وبولات) بالطن",
    cells: ["60–70 قطعة / كرتون", "$588 · $559 · $529 / طن", "1–4 · 5–27 · ≥28 طن", "محلات الأدوات المنزلية والتخفيضات"],
  },
];

const fardaniRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "بولات صوص ورامكين سيراميك أبيض مضلع (9 و10 سم)",
    cells: ["9 سم · 10 سم", "$0.10–$0.12 / قطعة", "≥200 قطعة", "تجار الفرداني والمطاعم والحلواني"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "اطباق بيضاء فرداني سادة ومقسمة (16.5 و20 سم)",
    cells: ["16.5 سم · 20 سم", "$0.17–$0.23 / قطعة", "≥200 قطعة", "أسرع حركة في أسواق الجملة"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "اطباق وبولات بورسلين أبيض بحافة مضلعة (20.6 و25.9 سم)",
    cells: ["20.6 سم · 25.9 سم", "$0.22 · $0.42 / قطعة", "≥200 قطعة", "اطباق بورسلين مودرن للفنادق"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "طبق عشاء أبيض لامع 23.5 سم فرداني",
    cells: ["23.5 سم", "$0.38 · $0.36 · $0.34 / قطعة", "200–999 · 1,000–4,999 · ≥5,000", "أكثر مقاس مبيعاً بالجملة"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "اطباق بورسلين رئيسية 26.9 سم (5 تصميمات)",
    cells: ["26.9 سم", "$0.51 / قطعة", "≥200 قطعة", "الفنادق وقاعات الأفراح والمطاعم"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "طقم اطباق بورسلين مودرن أزرق نورديك 4 قطع في علبة",
    cells: ["طقم 4 قطع في علبة", "$2.32 / طقم", "≥200 طقم", "معارض جهاز العرائس والأدوات المنزلية"],
  },
];

const mugTeaRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "كرتون 60 مج قهوة سيراميك مشكّل 12 أونصة",
    cells: ["60 مج / كرتون", "$16.10 · $14.60 · $13.40 · $12.70 / كرتون", "6–39 · 40–99 · 100–999 · ≥1,000 كرتون", "تكميل فراغ الحاوية بأقل سعر مج"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "طقم فنجان قهوة وشاي أبيض 220 مل مع طبق",
    cells: ["220 مل (فنجان + طبق)", "$0.45 · $0.40 · $0.35 / طقم", "200–999 · 1,000–4,999 · ≥5,000 طقم", "الكافيهات والفنادق وتجار الجملة"],
  },
  {
    slug: "wholesale-white-porcelain-tea-set-with-900ml-teapot-six-cups-and-tray",
    label: "طقم شاي بورسلين أبيض (براد 900 مل + 6 فناجين + صينية)",
    cells: ["براد + 6 فناجين + صينية", "$2.99 · $2.84 · $2.54 / طقم", "48–103 · 104–299 · ≥300 طقم", "محلات الهدايا والأدوات المنزلية"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "مجات سيراميك هدايا ثلاثية الأبعاد 3D",
    cells: ["54 مج / كرتون (0.07 CBM)", "$0.42 · $0.38 · $0.33 / قطعة", "1,000–9,999 · 10,000–29,999 · ≥30,000", "محلات الهدايا والسلاسل التجارية"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "مج أسود أبراج 450 مل بعلبة هدايا فاخرة",
    cells: ["450 مل بعلبة", "$0.52 · $0.51 · $0.49 / قطعة", "200–499 · 500–999 · ≥1,000 قطعة", "هدايا ومواسم"],
  },
];

const faqs = [
  {
    q: "كيف أستورد اطباق بورسلين فرداني أو اطقم صيني بالجملة من الصين إلى مصر (نظام نافذة NAFEZA و ACID)؟",
    a: "تبدأ العملية باختيار الأكواد والكميات من مخزوننا الجاهز (من 200 قطعة للصنف، أو 6 كراتين مجات، أو 1 طن فأكثر للوتات بالطن)، ثم نرسل لك الفاتورة المبدئية وقائمة التعبئة (Packing List) مع البنود الجمركية المعتادة (6911.10 للبورسلين و6912.00 للسيراميك) حتى يستخرج المستورد رقم ACID عبر منصة نافذة (NAFEZA) قبل الشحن، ثم نرفع المستندات عبر CargoX بالتنسيق مع مخلصك الجمركي.",
  },
  {
    q: "ما هو دور الهيئة العامة للرقابة على الصادرات والواردات (GOEIC) عند استيراد أدوات المائدة لمصر؟",
    a: "تخضع أدوات المائدة الخزفية والبورسلين المستوردة للسوق المصري لاشتراطات الجمارك والهيئة العامة للرقابة على الصادرات والواردات (GOEIC) وقرارات تسجيل المصانع أو الفحص المسبق حسب نوع الاستيراد (تجارى أم فندقي/سياحي). الأسعار المنشورة لدينا بالدولار لا تشمل الشحن أو الجمارك أو رسوم المطابقة المحلية؛ يرجى التأكد من كافة المتطلبات مع مخلصك الجمركي قبل تأكيد الطلب.",
  },
  {
    q: "ما الفرق في التكلفة بين شراء اطباق بورسلين فرداني بالقطعة والشراء بالطن لتجار الجملة في أبو النمرس والعتبة؟",
    a: "الأطباق الفردانية بالقطعة (بدءاً من $0.17 للطبق السادة و$0.34 للطبق 23.5 سم عند طلب 5,000+ قطعة) تضمن لك مقاساً موحداً وشكلاً مطابقاً لإعادة التوريد للفنادق أو معارض الأدوات المنزلية. أما لوتات التصفية بالطن ($258/طن من 1–9 طن وتنخفض إلى $228/طن عند طلب 28 طناً فأكثر لصنف STOCK · 15) فتعطي أقل تكلفة ممكنة للقطعة لتجار الجملة الكبار ومستوردي الحاويات.",
  },
  {
    q: "هل توفرون تقارير فحص لسلامة ملامسة الغذاء (الرصاص والكادميوم)؟",
    a: "تنشر جوزينغ تقريرين مخبريين لعام 2023 باسم Xiamen Jozing Industrial Co., Ltd. وهما تقرير SGS (CANHG2307611901 وفق ISO 6486-1 لعينة طبق شوربة بورسلين) وتقرير ZTS (ZTS23090909ZRCR1 وفق التوجيه الأوروبي 84/500/EEC لعينتي كوب أبيض وطبق ملون). هذه التقارير خاصة بالعينات المفحوصة عام 2023 فقط وليست شهادة عامة لكل المخزون؛ يمكن ترتيب فحص مستقل على دفعتك قبل الشحن عند الحاجة.",
  },
  {
    q: "ما الموانئ التي تشحنون إليها في مصر وليبيا وشمال أفريقيا؟",
    a: "نقدم عروض FOB الصين أو CIF إلى ميناء الإسكندرية، ميناء العين السخنة، ميناء بورسعيد وميناء دمياط في مصر، بالإضافة إلى ميناء مصراتة وبنغازي في ليبيا، وموانئ الدار البيضاء وطنجة المتوسط والجزائر وتونس.",
  },
  {
    q: "هل يمكن خلط اطباق فرداني، اطقم شاي، وكراتين مجات داخل حاوية واحدة 20 أو 40 قدم؟",
    a: "نعم، مستودعنا في تشاوتشو (6,000 متر مربع) يتيح لك تجميع عدة أصناف جاهزة في حاوية واحدة مشكّلة مع الالتزام بالحد الأدنى لكل صنف وبأقصى وزن مسموح للحاوية، كما يمكن إرسال شركة فحص مستقلة للمعاينة قبل التحميل.",
  },
];

function buildRowWa(code: string) {
  const msg = `مرحباً JOZING، أريد عرض سعر وصور وقائمة تعبئة للصنف ${code} لمصر / شمال أفريقيا (صفحة jozing.com${pagePath}). الميناء (الإسكندرية / العين السخنة / مصراتة): ___ / الكمية: ___`;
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
            <th scope="col">استعلام</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((item, idx) => {
            const p = getEsProduct(item.slug);
            return (
              <tr key={`${item.slug}-${idx}`}>
                <td>
                  <div className={styles.productCell}>
                    <Image src={p.image} alt={item.label} width={52} height={52} className={styles.productThumb} loading="lazy" />
                    <div className={styles.productMeta}>
                      <Link href={`/products/${item.slug}/`}>{item.label}</Link>
                      <small dir="ltr">{p.code}</small>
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
                  <a href={buildRowWa(p.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
                    طلب سعر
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

export default function EgyptNorthAfricaPorcelainWholesalePage() {
  const hero = getEsProduct("factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging");
  const allSlugs = Array.from(new Set([...tonRows, ...fardaniRows, ...mugTeaRows].map((r) => r.slug)));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "ar-EG",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "أفريقيا بالجملة", item: "https://www.jozing.com/africa/wholesale-crockery/" },
          { "@type": "ListItem", position: 3, name: "اطباق بورسلين واطقم صيني جملة مصر", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "اطباق بورسلين فرداني واطقم صيني جملة من الصين إلى مصر وشمال أفريقيا — JOZING",
        numberOfItems: allSlugs.length,
        itemListElement: allSlugs.map((slug, idx) => {
          const p = getEsProduct(slug);
          return { "@type": "ListItem", position: idx + 1, name: `${p.name} (${p.code})`, url: `https://www.jozing.com/products/${slug}/` };
        }),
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
          <span>تصدير مباشر من مستودع تشاوتشو بالصين (6,000 م²) ← مصر (الإسكندرية · العين السخنة · بورسعيد) · ليبيا · شمال أفريقيا</span>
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
            <span>CERAMICS · EGYPT &amp; NORTH AFRICA</span>
          </Link>
          <nav className={styles.navLinks} aria-label="التنقل لمصر وأفريقيا">
            <Link href={pagePath} aria-current="page">
              مصر وشمال أفريقيا
            </Link>
            <Link href="/ar/import-ceramic-china-wholesale/">استيراد بالطن (عربي)</Link>
            <Link href="/ar/restaurant-tableware/">أواني مطاعم (الخليج)</Link>
            <Link href="/fr/grossiste-vaisselle-maroc-maghreb/" lang="fr" dir="ltr">
              Maroc &amp; Maghreb (FR)
            </Link>
            <Link href="/africa/wholesale-crockery/" lang="en" dir="ltr">
              Africa Hub (EN)
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            اطلب قائمة أسعار مصر ←
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>مصنع ومخزون مباشر بالصين ← مستوردو مصر (أبو النمرس · العتبة · النزهة · الإسكندرية) وشمال أفريقيا</span>
          <h1>اطباق بورسلين فرداني واطقم صيني مودرن بالجملة بالطن والكرتون لمستوردي مصر وشمال أفريقيا</h1>
          <p>
            مخصص لمستوردي الأدوات المنزلية وتجار الجملة وموردي الفنادق في مصر وليبيا وشمال أفريقيا الباحثين عن{" "}
            <strong>مصنع اطباق بورسلين</strong> مباشر بدون وسطاء: لوتات تصفية بيضاء بالطن بسعر{" "}
            <strong dir="ltr">$258/ton</strong> (من 1–9 طن) وتصل إلى <strong dir="ltr">$228/ton</strong> عند طلب 28
            طناً فأكثر، <strong>اطباق بورسلين فرداني</strong> بمقاسات محددة بدءاً من <strong dir="ltr">$0.17</strong>{" "}
            للقطعة، <strong>طقم اطباق بورسلين مودرن</strong>، وكراتين 60 مج قهوة تبدأ من{" "}
            <strong dir="ltr">$16.10</strong> للكرتون وتصل إلى <strong dir="ltr">$12.70/carton</strong> عند 1,000+
            كرتون.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              اطلب أسعار الحاوية وصور المخزون واتساب
            </a>
            <a href="#egypt-ports" className={styles.secondaryButton}>
              شروط الشحن وNAFEZA / ACID ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              تحميل كتالوج 2026 (PDF)
            </a>
          </div>
          <p className={styles.heroCaption}>
            البيع للجملة والمستوردين فقط (بدءاً من 200 قطعة للصنف أو 6 كراتين مجات أو 1 طن للوتات) — لا يوجد بيع قطاعي
            بالقطعة الواحدة.
          </p>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={hero.image}
            alt="اطباق بورسلين فرداني واطقم صيني بالجملة بالطن من مستودع جوزينغ لمستوردي مصر"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>الرمز {hero.code}:</strong> لوت أطباق وزبديات بيضاء بالطن من $258/طن (1–9 طن) إلى $228/طن (≥28
            طن) مع تأكيد صور الدفعة والوزن الصافي/الإجمالي قبل الشحن.
          </figcaption>
        </figure>
      </section>

      <section id="ton-lots" className={styles.section}>
        <h2>1. اسعار لوتات اطباق البورسلين والسيراميك بالطن (للحاويات وتجار الجملة)</h2>
        <p>
          للمستوردين وتجار الجملة في أسواق أبو النمرس والعتبة والموسكي والنزهة الجديدة والإسكندرية وطرابلس/بنغازي،
          توفر لوتات التصفية بالطن أقل تكلفة شراء للقطعة داخل حاويات 20GP و40HQ.
        </p>
        <p className={styles.disclaimer}>
          الأسعار المنشورة بالدولار الأمريكي (USD) مرجعية للبضاعة في الصين ولا تشمل الشحن البحري أو الجمارك المصرية؛
          يتم تأكيد التوفر الفعلي وأساس الوزن (صافي مقابل إجمالي) وحجم الكرتون (CBM) كتابياً في عرض السعر.
        </p>
        <Table
          label="اسعار لوتات اطباق البورسلين بالطن لمصر"
          headers={["اللوت ورمز الصنف", "نوع التشكيلة", "السعر المرجعي (USD/طن)", "شرائح الطن", "أنسب قناة بيع"]}
          rows={tonRows}
        />

        <h2>2. اطباق بورسلين فرداني واطقم صيني مودرن بالقطعة والطقم</h2>
        <p>
          لمن يبحث عن <strong>اماكن بيع اطباق بورسلين</strong> بمقاسات موحدة للفنادق والمطاعم ومعارض جهاز العرائس
          والأدوات المنزلية — اطلب مقاسك المحدد مباشرة من تشاوتشو.
        </p>
        <Table
          label="اسعار اطباق بورسلين فرداني واطقم مودرن"
          headers={["الصنف والمرجع", "المقاس / التكوين", "السعر المرجعي (USD)", "الحد الأدنى / الشرائح", "الاستخدام"]}
          rows={fardaniRows}
        />

        <h2>3. كراتين مجات سيراميك (60 مج/كرتون) وأطقم شاي وفناجين</h2>
        <Table
          label="اسعار كراتين المجات وأطقم الشاي لمصر وشمال أفريقيا"
          headers={["الصنف والمرجع", "السعة / التعبئة", "السعر المرجعي (USD)", "الحد الأدنى / الشرائح", "نقطة البيع"]}
          rows={mugTeaRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section id="egypt-ports" className={styles.section}>
          <h2>4. الموانئ المصرية وشمال أفريقيا، نافذة (NAFEZA / ACID) والبنود الجمركية</h2>
          <div className={styles.stepGrid}>
            <div className={styles.stepCard}>
              <span>01</span>
              <h3>موانئ مصر الرئيسية</h3>
              <p>
                عروض FOB الصين أو CIF إلى <strong>ميناء الإسكندرية</strong>، <strong>العين السخنة</strong>،{" "}
                <strong>بورسعيد</strong> و<strong>دمياط</strong> بحاويات 20GP/40HQ مشكّلة.
              </p>
            </div>
            <div className={styles.stepCard}>
              <span>02</span>
              <h3>نظام نافذة (ACID) والبنود الجمركية</h3>
              <p>
                نصدر فاتورة مبدئية وقائمة تعبئة واضحة بالبنود المعتادة (<strong>HS 6911.10</strong> للبورسلين و
                <strong>6912.00</strong> للسيراميك) لاستخراج رقم <strong>ACID</strong> ومراجعة اشتراطات{" "}
                <strong>GOEIC</strong> مع مخلصك الجمركي قبل التحميل.
              </p>
            </div>
            <div className={styles.stepCard}>
              <span>03</span>
              <h3>ليبيا والمغرب العربي</h3>
              <p>
                تغطية شحن بحري إلى <strong>مصراتة وبنغازي</strong> (ليبيا)، مع صفحات فرنسية مخصصة لمستوردي{" "}
                <Link href="/fr/grossiste-vaisselle-maroc-maghreb/" lang="fr" dir="ltr">
                  المغرب والجزائر وتونس (Casablanca / Alger / Radès)
                </Link>
                .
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
                الخاصين بالعينات المفحوصة عام 2023 فقط (ليسا شهادة عامة لكل لوت)، وأخبرنا مبكراً بأي فحص دفعة مطلوب.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section id="faq" className={styles.section}>
        <h2>5. أسئلة شائعة حول استيراد اطباق البورسلين واطقم الصيني لمصر وشمال أفريقيا</h2>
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
            <span className={styles.eyebrow}>عرض سعر مباشر من مستودع تشاوتشو ← مصر وشمال أفريقيا</span>
            <h2>اطلب صور المخزون الحالية وعرض سعر FOB أو CIF إلى مينائك</h2>
            <p>
              أرسل لنا رموز الأصناف والكمية (طن، كراتين أو حاوية 20GP/40HQ) وميناء الوصول (الإسكندرية، العين السخنة،
              بورسعيد، مصراتة...) لتلقي قائمة التعبئة وتفاصيل الوزن وCBM.
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                تواصل واتساب ({company.whatsapp}) ↗
              </a>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="ar"
              initialProduct="اطباق بورسلين فرداني واطقم صيني جملة لمصر وشمال أفريقيا"
              compact
            />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span dir="ltr">© 2026 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/ar/import-ceramic-china-wholesale/">استيراد بالطن (عربي)</Link>
            <Link href="/ar/restaurant-tableware/">أواني مطاعم (الخليج)</Link>
            <Link href="/fr/grossiste-vaisselle-maroc-maghreb/" lang="fr" dir="ltr">
              Maroc &amp; Maghreb (FR)
            </Link>
            <Link href="/africa/wholesale-crockery/" lang="en" dir="ltr">
              Africa Hub (EN)
            </Link>
            <Link href="/africa/east-africa-kenya-tanzania-crockery/" lang="en" dir="ltr">
              East Africa (KE / TZ)
            </Link>
            <Link href="/factory/test-reports/">تقارير SGS وZTS</Link>
          </div>
        </div>
      </footer>

      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل مع جوزينغ عبر واتساب"
      >
        <b>WA</b>
        <span>واتساب طلب سعر</span>
      </a>
    </main>
  );
}
