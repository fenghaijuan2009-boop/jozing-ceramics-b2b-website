import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/pt/louca-ceramica-atacado-brasil/";
const pageTitle = "Louça de Cerâmica no Atacado da China — Brasil | JOZING";
const pageDescription =
  "Louças atacado, aparelho de jantar branco/porcelana e pratos da China para o Brasil: lotes a US$ 228/t (28+ t), ramequins, canecas caixa fechada e apoio NCM.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Ol%C3%A1%20JOZING%2C%20escrevo%20do%20Brasil%20(p%C3%A1gina%20pt%2Flouca-ceramica-atacado-brasil).%20Estado%20ou%20porto%20(Santos%20%2F%20Itaja%C3%AD%20%2F%20Paranagu%C3%A1%20%2F%20Suape)%3A%20___%20%2F%20C%C3%B3digo%20ou%20categoria%3A%20___%20%2F%20Volume%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "pt-BR": pagePath,
      "pt-AO": "/pt/louca-por-grosso-angola/",
      pt: pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "pt_BR",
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

type BrRow = {
  slug: string;
  label: string;
  cells: string[];
};

const tonRows: BrRow[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lote de louça branca sortida: pratos, bowls e travessas",
    cells: ["Cerâmica branca mista (saldo)", "US$ 258 · 242 · 228 / ton.", "1–9 · 10–27 · ≥28 t", "Confirmar no packing list"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Lote misto de louça branca grande em pronta entrega",
    cells: ["Pratos e tigelas brancas", "US$ 299 · 284 · 269 / ton.", "1–14 · 15–27 · ≥28 t", "60–70 peças / caixa"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Porcelana branca linha hotelaria vendida por tonelada",
    cells: ["Pratos, bowls e travessas", "US$ 460 · 450 · 435 / ton.", "1–27 · 28–99 · ≥100 t", "Confirmar peso líq./bruto"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Mix colorido de canecas, bowls e pratos por tonelada",
    cells: ["Alto giro para varejo popular", "US$ 588 · 559 · 529 / ton.", "1–4 · 5–27 · ≥28 t", "60–70 peças / caixa"],
  },
  {
    slug: "wholesale-hand-painted-mixed-ceramic-dinnerware-by-the-ton",
    label: "Louça de cerâmica pintada à mão sortida por tonelada",
    cells: ["Pratos, tigelas e canecas", "US$ 1.045 · 1.015 / ton.", "1–9 · ≥10 t", "50–60 peças / caixa"],
  },
];

const plateRows: BrRow[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Ramequins brancos canelados de porcelana (9 cm e 10 cm)",
    cells: ["9 cm · 10 cm", "US$ 0,10–0,12 / peça", "≥200 peças", "Sobremesas, molhos e hotelaria"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Pratos brancos lisos e com divisórias (16,5 e 20 cm)",
    cells: ["16,5 cm · 20 cm", "US$ 0,17–0,23 / peça", "≥200 peças", "Atacado popular e refeitórios"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Prato raso branco brilhante 23,5 cm (9,3\")",
    cells: ["23,5 cm", "US$ 0,38 · 0,36 · 0,34 / peça", "200–999 · 1.000–4.999 · ≥5.000", "Restaurantes, buffets e revenda"],
  },
  {
    slug: "white-square-pierced-ceramic-plates-in-two-lattice-designs",
    label: "Pratos quadrados brancos vazados (19 cm e 27 cm)",
    cells: ["19 cm · 27 cm", "Desde US$ 0,32 / peça", "≥200 peças", "Mesa posta e eventos"],
  },
  {
    slug: "10-2inch-and-8-3inch-white-ceramic-steak-plate-set",
    label: "Jogo de 2 pratos brancos (26 cm + 21 cm)",
    cells: ["Conjunto 2 pratos", "US$ 0,90 / conjunto", "≥200 conjuntos", "Restaurantes e lojas de utilidades"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "Bowl raso branco de porcelana 19 cm (7,5\")",
    cells: ["19 cm · 0,53 kg", "US$ 0,39 · 0,37 · 0,36 / peça", "200–499 · 500–999 · ≥1.000", "Massas, saladas e food service"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "Travessas retangulares curvas brancas (3 tamanhos)",
    cells: ["31 · 37 · 47 cm", "US$ 0,40 · 0,54 · 1,26 / peça", "≥200 peças por tamanho", "Buffets, hotéis e atacadistas"],
  },
];

const mugSetRows: BrRow[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Canecas de cerâmica texturizadas sortidas (300–350 ml)",
    cells: ["300–350 ml", "US$ 0,23 · 0,22 · 0,21 / peça", "200–1.999 · 2.000–9.999 · ≥10.000", "50–55 un. / caixa"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Canecas 12 oz (350–400 ml) sortidas em caixa fechada",
    cells: ["60 canecas / caixa", "US$ 16,10 · 14,60 · 13,40 · 12,70 / cx", "6–39 · 40–99 · 100–999 · ≥1.000 cx", "Atacadistas Brás / Pari / 25 de Março"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Xícara de café/chá 220 ml com pires",
    cells: ["220 ml + pires", "US$ 0,45 · 0,40 · 0,35 / conj.", "200–999 · 1.000–4.999 · ≥5.000", "Cafeterias, hotéis e bazar"],
  },
  {
    slug: "250ml-white-ceramic-coffee-cup-and-saucer-set-in-three-styles",
    label: "Xícara branca de café 250 ml com pires (3 modelos)",
    cells: ["250 ml + pires", "US$ 0,45 / conjunto", "≥200 conjuntos", "Hotelaria e revenda"],
  },
  {
    slug: "cute-ceramic-soup-and-cereal-bowls-with-handles",
    label: "Bowls fofos de cerâmica com alça (15 cm / 20 cm c/ alça)",
    cells: ["Estampas frutas e desenhos", "US$ 0,82 · 0,78 · 0,76 / peça", "520–4.999 · 5.000–9.999 · ≥10.000", "Lojas de presentes e utilidades"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Aparelho de jantar azul nórdico 4 peças",
    cells: ["Jogo 4 peças", "US$ 2,32 / conjunto", "≥200 conjuntos", "Lojas de decoração e varejo"],
  },
];

const faqs = [
  {
    q: "Qual é o pedido mínimo (MOQ) para importar louças da China para o Brasil?",
    a: "A venda é exclusivamente B2B no atacado (não vendemos varejo por unidade). Pratos, bowls, travessas e xícaras de pronta entrega começam normalmente em 200 peças ou conjuntos por código; canecas em caixa fechada começam em 6 caixas (360 canecas); e lotes de saldo por tonelada começam em 1 tonelada métrica.",
  },
  {
    q: "Como calcular o custo posto Brasil considerando NCM 6911/6912 e direitos antidumping?",
    a: "A importação comercial de louças de porcelana (NCM 6911) e cerâmica (NCM 6912) da China para o Brasil exige CNPJ habilitado no RADAR/Siscomex e análise prévia com despachante aduaneiro quanto a II, IPI, PIS/COFINS, ICMS estadual e medidas antidumping vigentes da GECEX/MDIC (calculadas sobre o peso líquido). A JOZING fornece fatura proforma e packing list detalhado com peso líquido, peso bruto e cubagem (CBM) para que seu despachante simule o custo exato antes do embarque.",
  },
  {
    q: "Para quais portos brasileiros vocês embarcam em contêiner 20GP ou 40HQ?",
    a: "Preparamos embarques FOB em porto chinês ou CIF para os principais portos de entrada de carga conteinerizada no Brasil, incluindo Porto de Santos (SP), Itajaí / Navegantes (SC), Paranaguá (PR), Rio de Janeiro (RJ) e Suape (PE). Também entregamos carga consolidada (LCL) no armazém do seu agente de cargas em Guangzhou ou Shenzhen.",
  },
  {
    q: "Os preços publicados em dólar já incluem frete marítimo e impostos no Brasil?",
    a: "Não. Os valores em USD são preços de referência publicados na origem para cada faixa de quantidade. O Incoterm (FOB ou CIF), a disponibilidade atual do lote, a embalagem de exportação e o frete marítimo são confirmados por escrito na cotação formal.",
  },
  {
    q: "As canecas em pronta entrega servem para sublimação no Brasil?",
    a: "Não. As canecas desta página são esmaltadas e prontas para revenda, cafeterias e brindes, sem resina para prensa de sublimação. Se sua empresa precisa de canecas ou pratos personalizados com marca própria (decalque queimado em alta temperatura ou cor pantone), atendemos sob encomenda OEM/ODM em Chaozhou.",
  },
  {
    q: "A JOZING fornece laudos laboratoriais para contato com alimentos e permite inspeção pré-embarque?",
    a: "Publicamos dois laudos de 2023 (SGS CANHG2307611901 e ZTS23090909ZRCR1) referentes exclusivamente às amostras ensaiadas — eles não certificam automaticamente todos os lotes atuais. Para requisitos específicos do mercado brasileiro ou conferência de qualidade antes do embarque, apoiamos inspeção pré-embarque (própria ou terceirizada) e ensaios por lote acordados na cotação.",
  },
];

function rowWhatsApp(code: string) {
  const msg = `Olá JOZING, quero cotar o código ${code} para o Brasil (página jozing.com${pagePath}). Porto/Estado: ___ / Quantidade: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

function BrTable({ headers, rows, label }: { headers: string[]; rows: BrRow[]; label: string }) {
  return (
    <div className={styles.tableWrap} role="region" aria-label={label} tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr>
            {headers.map((h) => (
              <th scope="col" key={h}>
                {h}
              </th>
            ))}
            <th scope="col">Cotação</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const product = getEsProduct(row.slug);
            return (
              <tr key={`${row.slug}-${idx}`}>
                <td>
                  <div className={styles.productCell}>
                    <Image
                      src={product.image}
                      alt={row.label}
                      width={52}
                      height={52}
                      className={styles.productThumb}
                      loading="lazy"
                    />
                    <div className={styles.productMeta}>
                      <Link href={`/products/${row.slug}/`}>{row.label}</Link>
                      <small>Código: {product.code}</small>
                    </div>
                  </div>
                </td>
                {row.cells.map((cell, ci) => (
                  <td key={ci}>{cell}</td>
                ))}
                <td>
                  <a href={rowWhatsApp(product.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
                    WhatsApp ↗
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function BrazilPortugueseWholesaleHubPage() {
  const heroProduct = getEsProduct("factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging");
  const allSlugs = Array.from(new Set([...tonRows, ...plateRows, ...mugSetRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Louça de Cerâmica Atacado Brasil", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Louça de cerâmica e porcelana no atacado da China para o Brasil",
      inLanguage: "pt-BR",
      numberOfItems: allSlugs.length,
      itemListElement: allSlugs.map((slug, i) => {
        const p = getEsProduct(slug);
        return {
          "@type": "ListItem",
          position: i + 1,
          name: p.name,
          sku: p.code,
          url: `https://www.jozing.com/products/${slug}/`,
        };
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];

  return (
    <main lang="pt-BR" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Armazém de 6.000 m² em Chaozhou, China → Importadores, Atacadistas e Hotelaria no Brasil</span>
          <span>
            <a href={`mailto:${company.email}`}>{company.email}</a> ·{" "}
            <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp {company.whatsapp}
            </a>
          </span>
        </div>
      </div>

      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics início">
            JOZING
            <span>CERAMICS · BRASIL B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Páginas em português e mercados">
            <Link href={pagePath} aria-current="page">
              Brasil (Atacado)
            </Link>
            <Link href="/pt/pratos-canecas-porcelana-atacado/">
              Pratos &amp; Canecas
            </Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt-AO">
              Angola (PT)
            </Link>
            <Link href="/es/vajilla-por-mayor/" lang="es">
              Español (LatAm)
            </Link>
            <Link href="/stock/" lang="en">
              English Catalog
            </Link>
          </nav>
          <a href="#cotar" className={styles.navCta}>
            Pedir cotação ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>EXPORTAÇÃO B2B DA CHINA → SANTOS · ITAJAÍ · PARANAGUÁ · SUAPE</p>
          <h1>Louça de cerâmica e pratos de porcelana no atacado da China para o Brasil</h1>
          <p className={styles.badges}>Lotes a US$ 228/t (a partir de 28 t) · Canecas 60 un./cx (US$ 12,70 em 1.000+ cx) · Pratos brancos desde US$ 0,17</p>
          <p>
            A JOZING Ceramics ({company.legalName}, atuação no setor cerâmico desde 2003) fornece{" "}
            <strong>louças de cerâmica e porcelana no atacado</strong> diretamente do nosso armazém de 6.000 m² em
            Chaozhou (Guangdong, China) para importadoras, atacadistas dos polos do Brás, Pari e 25 de Março, redes de
            utilidades domésticas e distribuidores de hotelaria e food service no Brasil.
          </p>
          <p>
            Compare tabelas abertas em dólar (USD) para <strong>louças atacado</strong> em lotes de saldo por tonelada,{" "}
            <strong>jogo de pratos porcelana</strong>, <strong>aparelho de jantar branco</strong> e{" "}
            <strong>aparelho de jantar porcelana</strong>, <strong>ramequins</strong>, <strong>travessas</strong>,{" "}
            <strong>canecas por atacado</strong> em caixa fechada e <strong>xícaras atacado</strong>. Para compras focadas
            em restaurantes e canecas, veja também nossa{" "}
            <Link href="/pt/pratos-canecas-porcelana-atacado/">página de pratos de porcelana e canecas no atacado →</Link>
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Cotar no WhatsApp ↗
            </a>
            <a href="#cotar" className={styles.secondaryButton}>
              Formulário B2B →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Catálogo 2026 (PDF)
            </a>
          </div>
          <p className={styles.heroCaption}>
            Venda exclusiva B2B por atacado (mínimos a partir de 200 peças, 6 caixas fechadas ou 1 tonelada). Não fazemos varejo.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Lotes de louça de cerâmica e porcelana branca no atacado da China para o Brasil JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Código {heroProduct.code}: lote misto de louça branca vendida por tonelada (US$ 258/t para 1–9 t; US$ 228/t a partir de 28 t).
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. Lotes de ponta de estoque e saldo de louças por tonelada</h2>
        <p>
          Para grandes importadores e atacadistas que abastecem lojas populares, redes de bazar e distribuidoras regionais
          no Brasil, a compra por tonelada entrega o menor custo de mercadoria por contêiner 20GP ou 40HQ.
        </p>
        <p className={styles.disclaimer}>
          Preços de referência publicados em USD na origem; disponibilidade atual do lote, peso líquido/bruto, Incoterm
          (FOB ou CIF) e frete marítimo são confirmados na cotação formal.
        </p>

        <BrTable
          label="Preços de lotes de louça de cerâmica por tonelada para o Brasil"
          headers={["Lote (Código)", "Composição", "Preço publicado (USD / ton.)", "Faixas de volume", "Embalagem"]}
          rows={tonRows}
        />

        <h2>2. Jogo de pratos de porcelana, ramequins, bowls e travessas (atacado louças)</h2>
        <p>
          Ideais para importadores de utilidades domésticas, buffets, restaurantes e redes de hotelaria.{" "}
          <Link href="/pt/pratos-canecas-porcelana-atacado/">Ver guia completo de tamanhos HoReCa e canecas →</Link>
        </p>
        <BrTable
          label="Preços de pratos de porcelana, bowls e travessas no atacado"
          headers={["Produto (Código)", "Dimensões", "Preço publicado (USD)", "Pedido mínimo", "Canal B2B"]}
          rows={plateRows}
        />

        <h2>3. Canecas por atacado (caixa fechada), xícaras atacado e aparelho de jantar porcelana</h2>
        <BrTable
          label="Preços de canecas em caixa fechada, xícaras e aparelhos de jantar"
          headers={["Produto (Código)", "Formato / Capacidade", "Preço publicado (USD)", "Pedido mínimo", "Aplicação"]}
          rows={mugSetRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Importação China → Brasil: NCM 6911/6912, peso líquido e portos</h2>
              <ol>
                <li>
                  <strong>Selecione códigos e peça o packing list real:</strong> enviamos fotos datadas do lote, número de
                  caixas, peso líquido da cerâmica, peso bruto e cubagem (CBM).
                </li>
                <li>
                  <strong>Simule impostos e antidumping com seu despachante:</strong> louças de porcelana (NCM 6911) e
                  cerâmica (NCM 6912) originárias da China exigem CNPJ com RADAR/Siscomex ativo e conferência prévia dos
                  tributos (II, IPI, PIS/COFINS, ICMS) e das resoluções vigentes de direitos antidumping da GECEX/MDIC.
                  Fornecemos os pesos exatos na proforma para sua simulação antes do pagamento.
                </li>
                <li>
                  <strong>Embarque FCL (20GP / 40HQ) ou LCL consolidado:</strong> embarcamos em contêiner misto para{" "}
                  <strong>Santos (SP)</strong>, <strong>Itajaí / Navegantes (SC)</strong>, <strong>Paranaguá (PR)</strong>{" "}
                  ou <strong>Suape (PE)</strong>, ou entregamos no armazém da sua trading/agente de cargas na China.
                </li>
                <li>
                  <strong>Embalagem reforçada para longo curso:</strong> caixas máster de exportação com divisórias
                  adequadas ao peso cerâmico para reduzir avarias no transporte marítimo.
                </li>
              </ol>
            </div>

            <div className={styles.infoBox}>
              <h2>Qualidade, laudos SGS/ZTS e produção OEM/ODM</h2>
              <p>
                Publicamos dois laudos laboratoriais de 2023: <strong>SGS CANHG2307611901</strong> (prato fundo de
                porcelana; chumbo &lt;0,1 mg/L e cádmio &lt;0,01 mg/L sob referência ISO 6486-1) e{" "}
                <strong>ZTS23090909ZRCR1</strong> (resultado &quot;Pass&quot; nas amostras submetidas).
              </p>
              <p>
                Esses relatórios cobrem <strong>exclusivamente as amostras analisadas</strong> e não certificam
                automaticamente todos os lotes de ponta de estoque. Se a sua importação exigir inspeção pré-embarque ou
                ensaio específico para o lote comprado, alinhe antes do fechamento do pedido.{" "}
                <Link href="/factory/test-reports/">Ver laudos SGS e ZTS (em inglês) →</Link>
              </p>
              <p>
                Precisa de linha contínua com reposição garantida, caixa colorida ou marca própria gravada no fundo?{" "}
                <Link href="/oem-odm/">Conheça nosso fluxo OEM/ODM →</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="faq-br">
        <h2 id="faq-br">Perguntas frequentes — Importar louça de cerâmica da China para o Brasil</h2>
        <div className={styles.faqList}>
          {faqs.map((item) => (
            <article key={item.q} className={styles.faqItem}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="cotar" className={styles.quoteSection}>
        <div className={styles.quoteGrid}>
          <div>
            <p className={styles.eyebrow}>COTAÇÃO DIRETA DO ARMAZÉM EM CHAOZHOU</p>
            <h2>Solicite fotos datadas, packing list e cotação para o Brasil</h2>
            <p>
              Informe seu porto de destino (Santos, Itajaí, Paranaguá, Suape…), os códigos de interesse e o volume em
              peças, caixas fechadas, toneladas ou contêiner.
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                Falar no WhatsApp ({company.whatsapp}) ↗
              </a>
            </p>
            <div className={styles.quoteContacts}>
              <p>
                <strong>WhatsApp B2B:</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </p>
              <p>
                <strong>E-mail de exportação:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          </div>
          <InquiryForm locale="pt-br" initialProduct="Louça de cerâmica no atacado para o Brasil" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>
              Armazém de {company.facilityArea}: {company.address}
            </p>
          </div>
          <nav className={styles.footerLinks} aria-label="Links do rodapé">
            <Link href="/pt/pratos-canecas-porcelana-atacado/">
              Pratos e Canecas Atacado (BR)
            </Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt-AO">
              Angola (Louça por grosso)
            </Link>
            <Link href="/es/vajilla-por-mayor/" lang="es">
              América Latina (Español)
            </Link>
            <Link href="/stock/" lang="en">
              Full Stock Catalog (EN)
            </Link>
            <Link href="/inquiry-privacy/">Privacidade</Link>
          </nav>
        </div>
      </footer>

      <a
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.waFloat}
        aria-label="Falar com a JOZING no WhatsApp"
      >
        <b>WA</b>
        <span>WhatsApp B2B</span>
      </a>
    </main>
  );
}
