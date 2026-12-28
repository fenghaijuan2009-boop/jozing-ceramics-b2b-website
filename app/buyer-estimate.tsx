"use client";

import { useState } from "react";
import styles from "./buyer-estimate.module.css";

type Field = [label: string, initial: string, min: number, step: number];
type Estimate = {
  title: string; fields: Field[]; note: string; result: string;
  calculate: (values: number[]) => number; format: (value: number) => string;
  path: string; action: string; sourcePath: string;
  quoteProduct: (values: number[], result: number) => string;
  quoteQuantity: (values: number[], result: number) => string;
  whatsappText: (values: number[], result: number) => string;
};
const number = new Intl.NumberFormat("en-US");
const usd = (digits: number) => {
  const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits });
  return (amount: number) => formatter.format(amount);
};
const estimates: Record<"plates" | "breakage" | "ton", Estimate> = {
  plates: {
    title: "How many plates of one size?",
    fields: [["Guests per seating", "60", 1, 1], ["Plates per guest", "1", 1, 1], ["Seatings before reuse", "2", 1, 1], ["Spare allowance (%)", "10", 0, 0.01]],
    note: "Count only seatings served before clean plates return. Multiply the first three numbers, add spares and round up. Repeat for each size.",
    result: "Plates to have on hand", calculate: ([guests, pieces, waves, spare]) => Math.ceil(guests * pieces * waves * (10000 + Math.round(spare * 100)) / 10000),
    format: n => number.format(n), path: "/stock/ceramic-plates/", action: "Compare plate prices and minimums",
    sourcePath: "/blog/how-many-plates-does-a-restaurant-need/",
    quoteProduct: () => "Wholesale restaurant white porcelain plates (calculated count)",
    quoteQuantity: (_v, result) => `${number.format(result)} plates (per size)`,
    whatsappText: ([guests, pieces, waves, spare], result) =>
      `Hello JOZING, I used your restaurant plate calculator: ${number.format(result)} plates needed (${guests} guests × ${pieces}/guest × ${waves} seatings + ${spare}% spares). Please quote matching wholesale white plates, MOQ (200+ pcs) and carton packing.`,
  },
  breakage: {
    title: "What does breakage cost each year?",
    fields: [["Pieces lost per month", "8", 0, 1], ["Replacement cost per piece (USD)", "2.50", 0.01, 0.01]],
    note: "Multiply monthly losses by the cost of one replacement and by 12. Use your delivered cost, including freight, for a more complete budget.",
    result: "Annual replacement cost", calculate: ([lost, price]) => lost * price * 12,
    format: usd(2), path: "/guides/ceramic-tableware-quality-inspection-checklist/", action: "Open the quality inspection checklist",
    sourcePath: "/blog/restaurant-dinnerware-breakage/",
    quoteProduct: () => "Wholesale chip-resistant restaurant replacement plates",
    quoteQuantity: ([lost]) => `${number.format(Math.max(Math.round(lost * 12), 200))} replacement plates / year`,
    whatsappText: ([lost, price], result) =>
      `Hello JOZING, I estimated ${usd(2)(result)}/year in plate breakage (${lost} plates/month at $${price} each). Please recommend durable wholesale white restaurant plates with MOQ and carton packing.`,
  },
  ton: {
    title: "What is the cost per saleable piece?",
    fields: [["Quoted USD per ton", "300", 0.01, 0.01], ["Chargeable tons", "2", 0.001, 0.001], ["Saleable pieces in the full lot", "4000", 1, 1], ["Other costs for the lot (USD)", "0", 0, 0.01]],
    note: "Multiply the quoted rate by billable tons, add costs excluded from the quote, then divide by the confirmed saleable count. Check net versus packed weight. This is a lot average across sizes.",
    result: "Average USD per saleable piece", calculate: ([rate, tons, count, costs]) => (rate * tons + costs) / count,
    format: usd(4), path: "/stock/hot-sale-by-ton-carton/", action: "Check listed ton and carton tiers",
    sourcePath: "/guides/ceramic-price-per-ton-to-price-per-piece/",
    quoteProduct: () => "Wholesale ceramic tableware stocklots by the ton",
    quoteQuantity: ([, tons]) => `${tons} metric tons`,
    whatsappText: ([rate, tons, count], result) =>
      `Hello JOZING, I modeled a ${tons}-ton ceramic stock lot (est. ${number.format(count)} pcs at ~$${rate}/ton ≈ ${usd(4)(result)}/pc). Please share current ton-priced lots, dated photos, net/gross weights and packing list.`,
  },
};

export function BuyerEstimate({ kind }: { kind: keyof typeof estimates }) {
  const model = estimates[kind];
  const [inputs, setInputs] = useState(() => model.fields.map(field => field[1]));
  const values = inputs.map(Number);
  const valid = model.fields.every(([, , min, step], index) => {
    const value = values[index];
    return inputs[index] !== "" && Number.isFinite(value) && value >= min && value <= 100000000 &&
      Math.abs(value / step - Math.round(value / step)) < 0.00001;
  });
  const result = valid ? model.calculate(values) : NaN;
  const hasResult = Number.isFinite(result) && result <= Number.MAX_SAFE_INTEGER;
  const contactHref = hasResult
    ? `/contact/?${new URLSearchParams({
        product: model.quoteProduct(values, result),
        quantity: model.quoteQuantity(values, result),
        purchaseType: "Ready stock",
        source: model.sourcePath,
      }).toString()}`
    : "/contact/";
  const whatsappHref = hasResult
    ? `https://wa.me/8617825907898?text=${encodeURIComponent(model.whatsappText(values, result))}`
    : "https://wa.me/8617825907898";

  return <aside className={styles.box} id="estimate" aria-labelledby="estimate-title">
    <p className={styles.label}>Planning example · Enter your own figures</p>
    <h2 id="estimate-title">{model.title}</h2>
    <div className={styles.fields}>
      {model.fields.map(([label, , min, step], index) => <label key={label}>{label}
        <input type="number" min={min} step={step} max={100000000} inputMode={step === 1 ? "numeric" : "decimal"}
          value={inputs[index]} onChange={event => {
            const next = event.target.value;
            setInputs(previous => previous.map((item, i) => i === index ? next : item));
          }} required />
      </label>)}
    </div>
    <output aria-live="polite"><span>{model.result}</span>
      {hasResult
        ? <strong>{model.format(result)}</strong> : <span>Check the input amounts, units and decimal places.</span>}
    </output>
    <p>{model.note}</p>
    {kind === "plates" && hasResult && result < 200 && (
      <p className={styles.moqHint}>
        Wholesale note: individual ready-stock white plates start at 200 pieces per design. Many restaurants combine dinner plates, side plates and spares to meet factory minimums.
      </p>
    )}
    <div className={styles.actions}>
      <a className={styles.primaryBtn} href={contactHref} rel="nofollow">Quote this calculated quantity →</a>
      <a className={styles.waBtn} href={whatsappHref} target="_blank" rel="noopener noreferrer" data-inquiry-category={`calculator-${kind}`}>Send estimate on WhatsApp ↗</a>
      <a href={model.path}>{model.action} →</a>
    </div>
  </aside>;
}
