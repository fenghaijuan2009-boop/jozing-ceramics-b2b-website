"use client";

import { useState } from "react";
import styles from "./buyer-estimate.module.css";

type Field = [label: string, initial: string, min: number, step: number];
type Preset = { label: string; values: string[] };
type Estimate = {
  title: string;
  fields: Field[];
  presets: Preset[];
  presetNote?: string;
  note: string;
  result: string;
  calculate: (values: number[]) => number;
  format: (value: number) => string;
  path: string;
  action: string;
  sourcePath: string;
  quoteProduct: (values: number[], result: number) => string;
  quoteQuantity: (values: number[], result: number) => string;
  quoteMessage: (values: number[], result: number) => string;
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
    presets: [
      { label: "40-seat Café", values: ["40", "1", "2", "10"] },
      { label: "60-seat Bistro", values: ["60", "1", "2", "10"] },
      { label: "100-seat Casual Dining", values: ["100", "1", "3", "15"] },
      { label: "150-seat Hotel Banquet", values: ["150", "1", "2", "15"] },
    ],
    presetNote: "Quick venue examples — adjust any field to match your menu and dish-washing cycle.",
    note: "Count only seatings served before clean plates return. Multiply the first three numbers, add spares and round up. Repeat for each size.",
    result: "Plates to have on hand (one size)",
    calculate: ([guests, pieces, waves, spare]) => Math.ceil(guests * pieces * waves * (10000 + Math.round(spare * 100)) / 10000),
    format: n => number.format(n),
    path: "/stock/ceramic-plates/",
    action: "Compare plate prices and minimums",
    sourcePath: "/blog/how-many-plates-does-a-restaurant-need/",
    quoteProduct: () => "Wholesale restaurant white porcelain plates (calculated count)",
    quoteQuantity: (_v, result) => `${number.format(result)} plates (per size)`,
    quoteMessage: ([guests, pieces, waves, spare], result) =>
      `Restaurant plate calculator estimate: ${number.format(result)} plates for one size (${guests} guests × ${pieces}/guest × ${waves} seatings + ${spare}% spares). Please quote matching wholesale white hotel porcelain plates, MOQ (200+ pcs per SKU) and carton packing.`,
    whatsappText: ([guests, pieces, waves, spare], result) =>
      `Hello JOZING, I used your restaurant plate calculator: ${number.format(result)} plates needed (${guests} guests × ${pieces}/guest × ${waves} seatings + ${spare}% spares). Please quote matching wholesale white plates, MOQ (200+ pcs) and carton packing.`,
  },
  breakage: {
    title: "What does breakage cost each year?",
    fields: [["Pieces lost per month", "8", 0, 1], ["Replacement cost per piece (USD)", "2.50", 0.01, 0.01]],
    presets: [
      { label: "Café (6 pcs/mo)", values: ["6", "2.50"] },
      { label: "Busy Bistro (15 pcs/mo)", values: ["15", "2.80"] },
      { label: "Hotel / Banquet (40 pcs/mo)", values: ["40", "3.20"] },
    ],
    presetNote: "Illustrative monthly breakage scenarios — enter your actual losses and landed unit cost.",
    note: "Multiply monthly losses by the cost of one replacement and by 12. Use your delivered cost, including freight, for a more complete budget.",
    result: "Annual replacement cost",
    calculate: ([lost, price]) => lost * price * 12,
    format: usd(2),
    path: "/guides/ceramic-tableware-quality-inspection-checklist/",
    action: "Open the quality inspection checklist",
    sourcePath: "/blog/restaurant-dinnerware-breakage/",
    quoteProduct: () => "Wholesale chip-resistant restaurant replacement plates",
    quoteQuantity: ([lost]) => `${number.format(Math.max(Math.round(lost * 12), 200))} replacement plates / year`,
    quoteMessage: ([lost, price], result) =>
      `Breakage calculator estimate: ${usd(2)(result)}/year (${lost} plates/month at $${price} each). Please recommend durable wholesale white porcelain replacement plates with rim reinforcement, MOQ and carton packing.`,
    whatsappText: ([lost, price], result) =>
      `Hello JOZING, I estimated ${usd(2)(result)}/year in plate breakage (${lost} plates/month at $${price} each). Please recommend durable wholesale white restaurant plates with MOQ and carton packing.`,
  },
  ton: {
    title: "What is the cost per saleable piece?",
    fields: [["Quoted USD per ton", "258", 0.01, 0.01], ["Chargeable tons", "5", 0.001, 0.001], ["Saleable pieces in the full lot", "5500", 1, 1], ["Other costs for the lot (USD)", "0", 0, 0.01]],
    presets: [
      { label: "Trial 2t Salad Plates ($430/t)", values: ["430", "2", "2100", "0"] },
      { label: "10t Mixed White ($242/t)", values: ["242", "10", "11000", "0"] },
      { label: "20GP ~22t White ($242/t)", values: ["242", "22", "24200", "0"] },
      { label: "40HQ 28t White ($228/t)", values: ["228", "28", "30800", "0"] },
    ],
    presetNote: "Presets model published JOZING origin tier examples with illustrative ~1,050–1,100 pcs/ton counts. Replace with your lot's confirmed saleable count and freight.",
    note: "Multiply the quoted rate by billable tons, add costs excluded from the quote, then divide by the confirmed saleable count. Check net versus packed weight. This is a lot average across sizes.",
    result: "Average USD per saleable piece",
    calculate: ([rate, tons, count, costs]) => (rate * tons + costs) / count,
    format: usd(4),
    path: "/stock/hot-sale-by-ton-carton/",
    action: "Check listed ton and carton tiers",
    sourcePath: "/guides/ceramic-price-per-ton-to-price-per-piece/",
    quoteProduct: () => "Wholesale ceramic tableware stocklots by the ton",
    quoteQuantity: ([, tons]) => `${tons} metric tons`,
    quoteMessage: ([rate, tons, count], result) =>
      `Ton-to-piece calculator estimate: ${tons} metric tons modeled at $${rate}/ton across est. ${number.format(count)} pieces (~${usd(4)(result)}/pc before freight/duty). Please share current ton-priced lots, dated warehouse photos, net/gross weights and packing list.`,
    whatsappText: ([rate, tons, count], result) =>
      `Hello JOZING, I modeled a ${tons}-ton ceramic stock lot (est. ${number.format(count)} pcs at ~$${rate}/ton ≈ ${usd(4)(result)}/pc). Please share current ton-priced lots, dated photos, net/gross weights and packing list.`,
  },
};

export function BuyerEstimate({ kind, sourcePath }: { kind: keyof typeof estimates; sourcePath?: string }) {
  const model = estimates[kind];
  const [inputs, setInputs] = useState(() => model.fields.map(field => field[1]));
  const [quoteMode, setQuoteMode] = useState<"mix" | "single">("mix");
  const values = inputs.map(Number);
  const valid = model.fields.every(([, , min, step], index) => {
    const value = values[index];
    return inputs[index] !== "" && Number.isFinite(value) && value >= min && value <= 100000000 &&
      Math.abs(value / step - Math.round(value / step)) < 0.00001;
  });
  const result = valid ? model.calculate(values) : NaN;
  const hasResult = Number.isFinite(result) && result <= Number.MAX_SAFE_INTEGER;
  const activeSource = sourcePath ?? model.sourcePath;

  const dinnerCount = hasResult ? result : 0;
  const sideCount = hasResult ? result : 0;
  const bowlCount = hasResult ? Math.ceil(result * 0.75) : 0;
  const mugCount = hasResult ? Math.ceil(result * 0.75) : 0;
  const fullMixTotal = dinnerCount + sideCount + bowlCount + mugCount;
  const useMix = kind === "plates" && quoteMode === "mix";

  const productParam = useMix
    ? "Full restaurant opening tableware mix (dinner plates, side plates, bowls & mugs)"
    : model.quoteProduct(values, result);
  const quantityParam = useMix
    ? `${number.format(fullMixTotal)} total pcs (${number.format(dinnerCount)} dinner, ${number.format(sideCount)} side, ${number.format(bowlCount)} bowls, ${number.format(mugCount)} mugs)`
    : model.quoteQuantity(values, result);
  const messageParam = useMix
    ? `Restaurant tableware mix estimate (${values[0]} guests × ${values[1]}/guest × ${values[2]} seatings + ${values[3]}% spares):\n- Dinner plates: ${number.format(dinnerCount)} pcs\n- Salad / side plates: ${number.format(sideCount)} pcs\n- Soup / pasta bowls: ${number.format(bowlCount)} pcs\n- Coffee mugs / cups: ${number.format(mugCount)} pcs\nTotal: ${number.format(fullMixTotal)} pcs. Please quote matching white porcelain ready stock, carton packing and FOB/CIF options.`
    : model.quoteMessage(values, result);
  const waText = useMix
    ? `Hello JOZING, I used your restaurant tableware calculator (${values[0]} seats, ${values[2]} seatings, +${values[3]}% spares) and need a wholesale quote for ~${number.format(fullMixTotal)} pcs total: ${number.format(dinnerCount)} dinner plates, ${number.format(sideCount)} side plates, ${number.format(bowlCount)} bowls, and ${number.format(mugCount)} mugs. Please share ready-stock white porcelain options & packing.`
    : model.whatsappText(values, result);

  const contactHref = hasResult
    ? `/contact/?${new URLSearchParams({
        product: productParam,
        quantity: quantityParam.slice(0, 100),
        purchaseType: useMix ? "Mixed container" : "Ready stock",
        message: messageParam,
        source: activeSource,
      }).toString()}#rfq-form`
    : "/contact/#rfq-form";
  const whatsappHref = hasResult
    ? `https://wa.me/8617825907898?text=${encodeURIComponent(waText)}`
    : "https://wa.me/8617825907898";

  return <aside className={styles.box} id="estimate" aria-labelledby="estimate-title">
    <p className={styles.label}>Interactive Planning Calculator · Enter Your Figures</p>
    <h2 id="estimate-title">{model.title}</h2>
    {model.presets.length > 0 && (
      <>
        <div className={styles.presets} role="group" aria-label="Quick planning presets">
          {model.presets.map((preset) => {
            const isActive = preset.values.every((val, i) => inputs[i] === val);
            return (
              <button
                key={preset.label}
                type="button"
                className={`${styles.presetBtn}${isActive ? ` ${styles.presetBtnActive}` : ""}`}
                onClick={() => setInputs(preset.values)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        {model.presetNote && <p className={styles.presetNote}>{model.presetNote}</p>}
      </>
    )}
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
    {kind === "plates" && hasResult && (
      <div className={styles.mixBox}>
        <div className={styles.mixHead}>
          <span className={styles.mixTitle}>Illustrative 4-item restaurant opening mix</span>
          <div className={styles.modeToggle} role="group" aria-label="Choose quote scope">
            <button
              type="button"
              className={`${styles.modeBtn}${quoteMode === "mix" ? ` ${styles.modeBtnActive}` : ""}`}
              onClick={() => setQuoteMode("mix")}
            >
              Quote full mix ({number.format(fullMixTotal)} pcs)
            </button>
            <button
              type="button"
              className={`${styles.modeBtn}${quoteMode === "single" ? ` ${styles.modeBtnActive}` : ""}`}
              onClick={() => setQuoteMode("single")}
            >
              Single size ({number.format(dinnerCount)} pcs)
            </button>
          </div>
        </div>
        <div className={styles.mixGrid}>
          <div className={styles.mixCell}><span>Dinner plates (1×)</span><strong>{number.format(dinnerCount)} pcs</strong></div>
          <div className={styles.mixCell}><span>Side / salad (1×)</span><strong>{number.format(sideCount)} pcs</strong></div>
          <div className={styles.mixCell}><span>Bowls (0.75×)</span><strong>{number.format(bowlCount)} pcs</strong></div>
          <div className={styles.mixCell}><span>Mugs / cups (0.75×)</span><strong>{number.format(mugCount)} pcs</strong></div>
        </div>
        <p className={styles.mixFoot}>
          Combined estimate: <strong>{number.format(fullMixTotal)} pieces</strong> across 4 core shapes (illustrative par ratios; adjust for your menu). Ready-stock white hotel porcelain starts at 200 pcs per SKU or can be combined in one mixed export shipment.
        </p>
      </div>
    )}
    <p>{model.note}</p>
    {kind === "plates" && hasResult && result < 200 && quoteMode === "single" && (
      <p className={styles.moqHint}>
        Wholesale note: individual ready-stock white plates start at 200 pieces per design. Switch to &ldquo;Quote full mix&rdquo; above or combine sizes and spares to meet factory minimums.
      </p>
    )}
    <div className={styles.actions}>
      <a className={styles.primaryBtn} href={contactHref} rel="nofollow">
        {useMix ? `Quote full ${number.format(fullMixTotal)}-pc mix →` : "Quote this calculated quantity →"}
      </a>
      <a className={styles.waBtn} href={whatsappHref} target="_blank" rel="noopener noreferrer" data-inquiry-category={`calculator-${kind}`}>Send estimate on WhatsApp ↗</a>
      <a href={model.path}>{model.action} →</a>
    </div>
  </aside>;
}
