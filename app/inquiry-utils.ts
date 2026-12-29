export const purchaseTypes = ["Ready stock", "OEM / ODM", "Mixed container", "Not sure yet"] as const;
const sourcePaths = [
  "/",
  "/stock/",
  "/stock/ceramic-plates/",
  "/stock/ceramic-bowl/",
  "/stock/ceramic-cup-saucers/",
  "/stock/dinner-set-tableware/",
  "/stock/ceramic-mug-cup/",
  "/stock/hot-sale-by-ton-carton/",
  "/oem-odm/",
  "/oem-odm/bakeware/",
  "/oem-odm/custom-ceramic-mugs/",
  "/contact/",
  "/blog/how-many-plates-does-a-restaurant-need/",
  "/blog/restaurant-dinnerware-breakage/",
  "/blog/is-ceramic-dinnerware-from-china-safe/",
  "/guides/ceramic-price-per-ton-to-price-per-piece/",
  "/es/vajilla-por-tonelada/",
  "/es/vajilla-por-mayor/",
  "/es/tazas-por-mayor/",
  "/es/vajilla-de-porcelana-por-mayor/",
  "/es/importar-vajilla-de-china-a-bolivia/",
  "/es/venezuela/",
  "/fr/vaisselle-professionnelle/",
  "/ar/restaurant-tableware/",
  "/africa/wholesale-crockery/",
  "/africa/south-africa-wholesale-crockery/",
  "/africa/nigeria-wholesale-ceramic-plates/",
  "/africa/east-africa-kenya-tanzania-crockery/",
  "/fr/grossiste-vaisselle-maroc-maghreb/",
  "/ar/egypt-porcelain-plates-wholesale/",
  "/pt/louca-por-grosso-angola/",
  "/pt/louca-ceramica-atacado-brasil/",
  "/pt/pratos-canecas-porcelana-atacado/",
  "/au/wholesale-crockery-australia/",
  "/ja/ceramic-tableware-wholesale/",
  "/ko/ceramic-tableware-wholesale/",
  "/sea/wholesale-ceramic-tableware/",
  "/vi/bat-dia-nha-hang-gia-si/",
  "/id/grosir-piring-keramik-hotel/",
  "/th/ceramic-tableware-wholesale/",
  "/mena/wholesale-crockery-dubai/",
  "/ar/import-ceramic-china-wholesale/",
  "/eu/wholesale-clearance-crockery-uk/",
  "/de/geschirr-restposten-grosshandel/",
  "/fr/destockage-vaisselle-grossiste/",
  "/na/wholesale-closeout-dinnerware-us-canada/",
  "/es/vajillas-mayoreo-mexico/",
  "/ru/posuda-optom-iz-kitaya/",
  "/ru/kruzhki-i-tarelki-optom/",
  "/ru/posuda-optom-kazakhstan-almaty/",
];
// Only published routes, never query strings or contact details.
export function safeSourcePath(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value, "https://www.jozing.com");
    if (!["https://www.jozing.com", "https://www.jozing.cn", "https://jozing.cn", "https://jozing.com"].includes(url.origin)) return null;
    const path = url.pathname.endsWith("/") ? url.pathname : url.pathname + "/";
    return sourcePaths.includes(path) || /^\/products\/[a-z0-9-]+\/$/.test(path) ? path : null;
  } catch { return null; }
}
export function procurementGroup(path: string): string {
  if (path === "/es/vajilla-por-tonelada/" || path.startsWith("/africa/") || path.startsWith("/sea/") || path.startsWith("/mena/") || path.startsWith("/eu/") || path.startsWith("/de/") || path.startsWith("/na/") || path.startsWith("/ru/") || path.startsWith("/vi/") || path.startsWith("/id/") || path.startsWith("/th/") || path.startsWith("/pt/") || path.startsWith("/au/") || path.startsWith("/ja/") || path.startsWith("/ko/") || path === "/ar/import-ceramic-china-wholesale/" || path === "/ar/egypt-porcelain-plates-wholesale/" || path === "/fr/destockage-vaisselle-grossiste/" || path === "/fr/grossiste-vaisselle-maroc-maghreb/" || path === "/es/vajillas-mayoreo-mexico/" || path === "/es/importar-vajilla-de-china-a-bolivia/" || path === "/es/venezuela/") return "stock";
  if (path === "/stock/ceramic-plates/" || path === "/es/vajilla-por-mayor/") return "plates";
  if (path === "/stock/dinner-set-tableware/" || path === "/fr/vaisselle-professionnelle/" || path === "/ar/restaurant-tableware/" || path === "/es/vajilla-de-porcelana-por-mayor/") return "dinnerware";
  if (path === "/stock/ceramic-mug-cup/" || path === "/es/tazas-por-mayor/") return "mugs";
  if (path.startsWith("/oem-odm/")) return "oem";
  if (path.startsWith("/products/")) return "product";
  if (path.startsWith("/stock/")) return "stock";
  if (path.startsWith("/blog/") || path.startsWith("/guides/")) return "content";
  return path === "/" ? "home" : "other";
}
export function inquiryReference(): string {
  return "JZ-" + new Date().toISOString().slice(0, 10).replaceAll("-", "") + "-" + crypto.randomUUID().slice(0, 8).toUpperCase();
}
export function buildInquiry(data: Record<string, string>, reference: string, source: string, productUrl = ""): string {
  return ["Hello JOZING, I would like to request a ceramic tableware quotation.",
    "Inquiry reference: " + reference,
    "Source page: https://www.jozing.com" + (safeSourcePath(source) ?? "/contact/"),
    "Purchase type: " + (purchaseTypes.some(t => t === data.purchaseType) ? data.purchaseType : "Not sure yet"),
    productUrl && safeSourcePath(productUrl)?.startsWith("/products/") ? "Product page: https://www.jozing.com" + safeSourcePath(productUrl) : "",
    "Product / reference: " + data.product, "Required quantity: " + data.quantity, "Country / market: " + data.country,
    data.destination && "Destination port: " + data.destination, data.email && "Work email: " + data.email,
    data.message && "Additional requirements: " + data.message,
  ].filter(Boolean).join("\n");
}

export const sourceGroups = ["plates", "dinnerware", "mugs", "oem", "product", "stock", "home", "content", "other"] as const;
const aiProviders = ["chatgpt", "gemini", "perplexity", "claude", "copilot", "deepseek", "grok"] as const;
const providersBySignal = {
  ai_tag: aiProviders,
  ai_referrer: aiProviders,
  campaign: ["linkedin", "youtube", "facebook", "alibaba", "made_in_china", "google"],
  ad_link: ["google"],
  referrer: ["google", "bing", "yahoo", "brave", "duckduckgo", "facebook", "linkedin", "youtube", "instagram", "other_referral"],
  none: ["unattributed"],
} as const;
export type VisitSource = {
  signal: keyof typeof providersBySignal;
  provider: (typeof providersBySignal)[keyof typeof providersBySignal][number];
  landing: string;
};
export function validateVisitSource(raw: unknown): VisitSource | undefined {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return;
  const { signal, provider, landing } = raw as VisitSource;
  if (typeof signal !== "string" || !Object.hasOwn(providersBySignal, signal)) return;
  if (!(providersBySignal[signal] as readonly string[]).includes(provider) || !sourceGroups.some(group => group === landing)) return;
  return { provider, signal, landing };
}
export function isTestBrief(data: Record<string, string>) {
  return Object.values(data).some(value => /\btest[\s_-]*only\b/i.test(value));
}
export function inquirySource(params: URLSearchParams, path: string, referrer: string) {
  const current = safeSourcePath(path);
  return safeSourcePath(params.get("source")) ??
    (current === "/contact/" ? safeSourcePath(params.get("productUrl")) ?? safeSourcePath(referrer) : null) ??
    current ?? safeSourcePath(referrer) ?? "/contact/";
}
