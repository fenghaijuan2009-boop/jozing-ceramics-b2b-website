import type { StockLot } from "./page";
import { productSlug } from "./product-utils";

// JOZING model 2026122302, Alibaba 11000037361126. Both the selected
// variation and the dimension photo state 10.8 in (27.5 cm).
const directory = "/products/import-11000037361126";
// This separate catalogue offer has its own gallery, quotation key and permalink.
// The earlier listing from the same source retains its original prices and media.
const mixPath = "/products/white-mix-11000037703372";
export const dec29StockProducts: StockLot[] = [
  {
    code: "JZ-A11000037703372-MIX",
    name: "Wholesale White Ceramic Dinnerware by the Ton",
    type: "Mixed white ceramic plates, bowls, serving dishes and mugs",
    pack: "Mixed cartons, sold by the ton",
    stock: "1 ton",
    priceLabel: "Price / ton",
    tiers: [
      { price: "$330.80", quantity: "1–4 tons" },
      { price: "$315.80", quantity: "5–27 tons" },
      { price: "$300.80", quantity: "≥28 tons" },
    ],
    material: "Ceramic",
    colors: "White",
    cartonQty: "60–70 pieces / carton",
    image: mixPath + "/main-02.webp",
    gallery: [2, 1, 3, 4, 5, 6].map(n => mixPath + "/main-0" + n + ".webp"),
    specificationsOnly: true,
    specifications: [
      { label: "Minimum order", value: "1 ton" },
      { label: "Material", value: "White ceramic" },
      { label: "Packing", value: "60–70 pieces per carton, depending on the mix" },
      { label: "Carton", value: "50 × 30 × 30 cm · 23–24 kg" },
      { label: "Origin", value: "Guangdong, China" },
      { label: "Shipping", value: "Freight quoted separately to your port" },
    ],
  },
  {
    code: "JZ-A11000037361126",
    name: "Wholesale 10.8-Inch Glossy Red Porcelain Dinner Plates",
    type: "Round red porcelain dinner plate with a wide rim",
    pack: "Sold by the piece. Confirm export carton quantity before ordering.",
    stock: "200 pieces",
    priceLabel: "Price / piece",
    tiers: [{ price: "$0.60", quantity: "≥200 pieces" }],
    material: "Porcelain",
    colors: "Glossy red",
    size: "27.5 cm (10.8 in) diameter × 3 cm (1.2 in) high",
    dishwasherSafe: true,
    microwaveSafe: true,
    image: directory + "/main-01.jpg",
    gallery: Array.from({ length: 6 }, (_, i) => directory + "/main-0" + (i + 1) + ".jpg"),
    description: "The wide red rim stays visible around a plated main course, while the recessed center holds pasta and sauces. Pair it with white side plates for a wedding banquet, or use it as the color accent in a Christmas tableware collection. Each plate is sold individually, so caterers and distributors can order by place setting without buying a full dinner set.",
    specificationsOnly: true,
    specifications: [
      { label: "Brand", value: "JOZING" },
      { label: "Model number", value: "2026122302" },
      { label: "Material", value: "Porcelain" },
      { label: "Shape and finish", value: "Round with a wide rim and a glossy red glaze" },
      { label: "Diameter", value: "27.5 cm (10.8 in)" },
      { label: "Height", value: "3 cm (1.2 in)" },
      { label: "Plate weight", value: "1.0 kg per plate" },
      { label: "Single package size", value: "27.5 × 27.5 × 3 cm" },
      { label: "Single package gross weight", value: "1.1 kg including packaging" },
      { label: "Care", value: "Microwave and dishwasher safe" },
      { label: "Place of origin", value: "Guangdong, China" },
      { label: "Minimum order", value: "200 pieces" },
      { label: "Export packing", value: "Confirm pieces per carton, carton dimensions and gross weight with your quote." },
    ],
  },
];

export const dec29StockPaths = new Set([
  "/stock/",
  "/stock/ceramic-plates/",
  "/stock/hot-sale-by-ton-carton/",
  "/stock/dinner-set-tableware/",
  "/stock/catalog/",
  ...dec29StockProducts.map(item => "/products/" + productSlug(item.name) + "/"),
]);
