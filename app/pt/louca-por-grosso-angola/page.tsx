import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/pt/louca-por-grosso-angola/";
const pageTitle = "Louça por Grosso da China: Angola & Moçambique | JOZING";
const pageDescription =
  "Importe louça e loiça de cerâmica por grosso da China para Angola (Luanda, Lobito) e Moçambique (Maputo, Beira): pratos desde US$ 0,17, chávenas e lotes.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Ol%C3%A1%20JOZING%2C%20escrevo%20de%20Angola%20(p%C3%A1gina%20pt%2Flouca-por-grosso-angola).%20Cidade%20ou%20porto%20(Luanda%20%2F%20Lobito)%3A%20___%20%2F%20Produto%20ou%20c%C3%B3digo%3A%20___%20%2F%20Quantidade%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      pt: "/pt/louca-ceramica-atacado-brasil/",
      "pt-AO": pagePath,
      "pt-MZ": pagePath,
      "pt-CV": pagePath,
      "pt-BR": "/pt/louca-ceramica-atacado-brasil/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "pt_AO",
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

type PtRow = {
  slug: string;
  label: string;
  cells: string[];
};

const tonRows: PtRow[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lote de louça branca sortida: pratos, tigelas e travessas",
    cells: ["Cerâmica branca mista", "US$ 258 · 242 · 228 / tonelada", "1–9 · 10–27 · ≥28 t", "Confirmar no packing list"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Lote misto de loiça branca grande em stock",
    cells: ["Pratos e tigelas brancas sortidas", "US$ 299 · 284 · 269 / tonelada", "1–14 · 15–27 · ≥28 t", "60–70 peças / caixa"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Loiça branca hoteleira de porcelana à tonelada",
    cells: ["Pratos, tigelas e travessas para hotéis", "US$ 460 · 450 · 435 / tonelada", "1–27 · 28–99 · ≥100 t", "Confirmar no packing list"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Mix de canecas, tigelas e pratos coloridos",
    cells: ["Alta rotação para armazéns e mercados", "US$ 588 · 559 · 529 / tonelada", "1–4 · 5–27 · ≥28 t", "60–70 peças / caixa"],
  },
];

const plateRows: PtRow[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Ramequins brancos canelados (9 cm e 10 cm)",
    cells: ["9 cm · 10 cm", "US$ 0,10–0,12 / peça", "≥200 peças", "Restaurantes e revenda"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Pratos brancos lisos e com divisórias",
    cells: ["16,5 cm · 20 cm", "US$ 0,17–0,23 / peça", "≥200 peças", "Lojas de desconto e cantinas"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Pratos e tigelas brancas caneladas para hotel",
    cells: ["20,6 cm (8,1\") · 25,9 cm (10,2\")", "US$ 0,22 · 0,42 / peça", "≥200 peças", "Porcelana / cerâmica hoteleira"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Prato raso branco brilhante 23,5 cm (9,3\")",
    cells: ["23,5 cm", "US$ 0,38 · 0,36 · 0,34 / peça", "200–999 · 1.000–4.999 · ≥5.000 peças", "Restaurantes, eventos e grossistas"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Pratos de porcelana 26,9 cm (10,6\"), 5 modelos",
    cells: ["26,9 cm", "US$ 0,51 / peça", "≥200 peças", "Hotéis e salões de festas"],
  },
  {
    slug: "wholesale-ceramic-soup-bowls-7-inch-white-deep-round-bulk-bowls",
    label: "Tigelas fundas brancas para sopa 17,8 cm (7\")",
    cells: ["17,8 cm", "US$ 1,27 / peça", "≥200 peças", "Restauração e hotelaria"],
  },
];

const cupSetRows: PtRow[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Canecas de cerâmica texturizadas sortidas (300–350 ml)",
    cells: ["300–350 ml", "US$ 0,23 · 0,22 · 0,21 / peça", "200–1.999 · 2.000–9.999 · ≥10.000 peças", "50–55 peças / caixa"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Canecas 12 oz (350–400 ml) sortidas vendidas à caixa",
    cells: ["350–400 ml", "US$ 16,10 · 14,60 · 13,40 · 12,70 / caixa", "6–39 · 40–99 · 100–999 · ≥1.000 caixas", "60 canecas / caixa"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Conjunto de chávena de café 220 ml com pires",
    cells: ["Chávena 220 ml + pires", "US$ 0,45 · 0,40 · 0,35 / conj.", "200–999 · 1.000–4.999 · ≥5.000 conj.", "Cafetarias, hotéis e revenda"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Caneca preta zodíaco 450 ml com caixa de presente",
    cells: ["450 ml em caixa", "US$ 0,52 · 0,51 · 0,49 / peça", "200–499 · 500–999 · ≥1.000 peças", "Lojas de presentes e festas"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "Conjunto de 2 pratos brancos em relevo (8\" + 10\")",
    cells: ["Conjunto 2 pratos", "US$ 0,90 · 0,80 · 0,70 / conj.", "200–999 · 1.000–4.999 · ≥5.000 conj.", "Casamentos e eventos"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Conjunto de jantar azul nórdico de 4 peças",
    cells: ["Aparelho de 4 peças", "US$ 2,32 / conjunto", "≥200 conjuntos", "Supermercados e lojas de lar"],
  },
];

const faqs = [
  {
    q: "Qual é a quantidade mínima para importar louça e loiça da China para Angola?",
    a: "Depende do artigo: a maioria dos pratos, tigelas, chávenas e conjuntos à peça começa em 200 unidades por modelo, as canecas sortidas à caixa começam em 6 caixas de 60 unidades, e os lotes vendidos ao peso começam em 1 tonelada. Não fazemos venda a retalho à unidade.",
  },
  {
    q: "Como funciona o envio marítimo para Angola (Luanda/Lobito) e Moçambique (Maputo/Beira)?",
    a: "Pode importar em contentor completo (20GP ou 40HQ, misturando várias referências de stock) ou em carga consolidada (LCL) através do seu transitário na China. Emitimos a fatura comercial e a lista de embalagem (packing list com caixas, peso bruto e volume CBM) para o seu despachante em Luanda, Lobito, Maputo, Beira ou Praia (Cabo Verde) calcular o frete e os direitos aduaneiros.",
  },
  {
    q: "Qual é a vantagem de comprar lotes de louça à tonelada para armazéns e lojas de desconto?",
    a: "Nos lotes por tonelada (US$ 228/t a partir de 28 t na louça branca sortida STOCK · 15), o preço é calculado pelo peso do lote, permitindo aos grandes grossistas em Luanda, Benguela ou Huambo obter um custo unitário reduzido para revenda em mercados e lojas de desconto.",
  },
  {
    q: "Os preços publicados já incluem o frete até Angola?",
    a: "Não. Os preços estão publicados em dólares americanos (USD) na origem. O Incoterm (FOB porto da China ou CIF Luanda / Lobito), o frete marítimo e a disponibilidade atual do stock são confirmados na cotação formal.",
  },
  {
    q: "Fazem canecas e chávenas personalizadas com logótipo?",
    a: "As canecas em stock desta página não possuem revestimento para sublimação. Se procura canecas ou pratos personalizados com logótipo queimado a alta temperatura para empresas, hotéis ou marcas, produzimos sob encomenda OEM/ODM em Chaozhou.",
  },
  {
    q: "A loiça possui relatórios laboratoriais e apoiam inspeção pré-embarque?",
    a: "Publicamos dois relatórios de 2023 (SGS CANHG2307611901 e ZTS23090909ZRCR1) referentes exclusivamente às amostras analisadas. Se a sua operação aduaneira em Angola exigir inspeção pré-embarque ou documentação específica, informe-nos antes de fechar o pedido para agendarmos antes do carregamento.",
  },
];

function rowWhatsApp(code: string) {
  const msg = `Olá JOZING, quero cotar o código ${code} para Angola (página jozing.com${pagePath}). Cidade/Porto (Luanda ou Lobito): ___ / Quantidade: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

function PtTable({ headers, rows, label }: { headers: string[]; rows: PtRow[]; label: string }) {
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

export default function AngolaPortugueseWholesalePage() {
  const heroProduct = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...tonRows, ...plateRows, ...cupSetRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Louça por grosso Angola", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Louça e loiça de cerâmica por grosso da China para Angola",
      inLanguage: "pt",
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
    <main lang="pt" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Armazém de 6.000 m² em Chaozhou, China → Grossistas, Armazéns e Importadores em Angola</span>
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
            <span>CERAMICS · ANGOLA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Mercados internacionais">
            <Link href={pagePath} aria-current="page">
              Angola &amp; Moçambique (PT)
            </Link>
            <Link href="/pt/louca-ceramica-atacado-brasil/" lang="pt-BR">
              Brasil (Atacado PT-BR)
            </Link>
            <Link href="/africa/wholesale-crockery/" lang="en">
              Africa Hub (EN)
            </Link>
            <Link href="/africa/south-africa-wholesale-crockery/" lang="en">
              South Africa &amp; SADC
            </Link>
            <Link href="/fr/vaisselle-professionnelle/" lang="fr">
              Français (Afrique)
            </Link>
          </nav>
          <a href="#cotar" className={styles.navCta}>
            Pedir cotação ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>FORNECEDOR B2B NA CHINA → ANGOLA (LUANDA · LOBITO) · MOÇAMBIQUE (MAPUTO · BEIRA) · CABO VERDE</p>
          <h1>Louça e loiça de cerâmica por grosso da China para importadores em Angola e Moçambique</h1>
          <p className={styles.badges}>Lotes a US$ 228/tonelada a partir de 28 t · Pratos desde US$ 0,17 · Chávenas e canecas em stock</p>
          <p>
            A JOZING Ceramics ({company.legalName}, experiência em cerâmica desde 2003) fornece{" "}
            <strong>louça e loiça por grosso</strong> diretamente do seu armazém de 6.000 m² em Chaozhou (Guangdong,
            China) para grandes grossistas, casas das louças, armazéns de revenda, lojas de desconto, supermercados e
            setor hoteleiro em <strong>Angola, Moçambique e Cabo Verde</strong>.
          </p>
          <p>
            Compare preços publicados em dólares (USD) para <strong>pratos de porcelana</strong>, <strong>tigelas</strong>,{" "}
            <strong>chávenas de café</strong>, <strong>canecas</strong>, <strong>conjuntos de jantar</strong> e lotes de
            stock vendidos à tonelada.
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
            Venda exclusiva por grosso (mínimo desde 200 peças, 6 caixas ou 1 tonelada). Sem venda a retalho por unidade.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Pratos de porcelana e louça branca por grosso da China para Angola JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Código {heroProduct.code}: prato raso branco brilhante de 23,5 cm desde US$ 0,34–0,38 por peça.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. Lotes de louça e loiça por tonelada (para grandes grossistas e contentores)</h2>
        <p>
          Para importadores que abastecem mercados grossistas e lojas de desconto em Luanda, Benguela, Lobito e Huambo,
          os lotes de stock à tonelada oferecem o menor custo de mercadoria para encher um contentor 20GP ou 40HQ.
        </p>
        <p className={styles.disclaimer}>
          Preços de referência publicados em USD; o Incoterm (FOB / CIF), o frete marítimo e a disponibilidade atual do
          lote são confirmados na cotação.
        </p>

        <PtTable
          label="Preços de lotes de louça de cerâmica por tonelada"
          headers={["Lote (Código)", "Composição", "Preço publicado (USD / tonelada)", "Escalões", "Embalagem"]}
          rows={tonRows}
        />

        <h2>2. Pratos de porcelana e tigelas por grosso</h2>
        <PtTable
          label="Preços de pratos de porcelana e tigelas por grosso"
          headers={["Artigo (Código)", "Dimensões", "Preço publicado (USD)", "Pedido mínimo", "Canal B2B"]}
          rows={plateRows}
        />

        <h2>3. Chávenas, canecas à caixa e conjuntos de jantar</h2>
        <PtTable
          label="Preços de chávenas, canecas e conjuntos de jantar"
          headers={["Artigo (Código)", "Capacidade / Formato", "Preço publicado (USD)", "Pedido mínimo", "Aplicação"]}
          rows={cupSetRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Como importar louça da China para Angola e Moçambique (Luanda, Lobito, Maputo e Beira)</h2>
              <ol>
                <li>
                  <strong>Escolha as referências em stock:</strong> envie-nos os códigos dos pratos, chávenas, canecas ou
                  lotes por tonelada e o volume pretendido.
                </li>
                <li>
                  <strong>Receba a cotação e o packing list real:</strong> confirmamos o stock disponível, número de
                  caixas, peso bruto e cubagem (CBM) para calcular o frete.
                </li>
                <li>
                  <strong>Carga consolidada (LCL) ou contentor (FCL):</strong> entregamos ao armazém do seu transitário
                  na China (Guangzhou / Shenzhen) para grupagem LCL ou carregamos contentor 20GP / 40HQ direto para o{" "}
                  <strong>Porto de Luanda</strong>, <strong>Porto do Lobito</strong>, <strong>Porto de Maputo</strong>{" "}
                  ou <strong>Porto da Beira</strong> (Moçambique).
                </li>
                <li>
                  <strong>Documentação de exportação:</strong> emitimos fatura comercial e lista de embalagem detalhada
                  (SH 6911.10 / 6912.00) para o seu despachante oficial em Angola ou Moçambique.
                </li>
              </ol>
            </div>

            <div className={styles.infoBox}>
              <h2>Qualidade, relatórios laboratoriais e inspeção</h2>
              <p>
                Publicamos dois relatórios laboratoriais de 2023: <strong>SGS CANHG2307611901</strong> (prato fundo de
                porcelana; chumbo &lt;0,1 mg/L e cádmio &lt;0,01 mg/L segundo referência ISO 6486-1) e{" "}
                <strong>ZTS23090909ZRCR1</strong> (resultado &quot;Pass&quot; nas amostras enviadas).
              </p>
              <p>
                Estes relatórios aplicam-se <strong>apenas às amostras analisadas</strong> e não constituem certificação
                global para todos os lotes. Caso o seu despachante exija inspeção pré-embarque ou ensaio específico do
                modelo encomendado, solicite-o antes de confirmar a encomenda.{" "}
                <Link href="/factory/test-reports/">Ver relatórios SGS e ZTS (em inglês) →</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="faq-pt">
        <h2 id="faq-pt">Perguntas frequentes — Importação de louça por grosso para Angola</h2>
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
            <p className={styles.eyebrow}>COTAÇÃO DIRETA DO ARMAZÉM NA CHINA</p>
            <h2>Peça fotos atuais do stock e cotação para Angola</h2>
            <p>
              Indique a sua cidade (Luanda, Lobito, Benguela, Huambo…), os códigos de interesse e a quantidade em
              caixas, peças, toneladas ou contentor.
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
          <InquiryForm locale="pt" initialProduct="Louça e loiça por grosso para Angola" compact />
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
            <Link href="/pt/louca-ceramica-atacado-brasil/" lang="pt-BR">
              Brasil (Louça atacado PT-BR)
            </Link>
            <Link href="/africa/wholesale-crockery/" lang="en">
              Africa Wholesale Crockery (EN)
            </Link>
            <Link href="/fr/vaisselle-professionnelle/" lang="fr">
              Vaisselle en gros Afrique (FR)
            </Link>
            <Link href="/es/vajilla-por-mayor/" lang="es">
              Vajilla por mayor (ES)
            </Link>
            <Link href="/stock/" lang="en">
              Catálogo completo (Inglês)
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
        aria-label="Contactar a JOZING no WhatsApp"
      >
        <b>WA</b>
        <span>WhatsApp B2B</span>
      </a>
    </main>
  );
}
