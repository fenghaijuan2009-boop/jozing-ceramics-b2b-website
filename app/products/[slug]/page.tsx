import { ProductVideoButton } from "../product-video-button";
import type { Metadata } from "next";
import { ListingUpdate } from "../../listing-update";
import { OrderExample } from "../order-example";
import { ProductBuyingNotes } from "../../product-buying-notes";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allProducts, oemProductCodes } from "../../page";
import { oemBakewareCodes } from "../../product-classification";
import { productSlug } from "../../product-utils";
import { buyingSummaries, productSeoDescriptions, productSeoTitles, productSeoTitlesBySlug } from "../../product-seo";
import { stockCategories } from "../../stock-categories";
import { SiteFooter, SiteHeader } from "../../site-shell";
import { offerQuantity, unitPrice } from "../../offer-quantity";
import { ProductGallery } from "../product-gallery";
import { productVideos } from "../product-videos";
import { QuoteAddButton } from "../../quote-list";
import "./product-actions.css";

const origin = "https://www.jozing.com";

export function generateStaticParams() {
  return allProducts.map((product) => ({ slug: productSlug(product.name) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = allProducts.find((item) => productSlug(item.name) === slug);
  if (!product) return {};
  const title = productSeoTitles[product.code] ?? productSeoTitlesBySlug[slug] ?? `${product.name} | JOZING`;
  const description = productSeoDescriptions[product.code] ?? `${product.type}. ${product.pack}; MOQ ${product.stock}. Request current availability, packing details and a wholesale quotation from JOZING.`;
  const url = `${origin}/products/${slug}/`;
  const images = (product.gallery?.length ? product.gallery : [product.image]).map(image => ({ url: `${origin}${image}`, alt: product.name }));
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images },
    twitter: { card: "summary_large_image", title, description, images: [images[0]] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = allProducts.find((item) => productSlug(item.name) === slug);
  if (!product) notFound();
  const isOem = oemProductCodes.includes(product.code);
  const categoryName = isOem ? "OEM/ODM" : "Ready Stock";
  const categoryUrl = isOem ? "/oem-odm/" : "/stock/";
  const productCategories = isOem ? [] : stockCategories.filter(category => category.codes.includes(product.code));
  const url = `${origin}/products/${slug}/`;
  const images = product.gallery?.length ? product.gallery : [product.image];
  const video = productVideos[product.code];
  const videoSchema = video && {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${url}#video`,
    about: { "@id": `${url}#product` },
    name: video.title,
    thumbnailUrl: `${origin}${images[0]}`,
    uploadDate: video.uploadDate,
    duration: video.duration,
    ...(video.src ? { contentUrl: `${origin}${video.src}`, url, description: buyingSummaries[product.code] ?? product.type } : {
      embedUrl: `https://www.youtube-nocookie.com/embed/${video.youtubeId}`,
      url: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    }),
  };
  const breadcrumbName = product.code === "JZ-A1601694009977" ? "White Hotel Dinnerware by the Ton" : undefined;
  const inquiryUrl = `/contact/?product=${encodeURIComponent(`${product.code} - ${product.name}`)}&productUrl=${encodeURIComponent(url)}${isOem ? "&purchaseType=OEM%20%2F%20ODM" : ""}`;
  const whatsappUrl = `https://wa.me/8617825907898?text=${encodeURIComponent(`Hello JOZING, please quote ${product.code} - ${product.name}.\nProduct: ${url}\nPlease confirm availability, MOQ and packing.`)}`;
  const offers = product.tiers?.flatMap<Record<string, unknown>>(tier => {
    const price = tier.price.replace(/[$,]/g, "");
    const terms = {
      priceCurrency: "USD", url,
      seller: { "@id": `${origin}/#organization` },
      description: `${product.priceLabel ?? product.pack}. Order tier: ${tier.quantity}. Availability and final commercial terms require confirmation.`,
    };
    // A size range is not a single orderable price. Keep its endpoints separate.
    const range = price.match(/^(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)$/);
    if (range) return [{ ...terms, "@type": "AggregateOffer", lowPrice: range[1], highPrice: range[2] }];
    if (!/^\d+(?:\.\d+)?$/.test(price)) return [];
    return [{
      ...terms, "@type": "Offer", price,
      eligibleQuantity: offerQuantity(tier.quantity),
      priceSpecification: unitPrice(product.priceLabel ?? product.pack, price),
      businessFunction: "http://purl.org/goodrelations/v1#Sell",
      eligibleCustomerType: "http://purl.org/goodrelations/v1#Business",
      availability: isOem ? "https://schema.org/PreOrder" : "https://schema.org/LimitedAvailability",
      itemCondition: "https://schema.org/NewCondition",
    }];
  }) ?? [];
  const buyingSummary = buyingSummaries[product.code];
  const productSchema = { "@context": "https://schema.org", "@type": "Product", "@id": `${url}#product`, name: product.name, sku: product.code.startsWith("STOCK · ") ? undefined : product.code, url, image: images.map((image) => `${origin}${image}`), description: buyingSummary ?? `${product.type}. ${product.pack}. Starting MOQ: ${product.stock}.`, additionalProperty: [{ "@type": "PropertyValue", name: "Product reference", value: product.code }, { "@type": "PropertyValue", name: "Starting MOQ", value: product.stock }, { "@type": "PropertyValue", name: "Pricing basis", value: product.priceLabel ?? product.pack }], category: "Ceramic Tableware", material: product.material, color: product.colors, size: product.size ?? product.capacity, brand: { "@type": "Brand", name: "JOZING" }, offers: offers.length ? offers : undefined };
  const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` }, { "@type": "ListItem", position: 2, name: categoryName, item: `${origin}${categoryUrl}` }, { "@type": "ListItem", position: 3, name: breadcrumbName ?? product.name, item: url }] };
  // Separate offers from one source are not alternative products.
  const family = (code: string) => code.replace(/-MIX$/, "");
  const relatedProducts = allProducts
    .filter(item => family(item.code) !== family(product.code) && oemProductCodes.includes(item.code) === isOem)
    .map(item => ({
      product: item,
      relevance: productCategories.reduce((score, category) => {
        if (!category.codes.includes(item.code) || ["stock-best-sale", "ungrouped"].includes(category.slug)) return score;
        return score + (category.slug === "hot-sale-by-ton-carton" ? 1 : 2);
      }, 0),
    }))
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, 3)
    .map(item => item.product);

  return <main><SiteHeader />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    {videoSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />}
    <section className="product-detail shell" data-product-code={product.code} data-product-name={product.name} data-product-category={categoryName}>
      <div className="product-detail-media">
        <ProductGallery key={product.code} images={images} productName={product.name} videoId={video?.youtubeId} videoSrc={video?.src} startMuted={video?.startMuted} />
      </div>
      <div className="product-detail-copy">
        <nav className="breadcrumbs"><Link href="/">Home</Link><span>/</span><a href={categoryUrl}>{categoryName}</a><span>/</span><b>{breadcrumbName ?? product.code}</b></nav>
          <p className="eyebrow">{isOem ? "OEM / ODM" : "READY STOCK"} · {product.code}</p><h1>{product.name}</h1>
          {product.tiers ? <div className="detail-prices" data-price-layout={product.priceLayout}><h2>{product.priceLabel ?? "Tier pricing"}</h2>{product.tiers.map((tier) => <div key={tier.quantity}><strong>{tier.price}</strong><span>{tier.quantity}</span></div>)}</div> : null}
        <div className="product-quote-actions">
          <a className="btn primary" href={inquiryUrl} rel="nofollow">Request a quote</a>
          <a
            className="btn product-wa"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat on WhatsApp about ${product.name} (opens in a new tab)`}
          >
            <span className="product-wa-logo" aria-hidden="true" />
            <span><span className="product-wa-prefix">Chat on </span>WhatsApp</span>
            <svg className="product-wa-arrow" aria-hidden="true" viewBox="0 0 16 16" fill="none">
              <path d="M3.5 12.5l9-9m-8 0h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <QuoteAddButton
            variant="detail"
            item={{
              code: product.code,
              name: product.name,
              slug,
              price: product.tiers?.[0] ? `${product.tiers[0].price} (${product.tiers[0].quantity})` : undefined,
              moq: product.stock,
            }}
          />
        </div>
        {buyingSummary ? <p className="product-intro">{buyingSummary}</p> :
          <p className="product-intro">{product.type.trim().replace(/\.$/, "")}. {isOem ? "Discuss customization, order quantity, sampling, packaging and production lead time with our team." : "Availability changes quickly; confirm current quantity, condition, packing and loading plan before ordering."}</p>}
        {buyingSummary && <OrderExample product={product} />}
        {buyingSummary && <small className="product-revision"><ListingUpdate url={url} name={product.name} product /></small>}
        {product.description ? <p className="product-description">{product.description}</p> : null}
        <dl className="spec-list">
          {!product.specificationsOnly ? <>
          <div><dt>Product code</dt><dd>{product.code}</dd></div><div><dt>Material</dt><dd>{product.material ?? "Porcelain / ceramic, confirmed by lot"}</dd></div>
          {product.size ? <div><dt>Size</dt><dd>{product.size}</dd></div> : null}{product.capacity ? <div><dt>Capacity</dt><dd>{product.capacity}</dd></div> : null}{product.colors ? <div><dt>Color options</dt><dd>{product.colors}</dd></div> : null}
          <div><dt>Starting MOQ</dt><dd>{product.stock}</dd></div>{product.cartonQty ? <div><dt>Carton quantity</dt><dd>{product.cartonQty}</dd></div> : null}{product.availableStock ? <div><dt>Ready stock</dt><dd>{product.availableStock}</dd></div> : null}
          {product.leadTime ? <div><dt>Lead time</dt><dd>{product.leadTime}</dd></div> : null}{product.loadingPort ? <div><dt>Loading port</dt><dd>{product.loadingPort}</dd></div> : null}
          <div><dt>Microwave safe</dt><dd>{product.microwaveSafe === true ? "Yes" : product.microwaveSafe === false ? "No" : "Confirm by item"}</dd></div><div><dt>Dishwasher safe</dt><dd>{product.dishwasherSafe === true ? "Yes" : product.dishwasherSafe === false ? "No" : "Confirm by item"}</dd></div><div><dt>OEM / ODM</dt><dd>{(isOem || product.oemOdm) ? "Supported" : "Subject to order quantity"}</dd></div>
          {product.certifications ? <div><dt>Compliance</dt><dd>{product.certifications}</dd></div> : null}{product.packagingOptions ? <div><dt>Packaging</dt><dd>{product.packagingOptions}</dd></div> : null}
          </> : null}
          {product.specifications?.filter(spec => !/^alibaba product id$/i.test(spec.label)).map(spec => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
        </dl>
        {oemBakewareCodes.includes(product.code) && <nav className="stock-buying-nav" aria-label="OEM bakeware category"><Link href="/oem-odm/bakeware/">OEM/ODM Ceramic Baking Dishes &amp; Pans →</Link></nav>}
        {!isOem && <nav className="stock-buying-nav" aria-label="Related ready-stock categories and comparison">
          {productCategories.filter(category => !["stock-best-sale", "ungrouped"].includes(category.slug)).map(category => <Link key={category.slug} href={`/stock/${category.slug}/`}>{category.name}</Link>)}
          <Link href="/stock/catalog/">Compare stock & packing →</Link>
          {/ton/i.test(product.priceLabel ?? product.pack) && <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">How to calculate cost per piece →</Link>}
        </nav>}
          <a className="btn primary" href={inquiryUrl} rel="nofollow">{isOem ? "Discuss customization & request quote" : "Confirm stock & request quote"}</a>
      </div>
    </section>
    {product.detailSections?.map(section => <section className="product-description-section shell" key={section.title}>
      <h2>{section.title}</h2>
      <div className="product-description-images">{section.images.map(image => <a href={image.src} target="_blank" rel="noopener noreferrer" key={image.src} aria-label={`Open image: ${image.alt}`}><img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" /></a>)}</div>
    </section>)}
    <ProductBuyingNotes code={product.code} />
    <section className="related-products shell" aria-labelledby="related-products-title">
      <div className="related-products-head"><div><p className="eyebrow">KEEP EXPLORING</p><h2 id="related-products-title">More {categoryName.toLowerCase()} products</h2></div><Link href={categoryUrl}>View all {categoryName} →</Link></div>
      <div className="related-products-grid">{relatedProducts.map((item) => <article key={item.code}>
        <div className="related-product-media">
          <Link className="related-products-image" href={`/products/${productSlug(item.name)}/`}><Image src={item.image} alt={item.name} width={600} height={600} sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw" /></Link>
          <ProductVideoButton code={item.code} name={item.name} href={`/products/${productSlug(item.name)}/`} />
        </div>
        <div><small>{item.code}</small><h3><Link href={`/products/${productSlug(item.name)}/`}>{item.name}</Link></h3></div>
      </article>)}</div>
    </section>
    <section className="product-evidence"><div className="shell"><h2>Information buyers should confirm</h2><div className="evidence-grid"><article><b>01</b><h3>{isOem ? "Custom design" : "Current lot"}</h3><p>{isOem ? "Confirm shape, decoration, logo, sample requirements and production lead time." : "Ask for dated photos, available quantity and the exact assortment included."}</p></article><article><b>02</b><h3>Packing list</h3><p>Confirm pieces per carton, carton dimensions, gross weight and CBM.</p></article><article><b>03</b><h3>Quality standard</h3><p>Agree inspection criteria, acceptable variation and compliance documents for your market.</p></article></div></div></section>
    <section className="page-cta"><div className="shell"><p className="eyebrow">BUY WITH CURRENT INFORMATION</p><h2>{isOem ? "Discuss your custom collection and production plan." : "Request the latest packing list and availability."}</h2><div><a className="btn primary" href={inquiryUrl} rel="nofollow">Contact JOZING</a><Link className="btn text" href="/knowledge-base/">Read buyer guides →</Link></div></div></section>
    <SiteFooter />
  </main>;
}


