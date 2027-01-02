import Image from "next/image";
import Link from "next/link";
import { company } from "../../lib/company";
import { InquiryForm } from "../inquiry-form";
import { allProducts, type StockLot } from "../page";
import { productSlug } from "../product-utils";
import styles from "./es-landing.module.css";

export const esNavPages = [
  { href: "/es/vajilla-por-mayor/", label: "Vajilla por mayor" },
  { href: "/es/tazas-por-mayor/", label: "Tazas por mayor" },
  { href: "/es/vajilla-por-tonelada/", label: "Lotes por tonelada" },
  { href: "/es/vajilla-de-porcelana-por-mayor/", label: "Porcelana" },
  { href: "/es/vajilla-hosteleria-espana/", label: "España (Hostelería)" },
  { href: "/es/vajillas-por-mayor-chile/", label: "Chile (TLC 0%)" },
  { href: "/es/vajillas-por-mayor-peru/", label: "Perú (TLC 0%)" },
  { href: "/es/mugs-vajillas-por-mayor-colombia/", label: "Colombia" },
  { href: "/es/vajillas-por-mayor-ecuador/", label: "Ecuador" },
  { href: "/es/vajillas-mayoreo-mexico/", label: "México (Mayoreo)" },
  { href: "/es/importar-vajilla-de-china-a-bolivia/", label: "Bolivia" },
  { href: "/es/venezuela/", label: "Venezuela" },
] as const;

export function getEsProduct(slug: string): StockLot {
  const found = allProducts.find((item) => productSlug(item.name) === slug);
  if (!found) {
    throw new Error(`[ES SEO] Product slug not found in allProducts: ${slug}`);
  }
  return found;
}

export function buildRowWhatsAppUrl(code: string, pagePath: string): string {
  const message = `Hola JOZING, quiero cotizar el código ${code} (página jozing.com${pagePath}). País: ___ / Ciudad o puerto: ___ / Cantidad: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(message)}`;
}

export function SpanishHeader({ currentPath }: { currentPath: string }) {
  return (
    <>
      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>China → Mayoristas e Importadores · Almacén de 6.000 m² en Chaozhou</span>
          <span>
            <a href={`mailto:${company.email}`}>{company.email}</a> ·{" "}
            <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp {company.whatsapp}
            </a>
          </span>
        </div>
      </div>
      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics inicio">
            JOZING
            <span>CERAMICS · B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Páginas en español">
            {esNavPages.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={currentPath === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a href="#cotizar" className={styles.navCta}>
            Cotizar ↗
          </a>
        </div>
      </header>
    </>
  );
}

export type EsProductRow = {
  slug: string;
  label: string;
  cells: string[];
};

export function SpanishPriceTable({
  headers,
  rows,
  pagePath,
  ariaLabel,
}: {
  headers: string[];
  rows: EsProductRow[];
  pagePath: string;
  ariaLabel: string;
}) {
  return (
    <div className={styles.tableWrap} role="region" aria-label={ariaLabel} tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr>
            {headers.map((header) => (
              <th scope="col" key={header}>
                {header}
              </th>
            ))}
            <th scope="col">Cotización</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const product = getEsProduct(row.slug);
            return (
              <tr key={`${row.slug}-${idx}`}>
                <td>
                  <div className={styles.productCell}>
                    <Image
                      src={product.image}
                      alt={row.label}
                      width={52}
                      height={52}
                      className={styles.productThumb}
                      loading="lazy"
                    />
                    <div className={styles.productMeta}>
                      <Link href={`/products/${row.slug}/`}>{row.label}</Link>
                      <small>Código: {product.code}</small>
                    </div>
                  </div>
                </td>
                {row.cells.map((cell, cellIndex) => (
                  <td key={cellIndex}>{cell}</td>
                ))}
                <td>
                  <a
                    href={buildRowWhatsAppUrl(product.code, pagePath)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.rowWa}
                  >
                    WhatsApp ↗
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export type EsFeaturedCard = {
  slug: string;
  title: string;
  note: string;
};

export function SpanishFeaturedCards({
  items,
  pagePath,
}: {
  items: EsFeaturedCard[];
  pagePath: string;
}) {
  return (
    <div className={styles.cardsGrid}>
      {items.map((item) => {
        const product = getEsProduct(item.slug);
        return (
          <article key={item.slug} className={styles.card}>
            <Image src={product.image} alt={item.title} width={520} height={440} loading="lazy" />
            <div className={styles.cardBody}>
              <span className={styles.cardCode}>{product.code}</span>
              <h3>{item.title}</h3>
              <p>{item.note}</p>
              <div className={styles.cardActions}>
                <Link href={`/products/${item.slug}/`}>Ver ficha →</Link>
                <a
                  href={buildRowWhatsAppUrl(product.code, pagePath)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.cardWa}
                >
                  Cotizar por WhatsApp ↗
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export type EsRelatedLink = {
  href: string;
  label: string;
  external?: boolean;
};

export function SpanishRelatedLinks({
  title = "Enlaces relacionados",
  links,
}: {
  title?: string;
  links: EsRelatedLink[];
}) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      <div className={styles.relatedGrid}>
        {links.map((item) =>
          item.external || item.href.endsWith(".pdf") ? (
            <a key={item.href} href={item.href} className={styles.relatedCard}>
              <span>{item.label}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <Link key={item.href} href={item.href} className={styles.relatedCard}>
              <span>{item.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          )
        )}
      </div>
    </section>
  );
}

export type EsFaqItem = {
  q: string;
  a: string;
};

export function SpanishStructuredData({
  pagePath,
  pageName,
  faqs,
  productSlugs,
}: {
  pagePath: string;
  pageName: string;
  faqs: EsFaqItem[];
  productSlugs: string[];
}) {
  const uniqueSlugs = Array.from(new Set(productSlugs));
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
      { "@type": "ListItem", position: 2, name: "Español", item: "https://www.jozing.com/es/vajilla-por-mayor/" },
      ...(pagePath !== "/es/vajilla-por-mayor/"
        ? [{ "@type": "ListItem", position: 3, name: pageName, item: `https://www.jozing.com${pagePath}` }]
        : []),
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: pageName,
    inLanguage: "es",
    numberOfItems: uniqueSlugs.length,
    itemListElement: uniqueSlugs.map((slug, index) => {
      const product = getEsProduct(slug);
      return {
        "@type": "ListItem",
        position: index + 1,
        name: product.name,
        sku: product.code,
        url: `https://www.jozing.com/products/${slug}/`,
      };
    }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}

export function SpanishFaqSection({ faqs }: { faqs: EsFaqItem[] }) {
  return (
    <section className={styles.section} aria-labelledby="preguntas-frecuentes">
      <h2 id="preguntas-frecuentes">Preguntas frecuentes</h2>
      <div className={styles.faqList}>
        {faqs.map((item) => (
          <article key={item.q} className={styles.faqItem}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SpanishQuoteSection({
  heading,
  intro,
  whatsappHref,
  whatsappLabel,
  checklist,
  initialProduct,
  showInstagram = false,
}: {
  heading: string;
  intro: string;
  whatsappHref: string;
  whatsappLabel: string;
  checklist: string[];
  initialProduct: string;
  showInstagram?: boolean;
}) {
  return (
    <section id="cotizar" className={styles.quoteSection}>
      <div className={styles.quoteGrid}>
        <div>
          <p className={styles.eyebrow}>COTIZACIÓN B2B DIRECTA DESDE CHINA</p>
          <h2>{heading}</h2>
          <p>{intro}</p>
          <p style={{ margin: "18px 0" }}>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              {whatsappLabel} ↗
            </a>
          </p>
          <div className={styles.quoteContacts}>
            <p>
              <strong>WhatsApp directo:</strong>{" "}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                {company.whatsapp}
              </a>
            </p>
            <p>
              <strong>Correo B2B:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
            {showInstagram && (
              <p>
                <strong>Instagram:</strong>{" "}
                <a
                  href="https://www.instagram.com/jozingstockceramic"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @jozingstockceramic (fotos reales del almacén) ↗
                </a>
              </p>
            )}
          </div>
          <p>
            <strong>Datos recomendados para cotizar más rápido:</strong>
          </p>
          <ul>
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Las condiciones comerciales, el Incoterm y los medios de pago se confirman en la cotización formal.
          </p>
        </div>
        <InquiryForm locale="es" initialProduct={initialProduct} compact />
      </div>
    </section>
  );
}

export function SpanishFooter({
  englishHref = "/stock/",
  englishLabel = "Catálogo completo en inglés",
  whatsappHref,
}: {
  englishHref?: string;
  englishLabel?: string;
  whatsappHref: string;
}) {
  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>
              Almacén e instalaciones de {company.facilityArea}: {company.address}
            </p>
          </div>
          <nav className={styles.footerLinks} aria-label="Navegación pie de página">
            {esNavPages.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href={englishHref} lang="en">
              {englishLabel}
            </Link>
            <Link href="/factory/test-reports/">Informes SGS y ZTS</Link>
            <Link href="/inquiry-privacy/">Privacidad</Link>
          </nav>
        </div>
      </footer>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.waFloat}
        aria-label="Cotizar con JOZING por WhatsApp"
      >
        <b>WA</b>
        <span>WhatsApp B2B</span>
      </a>
    </>
  );
}
