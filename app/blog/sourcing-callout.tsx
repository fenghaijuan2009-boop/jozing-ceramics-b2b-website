import Link from "next/link";

const sourcingCopy: Record<string, { title: string; text: string }> = {
  "is-ceramic-dinnerware-from-china-safe": {
    title: "Need food-contact documents for your ceramic tableware order?",
    text: "Review JOZING's SGS and ZTS laboratory reports, then match the tested sample, glaze and decoration to your chosen plates or mugs. The reports cover the identified samples; they do not certify every product or current stock lot.",
  },
  "how-many-plates-does-a-restaurant-need": {
    title: "Turn your plate count into a purchasing shortlist",
    text: "Compare wholesale plate sizes and bulk ceramic mugs for your service. Send quantities by item, your washing cycle and spare-stock requirements for a product-specific quotation.",
  },
  "ceramic-vs-porcelain-vs-bone-china": {
    title: "Compare actual plates and mugs before choosing a material",
    text: "Shortlist shapes, capacities and selling units, then request samples and product-specific care and food-contact information. Confirm performance against your intended use before ordering.",
  },
  "restaurant-tableware-procurement": {
    title: "Build your restaurant tableware quotation",
    text: "Compare wholesale ceramic plates and bulk mugs, then send your quantities, destination and required delivery date. Ask for current stock photos, carton specifications and reorder availability.",
  },
  "restaurant-dinnerware-breakage": {
    title: "Choose replacement tableware against your service conditions",
    text: "Review plate rims, stacking and mug handles with actual samples. Share your current breakage issues and quantities so we can discuss suitable stock options and inspection criteria.",
  },
  "what-is-crockery-b2b-wholesale-guide": {
    title: "Source wholesale crockery and restaurant dinnerware direct from Chaozhou",
    text: "Compare ready-stock wholesale dinnerware sets, hotel white porcelain by the ton and bulk ceramic plates. Send your piece counts and discharge port for an itemized FOB or CIF quote.",
  },
  "what-is-reactive-glaze-dinnerware-wholesale": {
    title: "Develop custom reactive glaze dinnerware or mugs with JOZING",
    text: "Share your target reactive glaze colors, silhouettes and quantities. Review physical strike-off samples and shade-range tolerances before confirming bulk production.",
  },
  "vitrified-porcelain-vs-stoneware-hospitality-tableware": {
    title: "Compare white hotel porcelain, deep plates and lab reports",
    text: "Shortlist commercial porcelain plates, bowls and mugs, then check our downloadable SGS and ZTS food-contact reports against your selected SKU and destination market.",
  },
  "ceramic-mug-wholesale-guide": {
    title: "Compare live wholesale ceramic mug prices, MOQs and cartons",
    text: "Check ready-stock 300–350 ml textured mugs ($0.23/pc at 200+ pcs), 12 oz white mugs ($0.21–$0.24/pc) and 60-piece closeout cartons, or send artwork for custom OEM logo mugs.",
  },
  "how-to-import-ceramic-tableware-from-china": {
    title: "Request today's ready-stock list and export packing specs",
    text: "Compare ceramic plates, bowls, cups and mixed ton stocklots from our Chaozhou warehouse. Share your shortlisted codes, quantities and discharge port for a written FOB or CIF quote.",
  },
};

export const sourcingCalloutSlugs = Object.keys(sourcingCopy);
export const sourcingCalloutUpdated = "2026-12-27";

export function SourcingCallout({ slug, placement }: { slug: string; placement: "early" | "end" }) {
  const copy = sourcingCopy[slug];
  if (!copy) return null;
  const source = `/blog/${slug}/`;
  const message = `Hello JOZING, I am sourcing wholesale ceramic plates or bulk mugs. Please share current stock photos, prices, packing details and applicable test reports.\nArticle: https://www.jozing.com${source}`;
  return <aside className="blog-sourcing-callout" aria-labelledby={`sourcing-${placement}`} data-sourcing-callout={placement}>
    <p className="eyebrow">YOUR NEXT SOURCING STEP</p>
    <h2 id={`sourcing-${placement}`}>{copy.title}</h2>
    <p>{copy.text}</p>
    <nav aria-label={`Sourcing resources ${placement === "early" ? "within article" : "after article"}`}>
      <Link href="/stock/ceramic-plates/">Wholesale Ceramic Plates →</Link>
      <Link href="/stock/ceramic-mug-cup/">Bulk Ceramic Mugs →</Link>
      <Link href="/stock/ceramic-bowl/">Wholesale Ceramic Bowls →</Link>
      <Link href="/stock/ceramic-cup-saucers/">Tea Cups &amp; Saucers →</Link>
      <Link href="/factory/test-reports/">View reports &amp; sample scope →</Link>
      <Link href="/guides/chaozhou-ceramic-container-ton-benchmark-2026/">2026 Ton &amp; Container Guide →</Link>
      {["is-ceramic-dinnerware-from-china-safe", "how-to-import-ceramic-tableware-from-china", "what-is-crockery-b2b-wholesale-guide"].includes(slug) && (
        <Link href="/guides/importing-ceramic-tableware-to-africa-ports-compliance/">Africa Ports &amp; Inspection Guide →</Link>
      )}
    </nav>
    <div className="sourcing-actions">
      <a className="btn primary" href={`https://wa.me/8617825907898?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" data-inquiry-category="blog-sourcing">Ask on WhatsApp</a>
      <Link className="btn text" href={`/contact/?product=${encodeURIComponent(copy.title)}&source=${encodeURIComponent(source)}`} rel="nofollow">Send a buying brief →</Link>
    </div>
  </aside>;
}
