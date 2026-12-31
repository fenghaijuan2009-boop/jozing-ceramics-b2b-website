import { dec31StockPaths } from "./imported-stock-products-dec31";
import { dec30StockPaths } from "./imported-stock-products-dec30";
import { dec29StockPaths } from "./imported-stock-products-dec29";

// Editorial revisions only. Do not infer inventory checks or quote validity from this date.
export function listingRevisionFor(path: string) {
  if (dec31StockPaths.has(path)) return "2026-12-31";
  if (dec30StockPaths.has(path)) return "2026-12-30";
  return dec29StockPaths.has(path) ? "2026-12-29" : "2026-12-26";
}

export function ListingUpdate({ url, name, product = false }: { url: string; name: string; product?: boolean }) {
  const listingRevision = listingRevisionFor(new URL(url, "https://www.jozing.com").pathname);
  const schema = {
    "@context": "https://schema.org",
    "@type": product ? "ItemPage" : "CollectionPage",
    "@id": url + "#page",
    url, name,
    isPartOf: { "@id": "https://www.jozing.com/#website" },
    mainEntity: { "@id": url + (product ? "#product" : "#items") },
    dateModified: listingRevision,
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }} />
    <span>Page updated <time dateTime={listingRevision}>{new Date(listingRevision).toLocaleDateString("en-GB", {
      day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
    })}</time></span>
  </>;
}
