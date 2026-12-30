import { ProductVideoButton } from "../products/product-video-button";
import { ListingUpdate } from "../listing-update";
import Image from "next/image";
import type { StockLot } from "../page";
import { productSlug } from "../product-utils";
import cardImages from "../card-images.json";
import styles from "./price-shortlist.module.css";

const categories = new Set(["ceramic-mug-cup", "ceramic-plates", "ceramic-bowl", "ceramic-cup-saucers", "hot-sale-by-ton-carton", "stock-best-sale"]);
export const hasShortlist = (category: string) => categories.has(category);

const labels: Record<string, string> = {
  "STOCK · 12": "220 ml cup & saucer",
  "JZ-A11000037791868": "250 ml cup & saucer",
  "STOCK · 11": "90 ml espresso cup & saucer",
  "STOCK · 10": "300–350 ml textured mugs",
  "STOCK · 09": "12 oz white coffee mugs",
  "JZ-A1601655571782": "3D animal mugs",
  "JZ-A11000036994605": "9.3″ white dinner plate",
  "2026082901": "10.2″ & 8.3″ plate set",
  "JZ-A1601791464547": "Pierced square plates",
  "JZ-A1601732826384": "7.5″ shallow serving bowl",
  "JZ-A1601706217060": "Soup bowl & saucer",
  "JZ-A1601682686265": "Handled cereal bowls",
  "STOCK · 15": "Mixed white tableware",
  "JZ-A1601682648513": "Hand-painted dinnerware",
  "JZ-A11000037694588": "12 oz mugs · 60 per carton",
};

type Props = { title: string; intro: string; category: string; products: StockLot[]; count: number };

export function PriceShortlist({ title, intro, category, products, count }: Props) {
  return <section className={"shell " + styles.panel} aria-labelledby="stock-title">
    <p className={styles.kicker}>Ready stock &nbsp; / &nbsp; Wholesale prices in USD</p>
    <h1 id="stock-title">{title}</h1>
    <p className={styles.intro}>{intro}</p>
    <div className={styles.items}>
      {products.map((product, index) => {
        const tier = product.tiers?.[0];
        const label = labels[product.code] ?? product.name;
        const href = "/products/" + productSlug(product.name) + "/";
        const image = (cardImages as Record<string, { "360": string }>)[product.image];
        const unitLabel = product.priceLabel ?? product.pack;
        const unit = unitLabel.replace(/^(?:Price \/ |From \/ |Sold by )/i, "");
        const query = new URLSearchParams({
          product: product.code + " - " + product.name, productUrl: "https://www.jozing.com" + href,
          purchaseType: "Ready stock", source: "/stock/" + category + "/",
        });
        return <article key={product.code} className={styles.card}>
          <div className={styles.product}>
            <div className={styles.photo}>
              <a href={href} aria-label={label}><Image unoptimized loading="eager" src={image?.["360"] ?? product.image} alt={label} width={90} height={90} fetchPriority={index === 0 ? "high" : "auto"} /></a>
              <ProductVideoButton code={product.code} name={product.name} href={href} />
            </div>
            <a href={href}><small>{product.code}</small><strong>{label}</strong></a>
          </div>
          {tier && <p className={styles.price}>
            <span>{unitLabel.startsWith("From") && "From "}<b>{tier.price}</b> / {unit}</span>
            <span>{tier.quantity}</span>
          </p>}
          <a className={styles.quote} href={"/contact/?" + query.toString()} rel="nofollow" aria-label={"Request a quote for " + label}>
            Request a quote <span aria-hidden="true">↗</span>
          </a>
        </article>;
      })}
    </div>
    <div className={styles.links}>
      <span><ListingUpdate url={`https://www.jozing.com/stock/${category}/`} name={title} /> · Confirm stock, packing and freight.</span>
      <a href="#compare-buying-options">All price tiers ↓</a>
      <a href="#all-products">View all {count} products ↓</a>
    </div>
  </section>;
}
