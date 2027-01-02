import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  type EsFaqItem,
  type EsProductRow,
  getEsProduct,
  SpanishFaqSection,
  SpanishFooter,
  SpanishHeader,
  SpanishPriceTable,
  SpanishQuoteSection,
  SpanishStructuredData,
} from "../es-components";
import styles from "../es-landing.module.css";

const pagePath = "/es/vajillas-por-mayor-chile/";
const pageTitle = "Loza, Vajilla y Tazones por Mayor en Chile | JOZING";
const pageDescription =
  "Importa loza por mayor, platos de porcelana ($0,17–$0,51), tazones en caja de 60 ($12,70) y lotes por tonelada ($228/t) a San Antonio, Valparaíso y ZOFRI.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20importo%20loza%2C%20vajilla%20o%20tazones%20por%20mayor%20a%20Chile%20(p%C3%A1gina%20es%2Fvajillas-por-mayor-chile).%20Puerto%20(San%20Antonio%20%2F%20Valpara%C3%ADso%20%2F%20Iquique%20ZOFRI)%3A%20___%20%2F%20C%C3%B3digo%3A%20___%20%2F%20Cantidad%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "es-CL": pagePath,
      "es-PE": "/es/vajillas-por-mayor-peru/",
      es: "/es/vajilla-por-mayor/",
      en: "/stock/ceramic-plates/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "es_CL",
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

const plateRows: EsProductRow[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Ramekines blancos acanalados de porcelana (9 y 10 cm)",
    cells: ["9 cm · 10 cm", "US$ 0,10–0,12 / pza", "≥200 pzas", "Restaurantes, pastelerías y banquetería"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Platos de loza blancos lisos y divididos (16,5 / 20 cm)",
    cells: ["16,5 cm · 20 cm", "US$ 0,17–0,23 / pza", "≥200 pzas", "Barrio Meiggs, bazares y casinos"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Loza hotelera blanca acanalada (platos 20,6 / 25,9 cm)",
    cells: ["8,1\" · 10,2\"", "US$ 0,22 · 0,42 / pza", "≥200 pzas", "Hoteles, cafés y restaurantes Chile"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Plato llano blanco brillante de porcelana 23,5 cm (9,3\")",
    cells: ["23,5 cm", "US$ 0,38 · 0,36 · 0,34 / pza", "200–999 · 1.000–4.999 · ≥5.000", "Vajilla blanca por mayor y HORECA"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Plato de porcelana hotelero 26,9 cm (10,6\", 5 diseños)",
    cells: ["26,9 cm", "US$ 0,51 / pza", "≥200 pzas", "Restaurantes, hoteles y eventos"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "Bowl hondo blanco de porcelana 19 cm para pasta y ensalada",
    cells: ["19 cm · 0,53 kg", "US$ 0,39 · 0,37 · 0,36 / pza", "200–499 · 500–999 · ≥1.000", "Gastronomía y cadenas de restaurantes"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Juego de vajilla 4 piezas azul nórdico en caja retail",
    cells: ["Set 4 piezas", "US$ 2,32 / set", "≥200 sets", "Multitiendas, bazares y reventa ZOFRI"],
  },
];

const mugRows: EsProductRow[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Tazones de cerámica 12 oz surtidos por caja maestra (60 pzas)",
    cells: ["350–400 ml (60/caja)", "US$ 16,10 · 14,60 · 13,40 · 12,70 / caja", "6–39 · 40–99 · 100–999 · ≥1.000 cajas", "Desde ~US$ 0,21/tazón · Meiggs y ZOFRI"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "Tazones blancos clásicos 12 oz por mayor (350–400 ml)",
    cells: ["350–400 ml blanco", "US$ 0,24 · 0,22 · 0,21 / pza", "1.000–2.999 · 3.000–9.999 · ≥10.000", "Uso cafetería/retail (no sublimación)"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "Tazones bohemios 450 ml en 5 diseños geométricos",
    cells: ["450 ml (15,2 oz)", "US$ 0,45 · 0,42 · 0,39 / pza", "200–999 · 1.000–4.899 · ≥4.900", "Tiendas de menaje, regalo y cafés"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Taza y platillo de café hotelero blanco 220 ml",
    cells: ["220 ml con platillo", "US$ 0,45 · 0,40 · 0,35 / set", "200–999 · 1.000–4.999 · ≥5.000", "Cafeterías y loza hotelera"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Tazones 3D de regalo (caja de 54 pzas · 0,07 CBM)",
    cells: ["54 pzas/caja", "US$ 0,42 · 0,38 · 0,33 / pza", "1.000–9.999 · 10.000–29.999 · ≥30.000", "Campañas Navidad, Día de la Madre y retail"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Tazón negro 450 ml con caja de regalo individual",
    cells: ["450 ml con estuche", "US$ 0,52 · 0,51 · 0,49 / pza", "200–499 · 500–999 · ≥1.000", "Regalos corporativos y tiendas de diseño"],
  },
];

const tonRows: EsProductRow[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lote mixto de loza y platos blancos por tonelada (STOCK · 15)",
    cells: ["Platos, bowls y fuentes blancas", "US$ 258 · 242 · 228 / ton", "1–9 · 10–27 · ≥28 ton", "Mayoristas Meiggs, liquidación y ZOFRI"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Platos blancos puros 8\"–16\" surtidos por tonelada",
    cells: ["Est. 1.000–1.100 pzas/ton", "US$ 430 · 418 · 398 / ton", "1–27 · 28–99 · ≥100 ton", "Distribuidores de loza por mayor Chile"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Lote de loza hotelera blanca de porcelana por tonelada",
    cells: ["Platos, bowls y fuentes hotel", "US$ 460 · 450 · 435 / ton", "1–27 · 28–99 · ≥100 ton", "Equipamiento HORECA y hoteles"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Mix colorido de tazones, bowls y platos por tonelada",
    cells: ["60–70 pzas / caja", "US$ 588 · 559 · 529 / ton", "1–4 · 5–27 · ≥28 ton", "Tiendas económicas y ferias mayoristas"],
  },
];

const faqs: EsFaqItem[] = [
  {
    q: "¿La loza y vajilla importada de China a Chile aplica al 0% de arancel del TLC China–Chile?",
    a: "La mayoría de las partidas de vajilla de porcelana (SA 6911.10) y cerámica/loza (SA 6912.00) originarias de China acceden a 0% de arancel ad-valorem bajo el Tratado de Libre Comercio China–Chile presentando el Certificado de Origen correspondiente, pagando el 19% de IVA de importación en Chile. Confirme siempre la partida exacta y los requisitos documentales con su agente de aduanas antes de embarcar. Los precios en USD publicados por JOZING son precios de mercadería en origen (sin flete ni impuestos).",
  },
  {
    q: "¿Sus tazones blancos por mayor sirven para sublimar en prensa térmica?",
    a: "No. Los tazones en stock publicados en esta página NO tienen recubrimiento de polímero para sublimación; están esmaltados para uso directo en cafetería, retail y reventa mayorista. Si busca tazones corporativos con su logotipo, fabricamos pedidos OEM con calcomanía cerámica vitrificada al horno.",
  },
  {
    q: "¿Despachan contenedores a San Antonio, Valparaíso e Iquique (ZOFRI) y carga consolidada LCL?",
    a: "Sí. Cotizamos FOB China o CIF a Puerto de San Antonio, Valparaíso e Iquique (ZOFRI, muy utilizado por importadoras que reexportan hacia Bolivia, sur de Perú y Paraguay), además de entrega en bodega de su consolidador LCL en Guangzhou o Yiwu para pedidos desde 200 piezas por SKU, 6 cajas de 60 tazones o 1+ tonelada.",
  },
  {
    q: "¿Qué informes de laboratorio de contacto con alimentos entrega JOZING?",
    a: "Publicamos dos informes de 2023 emitidos a nombre de Xiamen Jozing Industrial Co., Ltd.: SGS CANHG2307611901 (muestra de plato hondo de porcelana bajo ISO 6486-1) y ZTS ZTS23090909ZRCR1 (muestras de taza blanca y plato de color bajo EU 84/500/EEC). Estos informes cubren exclusivamente las muestras analizadas en 2023; confirme cualquier ensayo adicional antes de confirmar su orden.",
  },
];

export default function ChileWholesaleTablewarePage() {
  const hero = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...plateRows, ...mugRows, ...tonRows].map((r) => r.slug)));

  return (
    <main lang="es-CL" className={styles.page}>
      <SpanishStructuredData
        pagePath={pagePath}
        pageName="Loza, vajilla de porcelana y tazones por mayor para Chile — JOZING"
        productSlugs={allSlugs}
        faqs={faqs}
      />
      <SpanishHeader currentPath={pagePath} />

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>CHILE B2B · LOZA POR MAYOR, VAJILLA RESTAURANTE, TAZONES Y ZOFRI (TLC 0% ARANCEL)</span>
          <h1>Loza, Vajilla Blanca y Tazones por Mayor Directo de China a Chile (TLC 0% Arancel)</h1>
          <p className={styles.badges}>
            Lotes por tonelada desde US$ 228/t (≥28 t) · Platos desde US$ 0,17/pza · Cajas de 60 tazones desde US$ 12,70 (≥1.000 cajas)
          </p>
          <p>
            Importe <strong>loza por mayor</strong>, <strong>vajilla blanca por mayor</strong>,{" "}
            <strong>platos de porcelana para restaurante</strong> y <strong>tazones por mayor en caja de 60</strong>{" "}
            directamente desde nuestro almacén de 6.000 m² en Chaozhou, China. Envíos en contenedor 20GP/40HQ a{" "}
            <strong>San Antonio, Valparaíso e Iquique (ZOFRI)</strong> o entrega en bodega de su consolidador en
            Guangzhou/Yiwu para importadoras de Barrio Meiggs, Patronato, hoteles y cadenas gastronómicas en todo Chile.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Cotizar por WhatsApp para Chile ↗
            </a>
            <a href="#cl-platos" className={styles.secondaryButton}>
              Loza y Platos ↓
            </a>
            <a href="#cl-tazones" className={styles.secondaryButton}>
              Tazones por Mayor ↓
            </a>
            <a href="#cl-tonelada" className={styles.secondaryButton}>
              Lotes por Tonelada ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Catálogo PDF 2026
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>TLC China–Chile 0%</strong>
              <span>Verifique Certificado de Origen con su agente (SA 6911/6912)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde US$ 0,17 – 0,51</strong>
              <span>Platos de loza y porcelana hotelera (MOQ 200 pzas)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde US$ 12,70 / caja</strong>
              <span>60 tazones 12 oz (~US$ 0,21/pza a ≥1.000 cajas)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>San Antonio · ZOFRI</strong>
              <span>Contenedor mixto FCL o consolidado LCL Guangzhou</span>
            </div>
          </div>
        </div>
        <figure className={styles.heroMedia}>
          <Image
            src={hero.image}
            alt="Loza blanca, platos de porcelana y tazones por mayor exportados desde China a San Antonio, Valparaíso y ZOFRI Chile — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Código {hero.code}:</strong> Plato llano blanco brillante 23,5 cm — US$ 0,38 (200–999), US$ 0,36
            (1.000–4.999) y US$ 0,34 (≥5.000 pzas). Fotos fechadas y packing list CBM antes de embarcar.
          </figcaption>
        </figure>
      </section>

      <section id="cl-platos" className={styles.section}>
        <h2>1. Platos de Porcelana, Loza Hotelera y Vajilla para Restaurante en Chile (MOQ 200 Pzas)</h2>
        <p>
          Medidas estandarizadas para restaurantes, hoteles, banquetería y distribuidores de menaje en Santiago, Viña
          del Mar, Concepción y regiones. Combine desde 200 piezas por modelo en un mismo contenedor. Ver también{" "}
          <Link href="/es/vajilla-por-mayor/">catálogo general de vajilla por mayor →</Link>
        </p>
        <SpanishPriceTable
          ariaLabel="Platos de loza y porcelana por mayor para Chile"
          headers={["Producto y código", "Medida", "Precio USD publicado", "MOQ / Tramos", "Canal ideal en Chile"]}
          rows={plateRows}
          pagePath={pagePath}
        />
      </section>

      <section id="cl-tazones" className={styles.section}>
        <h2>2. Tazones y Tazas por Mayor en Chile — Cajas de 60, Regalo y OEM Corporativo</h2>
        <p>
          Optimice el volumen cúbico de su contenedor sobre los platos pesados con cajas maestras de 60 tazones de 12 oz
          o modelos bohemios de 450 ml. <em>Importante: los tazones en stock no son aptos para sublimación térmica; ofrecemos personalización OEM con calcomanía horneada.</em>{" "}
          Ver <Link href="/es/tazas-por-mayor/">más tazas y tazones por mayor →</Link>
        </p>
        <SpanishPriceTable
          ariaLabel="Tazones y tazas de cerámica por mayor para Chile"
          headers={["Modelo y código", "Capacidad / Empaque", "Precio USD publicado", "MOQ / Tramos", "Uso en Chile"]}
          rows={mugRows}
          pagePath={pagePath}
        />
      </section>

      <section id="cl-tonelada" className={styles.section}>
        <h2>3. Lotes de Loza por Tonelada para Mayoristas de Santiago y ZOFRI Iquique</h2>
        <p>
          Precios de liquidación de fábrica por tonelada métrica para importadoras de volumen y usuarios de Zona Franca
          de Iquique (ZOFRI). Calcule su costo unitario por pieza antes de importar con nuestra{" "}
          <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">calculadora tonelada a pieza →</Link>
        </p>
        <p className={styles.disclaimer}>
          Precios de referencia en USD en origen (excluyen flete marítimo, seguro, IVA 19% y gastos portuarios).
          Confirme stock vigente, base de peso neto/bruto y elegibilidad de Certificado de Origen TLC China–Chile con su
          agente de aduanas antes de pagar.
        </p>
        <SpanishPriceTable
          ariaLabel="Lotes de vajilla y loza por tonelada para Chile"
          headers={["Lote y código", "Formato / Mix", "Precio USD / Ton", "Tramos", "Perfil comprador"]}
          rows={tonRows}
          pagePath={pagePath}
        />
      </section>

      <section id="cl-logistica" className={styles.section}>
        <h2>4. Cómo Importar Vajilla de China a Chile (San Antonio, Valparaíso y ZOFRI)</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Elija FCL o Consolidado LCL</h3>
            <p>
              Importe contenedores mixtos 20GP/40HQ a San Antonio, Valparaíso o Iquique (ZOFRI), o inicie desde 200
              piezas / 6 cajas entregadas en la bodega de su consolidador en Guangzhou o Yiwu.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Revise Fotos Fechadas y CBM</h3>
            <p>
              Confirmamos fotos actuales en bodega de Chaozhou, medidas de caja (CBM) y peso neto/bruto para calcular el
              costo puesto en bodega en CLP antes del depósito.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Certificado de Origen TLC China–Chile</h3>
            <p>
              Verifique con su agente de aduanas la clasificación SA 6911.10 / 6912.00 para acoger la carga al 0% de
              arancel del TLC y revise nuestros <Link href="/factory/test-reports/">informes SGS/ZTS 2023</Link>.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Empaque Reforzado para Tránsito Pacífico</h3>
            <p>
              Combinamos cajas de platos en la capa inferior y cajas de tazones arriba para aprovechar al máximo el peso
              y volumen del contenedor. <Link href="/es/importar-vajilla-de-china-a-bolivia/">¿Reexporta vía Arica/ZOFRI a Bolivia? →</Link>
            </p>
          </div>
        </div>
      </section>

      <SpanishFaqSection faqs={faqs} />

      <SpanishQuoteSection
        heading="Solicite Fotos Fechadas, Packing List CBM y Cotización FOB / CIF Chile"
        intro="Indique el puerto (San Antonio, Valparaíso o Iquique ZOFRI), códigos de producto y cantidad estimada en cajas, toneladas o contenedor."
        whatsappHref={pageWhatsApp}
        whatsappLabel="Cotizar por WhatsApp para Chile"
        checklist={[
          "Puerto o destino (San Antonio, Valparaíso, Iquique ZOFRI o bodega consolidada en Guangzhou)",
          "Códigos de SKU o si cotiza lotes por tonelada / cajas de 60 tazones",
          "Volumen estimado (cajas LCL, toneladas, 20GP o 40HQ) y si requiere Certificado de Origen TLC",
        ]}
        initialProduct="Loza, vajilla blanca y tazones por mayor — Chile"
        showInstagram
      />

      <SpanishFooter whatsappHref={pageWhatsApp} />
    </main>
  );
}
