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

const pagePath = "/es/vajilla-de-porcelana-por-mayor/";
const pageTitle = "Vajilla y Platos de Porcelana al Mayor | JOZING";
const pageDescription =
  "Vajilla de porcelana y platos de porcelana al por mayor desde China: platos llanos, bowls, pocillos y juegos de vajilla con precios en USD. Bolivia y Venezuela.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20me%20interesa%20vajilla%20de%20porcelana%20al%20por%20mayor.%20Pa%C3%ADs%3A%20____.%20Ciudad%3A%20____.%20Productos%3A%20____.%20Cantidad%20aproximada%3A%20____.%20P%C3%A1gina%3A%20vajilla-de-porcelana-por-mayor";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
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

const featuredPorcelain: EsFeaturedCard[] = [
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    title: "Plato llano de porcelana 26,9 cm (10,6\")",
    note: "Cinco diseños para hoteles, restaurantes y banquetes: US$ 0,51 por pieza (≈ US$ 6,12 por docena), desde 200 piezas.",
  },
  {
    slug: "wholesale-white-porcelain-beaded-rim-plates-bowls-and-oval-platters",
    title: "Línea blanca con borde de perlas",
    note: "Platos de 8,3\" y 9,8\" (US$ 0,32 y 0,43) y bowls en tres tamaños (US$ 0,22 a 0,60), desde 200 piezas por medida.",
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    title: "Juego de vajilla nórdica azul de 4 piezas",
    note: "Juego de 4 piezas ideal para tiendas de hogar y regalos de boda: US$ 2,32/juego desde 200 juegos.",
  },
];

const flatPorcelainRows: EsProductRow[] = [
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Plato llano de 26,9 cm (10,6\"), cinco diseños",
    cells: ["Porcelana", "US$ 0,51", "200 piezas", "≈ US$ 6,12"],
  },
  {
    slug: "wholesale-white-porcelain-beaded-rim-plates-bowls-and-oval-platters",
    label: "Platos blancos con borde de perlas, 21,1 cm (8,3\") y 24,9 cm (9,8\")",
    cells: ["Porcelana / cerámica", "8,3\": US$ 0,32 · 9,8\": US$ 0,43", "200 piezas por medida", "≈ US$ 3,84 · 5,16"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Platos blancos con relieve, 20,6 cm (8,1\") y 25,9 cm (10,2\")",
    cells: ["Cerámica / porcelana", "8,1\": US$ 0,22 · 10,2\": US$ 0,42", "200 piezas por medida", "≈ US$ 2,64 · 5,04"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Plato llano blanco brillante de 23,5 cm (9,3\")",
    cells: ["Cerámica", "US$ 0,38 (200–999) · 0,36 (1.000–4.999) · 0,34 (≥5.000)", "200 piezas", "≈ US$ 4,56"],
  },
];

const deepBowlRows: EsProductRow[] = [
  {
    slug: "wholesale-ceramic-fluted-bowls-white-porcelain-bulk-bowls-in-8-1-and-10-2-inch",
    label: "Bowls ondulados blancos, 20,6 cm (8,1\") y 25,9 cm (10,2\")",
    cells: ["Porcelana (cerámica)", "8,1\": US$ 0,67 · 10,2\": US$ 0,87", "200 piezas por medida", "≈ US$ 8,04 · 10,44"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "Bowl blanco de 19,1 cm (7,5\") con borde en relieve",
    cells: ["Porcelana / cerámica", "US$ 0,39 (200–499) · 0,37 (500–999) · 0,36 (≥1.000)", "200 piezas", "≈ US$ 4,68"],
  },
  {
    slug: "wholesale-white-porcelain-beaded-rim-plates-bowls-and-oval-platters",
    label: "Bowls blancos con borde de perlas, 11,4 cm (4,5\"), 18,5 cm (7,3\") y 22,1 cm (8,7\")",
    cells: ["Porcelana / cerámica", "US$ 0,22 · 0,51 · 0,60", "200 piezas por medida", "≈ US$ 2,64 · 6,12 · 7,20"],
  },
  {
    slug: "wholesale-ceramic-soup-bowls-7-inch-white-deep-round-bulk-bowls",
    label: "Bowl sopero blanco hondo de 17,8 cm (7\")",
    cells: ["Cerámica", "US$ 1,27", "200 piezas", "≈ US$ 15,24"],
  },
];

const dessertSmallRows: EsProductRow[] = [
  {
    slug: "8inch-flower-shaped-ceramic-plates-in-four-colors",
    label: "Platos en forma de flor de 19,5–20 cm, cuatro colores",
    cells: ["Porcelana / cerámica", "US$ 0,27", "200 piezas", "≈ US$ 3,24"],
  },
  {
    slug: "romantic-heart-lace-pink-ceramic-dessert-plate-set-sell-by-cartons",
    label: "Juego de platos de postre rosados con corazón y encaje",
    cells: ["No indicado", "US$ 24/caja (6–99 cajas) · 23 (100–299) · 22 (≥300)", "6 cajas", "—"],
  },
  {
    slug: "4inch-white-porcelain-irregular-serving-dishes",
    label: "Fuentecitas blancas irregulares de unos 10 cm (4\")",
    cells: ["Porcelana / cerámica", "US$ 0,14 (500–1.999) · 0,13 (2.000–4.999) · 0,12 (≥5.000)", "500 piezas", "≈ US$ 1,68"],
  },
  {
    slug: "white-porcelain-scalloped-pedestal-fruit-bowl",
    label: "Frutero blanco con pie de 15 cm",
    cells: ["Porcelana / cerámica", "US$ 0,22", "200 piezas", "≈ US$ 2,64"],
  },
];

const porcelainCupRows: EsProductRow[] = [
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Pocillos espresso de 90 ml con plato (por tonelada)",
    cells: ["Cerámica / porcelana", "US$ 808,80/t (1–27 t) · 779,40 (28–99 t) · 735,30 (≥100 t)", "1 t", "—"],
  },
  {
    slug: "11oz-handmade-ins-style-ceramic-mug-saucer-set-with-underglaze-color",
    label: "Juego de taza 11 oz (300 ml) con plato, 48 juegos por caja",
    cells: ["Porcelana", "US$ 1,99/juego (48–479) · 1,70 (480–1.999) · 1,50 (2.000–9.999)", "48 juegos (1 caja)", "≈ US$ 23,88 por docena de juegos"],
  },
  {
    slug: "wholesale-350ml-white-porcelain-mugs-with-gold-rim-and-handles",
    label: "Taza blanca de 350 ml con borde dorado",
    cells: ["Porcelana / cerámica", "US$ 0,60", "500 piezas", "≈ US$ 7,20"],
  },
  {
    slug: "wholesale-400-450-ml-round-belly-porcelain-coffee-mugs-with-color-matched-rims-handles",
    label: "Tazas de 400–450 ml con borde y asa de color",
    cells: ["Porcelana", "US$ 0,42", "200 piezas", "≈ US$ 5,04"],
  },
];

const porcelainSetRows: EsProductRow[] = [
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Juego de vajilla nórdica azul de 4 piezas",
    cells: ["Cerámica / porcelana", "US$ 2,32/juego", "200 juegos"],
  },
  {
    slug: "wholesale-ceramic-scalloped-plate-set-fluted-porcelain-bulk-plates",
    label: "Juego de 2 platos ondulados, 22,1 cm (8,7\") + 26,4 cm (10,4\")",
    cells: ["Porcelana (cerámica)", "US$ 0,97/juego", "200 juegos"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "Vajilla vintage blanca con relieve, platos de 8\" y 10\"",
    cells: ["No indicado", "US$ 0,90/juego (200–999) · 0,80 (1.000–4.999) · 0,70 (≥5.000)", "200 juegos"],
  },
  {
    slug: "wholesale-gold-rim-christmas-porcelain-plate-sets-with-pinecone-wreath",
    label: "Juego navideño de 2 platos con borde dorado (8\" + 10,6\" o 9\" + 10,6\")",
    cells: ["Porcelana / cerámica", "US$ 1,79/juego", "200 juegos"],
  },
  {
    slug: "wholesale-white-porcelain-tea-set-with-900ml-teapot-six-cups-and-tray",
    label: "Juego de té blanco: tetera de 900 ml, 6 tazas de 200 ml y bandeja",
    cells: ["Porcelana / cerámica", "US$ 2,99/juego (48–103) · 2,84 (104–299) · 2,54 (≥300)", "48 juegos"],
  },
];

const porcelainTonRows: EsProductRow[] = [
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Vajilla blanca de hotel: platos, bowls y fuentes",
    cells: ["Cerámica / porcelana", "US$ 460 (1–27 t) · 450 (28–99 t) · 435 (≥100 t)", "1 t"],
  },
  {
    slug: "factory-direct-large-14-20-inch-porcelain-white-serving-platters-stocked-sell-by-ton",
    label: "Fuentes grandes blancas de 14–20\"",
    cells: ["No indicado", "US$ 430 (1–14 t) · 420 (15–27 t) · 410 (≥28 t)", "1 t"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Vajilla negra de stock",
    cells: ["Cerámica / porcelana", "US$ 515 (1–14 t) · 485 (15–27 t) · 455 (≥28 t)", "1 t"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Mix de tazas, bowls y platos de colores (60–70 piezas por caja)",
    cells: ["Cerámica / porcelana", "US$ 588 (1–4 t) · 559 (5–27 t) · 529 (≥28 t)", "1 t"],
  },
];

const faqs: EsFaqItem[] = [
  {
    q: "¿Cuál es la diferencia entre porcelana y cerámica?",
    a: "Cerámica es el término general para piezas de arcilla cocida. La porcelana es un tipo de cerámica hecho con pasta fina y cocido a alta temperatura, por lo que queda vitrificado y absorbe muy poca agua. La loza se cuece a menor temperatura y es más porosa.",
  },
  {
    q: "¿Todos sus platos son de porcelana?",
    a: "No. En cada producto indicamos el material tal como figura en su ficha: porcelana, cerámica o porcelana / cerámica. Si necesitas porcelana para tu proyecto, pídelo por escrito en la cotización.",
  },
  {
    q: "¿Cuál es el pedido mínimo de vajilla de porcelana?",
    a: "La mayoría de los platos, bowls y juegos se publican desde 200 piezas o 200 juegos. Algunos productos tienen otro mínimo, por ejemplo 48 juegos, 500 piezas o 6 cajas, y los lotes por tonelada empiezan en 1 tonelada.",
  },
  {
    q: "¿Venden juegos de vajilla completos?",
    a: "Sí. Tenemos juegos de 2 platos, un juego de 4 piezas y un juego de té con tetera, seis tazas y bandeja. También puedes armar tu propio surtido con platos y bowls sueltos.",
  },
  {
    q: "¿La vajilla es apta para contacto con alimentos?",
    a: "Publicamos dos reportes de laboratorio de 2023, SGS CANHG2307611901 y ZTS23090909ZRCR1, que corresponden solo a las muestras analizadas. No son una certificación de todo el catálogo. Si necesitas un análisis del producto exacto, indícalo al cotizar.",
  },
  {
    q: "¿Atienden consultas desde Bolivia y Venezuela?",
    a: "Sí, atendemos consultas de Bolivia y Venezuela. Los precios publicados no incluyen flete: el Incoterm, el flete y la disponibilidad se confirman en la cotización, y el transporte lo coordina tu agente de carga.",
  },
];

export default function VajillaDePorcelanaPage() {
  const heroProduct = getEsProduct(
    "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants"
  );
  const allSlugs = [
    ...flatPorcelainRows,
    ...deepBowlRows,
    ...dessertSmallRows,
    ...porcelainCupRows,
    ...porcelainSetRows,
    ...porcelainTonRows,
  ].map((r) => r.slug);

  return (
    <main lang="es" className={styles.page}>
      <SpanishStructuredData
        pagePath={pagePath}
        pageName="Vajilla y platos de porcelana al por mayor desde China"
        faqs={faqs}
        productSlugs={allSlugs}
      />
      <SpanishHeader currentPath={pagePath} />

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>CATÁLOGO B2B EN DÓLARES · HOTELES, RESTAURANTES Y MAYORISTAS</p>
          <h1>Vajilla y platos de porcelana al por mayor desde China</h1>
          <p className={styles.badges}>Platos llanos · Bowls · Pocillos · Juegos de vajilla · Por pieza o tonelada</p>
          <p>
            Esta página reúne la <strong>vajilla de porcelana</strong> y cerámica blanca que JOZING vende por mayor:
            platos llanos, platos hondos, bowls, platos de postre, pocillos y <strong>juegos de vajilla</strong>, con
            los precios publicados en dólares. Está pensada para restaurantes, hoteles, salones de eventos, tiendas de
            hogar y distribuidores que compran <strong>al mayor</strong> (como se dice en Venezuela) o{" "}
            <strong>por mayor</strong> (como se dice en Bolivia y el Cono Sur).
          </p>
          <p>
            JOZING Ceramics (Xiamen Jozing Industrial Co., Ltd., registrada en 2017) trabaja con cerámica desde 2003 y
            despacha productos de stock desde sus instalaciones y almacén de 6.000 m² en Chaozhou, Guangdong, China.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Cotizar por WhatsApp ↗
            </a>
            <a href="#cotizar" className={styles.secondaryButton}>
              Formulario B2B →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Catálogo 2026 (PDF)
            </a>
          </div>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Platos de porcelana blanca al por mayor para hoteles y restaurantes JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Platos de porcelana de 26,9 cm (10,6&quot;) en cinco diseños para hoteles y restaurantes: US$ 0,51 por
            pieza.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Referencias destacadas de porcelana y vajilla blanca</h2>
        <SpanishFeaturedCards items={featuredPorcelain} pagePath={pagePath} />

        <p className={styles.disclaimer}>
          Precio publicado en USD; Incoterm, flete y disponibilidad se confirman en la cotización. En cada tabla
          indicamos el material tal como figura en la ficha del producto. Las unidades por caja se confirman en la lista
          de empaque de la cotización, salvo donde se indican.
        </p>

        <h2>Platos de porcelana al por mayor</h2>

        <h3>Platos llanos</h3>
        <SpanishPriceTable
          ariaLabel="Precios de platos llanos de porcelana y cerámica blanca"
          pagePath={pagePath}
          headers={[
            "Producto",
            "Material (según ficha)",
            "Precio publicado (USD)",
            "Pedido mínimo",
            "Precio por docena (calculado)",
          ]}
          rows={flatPorcelainRows}
        />

        <h3>Platos hondos y bowls</h3>
        <SpanishPriceTable
          ariaLabel="Precios de platos hondos y bowls de porcelana"
          pagePath={pagePath}
          headers={[
            "Producto",
            "Material (según ficha)",
            "Precio publicado (USD)",
            "Pedido mínimo",
            "Precio por docena (calculado)",
          ]}
          rows={deepBowlRows}
        />

        <h3>Platos de postre y piezas pequeñas</h3>
        <SpanishPriceTable
          ariaLabel="Precios de platos de postre y piezas pequeñas"
          pagePath={pagePath}
          headers={[
            "Producto",
            "Material (según ficha)",
            "Precio publicado (USD)",
            "Pedido mínimo",
            "Precio por docena (calculado)",
          ]}
          rows={dessertSmallRows}
        />

        <h2>Pocillos y tazas de porcelana</h2>
        <SpanishPriceTable
          ariaLabel="Precios de pocillos y tazas de porcelana"
          pagePath={pagePath}
          headers={[
            "Producto",
            "Material (según ficha)",
            "Precio publicado (USD)",
            "Pedido mínimo",
            "Precio por docena (calculado)",
          ]}
          rows={porcelainCupRows}
        />

        <h2>Juegos de vajilla al mayor</h2>
        <p>
          Un <strong>juego de vajilla</strong> facilita la venta en tiendas de hogar y para regalos de boda o fin de
          año. También puedes armar tu propio surtido combinando platos y bowls sueltos de las tablas anteriores.
        </p>
        <SpanishPriceTable
          ariaLabel="Precios de juegos de vajilla al mayor"
          pagePath={pagePath}
          headers={["Producto", "Material (según ficha)", "Precio publicado (USD)", "Pedido mínimo"]}
          rows={porcelainSetRows}
        />

        <h2>Vajilla de porcelana por tonelada</h2>
        <p>Para distribuidores que llenan un contenedor o revenden lotes surtidos.</p>
        <SpanishPriceTable
          ariaLabel="Precios de vajilla de porcelana por tonelada"
          pagePath={pagePath}
          headers={["Lote", "Material (según ficha)", "Precio publicado (USD por tonelada)", "Pedido mínimo"]}
          rows={porcelainTonRows}
        />
        <p>
          Más lotes en <Link href="/es/vajilla-por-tonelada/">vajilla por tonelada</Link>.
        </p>
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Porcelana, cerámica y loza: ¿cuál es la diferencia?</h2>
              <ul>
                <li>
                  <strong>Cerámica</strong> es el término general para piezas de arcilla cocida. La porcelana, el gres y
                  la loza son tipos de cerámica.
                </li>
                <li>
                  <strong>Porcelana:</strong> pasta fina con caolín, cocida a alta temperatura (en general, entre 1.200
                  y 1.400 °C). Queda vitrificada y con muy baja absorción de agua, por eso resiste bien el uso diario en
                  restaurantes y hoteles.
                </li>
                <li>
                  <strong>Gres:</strong> también se cuece a alta temperatura; suele ser más grueso y de aspecto rústico,
                  como los platos con esmalte reactivo.
                </li>
                <li>
                  <strong>Loza:</strong> se cuece a menor temperatura y es más porosa. Depende del esmalte para no
                  absorber líquidos y se despostilla con más facilidad.
                </li>
              </ul>
              <p>
                En la práctica, muchas fichas de producto dicen &quot;porcelana / cerámica&quot;. Si tu proyecto del
                canal <strong>HORECA</strong> (hoteles, restaurantes, catering o licitaciones) exige porcelana
                vitrificada específica, pídelo por escrito en la cotización.
              </p>
              <div className={styles.tableWrap} role="region" aria-label="Comparativa entre porcelana, gres y loza" tabIndex={0}>
                <table className={styles.table} style={{ minWidth: "460px" }}>
                  <thead>
                    <tr>
                      <th scope="col">Material</th>
                      <th scope="col">Absorción y dureza</th>
                      <th scope="col">Uso B2B habitual</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Porcelana</strong></td>
                      <td>Vitrificada (1.200–1.400 °C), muy baja absorción</td>
                      <td>Hoteles, restaurantes (HORECA), banquetes y juegos de vajilla</td>
                    </tr>
                    <tr>
                      <td><strong>Gres (Stoneware)</strong></td>
                      <td>Alta temperatura, pared más gruesa</td>
                      <td>Cafeterías de especialidad, mugs y vajilla de esmalte reactivo</td>
                    </tr>
                    <tr>
                      <td><strong>Loza</strong></td>
                      <td>Menor temperatura, más porosa</td>
                      <td>Uso doméstico económico; mayor riesgo de despostillado en uso intensivo</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className={styles.infoBox}>
              <h2>Envíos a Bolivia y Venezuela</h2>
              <h3>Envíos a Bolivia</h3>
              <p>
                La carga a Bolivia suele llegar por <strong>Arica</strong> (hacia La Paz y El Alto) o por{" "}
                <strong>Iquique</strong> (hacia Oruro y Cochabamba) y sigue por tierra en tránsito aduanero. Como
                referencia, el viaje total toma unos 45 a 65 días; tu agente de carga confirma la ruta y el tiempo. La
                nacionalización la hace un despachante de aduana boliviano. Rutas, documentos y un ejemplo de costo por
                pieza en{" "}
                <Link href="/es/importar-vajilla-de-china-a-bolivia/">
                  Cómo importar vajilla de China a Bolivia
                </Link>
                .
              </p>

              <h3>Envíos a Venezuela</h3>
              <p>
                Para Venezuela, los puertos habituales son <strong>La Guaira</strong> (Caracas),{" "}
                <strong>Puerto Cabello</strong> (Valencia, Maracay y Barquisimeto) y <strong>Maracaibo</strong>{" "}
                (occidente). Para pedidos pequeños conviene la carga consolidada (LCL). Tazas, pocillos y platos al
                mayor con precios por caja en{" "}
                <Link href="/es/venezuela/">Tazas y vajilla al mayor para Venezuela</Link>.
              </p>
            </div>
          </div>

          <div className={styles.labBox}>
            <h2>Reportes de laboratorio (contacto con alimentos)</h2>
            <p>Publicamos dos reportes de 2023:</p>
            <ul>
              <li>
                <strong>SGS CANHG2307611901:</strong> plato hondo de porcelana; plomo lixiviable &lt;0,1 mg/L y cadmio
                &lt;0,01 mg/L, según el método de referencia ISO 6486-1.
              </li>
              <li>
                <strong>ZTS23090909ZRCR1:</strong> cuerpo de taza blanca y cuerpo de plato de color; el laboratorio
                reporta &quot;Pass&quot; para las muestras enviadas.
              </li>
            </ul>
            <p>
              Estos reportes corresponden <strong>solo a las muestras analizadas</strong>. No son una certificación de
              todo el catálogo ni de cada lote de stock. Si necesitas un análisis del producto exacto, indícalo al
              cotizar. <Link href="/factory/test-reports/">Ver reportes de laboratorio →</Link>
            </p>
          </div>
        </section>
      </div>

      <SpanishRelatedLinks
        title="Más información"
        links={[
          { href: "/es/vajilla-por-mayor/", label: "Vajilla por mayor: platos de loza, bowls y fuentes" },
          { href: "/es/tazas-por-mayor/", label: "Tazas por mayor: tazones, mugs y cajas de regalo" },
          { href: "/es/vajilla-por-tonelada/", label: "Vajilla por tonelada: lotes surtidos" },
          { href: "/es/importar-vajilla-de-china-a-bolivia/", label: "Cómo importar vajilla de China a Bolivia" },
          { href: "/es/venezuela/", label: "Tazas y vajilla al mayor para Venezuela" },
          { href: "/JOZING-Stock-Ceramic-Catalog-2026.pdf", label: "Catálogo de stock 2026 (PDF)" },
        ]}
      />

      <SpanishFaqSection faqs={faqs} />

      <SpanishQuoteSection
        heading="Pide tu cotización de vajilla de porcelana"
        intro="Envíanos tu país, tu ciudad, los productos y la cantidad. Te respondemos con disponibilidad, lista de empaque y precio."
        whatsappHref={pageWhatsApp}
        whatsappLabel="Cotizar por WhatsApp"
        checklist={[
          "País y ciudad o puerto de destino (Bolivia, Venezuela, Chile, Perú, Argentina u otro mercado)",
          "Productos de interés (platos llanos, bowls, platos de postre, pocillos, juegos de vajilla o lotes por tonelada)",
          "Indica si tu proyecto exige porcelana vitrificada estricta o si también evalúas cerámica esmaltada",
          "Cantidad aproximada (por ejemplo: 2.000 piezas o 3 toneladas) y si cuentas con agente de carga",
        ]}
        initialProduct="Vajilla y platos de porcelana al por mayor"
      />

      <SpanishFooter
        englishHref="/stock/dinner-set-tableware/"
        englishLabel="Wholesale Dinnerware Sets (English)"
        whatsappHref={pageWhatsApp}
      />
    </main>
  );
}
