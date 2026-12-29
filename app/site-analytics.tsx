"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { readCampaignAttribution } from "./analytics-attribution";
import { procurementGroup, purchaseTypes, sourceGroups } from "./inquiry-utils";
import { adsId, adsPageLocation, conversionParameters } from "./ads-measurement";
import { aiCampaign, analyticsFields, clearVisit, consentKey, inquiryVisit, safeReferrer, startVisit } from "./visit-source";

type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

export function SiteAnalytics({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const [consent, setConsent] = useState<string | null>(null);
  const [showChoice, setShowChoice] = useState(false);
  // Consent is browser-only; hydrate it after the matching server/client first render.
  useEffect(() => {
    function sync() {
      let preference: string | null = null;
      try { preference = localStorage.getItem(consentKey); } catch { /* Optional storage. */ }
      setConsent(preference === "accepted" || preference === "declined" ? preference : "unset");
    }
    sync();
    const changed = (event: StorageEvent) => {
      if (event.key !== consentKey && event.key !== null) return;
      if (event.newValue !== "accepted") {
        clearVisit();
        if (document.querySelector("script[data-jozing-measurement]")) location.reload();
      }
      sync();
    };
    window.addEventListener("storage", changed);
    return () => window.removeEventListener("storage", changed);
  }, []);
  useEffect(() => {
    if (consent !== "accepted" || !/^G-[A-Z0-9]+$/.test(measurementId)) return;
    const w = window as AnalyticsWindow;
    const visit = startVisit();
    w.dataLayer = w.dataLayer || [];
    // gtag's queue expects an Arguments object, as in Google's installation snippet.
    // eslint-disable-next-line prefer-rest-params
    w.gtag = w.gtag || function () { w.dataLayer!.push(arguments); };
    w.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted", ad_personalization: "denied" });
    w.gtag("js", new Date());
    // Google Ads base tag from the account snippet; this does not record a lead.
    w.gtag("config", adsId, { allow_ad_personalization_signals: false, page_location: adsPageLocation(location.href), page_referrer: safeReferrer(document.referrer) });
    w.gtag("config", measurementId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location.origin + location.pathname, page_referrer: safeReferrer(document.referrer), ...(readCampaignAttribution(location.search) ?? aiCampaign(visit)) });
    const script = document.createElement("script");
    script.dataset.jozingMeasurement = "true";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${adsId}`;
    document.head.appendChild(script);
    return () => { script.remove(); };
  }, [consent, measurementId]);
  useEffect(() => {
    if (consent !== "accepted" || !/^G-[A-Z0-9]+$/.test(measurementId)) return;
    const w = window as AnalyticsWindow;
    const page = location.origin + pathname;
    const visit = analyticsFields(inquiryVisit());
    w.gtag?.("set", { page_location: page, page_referrer: safeReferrer(document.referrer) });
    w.gtag?.("event", "page_view", { page_location: page, page_title: document.title, content_group: procurementGroup(pathname), ...visit, send_to: measurementId });
    const product = document.querySelector<HTMLElement>("[data-product-code]");
    const productCode = product?.dataset.productCode;
    if (productCode) w.gtag?.("event", "view_item", { items: [{ item_id: productCode, item_name: product.dataset.productName, item_category: product.dataset.productCategory }], page_location: page, ...visit, send_to: measurementId });
    const click = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      if (link.hasAttribute("data-catalog-download")) {
        w.gtag?.("event", "catalogue_open", { catalogue_id: "jozing-product-catalogue", destination: "website_pdf", page_location: page, ...visit, send_to: measurementId });
        return;
      }
      const href = link.getAttribute("href") || "";
      if (href.startsWith("/contact/?product=") || link.hasAttribute("data-port-quote")) {
        const market = link.dataset.portQuote;
        const route = market && ["kenya", "tanzania", "nigeria", "ghana", "south-africa"].includes(market) ? { quote_market: market } : {};
        w.gtag?.("event", "quote_request_click", { ...route, ...(productCode ? { item_id: productCode } : {}), page_location: page, ...visit, send_to: measurementId });
        return;
      }
      const clickedItem = link.dataset.inquiryItem ?? productCode;
      const clickedCategory = link.dataset.inquiryCategory;
      let channel: string | null = null;
      if (/^https:\/\/wa\.me\//.test(href)) channel = "whatsapp";
      if (/^mailto:/i.test(href)) channel = "email";
      if (!channel) return;
      w.gtag?.("event", "contact_click", { channel, content_group: procurementGroup(pathname), ...(clickedItem ? { item_id: clickedItem } : {}), ...(clickedCategory ? { item_category: clickedCategory } : {}), page_location: page, ...visit, send_to: measurementId });
    };
    const handoff = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      if (!detail || !["whatsapp", "email"].includes(detail.channel) || !purchaseTypes.includes(detail.purchase_type) || !sourceGroups.includes(detail.source_group)) return;
      w.gtag?.("event", "inquiry_handoff", { channel: detail.channel, purchase_type: detail.purchase_type, source_group: detail.source_group, page_location: page, ...visit, send_to: measurementId });
    };
    document.addEventListener("click", click);
    const counted = new Set<string>();
    const saved = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      if (!detail || !purchaseTypes.includes(detail.purchase_type) || !sourceGroups.includes(detail.source_group)) return;
      const conversion = conversionParameters(detail);
      if (!conversion || counted.has(conversion.transaction_id)) return;
      counted.add(conversion.transaction_id);
      w.gtag?.("event", "inquiry_saved", { purchase_type: detail.purchase_type, source_group: detail.source_group, page_location: page, ...analyticsFields(inquiryVisit()), send_to: measurementId });
      w.gtag?.("event", "conversion", { ...conversion, page_location: adsPageLocation(location.href), allow_ad_personalization_signals: false });
    };
    document.addEventListener("jozing:inquiry-saved", saved);
    document.addEventListener("jozing:inquiry-handoff", handoff);
    return () => { document.removeEventListener("click", click); document.removeEventListener("jozing:inquiry-handoff", handoff); document.removeEventListener("jozing:inquiry-saved", saved); };
  }, [consent, pathname, measurementId]);
  function choose(value: "accepted" | "declined") {
    try { localStorage.setItem(consentKey, value); } catch { /* Only in this view. */ }
    if (value === "declined") clearVisit();
    if (consent === "accepted" && value === "declined") {
      (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = true;
      location.reload();
      return;
    }
    setConsent(value);
    setShowChoice(false);
  }
  if (consent === null) return null;
  const spanish = pathname.startsWith("/es/");
  const label = spanish ? "Preferencias de medición" : "Measurement preferences";
  if (consent !== "unset" && !showChoice) return <button className="analytics-settings" type="button" onClick={() => setShowChoice(true)}>{label}</button>;
  return <aside className="analytics-choice" aria-label={label}>
    <p>{spanish
      ? "¿Permites cookies de Google para medir visitas, fuentes y consultas de anuncios? Sin publicidad personalizada ni datos de contacto."
      : "Allow Google cookies to measure visits, referral sources and ad inquiries? No personalized ads or contact details."}{" "}
      <a href="/inquiry-privacy/">{spanish ? "Privacidad" : "Privacy"}</a>
    </p>
    <div>
      <button type="button" onClick={() => choose("accepted")}>{spanish ? "Permitir medición" : "Allow measurement"}</button>
      <button type="button" onClick={() => choose("declined")}>{spanish ? "Rechazar" : "Decline"}</button>
    </div>
  </aside>;
}
