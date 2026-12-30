import { evidenceGuideUpdates } from "./evidence-updates";
import { supplierFactsUpdated } from "../../lib/supplier-facts";

export type Guide = { slug: string; title: string; description: string; updated: string; published?: string; readTime: string; relatedLinks?: { href: string; label: string }[]; sections: { heading: string; paragraphs: string[]; bullets?: string[] }[] };

const baseGuides: Guide[] = [
{
  "slug": "ceramic-price-per-ton-to-price-per-piece",
  "title": "Ceramic Price per Ton to Price per Piece: A Buyer’s Calculation",
  "description": "Convert a ceramic stock-lot quotation into cost per saleable piece. Compare ton prices, assortment counts, packing and landed costs before buying.",
  "updated": "2026-09-25",
  "readTime": "5 min",
  "relatedLinks": [
    {
      "href": "/products/pure-white-assorted-ceramic-salad-plates-by-the-ton/",
      "label": "White ceramic stock: pricing tiers and approximate pieces per ton"
    },
    {
      "href": "/stock/hot-sale-by-ton-carton/",
      "label": "Compare ceramic stock lots by ton and carton"
    },
    {
      "href": "/guides/ceramic-container-loading-guide/",
      "label": "Check weight, carton volume and container loading"
    },
    {
      "href": "/stock/catalog/",
      "label": "Compare product MOQ and quotation units"
    }
  ],
  "sections": [
    {
      "heading": "How do you convert a ton price into a piece price?",
      "paragraphs": [
        "Divide the goods price for the lot by the number of saleable pieces in that same lot. A price per ton cannot be compared directly with a price per piece or per set. First confirm whether the quoted ton is net ceramic weight or packed gross weight, and count the pieces included in the selected assortment.",
        "Goods cost per saleable piece = total goods price ÷ saleable piece count. Freight, insurance, duties, taxes, inspection and local handling are separate unless the quotation explicitly includes them."
      ]
    },
    {
      "heading": "Worked example: JOZING white ceramic stock",
      "paragraphs": [
        "The linked white ceramic assortment lists $430 per ton for 1–27 tons, $418 for 28–99 tons and $398 for 100 tons or more. Its listed estimate is 1,000–1,100 pieces per ton, depending on the selected styles. These are published product figures checked on 25 September 2026; request a current quotation before ordering.",
        "At the 1-ton tier, $430 ÷ 1,100 gives approximately $0.39 per piece, while $430 ÷ 1,000 gives $0.43. This is an illustrative goods-cost range, not a separate piece-price offer or a guaranteed piece count. Larger or heavier styles change the result."
      ]
    },
    {
      "heading": "Why the cheapest ton price may not be the cheapest usable piece",
      "paragraphs": [
        "An assortment with more heavy serving platters can contain fewer pieces than a lighter plate assortment of the same weight. Compare the size mix, saleable condition and usable quantities for your business before choosing a lot. A cup-and-saucer set is also a different sales unit from a single plate."
      ],
      "bullets": [
        "Request counts by style and size, rather than one total weight only.",
        "Agree acceptable chips, glaze variation, decoration and quality condition before inspection.",
        "For a restaurant needing repeat replacements, ask whether the design can be reordered after the stock lot sells out."
      ]
    },
    {
      "heading": "How do you calculate landed cost per piece?",
      "paragraphs": [
        "Add the goods cost and the charges that apply to your agreed shipping terms, then divide by the expected saleable pieces received. Use actual destination and shipment quotations; do not count the same freight charge twice if it is already included.",
        "Landed cost per saleable piece = (goods + applicable freight, insurance, duty, tax, inspection and handling) ÷ saleable pieces received. Taxes may be recoverable depending on the buyer’s situation, so compare costs on a consistent basis."
      ]
    },
    {
      "heading": "What should you send when requesting a quotation?",
      "paragraphs": [
        "Send the product link or code, desired styles, order quantity and unit, destination country and port, and packing requirements. Ask for a dated quotation and packing list so the calculation can be repeated using the actual lot."
      ],
      "bullets": [
        "Product code and preferred size or assortment",
        "Tons, cartons, pieces or sets required",
        "Piece count, net and gross weight, carton count and CBM",
        "Quotation currency, shipping terms and validity",
        "Inspection criteria and destination-specific documentation"
      ]
    }
  ]
},

  { slug: "buy-ceramic-tableware-by-ton-from-china", title: "How to Buy Ceramic Tableware by the Ton from China", description: "A practical guide to pricing units, mixed lots, packing lists, inspection and container planning for ceramic stock purchases.", updated: "2026-08-25", readTime: "8 min", sections: [
    { heading: "What buying by the ton means", paragraphs: ["Ton-based ceramic offers usually refer to the net or gross weight of a mixed or defined stock lot, not a fixed retail set. Before comparing prices, ask whether the quoted weight includes cartons and protective materials."], bullets: ["Confirm net versus gross weight", "Request the assortment and condition breakdown", "Ask whether replacements or second-quality pieces are included"] },
    { heading: "The documents to request", paragraphs: ["A useful quotation should connect price, weight and loading data. Ask for a dated packing list rather than relying only on showroom photographs."], bullets: ["SKU or assortment list", "Pieces per carton and carton count", "Gross weight, dimensions and CBM", "Available quantity and validity date"] },
    { heading: "How JOZING prepares an offer", paragraphs: ["JOZING first confirms the target market, product mix and destination port, then checks current availability and prepares the commercial offer around the actual lot. Buyers can request inspection support before shipment."] }
  ]},
  { slug: "ceramic-stock-lots-vs-regular-production", title: "Ceramic Stock Lots vs. Regular Production Orders", description: "Choose between ready stock, production surplus and OEM manufacturing based on speed, consistency, MOQ and repeatability.", updated: "2026-08-25", readTime: "7 min", sections: [
    { heading: "When ready stock is the better fit", paragraphs: ["Ready stock suits buyers prioritizing speed, lower entry cost or opportunistic assortments. The trade-off is that colors, shapes and quantities may not be repeatable after the lot is sold."], bullets: ["Faster shipment", "Competitive clearance pricing", "Mixed loading opportunities"] },
    { heading: "When regular production is safer", paragraphs: ["Regular production is better when a collection must be reordered, branded or controlled against an approved sample. Lead time is longer and MOQ is normally higher, but specifications are more repeatable."] },
    { heading: "Use a two-path sourcing plan", paragraphs: ["Many importers use stock lots for promotional or fast-moving opportunities and OEM/ODM for their core repeatable range. JOZING keeps these two supply paths clearly separated in quotations."] }
  ]},
  { slug: "ceramic-container-loading-guide", title: "Ceramic Tableware Container Loading Guide", description: "Understand carton quantity, CBM, payload and mixed-container planning before confirming a ceramic order.", updated: "2026-08-25", readTime: "8 min", sections: [
    { heading: "Weight and volume both matter", paragraphs: ["Ceramic tableware is dense, but protective packaging adds volume. A container may reach the safe payload before all cubic capacity is used, especially with heavy plates and bowls."], bullets: ["Check carrier payload limits", "Use final carton dimensions", "Reserve space for safe loading and bracing"] },
    { heading: "Mixed loading needs a carton-level plan", paragraphs: ["For a mixed container, calculate cartons, pieces, gross weight and CBM for every SKU. This lets the buyer adjust the mix before warehouse preparation begins."] },
    { heading: "Reduce breakage risk", paragraphs: ["Keep heavier cartons lower, avoid unsupported gaps and use suitable dividers, foam or paper protection. Confirm whether pallets are required because they change both capacity and handling."] }
  ]},
  { slug: "ceramic-tableware-quality-inspection-checklist", title: "Ceramic Tableware Quality Inspection Checklist", description: "Free B2B ceramic tableware QC inspection checklist: defects, glaze pinholes, wobble, size tolerances, export carton packing and SGS/FDA compliance checks.", updated: "2026-12-27", readTime: "9 min", relatedLinks: [
    { href: "/factory/test-reports/", label: "Review sample-specific SGS and ZTS food-contact reports" },
    { href: "/stock/ceramic-plates/", label: "Compare wholesale ceramic plates and bulk white lots" },
    { href: "/stock/ceramic-bowl/", label: "Compare wholesale ceramic bowls by size and MOQ" },
    { href: "/products/wholesale-8-5-inch-scalloped-ceramic-plates-sunburst-texture-in-6-colors/", label: "Inspect 8.5-inch scalloped ceramic plates specifications" },
    { href: "/products/wholesale-gold-rim-christmas-porcelain-plate-sets-with-pinecone-wreath/", label: "Inspect gold-rim porcelain plate set care and packing notes" },
  ], sections: [
    { heading: "Visual and functional checks", paragraphs: ["Inspection criteria should distinguish normal handmade or kiln variation from unacceptable defects. Define the standard before inspection rather than after goods are packed."], bullets: ["Cracks, chips and sharp edges", "Glaze pinholes, crawling and contamination", "Decoration position and color tolerance", "Flatness, wobble and handle attachment"] },
    { heading: "Specification checks", paragraphs: ["Measure representative samples for diameter, height, capacity and weight. For sets, verify fit, stacking and assortment ratios."] },
    { heading: "Packing and documentation", paragraphs: ["Check inner protection, carton strength, shipping marks and quantity. Required food-contact or market compliance documents should be agreed for the destination before order confirmation."] }
  ]},
  { slug: "oem-ceramic-dinnerware-moq-sampling-lead-time", title: "OEM Ceramic Dinnerware: MOQ, Sampling and Lead Time", description: "Plan a custom ceramic collection from reference image and sample approval through production, inspection and export packing.", updated: "2026-08-25", readTime: "8 min", sections: [
    { heading: "MOQ depends on the customization depth", paragraphs: ["A logo or decal on an existing shape normally requires less development than a new mold, glaze system or packaging program. Share the target quantity early so the supplier can recommend a realistic route."] },
    { heading: "A practical sampling sequence", paragraphs: ["Start with a written brief covering shape, material, size, glaze, decoration and packaging. Review one approval sample or a controlled sample set before bulk production."], bullets: ["Reference and specification review", "Sample quotation and timing", "Sample evaluation and corrections", "Signed or documented approval"] },
    { heading: "Build time for control, not only production", paragraphs: ["The schedule should include sample revisions, material preparation, firing, decoration, inspection and packing. Seasonal capacity and public holidays should be considered before setting the delivery date."] }
  ]},
  { slug: "ceramic-tableware-compliance-coc-rohs-food-contact", title: "Ceramic Tableware Compliance: COC, RoHS and Food-Contact Documents", description: "Clarify destination requirements and avoid treating different ceramic compliance documents as interchangeable.", updated: "2026-08-25", readTime: "8 min", sections: [
    { heading: "Start with the destination market", paragraphs: ["Document requirements differ by country, buyer and intended use. A certificate of conformity, food-contact test report and restricted-substance requirement serve different purposes and should not be treated as the same document."] },
    { heading: "Confirm the exact product and test scope", paragraphs: ["A report should match the material, glaze, decoration and product family being shipped. Ask which laboratory, test method, sample and validity period apply."], bullets: ["Product and material covered", "Applicable standard or regulation", "Laboratory and report number", "Issue date and buyer acceptance"] },
    { heading: "JOZING compliance support", paragraphs: ["JOZING can discuss COC, RoHS and destination-specific compliance support during quotation. Final requirements, testing scope, costs and documents must be confirmed for the actual order and market."] }
  ]},
  { slug: "chaozhou-ceramic-industry-guide", title: "Chaozhou Ceramic Tableware Industry: Production Facts Buyers Should Know", description: "Why Chaozhou, Guangdong is one of China's largest daily-use ceramic production clusters and what that means for quality, pricing and OEM/ODM flexibility.", updated: "2026-08-28", readTime: "7 min", sections: [
    { heading: "Where most export dinnerware comes from", paragraphs: ["A large share of China's exported daily-use ceramics is produced in Chaozhou, Guangdong Province. The city's ceramic industry cluster covers tableware, teaware, coffee ware and decorative ceramics, with a full chain of raw material supply, mold making, firing kilns, decoration workshops and export packing concentrated in one region."], bullets: ["Dense supplier network reduces logistics and sampling time", "Shared infrastructure keeps mold and development costs competitive", "Proximity of stock warehouses and factories supports mixed loading"] },
    { heading: "What the production chain includes", paragraphs: ["A typical Chaozhou ceramic factory controls the process from clay body preparation to finished carton: shaping, drying, bisque and glaze firing, hand painting or decal decoration, quality sorting and export packing. Buyers who visit can review the same process that will produce their order rather than judging only from samples."] },
    { heading: "How this helps B2B buyers", paragraphs: ["For importers and hospitality suppliers, cluster sourcing means one trip covers factories, stock warehouses and packing materials. JOZING operates in this cluster with ready-stock lots, OEM/ODM development and export support, so buyers can combine clearance stock and custom production in the same sourcing plan."] }
  ]},
  { slug: "evaluate-ceramic-tableware-supplier-china", title: "How to Evaluate a Ceramic Tableware Supplier in China", description: "A practical B2B checklist for comparing ceramic tableware suppliers by product fit, evidence, quality control, packing, compliance and export capability.", updated: "2026-09-04", readTime: "9 min", sections: [
    { heading: "Start with the correct supply model", paragraphs: ["A ready-stock wholesaler and an OEM/ODM manufacturer solve different purchasing problems. Ready stock is useful when speed, mixed assortments or clearance value matter. OEM/ODM is the better route when repeatability, custom decoration, private labeling and planned reorders matter."], bullets: ["Ask whether the offer is finite stock or repeatable production", "Confirm the selling unit: piece, set, carton, pallet, ton or container", "Match the supplier path to the buyer's replenishment plan"] },
    { heading: "Require evidence tied to the actual order", paragraphs: ["Evaluate dated evidence, not only general factory claims. Request current product photos, a written specification, available quantity, carton packing, gross weight and loading information for the exact item or lot."], bullets: ["Product code and dated availability", "Pieces per carton, dimensions, CBM and gross weight", "Approved sample or inspection standard", "Factory, warehouse and packing evidence"] },
    { heading: "Compare quality and compliance scope", paragraphs: ["Ceramic appearance varies with body, glaze, decoration and firing. Define acceptable limits for chips, cracks, glaze defects, wobble, dimensions, color and decoration placement. Food-contact, COC and RoHS documents should be checked against the destination market and the product covered; one report should not be assumed to cover every item."] },
    { heading: "Check export execution before comparing price", paragraphs: ["The lowest unit price is not the lowest landed risk. Compare Incoterm, loading port, packing method, inspection support, container utilization, payment terms and how breakage or shortages are handled."], bullets: ["FOB or CIF basis and named port", "20GP or 40HQ loading plan", "Mixed-container compatibility", "Pre-shipment inspection and documentation"] },
    { heading: "When JOZING may be a fit", paragraphs: ["JOZING is positioned for importers, wholesalers, hospitality suppliers and brands that need either current ceramic stock opportunities or OEM/ODM development. Buyers should send their market, product reference, quantity, target price, packing requirements and destination port. JOZING then confirms whether a current stock lot, mixed loading plan or custom production route is appropriate."], bullets: ["Ready-stock and clearance sourcing", "Ceramic tableware sold by multiple commercial units", "OEM/ODM shape, glaze, decoration, logo and packaging support", "Export preparation from Chaozhou, Guangdong"] }
  ]},
  {
    slug: "chaozhou-ceramic-container-ton-benchmark-2026",
    title: "2026 Chaozhou Ceramic Container & Ton-Cost Guide",
    description: "2026 B2B procurement reference for Chaozhou ceramic tableware: ton-to-piece conversion examples, 20GP/40HQ CBM & payload formulas, HS 6911/6912 and QC terms.",
    updated: "2026-12-28",
    readTime: "8 min",
    relatedLinks: [
      { href: "/guides/ceramic-price-per-ton-to-price-per-piece/", label: "Use the interactive ton-to-piece cost calculator" },
      { href: "/stock/hot-sale-by-ton-carton/", label: "Compare live ton and carton stocklots" },
      { href: "/stock/ceramic-plates/", label: "Compare wholesale ceramic plates by diameter" },
      { href: "/stock/ceramic-mug-cup/", label: "Compare 60-piece mug cartons and per-piece tiers" },
      { href: "/factory/test-reports/", label: "Inspect downloadable 2023 SGS & ZTS food-contact reports" },
    ],
    sections: [
      {
        heading: "1. Four commercial selling units used in Chaozhou ceramic exports",
        paragraphs: [
          "Importers comparing quotations from Chaozhou, Guangdong frequently receive offers in four incompatible units: per piece, per set, per master carton and per metric ton. Comparing offers accurately requires converting every quotation into landed cost per saleable piece at the same delivery term (FOB China port or CIF destination).",
          "Published JOZING catalog reference benchmarks checked on 28 December 2026 illustrate how unit structure changes with order volume (all figures below are lot-specific published reference tiers at origin, subject to current availability and written confirmation):"
        ],
        bullets: [
          "Per piece (fixed-size hospitality & retail items): e.g. 9.3-inch white dinner plates (JZ-A11000036994605) at $0.38/pc (200–999 pcs) down to $0.34/pc (5,000+ pcs), or 300–350 ml textured mugs (STOCK · 10) at $0.23/pc (200–1,999 pcs) down to $0.21/pc (10,000+ pcs).",
          "Per master carton (volume mug & gift-box replenishment): e.g. assorted 12 oz coffee mugs packed 60 pieces/carton (JZ-A11000037694588) listed at $16.10/carton (6–39 cartons) down to $12.70/carton (1,000+ cartons — approx. $0.212/mug before freight).",
          "Per metric ton (clearance & discount-chain assortments): e.g. mixed white ceramic stocklot (STOCK · 15) at $258/ton (1–9 tons) down to $228/ton (28+ tons), white salad plates by the ton (JZ-A1601732106162, est. 1,000–1,100 pcs/ton) at $430–$398/ton, and hand-painted mixed dinnerware (JZ-A1601682648513, 40–43 cartons/ton at 23–24 kg/carton) at $1,045–$1,015/ton."
        ]
      },
      {
        heading: "2. Why dense ceramics weigh out containers before cubing out",
        paragraphs: [
          "A standard 20GP container offers roughly 28–33 CBM of usable volume and a 40HQ offers roughly 66–68 CBM, yet ceramic tableware has high bulk density. Heavy plates and bowls frequently reach safe ocean-carrier payload limits (typically 21–28 metric tons depending on equipment and destination road-weight laws) well before all cubic space in a 40HQ is filled.",
          "Using published carton specs from JOZING novelty mugs (JZ-A1601655571782: 54 pieces/carton, 62 × 35 × 33 cm, 24–25 kg gross): one carton equals exactly 0.07161 CBM (~335–349 kg per CBM). A 100-carton block holds 5,400 mugs in 7.161 CBM at 2,400–2,500 kg gross before pallets or bracing. Mixing lighter high-cube items (mugs, lidded pots) with dense flat plates improves both weight and cube utilization."
        ]
      },
      {
        heading: "3. HS 6911 vs 6912 and regional import checkpoints",
        paragraphs: [
          "Across global customs schedules, porcelain and china tableware generally fall under HS 6911.10, while non-porcelain ceramic/stoneware tableware falls under HS 6912.00. Importers should always confirm exact tariff subheadings, trade-remedy duties and destination food-contact rules with a licensed customs broker before booking freight:"
        ],
        bullets: [
          "United States & Canada: confirm HTS 6911.10/6912.00 duty rates, Section 301/trade tariffs, and FDA / California Prop 65 / Health Canada lead & cadmium migration scope for the exact SKU.",
          "European Union & UK: check TARIC anti-dumping classification for Chinese ceramic tableware and EU Directive 84/500/EEC (2005/31/EC) or LFGB documentation.",
          "Australia & New Zealand: confirm ChAFTA/NZFTA Certificate of Origin eligibility and DAFF/MPI biosecurity packing (floor-loaded cartons, plastic pallets or ISPM-15 heat-treated pallets).",
          "Brazil & Latin America: verify NCM 6911/6912 net ceramic weight versus packed gross weight so customs brokers can calculate destination taxes and applicable anti-dumping rules (e.g. Brazil GECEX/MDIC).",
          "Middle East & Africa: check pre-shipment verification schemes such as Saudi SABER, Egypt ACI, Nigeria SONCAP or Kenya/Tanzania PVoC before container loading."
        ]
      },
      {
        heading: "4. Methodology & citation scope",
        paragraphs: [
          "This procurement reference is published by Xiamen Jozing Industrial Co., Ltd. (Chaozhou warehouse, ceramic trade experience since 2003, company registered 2017) for B2B buyers, logistics planners and hospitality writers. All dollar figures cited above are published JOZING catalog reference tiers checked on 28 December 2026 rather than industry-wide averages. Downloadable 2023 SGS (CANHG2307611901) and ZTS (ZTS23090909ZRCR1) laboratory reports cover the identified submitted samples only."
        ]
      }
    ]
  },
  {
    slug: "importing-ceramic-tableware-to-africa-ports-compliance",
    title: "Importing Ceramic Tableware to Africa: Ports & QC",
    description: "2026 B2B guide to importing ceramic tableware from China to Africa: major ports, HS 6911/6912, SONCAP, KEBS/TBS PVoC, Egypt ACID, ton pricing & packing.",
    updated: "2026-12-30",
    readTime: "7 min",
    relatedLinks: [
      { href: "/africa/wholesale-crockery/", label: "Pan-Africa wholesale crockery & bulk ceramic plates hub" },
      { href: "/africa/south-africa-wholesale-crockery/", label: "South Africa & SADC wholesale crockery (Durban & Cape Town)" },
      { href: "/africa/nigeria-wholesale-ceramic-plates/", label: "Nigeria & Ghana ceramic plates wholesale (Lagos & Tema)" },
      { href: "/africa/east-africa-kenya-tanzania-crockery/", label: "East Africa wholesale crockery (Mombasa, Dar es Salaam & Djibouti)" },
      { href: "/ar/egypt-porcelain-plates-wholesale/", label: "Egypt & North Africa Arabic porcelain wholesale (NAFEZA / ACID)" },
      { href: "/fr/grossiste-vaisselle-maroc-maghreb/", label: "Morocco, Algeria & Tunisia French tableware wholesale (Maghreb)" },
      { href: "/fr/vaisselle-professionnelle/", label: "West & Central Francophone Africa wholesale tableware" },
      { href: "/pt/louca-por-grosso-angola/", label: "Angola & Mozambique Portuguese wholesale crockery" },
      { href: "/factory/test-reports/", label: "Download original 2023 SGS & ZTS sample food-contact reports" },
    ],
    sections: [
      {
        heading: "1. African discharge ports and pre-shipment conformity checks by sub-region",
        paragraphs: [
          "Importers bringing ceramic plates, bowls, mugs and hotel porcelain from China into Africa must align commercial invoices, packing lists (HS 6911.10 for porcelain/china tableware; HS 6912.00 for stoneware and other ceramic tableware) and destination conformity inspections BEFORE the container is sealed in Chaozhou. Waiting until cargo reaches the port causes costly demurrage and customs holds."
        ],
        bullets: [
          "North Africa (Egypt, Libya, Morocco, Algeria, Tunisia): Alexandria, Ain Sokhna, Port Said and Damietta require importers to obtain an Egypt NAFEZA ACID number prior to shipment and confirm GOEIC rules with their broker; Casablanca, Tanger Med, Algiers, Oran and Radès require verifying local CoC or food-contact clearance rules before booking.",
          "West Africa Anglophone (Nigeria & Ghana): Lagos (Apapa / Tin Can Island) and Onne shipments commonly require Nigeria SONCAP product/consignment conformity scheduled prior to loading; Port of Tema (Ghana) requires accurate HS 6911.10 / 6912.00 breakdown for ICUMS valuation.",
          "West & Central Africa Francophone (Senegal, Côte d'Ivoire, Benin, Togo, Cameroon, DR Congo): Port of Dakar, Abidjan, Cotonou, Lomé, Douala and Matadi (for Kinshasa) or Dar es Salaam / Durban transit (for Lubumbashi); verify VOC / PECAE / BIVAC pre-shipment inspection rules early.",
          "East Africa (Kenya, Tanzania, Uganda, Rwanda, Ethiopia, Zambia): Port of Mombasa (SGR to Nairobi ICD, plus Uganda/Rwanda transit) requires Kenya KEBS PVoC inspection before dispatch; Port of Dar es Salaam (plus Zambia/Malawi/eastern DRC transit) requires Tanzania TBS PVoC before dispatch; Port of Djibouti serves Addis Ababa inland corridors.",
          "Southern Africa (South Africa, Namibia, Zimbabwe, Botswana, Angola, Mozambique): Durban and Cape Town (confirm SARS tariff heading & VAT), Walvis Bay (Namibia), Beira and Maputo (Mozambique & overland Zimbabwe transit), Luanda and Lobito (Angola)."
        ]
      },
      {
        heading: "2. Comparing published China origin pricing: ton stocklots vs. cartons vs. per piece",
        paragraphs: [
          "African cash-and-carry chains, open-market wholesalers (such as Johannesburg, Lagos Idumota/Trade Fair, Nairobi Kamukunji, Dar es Salaam Kariakoo, Casablanca Derb Omar and Cairo Abu El Nomros) and hospitality suppliers choose between three published selling units depending on channel margin and uniformity needs (all USD figures below are published JOZING warehouse reference tiers at origin checked 30 December 2026; freight, insurance and destination duties are quoted separately):"
        ],
        bullets: [
          "Clearance stocklots by the metric ton: Mixed white ceramic tableware (STOCK · 15) is listed at $258/ton (1–9 tons), $242/ton (10–27 tons) and $228/ton (28+ tons); white hotel porcelain stocklots (JZ-A1601694009977) run $460/ton (1–27 tons) down to $435/ton (100+ tons); colorful assorted mugs, bowls and plates (STOCK · 13) run $588/ton (1–4 tons) down to $529/ton (28+ tons).",
          "Fixed-size plates and bowls per piece (MOQ 200 pcs): 9–10 cm fluted white ramekins from $0.10–$0.12/pc; 16.5–20 cm plain/divided white lunch plates from $0.17–$0.23/pc; 23.5 cm (9.3-inch) glossy white dinner plates at $0.38/pc (200–999 pcs) down to $0.34/pc (5,000+ pcs); 26.9 cm (10.6-inch) hotel porcelain plates at $0.51/pc.",
          "Carton-packed coffee mugs for container cube optimization: Assorted 12 oz (350–400 ml) ceramic mugs packed 60 pieces per carton (JZ-A11000037694588) are listed at $16.10/carton (6–39 cartons) down to $12.70/carton (1,000+ cartons)."
        ]
      },
      {
        heading: "3. Container loading, LCL consolidation and overland breakage control",
        paragraphs: [
          "Heavy ceramic plates reach container payload limits (roughly 21–28 metric tons depending on carrier and local road axle limits) before filling a 40HQ container's 66–68 CBM volume. Mixing dense ton-priced plates on the lower tier with lighter 60-mug cartons, tea sets or boxed 4-piece dinnerware sets above improves landed cost per piece.",
          "Smaller trial orders (from 6 cartons of mugs or 200 pieces per SKU) can be delivered to the buyer's appointed Guangzhou, Shenzhen or Yiwu freight consolidator for sea LCL shipping. For long overland corridors—such as Durban/Beira to Harare, Mombasa to Kampala/Kigali, Dar es Salaam to Lusaka/Lubumbashi, or Lomé to Burkina Faso/Mali—confirm reinforced 5-ply export cartons and inner dividers before dispatch."
        ]
      },
      {
        heading: "4. Food-contact laboratory test reports and verification scope",
        paragraphs: [
          "JOZING Ceramics (Xiamen Jozing Industrial Co., Ltd., registered 2017; ceramic trade experience since 2003; 6,000 m² warehouse in Chaozhou) publishes two unmodified 2023 sample laboratory reports: SGS CANHG2307611901 (porcelain soup plate; ISO 6486-1:2019 leachable lead <0.1 mg/L and cadmium <0.01 mg/L) and ZTS23090909ZRCR1 (EU 84/500/EEC reference, Pass on submitted white cup and color plate samples).",
          "These 2023 documents apply strictly to the tested samples and are not blanket certificates for mixed clearance stocklots or every catalog SKU. Where SONCAP, KEBS/TBS PVoC, GOEIC or retail-chain compliance testing is required, confirm inspection access and testing fees in writing prior to container loading."
        ]
      }
    ]
  }
];

const buyingGuideUpdates: Record<string, Pick<Guide, "sections" | "relatedLinks">> = {
  "buy-ceramic-tableware-by-ton-from-china": {
    "relatedLinks": [
      {
        "href": "/stock/hot-sale-by-ton-carton/",
        "label": "Compare ceramic stock lots by ton and carton"
      },
      {
        "href": "/guides/ceramic-container-loading-guide/",
        "label": "Build a mixed-container packing plan"
      }
    ],
    "sections": [
      {
        "heading": "How do you convert a ton price into a piece cost?",
        "paragraphs": [
          "Use the confirmed saleable piece count, not a guessed average mug or plate weight. Goods cost per piece = total goods price ÷ saleable pieces. A ton of large plates and a ton of small cups will contain different numbers of pieces.",
          "Illustrative example only: a $600 lot containing 2,000 saleable pieces costs $0.30 per piece before other charges. If only 1,900 pieces are saleable, the same goods price becomes approximately $0.316 per saleable piece. These figures explain the calculation; they are not a current offer."
        ]
      },
      {
        "heading": "What belongs in the landed-cost comparison?",
        "paragraphs": [
          "Add the applicable packing, inspection, inland transport, freight, insurance, destination handling and import charges to the goods cost, then divide by saleable pieces. Confirm the quoted delivery terms so you do not count the same charge twice. Get route-specific costs before deciding which lot is cheaper."
        ]
      },
      {
        "heading": "How can you compare two stock offers fairly?",
        "paragraphs": [
          "Use a written comparison with the same weight basis, selling unit, assortment, quality grade and delivery terms. Record the quote date and validity. A lower ton price is not necessarily a lower saleable-piece cost."
        ],
        "bullets": [
          "Net ceramic weight versus gross packed weight",
          "Pieces and cartons included in the lot",
          "Acceptable defects and excluded pieces",
          "Availability, quote validity and loading terms"
        ]
      }
    ]
  },
  "ceramic-container-loading-guide": {
    "relatedLinks": [
      {
        "href": "/stock/ceramic-mug-cup/",
        "label": "Browse current ceramic mug listings"
      },
      {
        "href": "/stock/ceramic-plates/",
        "label": "Browse wholesale ceramic plate lots"
      },
      {
        "href": "/stock/hot-sale-by-ton-carton/",
        "label": "Compare ton and carton stock offers"
      }
    ],
    "sections": [
      {
        "heading": "How do you calculate carton volume and piece count?",
        "paragraphs": [
          "Carton CBM = length × width × height in metres. Multiply that volume by the carton count; calculate gross weight and piece quantity separately. Do not substitute net product weight for the packed shipping weight.",
          "For an illustrative calculation, assume 54 pieces per carton, 62 × 35 × 33 cm and 24–25 kg per carton. These dimensions calculate to 0.07161 CBM, or approximately 0.07 CBM. These are example inputs, not a current product offer. Use the selected product's confirmed carton specifications for your order.",
          "An illustrative 100-carton shipment using those figures contains 5,400 mugs, occupies approximately 7.161 CBM before pallets or bracing, and weighs 2,400–2,500 kg. This is a calculation example, not a confirmed loading capacity or stock reservation."
        ]
      },
      {
        "heading": "What goes into a mixed-SKU loading sheet?",
        "paragraphs": [
          "Create one row for each product code and packing configuration. Total the rows only after checking whether pallets, additional protection or handling restrictions apply."
        ],
        "bullets": [
          "Product code and selected design",
          "Carton count and pieces per carton",
          "Carton dimensions and total CBM",
          "Gross weight per carton and total gross weight",
          "Pallet requirements and stacking restrictions"
        ]
      },
      {
        "heading": "What evidence should be confirmed before loading?",
        "paragraphs": [
          "Request the final packing list, dated carton photos, shipping marks and an agreed inspection record. Confirm the booked equipment and permitted weight with the logistics provider. Photos of a previous shipment do not establish the capacity or packing quality of the current order."
        ]
      }
    ]
  },
  "ceramic-stock-lots-vs-regular-production": {
    "relatedLinks": [
      {
        "href": "/stock/dinner-set-tableware/",
        "label": "Browse ready-stock dinnerware"
      },
      {
        "href": "/oem-odm/",
        "label": "Discuss OEM/ODM ceramic production"
      },
      {
        "href": "/guides/oem-ceramic-dinnerware-moq-sampling-lead-time/",
        "label": "Plan custom sampling and production"
      }
    ],
    "sections": [
      {
        "heading": "How should buyers compare MOQ and lead time?",
        "paragraphs": [
          "Use the selected product and customization brief. There is no single MOQ or delivery time that applies to every stock lot or OEM order. Some ready-stock JOZING mug listings start at 1,000 pieces; this does not establish an OEM minimum or the MOQ of other stock products.",
          "For ready stock, ask when the quantity can be reserved, inspected, packed and dispatched. For OEM/ODM, request separate estimates for sample development, approval, production and shipment. Compare dispatch timing separately from transit time."
        ]
      },
      {
        "heading": "Which route suits a repeatable dinnerware collection?",
        "paragraphs": [
          "If matching plates and bowls must be available for future replenishment, discuss production against an approved sample, written tolerances and decoration specification. For a flexible promotional assortment, a finite stock lot may fit, provided the buyer accepts the available mix.",
          "Adding a logo to an existing stock shape does not automatically make the shape repeatable. Confirm future availability and whether customization changes the packing, cost or schedule."
        ]
      },
      {
        "heading": "What information helps JOZING recommend the right route?",
        "paragraphs": [
          "Send the reference image or product code, quantity, destination, required dispatch date and packaging brief. State whether exact matching and repeat orders are essential. We can then check the current stock option or discuss custom production."
        ],
        "bullets": [
          "One-off purchase or planned replenishment",
          "Fixed design or flexible assortment",
          "Plain product, logo, new decoration or new shape",
          "Quantity per design and total order quantity"
        ]
      }
    ]
  }
};
export const guides: Guide[] = baseGuides.map(guide => {
  const update = buyingGuideUpdates[guide.slug];
  const current = update ? {
    ...guide, published: guide.updated, updated: "2026-09-12",
    sections: [...guide.sections, ...update.sections],
    relatedLinks: [...(update.relatedLinks ?? []), { href: "/stock/catalog/", label: "Download the Ready Stock procurement catalog & calculate carton volume" }],
  } : guide;
  const evidence = evidenceGuideUpdates[guide.slug];
  return evidence ? {
    ...current,
    published: current.published ?? current.updated,
    updated: supplierFactsUpdated,
    sections: [...current.sections, ...evidence.sections],
    relatedLinks: [...new Map([...(current.relatedLinks ?? []), ...(evidence.relatedLinks ?? [])].map(link => [link.href, link])).values()],
  } : current;
});
