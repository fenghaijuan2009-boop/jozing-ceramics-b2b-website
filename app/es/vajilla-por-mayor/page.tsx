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

const pagePath = "/es/vajilla-por-mayor/";
const pageTitle = "Vajilla por Mayor desde China | Platos de Loza | JOZING";
const pageDescription =
  "Vajilla y platos de loza por mayor de China: platos desde US$ 0,17, bowls, pocillos y vajilla blanca hotelera. Precio por docena para Argentina, Chile y Perú.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20vi%20la%20p%C3%A1gina%20Vajilla%20por%20mayor%20%28jozing.com%2Fes%2Fvajilla-por-mayor%2F%29%20y%20quiero%20cotizar.%20Pa%C3%ADs%3A%20___%20%2F%20Ciudad%20o%20puerto%3A%20___%20%2F%20Modelo%20o%20c%C3%B3digo%3A%20___%20%2F%20Cantidad%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      es: pagePath,
      en: "/stock/ceramic-plates/",
      "x-default": "/stock/ceramic-plates/",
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

const featuredItems: EsFeaturedCard[] = [
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    title: "Plato llano blanco brillante 23,5 cm (9,3\")",
    note: "US$ 0,34–0,38 por pieza (US$ 4,08–4,56 por docena calculado). Desde 200 piezas para restaurantes, hoteles y distribuidores.",
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    title: "Línea blanca acanalada para hotel",
    note: "Platos de 8,1\" (US$ 0,22) y 10,2\" (US$ 0,42) más pocillo de 4,7\" (US$ 0,65), desde 200 piezas por medida.",
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    title: "Set vintage blanco con relieve 8\" + 10\"",
    note: "Set de 2 platos ideal para bodas, banquetes y alquiler de vajilla: US$ 0,70–0,90 por set (desde 200 sets).",
  },
];

const flatPlateRows: EsProductRow[] = [
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Platos blancos lisos y divididos",
    cells: ["16,5 cm · 20 cm", "0,17–0,23 por pieza, según variante", "≥200 piezas", "2,04–2,76"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Platos blancos acanalados para hotel",
    cells: ["8,1\" (≈20,6 cm) · 10,2\" (≈25,9 cm)", "0,22 · 0,42 por pieza", "≥200 piezas", "2,64 · 5,04"],
  },
  {
    slug: "square-white-ceramic-dinnerware-plate-set",
    label: "Platos cuadrados blancos",
    cells: ["5,7\" · 7,5\" · 10,6\" (≈14,5 · 19 · 27 cm)", "0,21 · 0,32 · 0,56 por pieza", "300 por medida", "2,52 · 3,84 · 6,72"],
  },
  {
    slug: "8inch-flower-shaped-ceramic-plates-in-four-colors",
    label: "Platos en forma de flor, 4 colores",
    cells: ["≈20 cm", "0,27 por pieza", "≥200 piezas", "3,24"],
  },
  {
    slug: "wholesale-white-porcelain-beaded-rim-plates-bowls-and-oval-platters",
    label: "Platos blancos con borde de perlas",
    cells: ["8,3\" (≈21 cm) · 9,8\" (≈25 cm)", "0,32 · 0,43 por pieza", "≥200 piezas", "3,84 · 5,16"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Plato llano blanco brillante 9,3\"",
    cells: ["23,5 cm", "0,38 · 0,36 · 0,34 por pieza", "200–999 · 1.000–4.999 · ≥5.000 piezas", "4,56 · 4,32 · 4,08"],
  },
  {
    slug: "wholesale-8-5-inch-scalloped-ceramic-plates-sunburst-texture-in-6-colors",
    label: "Platos festoneados 8,5\", 6 colores",
    cells: ["8,5\" (≈21,6 cm)", "0,37 · 0,36 · 0,34 por pieza", "200–999 · 1.000–4.999 · ≥5.000 piezas", "4,44 · 4,32 · 4,08"],
  },
  {
    slug: "baroque-white-ceramic-plates-with-embossed-scroll-and-beaded-rim",
    label: "Platos blancos barrocos con relieve",
    cells: ["21 cm · 27 cm", "0,37–0,56 por pieza, según medida", "≥200 piezas", "4,44–6,72"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Platos de porcelana 10,6\", 5 diseños",
    cells: ["26,9 cm", "0,51 por pieza", "≥200 piezas", "6,12"],
  },
];

const bowlRows: EsProductRow[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Ramequines blancos acanalados",
    cells: ["9 cm · 10 cm", "0,10–0,12 por pieza, según medida", "≥200 piezas", "1,20–1,44"],
  },
  {
    slug: "4inch-white-porcelain-irregular-serving-dishes",
    label: "Platitos blancos irregulares 4\"",
    cells: ["≈10 cm", "0,14 · 0,13 · 0,12 por pieza", "500–1.999 · 2.000–4.999 · ≥5.000 piezas", "1,68 · 1,56 · 1,44"],
  },
  {
    slug: "wholesale-white-porcelain-beaded-rim-plates-bowls-and-oval-platters",
    label: "Pocillos y bowls con borde de perlas",
    cells: ["4,5\" · 7,3\" · 8,7\" (≈11 · 18,5 · 22 cm)", "0,22 · 0,51 · 0,60 por pieza", "≥200 piezas", "2,64 · 6,12 · 7,20"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "Bowls bajos blancos con banda 7,5\" (tipo plato hondo)",
    cells: ["≈19 cm", "0,39 · 0,37 · 0,36 por pieza", "200–499 · 500–999 · ≥1.000 piezas", "4,68 · 4,44 · 4,32"],
  },
  {
    slug: "white-ceramic-double-handle-soup-bowl-and-scalloped-saucer-set",
    label: "Bowl con dos asas y platillo",
    cells: ["bowl 15 cm; platillo 14,5 cm", "0,45 por set", "≥200 sets", "5,40"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Pocillo blanco acanalado 4,7\"",
    cells: ["≈12 cm", "0,65 por pieza", "≥200 piezas", "7,80"],
  },
  {
    slug: "wholesale-ceramic-fluted-bowls-white-porcelain-bulk-bowls-in-8-1-and-10-2-inch",
    label: "Bowls blancos ondulados",
    cells: ["8,1\" · 10,2\" (≈20,6 · 25,9 cm)", "0,67 · 0,87 por pieza", "≥200 piezas", "8,04 · 10,44"],
  },
  {
    slug: "wholesale-ceramic-soup-bowls-7-inch-white-deep-round-bulk-bowls",
    label: "Bowls blancos hondos para sopa 7\"",
    cells: ["≈18 cm", "1,27 por pieza", "≥200 piezas", "15,24"],
  },
];

const platterRows: EsProductRow[] = [
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "Fuentes rectangulares curvas blancas",
    cells: ["12\" · 15\" · 19\"", "0,40 · 0,54 · 1,26 por pieza", "≥200 piezas", "4,80 · 6,48 · 15,12"],
  },
  {
    slug: "clearance-stock-unbeatable-bulk-pricing-porcelain-wavy-edge-serving-dish",
    label: "Fuente de borde ondulado",
    cells: ["Por confirmar en ficha", "0,41 · 0,40 · 0,39 por pieza", "200–2.999 · 3.000–49.999 · ≥50.000 piezas", "4,92 · 4,80 · 4,68"],
  },
  {
    slug: "white-ceramic-fish-shaped-serving-platters",
    label: "Fuentes blancas en forma de pez",
    cells: ["13\" · 15\"", "1,30–1,80 por pieza, según medida", "≥72 piezas", "15,60–21,60"],
  },
];

const setRows: EsProductRow[] = [
  {
    slug: "wholesale-modern-white-ceramic-dinnerware-set-for-restaurant-hotel",
    label: "Vajilla blanca moderna para restaurante y hotel",
    cells: ["bowls y platos 8,3\"; platos 10,2\"", "0,33–0,66 por pieza, según pieza", "≥200 piezas", "3,96–7,92 (por docena de piezas)"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "Set vintage blanco con relieve 8\" + 10\", para bodas",
    cells: ["2 platos", "0,90 · 0,80 · 0,70 por set", "200–999 · 1.000–4.999 · ≥5.000 sets", "10,80 · 9,60 · 8,40"],
  },
  {
    slug: "10-2inch-and-8-3inch-white-ceramic-steak-plate-set",
    label: "Set de platos para carne 10,2\" + 8,3\"",
    cells: ["2 platos (26 cm + 21 cm)", "0,90 por set", "≥200 sets", "10,80"],
  },
  {
    slug: "wholesale-ceramic-scalloped-plate-set-fluted-porcelain-bulk-plates",
    label: "Set de platos festoneados 8,7\" + 10,4\"",
    cells: ["2 platos", "0,97 por set", "≥200 sets", "11,64"],
  },
  {
    slug: "wholesale-gold-rim-christmas-porcelain-plate-sets-with-pinecone-wreath",
    label: "Set navideño con filete dorado",
    cells: ["2 platos (8\" + 10,6\" o 9\" + 10,6\")", "1,79 por set", "≥200 sets", "21,48"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Juego nórdico azul de 4 piezas",
    cells: ["4 piezas", "2,32 por set", "≥200 sets", "27,84"],
  },
];

const faqs: EsFaqItem[] = [
  {
    q: "¿Cuál es el pedido mínimo de vajilla por mayor?",
    a: "Depende del modelo. La mayoría parte de 200 piezas o 200 sets; algunos modelos piden 300 piezas por medida o 500 piezas, y las fuentes en forma de pez parten de 72 piezas. El mínimo figura en la tabla de precios. No vendemos por unidad.",
  },
  {
    q: "¿Cuánto cuesta una docena de platos?",
    a: "Según la lista publicada, una docena de platos cuesta desde US$ 2,04 (platos blancos de 16,5 cm) hasta US$ 6,72 (platos de 27 cm), antes de flete e impuestos. El precio por docena se calcula multiplicando el precio unitario por 12.",
  },
  {
    q: "¿Puedo mezclar platos, bowls y fuentes en un mismo pedido?",
    a: "Sí, puedes cotizar varios modelos juntos. En la cotización confirmamos el mínimo por modelo y cómo se arma la carga.",
  },
  {
    q: "¿Los platos son de loza o de porcelana?",
    a: "La mayoría de nuestros modelos son de porcelana o cerámica esmaltada. Usamos «platos de loza» porque es como se buscan en muchos países. El material de cada modelo figura en su ficha.",
  },
  {
    q: "¿Sirve esta vajilla para hoteles y restaurantes?",
    a: "Tenemos líneas en blanco pensadas para hoteles y restaurantes, como los platos acanalados, la línea con borde de perlas y la vajilla blanca moderna. El uso en lavavajillas industrial y microondas, y la posibilidad de reponer el mismo modelo, se confirman por modelo en la cotización.",
  },
  {
    q: "¿Cuánto tarda el envío al Callao, San Antonio o Buenos Aires?",
    a: "El tránsito marítimo desde China a Sudamérica normalmente toma varias semanas, según la naviera y la ruta; tu forwarder confirma el plazo. El tiempo de preparación y carga en China se confirma en la cotización.",
  },
  {
    q: "¿Tienen certificados de seguridad alimentaria?",
    a: "Publicamos los informes de laboratorio SGS CANHG2307611901 y ZTS23090909ZRCR1, de 2023. Corresponden a las muestras analizadas y no son una certificación de todos los productos. Si tu mercado lo exige, solicita un ensayo del modelo que vas a comprar antes de cerrar el pedido.",
  },
];

export default function VajillaPorMayorPage() {
  const heroProduct = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = [...flatPlateRows, ...bowlRows, ...platterRows, ...setRows].map((r) => r.slug);

  return (
    <main lang="es" className={styles.page}>
      <SpanishStructuredData
        pagePath={pagePath}
        pageName="Vajilla y platos de loza por mayor desde China"
        faqs={faqs}
        productSlugs={allSlugs}
      />
      <SpanishHeader currentPath={pagePath} />

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>ALMACÉN DE 6.000 M² EN CHAOZHOU, CHINA · DESDE 2003 EN CERÁMICA</p>
          <h1>Vajilla y platos de loza por mayor, directo desde China</h1>
          <p className={styles.badges}>Platos desde US$ 0,17 · Bowls y pocillos · Vajilla hotelera y eventos</p>
          <p>
            JOZING Ceramics (Xiamen Jozing Industrial Co., Ltd.) vende <strong>vajilla por mayor</strong> a importadoras,
            mayoristas, distribuidores HORECA y empresas de eventos de Argentina, Chile, Perú, Bolivia y Venezuela. Desde
            nuestro almacén de 6.000 m² en Chaozhou (Guangdong, China) despachamos platos, bowls, pocillos, fuentes y
            juegos de vajilla, y <strong>publicamos el precio de cada modelo</strong>. Trabajamos con cerámica desde
            2003.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Cotizar vajilla por WhatsApp ↗
            </a>
            <a href="#cotizar" className={styles.secondaryButton}>
              Pedir lista de empaque →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Descargar catálogo PDF
            </a>
          </div>
          <p className={styles.heroCaption}>
            <strong>¿Loza, cerámica o porcelana?</strong> En muchos países se dice «platos de loza» para cualquier plato
            de cerámica. La mayoría de nuestros modelos son de porcelana o cerámica esmaltada; el material de cada uno
            figura en su ficha.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Platos blancos de cerámica y vajilla por mayor JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Referencia {heroProduct.code}: plato llano blanco brillante de 23,5 cm desde US$ 0,34–0,38 por pieza.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Referencias destacadas para mayoristas y HORECA</h2>
        <SpanishFeaturedCards items={featuredItems} pagePath={pagePath} />

        <h2>Platos de loza precios: lista por mayor</h2>
        <p>
          Para quien busca <strong>docena de platos precio</strong> o <strong>platos de loza precios</strong>, mostramos
          el precio unitario y el <strong>precio por docena</strong>, calculado como precio unitario × 12. Vendemos solo
          por mayor; el mínimo de cada modelo figura en la tabla.
        </p>
        <p className={styles.disclaimer}>
          Precio publicado en USD; Incoterm, flete y disponibilidad se confirman en la cotización. Unidades por caja y
          precio por caja se confirman en la lista de empaque.
        </p>

        <h3>Platos llanos y de postre</h3>
        <SpanishPriceTable
          ariaLabel="Precios de platos llanos y de postre por mayor"
          pagePath={pagePath}
          headers={[
            "Modelo (código)",
            "Medida",
            "Precio publicado (USD)",
            "Cantidad por tramo",
            "Precio por docena (calculado)",
          ]}
          rows={flatPlateRows}
        />

        <h3>Bowls, pocillos y platos hondos</h3>
        <p>
          En Chile se les dice <strong>pocillos</strong> a los bowls chicos para postre, ensalada o acompañamientos.
        </p>
        <SpanishPriceTable
          ariaLabel="Precios de bowls, pocillos y platos hondos por mayor"
          pagePath={pagePath}
          headers={[
            "Modelo (código)",
            "Medida",
            "Precio publicado (USD)",
            "Cantidad por tramo",
            "Precio por docena (calculado)",
          ]}
          rows={bowlRows}
        />

        <h3>Fuentes</h3>
        <SpanishPriceTable
          ariaLabel="Precios de fuentes de cerámica y porcelana por mayor"
          pagePath={pagePath}
          headers={[
            "Modelo (código)",
            "Medida",
            "Precio publicado (USD)",
            "Cantidad por tramo",
            "Precio por docena (calculado)",
          ]}
          rows={platterRows}
        />

        <h3>Juegos de vajilla y sets de platos</h3>
        <SpanishPriceTable
          ariaLabel="Precios de juegos de vajilla y sets de platos"
          pagePath={pagePath}
          headers={[
            "Modelo (código)",
            "Composición",
            "Precio publicado (USD)",
            "Cantidad por tramo",
            "Precio por docena de sets (calculado)",
          ]}
          rows={setRows}
        />

        <p>
          La disponibilidad vigente y las unidades por caja de cada referencia se confirman en la cotización.{" "}
          <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.textLink}>
            Consultar stock y precio por WhatsApp ↗
          </a>
        </p>
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Platos económicos para alto volumen</h2>
              <p>
                Si tu cliente compra por precio, empieza por estos modelos: <strong>ramequines</strong> desde US$ 0,10,{" "}
                <strong>platitos de 4&quot;</strong> desde US$ 0,12, <strong>platos blancos de 16,5–20 cm</strong> desde
                US$ 0,17, <strong>platos cuadrados de 14,5 cm</strong> a US$ 0,21 y{" "}
                <strong>platos acanalados de 20,6 cm</strong> a US$ 0,22 por pieza.
              </p>
              <p>
                Para volúmenes más grandes, compara también los{" "}
                <Link href="/es/vajilla-por-tonelada/">lotes de vajilla por tonelada</Link>, donde el precio se fija por
                peso y no por pieza.
              </p>
            </div>

            <div className={styles.infoBox}>
              <h2>Vajilla por mayor para eventos y alquiler</h2>
              <p>
                Para empresas de banquetes, salones de fiesta y alquiler de vajilla, lo importante es la{" "}
                <strong>uniformidad</strong>: muchas piezas iguales, en blanco, fáciles de combinar. El{" "}
                <strong>set vintage blanco con relieve de 8&quot; + 10&quot;</strong> (STOCK · 21) se publica justamente
                para bodas, desde US$ 0,70 por set en el tramo de 5.000 sets o más.
              </p>
              <p>
                También sirven el set de platos para carne y los platos barrocos con relieve. Indícanos cuántos
                cubiertos necesitas armar y te cotizamos por modelo.
              </p>
            </div>
          </div>

          <h2>Vajilla blanca hotelera y para restaurantes</h2>
          <p>
            La <strong>vajilla blanca por mayor</strong> es la opción más simple para hoteles, restaurantes, casinos y
            servicios de catering: combina con cualquier presentación y las piezas de distintos modelos conviven en la
            misma mesa. Para este uso recomendamos los platos acanalados para hotel, el plato llano brillante de 23,5
            cm, la línea con borde de perlas (platos, bowls y fuente oval) y la vajilla blanca moderna para restaurante
            y hotel.
          </p>
          <p>Antes de comprar, revisa dos puntos con nosotros:</p>
          <ul>
            <li>
              <strong>Uso en lavavajillas industrial y microondas:</strong> se confirma por modelo y acabado en la
              cotización (especialmente en piezas con filete dorado o relieve).
            </li>
            <li>
              <strong>Reposición:</strong> parte de nuestra oferta es stock disponible y la cantidad de cada lote es
              limitada. Si vas a necesitar reponer el mismo modelo durante meses, dínoslo en la consulta: confirmamos si
              el modelo tiene continuidad o si conviene una producción OEM.
            </li>
          </ul>
        </section>
      </div>

      <section className={styles.section}>
        <h2>Envío a Argentina, Chile y Perú</h2>
        <p>
          Cotizamos el envío marítimo al puerto que nos indiques, por ejemplo <strong>Callao</strong> (Perú),{" "}
          <strong>San Antonio o Valparaíso</strong> (Chile) y <strong>Buenos Aires</strong> (Argentina). Si buscas{" "}
          <strong>venta de platos de loza por mayor en Lima</strong>, puedes importar directo al Callao y abastecer tu
          negocio sin pasar por un importador local. El tránsito marítimo desde China normalmente toma varias semanas y
          lo confirma tu forwarder; el Incoterm, el flete y el tiempo de preparación se confirman en la cotización.
        </p>
        <p>
          La carga puede ir en contenedor 20GP o 40HQ. Cuántas piezas entran depende de las medidas de caja y de la
          mezcla de platos, bowls y fuentes; calculamos el plan de carga según tu selección. Para planificar, revisa
          nuestra{" "}
          <Link href="/guides/ceramic-container-loading-guide/">guía de carga de contenedores (en inglés)</Link>.
        </p>
        <div className={styles.infoGrid}>
          <div className={styles.infoBox}>
            <h3>Importación a Bolivia (vía Arica e Iquique)</h3>
            <p>
              Para La Paz, El Alto, Santa Cruz, Cochabamba y Oruro preparamos factura comercial y packing list para
              tránsito vía puertos chilenos. Ver guía completa:{" "}
              <Link href="/es/importar-vajilla-de-china-a-bolivia/">
                Cómo importar vajilla de China a Bolivia →
              </Link>
            </p>
          </div>
          <div className={styles.infoBox}>
            <h3>Vajilla y platos al mayor para Venezuela</h3>
            <p>
              Despachamos pedidos por caja (LCL) o por tonelada hacia La Guaira, Puerto Cabello y Maracaibo, además de
              platos de porcelana para restaurantes. Ver:{" "}
              <Link href="/es/venezuela/">Tazas, pocillos y vajilla al mayor en Venezuela →</Link>
            </p>
          </div>
        </div>

        <div className={styles.labBox}>
          <h2>Informes de laboratorio</h2>
          <p>
            Publicamos dos informes de 2023: <strong>SGS CANHG2307611901</strong>, de un plato hondo de porcelana (plomo
            lixiviable &lt;0,1 mg/L y cadmio &lt;0,01 mg/L), y <strong>ZTS23090909ZRCR1</strong>, con resultado «Pass»
            para las muestras enviadas (un cuerpo de taza blanca y un cuerpo de plato de color). Estos informes
            corresponden solo a las muestras analizadas: <strong>no certifican todos los productos ni cada lote</strong>.
            Si tu mercado exige un ensayo del modelo exacto, solicítalo antes de cerrar el pedido.{" "}
            <Link href="/factory/test-reports/">Ver informes →</Link>
          </p>
        </div>
      </section>

      <SpanishRelatedLinks
        links={[
          { href: "/es/tazas-por-mayor/", label: "Tazas por mayor: tazones, mugs y cajas de regalo" },
          { href: "/es/vajilla-por-tonelada/", label: "Vajilla por tonelada para importadoras" },
          { href: "/es/vajilla-de-porcelana-por-mayor/", label: "Vajilla y platos de porcelana al por mayor" },
          { href: "/es/importar-vajilla-de-china-a-bolivia/", label: "Importar vajilla de China a Bolivia (vía Arica)" },
          { href: "/es/venezuela/", label: "Tazas y vajilla al mayor para Venezuela" },
          { href: "/stock/dinner-set-tableware/", label: "Juegos de vajilla (catálogo en inglés)" },
        ]}
      />

      <SpanishFaqSection faqs={faqs} />

      <SpanishQuoteSection
        heading="Pide tu cotización de vajilla por mayor"
        intro="Te respondemos con stock actual, fotos recientes, precio por tramo, unidades por caja e Incoterm."
        whatsappHref={pageWhatsApp}
        whatsappLabel="Escríbenos por WhatsApp"
        checklist={[
          "País y ciudad o puerto de destino (Callao, San Antonio, Valparaíso, Buenos Aires, etc.)",
          "Producto o código de interés (por ejemplo, JZ-A11000036994605 o STOCK · 21)",
          "Cantidad estimada (piezas, sets, cajas o contenedor)",
          "Uso previsto (reventa mayorista, hotel / restaurante o eventos) y si aceptas surtido",
        ]}
        initialProduct="Vajilla y platos de loza por mayor"
      />

      <SpanishFooter
        englishHref="/stock/ceramic-plates/"
        englishLabel="Wholesale Ceramic Plates (English)"
        whatsappHref={pageWhatsApp}
      />
    </main>
  );
}
