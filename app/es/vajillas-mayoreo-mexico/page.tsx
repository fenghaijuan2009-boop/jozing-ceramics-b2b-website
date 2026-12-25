import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../es-components";
import styles from "../es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/es/vajillas-mayoreo-mexico/";
const pageTitle = "Vajillas y Tazas de Cerámica Mayoreo México | JOZING";
const pageDescription =
  "Vajillas de cerámica, platos blancos y tazas por mayoreo por tonelada o caja (60 pzas) desde China para importadores en Manzanillo, Lázaro Cárdenas y Veracruz.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20soy%20mayorista%20en%20M%C3%A9xico%20y%20busco%20cotizaci%C3%B3n%20de%20vajillas%2C%20platos%20y%20tazas%20de%20cer%C3%A1mica%20por%20mayoreo%20(p%C3%A1gina%20es%2Fvajillas-mayoreo-mexico).%20Puerto%2FCiudad%3A%20___%20%2F%20C%C3%B3digo%3A%20___%20%2F%20Cantidad%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "es-MX": pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "es_MX",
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

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lote de remate: platos, bowls y platones blancos de cerámica por tonelada",
    cells: ["Surtido blanco económico", "$258 · $242 · $228 USD / ton", "1–9 · 10–27 · ≥28 ton", "Tiendas de descuento y mayoristas"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Lote grande de vajilla blanca surtida por tonelada (60–70 pzas/caja)",
    cells: ["Platos y bowls blancos", "$299 · $284 · $269 USD / ton", "1–14 · 15–27 · ≥28 ton", "Importadores en CDMX, GDL y MTY"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Platos blancos puros de 8\" a 16\" surtidos por tonelada",
    cells: ["Platos planos y hondos blancos", "$430 · $418 · $398 USD / ton", "1–27 · 28–99 · ≥100 ton", "Banquetes, fondas y venta por mayoreo"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Loza y porcelana blanca para hotel y restaurante por tonelada",
    cells: ["Platos, bowls y platones blancos", "$460 · $450 · $435 USD / ton", "1–27 · 28–99 · ≥100 ton", "Distribuidores hoteleros y restaurantes"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Vajilla de porcelana negra para restaurante por tonelada",
    cells: ["Platos y bowls negros surtidos", "$515 · $485 · $455 USD / ton", "1–14 · 15–27 · ≥28 ton", "Restaurantes modernos y cafeterías"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Lote surtido de cerámica de colores (tazas, bowls y platos) por tonelada",
    cells: ["60–70 pzas / caja", "$588 · $559 · $529 USD / ton", "1–4 · 5–27 · ≥28 ton", "Bodegas de remates y bazar"],
  },
];

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Tazas de cerámica 12 oz surtidas por caja master (60 piezas)",
    cells: ["350–400 ml (60 pzas/caja)", "$16.10 · $14.60 · $13.40 · $12.70 / caja", "6–39 · 40–99 · 100–999 · ≥1,000 cajas", "Desde ~$0.21 USD/taza (remate mayoreo)"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Tazas para café de cerámica texturizadas 300–350 ml",
    cells: ["50–55 pzas / caja", "$0.23 · $0.22 · $0.21 USD / pza", "200–1,999 · 2,000–9,999 · ≥10,000 pzas", "Cafeterías y tiendas de regalos"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Tazas de cerámica 3D y diseños novedosos por mayoreo",
    cells: ["54 pzas / caja (0.07 CBM)", "$0.42 · $0.38 · $0.33 USD / pza", "1,000–9,999 · 10,000–29,999 · ≥30,000 pzas", "Mayoristas Centro CDMX y temporada"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Taza blanca para café 220 ml con plato (juego)",
    cells: ["220 ml taza + plato", "$0.45 · $0.40 · $0.35 USD / juego", "200–999 · 1,000–4,999 · ≥5,000 juegos", "Hoteles, cafeterías y banquetes"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Tazas de porcelana para espresso 90 ml con plato por tonelada",
    cells: ["90 ml porcelana blanca", "$808.80 · $779.40 · $735.30 / ton", "1–27 · 28–99 · ≥100 ton", "Distribuidores de café y restaurantes"],
  },
];

const plateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Ramekines / salseras blancas acanaladas (9 y 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 USD / pza", "≥200 pzas", "Taquerías, restaurantes y postres"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Platos blancos económicos lisos y con divisiones (16.5 y 20 cm)",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 USD / pza", "≥200 pzas", "Comedores industriales y descuento"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Platos y bowls de porcelana blanca acanalada para restaurante",
    cells: ["20.6 cm · 25.9 cm", "$0.22 · $0.42 USD / pza", "≥200 pzas", "Loza para restaurante y hoteles"],
  },
  {
    slug: "white-square-pierced-ceramic-plates-in-two-lattice-designs",
    label: "Platos cuadrados blancos calados (19 y 27 cm)",
    cells: ["19 cm · 27 cm cuadrado", "$0.32–$0.56 USD / pza", "≥200 pzas", "Mesas de dulces, eventos y bazar"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Plato trinche / extendido blanco brillante 23.5 cm (9.3\")",
    cells: ["23.5 cm redondo", "$0.38 · $0.36 · $0.34 USD / pza", "200–999 · 1,000–4,999 · ≥5,000 pzas", "Modelo base para mayoristas"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Plato extendido de porcelana 26.9 cm (10.6\", 5 diseños)",
    cells: ["26.9 cm", "$0.51 USD / pza", "≥200 pzas", "Hoteles, salones de eventos y catering"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Vajilla de porcelana azul nórdico 4 piezas en caja",
    cells: ["Caja de 4 piezas", "$2.32 USD / juego", "≥200 juegos", "Ofertas de vajillas en tiendas"],
  },
];

const faqs = [
  {
    q: "¿Cómo comprar vajillas, platos y tazas de cerámica por mayoreo directo de China a México?",
    a: "Envíanos los códigos de producto que te interesen, la cantidad estimada (en toneladas, cajas master de 60 tazas o piezas sueltas) y tu puerto de entrada en México (Manzanillo, Lázaro Cárdenas o Veracruz). Te confirmamos existencia actual en Chaozhou, fotos fechadas del lote, lista de empaque (packing list) y cotización FOB o CIF.",
  },
  {
    q: "¿Cuál es el pedido mínimo para comprar tazas por caja o platos por tonelada?",
    a: "Las cajas master de 60 tazas surtidas de 12 oz comienzan desde 6 cajas ($16.10 USD/caja) y bajan hasta $12.70 USD/caja a partir de 1,000 cajas. Los lotes de platos blancos por tonelada parten desde 1 tonelada en algunos códigos y alcanzan sus mejores escalas a partir de 10, 15 o 28 toneladas. Puedes mezclar varios códigos en un contenedor 20GP o 40HQ.",
  },
  {
    q: "¿Qué necesito para liberar cerámica china en aduana mexicana (Manzanillo / Lázaro Cárdenas / Veracruz)?",
    a: "Los precios publicados son de fábrica/referencia en USD y no incluyen flete marítimo, aranceles, DTA, IVA ni honorarios aduanales. El importador en México debe contar con Padrón de Importadores activo (o comercializadora autorizada) y validar con su Agente Aduanal la fracción arancelaria (6911.10 porcelana / 6912.00 cerámica), el arancel vigente y el cumplimiento de etiquetado y normas mexicanas aplicables como la NOM-231-SSA1-2016 (límites de plomo y cadmio) antes de embarcar.",
  },
  {
    q: "¿Los reportes de laboratorio SGS y ZTS publicados en JOZING sustituyen la NOM mexicana?",
    a: "No. JOZING publica dos reportes de laboratorio de 2023 a nombre de Xiamen Jozing Industrial Co., Ltd.: SGS CANHG2307611901 (ISO 6486-1 para una muestra de plato sopero) y ZTS ZTS23090909ZRCR1 (Directiva UE 84/500/EEC para muestras de taza blanca y plato de color). Son documentos específicos de esas muestras de 2023 y no equivalen automáticamente a un certificado NOM en México; confirma con tu agente aduanal o laboratorio acreditado los requisitos exactos de tu lote.",
  },
  {
    q: "¿Cómo calcular el costo por plato al comprar lotes por tonelada?",
    a: "Pide siempre por escrito si la cotización por tonelada corresponde a 1,000 kg de peso neto de cerámica o peso bruto con cajas, junto con el conteo estimado de piezas vendibles por diámetro. Suma mercancía, flete marítimo a Manzanillo o Veracruz y gastos aduanales, y divide entre el total de piezas vendibles para obtener tu costo puesto en bodega en MXN.",
  },
  {
    q: "¿Pueden entregar en la bodega de mi consolidador o forwarder en Guangzhou o Yiwu?",
    a: "Despachamos contenedores completos 20GP y 40HQ directamente desde nuestra bodega de 6,000 m² en Chaozhou, y también podemos cotizar entrega local a la bodega de tu consolidador en China una vez confirmados volumen, empaque y flete terrestre interno.",
  },
];

function buildRowWa(code: string) {
  const msg = `Hola JOZING, quiero cotizar por mayoreo para México el código ${code} (página jozing.com${pagePath}). Puerto/Ciudad: ___ / Cantidad: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function MexicoVajillasMayoreoPage() {
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const plateItems = plateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...tonItems, ...mugItems, ...plateItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "es-MX",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "Vajilla por mayor", item: "https://www.jozing.com/es/vajilla-por-mayor/" },
          { "@type": "ListItem", position: 3, name: "Vajillas y Tazas Mayoreo México", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Vajillas de cerámica, platos blancos y tazas por mayoreo para México — JOZING",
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
    <main className={styles.page} lang="es-MX">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Bodega Chaozhou (China) → Manzanillo · Lázaro Cárdenas · Veracruz · CDMX · GDL · MTY</span>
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
            <span>CERAMICS · MAYOREO MX</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Navegación mayoreo México">
            <Link href={pagePath} aria-current="page">
              México (Mayoreo)
            </Link>
            <Link href="/es/vajilla-por-mayor/">Vajilla por mayor</Link>
            <Link href="/es/tazas-por-mayor/">Tazas por mayor</Link>
            <Link href="/es/vajilla-por-tonelada/">Lotes por tonelada</Link>
            <Link href="/na/wholesale-closeout-dinnerware-us-canada/" lang="en">
              US &amp; Canada (EN)
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Cotizar para México →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>MÉXICO · MAYOREO DE VAJILLAS, PLATOS BLANCOS Y TAZAS DE CERÁMICA</span>
          <h1>Vajillas de cerámica, platos blancos y tazas por mayoreo directo de fábrica en China para México</h1>
          <p>
            Importa desde nuestra bodega de 6,000 m² en Chaozhou: lotes de remate de platos y bowls
            blancos por tonelada desde <strong>$228 USD/ton (≥28 ton)</strong>, cajas master de 60 tazas de cerámica desde{" "}
            <strong>$12.70 USD/caja (≥1,000 cajas)</strong>, salseras/ramekines desde <strong>$0.10 USD/pza</strong> y platos blancos
            económicos desde <strong>$0.17 USD/pza</strong>. Ideal para mayoristas del Centro CDMX, Central de Abasto,
            Guadalajara, Monterrey, tiendas de descuento y distribuidores de loza para restaurante.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Pedir fotos de bodega y cotización por WhatsApp
            </a>
            <a href="#tazas-mayoreo" className={styles.secondaryButton}>
              Ver precios por tonelada y por caja ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Descargar catálogo 2026 (PDF)
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>Desde $228 USD / ton (≥28 t)</strong>
              <span>Lotes de platos y bowls blancos de remate</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde $12.70 / caja (≥1,000)</strong>
              <span>Caja master con 60 tazas 12 oz surtidas</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Bodega Chaozhou 6,000 m²</strong>
              <span>Contenedores mixtos 20GP / 40HQ a Manzanillo y Veracruz</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Experiencia desde 2003</strong>
              <span>Xiamen Jozing Industrial Co., Ltd. (registrada 2017)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={tonItems[0].product.image}
            alt="Vajillas de cerámica, platos blancos y tazas por mayoreo desde China para importadores y tiendas de descuento en México"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Existencia lista para embarque:</strong> Confirmamos fotos fechadas del lote, peso neto/bruto y
            packing list antes de reservar tu contenedor.
          </figcaption>
        </figure>
      </section>

      <section id="ton-lots" className={styles.section}>
        <h2>1. Lotes de vajillas y platos de cerámica por tonelada (desde $228 USD/ton en ≥28 ton)</h2>
        <p>
          Pensados para bodegas de remates, tiendas de todo a un precio, mayoristas de bazar y distribuidores de loza
          para restaurante que buscan bajar al máximo el costo unitario por plato o bowl.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Lote y código SKU</th>
                <th scope="col">Surtido / Empaque</th>
                <th scope="col">Precio publicado (USD/ton)</th>
                <th scope="col">Escalas de tonelaje</th>
                <th scope="col">Canal ideal en México</th>
                <th scope="col">Cotizar</th>
              </tr>
            </thead>
            <tbody>
              {tonItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image
                        src={item.product.image}
                        alt={item.label}
                        width={52}
                        height={52}
                        className={styles.productThumb}
                      />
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
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.rowWa}
                    >
                      Cotizar
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="tazas-mayoreo" className={styles.section}>
        <h2>2. Tazas de cerámica por mayoreo y cajas master de 60 piezas (desde $12.70 USD/caja)</h2>
        <p>
          Aprovecha el volumen superior del contenedor combinando platos pesados en la base con cajas master de 60 tazas
          para café, tazas 3D de temporada y juegos blancos con plato para cafeterías.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Producto y código SKU</th>
                <th scope="col">Capacidad / Empaque</th>
                <th scope="col">Precio publicado (USD)</th>
                <th scope="col">MOQ / Escalas</th>
                <th scope="col">Ventaja comercial</th>
                <th scope="col">Cotizar</th>
              </tr>
            </thead>
            <tbody>
              {mugItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image
                        src={item.product.image}
                        alt={item.label}
                        width={52}
                        height={52}
                        className={styles.productThumb}
                      />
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
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.rowWa}
                    >
                      Cotizar
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="platos-mayoreo" className={styles.section}>
        <h2>3. Platos blancos económicos, loza para restaurante y vajillas en caja por mayoreo</h2>
        <p>
          Si tus clientes piden diámetros uniformes para restaurantes, banquetes o anaquel, compara nuestros platos
          blancos y vajillas de 4 piezas desde 200 piezas o juegos por diseño.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Producto y código SKU</th>
                <th scope="col">Medida / Formato</th>
                <th scope="col">Precio publicado (USD)</th>
                <th scope="col">MOQ / Escalas</th>
                <th scope="col">Uso en México</th>
                <th scope="col">Cotizar</th>
              </tr>
            </thead>
            <tbody>
              {plateItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image
                        src={item.product.image}
                        alt={item.label}
                        width={52}
                        height={52}
                        className={styles.productThumb}
                      />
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
                    <a
                      href={buildRowWa(item.product.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.rowWa}
                    >
                      Cotizar
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>Nota sobre precios:</strong> Los precios en USD corresponden a escalas de referencia del catálogo
          publicado para el código y unidad indicados. La disponibilidad real, CBM de caja, peso neto/bruto y flete FOB
          o CIF a Manzanillo, Lázaro Cárdenas o Veracruz se confirman por escrito en tu cotización.
        </p>
      </section>

      <section id="importar-mexico" className={styles.section}>
        <h2>4. Importación a México (Manzanillo, Lázaro Cárdenas y Veracruz): 4 pasos clave</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Elige códigos y puerto mexicano</h3>
            <p>
              Envíanos los códigos, toneladas o cajas master de 60 tazas y tu puerto (Manzanillo, Lázaro Cárdenas para
              CDMX/Bajío/GDL o Veracruz para Golfo/Centro).
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Revisa fotos fechadas y peso neto</h3>
            <p>
              Confirmamos fotos actuales en Chaozhou, volumen en CBM y peso neto vs. bruto para que calcules el costo
              exacto por pieza en pesos mexicanos.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Valida con tu Agente Aduanal</h3>
            <p>
              Confirma Padrón de Importadores, fracción arancelaria (6911.10 / 6912.00), aranceles y norma{" "}
              <strong>NOM-231-SSA1-2016</strong> antes de embarcar; consulta también nuestros{" "}
              <Link href="/factory/test-reports/">reportes de muestra 2023 SGS y ZTS</Link>.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Inspección y embarque mixto</h3>
            <p>
              Puedes enviar inspección previa en Chaozhou; una vez aprobada tu cotización FOB o CIF, cargamos el
              contenedor 20GP/40HQ y emitimos factura comercial, packing list y B/L.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Preguntas frecuentes de mayoristas e importadores en México</h2>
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
            <span className={styles.eyebrow}>COTIZACIÓN DIRECTA DE BODEGA · CHAOZHOU, CHINA</span>
            <h2>Recibe fotos actuales, packing list y precios FOB/CIF para México</h2>
            <p>
              Indícanos tu ciudad o puerto (Manzanillo, Lázaro Cárdenas o Veracruz), códigos de interés y volumen
              estimado. Nuestro equipo exportador te responderá con existencias reales.
            </p>
            <ul>
              <li>
                <strong>WhatsApp:</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <strong>Correo:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <strong>Proveedor:</strong> {company.legalName} (experiencia cerámica desde 2003; registrada en 2017)
              </li>
            </ul>
            <p>
              Otras guías en español: <Link href="/es/vajilla-por-mayor/">Vajilla por mayor (LatAm)</Link> ·{" "}
              <Link href="/es/tazas-por-mayor/">Tazas por mayor</Link> ·{" "}
              <Link href="/es/vajilla-por-tonelada/">Lotes por tonelada</Link> ·{" "}
              <Link href="/na/wholesale-closeout-dinnerware-us-canada/" lang="en">
                US &amp; Canada Closeouts (EN)
              </Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="es"
              initialProduct="Vajillas, platos blancos y tazas de cerámica por mayoreo (México)"
              compact
            />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2026 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Inicio (EN)</Link>
            <Link href="/es/vajilla-por-mayor/">Vajilla por mayor</Link>
            <Link href="/es/tazas-por-mayor/">Tazas por mayor</Link>
            <Link href="/es/vajilla-por-tonelada/">Lotes por tonelada</Link>
            <Link href="/na/wholesale-closeout-dinnerware-us-canada/" lang="en">
              US &amp; Canada Closeouts
            </Link>
            <Link href="/factory/test-reports/">Reportes SGS y ZTS</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar a JOZING por WhatsApp"
      >
        <b>WA</b>
        <span>Cotizar por WhatsApp</span>
      </a>
    </main>
  );
}
