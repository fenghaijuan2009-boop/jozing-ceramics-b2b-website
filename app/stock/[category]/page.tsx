import { PriceShortlist, hasShortlist } from "../price-shortlist";
import { MugLoadingPlan } from "../mug-loading-plan";
import Link from "next/link";
import { ProcurementNav } from "../../procurement-nav";
import type { Metadata } from "next";
import { ProductCard } from "../../product-card";
import { notFound } from "next/navigation";
import { stockLots } from "../../page";
import { stockCategories } from "../../stock-categories";
import { productSlug } from "../../product-utils";
import { SiteHeader, SiteFooter, PageHero } from "../../site-shell";

import { buyingPages } from "../buying-pages";
import { BuyingComparison } from "../../buying-comparison";
import { CatalogLink } from "../catalog-link";
import { CategoryBuyingChecklist } from "../../category-buying-checklist";

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return stockCategories.map(c => ({ category: c.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const item = stockCategories.find(c => c.slug === category);
  if (!item) notFound();
  const buying = buyingPages[category];
  const title = buying?.title ?? `${item.name} | JOZING Ready Stock`;
  const description = buying?.description ?? `Explore JOZING ${item.name.toLowerCase()}. Request current availability, wholesale quantities and export packing details.`;
  const image = stockLots.find(product => item.codes.includes(product.code))?.image ?? "/og.png";
  return { title, description, alternates: { canonical: `/stock/${item.slug}/`, ...(category === "hot-sale-by-ton-carton" && { languages: { en: "/stock/hot-sale-by-ton-carton/", es: "/es/vajilla-por-tonelada/", "x-default": "/stock/hot-sale-by-ton-carton/" } }), ...(category === "ceramic-mug-cup" && { languages: { en: "/stock/ceramic-mug-cup/", es: "/es/tazas-por-mayor/", "x-default": "/stock/ceramic-mug-cup/" } }), ...(category === "ceramic-plates" && { languages: { en: "/stock/ceramic-plates/", es: "/es/vajilla-por-mayor/", "x-default": "/stock/ceramic-plates/" } }), ...(category === "dinner-set-tableware" && { languages: { en: "/stock/dinner-set-tableware/", "en-AU": "/au/wholesale-crockery-australia/", "en-NZ": "/au/wholesale-crockery-australia/", fr: "/fr/vaisselle-professionnelle/", ar: "/ar/restaurant-tableware/", "x-default": "/stock/dinner-set-tableware/" } }) }, openGraph: { title, description, url: `https://www.jozing.com/stock/${item.slug}/`, images: [{ url: image, alt: item.name }] }, twitter: { card: "summary_large_image", title, description, images: [image] }, ...(item.codes.length ? {} : { robots: { index: false, follow: true } }) };
}
export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const item = stockCategories.find(c => c.slug === category);
  if (!item) notFound();
  const buying = buyingPages[category];
  const products = stockLots.filter(product => item.codes.includes(product.code));
  const selected = buying?.selections?.codes.flatMap(code => products.filter(p => p.code === code)) ?? [];
  const showPrices = hasShortlist(category) && selected.length > 0;
  const itemListSchema = { "@id": `https://www.jozing.com/stock/${category}/#items`, "@context": "https://schema.org", "@type": "ItemList", name: `JOZING ${item.name}`, numberOfItems: products.length, itemListElement: products.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, url: `https://www.jozing.com/products/${productSlug(product.name)}/` })) };
  const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" }, { "@type": "ListItem", position: 2, name: "Ready Stock", item: "https://www.jozing.com/stock/" }, { "@type": "ListItem", position: 3, name: item.name, item: `https://www.jozing.com/stock/${item.slug}/` }] };
  const faqSchema = buying?.questions.length ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: buying.questions.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) } : null;
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
    {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
    <SiteHeader />
    {showPrices ? <PriceShortlist title={buying.title.split(" | ")[0]} intro={buying.intro} category={category} products={selected} count={products.length} /> : <PageHero eyebrow="READY STOCK" title={buying ? buying.title.split(" | ")[0] : item.name} intro={buying?.intro ?? "Explore our selected ceramic stock lots. Confirm current availability and packing before ordering."} />}
    <section className="shell stock-category-content">
      <p><Link href="/">Home</Link> / <Link href="/stock/">Ready Stock</Link> / {item.name}</p>
      {category === "hot-sale-by-ton-carton" && <div className="buying-links">
        <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/#estimate">Calculate cost per saleable piece →</Link>
        <Link href="/products/wholesale-hand-painted-mixed-ceramic-dinnerware-by-the-ton/">Compare hand-painted mixed dinnerware →</Link>
      </div>}
      {category === "ceramic-cup-saucers" && <div className="buying-links">
        <Link href="/products/assorted-ceramic-espresso-cup-and-saucer-sets-by-the-ton/">Compare 150 ml and 200 ml espresso assortments →</Link>
        <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/#estimate">Estimate cost using complete pairs →</Link>
      </div>}
      {category === "stock-best-sale" && <p>Compare individual pieces with mixed lots. Check each item&apos;s order minimum and request the latest available assortment before combining products in one shipment.</p>}
      {buying?.selections && <BuyingComparison category={item.name} sourcePath={`/stock/${item.slug}/`} title={buying.selections.title} description={buying.selections.description} products={selected} />}
      {products.length ? <div className="product-grid" id="all-products">{products.map(product => <ProductCard key={product.code} item={product} category={item.slug} />)}</div> : <div className="category-empty"><h2>Ask for current options</h2><p>Products in this category have not yet been published. Contact us for current photos, specifications and availability.</p><a className="btn primary" href={`/contact/?product=${encodeURIComponent(item.name)}&source=${encodeURIComponent(`/stock/${item.slug}/`)}`} rel="nofollow">Request this category</a></div>}
      <ProcurementNav current={`/stock/${item.slug}/`} />{buying && <CatalogLink />}
      <CategoryBuyingChecklist category={item.slug} />
      {category === "hot-sale-by-ton-carton" && <p><Link href="/na/wholesale-closeout-dinnerware-us-canada/">US &amp; Canada Closeout Dinnerware →</Link> · <Link href="/au/wholesale-crockery-australia/">Australia &amp; NZ Wholesale Crockery →</Link> · <Link href="/es/vajillas-mayoreo-mexico/" lang="es">Vajillas y platos mayoreo (México) →</Link> · <Link href="/eu/wholesale-clearance-crockery-uk/">UK &amp; Europe Clearance Crockery →</Link> · <Link href="/de/geschirr-restposten-grosshandel/" lang="de">Geschirr Restposten (Deutsch) →</Link> · <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">Déstockage vaisselle (FR) →</Link> · <Link href="/ru/posuda-optom-iz-kitaya/" lang="ru">Посуда оптом из Китая (RU/СНГ) →</Link> · <Link href="/ru/posuda-optom-kazakhstan-almaty/" lang="ru">Алматы и Казахстан →</Link> · <Link href="/mena/wholesale-crockery-dubai/">Middle East &amp; Dubai Wholesale Crockery →</Link> · <Link href="/ar/import-ceramic-china-wholesale/" lang="ar" dir="rtl">استيراد أطباق بالطن من الصين</Link> · <Link href="/sea/wholesale-ceramic-tableware/">Southeast &amp; South Asia Wholesale Ceramic Tableware →</Link> · <Link href="/vi/bat-dia-nha-hang-gia-si/" lang="vi">Bát đĩa nhà hàng giá sỉ (Việt Nam) →</Link> · <Link href="/id/grosir-piring-keramik-hotel/" lang="id">Grosir piring keramik (Indonesia) →</Link> · <Link href="/th/ceramic-tableware-wholesale/" lang="th">จานชามเซรามิค ราคาส่ง (ไทย) →</Link> · <Link href="/ja/ceramic-tableware-wholesale/" lang="ja">日本語（業務用食器・トン売り）→</Link> · <Link href="/ko/ceramic-tableware-wholesale/" lang="ko">한국어（그릇 도매）→</Link> · <Link href="/africa/wholesale-crockery/">Africa Wholesale Crockery &amp; Stocklots →</Link> · <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa (Kenya/Tanzania) →</Link> · <Link href="/fr/grossiste-vaisselle-maroc-maghreb/" lang="fr">Maroc &amp; Maghreb (FR) →</Link> · <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">مصر: اطباق بورسلين جملة</Link> · <Link href="/es/vajilla-por-tonelada/" hrefLang="es" lang="es">Vajilla por tonelada para importadoras (Español) →</Link> · <Link href="/pt/louca-ceramica-atacado-brasil/" lang="pt-BR">Brasil: Louça de cerâmica atacado →</Link> · <Link href="/pt/louca-por-grosso-angola/" lang="pt-AO">Angola &amp; Moçambique (PT) →</Link></p>}
      {category === "ceramic-plates" && <p><Link href="/na/wholesale-closeout-dinnerware-us-canada/">US &amp; Canada Bulk White Plates &amp; Closeouts →</Link> · <Link href="/au/wholesale-crockery-australia/">Australia &amp; NZ Catering Plates →</Link> · <Link href="/es/vajillas-mayoreo-mexico/" lang="es">Platos blancos mayoreo (México) →</Link> · <Link href="/eu/wholesale-clearance-crockery-uk/">UK &amp; Europe White Catering Plates →</Link> · <Link href="/de/geschirr-restposten-grosshandel/" lang="de">Weiße Teller Großhandel (DE) →</Link> · <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">Assiettes blanches pas cher (FR) →</Link> · <Link href="/ru/kruzhki-i-tarelki-optom/" lang="ru">Белые тарелки оптом (RU) →</Link> · <Link href="/mena/wholesale-crockery-dubai/">Dubai &amp; GCC Wholesale Ceramic Plates →</Link> · <Link href="/ar/restaurant-tableware/" lang="ar" dir="rtl">أطباق سيراميك بالجملة بالطن</Link> · <Link href="/sea/wholesale-ceramic-tableware/">Southeast &amp; South Asia Wholesale Plates by Ton →</Link> · <Link href="/vi/bat-dia-nha-hang-gia-si/" lang="vi">Bát đĩa nhà hàng giá sỉ (VN) →</Link> · <Link href="/id/grosir-piring-keramik-hotel/" lang="id">Grosir piring keramik (ID) →</Link> · <Link href="/th/ceramic-tableware-wholesale/" lang="th">จานชามเซรามิค ราคาส่ง (TH) →</Link> · <Link href="/ja/ceramic-tableware-wholesale/" lang="ja">日本語（白い食器卸）→</Link> · <Link href="/ko/ceramic-tableware-wholesale/" lang="ko">한국어（업소용 접시）→</Link> · <Link href="/africa/wholesale-crockery/">Wholesale Crockery &amp; Catering Plates for Africa →</Link> · <Link href="/africa/east-africa-kenya-tanzania-crockery/">Kenya &amp; Tanzania Plates →</Link> · <Link href="/fr/grossiste-vaisselle-maroc-maghreb/" lang="fr">Assiettes Maroc &amp; Maghreb →</Link> · <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">اطباق بورسلين فرداني مصر</Link> · <Link href="/es/vajilla-por-mayor/" hrefLang="es" lang="es">Vajilla y platos de loza por mayor (Español) →</Link> · <Link href="/pt/pratos-canecas-porcelana-atacado/" lang="pt-BR">Brasil: Pratos de porcelana atacado →</Link> · <Link href="/pt/louca-por-grosso-angola/" lang="pt-AO">Pratos Angola &amp; Moçambique →</Link></p>}
      {category === "dinner-set-tableware" && <p><Link href="/africa/wholesale-crockery/">Africa Wholesale Crockery →</Link> · <Link href="/africa/east-africa-kenya-tanzania-crockery/">East Africa (KE/TZ/ET) →</Link> · <Link href="/au/wholesale-crockery-australia/">Australia &amp; NZ Commercial Crockery →</Link> · <Link href="/fr/vaisselle-professionnelle/" lang="fr">Vaisselle en gros Afrique →</Link> · <Link href="/fr/grossiste-vaisselle-maroc-maghreb/" lang="fr">Maroc &amp; Maghreb (Service de table) →</Link> · <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">اطقم صيني جملة مصر</Link> · <Link href="/pt/louca-ceramica-atacado-brasil/" lang="pt-BR">Brasil: Louça atacado →</Link> · <Link href="/pt/louca-por-grosso-angola/" lang="pt-AO">Angola &amp; Moçambique (PT) →</Link> · <Link href="/ar/restaurant-tableware/" lang="ar" dir="rtl">أواني مائدة للمطاعم بالجملة</Link> · <Link href="/blog/what-is-crockery-b2b-wholesale-guide/">What is crockery? Wholesale guide →</Link></p>}
      {category === "ceramic-mug-cup" && <p><Link href="/na/wholesale-closeout-dinnerware-us-canada/">US &amp; Canada 60-Pc Coffee Mug Closeouts →</Link> · <Link href="/au/wholesale-crockery-australia/">Australia &amp; NZ Cafe Mugs &amp; Cups →</Link> · <Link href="/es/vajillas-mayoreo-mexico/" lang="es">Tazas de cerámica mayoreo (México) →</Link> · <Link href="/ru/kruzhki-i-tarelki-optom/" lang="ru">Кружки оптом (60 шт./кор., RU) →</Link> · <Link href="/oem-odm/custom-ceramic-mugs/">Looking for private-label logos or custom Pantone mugs? Explore custom ceramic mugs →</Link> · <Link href="/es/tazas-por-mayor/" hrefLang="es" lang="es">Tazas de cerámica por mayor (Español) →</Link> · <Link href="/pt/pratos-canecas-porcelana-atacado/" lang="pt-BR">Brasil: Canecas caixa fechada →</Link> · <Link href="/ja/ceramic-tableware-wholesale/" lang="ja">日本語：名入れマグOEM →</Link> · <Link href="/ko/ceramic-tableware-wholesale/" lang="ko">한국어: 머그컵 제작 →</Link></p>}
    </section>
    {item.slug === "ceramic-plates" && <section className="shell buying-comparison" aria-labelledby="plate-sizes-title">
      <h2 id="plate-sizes-title">Standard wholesale ceramic plate sizes for catering, restaurants &amp; retail</h2>
      <p>Use standard B2B plate dimensions to match place settings, rack clearance and carton volume before requesting bulk plate pricing.</p>
      <div className="buying-table-scroll" role="region" aria-label="Wholesale ceramic plate size guide" tabIndex={0}>
        <table>
          <caption>Common wholesale ceramic plate diameters and hospitality uses</caption>
          <thead><tr><th scope="col">Plate type</th><th scope="col">Standard diameter</th><th scope="col">Typical B2B applications</th></tr></thead>
          <tbody>
            <tr><th scope="row">Bread &amp; Butter / Side Plate</th><td>6&quot; – 6.5&quot; (15 – 16.5 cm)</td><td>Hotel bread service, tapas, coffee &amp; pastry sides</td></tr>
            <tr><th scope="row">Dessert &amp; Appetizer Plate</th><td>7.5&quot; – 8.5&quot; (19 – 21.5 cm)</td><td>Dessert service, starters, cake &amp; salad courses</td></tr>
            <tr><th scope="row">Deep Pasta / Coupe Plate</th><td>8.5&quot; – 10.5&quot; (21.5 – 26.5 cm)</td><td>Pasta, sauced entrees, grain bowls &amp; modern plating</td></tr>
            <tr><th scope="row">Main Dinner Plate</th><td>10&quot; – 11&quot; (25.5 – 28 cm)</td><td>Restaurants, banquet catering, weddings &amp; retail sets</td></tr>
            <tr><th scope="row">Charger / Show Plate</th><td>12&quot; – 13&quot; (30.5 – 33 cm)</td><td>Weddings, fine dining &amp; event rental inventories</td></tr>
          </tbody>
        </table>
      </div>
      <div className="buying-links">
        <Link href="/blog/how-many-plates-does-a-restaurant-need/">Read full B2B plate sizing standards &amp; restaurant quantity formula →</Link>
        <Link href="/stock/dinner-set-tableware/">Compare wholesale dinnerware sets →</Link>
      </div>
    </section>}
    {item.slug === "ceramic-mug-cup" && <MugLoadingPlan />}
    {buying && <section className="shell buying-guide" aria-labelledby="buying-heading"><h2 id="buying-heading">Buying {item.name.toLowerCase()} from JOZING</h2>{buying.questions.map(({question,answer}) => <article key={question}><h3>{question}</h3><p>{answer}</p></article>)}<div className="buying-links"><a href={`/guides/${buying.guide}/`}>{buying.guideLabel} →</a><a className="btn primary" href={`/contact/?product=${encodeURIComponent(item.name)}`} rel="nofollow">Request availability &amp; packing list</a></div></section>}<SiteFooter /></main>;
}
