export type BuyingPage = { title: string; description: string; intro: string; questions: { question: string; answer: string }[]; guide: string; guideLabel: string; selections?: { title: string; description: string; codes: string[] } };
export const buyingPages: Record<string, BuyingPage> = {
  "ceramic-plates": {
    title: "Ceramic Plates Wholesale | Bulk White & Ton Lots | JOZING",
    description: "Compare wholesale ceramic plates and bulk white dinner plates: 9.3-in round plates from $0.38/pc (200+ pcs), 2-pc sets at $0.90 and white lots by the ton.",
    intro: "Compare ceramic plates wholesale, bulk white plates and two-piece sets by diameter and selling unit before choosing quantities for restaurants, catering or discount resale.",
    selections: { title: "Choose a plate shape and selling unit", description: "Compare a round white dinner plate, a two-piece plate set and white square plates. Listed prices and minimums apply to the selected product, not every plate in this category.", codes: ["JZ-A11000036994605", "2026082901", "JZ-A1601791464547"] },
    questions: [
      { question: "Can I buy ceramic plates by ton or in a 40HQ container?", answer: "Selected stocklots are quoted by ton; individual plates and sets may be priced per piece or set. Send the product codes, target quantity or tonnage and destination port. Confirm net ceramic weight versus packed gross weight, saleable assortment, carton dimensions and payload limits before agreeing a mixed-container order." },
      { question: "Can I buy white dinner plates and catering plates in bulk?", answer: "Yes. Start with a listed white plate and send the required diameter, quantity and destination. Compare per-piece pricing for catering plates bulk against two-piece sets or mixed ton lots, and confirm matching stock availability before ordering." },
      { question: "How do I choose square plates or deep pasta plates for wholesale?", answer: "Check the outer dimensions, usable serving area, rim design and stacking height. The pierced-border square plates shown here have 19 cm and 27 cm options; for sauced entrees and pasta service, confirm depth and rim clearance on each listing." },
      { question: "How many matching plates should I request for a wedding or banquet?", answer: "List the guest count and the courses that need separate plates. For 200 guests using one dinner plate and one dessert plate each, request 200 of each size plus your spare allowance. Send the event date and destination so we can check matching stock, carton quantities and shipping time." },
      { question: "Are these wholesale ceramic plates suitable for restaurants?", answer: "Ask for samples to check rim strength, stacking, dishwasher use and compatibility with your service. Confirm care instructions and any required food-contact test documents for the selected item. For a matching range that needs repeat supply, discuss OEM production." },
      { question: "What is included in a mixed plate lot?", answer: "An assorted lot may contain several sizes and patterns. Request dated photos, the quantity or weight basis, condition criteria and the packing list. Do not assume a mixed stock lot contains identical plates." },
      { question: "What should I send to get a bulk plate quotation?", answer: "Send product codes, sizes, quantities by design, destination country or port and your packing needs. Include your deadline and whether you need matching bowls, serving platters or cups." }
    ], guide: "ceramic-container-loading-guide", guideLabel: "Plan export packing for ceramic plates"
  },
  "ceramic-bowl": {
    title: "Wholesale Ceramic Bowls: Prices, Sizes & MOQ | JOZING",
    description: "Compare wholesale ceramic bowls from $0.33–$0.82/pc (200–520 pc MOQ): 7.5-in white serving bowls, handled soup bowls and saucer sets with bulk packing specs.",
    intro: "Choose a shallow bowl for serving, a handled bowl for cereal or a soup bowl with a matching saucer. Check whether each price covers one piece or a set.",
    selections: { title: "Compare bowl sizes and set contents", description: "To compare packing, request the nesting height and pieces per carton for each design.", codes: ["JZ-A1601732826384", "JZ-A1601706217060", "JZ-A1601682686265"] },
    questions: [
      { question: "Which bowl size should I choose?", answer: "Send the intended portion size and use, such as soup, cereal or sharing dishes. Compare capacity and outer dimensions on the individual listing; diameter alone does not describe usable volume." },
      { question: "Are lids, handles or saucers included?", answer: "Check the selected listing and ask for an itemized quote. A bowl, bowl-and-saucer set and lidded cocotte have different contents and selling units." },
      { question: "Can bowls be used in an oven or microwave?", answer: "Confirm the intended use, temperature limits and decoration with the selected product specification. Do not apply one item's care instructions to an entire mixed lot." },
      { question: "What packing information do I need?", answer: "Request units per carton, carton dimensions, gross weight and protective packing. For mixed orders, provide the quantities of each design and destination port." }
    ], guide: "ceramic-container-loading-guide", guideLabel: "Compare export packing and loading"
  },
  "ceramic-cup-saucers": {
    title: "Wholesale Tea Cups & Saucers | Bulk Sets & Tons | JOZING",
    description: "Compare wholesale tea cups and saucers: 220–250 ml sets at $0.45/set (200+ sets; $0.35 at 5,000+) and 90–200 ml porcelain espresso cups sold by the ton.",
    intro: "For matching tea or coffee service, compare the 220 ml and 250 ml options from 200 sets. For mixed espresso stock sold by the ton, ask how many complete pairs the lot contains.",
    selections: {
      title: "Compare cup capacities, set prices and ton lots",
      description: "Choose a capacity for your drink menu, then check the minimum order in the same unit as the price. For ton lots, request the counts of cups and saucers separately.",
      codes: ["STOCK · 12", "JZ-A11000037791868", "STOCK · 11"],
    },
    questions: [
      { question: "How do I compare the cost per matching pair?", answer: "For a set order, confirm the cup and saucer contents. For a ton lot, divide the quoted goods total by the number of usable matching pairs. If 420 cups fit only 380 saucers, budget for at most 380 pairs. Check the actual fit and keep freight and packing on the same basis." },
      { question: "Does a set include one cup and one saucer?", answer: "Confirm the exact contents on the chosen listing. Some offers are assorted lots sold by ton, while others have defined set contents. Milk jugs and accessories are quoted separately unless listed as included." },
      { question: "How do I select an espresso or coffee cup?", answer: "Match the cup capacity to the drinks you serve, then check the outer dimensions, handle clearance and saucer fit. Ask for a sample when stacking, machine clearance or presentation is important." },
      { question: "Can I reorder the same design?", answer: "Confirm remaining stock and replenishment potential before ordering. For a matching collection intended for repeat purchases, discuss an approved OEM specification." },
      { question: "Can I mix designs for export?", answer: "Send product codes and quantities. We will check assortment rules, MOQ per design and packing suitability for a shared shipment." }
    ], guide: "ceramic-stock-lots-vs-regular-production", guideLabel: "Choose ready stock or repeatable production"
  },
  "ceramic-mug-cup": {
    selections: { title: "Compare wholesale mugs: prices, MOQ and carton specifications", description: "Compare white coffee mugs, colorful textured mugs and novelty assortments. Prices and minimum orders apply to each individual listing; confirm the actual designs and packing before ordering.", codes: ["STOCK · 10", "STOCK · 09", "JZ-A1601655571782"] },
    title: "Ceramic Mugs Wholesale Prices ($0.21–$0.42/pc) | JOZING",
    description: "Compare wholesale ceramic mug prices from $0.23/pc (200+ pcs) to $0.21/pc (10,000+ pcs) and 60-pc cartons from $12.70 at 1,000+ ctns. Check MOQ and packing.",
    intro: "Compare wholesale mugs and bulk coffee mugs by tier: textured mugs start at 200 pieces, white 12 oz mugs and novelty designs start at 1,000, and 60-piece closeout cartons are available for volume buyers.",
    questions: [
      { question: "What is the MOQ for bulk mugs?", answer: "The listed textured mugs start at 200 pieces. The white mug collection and novelty mug assortment start at 1,000 pieces each. This is not a category-wide minimum. Confirm the MOQ per design, available mix and packing before placing a wholesale ceramic mug order." },
      { question: "How many mugs fit in a 20GP or 40HQ container?", answer: "There is no single count for all mugs. Calculate carton volume from the confirmed outer dimensions, then estimate cartons from the usable loading volume and check the packed gross weight against the permitted payload. Multiply the confirmed carton count by pieces per carton. Pallets, protective packing, loading gaps and mixed products change the result; request an order-specific plan for either a 20GP or 40HQ container." },
      { question: "Can I buy mugs in bulk by the ton?", answer: "Ask for current ton-based stocklots and their assortment rules. A per-piece mug listing does not automatically have a ton price. Confirm whether the quote uses net ceramic weight or gross packed weight, the saleable quantity, condition criteria and any sorting or packing charges." },
      { question: "Can I mix mug designs in one order?", answer: "Send the product codes, preferred designs and quantities. We will confirm the available assortment, minimum quantity per design and whether the items can share a shipment. Ready-stock patterns may not be repeatable once sold." },
      { question: "What packing details should I compare?", answer: "Compare pieces per carton, carton dimensions, gross weight and CBM alongside the piece price. Packing varies by product; request the final packing list." },
      { question: "Can I add my logo to bulk ceramic mugs?", answer: "Ready-stock decoration and custom production are separate options. Send your logo, placement, mug reference and quantity so we can check the decoration method, sample process and MOQ. A listed stock price does not include custom printing unless confirmed in the quotation." },
      { question: "Are all mugs microwave and dishwasher safe?", answer: "Check the individual product specification, especially for metallic decoration or special finishes. Do not assume one mug's care instructions apply to every design in an assorted lot." }
    ], guide: "ceramic-container-loading-guide", guideLabel: "Plan carton quantities and mixed loading"
  },
  "hot-sale-by-ton-carton": {
    selections: { title: "Order tiers for mixed lots and carton packs", description: "Ask whether weight includes packaging. Confirm the assortment, condition, freight and sorting charges with your quotation.", codes: ["STOCK · 15", "JZ-A1601682648513", "JZ-A11000037694588"] },
    title: "Clearance Ceramic Tableware by Ton & Carton | JOZING",
    description: "Compare mixed white ceramics and hand-painted dinnerware by the ton with coffee mugs by the carton. Check price tiers, packing and weight basis before ordering.",
    intro: "Mixed ceramics are priced by the ton. The mug offer covers 60 mugs per carton. Ask for dated lot photos, a packing list and the weight basis for your destination.",
    questions: [
      { question: "What does a price per ton include?", answer: "Confirm whether the quoted ton means 1,000 kg of net ceramic weight or gross packed weight. Ask which designs, sizes and condition grades are included, and whether the price includes loading or other services. Do not treat different weight bases as equivalent offers." },
      { question: "How do I estimate the cost per piece?", answer: "Divide the lot price by the confirmed saleable piece count. For illustration only, a $600 lot containing 2,000 saleable pieces has a goods cost of $0.30 per piece before freight and other costs. This example is not a JOZING quotation." },
      { question: "Can I select the exact assortment?", answer: "Some lots have a fixed mix; others may allow selection. Request dated photos, quantities by design and the written selection rules. Confirm any sorting charges and quality exclusions before paying." },
      { question: "What should I send for a quote?", answer: "Send the stock codes, target tonnage or carton count, acceptable assortment, destination port and packing requirements. We will check availability and prepare a lot-specific offer." }
    ], guide: "buy-ceramic-tableware-by-ton-from-china", guideLabel: "Calculate and compare ton-based offers"
  },
  "dinner-set-tableware": {
    selections: { title: "Compare defined dinnerware sets with bulk crockery stock", description: "Check the pieces included in each matching set. For the hotel stocklot, ask for quantities by shape, saleable piece count and carton weights before comparing its cost per cover.", codes: ["JZ-A1601777397875", "STOCK · 21", "JZ-A1601694009977"] },
    title: "Wholesale Dinnerware Sets & Bulk Crockery Suppliers | JOZING",
    description: "Wholesale dinnerware for restaurants, hotels & caterers. Compare wholesale dinnerware sets, restaurant crockery & white hotel porcelain by carton or ton.",
    intro: "Source wholesale dinnerware for restaurants, hotels, caterers and retail distributors. Compare defined wholesale dinnerware sets and four-piece place settings alongside bulk crockery and white hotel porcelain sold by the ton—serving buyers across the US, UK, Europe, Middle East and Africa.",
    questions: [
      { question: "How do UK, US and international buyers order wholesale crockery and restaurant dinnerware?", answer: "List each plate diameter, bowl capacity and the required count of matching pieces for service and replacements. Whether you search for restaurant crockery, catering crockery suppliers in the UK or restaurant dinnerware wholesale in the US, send your piece counts, preferred packing and discharge port (such as Felixstowe, Los Angeles, Rotterdam, Durban, Mombasa or Jebel Ali) for an itemized FOB or CIF quote." },
      { question: "How is wholesale crockery packed for catering orders?", answer: "When ordering catering crockery, send the required piece count for each plate size, bowl or cup. Ask for pieces per case, full case quantities and the minimum per design. For mixed pallet or container orders, request case dimensions and gross weights so your freight forwarder can compare the shipment." },
      { question: "Does every dinnerware listing contain a complete set?", answer: "No. A listing may offer individual plates, a defined set or mixed tableware stock. Request an itemized list of the shapes, sizes and quantities included. Matching cups, bowls or replacement pieces should be confirmed separately." },
      { question: "Is ready stock suitable for repeat orders?", answer: "Ready stock can suit a one-off promotion or flexible assortment. For a repeatable hotel collection or branded retail range, discuss OEM/ODM production against an approved specification. Availability and reorder potential should be confirmed before choosing a supply route." },
      { question: "What should buyers inspect?", answer: "Agree acceptable limits for chips, cracks, glaze defects, plate wobble, decoration and size variation. Confirm packing protection and arrange inspection against the actual lot, rather than relying only on sample photos." },
      { question: "How do I request matching tableware?", answer: "Send the product reference, required pieces per set, order quantity and destination. Include any matching, logo or packaging requirements so we can check whether stock or custom production fits your request." }
    ], guide: "ceramic-stock-lots-vs-regular-production", guideLabel: "Compare ready stock with OEM/ODM"
  },
  "stock-best-sale": {
    title: "Best-Selling Wholesale Ceramic Stock Lots & MOQ | JOZING",
    description: "Start with JOZING's fastest-moving ready-stock ceramics: 9.3-in white plates ($0.38/pc, 200+ MOQ), 300–350 ml mugs ($0.23/pc) and hand-painted ton lots.",
    intro: "Review JOZING's most-requested ready-stock entry formats across plates, mugs, serving bowls and hand-painted mixed ton lots so you can build a mixed trial shipment faster.",
    selections: {
      title: "Compare cross-category ready-stock starters by selling unit",
      description: "Combine per-piece white plates and textured mugs (MOQ 200 pieces each) with hand-painted mixed ceramic dinnerware sold by the ton (MOQ 1 ton). Confirm current availability and carton weights before consolidating.",
      codes: ["JZ-A11000036994605", "STOCK · 10", "JZ-A1601682648513"],
    },
    questions: [
      { question: "Can I combine per-piece plates and mugs with a 1-ton mixed lot in one shipment?", answer: "Yes, mixed-SKU loading is often possible when each selected item meets its own minimum order quantity. Send the product codes, target quantities and destination port so we can confirm carton count, total CBM and gross weight." },
      { question: "Which ready-stock ceramic items have the lowest starting MOQ?", answer: "Selected per-piece listings on this page—including 9.3-inch white dinner plates, 7.5-inch white shallow serving bowls and 300–350 ml textured mugs—start at 200 pieces per listing, while mixed hand-painted stocklots start at 1 metric ton." },
      { question: "How quickly do ready-stock best sellers change?", answer: "Ready-stock lots move continuously and patterns may not be repeatable once sold out. Always request dated photos, current remaining stock and a written packing list before arranging deposit payment." },
      { question: "What should first-time importers include in a trial-order inquiry?", answer: "List your shortlisted product codes, quantities per item, target discharge port, preferred delivery term (FOB or CIF) and whether you need destination compliance paperwork or pre-shipment inspection." }
    ],
    guide: "ceramic-container-loading-guide",
    guideLabel: "Plan a mixed-SKU ceramic container load",
  }
};
