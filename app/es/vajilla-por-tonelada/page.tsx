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

const pagePath = "/es/vajilla-por-tonelada/";
const pageTitle = "Vajilla por Tonelada para Importadoras | Lotes | JOZING";
const pageDescription =
  "¿Tienes una importadora por mayor? Lotes de vajilla por tonelada desde China: cerámica blanca surtida por tramos de peso. Pide fotos y packing list por WhatsApp.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20vi%20la%20p%C3%A1gina%20Vajilla%20por%20tonelada%20%28jozing.com%2Fes%2Fvajilla-por-tonelada%2F%29%20y%20quiero%20cotizar%20un%20lote.%20Pa%C3%ADs%3A%20___%20%2F%20Ciudad%20o%20puerto%3A%20___%20%2F%20Lote%20o%20c%C3%B3digo%3A%20___%20%2F%20Toneladas%3A%20___%20%2F%20%C2%BFAcepto%20surtido%3F%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      es: pagePath,
      en: "/stock/hot-sale-by-ton-carton/",
      "x-default": "/stock/hot-sale-by-ton-carton/",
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

const featuredLots: EsFeaturedCard[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    title: "Vajilla blanca surtida (STOCK · 15)",
    note: "Platos, bowls y fuentes blancos surtidos a US$ 258/t para 1–9 t, US$ 242/t para 10–27 t y US$ 228/t a partir de 28 t.",
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    title: "Vajilla blanca hotelera por tonelada",
    note: "Lote de porcelana blanca con platos, bowls y fuentes para distribución HORECA (US$ 435–460/t).",
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    title: "Cerámica de colores surtida (STOCK · 13)",
    note: "Mezcla de tazas, bowls y platos de colores (60–70 piezas por caja; US$ 529–588/t).",
  },
];

const whiteTonRows: EsProductRow[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Vajilla blanca surtida: platos, bowls y fuentes",
    cells: ["Platos, bowls y fuentes blancos, surtidos", "258 · 242 · 228", "1–9 · 10–27 · ≥28", "Por confirmar"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Vajilla blanca grande surtida",
    cells: ["Platos, bowls y piezas blancas surtidas", "299 · 284 · 269", "1–14 · 15–27 · ≥28", "60–70"],
  },
  {
    slug: "wholesale-white-ceramic-plates-and-serving-dishes-by-the-ton",
    label: "Platos y fuentes blancos",
    cells: ["Medidas y formas surtidas", "430 · 420 · 410 (por tonelada métrica)", "1–4 · 5–99 · ≥100", "Por confirmar"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Platos blancos surtidos de 8 a 16\"",
    cells: ["Platos de 8–16\", formas surtidas", "430 · 418 · 398", "1–27 · 28–99 · ≥100", "Por confirmar"],
  },
  {
    slug: "factory-direct-large-14-20-inch-porcelain-white-serving-platters-stocked-sell-by-ton",
    label: "Fuentes blancas grandes de 14 a 20\"",
    cells: ["Fuentes de 14–20\"", "430 · 420 · 410", "1–14 · 15–27 · ≥28", "Por confirmar"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Vajilla blanca hotelera",
    cells: ["Platos, bowls y fuentes", "460 · 450 · 435", "1–27 · 28–99 · ≥100", "Por confirmar"],
  },
  {
    slug: "white-porcelain-baking-dishes-mixed-stock-by-the-ton",
    label: "Fuentes para horno blancas surtidas",
    cells: ["Formas redondas y rectangulares", "471 · 456 · 441", "1–14 · 15–27 · ≥28", "30–35"],
  },
];

const colorTonRows: EsProductRow[] = [
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Vajilla negra",
    cells: ["Piezas negras surtidas", "515 · 485 · 455", "1–14 · 15–27 · ≥28", "Por confirmar"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Cerámica de colores surtida",
    cells: ["Tazas, bowls y platos de colores", "588 · 559 · 529", "1–4 · 5–27 · ≥28", "60–70"],
  },
  {
    slug: "unbeatable-bulk-pricing-porcelain-stackable-baking-pans-mixed-sale-by-ton",
    label: "Fuentes para horno apilables surtidas",
    cells: ["Fuentes para horno apilables", "609 · 594 · 565", "1–9 · 10–27 · ≥28", "Por confirmar"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Pocillos de espresso con plato, 90 ml",
    cells: ["Tazas de 90 ml con plato", "808,80 · 779,40 · 735,30", "1–27 · 28–99 · ≥100", "Por confirmar"],
  },
  {
    slug: "assorted-ceramic-espresso-cup-and-saucer-sets-by-the-ton",
    label: "Tazas de café con plato surtidas",
    cells: ["Tazas de 150 y 200 ml con plato", "821 · 806 · 791", "1–9 · 10–27 · ≥28", "Por confirmar"],
  },
  {
    slug: "luxury-gold-rim-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Vajilla con filete dorado surtida",
    cells: ["Piezas con filete dorado", "999 · 988 · 975", "1–9 · 10–27 · ≥28", "60–70"],
  },
  {
    slug: "wholesale-hand-painted-mixed-ceramic-dinnerware-by-the-ton",
    label: "Vajilla pintada a mano surtida",
    cells: ["Piezas pintadas a mano", "1.045 · 1.015", "1–9 · ≥10", "50–60"],
  },
  {
    slug: "wholesale-price-ready-stock-mix-gold-inlay-luxury-porcelain-ceramic-tableware-set-sell-by-ton",
    label: "Vajilla con incrustación dorada surtida",
    cells: ["Piezas con decoración dorada", "1.172 · 1.128 · 1.100", "1–4 · 5–9 · ≥10", "Por confirmar"],
  },
];

const cartonLotRows: EsProductRow[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Tazas 12 oz surtidas",
    cells: ["16,10 · 14,60 · 13,40 · 12,70", "6–39 · 40–99 · 100–999 · ≥1.000", "60 tazas"],
  },
  {
    slug: "romantic-heart-lace-pink-ceramic-dessert-plate-set-sell-by-cartons",
    label: "Set de platos de postre rosa con corazones",
    cells: ["24 · 23 · 22", "6–99 · 100–299 · ≥300", "Por confirmar"],
  },
];

const faqs: EsFaqItem[] = [
  {
    q: "¿Qué significa comprar vajilla por tonelada?",
    a: "Significa que el precio se fija por peso del lote y no por pieza. El lote puede ser surtido (platos, bowls, fuentes, tazas) o de un tipo de pieza. Antes de comparar, confirma si el peso es neto (solo cerámica) o bruto (con cajas y embalaje).",
  },
  {
    q: "¿Cuál es la compra mínima?",
    a: "Los lotes por tonelada parten de 1 tonelada, y el precio baja en los tramos de mayor volumen. Los lotes que se venden por caja parten de 6 cajas. No vendemos por unidad.",
  },
  {
    q: "¿Cuántas piezas trae una tonelada de vajilla?",
    a: "Depende del tipo de pieza: una tonelada de fuentes grandes trae muchas menos piezas que una de pocillos o tazas. El número real figura en el packing list del lote que cotizas.",
  },
  {
    q: "¿El precio por tonelada incluye flete e impuestos?",
    a: "No. Es un precio publicado en USD. El Incoterm, el flete y la disponibilidad se confirman en la cotización; los aranceles e impuestos dependen de tu país y no se incluyen salvo acuerdo expreso.",
  },
  {
    q: "¿Puedo ver fotos del lote antes de comprar?",
    a: "Sí. Te enviamos fotos recientes y el detalle del lote: piezas por caja, cantidad de cajas, peso neto y peso bruto. Las fotos de la web son referencias de catálogo.",
  },
  {
    q: "¿Envían a Bolivia?",
    a: "Sí, cotizamos envíos a Bolivia. La carga normalmente entra por un puerto chileno como Arica o Iquique y sigue por tierra. Indícanos la ciudad final y, si ya lo conoces, el puerto de tránsito.",
  },
  {
    q: "¿Los lotes tienen informes de laboratorio?",
    a: "Publicamos los informes SGS CANHG2307611901 y ZTS23090909ZRCR1, de 2023, que corresponden solo a las muestras analizadas. No cubren automáticamente un lote surtido. Si tu mercado lo exige, solicita un ensayo actualizado antes de comprar.",
  },
];

export default function VajillaPorToneladaPage() {
  const heroProduct = getEsProduct("wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters");
  const allSlugs = [...whiteTonRows, ...colorTonRows, ...cartonLotRows].map((r) => r.slug);

  return (
    <main lang="es" className={styles.page}>
      <SpanishStructuredData
        pagePath={pagePath}
        pageName="Lotes de vajilla por tonelada para importadoras y mayoristas"
        faqs={faqs}
        productSlugs={allSlugs}
      />
      <SpanishHeader currentPath={pagePath} />

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>CHINA → IMPORTADORAS Y DISTRIBUIDORES MAYORISTAS</p>
          <h1>Lotes de vajilla por tonelada para importadoras y mayoristas</h1>
          <p className={styles.badges}>Compra B2B · Lotes desde 1 tonelada · Sin venta por unidad</p>
          <p>
            Si tienes una <strong>importadora por mayor</strong>, eres distribuidor mayorista o abasteces a bazares y
            restaurantes, comprar <strong>vajilla por tonelada</strong> te permite cotizar un lote completo y comparar
            su costo por pieza con el de comprar modelo por modelo. En JOZING Ceramics (Xiamen Jozing Industrial Co.,
            Ltd., registrada en 2017; trabajamos con cerámica desde 2003) vendemos <strong>lotes de vajilla</strong> de
            stock desde nuestro almacén de 6.000 m² en Chao&apos;an, Chaozhou (Guangdong, China): platos, bowls, fuentes
            y tazas, surtidos o por tipo de pieza.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Pedir fotos y precio por WhatsApp ↗
            </a>
            <a href="#cotizar" className={styles.secondaryButton}>
              Solicitar cotización →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Descargar catálogo PDF
            </a>
          </div>
          <p className={styles.heroCaption}>
            Enviamos fotos actuales, piezas por caja, peso neto de cerámica y peso bruto con embalaje antes de cerrar el
            pedido.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Lote de vajilla blanca de cerámica por tonelada JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Referencia {heroProduct.code}: lote de porcelana blanca hotelera (platos, bowls y fuentes) desde US$
            435–460/t.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Lotes destacados para compra a granel</h2>
        <SpanishFeaturedCards items={featuredLots} pagePath={pagePath} />

        <h2>Lotes disponibles y precio por tonelada</h2>
        <p className={styles.disclaimer}>
          Precio publicado en USD; Incoterm, flete y disponibilidad se confirman en la cotización. El precio baja según
          el tramo de toneladas.
        </p>

        <h3>Vajilla blanca</h3>
        <SpanishPriceTable
          ariaLabel="Precios por tonelada de lotes de vajilla blanca"
          pagePath={pagePath}
          headers={[
            "Lote (código)",
            "Contenido",
            "Precio publicado por tonelada (USD)",
            "Tramo (toneladas)",
            "Piezas por caja",
          ]}
          rows={whiteTonRows}
        />

        <h3>Color, negro, tazas y líneas decoradas</h3>
        <SpanishPriceTable
          ariaLabel="Precios por tonelada de lotes de cerámica de colores y decorada"
          pagePath={pagePath}
          headers={[
            "Lote (código)",
            "Contenido",
            "Precio publicado por tonelada (USD)",
            "Tramo (toneladas)",
            "Piezas por caja",
          ]}
          rows={colorTonRows}
        />

        <h3>Si prefieres comprar por caja</h3>
        <SpanishPriceTable
          ariaLabel="Lotes de vajilla y tazas disponibles por caja"
          pagePath={pagePath}
          headers={["Lote (código)", "Precio publicado por caja (USD)", "Tramo (cajas)", "Piezas por caja"]}
          rows={cartonLotRows}
        />

        <p>
          Las fotos de cada ficha son referencias de catálogo. La disponibilidad cambia: pide fotos recientes y el
          listado del lote actual. ¿Necesitas platos de un solo modelo y medida? Revisa la lista de{" "}
          <Link href="/es/vajilla-por-mayor/">vajilla por mayor con precio por pieza y por docena</Link>.
        </p>
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>¿Cuántas piezas trae una tonelada?</h2>
              <p>
                Depende del lote. Una tonelada de fuentes grandes tiene muchas menos piezas que una tonelada de pocillos
                o tazas chicas. Por eso no calculamos con un peso promedio inventado: el número real sale del{" "}
                <strong>packing list</strong> de cada lote.
              </p>
              <ul>
                <li>
                  <strong>Piezas por tonelada:</strong> se confirman en el packing list de cada lote según las formas y
                  tamaños incluidos.
                </li>
                <li>
                  <strong>Proporción de platos, bowls y tazas:</strong> varía según el lote surtido disponible; enviamos
                  fotos recientes y el detalle antes de cerrar el pedido.
                </li>
                <li>
                  <strong>Peso neto y peso bruto:</strong> el peso neto es solo la cerámica; el peso bruto suma cajas y
                  material de protección. Antes de comparar precios, confirma en la cotización sobre qué peso se
                  factura.
                </li>
                <li>
                  <strong>Calidad:</strong> pide el criterio de calidad del lote y las fotos actuales antes del
                  embarque.
                </li>
              </ul>
            </div>

            <div className={styles.infoBox}>
              <h2>Del precio por tonelada al precio por pieza</h2>
              <p>
                La fórmula es simple: <strong>Costo por pieza = precio total de la mercadería ÷ piezas vendibles</strong>
              </p>
              <p>
                <em>Ejemplo con un precio publicado:</em> 10 toneladas del lote STOCK · 15 a US$ 242/t suman US$ 2.420
                de mercadería. Si el packing list confirma N piezas vendibles, tu costo por pieza es 2.420 ÷ N, antes de
                flete e impuestos.
              </p>
              <p>
                <em>Ejemplo ilustrativo (no es una oferta):</em> un lote de US$ 600 con 2.000 piezas vendibles cuesta
                US$ 0,30 por pieza. Si solo 1.900 piezas son vendibles, el costo sube a unos US$ 0,316 por pieza.
              </p>
              <p>
                Para el <strong>costo puesto en destino</strong>, suma embalaje, inspección, transporte interno, flete,
                seguro, gastos en destino y tributos de importación, y divide de nuevo por las piezas vendibles. Más
                detalles en nuestra{" "}
                <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">
                  guía de precio por tonelada a precio por pieza (en inglés)
                </Link>
                .
              </p>
            </div>
          </div>

          <div className={styles.infoBox}>
            <h2>Mira nuestro almacén en Chao&apos;an, Chaozhou</h2>
            <p>
              Preparamos y consolidamos los lotes desde nuestras instalaciones de 6.000 m² en Chaozhou, Guangdong.
              Puedes ver videos reales de carga y selección de stock en nuestro canal oficial de{" "}
              <a
                href="https://www.youtube.com/@jozingstockceramic"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.textLink}
              >
                YouTube (@jozingstockceramic) ↗
              </a>{" "}
              y en{" "}
              <a
                href="https://www.instagram.com/jozingstockceramic"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.textLink}
              >
                Instagram (@jozingstockceramic) ↗
              </a>
              , o pedir por WhatsApp un video fechado del lote que estás evaluando.
            </p>
          </div>
        </section>
      </div>

      <section className={styles.section}>
        <h2>Envío por país, FOB y CIF</h2>
        <p>La cotización indica siempre el Incoterm. Los dos más usados:</p>
        <ul>
          <li>
            <strong>FOB (puerto de China):</strong> el precio cubre la mercadería cargada a bordo en el puerto de
            embarque. El flete marítimo, el seguro y los gastos en destino corren por tu cuenta o la de tu forwarder.
          </li>
          <li>
            <strong>CIF (puerto de destino):</strong> el precio incluye flete y seguro hasta el puerto de destino. Los
            gastos en destino, los aranceles y los impuestos siguen a cargo del importador.
          </li>
        </ul>
        <p>
          El puerto de embarque en China y los Incoterms disponibles para cada lote se confirman en la cotización según
          el volumen y la ruta.
        </p>

        <div className={styles.tableWrap} role="region" aria-label="Puertos y rutas habituales en Sudamérica" tabIndex={0}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">País</th>
                <th scope="col">Puerto o ruta habitual</th>
                <th scope="col">Qué indicar en tu consulta</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Perú</td>
                <td>Callao</td>
                <td>Ciudad final si no es Lima</td>
              </tr>
              <tr>
                <td>Chile</td>
                <td>San Antonio o Valparaíso</td>
                <td>Puerto preferido</td>
              </tr>
              <tr>
                <td>Argentina</td>
                <td>Buenos Aires</td>
                <td>Puerto y ciudad final</td>
              </tr>
              <tr>
                <td>Bolivia</td>
                <td>Normalmente vía puertos chilenos como Arica o Iquique, con tránsito terrestre</td>
                <td>Ciudad final y, si ya lo conoces, el puerto de tránsito</td>
              </tr>
              <tr>
                <td>Venezuela, Ecuador, Colombia</td>
                <td>Puerto que indiques (La Guaira, Puerto Cabello, Maracaibo, Guayaquil, Buenaventura, etc.)</td>
                <td>Puerto o ciudad de entrega</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          El tránsito marítimo desde China hasta los puertos del Pacífico y del Atlántico de Sudamérica normalmente toma
          varias semanas; tu forwarder confirma el plazo según la naviera. El tiempo de preparación y carga se confirma
          en la cotización. Para planificar un contenedor mixto, revisa la{" "}
          <Link href="/guides/ceramic-container-loading-guide/">guía de carga de contenedores (en inglés)</Link>.
        </p>

        <h2>Cómo cotizamos un lote</h2>
        <ol>
          <li>
            <strong>Cuéntanos qué necesitas:</strong> tipo de piezas, toneladas, país y puerto o ciudad de destino, y si
            aceptas surtido de diseños. Si necesitas reponer el mismo modelo, indícalo.
          </li>
          <li>
            <strong>Revisa el lote:</strong> te enviamos fotos recientes y el detalle del lote: piezas vendibles por
            caja, cantidad de cajas, peso neto de la cerámica y peso bruto con embalaje.
          </li>
          <li>
            <strong>Confirma el costo de importación:</strong> la cotización indica el Incoterm. Flete, seguro,
            aranceles e impuestos dependen del destino y no se incluyen salvo acuerdo expreso. Si quieres, puedes pedir
            apoyo para una inspección antes del embarque.
          </li>
        </ol>

        <div className={styles.labBox}>
          <h2>Informes de laboratorio</h2>
          <p>
            Publicamos dos informes de 2023: <strong>SGS CANHG2307611901</strong> (plato hondo de porcelana; plomo
            lixiviable &lt;0,1 mg/L y cadmio &lt;0,01 mg/L) y <strong>ZTS23090909ZRCR1</strong> (resultado «Pass» para
            las muestras enviadas). Corresponden solo a esas muestras:{" "}
            <strong>un informe de un plato no cubre un contenedor surtido de tazas, bowls y platos decorados</strong>. Si
            tu mercado lo exige, confirma si el lote está cubierto o solicita un ensayo actualizado antes de comprar.{" "}
            <Link href="/factory/test-reports/">Ver informes →</Link>
          </p>
        </div>
      </section>

      <SpanishRelatedLinks
        links={[
          { href: "/es/tazas-por-mayor/", label: "Tazas por mayor: tazones, mugs y cajas de regalo" },
          { href: "/es/vajilla-por-mayor/", label: "Vajilla por mayor: platos, bowls y pocillos por docena" },
          { href: "/es/vajilla-de-porcelana-por-mayor/", label: "Vajilla y platos de porcelana al mayor" },
          { href: "/es/importar-vajilla-de-china-a-bolivia/", label: "Cómo importar vajilla de China a Bolivia" },
          { href: "/es/venezuela/", label: "Tazas, pocillos y vajilla al mayor para Venezuela" },
          { href: "/JOZING-Stock-Ceramic-Catalog-2026.pdf", label: "Catálogo de stock 2026 (PDF)" },
        ]}
      />

      <SpanishFaqSection faqs={faqs} />

      <SpanishQuoteSection
        heading="Solicita fotos y precio por tonelada"
        intro="Indica el código del lote, las toneladas o cajas buscadas y el puerto de destino para recibir fotos actuales y packing list."
        whatsappHref={pageWhatsApp}
        whatsappLabel="Pedir fotos y cotización por WhatsApp"
        checklist={[
          "País y puerto o ciudad de destino (Callao, San Antonio, Buenos Aires, Arica/La Paz, La Guaira, etc.)",
          "Código del lote (por ejemplo, STOCK · 15 o JZ-A1601694009977)",
          "Cantidad requerida (toneladas, cajas o contenedor 20GP / 40HQ)",
          "Confirmar si aceptas surtido de diseños o si requieres reposición de un mismo modelo",
        ]}
        initialProduct="Lotes de vajilla por tonelada"
      />

      <SpanishFooter
        englishHref="/stock/hot-sale-by-ton-carton/"
        englishLabel="Ceramic Stock Lots by Ton (English)"
        whatsappHref={pageWhatsApp}
      />
    </main>
  );
}
