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

const pagePath = "/es/vajillas-por-mayor-peru/";
const pageTitle = "Platos de Loza, Vajillas y Tazas por Mayor Perú | JOZING";
const pageDescription =
  "Platos de porcelana y loza por mayoreo ($0,17–$0,51), tazas en caja de 60 ($12,70), OEM corporativo y lotes por tonelada ($228/t) al Callao y Chancay.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20importo%20platos%20de%20loza%2C%20vajillas%20o%20tazas%20por%20mayor%20a%20Per%C3%BA%20(p%C3%A1gina%20es%2Fvajillas-por-mayor-peru).%20Puerto%20(Callao%20%2F%20Chancay%20%2F%20Consolidado%20Guangzhou)%3A%20___%20%2F%20C%C3%B3digo%3A%20___%20%2F%20Cantidad%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "es-PE": pagePath,
      "es-CL": "/es/vajillas-por-mayor-chile/",
      es: "/es/vajilla-por-mayor/",
      en: "/stock/ceramic-plates/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "es_PE",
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
    label: "Ramekines y pocillos blancos de porcelana (9 y 10 cm)",
    cells: ["9 cm · 10 cm", "US$ 0,10–0,12 / pza", "≥200 pzas", "Cevicherías, pollerías y restaurantes"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Platos de loza blancos lisos y divididos (16,5 / 20 cm)",
    cells: ["16,5 cm · 20 cm", "US$ 0,17–0,23 / pza", "≥200 pzas", "Mesa Redonda, comedores y mayoristas Lima"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Platos y bowls de porcelana blanca acanalada (8,1\" / 10,2\")",
    cells: ["20,6 cm · 25,9 cm", "US$ 0,22 · 0,42 / pza", "≥200 pzas", "Hoteles en Miraflores, Cusco y Arequipa"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Plato tendido blanco brillante de porcelana 23,5 cm (9,3\")",
    cells: ["23,5 cm", "US$ 0,38 · 0,36 · 0,34 / pza", "200–999 · 1.000–4.999 · ≥5.000", "Platos de loza blancos para restaurante"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Plato de porcelana comercial 26,9 cm (10,6\", 5 diseños)",
    cells: ["26,9 cm", "US$ 0,51 / pza", "≥200 pzas", "Restaurantes gourmet, hoteles y catering"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "Plato hondo / bowl de porcelana blanca 19 cm",
    cells: ["19 cm · 0,53 kg", "US$ 0,39 · 0,37 · 0,36 / pza", "200–499 · 500–999 · ≥1.000", "Chifas, pastelería, pastas y sopas"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Juego de vajilla 4 piezas azul nórdico en caja retail",
    cells: ["Set 4 piezas", "US$ 2,32 / set", "≥200 sets", "Venta de juegos de vajilla en Lima y provincias"],
  },
];

const mugRows: EsProductRow[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Tazas de cerámica 12 oz surtidas por caja maestra (60 pzas)",
    cells: ["350–400 ml (60/caja)", "US$ 16,10 · 14,60 · 13,40 · 12,70 / caja", "6–39 · 40–99 · 100–999 · ≥1.000 cajas", "Desde ~US$ 0,21/taza · Mesa Redonda y mayoristas"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "Tazas blancas clásicas 12 oz en stock (350–400 ml)",
    cells: ["350–400 ml blanco", "US$ 0,24 · 0,22 · 0,21 / pza", "1.000–2.999 · 3.000–9.999 · ≥10.000", "Cafeterías y hoteles (no sublimación)"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "Tazas bohemias 450 ml en 5 diseños geométricos",
    cells: ["450 ml (15,2 oz)", "US$ 0,45 · 0,42 · 0,39 / pza", "200–999 · 1.000–4.899 · ≥4.900", "Tiendas de regalo, cafés y retail moderno"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Taza y plato de café hotelero blanco 220 ml",
    cells: ["220 ml con plato", "US$ 0,45 · 0,40 · 0,35 / set", "200–999 · 1.000–4.999 · ≥5.000", "Hoteles, cafeterías y cadenas HORECA"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Tazas 3D de cerámica (caja de 54 pzas · 0,07 CBM)",
    cells: ["54 pzas/caja", "US$ 0,42 · 0,38 · 0,33 / pza", "1.000–9.999 · 10.000–29.999 · ≥30.000", "Campañas escolares, Día de la Madre y Navidad"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Taza negra 450 ml en caja de regalo individual",
    cells: ["450 ml con caja", "US$ 0,52 · 0,51 · 0,49 / pza", "200–499 · 500–999 · ≥1.000", "Regalos corporativos listos para entrega"],
  },
];

const tonRows: EsProductRow[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lote mixto de platos de loza y bowls blancos por tonelada",
    cells: ["Platos, bowls y fuentes blancas", "US$ 258 · 242 · 228 / ton", "1–9 · 10–27 · ≥28 ton", "Mayoristas de Mesa Redonda, Trujillo y Arequipa"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Platos blancos puros 8\"–16\" surtidos por tonelada",
    cells: ["Est. 1.000–1.100 pzas/ton", "US$ 430 · 418 · 398 / ton", "1–27 · 28–99 · ≥100 ton", "Distribuidores de loza y catering en Perú"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Vajilla hotelera blanca de porcelana por tonelada",
    cells: ["Platos, bowls y fuentes hotel", "US$ 460 · 450 · 435 / ton", "1–27 · 28–99 · ≥100 ton", "Hoteles y cadenas gastronómicas"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Mix colorido de tazas, bowls y platos por tonelada",
    cells: ["60–70 pzas / caja", "US$ 588 · 559 · 529 / ton", "1–4 · 5–27 · ≥28 ton", "Tiendas económicas y ferias provinciales"],
  },
];

const faqs: EsFaqItem[] = [
  {
    q: "¿La importación de platos de porcelana y loza desde China a Perú paga 0% de arancel con el TLC?",
    a: "Bajo el Tratado de Libre Comercio (TLC) China–Perú, las partidas estándar de vajilla de porcelana (SA 6911.10) y cerámica/loza (SA 6912.00) acceden a 0% de arancel ad-valorem presentando el Certificado de Origen TLC China–Perú válido ante SUNAT, correspondiendo el pago de IGV/IPM y percepción según su régimen de importador. Verifique siempre la subpartida exacta con su agente de aduana antes de embarcar. Los precios en USD de JOZING corresponden a mercadería en origen.",
  },
  {
    q: "¿Ofrecen tazas personalizadas por mayor para empresas en Lima y provincias?",
    a: "Sí, para pedidos corporativos B2B fabricamos tazas personalizadas OEM con calcomanía cerámica vitrificada al horno (resistente al lavavajillas). Aclaración importante: nuestras tazas en stock listo para despacho NO tienen polímero para sublimación en prensa térmica.",
  },
  {
    q: "¿Pueden despachar al Puerto del Callao, al Nuevo Puerto de Chancay o vía consolidador LCL en Guangzhou?",
    a: "Sí. Cotizamos FOB China o CIF al Callao y al Puerto de Chancay (aprovechando la ruta marítima directa desde Asia para contenedores 20GP/40HQ), o entregamos cajas listas para exportación en la bodega de su consolidador LCL en Guangzhou o Yiwu desde 200 piezas por SKU, 6 cajas de 60 tazas o 1+ tonelada.",
  },
  {
    q: "¿Qué certificados o reportes sanitarios de laboratorio entrega JOZING?",
    a: "Publicamos dos reportes originales de 2023 a nombre de Xiamen Jozing Industrial Co., Ltd.: SGS CANHG2307611901 (muestra de plato hondo de porcelana bajo ISO 6486-1) y ZTS ZTS23090909ZRCR1 (muestras de taza blanca y plato de color bajo EU 84/500/EEC). Estos documentos aplican únicamente a las muestras probadas en 2023; confirme cualquier requisito específico de su comprador antes de cargar.",
  },
];

export default function PeruWholesaleTablewarePage() {
  const hero = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...plateRows, ...mugRows, ...tonRows].map((r) => r.slug)));

  return (
    <main lang="es-PE" className={styles.page}>
      <SpanishStructuredData
        pagePath={pagePath}
        pageName="Platos de porcelana, vajillas para restaurante y tazas por mayor para Perú — JOZING"
        productSlugs={allSlugs}
        faqs={faqs}
      />
      <SpanishHeader currentPath={pagePath} />

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>PERÚ B2B · PLATOS DE LOZA POR MAYOREO, VAJILLA RESTAURANTE Y TAZAS (TLC 0% ARANCEL)</span>
          <h1>Platos de Loza, Vajillas para Restaurante y Tazas por Mayor en Perú (TLC 0%)</h1>
          <p className={styles.badges}>
            Platos blancos desde US$ 0,17/pza (MOQ 200) · Cajas de 60 tazas desde US$ 12,70 · Lotes por tonelada desde US$ 228/t (≥28 t)
          </p>
          <p>
            Compre <strong>platos de porcelana</strong>, <strong>platos de loza blancos por mayoreo</strong>,{" "}
            <strong>vajilla para restaurante por mayor</strong>, <strong>tazas en caja de 60</strong> y{" "}
            <strong>tazas personalizadas OEM con logo al horno</strong> directamente desde nuestro almacén de 6.000 m²
            en Chaozhou, China. Despachamos contenedores 20GP/40HQ al <strong>Puerto del Callao</strong> y al{" "}
            <strong>Puerto de Chancay</strong>, o entregamos carga LCL en su consolidador en Guangzhou/Yiwu para
            importadores de Mesa Redonda (Lima), Arequipa, Trujillo, Chiclayo y Cusco.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Cotizar por WhatsApp para Perú ↗
            </a>
            <a href="#pe-platos" className={styles.secondaryButton}>
              Platos de Loza y Porcelana ↓
            </a>
            <a href="#pe-tazas" className={styles.secondaryButton}>
              Tazas por Mayor y OEM ↓
            </a>
            <a href="#pe-tonelada" className={styles.secondaryButton}>
              Lotes por Tonelada ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Catálogo PDF 2026
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>TLC China–Perú 0%</strong>
              <span>Confirme Certificado de Origen SUNAT (SA 6911/6912)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Callao &amp; Chancay</strong>
              <span>Contenedor mixto FCL o consolidado LCL Guangzhou</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde US$ 12,70 / caja</strong>
              <span>60 tazas 12 oz + producción OEM vitrificada al horno</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde US$ 228 / ton</strong>
              <span>Lotes mixtos por tonelada para volumen en Lima</span>
            </div>
          </div>
        </div>
        <figure className={styles.heroMedia}>
          <Image
            src={hero.image}
            alt="Platos de loza blancos, vajillas para restaurante y tazas por mayor exportados de China al Callao y Chancay Perú — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Código {hero.code}:</strong> Plato tendido blanco brillante 23,5 cm — US$ 0,38 (200–999), US$ 0,36
            (1.000–4.999) y US$ 0,34 (≥5.000 pzas). Stock listo con fotos fechadas y detalle de CBM.
          </figcaption>
        </figure>
      </section>

      <section id="pe-platos" className={styles.section}>
        <h2>1. Platos de Loza Blancos, Porcelana Hotelera y Juegos de Vajilla por Mayoreo (MOQ 200)</h2>
        <p>
          Precios de fábrica para venta de vajilla al por mayor en Lima (Mesa Redonda / Mercado Central), restaurantes
          gastronómicos, cevicherías, hoteles y cadenas HORECA. Ver también{" "}
          <Link href="/es/vajilla-de-porcelana-por-mayor/">catálogo de porcelana por mayor →</Link>
        </p>
        <SpanishPriceTable
          ariaLabel="Platos de loza y porcelana por mayoreo para Perú"
          headers={["Producto y código", "Medida", "Precio USD publicado", "MOQ / Tramos", "Canal ideal en Perú"]}
          rows={plateRows}
          pagePath={pagePath}
        />
      </section>

      <section id="pe-tazas" className={styles.section}>
        <h2>2. Tazas por Mayor en Caja de 60 y Tazas Personalizadas OEM Corporativas</h2>
        <p>
          Combine platos pesados en la base del contenedor con cajas de 60 tazas de 12 oz, modelos bohemios de 450 ml o
          tazas con caja de regalo. <em>Importante: las tazas en stock no tienen capa de sublimación; para tazas personalizadas con logo trabajamos producción OEM con horneado cerámico.</em>{" "}
          Ver <Link href="/oem-odm/custom-ceramic-mugs/">guía OEM de tazas con logo →</Link>
        </p>
        <SpanishPriceTable
          ariaLabel="Tazas de cerámica por mayor y OEM para Perú"
          headers={["Modelo y código", "Capacidad / Empaque", "Precio USD publicado", "MOQ / Tramos", "Uso en Perú"]}
          rows={mugRows}
          pagePath={pagePath}
        />
      </section>

      <section id="pe-tonelada" className={styles.section}>
        <h2>3. Lotes de Vajilla y Platos de Loza por Tonelada para Importadores del Perú</h2>
        <p>
          Máximo rendimiento por dólar para distribuidores mayoristas de Lima y provincias. Calcule su costo unitario
          estimado antes de cotizar flete con nuestra{" "}
          <Link href="/guides/ceramic-price-per-ton-to-price-per-piece/">calculadora tonelada a pieza →</Link>
        </p>
        <p className={styles.disclaimer}>
          Precios de referencia en USD en origen (excluyen flete marítimo, seguro, IGV/percepción SUNAT y gastos
          portuarios). Confirme stock disponible, peso neto/bruto y Certificado de Origen TLC China–Perú con su agente
          de aduanas antes del pago.
        </p>
        <SpanishPriceTable
          ariaLabel="Lotes de vajilla por tonelada para Perú"
          headers={["Lote y código", "Formato / Mix", "Precio USD / Ton", "Tramos", "Perfil comprador"]}
          rows={tonRows}
          pagePath={pagePath}
        />
      </section>

      <section id="pe-logistica" className={styles.section}>
        <h2>4. Importación Directa China → Callao / Chancay (4 Pasos)</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Elija Callao/Chancay FCL o LCL Guangzhou</h3>
            <p>
              Importe contenedores mixtos 20GP/40HQ al Puerto del Callao o al Nuevo Puerto de Chancay, o inicie desde
              200 piezas / 6 cajas vía su agente consolidador LCL en Guangzhou o Yiwu.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Valide Fotos Fechadas y Packing List CBM</h3>
            <p>
              Enviamos fotos fechadas en almacén de Chaozhou, medidas de caja (CBM) y peso neto/bruto para que su
              operador logístico cotice el costo puesto en Lima con exactitud.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Certificado de Origen TLC China–Perú</h3>
            <p>
              Coordine con su agente de aduana la partida SA 6911.10 / 6912.00 para aplicar 0% de arancel bajo el TLC y
              revise nuestros <Link href="/factory/test-reports/">reportes SGS/ZTS 2023</Link>.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Estiba Segura y Cajas de Exportación</h3>
            <p>
              Empacamos con cartón reforzado de exportación y estiba equilibrada para proteger vajilla rumbo a Lima,
              Arequipa, Trujillo, Cusco o reventa regional.{" "}
              <Link href="/es/vajillas-por-mayor-chile/">Ver también página Chile / ZOFRI →</Link>
            </p>
          </div>
        </div>
      </section>

      <SpanishFaqSection faqs={faqs} />

      <SpanishQuoteSection
        heading="Solicite Fotos Fechadas, Packing List CBM y Cotización FOB / CIF Perú"
        intro="Indique el destino (Callao, Chancay o bodega consolidadora en Guangzhou), códigos de SKU y volumen estimado."
        whatsappHref={pageWhatsApp}
        whatsappLabel="Cotizar por WhatsApp para Perú"
        checklist={[
          "Puerto o destino (Callao, Nuevo Puerto de Chancay o bodega consolidada en Guangzhou/Yiwu)",
          "Códigos de SKU, lotes por tonelada o requerimiento de tazas personalizadas OEM al horno",
          "Volumen estimado (cajas LCL, toneladas, 20GP o 40HQ) y si requiere Certificado de Origen TLC",
        ]}
        initialProduct="Platos de loza, vajillas para restaurante y tazas por mayor — Perú"
        showInstagram
      />

      <SpanishFooter whatsappHref={pageWhatsApp} />
    </main>
  );
}
