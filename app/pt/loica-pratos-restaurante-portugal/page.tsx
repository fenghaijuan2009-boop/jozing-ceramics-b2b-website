import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/pt/loica-pratos-restaurante-portugal/";
const pageTitle = "Loiça e Pratos Restaurante por Grosso Portugal | JOZING";
const pageDescription =
  "Pratos restaurante e loiça hotelaria por grosso da China para Portugal: pratos brancos ($0,17+), canecas caixa 60 ($12,70) e lotes à tonelada ($228/t).";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Ol%C3%A1%20JOZING%2C%20somos%20distribuidor%20%2F%20importador%20em%20Portugal%20(p%C3%A1gina%20pt%2Floica-pratos-restaurante-portugal).%20Porto%2FCidade%3A%20___%20%2F%20C%C3%B3digo%3A%20___%20%2F%20Quantidade%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "pt-PT": pagePath,
      "pt-BR": "/pt/pratos-canecas-porcelana-atacado/",
      "pt-AO": "/pt/louca-por-grosso-angola/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "pt_PT",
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

const horecaRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Taças ramekin brancas caneladas para molhos e sobremesas (9 e 10 cm)",
    cells: ["9 cm · 10 cm", "$0,10–$0,12 USD / un.", "≥200 un.", "Restaurantes, pastelarias e catering"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Pratos brancos económicos lisos e com divisórias (16,5 e 20 cm)",
    cells: ["16,5 cm · 20 cm", "$0,17–$0,23 USD / un.", "≥200 un.", "Cantinas, revenda e descontos"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Pratos e taças de porcelana branca canelada para hotelaria",
    cells: ["20,6 cm · 25,9 cm", "$0,22 · $0,42 USD / un.", "≥200 un.", "Loiça hotelaria e restauração"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Prato raso branco brilhante para restaurante 23,5 cm (9,3\")",
    cells: ["23,5 cm redondo", "$0,38 · $0,36 · $0,34 USD / un.", "200–999 · 1.000–4.999 · ≥5.000", "Prato base para restauração"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Prato raso porcelana hotelaria 26,9 cm (10,6\", 5 desenhos)",
    cells: ["26,9 cm", "$0,51 USD / un.", "≥200 un.", "Hotéis no Algarve, Lisboa, Porto e quintas"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "Travessas retangulares curvas de porcelana branca (31, 37 e 47 cm)",
    cells: ["31 · 37 · 47 cm", "$0,40 · $0,54 · $1,26 USD / un.", "≥200 un. / medida", "Buffets, marisqueiras e eventos"],
  },
];

const mugTonRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Canecas de cerâmica 12 oz sortidas em caixa master (60 un.)",
    cells: ["350–400 ml (60/caixa)", "$16,10 · $14,60 · $13,40 · $12,70 / cx", "6–39 · 40–99 · 100–999 · ≥1.000 cx", "Revenda e grossistas em Portugal"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "Canecas boémias de cerâmica 450 ml em 5 padrões geométricos",
    cells: ["450 ml", "$0,45 · $0,42 · $0,39 USD / un.", "200–999 · 1.000–4.899 · ≥4.900", "Cafés, lojas de decoração e presentes"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Chávenas de café expresso / bica 90 ml em porcelana à tonelada",
    cells: ["90 ml porcelana branca", "$808,80 · $779,40 · $735,30 / ton", "1–27 · 28–99 · ≥100 t", "Torrefações e distribuidores HORECA"],
  },
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lote de liquidação de pratos e taças brancas à tonelada",
    cells: ["Sortido branco económico", "$258 · $242 · $228 USD / ton", "1–9 · 10–27 · ≥28 t", "Armazéns grossistas e lojas bazar"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Porcelana branca de hotelaria e restaurante à tonelada",
    cells: ["Pratos, taças e travessas", "$460 · $450 · $435 USD / ton", "1–27 · 28–99 · ≥100 t", "Distribuidores HORECA Portugal"],
  },
];

const faqs = [
  {
    q: "Como importar pratos de restaurante e loiça de hotelaria por grosso da China para Portugal?",
    a: "Envie os códigos SKU, quantidades pretendidas (a partir de 200 unidades por modelo, 6+ caixas de 60 canecas ou lotes à tonelada) e o porto português de descarga (Leixões/Porto, Lisboa ou Sines). Confirmamos stock atual no nosso armazém de 6.000 m² em Chaozhou, fotografias datadas, lista de embalagem (peso líquido/bruto) e proposta FOB ou CIF.",
  },
  {
    q: "A JOZING disponibiliza relatórios de contacto alimentar UE 84/500/EEC para a alfândega portuguesa?",
    a: "A JOZING publica dois relatórios laboratoriais de 2023 emitidos em nome de Xiamen Jozing Industrial Co., Ltd.: ZTS ZTS23090909ZRCR1 (migração de chumbo e cádmio com referência à Diretiva UE 84/500/EEC e 2005/31/EC, resultado Pass nas amostras de chávena branca e prato colorido) e SGS CANHG2307611901 (ISO 6486-1 para amostra de prato fundo). Estes relatórios aplicam-se apenas às amostras ensaiadas em 2023; confirme previamente se o seu lote exige ensaio específico.",
  },
  {
    q: "Que regras TARIC e antidumping devem ser confirmadas na importação para Leixões, Lisboa ou Sines?",
    a: "Os preços publicados em USD são valores de referência na origem (sem frete marítimo, direitos aduaneiros TARIC 6911.10 / 6912.00, eventuais direitos antidumping da UE nem IVA). Confirme sempre o enquadramento pautal exato junto do seu despachante oficial em Portugal antes de reservar o contentor.",
  },
];

function buildRowWa(code: string) {
  const msg = `Olá JOZING, pretendo cotação por grosso para Portugal do código ${code} (página jozing.com${pagePath}). Porto/Cidade: ___ / Quantidade: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function PortugalLoicaRestaurantePage() {
  const horecaItems = horecaRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const mugTonItems = mugTonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...horecaItems, ...mugTonItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "pt-PT",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "UK & Europe Wholesale", item: "https://www.jozing.com/eu/wholesale-clearance-crockery-uk/" },
          { "@type": "ListItem", position: 3, name: "Loiça e Pratos Restaurante Portugal", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Pratos restaurante, loiça de hotelaria e canecas por grosso para Portugal — JOZING",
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
    <main className={styles.page} lang="pt-PT">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Armazém Chaozhou (China) → Leixões (Porto) · Lisboa · Sines · Algarve · Madeira e Açores</span>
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
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics início">
            JOZING
            <span>CERAMICS · PORTUGAL HORECA</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Navegação loiça por grosso Portugal">
            <Link href={pagePath} aria-current="page">
              Portugal (UE)
            </Link>
            <Link href="/es/vajilla-hosteleria-espana/" lang="es-ES">España (ES)</Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">Europa (EN)</Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt-AO">Angola</Link>
            <Link href="/pt/pratos-canecas-porcelana-atacado/" lang="pt-BR">Brasil</Link>
            <Link href="/factory/test-reports/">Relatórios UE 84/500</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Pedir cotação →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>PORTUGAL B2B · PRATOS RESTAURANTE, LOIÇA HOTELARIA &amp; CANECAS POR GROSSO</span>
          <h1>Pratos para Restaurante, Loiça de Hotelaria e Canecas por Grosso para Portugal</h1>
          <p>
            Importe diretamente do nosso armazém de 6.000 m² em Chaozhou para distribuidores HORECA, cadeias hoteleiras
            (Lisboa, Porto, Algarve, Madeira) e armazéns grossistas em Portugal: <strong>pratos restaurante em porcelana branca desde $0,17–$0,51 USD/un.</strong>{" "}
            (MOQ 200 un.), <strong>canecas por grosso em caixa de 60 un. desde $12,70 USD/caixa (≥1.000 cx)</strong>,{" "}
            chávenas de café expresso 90 ml e <strong>lotes de loiça branca à tonelada desde $228 USD/ton (≥28 t)</strong>.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Pedir fotos de stock e proposta FOB/CIF Leixões ou Lisboa
            </a>
            <a href="#pratos-portugal" className={styles.secondaryButton}>
              Ver tabela de preços em USD ↓
            </a>
            <Link href="/blog/how-many-plates-does-a-restaurant-need/" className={styles.textLink} lang="en">
              Calculadora de pratos para restaurantes (EN) →
            </Link>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>Desde $0,17 – $0,51 / un.</strong>
              <span>Pratos brancos restaurante &amp; travessas</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde $12,70 / caixa (60 un.)</strong>
              <span>Canecas 12 oz por grosso (≥1.000 cx)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Desde $228 / ton (≥28 t)</strong>
              <span>Lotes económicos de loiça branca</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Relatório UE 84/500/EEC (2023)</strong>
              <span>ZTS23090909ZRCR1 (âmbito sobre amostra)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={horecaItems[3].product.image}
            alt="Pratos brancos de porcelana para restaurante e loiça de hotelaria por grosso para Portugal — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Exportação para Leixões, Lisboa e Sines:</strong> Fotos datadas do lote, CBM por caixa e packing
            list detalhado por código TARIC antes do embarque.
          </figcaption>
        </figure>
      </section>

      <section id="pratos-portugal" className={styles.section}>
        <h2>1. Pratos para restaurante, travessas e loiça de hotelaria por peça (MOQ 200 un.)</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Produto e código SKU</th>
                <th scope="col">Medida</th>
                <th scope="col">Preço publicado (USD)</th>
                <th scope="col">MOQ / Escalões</th>
                <th scope="col">Aplicação em Portugal</th>
                <th scope="col">Cotar</th>
              </tr>
            </thead>
            <tbody>
              {horecaItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image src={item.product.image} alt={item.label} width={52} height={52} className={styles.productThumb} loading="lazy" />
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
                    <a href={buildRowWa(item.product.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
                      Cotar
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="canecas-ton-portugal" className={styles.section}>
        <h2>2. Canecas por grosso, chávenas de bica/expresso e lotes à tonelada</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Produto / Lote SKU</th>
                <th scope="col">Formato / Embalagem</th>
                <th scope="col">Preço publicado (USD)</th>
                <th scope="col">MOQ / Escalões</th>
                <th scope="col">Canal</th>
                <th scope="col">Cotar</th>
              </tr>
            </thead>
            <tbody>
              {mugTonItems.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <div className={styles.productCell}>
                      <Image src={item.product.image} alt={item.label} width={52} height={52} className={styles.productThumb} loading="lazy" />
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
                    <a href={buildRowWa(item.product.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
                      Cotar
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>Nota aduaneira UE:</strong> Tarifas em USD de referência na origem (sem frete, direitos TARIC
          6911/6912, antidumping ou IVA). Confirme disponibilidade e oferta FOB/CIF Leixões, Lisboa ou Sines por escrito.
        </p>
      </section>

      <section id="faq" className={styles.section}>
        <h2>3. Perguntas frequentes — Importadores e distribuidores em Portugal</h2>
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
            <span className={styles.eyebrow}>COTAÇÃO DIRETA DE FÁBRICA · CHAOZHOU → PORTUGAL</span>
            <h2>Receba fotos de stock, packing list e proposta FOB/CIF</h2>
            <p>Indique o porto de descarga (Leixões, Lisboa ou Sines), códigos de loiça e quantidade estimada.</p>
            <ul>
              <li>
                <strong>WhatsApp B2B:</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <strong>E-mail:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <strong>Fornecedor:</strong> {company.legalName} (experiência desde 2003; registada em 2017)
              </li>
            </ul>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="pt" initialProduct="Loiça e pratos restaurante por grosso (Portugal)" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Início (EN)</Link>
            <Link href="/es/vajilla-hosteleria-espana/" lang="es-ES">España</Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">Europa (EN)</Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt-AO">Angola</Link>
            <Link href="/pt/pratos-canecas-porcelana-atacado/" lang="pt-BR">Brasil</Link>
            <Link href="/factory/test-reports/">Relatórios UE 84/500</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar a JOZING no WhatsApp para Portugal"
      >
        <b>WA</b>
        <span>WhatsApp Portugal</span>
      </a>
    </main>
  );
}
