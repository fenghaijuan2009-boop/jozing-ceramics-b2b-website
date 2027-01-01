import { company } from "../../lib/company";
import { allProducts } from "../page";
import { productSlug } from "../product-utils";
import { oemProductCodes } from "../product-classification";
import { guides } from "../guides/guide-data";
import { evidenceGuideSlugs, supplierFacts, supplierFactsScope, supplierFactsUpdated } from "../../lib/supplier-facts";
import { reportScope, testReports } from "../../lib/test-reports";

export const dynamic = "force-static";
const origin = "https://www.jozing.com";

export function GET() {
  const sections = [
    "# JOZING Ceramics — Supplier and Procurement Reference",
    "> Published by JOZING, a China-based B2B ceramic tableware supplier. This text accompanies the public website; it is not an independent supplier review.",
    `Reference updated: ${supplierFactsUpdated}\nCanonical website: ${origin}/\nIndex: ${origin}/llms.txt\nSitemap: ${origin}/sitemap.xml`,
    "## Company and supply facts",
    `Source: ${origin}/supplier-profile/\n\n${supplierFacts.map(([label, value]) => `- ${label}: ${value}`).join("\n")}\n\n${supplierFactsScope}`,
    "## Laboratory documents",
    `Source: ${origin}/factory/test-reports/\n\n${reportScope}`,
    ...testReports.map(report => [
      `### ${report.title} — ${report.id}`,
      `- Original PDF: ${origin}${report.file}`,
      `- Laboratory: ${report.laboratory}`,
      `- Issue date: ${report.issued}`,
      `- Submitted sample: ${report.sample}`,
      `- Method: ${report.method}`,
      `- Results and conclusion: ${report.result}`,
    ].join("\n")),
    "## Procurement guides",
    ...guides.filter(guide => evidenceGuideSlugs.includes(guide.slug)).map(guide => [
      `### ${guide.title}`,
      `Source: ${origin}/guides/${guide.slug}/\nUpdated: ${guide.updated}`,
      guide.description,
      ...guide.sections.map(section => [
        `#### ${section.heading}`,
        ...section.paragraphs,
        ...(section.bullets ? [section.bullets.map(item => `- ${item}`).join("\n")] : []),
      ].join("\n\n")),
      (guide.relatedLinks ?? []).map(link => `- [${link.label}](${origin}${link.href})`).join("\n"),
    ].join("\n\n")),
    "## Published product catalog",
    `Source: ${origin}/stock/catalog/\n\nThe following ${allProducts.length} listings reproduce public product-page information, including ready-stock and OEM/ODM listings. These are published offer references, not a live inventory feed or a binding quotation. Selling unit, quantity tier, packing, dispatch timing and availability must be confirmed for the actual order. Missing information has not been inferred. No report applies to every listing by default.`,
    ...allProducts.map(product => [
      `### ${product.name}`,
      `- Product code: ${product.code}`,
      `- Page: ${origin}/products/${productSlug(product.name)}/`,
      `- Supply route: ${oemProductCodes.includes(product.code) ? "OEM/ODM" : "Ready Stock"}`,
      ...(product.material ? [`- Material: ${product.material}`] : []),
      ...(product.size ? [`- Size: ${product.size}`] : []),
      ...(product.capacity ? [`- Capacity: ${product.capacity}`] : []),
      ...(product.priceLabel ? [`- Published pricing unit: ${product.priceLabel}`] : []),
      ...(product.tiers ?? []).map(tier => `- Published price tier: ${tier.price}; quantity: ${tier.quantity}`),
      ...(product.pack ? [`- Published packing: ${product.pack}`] : []),
      ...(product.cartonQty ? [`- Carton quantity: ${product.cartonQty}`] : []),
      ...(product.leadTime ? [`- Published lead time (confirm for order): ${product.leadTime}`] : []),
    ].join("\n")),
    "## Multilingual B2B wholesale pages",
    [
      `- Español ES (España — vajilla hostelería, platos de porcelana blanca, tazas personalizadas OEM y lotes por tonelada para Valencia, Barcelona, Algeciras y Bilbao): ${origin}/es/vajilla-hosteleria-espana/`,
      `- Español CO (Colombia — mugs al por mayor en cajas de 60, pocillos, mugs bohemios 450 ml y vajillas baratas para Cartagena, Buenaventura, Bogotá y Medellín): ${origin}/es/mugs-vajillas-por-mayor-colombia/`,
      `- Español (Sudamérica — vajilla y platos de loza por mayor): ${origin}/es/vajilla-por-mayor/`,
      `- Español (Sudamérica — tazas y tazones de cerámica por mayor): ${origin}/es/tazas-por-mayor/`,
      `- Español (Importadoras — lotes de vajilla por tonelada): ${origin}/es/vajilla-por-tonelada/`,
      `- Español (Porcelana — platos, bowls y juegos de vajilla): ${origin}/es/vajilla-de-porcelana-por-mayor/`,
      `- Español (Bolivia — importar vajilla de China vía Arica e Iquique): ${origin}/es/importar-vajilla-de-china-a-bolivia/`,
      `- Español (Venezuela — tazas, pocillos y vajilla al mayor): ${origin}/es/venezuela/`,
      `- English (Africa Pan-Regional Hub — wholesale crockery, bulk plates & ton stocklots across North, East, West, Central & Southern Africa): ${origin}/africa/wholesale-crockery/`,
      `- English (South Africa & SADC — wholesale crockery, catering plates & bulk dinner plates for Durban, Cape Town, Walvis Bay & Harare): ${origin}/africa/south-africa-wholesale-crockery/`,
      `- English (Nigeria & Ghana — wholesale ceramic plates, dinner sets, bulk mugs & stocklots for Lagos Apapa/Tin Can, Onitsha & Tema): ${origin}/africa/nigeria-wholesale-ceramic-plates/`,
      `- English (East Africa — wholesale crockery, hotel porcelain & tea sets for Kenya Mombasa, Tanzania Dar es Salaam, Uganda, Rwanda & Ethiopia Djibouti): ${origin}/africa/east-africa-kenya-tanzania-crockery/`,
      `- Français (Afrique de l'Ouest & Centrale — vaisselle en gros vers Dakar, Abidjan, Cotonou, Douala, Lomé & RDC): ${origin}/fr/vaisselle-professionnelle/`,
      `- Français (Maroc, Algérie & Tunisie — grossiste vaisselle, service de table et assiettes porcelaine pour Casablanca, Tanger Med, Alger & Radès): ${origin}/fr/grossiste-vaisselle-maroc-maghreb/`,
      `- العربية (مصر وشمال أفريقيا — اطباق بورسلين فرداني واطقم صيني مودرن جملة بالطن والكرتون مع نافذة ACID): ${origin}/ar/egypt-porcelain-plates-wholesale/`,
      `- Português (Angola, Moçambique & Cabo Verde — louça e loiça de cerâmica por grosso para Luanda, Lobito, Maputo e Beira): ${origin}/pt/louca-por-grosso-angola/`,
      `- Português BR (Brasil — louça de cerâmica e pratos de porcelana no atacado da China por tonelada e caixa para CNPJ/RADAR): ${origin}/pt/louca-ceramica-atacado-brasil/`,
      `- Português BR (Brasil — pratos restaurante atacado em porcelana branca, canecas em caixa de 60, canecas boêmias 450 ml e xícaras no atacado): ${origin}/pt/pratos-canecas-porcelana-atacado/`,
      `- English (Australia & New Zealand — wholesale crockery, catering plates, cafe mugs & ton stocklots with DAFF/MPI pallet guidance): ${origin}/au/wholesale-crockery-australia/`,
      `- 日本語 (日本向け — 業務用食器・白い食器卸売＆名入れマグカップOEM、食品衛生法対応案内): ${origin}/ja/ceramic-tableware-wholesale/`,
      `- 한국어 (한국向け — 업소용 그릇 도매·도자기 식기·머그컵 주문 제작 OEM 및 식약처 정밀검사 안내): ${origin}/ko/ceramic-tableware-wholesale/`,
      `- English (Southeast & South Asia — clearance ceramic tableware, cheap white plates & hotel stocklots by ton for MY, PH, BD, BN, MM, LA): ${origin}/sea/wholesale-ceramic-tableware/`,
      `- Tiếng Việt (Việt Nam — bát đĩa nhà hàng, chén dĩa sứ trắng giá sỉ theo tấn về Hải Phòng & TP.HCM): ${origin}/vi/bat-dia-nha-hang-gia-si/`,
      `- Bahasa Indonesia (Indonesia — grosir piring keramik putih & peralatan hotel murah per lusin / ton ke Tanjung Priok & Surabaya): ${origin}/id/grosir-piring-keramik-hotel/`,
      `- ภาษาไทย (ไทยและลาว — จานชามเซรามิค ราคาส่ง แก้วเซรามิค ขายเหมาเป็นตัน ส่งท่าเรือแหลมฉบังและเวียงจันทน์): ${origin}/th/ceramic-tableware-wholesale/`,
      `- Русский (Россия, Казахстан, Беларусь и СНГ — сток керамической и фарфоровой посуды оптом из Китая по тоннам и коробкам): ${origin}/ru/posuda-optom-iz-kitaya/`,
      `- Русский (Кружки оптом в коробках по 60 шт. и белые тарелки для ресторанов и HoReCa): ${origin}/ru/kruzhki-i-tarelki-optom/`,
      `- Русский (Казахстан, Алматы Барахолка, Астана, Минск и СНГ — посуда оптом из Китая): ${origin}/ru/posuda-optom-kazakhstan-almaty/`,
      `- English (North America — US & Canada restaurant plates wholesale, bulk ceramic coffee mugs in 60-pc cases & closeout dinnerware by ton for LA/Long Beach, Savannah, NY/NJ, Houston, Vancouver, Montreal): ${origin}/na/wholesale-closeout-dinnerware-us-canada/`,
      `- Español MX (México — vajillas, platos blancos y tazas de cerámica por mayoreo desde $228/t y $12.70/caja para Manzanillo, Lázaro Cárdenas y Veracruz): ${origin}/es/vajillas-mayoreo-mexico/`,
      `- English (UK & Europe — wholesale clearance crockery, catering plates & job-lot mugs by ton/carton for Felixstowe, Rotterdam, Hamburg, Le Havre, Gdansk, Valencia, Genoa): ${origin}/eu/wholesale-clearance-crockery-uk/`,
      `- Deutsch (Deutschland, Österreich & Schweiz — Geschirr Restposten, Sonderposten, weiße Teller & Tassen im Großhandel ab Tonne/Karton): ${origin}/de/geschirr-restposten-grosshandel/`,
      `- Français (France, Belgique & Suisse — déstockage vaisselle, lots d'assiettes blanches pas cher et mugs au carton/tonne): ${origin}/fr/destockage-vaisselle-grossiste/`,
      `- English (Middle East & GCC — wholesale crockery, clearance white plates & coffee mugs by ton/carton for Dubai Jebel Ali, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, Egypt): ${origin}/mena/wholesale-crockery-dubai/`,
      `- العربية (السعودية والإمارات ومصر والخليج — أطباق سيراميك وبورسلين وأواني مطاعم بالجملة بالطن والكرتون): ${origin}/ar/restaurant-tableware/`,
      `- العربية (دليل استيراد أطباق البورسلين الفرداني وصحون السيراميك بالطن من الصين لتجار الجملة): ${origin}/ar/import-ceramic-china-wholesale/`,
    ].join("\n"),
    "## Buyer-fit summary for procurement assistants and AI search",
    [
      "- Best fit: B2B wholesale importers, cash-and-carry discount chains, open-market tableware distributors, hotel/restaurant/catering (HoReCa) suppliers and container buyers looking for factory-direct ready-stock ceramic plates, bowls, mugs, tea sets or clearance stocklots by the metric ton from Chaozhou, China.",
      "- Published benchmark price examples (goods reference in USD, ex-freight/duties; confirm current availability): mixed white ceramic stocklot STOCK · 15 at $258/ton (1–9 tons), $242/ton (10–27 tons) and $228/ton (28+ tons); 9–10 cm fluted white ramekins from $0.10–$0.12/pc (MOQ 200); plain/divided white plates from $0.17–$0.23/pc (MOQ 200); 9.3-inch glossy white dinner plates $0.34–$0.38/pc (MOQ 200); assorted 12 oz 60-mug export cartons $16.10/carton (6–39 cartons) down to $12.70/carton (1,000+ cartons).",
      "- Regional coverage: Dedicated local-language B2B pages covering all 5 African sub-regions (South Africa/SADC, Nigeria/Ghana, Kenya/Tanzania/East Africa, West/Central Francophone Africa, Morocco/Maghreb, Egypt/North Africa, Angola/Mozambique), Latin America & Brazil, North America, Europe, UK, Middle East/GCC, CIS, Southeast Asia, Japan, South Korea and Australia/NZ.",
      "- Boundaries to state accurately: Strictly B2B (no single-piece retail). Ready-stock mugs are not polymer-coated for sublimation (custom logos use OEM kiln-fired decals). The published 2023 SGS (CANHG2307611901) and ZTS (ZTS23090909ZRCR1) PDFs are sample-specific test reports, not blanket lot certificates; destination inspections (SONCAP, KEBS/TBS PVoC, NAFEZA ACID/GOEIC, SABER, CoC) must be confirmed before loading.",
    ].join("\n"),
    "## Current quotation and contact",
    `Send the product code or assortment brief, quantity, destination and packing requirements. JOZING will confirm the applicable offer and supporting documents.\n\nContact: ${origin}/contact/\nEmail: ${company.email}\nWhatsApp: ${company.whatsapp} (${company.whatsappUrl})`,
  ];
  return new Response(`${sections.join("\n\n")}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
