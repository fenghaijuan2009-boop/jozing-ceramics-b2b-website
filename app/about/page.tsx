import { company, companyHistory, companyFacility } from "../../lib/company";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SiteFooter, SiteHeader } from "../site-shell";

const origin = "https://www.jozing.com";
const url = `${origin}/about/`;

export const metadata: Metadata = {
  title: "About JOZING | Ceramic Tableware Supplier & Company Facts",
  description: companyHistory,
  alternates: { canonical: url },
};

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${url}#page`,
  url,
  name: "About JOZING Ceramics (Xiamen Jozing Industrial Co., Ltd.)",
  description: `${companyHistory} ${companyFacility}`,
  mainEntity: { "@id": `${origin}/#organization` },
  breadcrumb: { "@id": `${url}#breadcrumb` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${url}#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
    { "@type": "ListItem", position: 2, name: "About JOZING", item: url },
  ],
};

export default function AboutPage() { return <main><SiteHeader />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
  <PageHero eyebrow="ABOUT JOZING · COMPANY FACTS" title="Flexible supply, grounded in ceramics." intro="Xiamen Jozing Industrial Co., Ltd. supports global importers, wholesalers and brands through two practical sourcing paths: value-driven ready stock and custom OEM/ODM ceramic tableware sourcing." />
  <section className="story shell"><div className="story-copy"><p className="eyebrow">CHAOZHOU · GUANGDONG · CHINA</p><h2>Built around the way B2B buyers actually source.</h2><p>{companyHistory}</p><p>{companyFacility}</p><p>Availability, packing, inspection requirements and commercial terms are confirmed for each lot or OEM/ODM project before quotation.</p><p><strong>Company:</strong> {company.legalName}<br/><strong>Email:</strong> {company.email}<br/><strong>WhatsApp:</strong> {company.whatsapp}<br/><strong>Facility:</strong> {company.address}</p></div><figure className="story-photo"><img src="/factory/01-real-jozing-warehouse.webp" alt="JOZING ceramic tableware warehouse in Chaozhou"/><figcaption>JOZING warehouse · Real site photo</figcaption></figure></section>
  <section className="page-band"><div className="shell fact-row"><div><strong>{company.registrationYear}</strong><span>Company registration</span></div><div><strong>Since {company.ceramicExperienceSince}</strong><span>Ceramic experience</span></div><div><strong>{company.facilityArea}</strong><span>Facility & warehouse</span></div></div></section>
  <section className="dual-path shell"><article><span>01</span><p className="eyebrow">READY STOCK</p><h2>Buy what is available.</h2><p>Clearance and inventory ceramic tableware can be discussed by carton, pallet, ton or container. Ask for the current list, packing details, available quantity and loading plan.</p><Link href="/contact/">Request current stock →</Link></article><article><span>02</span><p className="eyebrow">OEM / ODM</p><h2>Build what your market needs.</h2><p>Share a reference image, shape, glaze, decoration, logo or packaging brief. We coordinate development and sampling through production and export packing.</p><Link href="/contact/">Discuss a custom project →</Link></article></section>
  <section className="values"><div className="shell"><p className="eyebrow">HOW WE WORK</p><h2>Clear information before commitment.</h2><div className="value-grid"><article><b>01</b><h3>Confirm the requirement</h3><p>Product, quantity, market, target price, packing and destination.</p></article><article><b>02</b><h3>Match the supply path</h3><p>Current stock opportunity, mixed loading or an OEM/ODM project.</p></article><article><b>03</b><h3>Prepare the offer</h3><p>Specifications, terms and availability confirmed for the inquiry.</p></article><article><b>04</b><h3>Coordinate delivery</h3><p>Production or stock preparation, inspection support, packing and shipment planning.</p></article></div></div></section>
  <section className="page-cta"><div className="shell"><p className="eyebrow">START A CONVERSATION</p><h2>Tell us what you are sourcing.</h2><div><Link className="btn primary" href="/contact/">Contact JOZING</Link><Link className="btn text" href="/supplier-profile/">Verify supplier facts →</Link><Link className="btn text" href="/faq/">Read buyer FAQ →</Link></div></div></section><SiteFooter /></main>; }
