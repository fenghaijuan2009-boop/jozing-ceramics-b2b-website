import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../es-components";
import styles from "../es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/es/mugs-vajillas-por-mayor-colombia/";
const pageTitle = "Mugs y Vajillas al por Mayor Colombia | Fábrica | JOZING";
const pageDescription =
  "Mugs al por mayor en caja de 60 ($12,70), pocillos, mugs bohemios 450 ml y vajillas baratas desde China a Cartagena y Buenaventura para mayoristas en Colombia.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20soy%20mayorista%20o%20importador%20en%20Colombia%20(p%C3%A1gina%20es%2Fmugs-vajillas-por-mayor-colombia).%20Ciudad%2FPuerto%3A%20___%20%2F%20C%C3%B3digo%3A%20___%20%2F%20Cantidad%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "es-CO": pagePath,
      es: "/es/vajilla-por-mayor/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "es_CO",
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

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Mugs de cerámica 12 oz surtidos en caja master (60 unidades)",
    cells: ["350–400 ml (60 mugs/caja)", "$16,10 · $14,60 · $13,40 · $12,70 / caja", "6–39 · 40–99 · 100–999 · ≥1.000 cajas", "Desde ~$0,21 USD/mug (San Victorino / El Hueco)"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Pocillos y mugs de cerámica texturizados 300–350 ml",
    cells: ["50–55 uds. / caja", "$0,23 · $0,22 · $0,21 USD / ud.", "200–1.999 · 2.000–9.999 · ≥10.000 uds.", "Cafeterías, cacharrerías y mayoristas"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "Mugs bohemios de cerámica 450 ml en 5 diseños geométricos",
    cells: ["450 ml (15,2 oz)", "$0,45 · $0,42 · $0,39 USD / ud.", "200–999 · 1.000–4.899 · ≥4.900 uds.", "Tiendas de regalo, diseño y cafeterías"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Mugs 3D tiernos y diseños novedosos por caja master",
    cells: ["54 uds. / caja (0,07 CBM)", "$0,42 · $0,38 · $0,33 USD / ud.", "1.000–9.999 · 10.000–29.999 · ≥30.000 uds.", "Regalo, temporada y distribuidores"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Mug negro constelaciones 450 ml con caja de regalo",
    cells: ["450 ml en caja individual", "$0,52 · $0,51 · $0,49 USD / ud.", "200–499 · 500–999 · ≥1.000 uds.", "Listo para venta en caja de regalo"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Pocillo blanco de café/té 220 ml con plato",
    cells: ["220 ml pocillo + plato", "$0,45 · $0,40 · $0,35 USD / juego", "200–999 · 1.000–4.999 · ≥5.000 juegos", "Hoteles, panaderías y restaurantes"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Pocillos tinteros / espresso de porcelana 90 ml por tonelada",
    cells: ["90 ml porcelana blanca", "$808,80 · $779,40 · $735,30 / ton", "1–27 · 28–99 · ≥100 ton", "Distribuidores de café y restaurantes"],
  },
];

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Vajillas baratas en lote de remate: platos y bowls blancos por tonelada",
    cells: ["Surtido blanco económico", "$258 · $242 · $228 USD / ton", "1–9 · 10–27 · ≥28 ton", "Cacharrerías y tiendas de descuento"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Lote grande de vajilla blanca surtida por tonelada (60–70 pzas/caja)",
    cells: ["Platos y bowls blancos", "$299 · $284 · $269 USD / ton", "1–14 · 15–27 · ≥28 ton", "Mayoristas en Bogotá, Medellín y Cali"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Lote surtido de cerámica de colores (mugs, bowls y platos) por tonelada",
    cells: ["60–70 pzas / caja", "$588 · $559 · $529 USD / ton", "1–4 · 5–27 · ≥28 ton", "Almacenes de hogar y remates"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Porcelana blanca institucional para restaurantes y hoteles por tonelada",
    cells: ["Platos, bowls y bandejas", "$460 · $450 · $435 USD / ton", "1–27 · 28–99 · ≥100 ton", "Proveedores de restaurantes y casinos"],
  },
];

const plateRows: Row[] = [
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Platos blancos económicos lisos y con divisiones (16,5 y 20 cm)",
    cells: ["16,5 cm · 20 cm", "$0,17–$0,23 USD / ud.", "≥200 uds.", "Restaurantes populares y descuento"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Platos y bowls de porcelana blanca acanalada para restaurante",
    cells: ["20,6 cm · 25,9 cm", "$0,22 · $0,42 USD / ud.", "≥200 uds.", "Vajillas para restaurantes y hoteles"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Plato pando blanco brillante 23,5 cm (9,3\")",
    cells: ["23,5 cm redondo", "$0,38 · $0,36 · $0,34 USD / ud.", "200–999 · 1.000–4.999 · ≥5.000 uds.", "Plato base para mayoristas"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Plato pando de porcelana 26,9 cm (10,6\", 5 diseños)",
    cells: ["26,9 cm", "$0,51 USD / ud.", "≥200 uds.", "Hoteles, catering y eventos"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Vajilla de porcelana azul nórdico 4 piezas en caja",
    cells: ["Juego de 4 piezas", "$2,32 USD / juego", "≥200 juegos", "Almacenes de hogar y promociones"],
  },
];

const faqs = [
  {
    q: "¿Cómo comprar mugs, pocillos y vajillas baratas al por mayor directo de China a Colombia?",
    a: "Envíanos los códigos que deseas cotizar, la cantidad estimada (en cajas master de 60 mugs, piezas sueltas desde 200 uds. o toneladas) y tu puerto o ciudad en Colombia (Cartagena, Buenaventura, Barranquilla, Bogotá, Medellín o Cali). Confirmamos existencias actuales en Chaozhou, fotos fechadas, lista de empaque (CBM y peso bruto/neto) y oferta FOB o CIF.",
  },
  {
    q: "¿Los mugs de stock inmediato vienen recubiertos para sublimación?",
    a: "No. Ninguno de los mugs en stock inmediato de esta página lleva polímero para sublimación. Si necesitas mugs o pocillos publicitarios con el logo de tu marca, ofrecemos producción OEM/ODM con calcomanía cerámica horneada a alta temperatura; también contamos con mugs bohemios, 3D y con caja de regalo listos para despacho inmediato.",
  },
  {
    q: "¿Cuál es el pedido mínimo para traer mugs al por mayor o vajillas en carga consolidada (LCL) a Colombia?",
    a: "Las cajas master de 60 mugs 12 oz surtidos parten desde 6 cajas ($16,10 USD/caja) y bajan hasta $12,70 USD/caja en pedidos de 1.000+ cajas. Los platos y mugs por pieza inician desde 200 unidades por diseño. Podemos entregar tu carga en la bodega de tu agente consolidador en Guangzhou o Yiwu, o consolidar un contenedor mixto 20GP/40HQ directo a Cartagena o Buenaventura.",
  },
  {
    q: "¿Qué deben verificar los importadores en Colombia ante la DIAN y normativa sanitaria?",
    a: "Los precios publicados en USD son de referencia en origen y no incluyen flete marítimo, arancel, IVA ni gastos portuarios. Antes de embarcar, valida con tu agencia de aduanas en Colombia la subpartida arancelaria (6911.10 porcelana / 6912.00 cerámica) y los requisitos vigentes de contacto con alimentos y etiquetado (como la Resolución 1440 de 2021 y controles aplicables) para tu referencia específica.",
  },
  {
    q: "¿Los informes de laboratorio SGS y ZTS de JOZING sirven automáticamente como certificado sanitario en Colombia?",
    a: "No. JOZING publica dos reportes de laboratorio de 2023 a nombre de Xiamen Jozing Industrial Co., Ltd.: SGS CANHG2307611901 (ISO 6486-1 sobre muestra de plato sopero) y ZTS ZTS23090909ZRCR1 (UE 84/500/EEC sobre muestras de taza blanca y plato de color). Son documentos de referencia de esas muestras específicas de 2023; confirma con tu agente aduanal si tu lote requiere ensayo adicional antes del embarque.",
  },
  {
    q: "¿Puedo mezclar mugs en caja de 60 con lotes de platos por tonelada en un mismo contenedor?",
    a: "Sí, es la forma más rentable de importar cerámica a Colombia: los platos pesados por tonelada van en la base del contenedor 20GP o 40HQ y las cajas master de 60 mugs o pocillos ocupan el espacio superior, optimizando tanto el límite de peso como el volumen (CBM).",
  },
];

function buildRowWa(code: string) {
  const msg = `Hola JOZING, quiero cotizar al por mayor para Colombia el código ${code} (página jozing.com${pagePath}). Ciudad/Puerto: ___ / Cantidad: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function ColombiaMugsVajillasPage() {
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const plateItems = plateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...mugItems, ...tonItems, ...plateItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "es-CO",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "Vajilla por mayor", item: "https://www.jozing.com/es/vajilla-por-mayor/" },
          { "@type": "ListItem", position: 3, name: "Mugs y Vajillas Colombia", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Mugs, pocillos y vajillas baratas al por mayor para Colombia — JOZING",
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
    <main className={styles.page} lang="es-CO">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Bodega Chaozhou (China) → Cartagena · Buenaventura · Barranquilla · Bogotá · Medellín · Cali</span>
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
            <span>CERAMICS · COLOMBIA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Navegación mayoristas Colombia">
            <Link href={pagePath} aria-current="page">
              Colombia (Mugs &amp; Vajillas)
            </Link>
            <Link href="/es/tazas-por-mayor/">Tazas por mayor</Link>
            <Link href="/es/vajilla-por-mayor/">Vajilla por mayor</Link>
            <Link href="/es/vajilla-por-tonelada/">Lotes por tonelada</Link>
            <Link href="/es/venezuela/">Venezuela</Link>
            <Link href="/es/vajilla-hosteleria-espana/">España</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Cotizar Colombia →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>COLOMBIA · MUGS AL POR MAYOR, POCILLOS Y VAJILLAS BARATAS DE FÁBRICA</span>
          <h1>Mugs, Pocillos y Vajillas Baratas al por Mayor para Importadores en Colombia</h1>
          <p>
            Importa directo desde nuestro almacén de 6.000 m² en Chaozhou, China: <strong>mugs al por mayor en caja de 60 unidades desde $12,70 USD/caja (≥1.000 cajas)</strong>,{" "}
            <strong>mugs bohemios de 450 ml desde $0,39 USD</strong>, <strong>pocillos con plato para café y tinto</strong>,{" "}
            <strong>vajillas baratas por tonelada desde $228 USD/ton (≥28 t)</strong> y{" "}
            <strong>vajillas para restaurantes desde $0,17 USD/plato</strong>. Ideal para mayoristas en San Victorino
            (Bogotá), El Hueco (Medellín), Cali, Barranquilla y distribuidores institucionales.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Pedir catálogo con fotos de bodega por WhatsApp
            </a>
            <a href="#mugs-colombia" className={styles.secondaryButton}>
              Ver precios de mugs y vajillas ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Descargar catálogo 2026 (PDF)
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>Desde $12,70 / caja (≥1.000)</strong>
              <span>60 mugs 12 oz surtidos (~$0,21/mug en origen)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde $0,39 / mug 450 ml</strong>
              <span>Mugs bohemios, 3D y con caja de regalo</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde $228 / ton (≥28 t)</strong>
              <span>Lotes de vajillas baratas y platos blancos</span>
            </div>
            <div className={styles.trustItem}>
              <strong>FCL o LCL Guangzhou/Yiwu</strong>
              <span>{company.legalName} (exp. 2003; reg. 2017)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={mugItems[2].product.image}
            alt="Mugs bohemios de cerámica 450 ml y pocillos al por mayor desde China para importadores en Colombia — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Stock real en Chaozhou:</strong> Enviamos fotos fechadas del inventario, CBM por caja y packing list
            para entrega en tu bodega consolidadora en China o embarque directo a Cartagena y Buenaventura.
          </figcaption>
        </figure>
      </section>

      <section id="mugs-colombia" className={styles.section}>
        <h2>1. Mugs al por mayor, pocillos de café y mugs con caja de regalo</h2>
        <p>
          Desde cajas master de 60 mugs de alto margen hasta mugs bohemios 450 ml, modelos 3D, mugs en caja de regalo y
          pocillos tinteros/cafeteros. <em>Nota: los mugs de stock inmediato no llevan recubrimiento para sublimación; para logos propios cotizamos OEM con calca horneada.</em>
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Producto y código SKU</th>
                <th scope="col">Capacidad / Empaque</th>
                <th scope="col">Precio publicado (USD)</th>
                <th scope="col">MOQ / Escalas</th>
                <th scope="col">Canal ideal en Colombia</th>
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
                        loading="lazy"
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

      <section id="vajillas-baratas" className={styles.section}>
        <h2>2. Vajillas baratas y lotes de platos por tonelada (desde $228 USD/ton en ≥28 t)</h2>
        <p>
          Lotes de remate directo de almacén pensados para cacharrerías, mayoristas de hogar y cadenas de descuento que
          quieren maximizar su margen por unidad. Puedes modelar tu costo por pieza con nuestra{" "}
          <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/" lang="en">
            calculadora de precio por tonelada a pieza (EN) →
          </Link>
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Lote y código SKU</th>
                <th scope="col">Surtido / Empaque</th>
                <th scope="col">Precio publicado (USD/ton)</th>
                <th scope="col">Escalas de tonelaje</th>
                <th scope="col">Uso en Colombia</th>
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
                        loading="lazy"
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

      <section id="vajillas-restaurantes" className={styles.section}>
        <h2>3. Vajillas para restaurantes, platos blancos y juegos en caja (MOQ 200 uds.)</h2>
        <p>
          Platos pandos, hondos y juegos en caja con medidas uniformes para restaurantes, hoteles, cafeterías y
          distribuidores de dotación en todo el país.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Producto y código SKU</th>
                <th scope="col">Medida / Formato</th>
                <th scope="col">Precio publicado (USD)</th>
                <th scope="col">MOQ / Escalas</th>
                <th scope="col">Aplicación</th>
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
                        loading="lazy"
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
          <strong>Nota sobre precios:</strong> Los precios publicados en USD son referencias de catálogo en origen para
          el código y unidad indicados. La existencia actual, volumen CBM, peso neto/bruto y flete FOB o CIF a
          Cartagena, Buenaventura o Barranquilla se confirman por escrito en tu cotización.
        </p>
      </section>

      <section id="importar-colombia" className={styles.section}>
        <h2>4. Cómo importar cerámica de China a Colombia en 4 pasos claros</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Selecciona códigos y modalidad</h3>
            <p>
              Combina cajas de 60 mugs, mugs bohemios 450 ml o lotes de platos por tonelada. Atendemos despachos LCL a
              tu bodega en Guangzhou/Yiwu y contenedores 20GP/40HQ.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Revisa fotos fechadas y CBM</h3>
            <p>
              Te enviamos fotos reales del inventario en Chaozhou, dimensiones de caja y peso neto/bruto para calcular
              tu costo final puesto en Bogotá, Medellín o Cali en COP.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Valida DIAN y norma sanitaria</h3>
            <p>
              Confirma con tu agencia aduanal las subpartidas 6911.10 / 6912.00 y requisitos aplicables de contacto con
              alimentos; revisa nuestros{" "}
              <Link href="/factory/test-reports/">reportes de muestra 2023 SGS y ZTS</Link>.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Inspección y embarque a puerto</h3>
            <p>
              Coordinamos carga hacia Cartagena, Buenaventura o Barranquilla con factura comercial, packing list y B/L,
              con opción de inspección previa en nuestra bodega.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Preguntas frecuentes de importadores y mayoristas en Colombia</h2>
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
            <span className={styles.eyebrow}>COTIZACIÓN DIRECTA DESDE CHAOZHOU, CHINA</span>
            <h2>Recibe fotos actuales de bodega, lista de empaque y precios para Colombia</h2>
            <p>
              Indícanos tu ciudad o puerto (Cartagena, Buenaventura, Barranquilla, Bogotá, Medellín o Cali), los códigos
              de mugs o vajillas y la cantidad estimada.
            </p>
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
                <strong>Proveedor:</strong> {company.legalName} (experiencia cerámica desde 2003; registrada en 2017)
              </li>
            </ul>
            <p>
              Otras guías en español: <Link href="/es/tazas-por-mayor/">Tazas por mayor</Link> ·{" "}
              <Link href="/es/vajilla-por-mayor/">Vajilla por mayor (LatAm)</Link> ·{" "}
              <Link href="/es/vajilla-por-tonelada/">Lotes por tonelada</Link> ·{" "}
              <Link href="/es/vajillas-mayoreo-mexico/">México</Link> ·{" "}
              <Link href="/es/vajilla-hosteleria-espana/">España</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="es"
              initialProduct="Mugs, pocillos y vajillas baratas al por mayor (Colombia)"
              compact
            />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Inicio (EN)</Link>
            <Link href="/es/tazas-por-mayor/">Tazas por mayor</Link>
            <Link href="/es/vajilla-por-mayor/">Vajilla por mayor</Link>
            <Link href="/es/vajilla-por-tonelada/">Lotes por tonelada</Link>
            <Link href="/es/vajilla-hosteleria-espana/">España (Hostelería)</Link>
            <Link href="/factory/test-reports/">Reportes SGS y ZTS</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Cotizar con JOZING por WhatsApp para Colombia"
      >
        <b>WA</b>
        <span>Cotizar por WhatsApp</span>
      </a>
    </main>
  );
}
