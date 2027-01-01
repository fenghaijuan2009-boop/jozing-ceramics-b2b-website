import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/pt/pratos-canecas-porcelana-atacado/";
const pageTitle = "Pratos Restaurante Atacado, Porcelana e Canecas | JOZING";
const pageDescription =
  "Pratos restaurante atacado em porcelana branca (desde US$ 0,34), travessas, xícaras e canecas caixa fechada (60 un.) direto de fábrica na China para o Brasil.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Ol%C3%A1%20JOZING%2C%20escrevo%20do%20Brasil%20(p%C3%A1gina%20pt%2Fpratos-canecas-porcelana-atacado).%20Canal%20(Restaurante%20%2F%20Hotelaria%20%2F%20Atacadista)%3A%20___%20%2F%20Produto%3A%20___%20%2F%20Quantidade%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "pt-BR": pagePath,
      "pt-PT": "/pt/loica-pratos-restaurante-portugal/",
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

const horecaPlateRows: BrRow[] = [
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Prato raso branco brilhante 23,5 cm (9,3\")",
    cells: ["23,5 cm", "US$ 0,38 · 0,36 · 0,34 / peça", "200–999 · 1.000–4.999 · ≥5.000", "Restaurantes e buffets"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Prato raso porcelana branca 26,9 cm (10,6\"), 5 modelos",
    cells: ["26,9 cm", "US$ 0,51 / peça", "≥200 peças", "Hotéis, restaurantes e banquetes"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Pratos e bowls brancos canelados linha hotel",
    cells: ["20,6 cm · 25,9 cm", "US$ 0,22 · 0,42 / peça", "≥200 peças", "Linha branca hoteleira"],
  },
  {
    slug: "10-2inch-and-8-3inch-white-ceramic-steak-plate-set",
    label: "Jogo de 2 pratos brancos (26 cm raso + 21 cm sobremesa)",
    cells: ["2 peças / conjunto", "US$ 0,90 / conjunto", "≥200 conjuntos", "Churrascarias, bares e eventos"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "Bowl raso branco de porcelana 19 cm (7,5\") com borda",
    cells: ["19 cm · 0,53 kg", "US$ 0,39 · 0,37 · 0,36 / peça", "200–499 · 500–999 · ≥1.000", "Massas, risotos e saladas"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "Travessas brancas retangulares curvas (31, 37 e 47 cm)",
    cells: ["12\" · 15\" · 19\"", "US$ 0,40 · 0,54 · 1,26 / peça", "≥200 peças por tamanho", "Self-service, buffets e hotéis"],
  },
  {
    slug: "wholesale-ceramic-soup-bowls-7-inch-white-deep-round-bulk-bowls",
    label: "Tigela funda branca de porcelana 17,8 cm (7\")",
    cells: ["17,8 cm", "US$ 1,27 / peça", "≥200 peças", "Caldos, sopas e ramen"],
  },
];

const mugRows: BrRow[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Canecas de cerâmica texturizadas sortidas (300–350 ml)",
    cells: ["300–350 ml", "US$ 0,23 · 0,22 · 0,21 / peça", "200–1.999 · 2.000–9.999 · ≥10.000", "50–55 un. / caixa"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "Canecas brancas de cerâmica 12 oz (350–400 ml)",
    cells: ["350–400 ml", "US$ 0,24 · 0,22 · 0,21 / peça", "1.000–2.999 · 3.000–9.999 · ≥10.000", "Atacado e corporativo"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Canecas 12 oz sortidas vendidas em caixa fechada (60 un.)",
    cells: ["60 canecas / caixa", "US$ 16,10 · 14,60 · 13,40 · 12,70 / cx", "6–39 · 40–99 · 100–999 · ≥1.000 cx", "Revenda Brás / 25 de Março"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "Canecas boêmias de cerâmica 450 ml em 5 estampas geométricas",
    cells: ["450 ml (5 desenhos)", "US$ 0,45 · 0,42 · 0,39 / peça", "200–999 · 1.000–4.899 · ≥4.900", "Cafeterias, presentes e varejo"],
  },
  {
    slug: "wholesale-400-450-ml-round-belly-porcelain-coffee-mugs-with-color-matched-rims-handles",
    label: "Canecas bojudas de porcelana 400–450 ml (4 cores de borda)",
    cells: ["400–450 ml", "US$ 0,42 / peça", "≥200 peças", "Cafeterias e lojas de presentes"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Canecas criativas 3D com bichinhos sortidos",
    cells: ["54 un. / caixa", "US$ 0,42 · 0,38 · 0,33 / peça", "1.000–9.999 · 10.000–29.999 · ≥30.000", "62 × 35 × 33 cm · 24–25 kg"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Caneca preta zodíaco 450 ml com caixa para presente",
    cells: ["450 ml c/ caixa", "US$ 0,52 · 0,51 · 0,49 / peça", "200–499 · 500–999 · ≥1.000", "Presentes e datas sazonais"],
  },
];

const cupSetRows: BrRow[] = [
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Xícara de café/chá 220 ml com pires",
    cells: ["220 ml + pires", "US$ 0,45 · 0,40 · 0,35 / conj.", "200–999 · 1.000–4.999 · ≥5.000", "Padarias, hotéis e cafeterias"],
  },
  {
    slug: "250ml-white-ceramic-coffee-cup-and-saucer-set-in-three-styles",
    label: "Xícara branca 250 ml com pires em 3 estilos",
    cells: ["250 ml + pires", "US$ 0,45 / conjunto", "≥200 conjuntos", "Café da manhã de hotéis"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Xícara de café expresso 90 ml com pires por tonelada",
    cells: ["90 ml (à tonelada)", "US$ 808,80 · 779,40 · 735,30 / ton.", "1–27 · 28–99 · ≥100 t", "Confirmar pares completos"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "Jogo de 2 pratos brancos em relevo (20 cm + 25,5 cm)",
    cells: ["2 pratos / conj.", "US$ 0,90 · 0,80 · 0,70 / conj.", "200–999 · 1.000–4.999 · ≥5.000", "Buffets e locadoras de festas"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Aparelho de jantar azul nórdico 4 peças",
    cells: ["Jogo 4 peças", "US$ 2,32 / conjunto", "≥200 conjuntos", "Lojas de departamento e lar"],
  },
];

const faqs = [
  {
    q: "Qual a diferença entre comprar pratos brancos em pronta entrega ou por encomenda OEM?",
    a: "A pronta entrega oferece menor custo e embarque mais ágil para inaugurações, buffets ou promoções, mas a reposição exata do mesmo desenho depende do estoque remanescente. Para redes de hotéis ou restaurantes que exigem reposição contínua da mesma linha branca ao longo dos anos, trabalhamos com produção OEM/ODM sob amostra aprovada.",
  },
  {
    q: "Quantas canecas vêm por caixa fechada na JOZING?",
    a: "Varia por modelo: as canecas sortidas 12 oz à caixa (JZ-A11000037694588) são embaladas com 60 canecas por caixa fechada; as texturizadas de 300–350 ml (STOCK · 10) usam caixas de 50–55 unidades; e as canecas 3D de bichinhos (JZ-A1601655571782) vêm com 54 unidades por caixa (62 × 35 × 33 cm, 24–25 kg bruto). Sempre confirme o packing list final antes do embarque.",
  },
  {
    q: "Essas canecas de cerâmica brancas têm revestimento para sublimação?",
    a: "Não. Nenhuma caneca em pronta entrega desta página possui resina para prensa de sublimação. Se você busca canecas ou xícaras com a logomarca da sua empresa ou cafeteria, produzimos sob medida em OEM/ODM com decalque queimado em forno de alta temperatura (mais resistente à lava-louças).",
  },
  {
    q: "Posso misturar pratos rasos, bowls, travessas e canecas no mesmo contêiner para o Brasil?",
    a: "Sim. Desde que cada item atenda ao seu MOQ individual (a partir de 200 peças ou 6 caixas fechadas), consolidamos vários códigos em um único contêiner 20GP ou 40HQ para Santos, Itajaí, Paranaguá ou Suape, emitindo lista de embalagem separada por NCM, peso líquido e peso bruto.",
  },
  {
    q: "Os pratos e xícaras vão à lava-louças industrial e ao micro-ondas?",
    a: "Depende da peça e da decoração: itens com filete dourado (como canecas com constelação dourada ou pratos com borda metálica) não são indicados para micro-ondas. Confirme as instruções de uso e, quando necessário, solicite amostra física para testar nas suas racks de lava-louças antes do pedido em volume.",
  },
  {
    q: "Como estimar o custo por par completo em xícaras vendidas por tonelada?",
    a: "Em lotes vendidos ao peso (como as xícaras de expresso 90 ml STOCK · 11), sempre solicite a contagem separada de xícaras e pires no lote atual e divida o valor total da mercadoria apenas pelo número de pares completos utilizáveis antes de comparar com preços por conjunto.",
  },
];

function rowWhatsApp(code: string) {
  const msg = `Olá JOZING, quero cotar ${code} para o Brasil (página jozing.com${pagePath}). Cidade/Porto: ___ / Quantidade: ___`;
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

export default function BrazilPlatesMugsWholesalePage() {
  const heroProduct = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...horecaPlateRows, ...mugRows, ...cupSetRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Louça Atacado Brasil", item: "https://www.jozing.com/pt/louca-ceramica-atacado-brasil/" },
        { "@type": "ListItem", position: 3, name: "Pratos e Canecas Atacado", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Pratos de porcelana para hotelaria e canecas de cerâmica em caixa fechada no atacado",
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
          <span>Chaozhou, China → Restaurantes, Buffets, Hotelaria e Atacadistas de Canecas no Brasil</span>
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
            <span>CERAMICS · BRASIL HORECA</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Páginas em português e mercados">
            <Link href="/pt/louca-ceramica-atacado-brasil/">
              Brasil (Atacado &amp; Tonelada)
            </Link>
            <Link href={pagePath} aria-current="page">
              Pratos &amp; Canecas
            </Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt-AO">
              Angola (PT)
            </Link>
            <Link href="/oem-odm/custom-ceramic-mugs/" lang="en">
              OEM Mugs (EN)
            </Link>
          </nav>
          <a href="#cotar" className={styles.navCta}>
            Pedir cotação ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>PRATOS RESTAURANTE ATACADO · LINHA BRANCA HOTELARIA &amp; CANECAS → BRASIL</p>
          <h1>Pratos restaurante atacado: porcelana branca, canecas em caixa fechada e xícaras para o Brasil</h1>
          <p className={styles.badges}>Pratos brancos desde US$ 0,34 (5.000+ un.) · Canecas US$ 0,21 (10.000+ un.) · Caixa 60 un. a US$ 12,70 (1.000+ cx)</p>
          <p>
            Esta página reúne as linhas da JOZING mais buscadas por importadores de <strong>pratos restaurante atacado</strong>,{" "}
            <strong>pratos de porcelana atacado</strong>, <strong>redes de hotelaria e buffets</strong> e{" "}
            <strong>atacado de canecas de porcelana</strong> (incluindo <strong>caneca branca atacado</strong>, canecas boêmias
            450 ml e <strong>xícaras atacado</strong>) no Brasil. Todos os códigos abaixo podem ser consolidados em um único
            contêiner misto.
          </p>
          <p>
            Se você procura lotes mistos de saldo vendidos por tonelada (a partir de US$ 228/t em 28+ t), consulte nosso{" "}
            <Link href="/pt/louca-ceramica-atacado-brasil/">guia principal de louça de cerâmica no atacado para o Brasil →</Link>
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Cotar no WhatsApp ↗
            </a>
            <a href="#cotar" className={styles.secondaryButton}>
              Pedir packing list →
            </a>
            <Link href="/stock/ceramic-plates/" className={styles.textLink} lang="en">
              Todos os pratos (EN)
            </Link>
          </div>
          <p className={styles.heroCaption}>
            Venda B2B por atacado com MOQ a partir de 200 peças ou 6 caixas fechadas. Canecas prontas não possuem resina para sublimação.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Pratos rasos de porcelana branca para restaurantes e hotelaria no atacado JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Código {heroProduct.code}: prato raso branco brilhante 23,5 cm — US$ 0,38 (200–999 un.) até US$ 0,34 (≥5.000 un.).
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. Pratos restaurante atacado: porcelana branca para restaurantes, hotelaria e buffets</h2>
        <p className={styles.disclaimer}>
          Valores de referência em USD na origem por faixa de quantidade. Solicite fotos recentes, peso líquido/bruto por
          caixa e cotação FOB/CIF para o seu porto brasileiro.
        </p>
        <BrTable
          label="Pratos brancos de porcelana e travessas para hotelaria no atacado"
          headers={["Produto (Código)", "Diâmetro / Medida", "Preço publicado (USD)", "Pedido mínimo", "Uso principal"]}
          rows={horecaPlateRows}
        />

        <h2>2. Canecas de porcelana por atacado (caixa fechada 60 un.) e caneca branca atacado</h2>
        <p>
          Opções para distribuidoras de utilidades domésticas (Brás, Pari, 25 de Março), supermercados, cafeterias e ações
          promocionais. Para personalização com logotipo queimado em forno, veja nossa página{" "}
          <Link href="/oem-odm/custom-ceramic-mugs/" lang="en">OEM Custom Ceramic Mugs →</Link>
        </p>
        <BrTable
          label="Canecas de cerâmica em caixa fechada e atacado por peça"
          headers={["Caneca (Código)", "Volume / Caixa", "Preço publicado (USD)", "Faixas de pedido", "Embalagem / Canal"]}
          rows={mugRows}
        />

        <h2>3. Xícaras atacado (xícara com pires 90–250 ml) e aparelho de jantar branco/porcelana</h2>
        <BrTable
          label="Xícaras com pires e aparelhos de jantar no atacado"
          headers={["Conjunto (Código)", "Formato", "Preço publicado (USD)", "Pedido mínimo", "Aplicação"]}
          rows={cupSetRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Guia rápido de tamanhos para restaurantes, buffets e eventos</h2>
              <ul>
                <li>
                  <strong>Prato sobremesa / entrada (19–21,5 cm):</strong> sobremesas, entradas, saladas e café da manhã.
                </li>
                <li>
                  <strong>Prato raso padrão (23,5–27 cm):</strong> prato principal em restaurantes comerciais, self-service
                  e buffets de casamento (ex.: 23,5 cm código JZ-A11000036994605 ou 26,9 cm código JZ-A11000035885813).
                </li>
                <li>
                  <strong>Bowl raso e tigela funda (17,8–19 cm):</strong> massas, risotos, poke, caldos e sopas.
                </li>
                <li>
                  <strong>Travessas retangulares (31, 37 e 47 cm):</strong> ilhas de buffet, entradas compartilhadas e
                  serviço de catering.
                </li>
              </ul>
              <p>
                <Link href="/blog/how-many-plates-does-a-restaurant-need/" lang="en">
                  Usar calculadora gratuita de quantidade de pratos para restaurantes (EN) →
                </Link>
              </p>
            </div>

            <div className={styles.infoBox}>
              <h2>Embalagem, peso líquido e transparência aduaneira</h2>
              <p>
                Cada caixa máster tem dimensões, peso líquido (cerâmica) e peso bruto (com caixa e divisórias) distintos.
                Antes de fechar um pedido misto para o Brasil, enviamos a planilha de embarque item a item para que seu
                despachante confira o enquadramento fiscal (NCM 6911/6912), os direitos antidumping aplicáveis e o custo
                final entregue no seu centro de distribuição.
              </p>
              <p>
                <Link href="/guides/ceramic-container-loading-guide/" lang="en">
                  Ler guia de carregamento de contêiner e cálculo de CBM (EN) →
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="faq-br-horeca">
        <h2 id="faq-br-horeca">Perguntas frequentes — Pratos de porcelana e canecas no atacado</h2>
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
            <p className={styles.eyebrow}>PEDIDO DE COTAÇÃO B2B — BRASIL</p>
            <h2>Receba preços atuais, pesos por caixa e plano de contêiner</h2>
            <p>
              Envie os códigos dos pratos, canecas ou xícaras, a quantidade desejada e o porto de destino no Brasil.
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
          <InquiryForm locale="pt-br" initialProduct="Pratos de porcelana e canecas atacado Brasil" compact />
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
            <Link href="/pt/louca-ceramica-atacado-brasil/">
              Louça de Cerâmica Atacado (BR)
            </Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt-AO">
              Angola (PT)
            </Link>
            <Link href="/stock/ceramic-plates/" lang="en">
              Wholesale Ceramic Plates (EN)
            </Link>
            <Link href="/stock/ceramic-mug-cup/" lang="en">
              Wholesale Ceramic Mugs (EN)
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
