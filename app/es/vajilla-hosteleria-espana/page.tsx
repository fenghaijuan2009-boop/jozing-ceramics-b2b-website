import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../es-components";
import styles from "../es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/es/vajilla-hosteleria-espana/";
const pageTitle = "Vajilla Hostelería al por Mayor | Platos y Tazas | JOZING";
const pageDescription =
  "Vajilla hostelería y platos de porcelana blanca al por mayor desde China para España: platos desde $0,17, lotes por tonelada ($228/t) y tazas personalizadas.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hola%20JOZING%2C%20soy%20distribuidor%20o%20mayorista%20de%20hosteler%C3%ADa%20en%20Espa%C3%B1a%20(p%C3%A1gina%20es%2Fvajilla-hosteleria-espana).%20Puerto%2FCiudad%3A%20___%20%2F%20C%C3%B3digo%3A%20___%20%2F%20Cantidad%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "es-ES": pagePath,
      es: "/es/vajilla-por-mayor/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "es_ES",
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

const horecaPlateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Ramekines y cuencos blancos acanalados para tapas y salsas (9 y 10 cm)",
    cells: ["9 cm · 10 cm", "$0,10–$0,12 USD / ud.", "≥200 uds.", "Bares de tapas, postres y catering"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Platos blancos económicos lisos y divididos (16,5 y 20 cm)",
    cells: ["16,5 cm · 20 cm", "$0,17–$0,23 USD / ud.", "≥200 uds.", "Menaje barato hostelería y colectividades"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Platos y bols de porcelana blanca acanalada para hotel",
    cells: ["20,6 cm · 25,9 cm", "$0,22 · $0,42 USD / ud.", "≥200 uds.", "Hoteles, buffets y restaurantes"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Plato llano blanco brillo para hostelería 23,5 cm (9,3\")",
    cells: ["23,5 cm redondo", "$0,38 · $0,36 · $0,34 USD / ud.", "200–999 · 1.000–4.999 · ≥5.000 uds.", "Rotación diaria en restaurantes"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Plato llano porcelana hostelería 26,9 cm (10,6\", 5 modelos)",
    cells: ["26,9 cm", "$0,51 USD / ud.", "≥200 uds.", "Salones de eventos, hoteles y catering"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "Plato hondo / bol bajo blanco porcelana 19 cm (7,5\")",
    cells: ["19 cm · 0,53 kg", "$0,39 · $0,37 · $0,36 USD / ud.", "200–499 · 500–999 · ≥1.000 uds.", "Arroces, pastas, ensaladas y guisos"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "Fuentes rectangulares curvas de porcelana blanca (31, 37 y 47 cm)",
    cells: ["31 · 37 · 47 cm", "$0,40 · $0,54 · $1,26 USD / ud.", "≥200 uds. por medida", "Buffet libre, raciones y banquetes"],
  },
];

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Tazas de cerámica 12 oz surtidas en caja master (60 uds.)",
    cells: ["350–400 ml (60 uds./caja)", "$16,10 · $14,60 · $13,40 · $12,70 / caja", "6–39 · 40–99 · 100–999 · ≥1.000 cajas", "Desde ~$0,21 USD/taza (mayoristas)"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Tazas de café cerámica texturizadas 300–350 ml",
    cells: ["50–55 uds. / caja", "$0,23 · $0,22 · $0,21 USD / ud.", "200–1.999 · 2.000–9.999 · ≥10.000 uds.", "Desayunos de hotel y bazares"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "Tazas bohemias de cerámica 450 ml en 5 diseños geométricos",
    cells: ["450 ml (15,2 oz)", "$0,45 · $0,42 · $0,39 USD / ud.", "200–999 · 1.000–4.899 · ≥4.900 uds.", "Cafeterías, regalo y retail moderno"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Taza blanca de café con leche 220 ml con plato",
    cells: ["220 ml taza + plato", "$0,45 · $0,40 · $0,35 USD / juego", "200–999 · 1.000–4.999 · ≥5.000 juegos", "Cafeterías, bares y hoteles en España"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Tazas de porcelana para café solo / espresso 90 ml por tonelada",
    cells: ["90 ml porcelana blanca", "$808,80 · $779,40 · $735,30 / ton", "1–27 · 28–99 · ≥100 ton", "Tostadores y distribuidores HORECA"],
  },
];

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lote de liquidación: platos, bols y fuentes blancas por tonelada",
    cells: ["Surtido blanco económico", "$258 · $242 · $228 USD / ton", "1–9 · 10–27 · ≥28 ton", "Almacenes mayoristas y tiendas ahorro"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Platos blancos puros 8\" a 16\" surtidos por tonelada",
    cells: ["~1.000–1.100 uds./ton (est.)", "$430 · $418 · $398 USD / ton", "1–27 · 28–99 · ≥100 ton", "Vajilla barata hostelería y colectividades"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Porcelana blanca de hostelería y restaurante por tonelada",
    cells: ["Platos, bols y fuentes blancas", "$460 · $450 · $435 USD / ton", "1–27 · 28–99 · ≥100 ton", "Distribuidores de menaje HORECA"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Vajilla de porcelana negra para restaurantes por tonelada",
    cells: ["Platos y bols negros surtidos", "$515 · $485 · $455 USD / ton", "1–14 · 15–27 · ≥28 ton", "Restaurantes modernos y gastrobares"],
  },
];

const faqs = [
  {
    q: "¿Cómo comprar vajilla y platos de hostelería al por mayor directo de fábrica en China para España?",
    a: "Envíanos los códigos SKU que te interesen, cantidades (por piezas desde 200 uds., cajas master de 60 tazas o lotes por tonelada) y tu puerto de entrada en España (Valencia, Barcelona, Algeciras o Bilbao). Te enviamos fotos fechadas en nuestro almacén de 6.000 m² en Chaozhou, lista de empaque con peso neto/bruto y cotización FOB o CIF.",
  },
  {
    q: "¿Tienen informes de contacto con alimentos para la Unión Europea (Directiva 84/500/EEC)?",
    a: "JOZING publica dos informes originales de laboratorio de 2023 emitidos a nombre de Xiamen Jozing Industrial Co., Ltd.: informe ZTS ZTS23090909ZRCR1 (migración de plomo y cadmio con referencia a la Directiva 84/500/EEC y 2005/31/EC, resultado Pass sobre muestras de taza blanca y plato de color) e informe SGS CANHG2307611901 (ISO 6486-1 sobre muestra de plato sopero). Son informes específicos de las muestras ensayadas en 2023 y no certificados universales para todos los lotes; confirma siempre el ensayo específico de tu partida si tu cadena o aduana lo solicita.",
  },
  {
    q: "¿Qué deben revisar los importadores españoles respecto al código TARIC y derechos antidumping?",
    a: "Los precios publicados en USD corresponden a referencia en origen (sin flete marítimo, arancel, IVA ni gastos de despacho). La vajilla de porcelana suele clasificarse bajo 6911.10 y el resto de cerámica bajo 6912.00; los envíos desde China a la UE pueden estar sujetos a derechos antidumping en función de la partida TARIC vigente. Verifica siempre el tipo arancelario exacto con tu agente de aduanas en Valencia, Barcelona o Madrid antes de reservar el contenedor.",
  },
  {
    q: "¿Fabrican tazas personalizadas al por mayor con logotipo para cafeterías o empresas en España?",
    a: "Sí, a través de nuestra línea OEM/ODM producimos tazas personalizadas al por mayor con calcomanía cerámica cocida a alta temperatura (más resistente al lavavajillas industrial). Importante: las tazas de stock inmediato de esta página no llevan recubrimiento para prensa de sublimación; consulta nuestra página de OEM Custom Ceramic Mugs para plazos y pedido mínimo.",
  },
  {
    q: "¿Puedo mezclar platos de hostelería, fuentes blancas y cajas de 60 tazas en un contenedor 20GP o 40HQ?",
    a: "Sí. Consolidamos múltiples códigos desde nuestro almacén en Chaozhou respetando el pedido mínimo de cada referencia (desde 200 piezas o 6 cajas). Los platos pesados van en la parte inferior dentro del límite de peso del contenedor y las cajas de 60 tazas optimizan el volumen superior.",
  },
  {
    q: "¿Cuál es la diferencia entre stock de liquidación por tonelada y platos de hostelería por piezas?",
    a: "Los lotes por tonelada (desde $228 USD/ton en ≥28 t) reducen al máximo el coste unitario para almacenes mayoristas, bazares y distribuidores de menaje económico, pero son partidas finitas. Los platos por piezas (desde 200 uds., como el plato llano de 23,5 cm o 26,9 cm) ofrecen diámetros uniformes para servicio de mesa en hoteles y restaurantes.",
  },
];

function buildRowWa(code: string) {
  const msg = `Hola JOZING, solicito cotización B2B para España del código ${code} (página jozing.com${pagePath}). Puerto/Ciudad: ___ / Cantidad: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function SpainVajillaHosteleriaPage() {
  const plateItems = horecaPlateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...plateItems, ...mugItems, ...tonItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "es-ES",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "UK & Europe Wholesale", item: "https://www.jozing.com/eu/wholesale-clearance-crockery-uk/" },
          { "@type": "ListItem", position: 3, name: "Vajilla Hostelería España", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Vajilla hostelería, platos blancos de porcelana y tazas al por mayor para España — JOZING",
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
    <main className={styles.page} lang="es-ES">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Almacén Chaozhou (China) → Valencia · Barcelona · Algeciras · Bilbao · Madrid (Cobo Calleja)</span>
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
            <span>CERAMICS · ESPAÑA HORECA</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Navegación vajilla hostelería España">
            <Link href={pagePath} aria-current="page">
              España (Hostelería)
            </Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">
              Europa (EN)
            </Link>
            <Link href="/es/tazas-por-mayor/">Tazas por mayor</Link>
            <Link href="/es/vajilla-por-tonelada/">Lotes por tonelada</Link>
            <Link href="/es/mugs-vajillas-por-mayor-colombia/">Colombia</Link>
            <Link href="/factory/test-reports/">Informes UE 84/500</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Pedir presupuesto →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>ESPAÑA · VAJILLA HOSTELERÍA, PLATOS PORCELANA Y TAZAS AL POR MAYOR</span>
          <h1>Vajilla de Hostelería y Platos de Porcelana al por Mayor desde Fábrica en China</h1>
          <p>
            Abastece tu almacén de suministros de hostelería, cadena de restaurantes o mayorista de menaje en España
            directamente desde nuestro almacén de 6.000 m² en Chaozhou: <strong>platos de hostelería blancos desde $0,17 USD/ud.</strong>{" "}
            (MOQ 200 uds.), <strong>vajilla barata para hostelería por tonelada desde $228 USD/ton (≥28 t)</strong>,{" "}
            <strong>cajas de 60 tazas desde $12,70 USD/caja (≥1.000 cajas)</strong> y producción OEM de{" "}
            <strong>tazas personalizadas al por mayor</strong> con calca vitrificada.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Pedir fotos de stock y precios FOB/CIF por WhatsApp
            </a>
            <a href="#platos-hosteleria" className={styles.secondaryButton}>
              Ver tarifas de platos y tazas ↓
            </a>
            <Link href="/blog/how-many-plates-does-a-restaurant-need/" className={styles.textLink} lang="en">
              Calculadora de platos para restaurantes (EN) →
            </Link>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>Desde $0,17 – $0,34 / plato</strong>
              <span>Platos blancos de hostelería (MOQ 200 uds.)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde $228 / ton (≥28 t)</strong>
              <span>Lotes de vajilla blanca para mayoristas</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Informe 2023 UE 84/500/EEC</strong>
              <span>ZTS23090909ZRCR1 (alcance sobre muestra)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Almacén Chaozhou 6.000 m²</strong>
              <span>{company.legalName} (exp. 2003; reg. 2017)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={plateItems[3].product.image}
            alt="Platos blancos de porcelana para hostelería y restaurantes al por mayor desde China para España — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Stock inmediato para exportación a Europa:</strong> Confirmamos fotos fechadas, peso neto/bruto y
            packing list por código TARIC antes de cargar contenedor 20GP/40HQ.
          </figcaption>
        </figure>
      </section>

      <section id="platos-hosteleria" className={styles.section}>
        <h2>1. Platos de hostelería, fuentes blancas y vajilla barata para restaurantes (MOQ 200 uds.)</h2>
        <p>
          Modelos de alta rotación para distribuidores de menaje HORECA, hoteles, salones de bodas, bares de tapas y
          colectividades que necesitan diámetros uniformes a precio directo de origen.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Producto y código SKU</th>
                <th scope="col">Diámetro / Medida</th>
                <th scope="col">Precio publicado (USD)</th>
                <th scope="col">MOQ / Escalas</th>
                <th scope="col">Uso en hostelería</th>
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
      </section>

      <section id="tazas-espana" className={styles.section}>
        <h2>2. Tazas de café para hostelería, cajas de 60 tazas y tazas personalizadas al por mayor</h2>
        <p>
          Combina platos pesados en la base del contenedor con cajas master de 60 tazas de café, juegos de taza con
          plato para desayuno/espresso y nuestros mugs bohemios de 450 ml. Para{" "}
          <strong>tazas personalizadas al por mayor con logo corporativo</strong> (calcomanía vitrificada en horno, no
          sublimación), revisa nuestra línea{" "}
          <Link href="/oem-odm/custom-ceramic-mugs/" lang="en">
            OEM Custom Ceramic Mugs →
          </Link>
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Producto y código SKU</th>
                <th scope="col">Capacidad / Caja</th>
                <th scope="col">Precio publicado (USD)</th>
                <th scope="col">MOQ / Escalas</th>
                <th scope="col">Canal en España</th>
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

      <section id="lotes-tonelada" className={styles.section}>
        <h2>3. Vajilla barata para hostelería y mayoristas por tonelada (desde $228 USD/ton en ≥28 t)</h2>
        <p>
          Opción de máxima rentabilidad para almacenes mayoristas (Madrid Cobo Calleja, Badalona, Valencia, Sevilla,
          Canarias), tiendas multiprecio y distribuidores que compran por contenedor completo.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Lote y código SKU</th>
                <th scope="col">Surtido / Referencia</th>
                <th scope="col">Precio publicado (USD/ton)</th>
                <th scope="col">Escalas de tonelaje</th>
                <th scope="col">Perfil comprador</th>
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
        <p className={styles.disclaimer}>
          <strong>Nota sobre precios y aduanas UE:</strong> Todas las tarifas en USD son referencias de catálogo en
          origen (sin flete marítimo, derechos TARIC/antidumping ni IVA). Confirmamos existencias, peso neto/bruto y
          cotización FOB o CIF a Valencia, Barcelona, Algeciras o Bilbao por escrito.
        </p>
      </section>

      <section id="importar-espana" className={styles.section}>
        <h2>4. Importación a España (Valencia, Barcelona, Algeciras y Bilbao): 4 puntos clave</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Define catálogo y puerto español</h3>
            <p>
              Envíanos los códigos SKU, cantidades (piezas, cajas de 60 tazas o toneladas) y tu puerto preferido
              (Valencia, Barcelona, Algeciras, Bilbao o Las Palmas).
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Verifica informes UE 84/500/EEC</h3>
            <p>
              Consulta nuestros{" "}
              <Link href="/factory/test-reports/">informes 2023 ZTS (UE 84/500/EEC) y SGS (ISO 6486-1)</Link>{" "}
              específicos de muestra y confirma si tu pedido requiere ensayo de lote previo al embarque.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Confirma TARIC 6911 / 6912 con tu transitario</h3>
            <p>
              Entregamos factura proforma y packing list detallado con peso neto y bruto para que tu agente de aduanas
              valide arancel, posible antidumping UE y coste puesto en almacén en EUR.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Carga mixta 20GP / 40HQ e inspección</h3>
            <p>
              Admitimos inspección de calidad previa en Chaozhou antes de cerrar el contenedor y emitimos factura
              comercial, packing list y B/L. Consulta también nuestra{" "}
              <Link href="/guides/chaozhou-ceramic-container-ton-benchmark-2026/" lang="en">
                guía de carga de contenedores 2026 →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Preguntas frecuentes de importadores y distribuidores HORECA en España</h2>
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
            <span className={styles.eyebrow}>PRESUPUESTO B2B DIRECTO DE FÁBRICA · CHAOZHOU</span>
            <h2>Solicita fotos actuales de almacén, packing list y oferta FOB/CIF para España</h2>
            <p>
              Indícanos tu ciudad o puerto (Valencia, Barcelona, Algeciras o Bilbao), códigos de platos o tazas y
              volumen estimado para enviarte una oferta detallada.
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
              Más páginas europeas y en español:{" "}
              <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">
                UK &amp; Europe Clearance (EN)
              </Link>{" "}
              ·{" "}
              <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">
                France (FR)
              </Link>{" "}
              ·{" "}
              <Link href="/de/geschirr-restposten-grosshandel/" lang="de">
                Deutschland (DE)
              </Link>{" "}
              · <Link href="/es/mugs-vajillas-por-mayor-colombia/">Colombia (ES)</Link> ·{" "}
              <Link href="/es/vajilla-por-mayor/">Latinoamérica (ES)</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="es"
              initialProduct="Vajilla de hostelería, platos blancos y tazas al por mayor (España)"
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
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">
              UK &amp; Europe
            </Link>
            <Link href="/es/vajilla-por-mayor/">Vajilla por mayor</Link>
            <Link href="/es/tazas-por-mayor/">Tazas por mayor</Link>
            <Link href="/es/mugs-vajillas-por-mayor-colombia/">Colombia</Link>
            <Link href="/factory/test-reports/">Informes UE 84/500 y SGS</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar a JOZING por WhatsApp para España"
      >
        <b>WA</b>
        <span>Presupuesto WhatsApp</span>
      </a>
    </main>
  );
}
