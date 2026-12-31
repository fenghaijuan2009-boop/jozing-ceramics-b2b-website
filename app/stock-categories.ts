const nov8CategoryCodes: Record<string, string[]> = {
  "ceramic-plates": ["JZ-A1601785819983"],
  "dinner-set-tableware": ["JZ-A1601785819983"],
  "ceramic-bowl": ["JZ-A1601767227416", "JZ-A11000035728154"],
};
import { oemProductCodes } from "./product-classification";
const hotelNov2CategoryCodes: Record<string, string[]> = {
  "dinner-set-tableware": ["JZ-A1601694009977"],
  "hot-sale-by-ton-carton": ["JZ-A1601694009977"],
  "ceramic-plates": ["JZ-A1601694009977"],
  "ceramic-bowl": ["JZ-A1601694009977"],
};
const nov2CategoryCodes: Record<string, string[]> = {"ceramic-pot-kettle":["JZ-A11000035990498"],"dinner-set-tableware":["JZ-A11000035990498","JZ-A1601760244702","JZ-A11000036928601","JZ-A1601766562326"],"ceramic-plates":["JZ-A1601760244702","JZ-A11000036928601","JZ-A1601766562326"],"ceramic-bowl":["JZ-A11000036928601"]};
const nov1CategoryCodes: Record<string, string[]> = {
  "dinner-set-tableware": ["JZ-A1601733301137"],
  "ceramic-plates": ["JZ-A1601733301137"],
  "ceramic-bowl": ["JZ-A1601733301137"],
};
const oct23CategoryCodes: Record<string, string[]> = {
  "ceramic-plates": ["JZ-A11000036308030"],
  "dinner-set-tableware": ["JZ-A11000036308030"],
};
const oct19CategoryCodes: Record<string, string[]> = {
  "dinner-set-tableware": ["JZ-A1601764351805", "JZ-A1601758727785"],
  "ceramic-plates": ["JZ-A1601764351805", "JZ-A1601758727785"],
  "ceramic-bowl": ["JZ-A1601764351805", "JZ-A1601758727785"],
};
const oct15CategoryCodes: Record<string, string[]> = {
  "dinner-set-tableware": ["JZ-A1601682648513", "JZ-A1601757506179", "JZ-A1601764290018"],
  "hot-sale-by-ton-carton": ["JZ-A1601682648513"],
  "ceramic-plates": ["JZ-A1601757506179", "JZ-A1601764290018"],
  "ceramic-cup-saucers": ["JZ-A1601695480425"],
  "ceramic-pot-kettle": ["JZ-A1601695480425"],
  "ceramic-bowl": ["JZ-A1601732826384", "JZ-A1601764290018"],
};
export const stockCategories = [
  { slug: "ceramic-plates", name: "Ceramic Plates", codes: ["JZ-A1601734670031", "JZ-A11000037517123", "JZ-A1601782212844", "JZ-A11000037361126", "JZ-A11000035885813", "JZ-A1600532523997", "JZ-A11000037381148", "JZ-A1601714396134", "JZ-A1601731900677", "JZ-A11000036994605", "2026082901", "STOCK · 18", "JZ-A1601791464547", "JZ-A11000037229098", "JZ-A1601736960864", "2026071501", "JZ-A11000037533117", "JZ-A11000036024809", "JZ-A1601732106162", "STOCK · 23"] },
  { slug: "stock-best-sale", name: "Ready Stock Picks", codes: ["STOCK · 01", "STOCK · 03", "JZ202608", "STOCK · 10", "JZ-A11000036994605", "JZ-A1601732826384", "JZ-A1601682648513"] },
  { slug: "hot-sale-by-ton-carton", name: "Lots by Ton & Carton", codes: ["JZ-A1601667916680", "JZ-A1601677879728", "JZ-A11000038535422", "JZ-A11000037703372-MIX", "JZ-A1600532523997", "JZ-A11000037694588", "JZ-A1601713900493", "JZ-A11000036052189", "JZ-A1601732106162","JZ-A11000037703372", "JZ-A1601674765483", ...[11,13,14,15,16,22,23,24].map(n => `STOCK · ${n}`)] },
  { slug: "dinner-set-tableware", name: "Dinner Sets & Tableware", codes: ["JZ-A1601667916680", "JZ-A1601677879728", "JZ-A1601687735580", "JZ-A11000037703372-MIX", "JZ-A11000038535422", "JZ-A1600532523997", "JZ-A11000035656742", "JZ-A11000037381148", "JZ-A1601924318465", "JZ-A1601714396134", "JZ-A1601752152317", "JZ-A11000037788061", "JZ-A11000036654737", "JZ-A1601777397875", "JZ-A11000036994605", "JZ-A1601736960864", "JZ-A11000037474766", "JZ-A1601791464547", "JZ-A11000037229098", "JZ-A11000037630204", "JZ-A11000036024809", "JZ-A11000036052189", "JZ-A1601732106162", "JZ-A11000037533117", "JZ-A1601777409261","JZ-A11000036948656", "JZ-A11000037703372", "JZ-A1601674765483", "2026071501", "2026082901", ...[1,3,6,14,15,18,19,20,21,22,23,24].map(n => `STOCK · ${String(n).padStart(2,"0")}`)] },
  { slug: "ceramic-mug-cup", name: "Ceramic Mugs & Cups", codes: ["JZ-A1601783911911", "JZ-A1601730386649", "JZ-A1601655571782", "JZ-A11000037731090", "JZ-A11000036276894", "JZ-A1601698850708", "JZ-A11000037694588", "JZ-A1601753894472", "JZ-A1601772740165","STOCK · 09", "STOCK · 10"] },
  { slug: "ceramic-cup-saucers", name: "Ceramic Cups & Saucers", codes: ["JZ-A11000038186602", "JZ-A1601713900493", "JZ-A11000037791868", "STOCK · 02", "JZ202608", "STOCK · 05", "STOCK · 11", "STOCK · 12"] },
  { slug: "ceramic-bowl", name: "Ceramic Bowls", codes: ["JZ-A11000037282327", "JZ-A11000037561572", "JZ-A1601731900677", "JZ-A11000037788061", "JZ-A1601706217060", "JZ-A11000037474766", "JZ-A1601682686265", "JZ-A1601777409261", "STOCK · 20","STOCK · 17"] },
  { slug: "ceramic-pot-kettle", name: "Ceramic Pots & Kettles", codes: ["JZ-A1601786860380", "JZ-A11000035656742", "JZ-A1601924318465", "JZ-A1601752152317", "JZ-A11000037811603", "JZ-A11000038186602", "JZ-A11000037474766", ] },
  { slug: "ceramic-canister-jar", name: "Storage & Utensil Holders", codes: ["JZ-A11000037735085", "JZ-A1600154684883"] },
  { slug: "ceramic-decoration-vase", name: "Ceramic Decor & Vases", codes: ["JZ-A1601771195975", "JZ-A11000037735085", "JZ-A1601930734277", ] },
  { slug: "ungrouped", name: "Ungrouped", codes: ["STOCK · 07"] },
].map(category => ({ ...category, codes: [...new Set([...(nov8CategoryCodes[category.slug] ?? []), ...(hotelNov2CategoryCodes[category.slug] ?? []), ...(nov2CategoryCodes[category.slug] ?? []), ...(nov1CategoryCodes[category.slug] ?? []), ...(oct23CategoryCodes[category.slug] ?? []), ...(oct19CategoryCodes[category.slug] ?? []), ...(oct15CategoryCodes[category.slug] ?? []), ...category.codes])].filter(code => !oemProductCodes.includes(code)) }));

