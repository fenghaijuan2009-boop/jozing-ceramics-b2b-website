export const whiteMixName = "White Porcelain Hotel Restaurant Crockery Bulk by Ton Large Size Mixed Ceramic Plates Bowls Cups Wholesale Stock";

export function productSlug(name: string) {
  // Retain the separate white mix listing URL after the title change.
  if (name === whiteMixName) return "wholesale-white-ceramic-dinnerware-by-the-ton";
  // Keep inbound links to the two ton lots when changing their display names.
  if (name === "Mixed White Ceramic Plates, Bowls and Dishes by the Ton") return "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging";
  if (name === "14–20 Inch White Porcelain Serving Platters by the Ton") return "factory-direct-large-14-20-inch-porcelain-white-serving-platters-stocked-sell-by-ton";
  if (name === "Wholesale 6.1-Inch Pineapple Ceramic Dessert Bowls | $0.33 Each, 200-Piece MOQ") return "wholesale-6-1-inch-pineapple-shaped-ceramic-bowls-in-four-colors";
  // Preserve the published hotel dinnerware URL after the November title update.
  if (name === "Bulk White Hotel Dinnerware Stocklots | $400–$420/Ton Porcelain" || name === "Bulk White Hotel Dinnerware Stocklots | $435–$460/Ton Porcelain") return "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters";
  // Keep the existing listing URL when refreshing this Alibaba product.
  if (name === "Wholesale Ceramic Coffee Mugs – 3D Animal Designs & Bulk Mugs Assortment") return "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups";
  // Keep published OEM product URLs stable after title updates.
  if (name === "3-Piece Oval Ceramic Baking Dish Set – Strawberry & Floral") return "wholesale-3-piece-oval-ceramic-baking-dish-set-with-strawberry-floral-designs";
  if (name === "3-Piece Rectangular Ceramic Baking Dish Set – Blue & White Floral") return "wholesale-3-piece-blue-floral-ceramic-baking-dish-set-with-handles";
  // Preserve the indexed URL when refreshing the existing STOCK 10 title.
  if (name === "Wholesale 300–350ml Textured Ceramic Coffee Mugs in Assorted Designs") return "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs";
  return name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
