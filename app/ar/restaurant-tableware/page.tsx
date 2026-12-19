import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "../../inquiry-form";
import { stockLots } from "../../page";
import { offerQuantity } from "../../offer-quantity";
import { productSlug } from "../../product-utils";
import styles from "../../es/vajilla-por-tonelada/page.module.css";

const arabicPath = "/ar/restaurant-tableware/";
const englishPath = "/stock/dinner-set-tableware/";
const frenchPath = "/fr/vaisselle-professionnelle/";

export const metadata: Metadata = {
  title: "أطباق بورسلين وأواني مائدة للمطاعم بالجملة | JOZING",
  description: "قارن بين الأطباق البيضاء الموحدة، وأكواب القهوة مع الصحون، ولوتات البورسلين المشكّلة بالطن. اطلب صور المخزون وقائمة التعبئة وعرض سعر من الصين.",
  alternates: { canonical: arabicPath, languages: { ar: arabicPath, en: englishPath, fr: frenchPath, "x-default": englishPath } },
};

const offers = [
  { code: "JZ-A11000036994605", title: "أطباق سيراميك بيضاء للمطاعم", unit: "طبق", detail: "طبق دائري قابل للتكديس بقطر 23.5 سم. إذا كنت تجهز قاعة طعام، حدّد عدد الأطباق المطلوبة من المقاس نفسه والعدد الإضافي لتعويض الكسر." },
  { code: "STOCK · 12", title: "أكواب قهوة مع صحونها", unit: "طقم", detail: "سعة الكوب 220 مل. يتكوّن الطقم من كوب وصحن. حدّد عدد الأطقم الكاملة المطلوبة، واسأل عن عدد الأطقم في الكرتون." },
  { code: "JZ-A1601694009977", title: "بورسلين فندقي أبيض مشكّل بالطن", unit: "طن", detail: "دفعة تجمع أطباقاً وزبديات وأطباق تقديم. اطلب صور الدفعة الحالية وتوزيع القطع حسب الشكل والوزن الصافي للخزف قبل حساب تكلفة القطعة." },
];

export default function ArabicTableware() {
  return <main lang="ar" dir="rtl" className={styles.page}>
    <header className={styles.nav}><Link href="/" lang="en" dir="ltr" aria-label="JOZING، الصفحة الرئيسية بالإنجليزية">JOZING<span>CERAMICS</span></Link><a href="#quote">اطلب عرض سعر</a></header>
    <section className={styles.section}>
      <h1 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", lineHeight: 1.45 }}>أواني مائدة وأطباق بورسلين للمطاعم بالجملة</h1>
      <p>لأصحاب المطاعم والفنادق وتجار الجملة: اختر من مخزون جوزينغ في الصين أطباقاً من موديل واحد، أو أكواباً مع صحونها، أو تشكيلة بورسلين تباع بالطن. إذا كنت تبحث عن صحون تقديم، فاذكر هل تحتاج إلى أطباق فردية أم إلى أطباق مشتركة للمائدة، وحدّد المقاس وعدد القطع عند طلب السعر.</p>
      <p><a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf">تنزيل كتالوج المخزون بالإنجليزية (PDF)</a></p>
      <div className={styles.grid}>{offers.map(offer => {
        const item = stockLots.find(product => product.code === offer.code);
        if (!item) return null;
        const minimum = offerQuantity(item.stock);
        return <article key={offer.code}><Image src={item.image} alt={offer.title} width={520} height={440} /><div>
          <h2 style={{ fontSize: "1.4rem" }}>{offer.title}</h2><p>{offer.detail}</p>
          <p>مرجع الصنف <bdi>{offer.code}</bdi><br />الحد الأدنى للطلب {minimum ? minimum.minValue.toLocaleString("ar") + " " + offer.unit : item.stock}</p>
          <Link href={`/products/${productSlug(item.name)}/`}>عرض تفاصيل الصنف بالإنجليزية</Link>
        </div></article>;
      })}</div>
    </section>
    <section className={styles.process}>
      <h2>ماذا تحتاج لمقارنة عرضين؟</h2><div>
        <p>لطلب أطباق موحّدة، اذكر القطر وعدد القطع من كل مقاس وما إذا كنت ستحتاج إلى إعادة طلب الموديل نفسه. نؤكد توفر الكمية والموديل عند التسعير.</p>
        <p>مثلاً، لخدمة 100 ضيف في الوقت نفسه بطبق رئيسي وطبق حلوى لكل ضيف، اطلب تسعير 100 طبق من كل نوع، ثم أضف احتياطي الكسر الذي تحتاجه. حدّد قطر كل نوع وعدد القطع في الكرتون. وفي الدفعة المشكّلة بالطن، راجع عدد الأطباق من كل مقاس قبل حساب عدد الضيوف الذين تكفيهم الدفعة.</p>
        <p>للطلب بالطن، اطلب الوزن الصافي للخزف والوزن الإجمالي بعد التعبئة وأبعاد الكراتين. إذا أردت عرضاً يشمل الشحن، اذكر ميناء الوصول، مثل جبل علي أو جدة أو الإسكندرية، ومدينة التسليم إذا كانت مختلفة.</p>
      </div>
    </section>
    <section id="quote" className={styles.quote}><div><h2>طلب عرض سعر بالجملة</h2><p>أرسل مرجع الصنف والكمية ووحدة الشراء وبلد الوصول. يمكنك أيضاً طلب قائمة التعبئة وصور الدفعة قبل تأكيد الطلب.</p></div><InquiryForm locale="ar" initialProduct="أواني مائدة للمطاعم بالجملة" compact /></section>
    <footer className={styles.footer}><span dir="ltr">JOZING Ceramics</span><Link lang="en" href={englishPath}>Wholesale dinnerware in English</Link><Link lang="fr" href={frenchPath}>Vaisselle professionnelle en français</Link></footer>
  </main>;
}
