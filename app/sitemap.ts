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
  const categories=stockCategories.filter(c=>c.codes.length).map(c=>({url:`${origin}/stock/${c.slug}/`,lastModified:c.slug==="dinner-set-tableware"?new Date("2026-12-19"):["ceramic-plates","ceramic-mug-cup","hot-sale-by-ton-carton"].includes(c.slug)?new Date("2026-12-18"):["ceramic-bowl"].includes(c.slug)?new Date("2026-12-04"):["ceramic-cup-saucers"].includes(c.slug)?new Date("2026-12-01"):c.codes.includes("JZ-A11000036308030")?new Date("2026-10-23"):c.codes.some(code=>oct8UpdatedCodes.includes(code))?new Date("2026-10-08"):c.codes.some(code=>sep28UpdatedCodes.includes(code))?new Date("2026-09-28"):(c.codes.includes("JZ-A1601732106162") || buyingPages[c.slug] || c.slug === "ceramic-canister-jar")?new Date("2026-09-25"):c.codes.some(code=>refreshedCodes.has(code))?new Date("2026-09-22"):c.codes.some(code=>sep21Codes.has(code))?new Date("2026-09-21"):c.codes.some(code=>sep18Codes.has(code))?new Date("2026-09-18"):c.codes.some(code=>importedCodes.has(code))?new Date("2026-09-14"):now,changeFrequency:"weekly" as const,priority:.7}));
  return[{url:`${origin}/africa/wholesale-crockery/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/africa/south-africa-wholesale-crockery/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/africa/nigeria-wholesale-ceramic-plates/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/pt/louca-por-grosso-angola/`,lastModified:new Date("2026-12-19"),changeFrequency:"weekly",priority:.8},{url:`${origin}/ar/restaurant-tableware/`,lastModified:new Date("2026-12-19"),changeFrequency:"weekly",priority:.8},{url:`${origin}/fr/vaisselle-professionnelle/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/vajilla-por-mayor/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/tazas-por-mayor/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/vajilla-por-tonelada/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.85},{url:`${origin}/es/vajilla-de-porcelana-por-mayor/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.8},{url:`${origin}/es/importar-vajilla-de-china-a-bolivia/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.8},{url:`${origin}/es/venezuela/`,lastModified:new Date("2026-12-18"),changeFrequency:"weekly",priority:.8},{url:`${origin}/factory/test-reports/`,lastModified:new Date("2026-10-27"),changeFrequency:"yearly",priority:.7},{url:`${origin}/factory/culture/`,lastModified:new Date("2026-11-10"),changeFrequency:"monthly",priority:.7},{url:`${origin}/oem-odm/bakeware/`,lastModified:new Date("2026-10-12"),changeFrequency:"monthly",priority:.7},{url:`${origin}/oem-odm/custom-ceramic-mugs/`,lastModified:new Date("2026-12-18"),changeFrequency:"monthly",priority:.8},...core.map(page=>[`${origin}/`,`${origin}/about/`,`${origin}/supplier-profile/`].includes(page.url)?{...page,lastModified:new Date("2026-12-19")}:[`${origin}/stock/`,`${origin}/oem-odm/`,`${origin}/guides/`,`${origin}/blog/`].includes(page.url)?{...page,lastModified:new Date("2026-12-18")}:page.url===`${origin}/contact/`?{...page,lastModified:new Date("2026-10-27")}:page),...products,...categories,...articles,...blogs,{url:`${origin}/stock/catalog/`,lastModified:new Date("2026-12-01"),changeFrequency:"weekly",priority:.8}]
}
