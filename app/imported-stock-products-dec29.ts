import type { StockLot } from "./page";
import { productSlug } from "./product-utils";

// JOZING model 2026122302, Alibaba 11000037361126. Both the selected
// variation and the dimension photo state 10.8 in (27.5 cm).
const directory = "/products/import-11000037361126";
export const dec29StockProducts: StockLot[] = [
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
  "/stock/catalog/",
  ...dec29StockProducts.map(item => "/products/" + productSlug(item.name) + "/"),
]);
