import { listingRevisionFor } from "../../listing-update";
import thumbnails from "../../product-thumbnails.json";
import { stockLots } from "../../page";
import { stockCategories } from "../../stock-categories";
import { productSlug } from "../../product-utils";

export const catalogPrepared = listingRevisionFor("/stock/catalog/");
export const catalogNotice = "Online prices are in USD for the quantities shown. Confirm the available mix, packing, weight basis and final price in a dated quotation.";
export const catalogRows = stockLots.map(product => {
  const specifications = product.specifications ?? [];
  const spec = (...labels: string[]) => specifications.find(item => labels.some(label => item.label.toLowerCase() === label.toLowerCase()))?.value;
  // Keep single-item measurements separate from export carton specifications.
  const grossWeight = spec("Carton gross weight", "Gross weight per carton");
  return {
    code: product.code,
    name: product.name,
    type: product.type,
    image: (thumbnails as Record<string, string>)[product.image] ?? product.image,
    href: `/products/${productSlug(product.name)}/`,
    categories: stockCategories.filter(category => category.codes.includes(product.code)).map(category => ({ slug: category.slug, name: category.name })),
    unit: product.priceLabel ?? (product.pack.toLowerCase().includes("ton") ? "Price / ton" : product.pack),
    moq: product.stock,
    tiers: product.tiers ?? [],
    cartonQuantity: product.cartonQty ?? spec("Packing quantity", "Quantity of Each Carton", "Listed carton assortment") ?? "Confirm for this lot",
    cartonSize: spec("Carton size", "Carton dimensions", "Outer carton dimensions") ?? "Confirm for this lot",
    cartonWeight: grossWeight ? grossWeight + " (gross)" :
      spec("Weight Per Box", "Weight per carton") ?? "Confirm for this lot",
  };
});
export type CatalogRow = (typeof catalogRows)[number];

export function catalogCsv() {
  const header = ["Product code", "Product", "Categories", "Price basis (USD)", "Listed price tiers", "Starting MOQ", "Carton quantity", "Carton size", "Carton weight (confirm basis unless specified)", "Product URL", "Online catalog updated", "Availability status"];
  const rows = catalogRows.map(row => [row.code, row.name, row.categories.map(category => category.name).join("; "), row.unit, row.tiers.map(tier => `${tier.price}: ${tier.quantity}`).join("; ") || "Request a quote", row.moq, row.cartonQuantity, row.cartonSize, row.cartonWeight, `https://www.jozing.com${row.href}`, catalogPrepared, catalogNotice]);
  const cell = (value: string) => `"${(/^[=+@\-\t\r]/.test(value) ? "'" + value : value).replaceAll('"', '""')}"`;
  return "\uFEFF" + [header, ...rows].map(row => row.map(cell).join(",")).join("\r\n");
}


