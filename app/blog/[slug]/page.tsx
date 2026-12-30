import { BuyerEstimate } from "../../buyer-estimate";
import { SafetyQuoteBox } from "../safety-quote-box";
import { Fragment } from "react";
import { SourcingCallout, sourcingCalloutSlugs, sourcingCalloutUpdated } from "../sourcing-callout";
import { BuyerNextStep, buyerNextStepSlugs } from "../buyer-next-step";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "../../site-shell";
import { blogPosts } from "../../../lib/blog-posts";
import Link from "next/link";
import { allProducts } from "../../page";
import { productSlug } from "../../product-utils";
import { blogProductCodes, blogProductLinksUpdated } from "../product-links";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  const searchCopy: Record<string, { title: string; description: string }> = {
    "how-many-plates-does-a-restaurant-need": { title: "How Many Plates Does a Restaurant Need? Formula & Size Chart", description: "Use our free restaurant plate calculator and size chart (6–13 in) to estimate dinner, salad and dessert plate counts by seatings, wash cycle and 10% spares." },
    "restaurant-dinnerware-breakage": { title: "Restaurant Plate Breakage: Cost Calculator & Fix | JOZING", description: "Estimate annual restaurant plate breakage costs with our free calculator, track chips per 1,000 covers across dish racks and storage, and plan spare orders." },
    "is-ceramic-dinnerware-from-china-safe": { title: "Is Ceramic Dinnerware from China Safe? Lead & FDA Checklist", description: "Worried about lead in Chinese ceramic dinnerware? Learn how glazes, FDA/LFGB/Prop 65 migration lab tests and sample-specific SGS reports verify food safety." },
    "ceramic-mug-wholesale-guide": { title: "Ceramic Mug Wholesale: Prices, MOQ & Factory Guide | JOZING", description: "Compare wholesale ceramic mug pricing by piece ($0.21–$0.24 for 12 oz stock), carton and ton, plus custom logo MOQs, packing checks and Chaozhou factory tips." },
    "how-to-import-ceramic-tableware-from-china": { title: "How to Import Ceramic Tableware from China (2026 B2B Guide)", description: "Step-by-step guide to importing ceramic tableware from China: compare ready-stock vs OEM, carton vs ton pricing, MOQ, container packing, QC and FOB/CIF terms." },
    "ceramic-vs-porcelain-vs-bone-china": { title: "Stoneware vs Porcelain vs Bone China Guide | JOZING", description: "Compare stoneware vs porcelain, bone china and ceramic mugs by firing temperature, durability, weight and wholesale cost for hospitality and retail." },
    "what-is-crockery-b2b-wholesale-guide": { title: "What Is Crockery? Wholesale & Catering Guide | JOZING", description: "Understand crockery vs dinnerware vs tableware, commercial materials, and how UK, US and international buyers source wholesale and catering crockery from China." },
    "what-is-reactive-glaze-dinnerware-wholesale": { title: "What Is Reactive Glaze Dinnerware? B2B Guide | JOZING", description: "Learn how kiln-change reactive glaze dinnerware and mugs are made, how to set shade tolerances and verify food safety when sourcing wholesale or OEM ceramics." },
    "vitrified-porcelain-vs-stoneware-hospitality-tableware": { title: "What Is Vitrified Porcelain? vs Stoneware for Restaurants", description: "Compare vitrified white porcelain (<0.5% water absorption) vs stoneware for hotels and restaurants: rim chip resistance, deep plate sizes and SGS lab checks." },
    "wholesale-dinnerware-pricing": { title: "Wholesale Dinnerware Pricing: Carton, Ton & FCL | JOZING", description: "How wholesale dinnerware pricing works by piece, carton, pallet, metric ton and 20GP/40HQ container when importing ceramic tableware from China." },
    "cafe-coffee-shop-mugs-wholesale": { title: "Cafe & Coffee Shop Mugs: Wholesale Buying Guide | JOZING", description: "Wholesale buying guide for cafe and coffee shop ceramic mugs: capacities, heat retention, stackability, carton packing and custom logo MOQ from China." },
    "oem-ceramic-tableware-moq-lead-time": { title: "OEM Ceramic Tableware: MOQ, Sampling & Lead Time | JOZING", description: "Understand OEM ceramic dinnerware MOQs, mold and decal sampling steps, production lead times and pre-shipment QC when sourcing custom tableware from China." },
    "restaurant-tableware-procurement": { title: "Restaurant Tableware Procurement Checklist | JOZING", description: "Practical bulk buying checklist for restaurant tableware: plate sizing, commercial durability, spare stock ratios, packing checks and China container sourcing." },
  };
  const search = searchCopy[slug];
  return {
    alternates: { canonical: `/blog/${post.slug}/` },
    title: search?.title ?? `${post.title} | JOZING Blog`,
    description: search?.description ?? post.description,
    openGraph: { title: post.title, description: post.description, type: "article", url: `https://www.jozing.com/blog/${post.slug}/` },
  };
}

const sectionStyle: React.CSSProperties = { margin: "0 0 1.5rem" };
const pStyle: React.CSSProperties = { margin: "0 0 0.9rem", color: "#374151", lineHeight: 1.75, fontSize: "1rem" };
const listStyle: React.CSSProperties = { margin: "0 0 1rem", paddingLeft: "1.4rem", color: "#374151", lineHeight: 1.7 };

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const relatedProducts = (blogProductCodes[slug] ?? []).flatMap(code => {
    const product = allProducts.find(item => item.code === code);
    return product ? [product] : [];
  });

  const hasSourcingCallout = sourcingCalloutSlugs.includes(slug);
  const paragraphOffsets = post.sections.map((_, index) => post.sections.slice(0, index).reduce((sum, section) => sum + section.paragraphs.length, 0));

  const calculator = slug === "how-many-plates-does-a-restaurant-need" ? "plates" : slug === "restaurant-dinnerware-breakage" ? "breakage" : null;
  const updated = calculator || slug === "is-ceramic-dinnerware-from-china-safe" ? "2026-12-30" : ["ceramic-mug-wholesale-guide", "how-to-import-ceramic-tableware-from-china", "vitrified-porcelain-vs-stoneware-hospitality-tableware"].includes(slug) ? "2026-12-28" : hasSourcingCallout ? sourcingCalloutUpdated : null;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    ...(updated ? { dateModified: updated } : buyerNextStepSlugs.includes(slug) ? { dateModified: "2026-09-24" } : relatedProducts.length ? { dateModified: blogProductLinksUpdated } : {}),
    author: { "@type": "Organization", name: "JOZING Industrial Co., Ltd." },
    publisher: { "@type": "Organization", name: "JOZING Ceramics", url: "https://www.jozing.com/" },
    mainEntityOfPage: `https://www.jozing.com/blog/${post.slug}/`,
  };
  const faqSchema = post.faq
    ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }
    : null;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.jozing.com/blog/" },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://www.jozing.com/blog/${post.slug}/` },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <SiteHeader />
      <article className="shell" style={{ maxWidth: "820px", paddingTop: "3rem", paddingBottom: "3rem" }}>
        <p style={{ fontSize: "0.8rem", color: "#9ca3af", letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 0.5rem" }}>{post.date}{updated ? ` · Updated ${updated}` : ""} · {post.readingTime} · JOZING Export Team</p>
        <h1 style={{ fontSize: "clamp(1.7rem, 4vw, 2.4rem)", lineHeight: 1.25, margin: "0 0 1rem" }}>{post.title}</h1>
        <p style={{ fontSize: "1.05rem", color: "#4b5563", lineHeight: 1.7, margin: "0 0 2rem" }}>{post.description}</p>
        {calculator && <BuyerEstimate key={calculator} kind={calculator} />}
        {slug === "is-ceramic-dinnerware-from-china-safe" && <SafetyQuoteBox />}
        {slug === "is-ceramic-dinnerware-from-china-safe" && <p><Link href="/guides/ceramic-tableware-compliance-coc-rohs-food-contact/">Check which food-contact documents apply to your order →</Link></p>}
        {post.sections.map((section, sectionIndex) => (
          <section key={section.h2} style={sectionStyle}>
            <h2 style={{ fontSize: "1.3rem", margin: "0 0 0.8rem" }}>{section.h2}</h2>
            {section.paragraphs.map((p, i) => (
              <Fragment key={i}><p style={pStyle}>{p}</p>{hasSourcingCallout && paragraphOffsets[sectionIndex] + i === 1 && <SourcingCallout slug={slug} placement="early" />}</Fragment>
            ))}
            {section.list && (
              <ul style={listStyle}>
                {section.list.map((li, i) => (
                  <li key={i}>{li}</li>
                ))}
              </ul>
            )}
            {section.table && (
              <div className="buying-table-scroll" role="region" aria-label={section.table.caption} tabIndex={0}>
                <table>
                  <caption>{section.table.caption}</caption>
                  <thead>
                    <tr>{section.table.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {row.map((cell, cellIndex) => cellIndex === 0 ? <th scope="row" key={cellIndex}>{cell}</th> : <td key={cellIndex}>{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
        <BuyerNextStep slug={slug} />
        {post.faq && (
          <section style={{ margin: "2rem 0", border: "1px solid #e5e7eb", borderRadius: "12px", padding: "1.5rem" }}>
            <h2 style={{ fontSize: "1.2rem", margin: "0 0 1rem" }}>Quick answers</h2>
            {post.faq.map((f) => (
              <div key={f.q} style={{ marginBottom: "1rem" }}>
                <h3 style={{ fontSize: "1rem", margin: "0 0 0.4rem" }}>{f.q}</h3>
                <p style={{ margin: 0, color: "#4b5563", lineHeight: 1.65 }}>{f.a}</p>
              </div>
            ))}
          </section>
        )}
        {relatedProducts.length > 0 && <section aria-labelledby="stock-options-title" style={{ margin: "2rem 0", padding: "1.5rem", background: "#edf3ef", borderRadius: "12px" }}>
          <h2 id="stock-options-title" style={{ fontSize: "1.3rem", margin: "0 0 0.8rem" }}>Ready-stock options for your sourcing shortlist</h2>
          <p style={pStyle}>Compare the selling unit, starting MOQ and product details. Confirm current availability and packing before ordering.</p>
          <ul style={{ ...listStyle, marginBottom: 0 }}>
            {relatedProducts.map(product => <li key={product.code} style={{ marginBottom: "1rem" }}>
              <Link href={`/products/${productSlug(product.name)}/`} style={{ fontWeight: 600, textDecoration: "underline" }}>{product.name}</Link>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.95rem" }}>{product.pack} · Starting MOQ: {product.stock}. View prices and details →</p>
            </li>)}
          </ul>
        </section>}
        {hasSourcingCallout ? <SourcingCallout slug={slug} placement="end" /> : <section className="page-cta" style={{ marginTop: "1rem" }}>
          <div className="shell">
            <p className="eyebrow">READY TO SOURCE?</p>
            <h2 style={{ fontSize: "1.4rem" }}>Talk to our team about your order.</h2>
            <div>
              <Link className="btn primary" href="/contact/">Request a quote</Link>
              <Link className="btn text" href="/stock/">Browse stock catalog →</Link>
            </div>
          </div>
        </section>}
      </article>
      <SiteFooter />
    </main>
  );
}

