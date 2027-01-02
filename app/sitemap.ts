import { catalogPdf } from "./catalog-pdf";
import { dec31StockPaths } from "./imported-stock-products-dec31";
import { dec30StockPaths } from "./imported-stock-products-dec30";
import { dec29StockPaths } from "./imported-stock-products-dec29";
import { nov2StockProducts } from "./imported-stock-products-nov2";
import { hotelNov2StockProducts } from "./imported-stock-products-hotel-nov2";
import { sourcingCalloutSlugs, sourcingCalloutUpdated } from "./blog/sourcing-callout";
import { oemBakewareCodes } from "./product-classification";
import { oct8UpdatedCodes } from "./imported-stock-products-oct8";
import { sep28UpdatedCodes } from "./imported-stock-products-sep28";
import type { MetadataRoute } from "next";
import { allProducts } from "./page";
import { stockCategories } from "./stock-categories";
import { productSlug } from "./product-utils";
import { guides } from "./guides/guide-data";
import { blogPosts } from "../lib/blog-posts";
import { importedStockProducts } from "./imported-stock-products";
import { sep18StockProducts } from "./imported-stock-products-sep18";
import { sep21StockProducts } from "./imported-stock-products-sep21";
import { buyerNextStepSlugs } from "./blog/buyer-next-step";
import { buyingPages } from "./stock/buying-pages";
import { blogProductCodes, blogProductLinksUpdated } from "./blog/product-links";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{
  const origin="https://www.jozing.com";
  const now=new Date("2026-09-11");
  const core=["","/about","/supplier-profile","/contact","/faq","/guides","/knowledge-base","/order-information","/stock","/oem-odm","/blog"].map((path,index)=>({url:`${origin}${path}/`,lastModified:now,changeFrequency:index===0?"weekly" as const:"monthly" as const,priority:index===0?1:.7}));
  const importedCodes=new Set(importedStockProducts.map(product=>product.code));
  const sep18Codes=new Set(sep18StockProducts.map(product=>product.code));
  const sep21Codes=new Set(sep21StockProducts.map(product=>product.code));
  const refreshedCodes=new Set(["JZ-A11000036994605"]);
  const optimizedCodes = new Set(["JZ-A1601655571782", "JZ-A11000036308030", "JZ-A1601732826384", "JZ-A1601757506179", "JZ-A1601682648513", "JZ-A1601764290018", "JZ-A1601695480425"]);
  const products=allProducts.map((product)=>({url:`${origin}/products/${productSlug(product.name)}/`,lastModified:new Date(product.code==="JZ-A1601694009977"?"2026-11-10":[...hotelNov2StockProducts, ...nov2StockProducts].some(item => item.code === product.code)?"2026-11-02":optimizedCodes.has(product.code)?"2026-10-27":product.code==="JZ-A11000036308030"?"2026-10-23":oemBakewareCodes.includes(product.code)?"2026-10-12":oct8UpdatedCodes.includes(product.code)?"2026-10-08":sep28UpdatedCodes.includes(product.code)?"2026-09-28":"2026-09-25"),changeFrequency:"weekly" as const,priority:.8}));
  const articles=guides.map((guide)=>({url:`${origin}/guides/${guide.slug}/`,lastModified:new Date(guide.updated),changeFrequency:"monthly" as const,priority:.7}));
  const blogs=blogPosts.map((post)=>({url:`${origin}/blog/${post.slug}/`,lastModified:new Date(sourcingCalloutSlugs.includes(post.slug)?sourcingCalloutUpdated:buyerNextStepSlugs.includes(post.slug)?"2026-09-24":blogProductCodes[post.slug]?blogProductLinksUpdated:post.date),changeFrequency:"monthly" as const,priority:.6}));
  const categories=stockCategories.filter(c=>c.codes.length).map(c=>({url:`${origin}/stock/${c.slug}/`,lastModified:["dinner-set-tableware","hot-sale-by-ton-carton","ceramic-plates"].includes(c.slug)?new Date("2026-12-19"):["ceramic-mug-cup"].includes(c.slug)?new Date("2026-12-18"):["ceramic-bowl"].includes(c.slug)?new Date("2026-12-04"):["ceramic-cup-saucers"].includes(c.slug)?new Date("2026-12-01"):c.codes.includes("JZ-A11000036308030")?new Date("2026-10-23"):c.codes.some(code=>oct8UpdatedCodes.includes(code))?new Date("2026-10-08"):c.codes.some(code=>sep28UpdatedCodes.includes(code))?new Date("2026-09-28"):(c.codes.includes("JZ-A1601732106162") || buyingPages[c.slug] || c.slug === "ceramic-canister-jar")?new Date("2026-09-25"):c.codes.some(code=>refreshedCodes.has(code))?new Date("2026-09-22"):c.codes.some(code=>sep21Codes.has(code))?new Date("2026-09-21"):c.codes.some(code=>sep18Codes.has(code))?new Date("2026-09-18"):c.codes.some(code=>importedCodes.has(code))?new Date("2026-09-14"):now,changeFrequency:"weekly" as const,priority:.7}));
  const entries: MetadataRoute.Sitemap = [{url:`${origin}/my/wholesale-ceramic-tableware-malaysia/`,lastModified:new Date("2027-01-02"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/vajillas-por-mayor-chile/`,lastModified:new Date("2027-01-02"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/vajillas-por-mayor-peru/`,lastModified:new Date("2027-01-02"),changeFrequency:"weekly",priority:.85},{url:`${origin}/ke/wholesale-ceramic-plates-crockery-kenya/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.85},{url:`${origin}/tz/wholesale-ceramic-plates-crockery-tanzania/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.85},{url:`${origin}/ph/wholesale-ceramic-plates-dinnerware-philippines/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.85},{url:`${origin}/ph/wholesale-ceramic-mugs-supplier-philippines/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.85},{url:`${origin}/in/wholesale-crockery-ceramic-plates-india/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.85},{url:`${origin}/ro/farfurii-vesela-horeca-en-gros/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.85},{url:`${origin}/nl/servies-horeca-groothandel/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.85},{url:`${origin}/tr/toptan-porselen-tabak-seramik-kupa/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.8},{url:`${origin}/pt/loica-pratos-restaurante-portugal/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.8},{url:`${origin}/es/vajillas-por-mayor-ecuador/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.8},{url:`${origin}/ar/saudi-ceramic-tableware-mugs-wholesale/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/vajilla-hosteleria-espana/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/mugs-vajillas-por-mayor-colombia/`,lastModified:new Date("2027-01-01"),changeFrequency:"weekly",priority:.85},{url:`${origin}/africa/east-africa-kenya-tanzania-crockery/`,lastModified:new Date("2026-12-29"),changeFrequency:"weekly",priority:.85},{url:`${origin}/fr/grossiste-vaisselle-maroc-maghreb/`,lastModified:new Date("2026-12-29"),changeFrequency:"weekly",priority:.85},{url:`${origin}/ar/egypt-porcelain-plates-wholesale/`,lastModified:new Date("2026-12-29"),changeFrequency:"weekly",priority:.85},{url:`${origin}/ja/ceramic-tableware-wholesale/`,lastModified:new Date("2026-12-28"),changeFrequency:"weekly",priority:.85},{url:`${origin}/ko/ceramic-tableware-wholesale/`,lastModified:new Date("2026-12-28"),changeFrequency:"weekly",priority:.85},{url:`${origin}/au/wholesale-crockery-australia/`,lastModified:new Date("2026-12-28"),changeFrequency:"weekly",priority:.85},{url:`${origin}/pt/louca-ceramica-atacado-brasil/`,lastModified:new Date("2026-12-28"),changeFrequency:"weekly",priority:.85},{url:`${origin}/pt/pratos-canecas-porcelana-atacado/`,lastModified:new Date("2026-12-28"),changeFrequency:"weekly",priority:.85},{url:`${origin}/ru/posuda-optom-iz-kitaya/`,lastModified:new Date("2026-12-26"),changeFrequency:"weekly",priority:.85},{url:`${origin}/ru/kruzhki-i-tarelki-optom/`,lastModified:new Date("2026-12-26"),changeFrequency:"weekly",priority:.85},{url:`${origin}/ru/posuda-optom-kazakhstan-almaty/`,lastModified:new Date("2026-12-26"),changeFrequency:"weekly",priority:.8},{url:`${origin}/na/wholesale-closeout-dinnerware-us-canada/`,lastModified:new Date("2026-12-26"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/vajillas-mayoreo-mexico/`,lastModified:new Date("2026-12-26"),changeFrequency:"weekly",priority:.85},{url:`${origin}/eu/wholesale-clearance-crockery-uk/`,lastModified:new Date("2026-12-24"),changeFrequency:"weekly",priority:.85},{url:`${origin}/de/geschirr-restposten-grosshandel/`,lastModified:new Date("2026-12-24"),changeFrequency:"weekly",priority:.85},{url:`${origin}/fr/destockage-vaisselle-grossiste/`,lastModified:new Date("2026-12-24"),changeFrequency:"weekly",priority:.85},{url:`${origin}/mena/wholesale-crockery-dubai/`,lastModified:new Date("2026-12-19"),changeFrequency:"weekly",priority:.85},{url:`${origin}/ar/import-ceramic-china-wholesale/`,lastModified:new Date("2026-12-19"),changeFrequency:"weekly",priority:.85},{url:`${origin}/sea/wholesale-ceramic-tableware/`,lastModified:new Date("2026-12-19"),changeFrequency:"weekly",priority:.85},{url:`${origin}/vi/bat-dia-nha-hang-gia-si/`,lastModified:new Date("2026-12-19"),changeFrequency:"weekly",priority:.85},{url:`${origin}/id/grosir-piring-keramik-hotel/`,lastModified:new Date("2026-12-19"),changeFrequency:"weekly",priority:.85},{url:`${origin}/th/ceramic-tableware-wholesale/`,lastModified:new Date("2026-12-19"),changeFrequency:"weekly",priority:.8},{url:`${origin}/africa/wholesale-crockery/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/africa/south-africa-wholesale-crockery/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/africa/nigeria-wholesale-ceramic-plates/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/pt/louca-por-grosso-angola/`,lastModified:new Date("2026-12-19"),changeFrequency:"weekly",priority:.8},{url:`${origin}/ar/restaurant-tableware/`,lastModified:new Date("2026-12-19"),changeFrequency:"weekly",priority:.8},{url:`${origin}/fr/vaisselle-professionnelle/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/vajilla-por-mayor/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/tazas-por-mayor/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/vajilla-por-tonelada/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/vajilla-de-porcelana-por-mayor/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.8},{url:`${origin}/es/importar-vajilla-de-china-a-bolivia/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.8},{url:`${origin}/es/venezuela/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.8},{url:`${origin}/factory/test-reports/`,lastModified:new Date("2026-10-27"),changeFrequency:"yearly",priority:.7},{url:`${origin}/factory/culture/`,lastModified:new Date("2026-11-10"),changeFrequency:"monthly",priority:.7},{url:`${origin}/oem-odm/bakeware/`,lastModified:new Date("2026-10-12"),changeFrequency:"monthly",priority:.7},{url:`${origin}/oem-odm/custom-ceramic-mugs/`,lastModified:new Date("2026-12-18"),changeFrequency:"monthly",priority:.8},...core.map(page=>[`${origin}/`,`${origin}/about/`,`${origin}/supplier-profile/`].includes(page.url)?{...page,lastModified:new Date("2026-12-19")}:[`${origin}/stock/`,`${origin}/oem-odm/`,`${origin}/guides/`,`${origin}/blog/`].includes(page.url)?{...page,lastModified:new Date("2026-12-18")}:page.url===`${origin}/contact/`?{...page,lastModified:new Date("2026-10-27")}:page),...products,...categories,...articles,...blogs,{url:`${origin}/stock/catalog/`,lastModified:new Date("2026-12-01"),changeFrequency:"weekly",priority:.8}];
  const revised = new Set([
    "/",
    "/africa/nigeria-wholesale-ceramic-plates/",
    "/africa/south-africa-wholesale-crockery/",
    "/africa/wholesale-crockery/",
    "/ar/import-ceramic-china-wholesale/",
    "/ar/restaurant-tableware/",
    "/au/wholesale-crockery-australia/",
    "/blog/",
    "/blog/ceramic-mug-wholesale-guide/",
    "/blog/how-many-plates-does-a-restaurant-need/",
    "/blog/how-to-import-ceramic-tableware-from-china/",
    "/blog/is-ceramic-dinnerware-from-china-safe/",
    "/blog/restaurant-dinnerware-breakage/",
    "/blog/restaurant-tableware-procurement/",
    "/blog/vitrified-porcelain-vs-stoneware-hospitality-tableware/",
    "/blog/wholesale-dinnerware-pricing/",
    "/de/geschirr-restposten-grosshandel/",
    "/es/importar-vajilla-de-china-a-bolivia/",
    "/es/vajilla-por-tonelada/",
    "/es/vajillas-mayoreo-mexico/",
    "/eu/wholesale-clearance-crockery-uk/",
    "/fr/destockage-vaisselle-grossiste/",
    "/fr/vaisselle-professionnelle/",
    "/guides/",
    "/guides/buy-ceramic-tableware-by-ton-from-china/",
    "/guides/ceramic-container-loading-guide/",
    "/guides/ceramic-price-per-ton-to-price-per-piece/",
    "/guides/ceramic-tableware-quality-inspection-checklist/",
    "/guides/chaozhou-ceramic-container-ton-benchmark-2026/",
    "/id/grosir-piring-keramik-hotel/",
    "/ja/ceramic-tableware-wholesale/",
    "/knowledge-base/",
    "/ko/ceramic-tableware-wholesale/",
    "/mena/wholesale-crockery-dubai/",
    "/na/wholesale-closeout-dinnerware-us-canada/",
    "/oem-odm/",
    "/oem-odm/custom-ceramic-mugs/",
    "/pt/louca-ceramica-atacado-brasil/",
    "/pt/louca-por-grosso-angola/",
    "/pt/pratos-canecas-porcelana-atacado/",
    "/ru/kruzhki-i-tarelki-optom/",
    "/ru/posuda-optom-iz-kitaya/",
    "/ru/posuda-optom-kazakhstan-almaty/",
    "/sea/wholesale-ceramic-tableware/",
    "/stock/",
    "/stock/catalog/",
    "/stock/ceramic-bowl/",
    "/stock/ceramic-cup-saucers/",
    "/stock/ceramic-mug-cup/",
    "/stock/ceramic-plates/",
    "/stock/dinner-set-tableware/",
    "/stock/hot-sale-by-ton-carton/",
    "/stock/stock-best-sale/",
    "/supplier-profile/",
    "/th/ceramic-tableware-wholesale/",
    "/vi/bat-dia-nha-hang-gia-si/"
  ]);
  const revisedDec29 = new Set([
    ...dec29StockPaths,
    "/africa/east-africa-kenya-tanzania-crockery/",
    "/africa/nigeria-wholesale-ceramic-plates/",
    "/africa/south-africa-wholesale-crockery/",
    "/africa/wholesale-crockery/",
    "/ar/egypt-porcelain-plates-wholesale/",
    "/ar/import-ceramic-china-wholesale/",
    "/ar/restaurant-tableware/",
    "/fr/grossiste-vaisselle-maroc-maghreb/",
    "/fr/vaisselle-professionnelle/",
    "/pt/louca-por-grosso-angola/",
    "/stock/dinner-set-tableware/",
    "/stock/hot-sale-by-ton-carton/",
  ]);
  const revisedJan01 = new Set([
    "/my/wholesale-ceramic-tableware-malaysia/",
    "/es/vajillas-por-mayor-chile/",
    "/es/vajillas-por-mayor-peru/",
    "/es/vajilla-por-mayor/",
    "/ke/wholesale-ceramic-plates-crockery-kenya/",
    "/tz/wholesale-ceramic-plates-crockery-tanzania/",
    "/africa/east-africa-kenya-tanzania-crockery/",
    "/africa/wholesale-crockery/",
    "/ph/wholesale-ceramic-plates-dinnerware-philippines/",
    "/ph/wholesale-ceramic-mugs-supplier-philippines/",
    "/sea/wholesale-ceramic-tableware/",
    "/in/wholesale-crockery-ceramic-plates-india/",
    "/ro/farfurii-vesela-horeca-en-gros/",
    "/nl/servies-horeca-groothandel/",
    "/tr/toptan-porselen-tabak-seramik-kupa/",
    "/pt/loica-pratos-restaurante-portugal/",
    "/es/vajillas-por-mayor-ecuador/",
    "/ar/saudi-ceramic-tableware-mugs-wholesale/",
    "/ar/restaurant-tableware/",
    "/es/vajilla-hosteleria-espana/",
    "/es/mugs-vajillas-por-mayor-colombia/",
    "/pt/pratos-canecas-porcelana-atacado/",
    "/na/wholesale-closeout-dinnerware-us-canada/",
    "/eu/wholesale-clearance-crockery-uk/",
  ]);
  return entries.map(entry => {
    const path = new URL(entry.url).pathname;
    if (revisedJan01.has(path)) {
      const jan01 = new Date("2027-01-01");
      return entry.lastModified && new Date(entry.lastModified) > jan01 ? entry : { ...entry, lastModified: jan01 };
    }
    if (dec31StockPaths.has(path)) {
      const updated = new Date("2026-12-31");
      return entry.lastModified && new Date(entry.lastModified) > updated ? entry : { ...entry, lastModified: updated };
    }
    if (dec30StockPaths.has(path) || path === "/guides/") {
      const updated = new Date(path === "/guides/" ? catalogPdf.updated : "2026-12-30");
      return entry.lastModified && new Date(entry.lastModified) > updated ? entry : { ...entry, lastModified: updated };
    }
    if (revisedDec29.has(path)) {
      const dec29 = new Date("2026-12-29");
      return entry.lastModified && new Date(entry.lastModified) > dec29 ? entry : { ...entry, lastModified: dec29 };
    }
    if (!revised.has(path) && !path.startsWith("/products/")) return entry;
    const updated = new Date("2026-12-28");
    return entry.lastModified && new Date(entry.lastModified) > updated ? entry : { ...entry, lastModified: updated };
  });
}
