import Image from "next/image";
import { getEsProduct } from "../es/es-components";
import styles from "./country-examples.module.css";

const routes = {
  kenya: {
    country: "Kenya", port: "Mombasa", region: "east-africa-kenya-tanzania-crockery",
    title: "Mixed white plates, bowls & dishes", slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    quantity: 1, unit: "ton", band: "1–9 tons",
    note: "Buying for Nairobi? Ask for a size breakdown and the number of saleable plates in the mix. Price collection at Mombasa and transport to your shop separately.",
    request: "Please compare FOB China and CIF Mombasa. Include the plate and bowl mix, weight basis, carton count and total CBM.",
    question: "How much is one ton of mixed white crockery for a Kenya importer?",
    answer: "The one-ton goods price for STOCK · 15 is US$258. Ask for a current CIF Mombasa quote and dated lot photos. For a cost per plate, check how many plates are included and how much of the ton is bowls or serving dishes.",
  },
  tanzania: {
    country: "Tanzania", port: "Dar es Salaam", region: "east-africa-kenya-tanzania-crockery",
    title: "Large white plates & bowls", slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    quantity: 2, unit: "ton", band: "1–14 tons",
    note: "For Kariakoo resale, compare a two-ton lot with a consolidated shipment. This listing shows 60–70 pieces per carton. Ask for the actual carton count and volume before booking space.",
    request: "Please quote CIF Dar es Salaam and delivery to my China consolidator separately. Include carton dimensions, gross weight and a size breakdown.",
    question: "What should I send my freight agent for a shipment to Dar es Salaam?",
    answer: "Request a packing list for the selected lot showing carton count, outer dimensions, gross weight and total cubic metres. Have your agent compare the full cost of consolidation with shipping to Dar es Salaam, including destination charges.",
  },
  nigeria: {
    country: "Nigeria", port: "Apapa, Lagos", region: "nigeria-wholesale-ceramic-plates",
    title: "Mixed white plates, bowls & dishes", slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    quantity: 10, unit: "ton", band: "10–27 tons",
    note: "Ask for the plate-to-bowl ratio and the weight used for billing. For Lagos or Onitsha, ask your agent to compare Apapa and Tin Can Island, including onward delivery.",
    request: "Please quote CIF Apapa, Lagos. Confirm the mix by size, net and gross weight, loading plan and available inspection documents. Show Tin Can Island as an alternative if available.",
    question: "How do I compare quotes to Apapa and Tin Can Island in Lagos?",
    answer: "Use the same stocklot, tonnage, weight basis and packing list for both quotes. Ask for separate freight estimates for each port and have your agent add local handling and delivery to your warehouse.",
  },
  ghana: {
    country: "Ghana", port: "Tema", region: "nigeria-wholesale-ceramic-plates",
    title: "Assorted 12 oz coffee mugs", slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    quantity: 6, unit: "carton", band: "6–39 cartons",
    note: "Six cartons of 60 mugs give 360 pieces. For delivery to Accra or Kumasi, compare consolidation costs and ask how the handles are protected. Use the confirmed carton volume for freight.",
    request: "Please confirm 360 mugs in six cartons for Tema. Include current designs, divider photos, packed CBM and delivery options to a China consolidator.",
    question: "Can I start with cartons for Tema instead of ordering a ton?",
    answer: "Yes. The assorted 12 oz mug listing starts at six cartons of 60 mugs each. Ask for packed volume and a separate consolidation quote. A six-carton order may cost more to ship per mug than a larger order.",
  },
  "south-africa": {
    country: "South Africa", port: "Durban", region: "south-africa-wholesale-crockery",
    title: "23.5 cm white dinner plates", slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    quantity: 1000, unit: "piece", band: "1,000–4,999 pieces",
    note: "For catering or event hire, a single diameter makes replacements easier. Check the rim profile, stack height and carton protection. Compare Durban and Cape Town with inland delivery to your venue.",
    request: "Please quote matching 23.5 cm white plates to Durban. Include pieces per carton, stack height, packing photos and a separate Cape Town option if available.",
    question: "Should I buy by the ton or by the piece for South African catering orders?",
    answer: "Choose a fixed-size plate when every place setting must match. For discount resale, compare assorted lots by the number of usable pieces after freight and breakage. Request a separate quote for Durban or Cape Town.",
  },
} as const;

type Market = keyof typeof routes;
export const east = ["kenya", "tanzania"] as const;
export const west = ["nigeria", "ghana"] as const;
export const south = ["south-africa"] as const;

export function marketFaqs(markets: readonly Market[]) {
  return markets.map(key => ({ q: routes[key].question, a: routes[key].answer }));
}

export function PortLinks() {
  return <nav className={styles.ports} aria-label="Quote examples by destination">
    <strong>Choose your delivery port</strong>
    {[...east, ...west, ...south].map(key => {
      const { region, port, country } = routes[key];
      return <a key={key} href={`/africa/${region}/#${key}`}>{country} · {port} <span aria-hidden="true">↗</span></a>;
    })}
  </nav>;
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export function CountryExamples({ markets }: { markets: readonly Market[] }) {
  return <section className={styles.wrap} aria-label="Country order examples">
    <div className={styles.examples}>
      {markets.map(key => {
        const item = routes[key];
        const { region, country, port, slug, quantity, unit, band } = item;
        const product = getEsProduct(slug);
        const tier = product.tiers?.find(t => t.quantity === band);
        const price = Number(tier?.price.replace("$", ""));
        if (!tier || !Number.isFinite(price)) throw new Error("Check the current price tier for " + product.code);
        const amount = quantity.toLocaleString("en-US") + " " + unit + (quantity === 1 ? "" : "s");
        const productUrl = "/products/" + slug + "/";
        const params = new URLSearchParams({
          product: product.code + " · " + item.title, productUrl, quantity: amount,
          source: "/africa/" + region + "/", country, destination: port, message: item.request,
        });
        return <article key={key} id={key} className={styles.example}>
          <header><p>China to {country}</p><h2>{port}</h2></header>
          <a href={productUrl} className={styles.product}>
            <Image src={product.image} alt={`${item.title} for ${country} (${port})`} width={80} height={80} loading="lazy" />
            <span><strong>{item.title}</strong><small>{product.code} · View lot ↗</small></span>
          </a>
          <div className={styles.math}><span>{amount} × {tier.price}</span><strong>{usd.format(quantity * price)}</strong></div>
          <small>Goods only · {band} price tier</small>
          <p>{item.note}</p>
          <a className={styles.action} data-port-quote={key} href={"/contact/?" + params.toString()} rel="nofollow">Edit {port} quote request <span aria-hidden="true">→</span></a>
        </article>;
      })}
    </div>
    <p className={styles.terms}>These examples exclude packing, freight, insurance, duties and local charges. Confirm stock and terms before ordering. You can edit all details before sending.</p>
  </section>;
}
