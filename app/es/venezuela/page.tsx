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

const pagePath = "/es/venezuela/";
const pageTitle = "Tazas y Vajilla al Mayor en Venezuela | Desde China | JOZING";
const pageDescription =
  "Tazas de cerámica, pocillos para café y platos al mayor desde China, con precios en USD. Carga a La Guaira, Puerto Cabello o Maracaibo. Cotiza por WhatsApp.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20escribo%20desde%20Venezuela.%20Ciudad%3A%20____.%20Me%20interesan%20tazas%2C%20pocillos%20o%20platos%20al%20mayor.%20Cantidad%20aproximada%3A%20____%20cajas.%20Puerto%3A%20La%20Guaira%20%2F%20Puerto%20Cabello%20%2F%20Maracaibo.%20P%C3%A1gina%3A%20es%2Fvenezuela";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "es-VE": pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "es_VE",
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

const featuredVenezuela: EsFeaturedCard[] = [
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    title: "Juego de tazas y pocillos de café 220 ml",
    note: "US$ 0,35–0,45 por juego (≈ US$ 5,40 por docena en el primer tramo). Desde 200 juegos para cafeterías, panaderías y distribución.",
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    title: "Tazas surtidas 12 oz por caja de 60",
    note: "Compra práctica por caja para carga consolidada (LCL): desde 6 cajas a US$ 12,70–16,10/caja.",
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    title: "Plato llano blanco brillante 23,5 cm",
    note: "Platos al mayor desde 200 unidades (US$ 0,34–0,38 por pieza; ≈ US$ 4,56 por docena en el primer tramo).",
  },
];

const pocilloRows: EsProductRow[] = [
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Pocillos espresso de 90 ml con plato (por tonelada)",
    cells: ["US$ 808,80/t (1–27 t) · 779,40 (28–99 t) · 735,30 (≥100 t)", "1 t", "—"],
  },
  {
    slug: "assorted-ceramic-espresso-cup-and-saucer-sets-by-the-ton",
    label: "Juegos de pocillo espresso con plato surtidos, 150 y 200 ml (por tonelada)",
    cells: ["US$ 821/t (1–9 t) · 806 (10–27 t) · 791 (≥28 t)", "1 t", "—"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Juego de tazas de café de 220 ml",
    cells: ["US$ 0,45/juego (200–999) · 0,40 (1.000–4.999) · 0,35 (≥5.000)", "200 juegos", "≈ US$ 5,40"],
  },
  {
    slug: "250ml-white-ceramic-coffee-cup-and-saucer-set-in-three-styles",
    label: "Juego de taza y plato blanco de 250 ml (tres estilos)",
    cells: ["US$ 0,45/juego", "200 juegos", "≈ US$ 5,40"],
  },
  {
    slug: "100ml-white-ceramic-swirl-milk-jug-and-creamer",
    label: "Cremera blanca de 100 ml",
    cells: ["US$ 0,11 (1.000–4.999) · 0,10 (5.000–9.999) · 0,09 (≥10.000)", "1.000 piezas", "≈ US$ 1,32"],
  },
];

const tazaRows: EsProductRow[] = [
  {
    slug: "wholesale-350ml-white-porcelain-mugs-with-gold-rim-and-handles",
    label: "Taza blanca de porcelana de 350 ml con borde dorado",
    cells: ["US$ 0,60", "500 piezas", "≈ US$ 7,20"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Tazas surtidas de 12 oz (350–400 ml), por caja de 60",
    cells: ["US$ 16,10/caja (6–39 cajas) · 14,60 (40–99) · 13,40 (100–999) · 12,70 (≥1.000)", "6 cajas", "≈ US$ 3,22"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "Tazas de stock de 12 oz (350–400 ml)",
    cells: ["US$ 0,24 (1.000–2.999) · 0,22 (3.000–9.999) · 0,21 (≥10.000)", "1.000 piezas", "≈ US$ 2,88"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Tazas con textura de 300–350 ml, diseños surtidos",
    cells: ["US$ 0,23 (200–1.999) · 0,22 (2.000–9.999) · 0,21 (≥10.000)", "200 piezas", "≈ US$ 2,76"],
  },
  {
    slug: "wholesale-10oz-black-glossy-ceramic-mugs-in-modern-textured-designs",
    label: "Tazas negras brillantes de 10 oz (300 ml)",
    cells: ["US$ 0,25 (200–1.999) · 0,24 (≥2.000)", "200 piezas", "≈ US$ 3,00"],
  },
  {
    slug: "color-block-ceramic-coffee-mugs-with-chunky-handles",
    label: "Tazas bicolor con asa gruesa (301–400 ml)",
    cells: ["US$ 0,45 (200–1.999) · 0,42 (2.000–4.999) · 0,37 (≥5.000)", "200 piezas", "≈ US$ 5,40"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Taza negra de 450 ml con constelación dorada, en caja de regalo",
    cells: ["US$ 0,52 (200–499) · 0,51 (500–999) · 0,49 (≥1.000)", "200 piezas", "≈ US$ 6,24"],
  },
];

const platoRows: EsProductRow[] = [
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Plato llano blanco brillante de 23,5 cm (9,3\")",
    cells: ["US$ 0,38 (200–999) · 0,36 (1.000–4.999) · 0,34 (≥5.000)", "200 piezas", "≈ US$ 4,56"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Plato llano de porcelana de 26,9 cm (10,6\"), cinco diseños",
    cells: ["US$ 0,51", "200 piezas", "≈ US$ 6,12"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Platos y bowls blancos con relieve para hotel",
    cells: ["Plato 8,1\": US$ 0,22 · plato 10,2\": US$ 0,42 · bowl 4,7\": US$ 0,65", "200 piezas por medida", "≈ US$ 2,64 · 5,04 · 7,80"],
  },
  {
    slug: "wholesale-ceramic-scalloped-plate-set-fluted-porcelain-bulk-plates",
    label: "Juego de 2 platos ondulados (8,7\" + 10,4\")",
    cells: ["US$ 0,97/juego", "200 juegos", "≈ US$ 11,64 por docena de juegos"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Juego de vajilla nórdica azul de 4 piezas",
    cells: ["US$ 2,32/juego", "200 juegos", "—"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Vajilla blanca de hotel por tonelada: platos, bowls y fuentes",
    cells: ["US$ 460/t (1–27 t) · 450 (28–99 t) · 435 (≥100 t)", "1 t", "—"],
  },
];

const lclCartonRows: EsProductRow[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Tazas surtidas de 12 oz",
    cells: ["60 tazas", "US$ 16,10 (publicado, tramo 6–39 cajas)", "6 cajas"],
  },
  {
    slug: "11oz-handmade-ins-style-ceramic-mug-saucer-set-with-underglaze-color",
    label: "Juego de taza 11 oz con plato, color bajo esmalte",
    cells: ["48 juegos", "≈ US$ 95,52 (calculado: 48 × US$ 1,99)", "48 juegos (1 caja)"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Tazas con figuras 3D de animales (300–400 ml)",
    cells: ["54 tazas", "≈ US$ 22,68 (calculado: 54 × US$ 0,42, tramo 1.000–9.999 piezas)", "1.000 piezas"],
  },
  {
    slug: "cute-ceramic-soup-and-cereal-bowls-with-handles",
    label: "Bowls con asas para sopa y cereal (15 cm)",
    cells: ["52 bowls", "≈ US$ 42,64 (calculado: 52 × US$ 0,82, tramo 520–4.999 piezas)", "520 piezas (10 cajas)"],
  },
  {
    slug: "romantic-heart-lace-pink-ceramic-dessert-plate-set-sell-by-cartons",
    label: "Juego de platos de postre rosados con corazón y encaje",
    cells: ["Por confirmar", "US$ 24 (publicado, tramo 6–99 cajas)", "6 cajas"],
  },
];

const faqs: EsFaqItem[] = [
  {
    q: "¿Venden por caja?",
    a: "Sí, varios productos se publican por caja: las tazas surtidas de 12 oz vienen en cajas de 60 desde 6 cajas, y el juego de taza de 11 oz con plato viene en cajas de 48 juegos desde 1 caja. Otros productos se venden por pieza, normalmente desde 200 unidades, o por tonelada desde 1 tonelada.",
  },
  {
    q: "¿Cuánto tarda un envío a La Guaira?",
    a: "El tránsito marítimo desde China suele tomar varias semanas y normalmente incluye transbordo. El tiempo exacto lo confirma tu agente de carga según la naviera y la fecha. La preparación del pedido en nuestro almacén se confirma en la cotización.",
  },
  {
    q: "¿Qué tamaños de pocillos tienen?",
    a: "Tenemos pocillos espresso de 90 ml con plato y juegos surtidos de 150 y 200 ml, que se venden por tonelada. Por pieza hay juegos de tazas de café de 220 ml y juegos de taza y plato de 250 ml, desde 200 juegos.",
  },
  {
    q: "¿Puedo traer un pedido pequeño?",
    a: "Sí. Con carga consolidada (LCL) compartes contenedor y pagas solo el volumen de tus cajas. Revisa el pedido mínimo de cada producto en las tablas y pídenos la lista de empaque para que tu agente de carga calcule el flete.",
  },
  {
    q: "¿Los precios incluyen el envío a Venezuela?",
    a: "No. Los precios están publicados en USD. El Incoterm, el flete y la disponibilidad se confirman en la cotización. El flete lo cotiza tu agente de carga.",
  },
  {
    q: "¿Cómo se paga?",
    a: "Las condiciones y medios de pago se confirman en la cotización formal.",
  },
  {
    q: "¿Tienen tazas para sublimar?",
    a: "Las tazas de esta página no se publican como tazas con recubrimiento para sublimación. Si las necesitas, pregúntanos por WhatsApp antes de hacer tu pedido.",
  },
  {
    q: "¿Cómo importar tazas y vajilla de China a Venezuela al mayor?",
    a: "Eliges las referencias en stock (por caja, pieza o tonelada), te enviamos la cotización en USD con la lista de empaque (cajas, peso bruto y volumen CBM) y coordinamos el despacho con tu agente de carga en China para envío marítimo consolidado (LCL) o contenedor completo (FCL) hacia La Guaira, Puerto Cabello o Maracaibo.",
  },
  {
    q: "¿Hacen tazas personalizadas con logo para cafeterías o empresas?",
    a: "Sí, mediante producción OEM/ODM en Chaozhou fabricamos tazas de cerámica y porcelana personalizadas con logo horneado a alta temperatura o sello en la base para marcas, cadenas de café y distribuidores. El pedido mínimo y el tiempo de muestra se confirman en la cotización.",
  },
];

export default function VenezuelaPage() {
  const heroProduct = getEsProduct("dinnerware-supplier-stock-lot-coffee-cup-set");
  const allSlugs = [...pocilloRows, ...tazaRows, ...platoRows, ...lclCartonRows].map((r) => r.slug);

  return (
    <main lang="es" className={styles.page}>
      <SpanishStructuredData
        pagePath={pagePath}
        pageName="Tazas, pocillos y vajilla al mayor para Venezuela"
        faqs={faqs}
        productSlugs={allSlugs}
      />
      <SpanishHeader currentPath={pagePath} />

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>VENTA B2B AL MAYOR DESDE CHAOZHOU, CHINA → VENEZUELA</p>
          <h1>Tazas, pocillos y vajilla al mayor para Venezuela, directo desde China</h1>
          <p className={styles.badges}>Precios en USD · Por caja, por pieza o por tonelada · Productos de stock</p>
          <p>
            Si tienes un bodegón, una cafetería, una tienda de regalos, un restaurante o vendes por catálogo, aquí
            encuentras <strong>tazas al mayor</strong>, pocillos para café y platos de cerámica con precios publicados en
            dólares. JOZING Ceramics (Xiamen Jozing Industrial Co., Ltd.) trabaja con cerámica desde 2003 y despacha
            desde sus instalaciones y almacén de 6.000 m² en Chaozhou, China. Atendemos consultas de Caracas, Valencia,
            Maracay, Barquisimeto, Maracaibo y el resto del país.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Cotiza por WhatsApp ↗
            </a>
            <a href="#cotizar" className={styles.secondaryButton}>
              Formulario al mayor →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Catálogo 2026 (PDF)
            </a>
          </div>
          <p className={styles.heroCaption}>
            Es venta al mayor para negocios, no venta al detal. Todos los productos de esta página son de stock: la
            disponibilidad exacta se confirma al momento de cotizar.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Pocillos y tazas de café de cerámica al mayor para Venezuela JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Juego de tazas y pocillos de café de 220 ml desde US$ 0,35–0,45 por juego.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Opciones destacadas para cafeterías, bodegones y distribuidores</h2>
        <SpanishFeaturedCards items={featuredVenezuela} pagePath={pagePath} />

        <h2>Pocillos y tazas para café al mayor</h2>
        <p>
          El pocillo es la tacita del cafecito de todos los días, y en una panadería o cafetería se rota mucho. Tenemos
          pocillos espresso pequeños con plato y tazas de café un poco más grandes. Si buscas tazas de café blancas al
          por mayor, mira el juego blanco de 250 ml con plato y la taza blanca de porcelana de 350 ml de la siguiente
          sección.
        </p>
        <p className={styles.disclaimer}>
          Precio publicado en USD; Incoterm, flete y disponibilidad se confirman en la cotización.
        </p>
        <SpanishPriceTable
          ariaLabel="Precios de pocillos y tazas para café al mayor"
          pagePath={pagePath}
          headers={["Producto", "Precio publicado (USD)", "Pedido mínimo", "Precio por docena (calculado)"]}
          rows={pocilloRows}
        />

        <h2>Tazas al mayor: blancas, de colores y en caja de regalo</h2>
        <p>
          Venta de tazas por mayor para cafeterías, bodegones, tiendas de regalos y emprendedores que revenden tazas de
          cerámica por docena. Puedes comprar por pieza, desde 200 unidades en la mayoría de los modelos, o por caja.
        </p>
        <SpanishPriceTable
          ariaLabel="Precios de tazas de cerámica al mayor"
          pagePath={pagePath}
          headers={["Producto", "Precio publicado (USD)", "Pedido mínimo", "Precio por docena (calculado)"]}
          rows={tazaRows}
        />
        <p>
          ¿Buscas <strong>tazas personalizadas</strong> o tazas para sublimar? Las tazas en stock de esta página{" "}
          <strong>no</strong> tienen recubrimiento polímero para sublimación. Si tienes una cadena de cafeterías, marca o
          distribuidora y necesitas <strong>tazas de café personalizadas con tu logo horneado</strong> (calcomanía
          cerámica de alta temperatura o sello en la base), trabajamos pedidos directos por la vía{" "}
          <Link href="/oem-odm/custom-ceramic-mugs/">OEM / ODM de tazas personalizadas (en inglés)</Link>; consúltanos
          cantidad mínima y plazo por WhatsApp.
        </p>

        <h2>Platos y vajilla al mayor</h2>
        <p>
          Venta de vajilla por mayor para restaurantes, areperas, servicios de comida y tiendas de hogar: platos llanos,
          bowls y juegos. Los platos al mayor se publican por pieza desde 200 unidades, y la vajilla blanca de hotel
          también se vende por tonelada.
        </p>
        <SpanishPriceTable
          ariaLabel="Precios de platos y vajilla al mayor"
          pagePath={pagePath}
          headers={["Producto", "Precio publicado (USD)", "Pedido mínimo", "Precio por docena (calculado)"]}
          rows={platoRows}
        />

        <h2>Precios por caja para carga consolidada</h2>
        <p>
          Si vas a traer pocas cajas en carga consolidada, lo que más te interesa es el precio por caja y el volumen que
          ocupa cada caja. Con esos datos tu agente de carga calcula el flete.
        </p>
        <SpanishPriceTable
          ariaLabel="Precios por caja para carga consolidada LCL"
          pagePath={pagePath}
          headers={["Producto", "Unidades por caja", "Precio por caja (USD)", "Pedido mínimo"]}
          rows={lclCartonRows}
        />
        <p className={styles.disclaimer}>
          Precio publicado en USD; Incoterm, flete y disponibilidad se confirman en la cotización. Los valores
          &quot;calculados&quot; son precio unitario publicado × unidades por caja. Por ejemplo, la caja de 54 tazas 3D
          (código JZ-A1601655571782) tiene un volumen publicado de 0,07 CBM (62 × 35 × 33 cm; 24–25 kg bruto); las
          medidas y CBM exactos de cada modelo seleccionado se informan en la lista de empaque para tu agente de carga.
        </p>

        <h2>Cómo importar tazas y vajilla de China a Venezuela (venta al mayor)</h2>
        <p>
          Muchos negocios que buscan <strong>cómo importar de China a Venezuela</strong> para{" "}
          <strong>venta al mayor</strong> empiezan con pedidos por caja antes de pasar a un contenedor completo. Así
          funciona el proceso directo con nuestro almacén en Chaozhou:
        </p>
        <ol>
          <li>
            <strong>Elige tus referencias en stock:</strong> selecciona pocillos, tazas de café, platos de porcelana o
            lotes por tonelada de las tablas superiores y envíanos los códigos junto con las cajas o piezas deseadas.
          </li>
          <li>
            <strong>Recibe cotización y packing list real:</strong> confirmamos disponibilidad vigente en almacén,
            Incoterm, cantidad de cajas, peso bruto y volumen (CBM) para que tu agente de carga puerta a puerta o
            marítimo calcule el flete sin sorpresas.
          </li>
          <li>
            <strong>Despacho a tu consolidación o puerto:</strong> entregamos factura comercial y lista de empaque, y
            coordinamos la carga consolidada (LCL) o contenedor completo (FCL) rumbo a La Guaira, Puerto Cabello o
            Maracaibo.
          </li>
        </ol>
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Carga a La Guaira, Puerto Cabello y Maracaibo</h2>
              <ul>
                <li>
                  <strong>La Guaira:</strong> para Caracas y la región central-norte.
                </li>
                <li>
                  <strong>Puerto Cabello:</strong> para Valencia, Maracay y Barquisimeto.
                </li>
                <li>
                  <strong>Maracaibo:</strong> para el occidente del país.
                </li>
              </ul>
              <p>
                Para pedidos pequeños, la opción práctica es la <strong>carga consolidada (LCL)</strong>: compartes
                contenedor y pagas solo tu volumen. Para compras por tonelada se puede evaluar un contenedor completo.
                El tránsito marítimo desde China suele tomar varias semanas y normalmente incluye transbordo. Tu agente
                de carga confirma la ruta, el tiempo y el costo.
              </p>
              <p>
                Con tu pedido te enviamos la factura comercial y la lista de empaque (cajas, piezas, pesos y medidas)
                para que tu agente de carga y tu agente de aduanas trabajen con datos reales.
              </p>
            </div>

            <div className={styles.infoBox}>
              <h2>Pagos y reportes de laboratorio</h2>
              <h3>Pagos</h3>
              <p>Las condiciones y medios de pago se confirman en la cotización formal.</p>

              <h3>Calidad y reportes de laboratorio</h3>
              <p>
                Publicamos dos reportes de laboratorio de 2023: <strong>SGS CANHG2307611901</strong> (plato hondo de
                porcelana; plomo lixiviable &lt;0,1 mg/L y cadmio &lt;0,01 mg/L) y <strong>ZTS23090909ZRCR1</strong>{" "}
                (resultado &quot;Pass&quot; para las muestras enviadas). Cada reporte corresponde{" "}
                <strong>solo a las muestras analizadas</strong>; no es una certificación de todo el catálogo.{" "}
                <Link href="/factory/test-reports/">Ver reportes →</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <SpanishRelatedLinks
        title="Más información"
        links={[
          { href: "/es/tazas-por-mayor/", label: "Tazas por mayor: catálogo completo y precios" },
          { href: "/es/vajilla-de-porcelana-por-mayor/", label: "Vajilla de porcelana al mayor: platos, bowls y juegos" },
          { href: "/es/vajilla-por-mayor/", label: "Vajilla por mayor: platos, bowls y fuentes" },
          { href: "/es/vajilla-por-tonelada/", label: "Vajilla por tonelada: lotes de stock" },
          { href: "/es/importar-vajilla-de-china-a-bolivia/", label: "Cómo importar vajilla de China a Bolivia" },
          { href: "/JOZING-Stock-Ceramic-Catalog-2026.pdf", label: "Catálogo de stock 2026 (PDF)" },
        ]}
      />

      <SpanishFaqSection faqs={faqs} />

      <SpanishQuoteSection
        heading="Cotiza al mayor por WhatsApp"
        intro="Cuéntanos tu ciudad, el puerto que te conviene (La Guaira, Puerto Cabello o Maracaibo), los productos y cuántas cajas necesitas. Te respondemos con disponibilidad y precio."
        whatsappHref={pageWhatsApp}
        whatsappLabel="Escribir por WhatsApp"
        checklist={[
          "Tipo de negocio (bodegón, cafetería o panadería, restaurante, tienda de regalos o distribuidor)",
          "Ciudad, estado y puerto preferido (La Guaira, Puerto Cabello o Maracaibo)",
          "Productos o códigos de interés y cantidad aproximada en cajas, piezas o toneladas",
          "Indica si ya cuentas con agente de carga para consolidación desde China",
        ]}
        initialProduct="Tazas, pocillos y vajilla al mayor (Venezuela)"
        showInstagram
      />

      <SpanishFooter
        englishHref="/stock/ceramic-mug-cup/"
        englishLabel="Wholesale Mugs & Tableware (English)"
        whatsappHref={pageWhatsApp}
      />
    </main>
  );
}
