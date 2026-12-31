import type { StockLot } from "./page";
import { dec31Dinnerware } from "./imported-stock-dinnerware-dec31";
import { productSlug } from "./product-utils";

const directory = "/products/import-1601687735580";
export const dec31StockProducts: StockLot[] = [
  ...dec31Dinnerware,
  {
    code: "JZ-A1601687735580",
    name: "Wholesale Stackable Ceramic Soup Spoons with Heart-Shaped Grips",
    type: "Glazed ceramic soup spoon with a raised heart grip and hanging hole",
    pack: "Sold by the piece. Confirm the color mix and pieces per export carton when requesting a quote.",
    stock: "500 pieces",
    priceLabel: "Price / piece",
    tiers: [
      { price: "$0.19", quantity: "500–999 pieces" },
      { price: "$0.18", quantity: "1,000–7,999 pieces" },
      { price: "$0.17", quantity: "≥8,000 pieces" },
    ],
    material: "Glazed ceramic",
    size: "14.5 cm long × 5 cm wide",
    colors: "White, pastel yellow and blush pink",
    dishwasherSafe: true,
    microwaveSafe: true,
    image: directory + "/main-01.jpg",
    gallery: Array.from({ length: 6 }, (_, i) => directory + "/main-0" + (i + 1) + ".jpg"),
    description: "The deep, rounded bowl holds broth, yogurt or dessert, and a raised heart gives the thumb a resting place. The spoons nest together on a restaurant service counter or hang from the hole in each handle. For retail assortments, choose white, pastel yellow or blush pink and ask us to confirm the quantities available in each color.",
    specificationsOnly: true,
    specifications: [
      { label: "Brand", value: "JOZING" },
      { label: "Model number", value: "2026122301" },
      { label: "Material", value: "Ceramic with a glossy glaze" },
      { label: "Colors", value: "White, pastel yellow and blush pink" },
      { label: "Spoon dimensions", value: "14.5 cm long × 5 cm wide (5.7 × 2 in)" },
      { label: "Weight per spoon", value: "78 g" },
      { label: "Single package size", value: "14.5 × 5 × 3 cm" },
      { label: "Single package gross weight", value: "86 g including packaging" },
      { label: "Care", value: "Microwave and dishwasher safe" },
      { label: "Place of origin", value: "Guangdong, China" },
      { label: "Minimum order", value: "500 pieces" },
      { label: "Export packing", value: "Request the carton count, dimensions and gross weight for your order." },
    ],
  },
];

export const dec31StockPaths = new Set([
  "/stock/",
  "/stock/dinner-set-tableware/",
  "/stock/ceramic-plates/",
  "/stock/ceramic-bowl/",
  "/stock/hot-sale-by-ton-carton/",
  "/products/wholesale-pink-lotus-porcelain-soup-spoons-for-wonton-pho-288-per-carton/",
  "/stock/catalog/",
  ...dec31StockProducts.map(item => "/products/" + productSlug(item.name) + "/"),
]);
