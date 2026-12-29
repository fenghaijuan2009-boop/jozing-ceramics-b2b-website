import { ProductVideoButton } from "./products/product-video-button";
import Link from "next/link";
import type { ReactNode } from "react";
import type { StockLot } from "./page";
import { productSlug } from "./product-utils";
import cardImages from "./card-images.json";
import { QuoteAddButton } from "./quote-list";

type CardItem = Pick<StockLot, "code" | "name" | "type" | "image" | "priceLabel" | "priceLayout" | "pack" | "tiers"> & { stock?: string };
export function ProductCard({ item, category, children, imageSizes = "(max-width: 620px) 90vw, (max-width: 980px) 45vw, 300px" }: { item: CardItem; category?: string; children?: ReactNode; imageSizes?: string }) {
  const image = (cardImages as Record<string, { "360": string; "720": string }>)[item.image];
  const slug = productSlug(item.name);
  const href = `/products/${slug}/`;
  const firstTier = item.tiers?.[0];
  return (<article className="home-stock-tile home-stock-priced">
              <div className="home-stock-priced-image">
              <Link className="home-stock-link" href={href} prefetch={false} aria-label={item.name}>
                <img src={image?.["720"] ?? item.image} srcSet={image ? `${image["360"]} 360w, ${image["720"]} 720w` : undefined} sizes={image ? imageSizes : undefined} alt={item.name} loading="lazy" decoding="async" width="600" height="600" />
              </Link>
                <ProductVideoButton code={item.code} name={item.name} href={href} />
                <a className="home-stock-whatsapp" href={`https://wa.me/8617825907898?text=${encodeURIComponent(`Hello JOZING, I am interested in ${item.name} (${item.code}). Please confirm pricing and availability. https://www.jozing.com${href}`)}`} target="_blank" rel="noopener noreferrer" data-inquiry-item={item.code} data-inquiry-category={category} aria-label={`Contact JOZING on WhatsApp about ${item.name}`}>
                  <svg viewBox="0 0 24 24" width="25" height="25" fill="none" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.5-4.8A8.5 8.5 0 1 1 20.5 11.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M8.4 7.3c-.5 0-1.2.8-1.2 1.7 0 2.6 3.5 6.1 6.1 6.1.9 0 1.7-.7 1.7-1.2l-2-1.1-.8.8c-1.3-.5-2.4-1.6-2.9-2.9l.8-.8-1.1-2.6Z" fill="currentColor"/></svg>
                </a>
              </div>
              <div className="home-stock-priced-copy">
                <h2><Link href={href} prefetch={false}>{item.name}</Link></h2>
                <div className="home-stock-prices" data-price-layout={item.priceLayout} aria-label={`${item.name} prices`}>
                  <span>{item.priceLabel ?? item.pack}</span>
                  {item.tiers?.map((tier) => <div key={tier.quantity}><strong>{tier.price}</strong>{" "}<small>{tier.quantity}</small></div>)}
                  {!item.tiers?.length && <p>Request a quote</p>}
                </div>
                <QuoteAddButton
                  item={{
                    code: item.code,
                    name: item.name,
                    slug,
                    price: firstTier ? `${firstTier.price} (${firstTier.quantity})` : undefined,
                    moq: item.stock ?? firstTier?.quantity,
                  }}
                />
                {children}
              </div>
            </article>);
}
