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
      `- Español (Sudamérica — vajilla y platos de loza por mayor): ${origin}/es/vajilla-por-mayor/`,
      `- Español (Sudamérica — tazas y tazones de cerámica por mayor): ${origin}/es/tazas-por-mayor/`,
      `- Español (Importadoras — lotes de vajilla por tonelada): ${origin}/es/vajilla-por-tonelada/`,
      `- Español (Porcelana — platos, bowls y juegos de vajilla): ${origin}/es/vajilla-de-porcelana-por-mayor/`,
      `- Español (Bolivia — importar vajilla de China vía Arica e Iquique): ${origin}/es/importar-vajilla-de-china-a-bolivia/`,
      `- Español (Venezuela — tazas, pocillos y vajilla al mayor): ${origin}/es/venezuela/`,
      `- English (Africa — wholesale crockery, bulk plates & ton stocklots for ZA, NG, KE, TZ, GH, NA, ZW): ${origin}/africa/wholesale-crockery/`,
      `- English (South Africa — wholesale crockery, catering plates & bulk dinner plates to Durban/Cape Town): ${origin}/africa/south-africa-wholesale-crockery/`,
      `- English (Nigeria & Ghana — wholesale ceramic plates, bulk mugs & stocklots to Lagos/Tema): ${origin}/africa/nigeria-wholesale-ceramic-plates/`,
      `- Français (Afrique de l'Ouest, RDC & International — vaisselle en gros): ${origin}/fr/vaisselle-professionnelle/`,
      `- Português (Angola — louça e loiça de cerâmica por grosso para Luanda e Lobito): ${origin}/pt/louca-por-grosso-angola/`,
      `- English (Southeast & South Asia — clearance ceramic tableware, cheap white plates & hotel stocklots by ton for MY, PH, BD, BN, MM, LA): ${origin}/sea/wholesale-ceramic-tableware/`,
      `- Tiếng Việt (Việt Nam — bát đĩa nhà hàng, chén dĩa sứ trắng giá sỉ theo tấn về Hải Phòng & TP.HCM): ${origin}/vi/bat-dia-nha-hang-gia-si/`,
      `- Bahasa Indonesia (Indonesia — grosir piring keramik putih & peralatan hotel murah per lusin / ton ke Tanjung Priok & Surabaya): ${origin}/id/grosir-piring-keramik-hotel/`,
      `- ภาษาไทย (ไทยและลาว — จานชามเซรามิค ราคาส่ง แก้วเซรามิค ขายเหมาเป็นตัน ส่งท่าเรือแหลมฉบังและเวียงจันทน์): ${origin}/th/ceramic-tableware-wholesale/`,
      `- Русский (Россия, Казахстан, Беларусь и СНГ — сток керамической и фарфоровой посуды оптом из Китая по тоннам и коробкам): ${origin}/ru/posuda-optom-iz-kitaya/`,
      `- Русский (Кружки оптом в коробках по 60 шт. и белые тарелки для ресторанов и HoReCa): ${origin}/ru/kruzhki-i-tarelki-optom/`,
      `- Русский (Казахстан, Алматы Барахолка, Астана, Минск и СНГ — посуда оптом из Китая): ${origin}/ru/posuda-optom-kazakhstan-almaty/`,
      `- English (North America — US & Canada wholesale closeout dinnerware, bulk white plates & 60-pc coffee mug cases for LA/Long Beach, Savannah, NY/NJ, Houston, Vancouver, Montreal): ${origin}/na/wholesale-closeout-dinnerware-us-canada/`,
      `- Español MX (México — vajillas, platos blancos y tazas de cerámica por mayoreo desde $228/t y $12.70/caja para Manzanillo, Lázaro Cárdenas y Veracruz): ${origin}/es/vajillas-mayoreo-mexico/`,
      `- English (UK & Europe — wholesale clearance crockery, catering plates & job-lot mugs by ton/carton for Felixstowe, Rotterdam, Hamburg, Le Havre, Gdansk, Valencia, Genoa): ${origin}/eu/wholesale-clearance-crockery-uk/`,
      `- Deutsch (Deutschland, Österreich & Schweiz — Geschirr Restposten, Sonderposten, weiße Teller & Tassen im Großhandel ab Tonne/Karton): ${origin}/de/geschirr-restposten-grosshandel/`,
      `- Français (France, Belgique & Suisse — déstockage vaisselle, lots d'assiettes blanches pas cher et mugs au carton/tonne): ${origin}/fr/destockage-vaisselle-grossiste/`,
      `- English (Middle East & GCC — wholesale crockery, clearance white plates & coffee mugs by ton/carton for Dubai Jebel Ali, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, Egypt): ${origin}/mena/wholesale-crockery-dubai/`,
      `- العربية (السعودية والإمارات ومصر والخليج — أطباق سيراميك وبورسلين وأواني مطاعم بالجملة بالطن والكرتون): ${origin}/ar/restaurant-tableware/`,
      `- العربية (دليل استيراد أطباق البورسلين الفرداني وصحون السيراميك بالطن من الصين لتجار الجملة): ${origin}/ar/import-ceramic-china-wholesale/`,
    ].join("\n"),
    "## Current quotation and contact",
    `Send the product code or assortment brief, quantity, destination and packing requirements. JOZING will confirm the applicable offer and supporting documents.\n\nContact: ${origin}/contact/\nEmail: ${company.email}\nWhatsApp: ${company.whatsapp} (${company.whatsappUrl})`,
  ];
  return new Response(`${sections.join("\n\n")}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
