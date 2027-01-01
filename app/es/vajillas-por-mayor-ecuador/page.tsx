import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../es-components";
import styles from "../es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/es/vajillas-por-mayor-ecuador/";
const pageTitle = "Platos de Porcelana y Vajillas por Mayor Ecuador | JOZING";
const pageDescription =
  "Platos de porcelana, vajillas al por mayor, tazas en caja de 60 ($12,70 USD) y lotes por tonelada ($228/t) desde China a Guayaquil y Posorja en dólares USD.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20soy%20importador%20o%20mayorista%20en%20Ecuador%20(p%C3%A1gina%20es%2Fvajillas-por-mayor-ecuador).%20Puerto%2FCiudad%3A%20___%20%2F%20C%C3%B3digo%3A%20___%20%2F%20Cantidad%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "es-EC": pagePath,
      es: "/es/vajilla-por-mayor/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "es_EC",
    type: "website",
    images: [{ url: "/og.png", width: 1734, height: 907, alt: pageTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/og.png"],
  },
};

type Row = { slug: string; label: string; cells: string[] };

const plateRows: Row[] = [
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Platos blancos económicos lisos y divididos (16,5 y 20 cm)",
    cells: ["16,5 cm · 20 cm", "$0,17–$0,23 USD / ud.", "≥200 uds.", "Comedores, bazares y descuento"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Platos de porcelana blanca acanalada para restaurantes y hoteles",
    cells: ["20,6 cm · 25,9 cm", "$0,22 · $0,42 USD / ud.", "≥200 uds.", "Vajillas para restaurantes Ecuador"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Plato tendido blanco brillante 23,5 cm (9,3\")",
    cells: ["23,5 cm redondo", "$0,38 · $0,36 · $0,34 USD / ud.", "200–999 · 1.000–4.999 · ≥5.000", "Alta rotación en Guayaquil y Quito"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Plato tendido de porcelana 26,9 cm (10,6\", 5 diseños)",
    cells: ["26,9 cm", "$0,51 USD / ud.", "≥200 uds.", "Hoteles, eventos y catering"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Vajilla de porcelana azul nórdico 4 piezas en caja",
    cells: ["Juego de 4 piezas", "$2,32 USD / juego", "≥200 juegos", "Almacenes de hogar y promociones"],
  },
];

const mugTonRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Tazas de cerámica 12 oz surtidas en caja master (60 unidades)",
    cells: ["350–400 ml (60/caja)", "$16,10 · $14,60 · $13,40 · $12,70 / caja", "6–39 · 40–99 · 100–999 · ≥1.000 cajas", "Desde ~$0,21 USD/taza (Bahía / Quito)"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "Tazas bohemias de cerámica 450 ml en 5 diseños geométricos",
    cells: ["450 ml", "$0,45 · $0,42 · $0,39 USD / ud.", "200–999 · 1.000–4.899 · ≥4.900", "Tiendas de regalos y cafeterías"],
  },
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Vajillas baratas de remate: platos y bowls blancos por tonelada",
    cells: ["Surtido blanco económico", "$258 · $242 · $228 USD / ton", "1–9 · 10–27 · ≥28 ton", "Mayoristas y tiendas de todo barato"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Porcelana blanca de restaurante y hotel por tonelada",
    cells: ["Platos, bowls y fuentes", "$460 · $450 · $435 USD / ton", "1–27 · 28–99 · ≥100 ton", "Distribuidores hoteleros en Ecuador"],
  },
];

const faqs = [
  {
    q: "¿Cómo importar platos de porcelana y vajillas al por mayor desde China a Guayaquil o Posorja?",
    a: "Como Ecuador opera en dólares USD, puedes calcular tu margen directo sobre nuestras tarifas publicadas en USD sin riesgo cambiario. Envíanos los códigos SKU, volumen (desde 200 piezas, 6+ cajas de 60 tazas o toneladas) y tu puerto (Guayaquil, Posorja o Manta) para recibir fotos fechadas, packing list (CBM y peso neto/bruto) y cotización FOB o CIF.",
  },
  {
    q: "¿Qué requisitos de SENAE e INEN debe revisar el importador ecuatoriano antes de embarcar?",
    a: "Los precios publicados son de referencia en origen (sin flete marítimo, arancel SENAE, FODINFA, IVA ni gastos portuarios). Valida siempre con tu agente de aduanas en Guayaquil o Quito la subpartida arancelaria (6911.10 porcelana / 6912.00 cerámica) y los reglamentos técnicos INEN vigentes de contacto con alimentos y etiquetado para tu referencia antes de confirmar el embarque.",
  },
  {
    q: "¿Pueden entregar pedidos medianos en la bodega de mi consolidador en Guangzhou o Yiwu?",
    a: "Sí. Además de consolidar contenedores completos 20GP y 40HQ directo hacia Guayaquil o Posorja, podemos cotizar entrega local en China al consolidador LCL de tu confianza.",
  },
];

function buildRowWa(code: string) {
  const msg = `Hola JOZING, solicito cotización en USD para Ecuador del código ${code} (página jozing.com${pagePath}). Ciudad/Puerto: ___ / Cantidad: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function EcuadorVajillasMayorPage() {
  const plateItems = plateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const mugTonItems = mugTonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...plateItems, ...mugTonItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "es-EC",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "Vajilla por mayor", item: "https://www.jozing.com/es/vajilla-por-mayor/" },
          { "@type": "ListItem", position: 3, name: "Vajillas por Mayor Ecuador", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Platos de porcelana, tazas y vajillas baratas al por mayor para Ecuador — JOZING",
        numberOfItems: allItems.length,
        itemListElement: allItems.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${item.label} (${item.product.code})`,
          url: `https://www.jozing.com/products/${item.slug}/`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <main className={styles.page} lang="es-EC">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Bodega Chaozhou (China) → Guayaquil · Posorja · Manta · Quito · Cuenca · Cotización directa en USD</span>
          <span>
            <a href={`mailto:${company.email}`}>{company.email}</a> ·{" "}
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
              WhatsApp {company.whatsapp}
            </a>
          </span>
        </div>
      </div>

      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics inicio">
            JOZING
            <span>CERAMICS · ECUADOR USD</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Navegación mayoristas Ecuador">
            <Link href={pagePath} aria-current="page">
              Ecuador (USD)
            </Link>
            <Link href="/es/mugs-vajillas-por-mayor-colombia/">Colombia</Link>
            <Link href="/es/vajilla-por-mayor/">Vajilla LatAm</Link>
            <Link href="/es/tazas-por-mayor/">Tazas por mayor</Link>
            <Link href="/es/vajilla-por-tonelada/">Lotes por tonelada</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Cotizar en USD →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>ECUADOR · PLATOS DE PORCELANA, VAJILLAS AL POR MAYOR Y TAZAS EN USD</span>
          <h1>Platos de Porcelana y Vajillas al por Mayor desde China para Ecuador (Precios USD)</h1>
          <p>
            Importa directo en dólares USD desde nuestra bodega de 6.000 m² en Chaozhou hacia Guayaquil, Posorja, Quito
            y Cuenca: <strong>platos de porcelana blanca desde $0,17–$0,51 USD</strong> (MOQ 200 uds.),{" "}
            <strong>cajas de 60 tazas de cerámica desde $12,70 USD/caja (≥1.000 cajas)</strong>, mugs bohemios 450 ml y{" "}
            <strong>vajillas baratas por tonelada desde $228 USD/ton (≥28 t)</strong>. Ideal para importadores de La
            Bahía (Guayaquil), Quito, tiendas de hogar y proveedores de restaurantes.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Pedir fotos actuales y cotización USD por WhatsApp
            </a>
            <a href="#platos-ecuador" className={styles.secondaryButton}>
              Ver tarifas en dólares USD ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Descargar catálogo 2026 (PDF)
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>Desde $0,17 – $0,51 USD</strong>
              <span>Platos de porcelana y vajillas restaurantes</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde $12,70 USD / caja</strong>
              <span>60 tazas 12 oz surtidas (≥1.000 cajas)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde $228 USD / ton</strong>
              <span>Lotes de remate blancos (≥28 ton)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>FCL Guayaquil / Posorja</strong>
              <span>{company.legalName} (exp. 2003; reg. 2017)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={plateItems[2].product.image}
            alt="Platos de porcelana blanca y vajillas al por mayor desde China para Ecuador en dólares USD — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Facturación transparente en dólares USD:</strong> Fotos fechadas en Chaozhou, CBM y peso neto/bruto
            para calcular tu costo final puesto en Ecuador.
          </figcaption>
        </figure>
      </section>

      <section id="platos-ecuador" className={styles.section}>
        <h2>1. Platos de porcelana, vajillas para restaurantes y juegos en caja (MOQ 200 uds.)</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Producto y código SKU</th>
                <th scope="col">Medida / Formato</th>
                <th scope="col">Precio publicado (USD)</th>
                <th scope="col">MOQ / Escalas</th>
                <th scope="col">Uso en Ecuador</th>
                <th scope="col">Cotizar</th>
              </tr>
            </thead>
            <tbody>
              {plateItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image src={item.product.image} alt={item.label} width={52} height={52} className={styles.productThumb} loading="lazy" />
                      <div className={styles.productMeta}>
                        <Link href={`/products/${item.slug}/`}>{item.label}</Link>
                        <small>{item.product.code}</small>
                      </div>
                    </div>
                  </td>
                  <td>{item.cells[0]}</td>
                  <td className={styles.price}>{item.cells[1]}</td>
                  <td>{item.cells[2]}</td>
                  <td>{item.cells[3]}</td>
                  <td>
                    <a href={buildRowWa(item.product.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
                      Cotizar
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="tazas-ton-ecuador" className={styles.section}>
        <h2>2. Tazas al por mayor (caja de 60) y vajillas baratas por tonelada</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Producto / Lote SKU</th>
                <th scope="col">Empaque / Surtido</th>
                <th scope="col">Precio publicado (USD)</th>
                <th scope="col">MOQ / Escalas</th>
                <th scope="col">Canal en Ecuador</th>
                <th scope="col">Cotizar</th>
              </tr>
            </thead>
            <tbody>
              {mugTonItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image src={item.product.image} alt={item.label} width={52} height={52} className={styles.productThumb} loading="lazy" />
                      <div className={styles.productMeta}>
                        <Link href={`/products/${item.slug}/`}>{item.label}</Link>
                        <small>{item.product.code}</small>
                      </div>
                    </div>
                  </td>
                  <td>{item.cells[0]}</td>
                  <td className={styles.price}>{item.cells[1]}</td>
                  <td>{item.cells[2]}</td>
                  <td>{item.cells[3]}</td>
                  <td>
                    <a href={buildRowWa(item.product.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
                      Cotizar
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>Nota SENAE / INEN:</strong> Precios USD en origen (sin flete marítimo, aranceles SENAE, FODINFA ni
          IVA). Confirma subpartidas 6911.10 / 6912.00 y normas técnicas aplicables con tu agente aduanal en Ecuador.
        </p>
      </section>

      <section id="faq" className={styles.section}>
        <h2>3. Preguntas frecuentes para importadores en Ecuador</h2>
        <div className={styles.faqList}>
          {faqs.map((item) => (
            <article key={item.q} className={styles.faqItem}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="quote" className={styles.quoteSection}>
        <div className={styles.quoteGrid}>
          <div>
            <span className={styles.eyebrow}>COTIZACIÓN DIRECTA EN USD · CHAOZHOU → ECUADOR</span>
            <h2>Recibe fotos actuales de bodega y oferta FOB/CIF Guayaquil o Posorja</h2>
            <p>Envíanos tus códigos de platos o tazas, cantidad y ciudad/puerto en Ecuador.</p>
            <ul>
              <li>
                <strong>WhatsApp B2B:</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <strong>Correo:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <strong>Proveedor:</strong> {company.legalName} (experiencia cerámica desde 2003; registrada 2017)
              </li>
            </ul>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="es" initialProduct="Platos de porcelana, tazas y vajillas al por mayor (Ecuador)" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Inicio (EN)</Link>
            <Link href="/es/mugs-vajillas-por-mayor-colombia/">Colombia</Link>
            <Link href="/es/vajilla-por-mayor/">Vajilla LatAm</Link>
            <Link href="/es/vajilla-por-tonelada/">Lotes por tonelada</Link>
            <Link href="/factory/test-reports/">Reportes SGS y ZTS</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Cotizar con JOZING por WhatsApp para Ecuador"
      >
        <b>WA</b>
        <span>WhatsApp Ecuador</span>
      </a>
    </main>
  );
}
