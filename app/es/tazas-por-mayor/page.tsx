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

const pagePath = "/es/tazas-por-mayor/";
const pageTitle = "Tazas de Cerámica por Mayor | Tazones y Mugs | JOZING";
const pageDescription =
  "Tazas y tazones de cerámica por mayor desde China: precios publicados desde US$ 0,21 por taza, por docena y por caja. Stock para Argentina, Chile y Perú.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20vi%20la%20p%C3%A1gina%20Tazas%20por%20mayor%20%28jozing.com%2Fes%2Ftazas-por-mayor%2F%29%20y%20quiero%20cotizar.%20Pa%C3%ADs%3A%20___%20%2F%20Ciudad%20o%20puerto%3A%20___%20%2F%20Modelo%20o%20c%C3%B3digo%3A%20___%20%2F%20Cantidad%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      es: pagePath,
      en: "/stock/ceramic-mug-cup/",
      "x-default": "/stock/ceramic-mug-cup/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "es_LA",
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

const featuredMugs: EsFeaturedCard[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    title: "Tazas texturadas surtidas (300–350 ml)",
    note: "Desde US$ 0,21–0,23 por pieza (US$ 2,52–2,76 por docena calculado). Pedido mínimo desde 200 piezas, 50–55 unidades por caja.",
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    title: "Tazas 12 oz surtidas por caja de 60",
    note: "Venta directa desde 6 cajas (US$ 12,70–16,10 por caja, equivalente calculado a US$ 2,54–3,22 por docena).",
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    title: "Tazas 3D de animales (300–400 ml)",
    note: "Surtido para bazares y tiendas de regalo en cajas de 54 piezas (desde US$ 0,33–0,42 por pieza; US$ 22,68 por caja en el primer tramo).",
  },
];

const mugRows: EsProductRow[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Tazas texturadas surtidas",
    cells: ["300–350 ml", "0,23 · 0,22 · 0,21 por pieza", "200–1.999 · 2.000–9.999 · ≥10.000 piezas", "2,76 · 2,64 · 2,52", "50–55"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "Tazas 12 oz de stock",
    cells: ["350–400 ml", "0,24 · 0,22 · 0,21 por pieza", "1.000–2.999 · 3.000–9.999 · ≥10.000 piezas", "2,88 · 2,64 · 2,52", "Por confirmar"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Tazas 12 oz surtidas por caja",
    cells: ["350–400 ml", "16,10 · 14,60 · 13,40 · 12,70 por caja", "6–39 · 40–99 · 100–999 · ≥1.000 cajas", "3,22 · 2,92 · 2,68 · 2,54 (caja ÷ 60 × 12)", "60"],
  },
  {
    slug: "wholesale-10oz-black-glossy-ceramic-mugs-in-modern-textured-designs",
    label: "Tazas negras brillantes 10 oz",
    cells: ["300 ml", "0,25 · 0,24 por pieza", "200–1.999 · ≥2.000 piezas", "3,00 · 2,88", "Por confirmar"],
  },
  {
    slug: "wholesale-400-450-ml-round-belly-porcelain-coffee-mugs-with-color-matched-rims-handles",
    label: "Tazas panzonas con borde y asa de color",
    cells: ["400–450 ml", "0,42 por pieza", "≥200 piezas", "5,04", "Por confirmar"],
  },
  {
    slug: "color-block-ceramic-coffee-mugs-with-chunky-handles",
    label: "Tazas color block con asa gruesa",
    cells: ["301–400 ml", "0,45 · 0,42 · 0,37 por pieza", "200–1.999 · 2.000–4.999 · ≥5.000 piezas", "5,40 · 5,04 · 4,44", "Por confirmar"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Tazas 3D de animales",
    cells: ["300–400 ml", "0,42 · 0,38 · 0,33 por pieza", "1.000–9.999 · 10.000–29.999 · ≥30.000 piezas", "5,04 · 4,56 · 3,96", "54"],
  },
  {
    slug: "wholesale-350ml-white-porcelain-mugs-with-gold-rim-and-handles",
    label: "Tazas blancas con filete dorado",
    cells: ["350 ml", "0,60 por pieza", "≥500 piezas", "7,20", "Por confirmar"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Taza negra zodiaco con caja de regalo",
    cells: ["450 ml", "0,52 · 0,51 · 0,49 por pieza", "200–499 · 500–999 · ≥1.000 piezas", "6,24 · 6,12 · 5,88", "Por confirmar"],
  },
  {
    slug: "22oz-green-christmas-tree-ceramic-mug-with-snowflake-relief",
    label: "Taza navideña árbol 22 oz",
    cells: ["650 ml", "0,72 · 0,67 por pieza", "200–499 · ≥500 piezas", "8,64 · 8,04", "Por confirmar"],
  },
  {
    slug: "11oz-handmade-ins-style-ceramic-mug-saucer-set-with-underglaze-color",
    label: "Taza 11 oz con plato, estilo artesanal",
    cells: ["300 ml", "1,99 · 1,70 · 1,50 por set", "48–479 · 480–1.999 · 2.000–9.999 sets", "23,88 · 20,40 · 18,00", "48 sets"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Pocillo de café con plato",
    cells: ["220 ml", "0,45 · 0,40 · 0,35 por set", "200–999 · 1.000–4.999 · ≥5.000 sets", "5,40 · 4,80 · 4,20", "Por confirmar"],
  },
  {
    slug: "250ml-white-ceramic-coffee-cup-and-saucer-set-in-three-styles",
    label: "Taza blanca con plato, 3 estilos",
    cells: ["250 ml", "0,45 por set", "≥200 sets", "5,40", "Por confirmar"],
  },
];

const faqs: EsFaqItem[] = [
  {
    q: "¿Cuál es el pedido mínimo de tazas por mayor?",
    a: "Depende del modelo. La mayoría parte de 200 piezas, algunos de 500 o 1.000 piezas, y las tazas 12 oz surtidas se venden desde 6 cajas de 60 unidades. El mínimo de cada modelo figura en la tabla de precios. No vendemos por unidad.",
  },
  {
    q: "¿Puedo mezclar varios modelos de tazas en un mismo pedido?",
    a: "Sí, puedes pedir varios modelos en un mismo envío. Indica en tu consulta qué modelos quieres y si aceptas surtido de diseños; en la cotización confirmamos el mínimo por modelo y cómo se arma la carga.",
  },
  {
    q: "¿Cuánto tarda el envío a Buenos Aires, San Antonio o Callao?",
    a: "El tránsito marítimo desde China a los puertos del Pacífico y del Atlántico de Sudamérica normalmente toma varias semanas, según la naviera y la ruta. Tu forwarder confirma el plazo exacto. El tiempo de preparación y carga en China se confirma en la cotización.",
  },
  {
    q: "¿Los precios incluyen flete e impuestos?",
    a: "No. Son precios publicados en USD por pieza, set o caja. El Incoterm, el flete, el seguro y la disponibilidad se confirman en la cotización. Los aranceles e impuestos de importación dependen de tu país.",
  },
  {
    q: "¿Cuánto cuesta una docena de tazas?",
    a: "Según la lista publicada, una docena de tazas sueltas cuesta desde US$ 2,52 (tazas de 300–400 ml en los tramos de mayor volumen) hasta US$ 8,64 (taza navideña de 650 ml), antes de flete e impuestos. El precio por docena se calcula multiplicando el precio unitario por 12.",
  },
  {
    q: "¿Estas tazas sirven para sublimar?",
    a: "Las tazas de esta página no se ofrecen como tazas para sublimación, que necesitan un recubrimiento especial. Si quieres tazas con tu logo, consúltanos por la vía OEM y te confirmamos opciones, mínimo y plazo.",
  },
  {
    q: "¿Tienen informes de seguridad alimentaria?",
    a: "Publicamos los informes SGS CANHG2307611901 y ZTS23090909ZRCR1, de 2023. Corresponden a las muestras analizadas y no certifican todos los productos ni cada lote. Si tu mercado lo exige, solicita un ensayo actualizado del modelo que vas a comprar; la posibilidad, el costo y el plazo se confirman en la cotización.",
  },
];

export default function TazasPorMayorPage() {
  const heroProduct = getEsProduct("manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs");
  return (
    <main lang="es" className={styles.page}>
      <SpanishStructuredData
        pagePath={pagePath}
        pageName="Tazas de cerámica por mayor desde China"
        faqs={faqs}
        productSlugs={mugRows.map((r) => r.slug)}
      />
      <SpanishHeader currentPath={pagePath} />

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>PROVEEDOR B2B EN CHAOZHOU, CHINA → SUDAMÉRICA</p>
          <h1>Tazas de cerámica por mayor: tazones, mugs y tazas blancas desde China</h1>
          <p className={styles.badges}>Precios publicados · Stock disponible · Por caja o por contenedor</p>
          <p>
            Somos JOZING Ceramics (Xiamen Jozing Industrial Co., Ltd.), proveedor B2B de vajilla de cerámica con
            almacén de 6.000 m² en Chao&apos;an, Chaozhou (Guangdong, China). Vendemos <strong>tazas por mayor</strong> a
            importadoras, distribuidores y mayoristas de Argentina, Chile y Perú: mugs para café, tazones para el
            desayuno, tazas con plato y tazas con caja de regalo. Publicamos el precio de cada modelo para que puedas
            comparar antes de escribirnos.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Cotizar tazas por WhatsApp ↗
            </a>
            <a href="#cotizar" className={styles.secondaryButton}>
              Formulario B2B →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Descargar catálogo PDF
            </a>
          </div>
          <p className={styles.heroCaption}>
            Vendemos solo por mayor: no hay venta por unidad. El mínimo depende del modelo (desde 200 piezas o 6 cajas)
            y figura en la tabla.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Tazas y tazones de cerámica al por mayor en stock JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Referencia {heroProduct.code}: tazas texturadas de 300–350 ml desde US$ 0,21–0,23 por pieza.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Modelos destacados de tazas y mugs en stock</h2>
        <SpanishFeaturedCards items={featuredMugs} pagePath={pagePath} />

        <h2>Tazas precios: lista de precios por mayor</h2>
        <p>
          Si buscas <strong>tazas precios</strong> para reventa, esta es la lista de referencia. En Argentina, Chile y
          Perú muchos mayoristas comparan por docena, por eso agregamos el <strong>precio por docena</strong>,
          calculado como precio unitario × 12.
        </p>
        <p className={styles.disclaimer}>
          Precio publicado en USD; Incoterm, flete y disponibilidad se confirman en la cotización.
        </p>

        <SpanishPriceTable
          ariaLabel="Lista de precios de tazas de cerámica por mayor"
          pagePath={pagePath}
          headers={[
            "Modelo (código)",
            "Capacidad",
            "Precio publicado (USD)",
            "Cantidad por tramo",
            "Precio por docena (calculado)",
            "Unidades por caja",
          ]}
          rows={mugRows}
        />

        <p>
          <strong>Precio por caja (calculado):</strong> las tazas 3D de animales a US$ 0,42 × 54 piezas = US$ 22,68 por
          caja. Las tazas 12 oz surtidas se venden directamente por caja de 60 unidades. La disponibilidad actual, las
          fotos del lote y las unidades por caja de los demás modelos se confirman al cotizar.
        </p>
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Tazas y tazones blancos por mayor</h2>
              <p>
                Las <strong>tazas de cerámica blanca por mayor</strong> y los <strong>tazones blancos por mayor</strong>{" "}
                son la base de cafeterías, hoteles y servicios de catering porque combinan con cualquier vajilla. Hoy
                publicamos dos opciones en blanco:
              </p>
              <ul>
                <li>
                  <strong>Tazas blancas de 350 ml con filete dorado</strong> (JZ-A11000036276894), desde 500 piezas.
                </li>
                <li>
                  <strong>Tazas blancas de 250 ml con plato</strong>, en tres estilos (JZ-A11000037791868), desde 200
                  sets.
                </li>
              </ul>
              <p>
                ¿Necesitas tazas blancas lisas, sin decoración? Consúltanos por WhatsApp para revisar qué lotes blancos
                lisos hay disponibles en almacén en este momento. Si quieres tazas con tu logo o tu marca, eso se
                trabaja por la vía{" "}
                <Link href="/oem-odm/custom-ceramic-mugs/">OEM de tazas personalizadas (en inglés)</Link>; el mínimo y
                el plazo se confirman en la cotización.
              </p>
            </div>

            <div className={styles.infoBox}>
              <h2>Tazas lindas y mugs 3D para bazares y tiendas de regalo</h2>
              <p>
                Para bazares, tiendas de regalo y cotillón, los <strong>mugs lindos</strong> rotan rápido. Tenemos{" "}
                <strong>tazas 3D de animales</strong> de 300–400 ml en cajas de 54 piezas,{" "}
                <strong>tazas color block</strong> con asa gruesa, <strong>tazas panzonas</strong> con borde y asa del
                mismo color, y <strong>tazas negras brillantes</strong> de 10 oz con relieve.
              </p>
              <p>
                Si vendes en Once (Buenos Aires), Meiggs o Patronato (Santiago) o Mesa Redonda (Lima), un surtido de
                varios diseños te ayuda a armar exhibición con un solo pedido. Confírmanos si aceptas surtido y lo
                indicamos en la cotización.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section}>
        <h2>Tazas con caja de regalo: calendario de temporadas</h2>
        <p>
          Las <strong>tazas con caja de regalo</strong> se venden sobre todo en fechas especiales. La{" "}
          <strong>taza negra zodiaco de 450 ml</strong> (JZ-A1601772740165) se publica con caja de regalo con
          constelación dorada. Confirma en la cotización el empaque incluido y qué otros modelos pueden despacharse con
          caja individual.
        </p>

        <div className={styles.tableWrap} role="region" aria-label="Calendario comercial de tazas de regalo" tabIndex={0}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Fecha comercial</th>
                <th scope="col">Países</th>
                <th scope="col">Fecha en 2027</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Día de la Madre (segundo domingo de mayo)</td>
                <td>Chile y Perú</td>
                <td>9 de mayo de 2027</td>
              </tr>
              <tr>
                <td>Día del Padre (tercer domingo de junio)</td>
                <td>Argentina, Chile y Perú</td>
                <td>20 de junio de 2027</td>
              </tr>
              <tr>
                <td>Día de la Madre (tercer domingo de octubre)</td>
                <td>Argentina</td>
                <td>17 de octubre de 2027</td>
              </tr>
              <tr>
                <td>Navidad</td>
                <td>Argentina, Chile y Perú</td>
                <td>25 de diciembre</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Para <strong>tazas día del padre por mayor</strong> o <strong>tazas día de la madre por mayor</strong>,
          calcula hacia atrás: preparación y carga en China (se confirma en la cotización) + tránsito marítimo hasta
          Buenos Aires, San Antonio/Valparaíso o Callao (normalmente varias semanas; lo confirma tu forwarder) +
          despacho de aduana + distribución local. Por eso conviene consultar con varios meses de anticipación.
        </p>

        <h2>Para mayoristas de Once, Meiggs, Patronato y Mesa Redonda</h2>
        <p>
          Si compras <strong>tazas por mayor</strong> a un importador local para revender en Once, Meiggs, Patronato o
          Mesa Redonda, importar directo desde China puede bajar tu costo por docena. La cuenta es simple: compara tu
          precio actual por docena con nuestro precio publicado (por ejemplo, US$ 2,52–2,76 por docena en las tazas
          texturadas de 300–350 ml) <strong>más</strong> flete, seguro, aranceles, impuestos y gastos de despacho de tu
          país. Si después de esos costos el número te sirve, te armamos la cotización con el Incoterm indicado.
        </p>

        <div className={styles.infoGrid}>
          <div className={styles.infoBox}>
            <h3>Tazas al mayor para Venezuela</h3>
            <p>
              ¿Compras desde Caracas, Valencia, Maracay, Barquisimeto o Maracaibo? Revisa nuestra guía específica de{" "}
              <Link href="/es/venezuela/">tazas, pocillos para café y vajilla al mayor para Venezuela</Link> con precios
              en USD por caja para carga consolidada (LCL) hacia La Guaira, Puerto Cabello y Maracaibo.
            </p>
          </div>
          <div className={styles.infoBox}>
            <h3>Envío de tazas a Bolivia vía Arica e Iquique</h3>
            <p>
              Atendemos pedidos de mayoristas en La Paz, El Alto, Santa Cruz y Cochabamba. Consulta rutas referenciales,
              documentos y ejemplos de costo por caja en{" "}
              <Link href="/es/importar-vajilla-de-china-a-bolivia/">
                Cómo importar vajilla y tazas de China a Bolivia
              </Link>
              .
            </p>
          </div>
        </div>

        <div className={styles.labBox}>
          <h2>Calidad e informes de laboratorio</h2>
          <p>
            Publicamos dos informes de laboratorio de 2023: <strong>SGS CANHG2307611901</strong> (plato hondo de
            porcelana; plomo lixiviable &lt;0,1 mg/L y cadmio &lt;0,01 mg/L) y <strong>ZTS23090909ZRCR1</strong>{" "}
            (resultado «Pass» para las muestras enviadas, entre ellas un cuerpo de taza blanca). Cada informe
            corresponde solo a las muestras analizadas: <strong>no es una certificación de todos los productos ni de cada lote</strong>.
            Si tu mercado exige un ensayo del modelo exacto, pídelo antes de cerrar el pedido.{" "}
            <Link href="/factory/test-reports/">Ver informes originales →</Link>
          </p>
        </div>
      </section>

      <SpanishRelatedLinks
        links={[
          { href: "/es/vajilla-por-mayor/", label: "Vajilla por mayor: platos, bowls y pocillos" },
          { href: "/es/vajilla-por-tonelada/", label: "Vajilla por tonelada para importadoras" },
          { href: "/es/vajilla-de-porcelana-por-mayor/", label: "Vajilla y platos de porcelana al mayor" },
          { href: "/es/importar-vajilla-de-china-a-bolivia/", label: "Cómo importar vajilla y tazas a Bolivia" },
          { href: "/es/venezuela/", label: "Tazas y pocillos al mayor para Venezuela" },
          { href: "/JOZING-Stock-Ceramic-Catalog-2026.pdf", label: "Catálogo de stock 2026 (PDF)" },
        ]}
      />

      <SpanishFaqSection faqs={faqs} />

      <SpanishQuoteSection
        heading="Pide tu cotización de tazas por mayor"
        intro="Te respondemos con stock actual, fotos recientes del almacén, precio por tramo, unidades por caja e Incoterm."
        whatsappHref={pageWhatsApp}
        whatsappLabel="Escríbenos por WhatsApp"
        checklist={[
          "País y ciudad o puerto de destino (Buenos Aires, San Antonio/Valparaíso, Callao, Arica, etc.)",
          "Producto o código de referencia (por ejemplo, STOCK · 10 o JZ-A11000037694588)",
          "Cantidad requerida (piezas, cajas o contenedor)",
          "Indica si aceptas surtido de diseños (Sí / No)",
        ]}
        initialProduct="Tazas de cerámica por mayor"
      />

      <SpanishFooter
        englishHref="/stock/ceramic-mug-cup/"
        englishLabel="Wholesale Ceramic Mugs (English)"
        whatsappHref={pageWhatsApp}
      />
    </main>
  );
}
