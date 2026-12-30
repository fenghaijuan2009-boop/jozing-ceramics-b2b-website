import type { StockLot } from "./page";
import { productSlug } from "./product-utils";

// JOZING 2026122403 · Alibaba 1601783911911. Prices are per mug, not per assortment.
const directory = "/products/import-1601783911911";
export const dec30StockProducts: StockLot[] = [
  {
    code: "JZ-A1601783911911",
    name: "Wholesale 450 mL Bohemian Ceramic Coffee Mugs in 5 Geometric Designs",
    type: "Bohemian ceramic coffee mug with a white C-shaped handle",
    pack: "Sold individually. Confirm the pattern mix and pieces per carton with your quote.",
    stock: "200 pieces",
    priceLabel: "Price / piece",
    tiers: [
      { price: "$0.45", quantity: "200–999 pieces" },
      { price: "$0.42", quantity: "1,000–4,899 pieces" },
      { price: "$0.39", quantity: "≥4,900 pieces" },
    ],
    material: "Glazed ceramic",
    capacity: "450 mL (15.2 US fl oz)",
    colors: "Mint, red, navy, yellow and black geometric prints",
    size: "10 cm rim diameter × 11 cm high, 15 cm wide including handle",
    dishwasherSafe: true,
    microwaveSafe: true,
    image: directory + "/main-01.jpg",
    gallery: Array.from({ length: 6 }, (_, i) => directory + "/main-0" + (i + 1) + ".jpg"),
    description: "A mint lattice with a red interior, a yellow print with a black glaze, and a navy floral pattern give this five-design collection its mix of color and contrast. Each 450 mL mug has a rounded bowl and a white C-shaped handle. Display the patterns together in a gift shop or use them to serve coffee and tea in a café. The mugs are microwave and dishwasher safe.",
    specificationsOnly: true,
    specifications: [
      { label: "Brand", value: "JOZING" },
      { label: "Model number", value: "2026122403" },
      { label: "Material", value: "Glazed ceramic" },
      { label: "Capacity", value: "450 mL (15.2 US fl oz)" },
      { label: "Designs", value: "Five geometric prints in mint, red, navy, yellow and black. Confirm the mix available for your order." },
      { label: "Dimensions", value: "10 cm rim diameter, 11 cm high, 15 cm wide including the handle" },
      { label: "Mug weight", value: "0.47 kg per mug" },
      { label: "Single package size", value: "15 × 10 × 11 cm" },
      { label: "Single package gross weight", value: "0.52 kg including packaging" },
      { label: "Care", value: "Microwave and dishwasher safe" },
      { label: "Place of origin", value: "Guangdong, China" },
      { label: "Minimum order", value: "200 pieces" },
      { label: "Export packing", value: "Request pieces per carton, carton dimensions and gross weight with your quote." },
    ],
  },
];

export const dec30StockPaths = new Set([
  "/stock/",
  "/stock/ceramic-mug-cup/",
  "/stock/catalog/",
  ...dec30StockProducts.map(item => "/products/" + productSlug(item.name) + "/"),
]);
