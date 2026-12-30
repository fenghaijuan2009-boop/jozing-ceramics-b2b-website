"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "../buyer-estimate.module.css";

const markets = [
  "US (FDA / California Prop 65)",
  "EU (84/500/EEC / LFGB)",
  "UK Food Contact Materials",
  "Africa (Egypt NAFEZA / Kenya KEBS / Nigeria SONCAP / SABS)",
  "Middle East & GCC (Saudi SABER / UAE)",
  "Latin America (Chile / Peru / Brazil / Bolivia / Venezuela)",
  "Australia & New Zealand",
  "Japan (JFSL) / South Korea (MFDS)",
];

const products = [
  "White Hotel Porcelain Plates (200+ pcs / ton)",
  "Bulk Ceramic Coffee Mugs (60-pc cartons / 200+ pcs)",
  "Mixed Ton / Container Closeout Stocklots (20GP / 40HQ)",
  "Wholesale Ceramic Bowls & Platters",
  "Custom OEM / ODM Branded Dinnerware",
];

export function SafetyQuoteBox({ sourcePath = "/blog/is-ceramic-dinnerware-from-china-safe/" }: { sourcePath?: string }) {
  const [market, setMarket] = useState(markets[0]);
  const [product, setProduct] = useState(products[0]);
  const [quantity, setQuantity] = useState("1,000 pieces or 1 ton");

  const brief = `${product} — Compliance check for ${market}`;
  const complianceMsg = `Checking food-contact & pre-shipment inspection scope for ${product} (${quantity.trim() || "bulk order"}) shipping to ${market}. Please confirm applicability of your 2023 SGS/ZTS sample reports or quote batch-specific lab testing and current stock availability.`;
  const contactHref = `/contact/?${new URLSearchParams({
    product: brief,
    quantity: quantity.trim() || "To be confirmed",
    purchaseType: product.includes("OEM") ? "OEM / ODM" : product.includes("Container") ? "Mixed container" : "Ready stock",
    message: complianceMsg,
    source: sourcePath,
  }).toString()}#rfq-form`;
  const whatsappText = `Hello JOZING, I am checking food-contact documentation for ${product} (${quantity.trim() || "bulk order"}) for ${market}. Please confirm whether your 2023 SGS/ZTS sample reports apply or share batch-testing & quote options.`;

  return (
    <aside className={styles.box} id="safety-brief" aria-labelledby="safety-brief-title">
      <p className={styles.label}>Compliance &amp; Sample Quote Shortcut · B2B Buyers</p>
      <h2 id="safety-brief-title">Request food-contact report scope &amp; a wholesale quote</h2>
      <div className={styles.fields}>
        <label>
          Destination market standard
          <select value={market} onChange={(e) => setMarket(e.target.value)}>
            {markets.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </label>
        <label>
          Product category
          <select value={product} onChange={(e) => setProduct(e.target.value)}>
            {products.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          Estimated order quantity
          <input
            type="text"
            value={quantity}
            maxLength={100}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 1,000 pcs / 50 cartons / 1 ton"
          />
        </label>
      </div>
      <p className={styles.moqHint}>
        Scope note: JOZING&apos;s published 2023 SGS (CANHG2307611901) and ZTS (ZTS23090909ZRCR1) reports cover the identified submitted samples only. Confirm applicability or batch-specific laboratory testing for your exact SKU before ordering.
      </p>
      <div className={styles.actions}>
        <a className={styles.primaryBtn} href={contactHref} rel="nofollow">
          Send compliance &amp; quote brief →
        </a>
        <a
          className={styles.waBtn}
          href={`https://wa.me/8617825907898?text=${encodeURIComponent(whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          data-inquiry-category="blog-safety-brief"
        >
          Ask on WhatsApp ↗
        </a>
        <Link href="/factory/test-reports/">Review original SGS &amp; ZTS PDFs →</Link>
      </div>
    </aside>
  );
}
