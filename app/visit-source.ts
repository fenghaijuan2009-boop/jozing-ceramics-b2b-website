import { readCampaignAttribution } from "./analytics-attribution";
import { procurementGroup, safeSourcePath, type VisitSource, validateVisitSource } from "./inquiry-utils";

export const consentKey = "jozing-measurement-consent-v2";
const visitKey = "jozing-visit-source-v1";
const lifetime = 30 * 60 * 1000;
const aiSites = {
  "chatgpt.com": "chatgpt", "chat.openai.com": "chatgpt",
  "gemini.google.com": "gemini", "perplexity.ai": "perplexity",
  "claude.ai": "claude", "copilot.microsoft.com": "copilot",
  "chat.deepseek.com": "deepseek", "grok.com": "grok",
} as const;
const channels = {
  ...aiSites, "google.com": "google", "bing.com": "bing", "search.yahoo.com": "yahoo",
  "search.brave.com": "brave", "duckduckgo.com": "duckduckgo",
  "facebook.com": "facebook", "m.facebook.com": "facebook", "l.facebook.com": "facebook",
  "linkedin.com": "linkedin", "lnkd.in": "linkedin", "youtube.com": "youtube",
  "m.youtube.com": "youtube", "youtu.be": "youtube", "instagram.com": "instagram",
} as const;
const internal = new Set(["jozing.com", "jozing.cn"]);
function domain(referrer: string) {
  try {
    const u = new URL(referrer);
    return ["https:", "http:"].includes(u.protocol) ? u.hostname.toLowerCase().replace(/^www\./, "") : "";
  } catch { return ""; }
}
export function safeReferrer(referrer: string) {
  const host = domain(referrer);
  return host && (Object.hasOwn(channels, host) || internal.has(host) || /^google\.(?:[a-z]{2}|(?:com|co)\.[a-z]{2})$/.test(host))
    ? "https://" + host + "/" : "";
}

// Work with a fixed vocabulary. Never infer an AI answer from google.com or bing.com.
export function entrySource(search: string, referrer: string, path: string): VisitSource | null {
  const params = new URLSearchParams(search);
  const landing = procurementGroup(safeSourcePath(path) ?? "/unknown/");
  const campaign = readCampaignAttribution(search);
  const host = domain(referrer);
  if (campaign) return { provider: campaign.campaign_source, signal: "campaign", landing };
  if (["gclid", "gbraid", "wbraid"].some(key => {
    const ids = params.getAll(key);
    return ids.length === 1 && /^[A-Za-z0-9_-]{10,256}$/.test(ids[0]);
  })) return { provider: "google", signal: "ad_link", landing };
  const source = params.getAll("utm_source");
  const tag = source.length === 1 ? source[0].toLowerCase().replace(/^www\./, "") : "";
  const match = Object.entries(aiSites).find(([hostname, name]) => tag === hostname || tag === name);
  if (match) return { provider: match[1], signal: "ai_tag", landing };
  if (!host || internal.has(host)) return null;
  if (Object.hasOwn(aiSites, host)) return { provider: aiSites[host as keyof typeof aiSites], signal: "ai_referrer", landing };
  const provider = Object.hasOwn(channels, host) ? channels[host as keyof typeof channels]
    : safeReferrer(referrer) ? "google" : "other_referral";
  return { provider, signal: "referrer", landing };
}

let active: { source: VisitSource; timestamp: number } | undefined;
export function clearVisit() {
  active = undefined;
  try { sessionStorage.removeItem(visitKey); } catch { /* Private browsing. */ }
}
function lastVisit() {
  try {
    const last = active ?? JSON.parse(sessionStorage.getItem(visitKey) ?? "null");
    if (!last || !Number.isFinite(last.timestamp) || Date.now() < last.timestamp || Date.now() - last.timestamp >= lifetime) return;
    return validateVisitSource(last.source);
  } catch { return; }
}
export function startVisit() {
  // Only called after opt-in. A new external arrival takes priority over tab history.
  const fresh = entrySource(location.search, document.referrer, location.pathname);
  const source: VisitSource = fresh ?? lastVisit() ?? { provider: "unattributed", signal: "none", landing: procurementGroup(safeSourcePath(location.pathname) ?? "/unknown/") };
  active = { source, timestamp: Date.now() };
  try { sessionStorage.setItem(visitKey, JSON.stringify(active)); } catch { /* Memory-only when blocked. */ }
  return source;
}
export function inquiryVisit() {
  try {
    if (localStorage.getItem(consentKey) !== "accepted") return;
    return lastVisit();
  } catch { return; }
}
export function analyticsFields(visit?: VisitSource) {
  return visit ? { visit_source: visit.provider, source_signal: visit.signal, landing_group: visit.landing } : {};
}
export function aiCampaign(visit: VisitSource) {
  return visit.signal === "ai_tag" || visit.signal === "ai_referrer"
    ? { campaign_source: visit.provider, campaign_medium: "referral" } : {};
}
