export type BuyingPage = { title: string; description: string; intro: string; questions: { question: string; answer: string }[]; guide: string; guideLabel: string; selections?: { title: string; description: string; codes: string[] } };
export const buyingPages: Record<string, BuyingPage> = {
  "ceramic-plates": {
    title: "Wholesale Ceramic Plates | Bulk Dinner Plates & Stocklots | JOZING",
    description: "Source ceramic plates wholesale from China. Compare bulk stocklots, per-piece and ton offers; request current photos, packing lists and mixed-container quotes.",
    intro: "Buying ceramic dinner plates in bulk for a wedding, restaurant or resale? For catering plates, compare the usable serving area of round and square designs, then check how many matching pieces are available in each size. For a matching banquet order, send the diameter, number of place settings and delivery date. For clearance stock by the ton, request the size mix and packing list.",
    selections: { title: "Choose a plate shape and selling unit", description: "Compare a round white dinner plate, a two-piece plate set and white square plates. Listed prices and minimums apply to the selected product, not every plate in this category.", codes: ["JZ-A11000036994605", "2026082901", "JZ-A1601791464547"] },
    questions: [
      { question: "Can I buy ceramic plates by ton or in a 40HQ container?", answer: "Selected stocklots are quoted by ton; individual plates and sets may be priced per piece or set. Send the product codes, target quantity or tonnage and destination port. Confirm net ceramic weight versus packed gross weight, saleable assortment, carton dimensions and payload limits before agreeing a mixed-container order." },
      { question: "Can I buy white dinner plates in bulk?", answer: "Yes. Start with a listed white plate and send the required diameter, quantity and destination. Compare the price per piece with the price per set; confirm which sizes and designs are available before ordering." },
      { question: "How do I choose square plates for wholesale?", answer: "Check the outer dimensions, usable serving area, rim design and stacking. The pierced-border square plates shown here have 19 cm and 27 cm options; confirm the size, per-piece price and packing for your selection." },
      { question: "How many matching plates should I request for a wedding?", answer: "List the guest count and the courses that need separate plates. For 200 guests using one dinner plate and one dessert plate each, request 200 of each size plus your spare allowance. Send the event date and destination so we can check matching stock, carton quantities and shipping time." },
      { question: "Are these plates suitable for restaurants?", answer: "Ask for samples to check rim strength, stacking, dishwasher use and compatibility with your service. Confirm care instructions and any required test documents for the selected item. For a matching range that needs repeat supply, discuss OEM production." },
      { question: "What is included in a mixed plate lot?", answer: "An assorted lot may contain several sizes and patterns. Request dated photos, the quantity or weight basis, condition criteria and the packing list. Do not assume a mixed stock lot contains identical plates." },
      { question: "What should I send to get a quotation?", answer: "Send product codes, sizes, quantities by design, destination country or port and your packing needs. Include your deadline and whether you need matching bowls or cups." }
    ], guide: "ceramic-container-loading-guide", guideLabel: "Plan export packing for ceramic plates"
  },
  "ceramic-bowl": {
    title: "Ceramic Bowls Wholesale | Ready Stock | JOZING",
    description: "Compare wholesale ceramic soup, cereal and serving bowls. Check capacity, handles, selling units and MOQ; request current stock and export packing.",
    intro: "Source ceramic bowls for retail and food service. Choose by serving capacity, rim shape, handles and storage needs, then confirm the specifications and packing of the selected lot.",
    questions: [
      { question: "Which bowl size should I choose?", answer: "Send the intended portion size and use, such as soup, cereal or sharing dishes. Compare capacity and outer dimensions on the individual listing; diameter alone does not describe usable volume." },
      { question: "Are lids, handles or saucers included?", answer: "Check the selected listing and ask for an itemized quote. A bowl, bowl-and-saucer set and lidded cocotte have different contents and selling units." },
      { question: "Can bowls be used in an oven or microwave?", answer: "Confirm the intended use, temperature limits and decoration with the selected product specification. Do not apply one item's care instructions to an entire mixed lot." },
      { question: "What packing information do I need?", answer: "Request units per carton, carton dimensions, gross weight and protective packing. For mixed orders, provide the quantities of each design and destination port." }
    ], guide: "ceramic-container-loading-guide", guideLabel: "Compare export packing and loading"
  },
  "ceramic-cup-saucers": {
    title: "Bulk Tea Cups and Saucers | Wholesale Ceramic Sets | JOZING",
    description: "Compare bulk tea cups and saucers by capacity, set contents and minimum order. See set prices for 220 ml and 250 ml cups and ton pricing for 90 ml espresso cups.",
    intro: "For café service or resale, compare matching white ceramic cups and saucers in 220 ml and 250 ml sizes. For espresso service, the 90 ml porcelain cup and saucer is sold by the ton. Ask for the number of complete pairs, carton packing and availability for your order.",
    selections: {
      title: "Compare cup capacities, set prices and ton lots",
      description: "Choose a capacity for your drink menu, then check the minimum order in the same unit as the price. For ton lots, request the counts of cups and saucers separately.",
      codes: ["STOCK · 12", "JZ-A11000037791868", "STOCK · 11"],
    },
    questions: [
      { question: "Does a set include one cup and one saucer?", answer: "Confirm the exact contents on the chosen listing. Some offers are assorted lots sold by ton, while others have defined set contents. Milk jugs and accessories are quoted separately unless listed as included." },
      { question: "How do I select an espresso or coffee cup?", answer: "Match the cup capacity to the drinks you serve, then check the outer dimensions, handle clearance and saucer fit. Ask for a sample when stacking, machine clearance or presentation is important." },
      { question: "Can I reorder the same design?", answer: "Confirm remaining stock and replenishment potential before ordering. For a matching collection intended for repeat purchases, discuss an approved OEM specification." },
      { question: "Can I mix designs for export?", answer: "Send product codes and quantities. We will check assortment rules, MOQ per design and packing suitability for a shared shipment." }
    ], guide: "ceramic-stock-lots-vs-regular-production", guideLabel: "Choose ready stock or repeatable production"
  },
  "ceramic-mug-cup": {
    selections: { title: "Compare bulk mugs: prices, MOQ and carton specifications", description: "Compare white mugs, colorful textured mugs and novelty assortments. Prices and minimum orders apply to each individual listing; confirm the actual designs and packing before ordering.", codes: ["STOCK · 09", "STOCK · 10", "JZ-A1601655571782"] },
    title: "Bulk Ceramic Mugs Wholesale | Stocklots & Containers | JOZING",
    description: "Buy wholesale ceramic mugs in bulk from China. Compare stocklots, prices and MOQ; request current photos, carton specifications and a mixed-container quotation.",
    intro: "Compare wholesale ceramic mugs for café service, resale and gift assortments. The textured 300–350 ml mugs start at 200 pieces, while the white mug collection and novelty assortment start at 1,000 pieces each. Select a design and send your quantity and destination for current stock and carton packing.",
    questions: [
      { question: "What is the MOQ for bulk mugs?", answer: "MOQ depends on the product and assortment. The listed white mug collection and novelty mug assortment start at 1,000 pieces each. This is not a category-wide minimum. Confirm the MOQ per design, available mix and packing before placing a wholesale ceramic mug order." },
      { question: "How many mugs fit in a 20GP or 40HQ container?", answer: "There is no single count for all mugs. Calculate carton volume from the confirmed outer dimensions, then estimate cartons from the usable loading volume and check the packed gross weight against the permitted payload. Multiply the confirmed carton count by pieces per carton. Pallets, protective packing, loading gaps and mixed products change the result; request an order-specific plan for either a 20GP or 40HQ container." },
      { question: "Can I buy mugs in bulk by the ton?", answer: "Ask for current ton-based stocklots and their assortment rules. A per-piece mug listing does not automatically have a ton price. Confirm whether the quote uses net ceramic weight or gross packed weight, the saleable quantity, condition criteria and any sorting or packing charges." },
      { question: "Can I mix mug designs in one order?", answer: "Send the product codes, preferred designs and quantities. We will confirm the available assortment, minimum quantity per design and whether the items can share a shipment. Ready-stock patterns may not be repeatable once sold." },
      { question: "What packing details should I compare?", answer: "Compare pieces per carton, carton dimensions, gross weight and CBM alongside the piece price. Packing varies by product; request the final packing list." },
      { question: "Can I add my logo to bulk ceramic mugs?", answer: "Ready-stock decoration and custom production are separate options. Send your logo, placement, mug reference and quantity so we can check the decoration method, sample process and MOQ. A listed stock price does not include custom printing unless confirmed in the quotation." },
      { question: "Are all mugs microwave and dishwasher safe?", answer: "Check the individual product specification, especially for metallic decoration or special finishes. Do not assume one mug's care instructions apply to every design in an assorted lot." }
    ], guide: "ceramic-container-loading-guide", guideLabel: "Plan carton quantities and mixed loading"
  },
  "hot-sale-by-ton-carton": {
    selections: { title: "Compare mixed tableware lots", description: "Start with white, colorful or black tableware. Ask for the actual assortment and confirm the weight basis before comparing ton prices. Freight and sorting requirements are quoted separately.", codes: ["JZ-A11000037703372", "STOCK · 13", "STOCK · 14"] },
    title: "Ceramic Stock Lots by Ton & Carton | JOZING Wholesale",
    description: "Browse ceramic stock lots sold by ton or carton. Compare MOQ, assortment, weight basis and packing before requesting a mixed-shipment quotation.",
    intro: "Buy ceramic stock lots by ton or carton for wholesale distribution. Each offer has its own selling unit, assortment and MOQ; compare the full packing list before comparing prices.",
    questions: [
      { question: "What does a price per ton include?", answer: "Confirm whether the quoted ton means 1,000 kg of net ceramic weight or gross packed weight. Ask which designs, sizes and condition grades are included, and whether the price includes loading or other services. Do not treat different weight bases as equivalent offers." },
      { question: "How do I estimate the cost per piece?", answer: "Divide the lot price by the confirmed saleable piece count. For illustration only, a $600 lot containing 2,000 saleable pieces has a goods cost of $0.30 per piece before freight and other costs. This example is not a JOZING quotation." },
      { question: "Can I select the exact assortment?", answer: "Some lots have a fixed mix; others may allow selection. Request dated photos, quantities by design and the written selection rules. Confirm any sorting charges and quality exclusions before paying." },
      { question: "What should I send for a quote?", answer: "Send the stock codes, target tonnage or carton count, acceptable assortment, destination port and packing requirements. We will check availability and prepare a lot-specific offer." }
    ], guide: "buy-ceramic-tableware-by-ton-from-china", guideLabel: "Calculate and compare ton-based offers"
  },
  "dinner-set-tableware": {
    selections: { title: "Compare defined dinnerware sets with mixed stock", description: "Check the pieces included in each matching set. For the hotel stocklot, ask for quantities by shape, saleable piece count and carton weights before comparing its cost per cover.", codes: ["JZ-A1601777397875", "STOCK · 21", "JZ-A1601694009977"] },
    title: "Wholesale Dinnerware for Restaurants & Hotels | JOZING",
    description: "Source wholesale dinnerware for restaurants, hotels and distributors. Compare matching place settings and mixed white porcelain by the ton, with item-specific prices and MOQs.",
    intro: "For matching restaurant dishware, start with the four-piece place setting and confirm the number of each piece you need. If assorted shapes suit your wholesale order, compare the white hotel porcelain stocklot by the ton and request the available mix of plates, bowls and platters.",
    questions: [
      { question: "How do I order restaurant crockery for a hotel or caterer in South Africa, Kenya or the UAE?", answer: "List each plate diameter, bowl capacity and number of matching pieces needed for service and replacements. For cups and saucers, count complete sets. For mixed clearance lots, request photos and a count by shape. Give the discharge port, such as Durban, Mombasa or Jebel Ali, and the final delivery city if you need inland transport priced separately." },
      { question: "How is wholesale crockery packed for catering orders?", answer: "When ordering catering crockery, send the required piece count for each plate size, bowl or cup. Ask for pieces per case, full case quantities and the minimum per design. For mixed pallet or container orders, request case dimensions and gross weights so your freight forwarder can compare the shipment." },
      { question: "Does every dinnerware listing contain a complete set?", answer: "No. A listing may offer individual plates, a defined set or mixed tableware stock. Request an itemized list of the shapes, sizes and quantities included. Matching cups, bowls or replacement pieces should be confirmed separately." },
      { question: "Is ready stock suitable for repeat orders?", answer: "Ready stock can suit a one-off promotion or flexible assortment. For a repeatable hotel collection or branded retail range, discuss OEM/ODM production against an approved specification. Availability and reorder potential should be confirmed before choosing a supply route." },
      { question: "What should buyers inspect?", answer: "Agree acceptable limits for chips, cracks, glaze defects, plate wobble, decoration and size variation. Confirm packing protection and arrange inspection against the actual lot, rather than relying only on sample photos." },
      { question: "How do I request matching tableware?", answer: "Send the product reference, required pieces per set, order quantity and destination. Include any matching, logo or packaging requirements so we can check whether stock or custom production fits your request." }
    ], guide: "ceramic-stock-lots-vs-regular-production", guideLabel: "Compare ready stock with OEM/ODM"
  }
};
