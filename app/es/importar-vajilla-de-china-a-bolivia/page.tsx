import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  type EsFaqItem,
  type EsFeaturedCard,
  type EsProductRow,
  getEsProduct,
  SpanishFaqSection,
  SpanishFeaturedCards,
  SpanishFooter,
  SpanishHeader,
  SpanishPriceTable,
  SpanishQuoteSection,
  SpanishRelatedLinks,
  SpanishStructuredData,
} from "../es-components";
import styles from "../es-landing.module.css";

const pagePath = "/es/importar-vajilla-de-china-a-bolivia/";
const pageTitle = "Importar Vajilla de China a Bolivia | Vía Arica | JOZING";
const pageDescription =
  "Importe vajilla, platos y tazas de cerámica de China a La Paz, El Alto, Santa Cruz o Cochabamba: rutas vía Arica e Iquique, documentos y precios en USD.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20soy%20de%20Bolivia.%20Ciudad%3A%20____.%20Me%20interesa%20importar%20vajilla%20y%20tazas%20de%20China.%20Cantidad%20aproximada%3A%20____%20%28cajas%20o%20toneladas%29.%20%C2%BFTengo%20agente%20de%20carga%3F%3A%20S%C3%AD%20%2F%20No.%20P%C3%A1gina%3A%20importar-vajilla-de-china-a-bolivia";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "es-BO": pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "es_BO",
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

const featuredBolivia: EsFeaturedCard[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    title: "Tazas surtidas 12 oz por caja de 60",
    note: "Ideal para primer pedido consolidado (LCL): desde 6 cajas a US$ 12,70–16,10/caja (≈ US$ 3,22 por docena en el primer tramo).",
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    title: "Plato llano blanco brillante 23,5 cm",
    note: "Alta rotación para restaurantes, pensiones y salones de eventos: US$ 0,34–0,38 por pieza desde 200 piezas.",
  },
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    title: "Lote de vajilla blanca surtida por tonelada",
    note: "Para mayoristas que llenan contenedor y revenden por docena en La Paz, El Alto o Santa Cruz: US$ 258/t de 1 a 9 t y US$ 228/t a partir de 28 t.",
  },
];

const cartonRows: EsProductRow[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Tazas surtidas de 12 oz (350–400 ml)",
    cells: [
      "60 tazas",
      "US$ 16,10/caja (6–39 cajas) · 14,60 (40–99) · 13,40 (100–999) · 12,70 (≥1.000)",
      "6 cajas",
      "≈ US$ 3,22 (tramo de 6–39 cajas)",
    ],
  },
  {
    slug: "11oz-handmade-ins-style-ceramic-mug-saucer-set-with-underglaze-color",
    label: "Juego de taza 11 oz con plato, color bajo esmalte (porcelana)",
    cells: [
      "48 juegos",
      "US$ 1,99/juego (48–479) · 1,70 (480–1.999) · 1,50 (2.000–9.999)",
      "48 juegos (1 caja)",
      "≈ US$ 23,88 por docena de juegos; ≈ US$ 95,52 por caja",
    ],
  },
  {
    slug: "romantic-heart-lace-pink-ceramic-dessert-plate-set-sell-by-cartons",
    label: "Juego de platos de postre rosados con corazón y encaje",
    cells: [
      "Por confirmar",
      "US$ 24/caja (6–99 cajas) · 23 (100–299) · 22 (≥300)",
      "6 cajas",
      "—",
    ],
  },
];

const pieceRows: EsProductRow[] = [
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Plato llano blanco brillante 23,5 cm (9,3\")",
    cells: ["US$ 0,38 (200–999) · 0,36 (1.000–4.999) · 0,34 (≥5.000)", "200 piezas", "≈ US$ 4,56"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Plato llano de porcelana 26,9 cm (10,6\"), cinco diseños",
    cells: ["US$ 0,51", "200 piezas", "≈ US$ 6,12"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "Bowl blanco de porcelana 19,1 cm (7,5\") con borde en relieve",
    cells: ["US$ 0,39 (200–499) · 0,37 (500–999) · 0,36 (≥1.000)", "200 piezas", "≈ US$ 4,68"],
  },
  {
    slug: "250ml-white-ceramic-coffee-cup-and-saucer-set-in-three-styles",
    label: "Juego de taza y plato blanco de 250 ml (tres estilos)",
    cells: ["US$ 0,45/juego", "200 juegos", "≈ US$ 5,40"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Taza negra de 450 ml con constelación dorada, en caja de regalo",
    cells: ["US$ 0,52 (200–499) · 0,51 (500–999) · 0,49 (≥1.000)", "200 piezas", "≈ US$ 6,24"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "Tazas de stock de 12 oz (350–400 ml)",
    cells: ["US$ 0,24 (1.000–2.999) · 0,22 (3.000–9.999) · 0,21 (≥10.000)", "1.000 piezas", "≈ US$ 2,88"],
  },
];

const tonRows: EsProductRow[] = [
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Vajilla blanca de hotel: platos, bowls y fuentes",
    cells: ["US$ 460 (1–27 t) · 450 (28–99 t) · 435 (≥100 t)", "1 t", "Por confirmar"],
  },
  {
    slug: "wholesale-white-ceramic-plates-and-serving-dishes-by-the-ton",
    label: "Platos y fuentes blancas de cerámica",
    cells: ["US$ 430 (1–4 t) · 420 (5–99 t) · 410 (≥100 t)", "1 t", "Por confirmar"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Vajilla blanca grande, lote mixto",
    cells: ["US$ 299 (1–14 t) · 284 (15–27 t) · 269 (≥28 t)", "1 t", "60–70 piezas"],
  },
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Platos, bowls y fuentes blancas, empaque mixto",
    cells: ["US$ 258 (1–9 t) · 242 (10–27 t) · 228 (≥28 t)", "1 t", "Por confirmar"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Mix de tazas, bowls y platos de colores",
    cells: ["US$ 588 (1–4 t) · 559 (5–27 t) · 529 (≥28 t)", "1 t", "60–70 piezas"],
  },
  {
    slug: "assorted-ceramic-espresso-cup-and-saucer-sets-by-the-ton",
    label: "Juegos de taza espresso con plato surtidos (150 y 200 ml)",
    cells: ["US$ 821 (1–9 t) · 806 (10–27 t) · 791 (≥28 t)", "1 t", "Por confirmar"],
  },
];

const faqs: EsFaqItem[] = [
  {
    q: "¿Cuál es el pedido mínimo para Bolivia?",
    a: "Depende del producto. Los artículos por pieza se publican normalmente desde 200 piezas (algunos desde 500 o 1.000), las tazas surtidas por caja desde 6 cajas y los lotes de stock desde 1 tonelada. Si quiere combinar varios productos en un mismo pedido, consúltelo al cotizar.",
  },
  {
    q: "¿Pueden consolidar mi pedido con mercadería de otros proveedores?",
    a: "La consolidación con otros proveedores normalmente la hace su agente de carga en su almacén en China. Nosotros coordinamos la entrega de su pedido según el Incoterm acordado en la cotización y le enviamos la lista de empaque para que su agente planifique la carga.",
  },
  {
    q: "¿Trabajan con mi agente de carga?",
    a: "Sí. Indíquenos los datos de su agente de carga y coordinamos con él la entrega y los documentos. Si todavía no tiene uno, busque un agente con experiencia en carga en tránsito hacia Bolivia por Arica o Iquique.",
  },
  {
    q: "¿Cuánto tarda la mercadería en llegar a La Paz?",
    a: "Como referencia, el tránsito marítimo toma unos 35 a 50 días y el total, con tránsito portuario y transporte terrestre, unos 45 a 65 días. El tiempo real lo confirma su agente de carga. La preparación del pedido en nuestro almacén se confirma en la cotización.",
  },
  {
    q: "¿Qué documentos entrega JOZING?",
    a: "Entregamos la factura comercial y la lista de empaque. El conocimiento de embarque (B/L) lo emite la naviera o su agente de carga. El certificado de origen se consulta en la cotización si su operación lo requiere. La nacionalización en Bolivia la realiza su despachante de aduana.",
  },
  {
    q: "¿Los precios publicados incluyen el flete hasta Bolivia?",
    a: "No. Los precios están publicados en USD. El Incoterm, el flete y la disponibilidad se confirman en la cotización. El flete marítimo y terrestre lo cotiza su agente de carga.",
  },
  {
    q: "¿Su vajilla tiene certificación sanitaria?",
    a: "Publicamos dos reportes de laboratorio de 2023, SGS CANHG2307611901 y ZTS23090909ZRCR1, que corresponden solo a las muestras analizadas. No son una certificación de todos los productos. Si necesita un análisis del producto exacto que va a importar, indíquelo al cotizar.",
  },
  {
    q: "¿Conviene comprar a importadoras en Bolivia o importar directo desde China?",
    a: "Si necesita solo una o dos cajas urgentes, comprar a importadoras locales en Bolivia ahorra espera. Cuando su negocio compra desde 6 cajas de tazas, 200 piezas por modelo o lotes desde 1 tonelada, comprar productos en stock directo al proveedor en Chaozhou, China, y coordinar el tránsito por Arica o Iquique con su agente de carga permite acceder a precios mayoristas de origen en USD.",
  },
  {
    q: "¿Tienen vajilla HORECA para restaurantes y tazas personalizadas con logo?",
    a: "Sí. Contamos con platos de porcelana blanca, bowls, pocillos y lotes hoteleros por tonelada para el canal HORECA (hoteles, restaurantes y cafeterías), además de fabricación OEM/ODM de tazas personalizadas con logo horneado a alta temperatura.",
  },
];

export default function ImportarVajillaBoliviaPage() {
  const heroProduct = getEsProduct("assorted-12oz-ceramic-coffee-mugs-by-the-carton");
  const allSlugs = [...cartonRows, ...pieceRows, ...tonRows].map((r) => r.slug);

  return (
    <main lang="es" className={styles.page}>
      <SpanishStructuredData
        pagePath={pagePath}
        pageName="Cómo importar vajilla y tazas de China a Bolivia"
        faqs={faqs}
        productSlugs={allSlugs}
      />
      <SpanishHeader currentPath={pagePath} />

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>GUÍA B2B DE IMPORTACIÓN · LA PAZ · EL ALTO · SANTA CRUZ · COCHABAMBA</p>
          <h1>Cómo importar vajilla y tazas de China a Bolivia (vía Arica e Iquique)</h1>
          <p className={styles.badges}>Precios publicados en USD · Por caja, por pieza o por tonelada</p>
          <p>
            Muchos negocios bolivianos buscan una <strong>importadora de China a Bolivia</strong> para conseguir platos,
            tazas y vajilla a buen precio. Otra opción es comprar directamente al proveedor en China y trabajar con su
            propio agente de carga y su despachante de aduana. Esta guía explica cómo funciona ese camino con mercadería
            de cerámica: rutas, tiempos referenciales, documentos y precios publicados en dólares.
          </p>
          <p>
            JOZING Ceramics (Xiamen Jozing Industrial Co., Ltd., registrada en 2017, con experiencia en cerámica desde
            2003) vende vajilla de stock por mayor desde sus instalaciones y almacén de 6.000 m² en Chao&apos;an,
            Chaozhou (Guangdong, China). Atendemos consultas de La Paz, El Alto, Santa Cruz, Cochabamba y Oruro, tanto
            de mayoristas como de negocios con <strong>ventas por mayor y menor</strong>.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Cotizar para Bolivia por WhatsApp ↗
            </a>
            <a href="#cotizar" className={styles.secondaryButton}>
              Formulario de consulta →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Catálogo 2026 (PDF)
            </a>
          </div>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Cajas de tazas y vajilla de cerámica para importar de China a Bolivia"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Tazas surtidas de 12 oz en cajas de 60 unidades (desde 6 cajas), prácticas para consolidación LCL.
          </p>
        </div>
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <h2>Rutas de China a Bolivia para carga de vajilla (referencial)</h2>
          <p>
            Bolivia no tiene costa propia, así que la mercadería suele llegar por un puerto chileno y seguir por tierra
            en tránsito aduanero. Estas son las rutas más usadas; la ruta final y su costo los define su agente de
            carga.
          </p>
          <div className={styles.cardsGrid}>
            <article className={styles.infoBox}>
              <h3>Vía Arica: La Paz y El Alto</h3>
              <p>
                China → puerto de <strong>Arica</strong> → paso fronterizo <strong>Chungará–Tambo Quemado</strong> → La
                Paz y El Alto. Es la ruta habitual para el altiplano y para los mercados mayoristas de La Paz y El Alto.
              </p>
            </article>
            <article className={styles.infoBox}>
              <h3>Vía Iquique (ZOFRI): Oruro y Cochabamba</h3>
              <p>
                China → puerto de <strong>Iquique</strong> (con opción de pasar por la zona franca{" "}
                <strong>ZOFRI</strong>) → paso fronterizo <strong>Colchane–Pisiga</strong> → Oruro y Cochabamba.
              </p>
            </article>
            <article className={styles.infoBox}>
              <h3>¿Y para Santa Cruz?</h3>
              <p>
                Para Santa Cruz de la Sierra existen varias combinaciones posibles según la naviera y el corredor
                terrestre. Confirme con su agente de carga cuál es la más conveniente para su volumen y su fecha de
                llegada.
              </p>
            </article>
          </div>

          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Tiempos de tránsito (referencial)</h2>
              <ul>
                <li>
                  <strong>Tránsito marítimo:</strong> aproximadamente 35 a 50 días, según la naviera y los transbordos.
                </li>
                <li>
                  <strong>Tránsito portuario y transporte terrestre:</strong> se suman a lo anterior.
                </li>
                <li>
                  <strong>Total puerta a puerta:</strong> aproximadamente 45 a 65 días.
                </li>
              </ul>
              <p>
                Son valores <strong>referenciales</strong>. El tiempo real lo confirma su agente de carga en su
                cotización, más la preparación del pedido en nuestro almacén según el producto y la cantidad.
              </p>
            </div>

            <div className={styles.infoBox}>
              <h2>Contenedor completo (FCL) o carga consolidada (LCL)</h2>
              <ul>
                <li>
                  <strong>Carga consolidada (LCL):</strong> usted paga solo el volumen que ocupa su mercadería. Es la
                  forma práctica de hacer un primer pedido de prueba con pocas cajas.
                </li>
                <li>
                  <strong>Contenedor completo (FCL):</strong> conviene cuando compra por tonelada o mezcla varios
                  productos hasta llenar un contenedor.
                </li>
              </ul>
              <p>
                En ambos casos le enviamos la lista de empaque con número de cajas, medidas (CBM) y peso para que su
                agente de carga cotice con datos reales.
              </p>
            </div>
          </div>

          <div className={styles.infoBox}>
            <h2>Documentos para importar vajilla a Bolivia</h2>
            <ul>
              <li>
                <strong>Factura comercial:</strong> la emite JOZING.
              </li>
              <li>
                <strong>Lista de empaque (packing list):</strong> la emite JOZING, con cajas, piezas, pesos y medidas.
              </li>
              <li>
                <strong>Conocimiento de embarque (B/L):</strong> lo emite la naviera o su agente de carga, según el
                Incoterm acordado.
              </li>
              <li>
                <strong>Certificado de origen:</strong> consúltelo en la cotización si su operación aduanera lo
                requiere.
              </li>
            </ul>
            <p>
              El tránsito por Chile y la nacionalización en Bolivia los gestiona un{" "}
              <strong>despachante de aduana</strong> boliviano. Consulte con él los tributos de importación antes de
              confirmar el pedido.
            </p>
          </div>
        </section>
      </div>

      <section className={styles.section}>
        <h2>Productos destacados para mayoristas en Bolivia</h2>
        <SpanishFeaturedCards items={featuredBolivia} pagePath={pagePath} />

        <h2>Precios publicados por caja, por pieza y por tonelada</h2>
        <p className={styles.disclaimer}>
          Precio publicado en USD; Incoterm, flete y disponibilidad se confirman en la cotización.
        </p>

        <h3>Por caja</h3>
        <SpanishPriceTable
          ariaLabel="Precios de tazas y vajilla por caja para Bolivia"
          pagePath={pagePath}
          headers={[
            "Producto",
            "Unidades por caja",
            "Precio publicado (USD)",
            "Pedido mínimo",
            "Precio por docena (calculado)",
          ]}
          rows={cartonRows}
        />

        <h3>Por pieza (selección)</h3>
        <SpanishPriceTable
          ariaLabel="Precios de platos, bowls y tazas por pieza para Bolivia"
          pagePath={pagePath}
          headers={[
            "Producto",
            "Precio publicado (USD)",
            "Pedido mínimo",
            "Precio por docena (calculado)",
          ]}
          rows={pieceRows}
        />

        <h3>Por tonelada (lotes de stock)</h3>
        <SpanishPriceTable
          ariaLabel="Precios de lotes de vajilla por tonelada para Bolivia"
          pagePath={pagePath}
          headers={["Lote", "Precio publicado (USD por tonelada)", "Pedido mínimo", "Unidades por caja"]}
          rows={tonRows}
        />

        <h3>Ejemplo: cómo calcular el costo por pieza puesto en La Paz</h3>
        <ol>
          <li>
            <strong>Mercadería:</strong> 40 cajas de tazas surtidas de 12 oz × US$ 14,60 = US$ 584,00 por 2.400 tazas,
            es decir, ≈ US$ 0,243 por taza (solo mercadería, cálculo propio).
          </li>
          <li>
            <strong>Costo puesto en La Paz por taza</strong> = (mercadería + flete marítimo + gastos portuarios en Arica
            + transporte terrestre + seguro + tributos de importación + honorarios del despachante) ÷ tazas vendibles.
          </li>
          <li>
            Pida a su agente de carga y a su despachante las cifras de flete, seguro y aduana. No publicamos tarifas de
            flete porque cambian según la fecha, el volumen y la ruta.
          </li>
        </ol>
        <p>
          En los lotes por tonelada, la cantidad de piezas depende del surtido: calcule siempre con el número de piezas
          confirmado en la lista de empaque (
          <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">guía en inglés</Link>).
        </p>

        <h2>¿Comprar a importadoras en Bolivia o importar directo de proveedores chinos?</h2>
        <p>
          Quienes comparan <strong>importadoras en Bolivia</strong> frente a la compra directa a{" "}
          <strong>proveedores chinos</strong> suelen evaluar dos factores: capital mínimo y margen por docena. Para
          reposiciones inmediatas de una o dos cajas, el mayorista local resuelve la urgencia. En cambio, si usted
          abastece mercados mayoristas, cadenas gastronómicas o tiendas con <strong>ventas por mayor y menor</strong> y
          puede programar pedidos de <strong>productos en stock</strong> desde 6 cajas, 200 piezas por referencia o 1
          tonelada, cotizar directo con nuestro almacén de 6.000 m² en Chaozhou le permite conocer el precio real de
          origen en USD y trabajar con el agente de carga de su confianza vía Arica o Iquique.
        </p>

        <h2>Vajilla HORECA y tazas personalizadas para el mercado boliviano</h2>
        <ul>
          <li>
            <strong>Canal HORECA (hoteles, restaurantes, pensiones y catering):</strong> platos de porcelana blanca,
            bowls apilables, pocillos y lotes hoteleros por tonelada de alta rotación.
          </li>
          <li>
            <strong>Tazas de cerámica y pocillos en stock:</strong> modelos desde 200 piezas o cajas cerradas de 60
            unidades para cafeterías, bazares y distribuidores.
          </li>
          <li>
            <strong>Tazas personalizadas con logo (OEM / ODM) y cajas de regalo:</strong> las tazas de stock no incluyen
            recubrimiento para sublimación, pero fabricamos{" "}
            <Link href="/oem-odm/custom-ceramic-mugs/">tazas personalizadas con logo horneado (en inglés)</Link> para
            empresas y marcas, además de tazas en caja de regalo para el Día de la Madre, Día del Padre y Navidad.
          </li>
          <li>
            <strong>Lotes mixtos por tonelada:</strong> para importadores y mayoristas que revenden por docena en La
            Paz, El Alto, Cochabamba y Santa Cruz.
          </li>
        </ul>

        <div className={styles.labBox}>
          <h2>Calidad y reportes de laboratorio</h2>
          <p>
            Publicamos dos reportes de laboratorio de 2023: <strong>SGS CANHG2307611901</strong> (plato hondo de
            porcelana; plomo lixiviable &lt;0,1 mg/L y cadmio &lt;0,01 mg/L) y <strong>ZTS23090909ZRCR1</strong>{" "}
            (resultado &quot;Pass&quot; para las muestras enviadas). Cada reporte corresponde{" "}
            <strong>solo a las muestras analizadas</strong>. No es una certificación de todos los productos ni de cada
            lote de stock. Si su comprador o su despachante necesita un análisis del producto exacto, indíquelo al
            cotizar. <Link href="/factory/test-reports/">Ver reportes de laboratorio →</Link>
          </p>
        </div>
      </section>

      <SpanishRelatedLinks
        title="Más información"
        links={[
          { href: "/es/vajilla-de-porcelana-por-mayor/", label: "Vajilla de porcelana por mayor: platos, bowls y juegos" },
          { href: "/es/tazas-por-mayor/", label: "Tazas por mayor: precios por pieza y docena" },
          { href: "/es/vajilla-por-mayor/", label: "Vajilla y platos de loza por mayor" },
          { href: "/es/vajilla-por-tonelada/", label: "Vajilla por tonelada: lotes de stock" },
          { href: "/es/venezuela/", label: "Tazas y vajilla al mayor para Venezuela" },
          { href: "/JOZING-Stock-Ceramic-Catalog-2026.pdf", label: "Catálogo de stock 2026 (PDF)" },
        ]}
      />

      <SpanishFaqSection faqs={faqs} />

      <SpanishQuoteSection
        heading="Pida su cotización para Bolivia"
        intro="Escríbanos por WhatsApp o complete el formulario con su ciudad, los productos que le interesan y la cantidad aproximada (en cajas o toneladas). Le respondemos con disponibilidad, lista de empaque y precio."
        whatsappHref={pageWhatsApp}
        whatsappLabel="Cotizar por WhatsApp (+86 178 2590 7898)"
        checklist={[
          "Ciudad en Bolivia (La Paz, El Alto, Santa Cruz, Cochabamba, Oruro u otra) y puerto de tránsito si lo conoce (Arica / Iquique)",
          "Productos de interés (tazas, platos, bowls, juegos de café, cajas de regalo o lotes por tonelada)",
          "Cantidad aproximada (por ejemplo: 20 cajas o 5 toneladas)",
          "Indique si ya trabaja con agente de carga y despachante de aduana",
        ]}
        initialProduct="Importar vajilla y tazas a Bolivia"
      />

      <SpanishFooter
        englishHref="/stock/"
        englishLabel="All Ready Stock (English)"
        whatsappHref={pageWhatsApp}
      />
    </main>
  );
}
