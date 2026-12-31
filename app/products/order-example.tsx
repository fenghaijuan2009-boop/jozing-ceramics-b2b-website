import Link from "next/link";
import { offerQuantity } from "../offer-quantity";
import type { StockLot } from "../page";
import styles from "./order-example.module.css";

const guidance: Record<string, { detail: string; href: string; label: string }> = {
  "JZ-A1601687735580": {
    detail: "The price covers one spoon. Send the quantity you need in each color and your destination port for a packing and freight quote.",
    href: "/stock/dinner-set-tableware/", label: "Compare wholesale tableware",
  },
  "JZ-A1601783911911": {
    detail: "Prices are per mug. Tell us your preferred quantities by pattern and destination port so we can confirm the mix and freight.",
    href: "/stock/ceramic-mug-cup/", label: "Compare wholesale mugs",
  },
  "JZ-A11000037361126": {
    detail: "If you plan to use this plate as a charger, send the base diameter of your smaller plate so we can check the fit.",
    href: "/stock/ceramic-plates/", label: "Compare wholesale plates",
  },
  "STOCK · 15": {
    detail: "Ask for pieces per carton, carton dimensions, net and gross weights, and cartons per ton for this lot. Confirm which weight the quote uses.",
    href: "/guides/ceramic-price-per-ton-to-price-per-piece/#estimate", label: "Estimate cost per saleable piece",
  },
  "JZ-A1601682686265": {
    detail: "Confirm how patterns are split across cartons and whether each handle has a divider.",
    href: "/stock/ceramic-bowl/", label: "Compare bowls and soup sets",
  },
  "STOCK · 09": {
    detail: "Check the count by handle colour and shape. Ask for the export carton count and dimensions before estimating freight.",
    href: "/stock/ceramic-mug-cup/", label: "Compare mugs from 200 pieces",
  },
  "JZ-A1601713900493": {
    detail: "Ask for a count of cups and matching saucers by capacity. Divide the lot total by usable pairs to compare with a set price.",
    href: "/stock/ceramic-cup-saucers/", label: "Compare per-set and per-ton prices",
  },
  "JZ-A1600532523997": {
    detail: "Ask for the accepted defect limits, a count by shape and photos of a representative open carton. Confirm how sorting and packing are charged.",
    href: "/guides/ceramic-tableware-quality-inspection-checklist/", label: "Review the lot inspection checklist",
  },
  "JZ-A1601732106162": {
    detail: "Larger pieces change the count per ton. Request the weight basis, packing list and usable quantity before converting the quote to a unit cost.",
    href: "/guides/ceramic-price-per-ton-to-price-per-piece/#estimate", label: "Estimate cost per saleable plate",
  },
};

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function OrderExample({ product }: { product: Pick<StockLot, "code" | "tiers" | "cartonQty"> }) {
  const info = guidance[product.code];
  const tier = product.tiers?.[0];
  if (!info || !tier) return null;
  const basis = offerQuantity(tier.quantity);
  const price = Number(tier.price.replace(/[$,]/g, ""));
  if (!basis || !Number.isFinite(price) || price <= 0) return null;
  const { minValue: count, unitText: unit } = basis;
  const perCarton = unit === "piece" ? Number(product.cartonQty?.match(/^(\d+) pieces\/carton$/i)?.[1]) : 0;
  const cartons = perCarton > 0 && count % perCarton === 0 ? count / perCarton : 0;

  return <aside className={styles.example} aria-label="Example order at the first price tier">
    <strong>Order example · USD</strong>
    <div>{count.toLocaleString("en-US")} {unit}{count !== 1 && "s"} × {money.format(price)}
      <b>{money.format(count * price)}</b>
    </div>
    {cartons > 0 && <p>{cartons} cartons × {perCarton} pieces per carton.</p>}
    <p>Goods only. Confirm current stock, packing charges and freight.</p>
    <p>{info.detail}</p>
    <Link href={info.href}>{info.label} →</Link>
  </aside>;
}
