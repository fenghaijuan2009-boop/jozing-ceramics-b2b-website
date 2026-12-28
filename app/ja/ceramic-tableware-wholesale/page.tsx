import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ja/ceramic-tableware-wholesale/";
const pageTitle = "業務用食器・白い食器 卸売＆名入れマグカップOEM｜JOZING";
const pageDescription =
  "中国・潮州の6,000㎡倉庫から業務用食器・白い食器・アウトレット陶器を卸売直輸出。トン売り激安ロット（28t〜US$228/t）、60個入りマグカップ箱売り、名入れOEM対応。2026年カタログPDF配布中。";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=%E3%81%93%E3%82%93%E3%81%AB%E3%81%A1%E3%81%AFJOZING%E6%A7%98%E3%80%82%E6%97%A5%E6%9C%AC%E5%90%91%E3%81%91%E3%81%AE%E6%A5%AD%E5%8B%99%E7%94%A8%E9%A3%9F%E5%99%A8%E3%83%BB%E3%83%9E%E3%82%B0%E3%82%AB%E3%83%83%E3%83%97%E5%8D%B8%E5%A3%B2%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E8%A6%8B%E7%A9%8D%E3%82%82%E3%82%8A%E3%82%92%E5%B8%8C%E6%9C%9B%E3%81%97%E3%81%BE%E3%81%99%EF%BC%88ja%2Fceramic-tableware-wholesale%EF%BC%89%E3%80%82%E6%B8%AF%EF%BC%88%E6%9D%B1%E4%BA%AC%2F%E5%A4%A7%E9%98%AA%2F%E7%A5%9E%E6%88%B8%2F%E5%90%8D%E5%8F%A4%E5%B1%8B%2F%E5%8D%9A%E5%A4%9A%EF%BC%89%EF%BC%9A___%20%2F%20%E5%93%81%E7%95%AA%EF%BC%9A___%20%2F%20%E6%95%B0%E9%87%8F%EF%BC%9A___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      ja: pagePath,
      "ja-JP": pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "ja_JP",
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

type JaRow = {
  slug: string;
  label: string;
  cells: string[];
};

const commercialRows: JaRow[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "白いココット・スフレ（ラムキン 9 cm・10 cm）",
    cells: ["9 cm · 10 cm", "US$ 0.10–0.12 / 個", "200個〜", "飲食店・デザート・ソース用"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "業務用 白いディナープレート 23.5 cm（9.3インチ）",
    cells: ["直径 23.5 cm", "US$ 0.38 · 0.36 · 0.34 / 枚", "200〜999 · 1,000〜4,999 · 5,000枚〜", "レストラン・カフェ・ホテル"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "ホテル仕様 26.9 cm 白磁メイン皿（5型）",
    cells: ["直径 26.9 cm", "US$ 0.51 / 枚", "200枚〜", "ホテル宴会・洋食レストラン"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "19 cm 白磁パスタ・サラダ用シャローボウル",
    cells: ["19 cm · 0.53 kg", "US$ 0.39 · 0.37 · 0.36 / 個", "200〜499 · 500〜999 · 1,000個〜", "パスタ・カフェ・ビストロ"],
  },
  {
    slug: "wholesale-ceramic-soup-bowls-7-inch-white-deep-round-bulk-bowls",
    label: "17.8 cm 白磁深型スープボウル・麺鉢（どんぶり）",
    cells: ["直径 17.8 cm", "US$ 1.27 / 個", "200個〜", "ラーメン・うどん・スープ用"],
  },
  {
    slug: "mini-ceramic-cocottes-with-lids-in-four-colors",
    label: "蓋付きミニ陶器ココット・グラタン皿（4色・オーブン対応）",
    cells: ["取っ手含 13.5–19 cm", "US$ 0.33–0.37 / 個", "200個〜", "グラタン・カフェ・雑貨店"],
  },
  {
    slug: "cute-ceramic-soup-and-cereal-bowls-with-handles",
    label: "持ち手付きデザインスープカップ（15 cm / 持ち手込20 cm）",
    cells: ["フルーツ・イラスト柄", "US$ 0.82 · 0.78 · 0.76 / 個", "520〜4,999 · 5,000〜9,999 · 10,000個〜", "雑貨チェーン・ギフト卸"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "白磁カーブ長角プラター・大皿（31 / 37 / 47 cm）",
    cells: ["12 / 15 / 19インチ", "US$ 0.40 · 0.54 · 1.26 / 枚", "各サイズ 200枚〜", "ビュッフェ・居酒屋・ケータリング"],
  },
];

const mugRows: JaRow[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "アソート質感マグカップ（300–350 ml）",
    cells: ["300–350 ml", "US$ 0.23 · 0.22 · 0.21 / 個", "200〜1,999 · 2,000〜9,999 · 10,000個〜", "50–55個 / カートン"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "白い陶器マグカップ 12 oz（350–400 ml）",
    cells: ["350–400 ml", "US$ 0.24 · 0.22 · 0.21 / 個", "1,000〜2,999 · 3,000〜9,999 · 10,000個〜", "カフェ・法人ノベルティ"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "12 oz コーヒーマグ箱売り（60個入りカートン）",
    cells: ["60個 / 箱", "US$ 16.10 · 14.60 · 13.40 · 12.70 / 箱", "6〜39 · 40〜99 · 100〜999 · 1,000箱〜", "ディスカウント・雑貨卸問屋"],
  },
  {
    slug: "wholesale-400-450-ml-round-belly-porcelain-coffee-mugs-with-color-matched-rims-handles",
    label: "丸胴おしゃれカフェマグ 400–450 ml（4色ライン）",
    cells: ["400–450 ml", "US$ 0.42 / 個", "200個〜", "カフェ・ライフスタイル雑貨"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 ml コーヒーカップ＆ソーサーセット",
    cells: ["220 ml + ソーサー", "US$ 0.45 · 0.40 · 0.35 / 客", "200〜999 · 1,000〜4,999 · 5,000客〜", "喫茶店・ホテル朝食"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "化粧箱入り 450 ml 星座ブラックマグ（ギフト向け）",
    cells: ["450 ml 箱付", "US$ 0.52 · 0.51 · 0.49 / 個", "200〜499 · 500〜999 · 1,000個〜", "ギフト・量販店"],
  },
];

const outletTonRows: JaRow[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "アウトレット白磁ミックス（皿・鉢・プレート トン売り）",
    cells: ["白磁アソート在庫", "US$ 258 · 242 · 228 / トン", "1〜9 · 10〜27 · 28t〜", "ディスカウント・業務用卸"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "大皿・中皿 白磁ミックス激安在庫ロット（トン売り）",
    cells: ["白磁プレート・ボウル", "US$ 299 · 284 · 269 / トン", "1〜14 · 15〜27 · 28t〜", "60–70個 / カートン"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "ホテル向け白磁食器アソート在庫（トン売り）",
    cells: ["プレート・ボウル・大皿", "US$ 460 · 450 · 435 / トン", "1〜27 · 28〜99 · 100t〜", "詳細パッキングリスト発行"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "カラー磁器ミックス（マグ・ボウル・皿 トン売り）",
    cells: ["量販・均一ショップ向け", "US$ 588 · 559 · 529 / トン", "1〜4 · 5〜27 · 28t〜", "60–70個 / カートン"],
  },
];

const faqs = [
  {
    q: "業務用食器・アウトレット在庫の最小発注数量（MOQ）はいくつからですか？",
    a: "法人・業者様向け卸売専用です（1点単位の個人販売は行っておりません）。既存在庫の白い皿・ボウル・カップ＆ソーサーは原則 200個（客）から、60個入りマグカップ箱売りは 6箱（360個）から、アウトレットのトン売りロットは 1トンから承ります。",
  },
  {
    q: "日本の食品衛生法（食品等輸入届出・鉛カドミウム溶出試験）への対応はどうなっていますか？",
    a: "JOZINGは2023年発行のサンプル試験報告書（SGS CANHG2307611901：ISO 6486-1参照で鉛<0.1 mg/L・カドミウム<0.01 mg/L、および ZTS23090909ZRCR1）を公開していますが、これらは提出サンプルのみを対象としており全在庫を自動保証するものではありません。日本の食品衛生法に基づく輸入届出や登録検査機関での溶出試験が必要な場合は、発注前に品番・釉薬仕様を確認し、必要書類・サンプル検査段取りをご相談ください。",
  },
  {
    q: "名入れマグカップやロゴ入り業務用食器（OEM/ODM）は製作できますか？",
    a: "はい。既存在庫品は昇華転写（サブリメーション）コーティング仕様ではありませんが、OEM/ODM生産にて高温焼成の転写ロゴ（名入れマグカップ・裏印バックスタンプ）、オリジナル釉薬カラー、専用化粧箱の製作に対応しております。デザイン・数量・ご希望納期をお知らせいただければ試作条件をお見積もりします。",
  },
  {
    q: "日本のどの港へ出荷できますか？小口混載（LCL）や複数品番の混載コンテナは可能ですか？",
    a: "中国華南（広東省潮州倉庫）より、東京港・横浜港・大阪港・神戸港・名古屋港・博多港向けのFOBまたはCIF海上輸送（20GP / 40HQ 複数品番混載）、およびお客様指定フォワーダー倉庫（広州・深圳等）へのLCL搬入に対応しています。",
  },
  {
    q: "表示されているUSドル単価には海上運賃や関税が含まれますか？",
    a: "含まれません。記載のUSD価格は数量帯ごとの中国出荷基準参考単価です。最新の在庫数、カートン寸法・CBM・総重量、FOB/CIF条件および海上運賃はお見積書にて正式に確定いたします。",
  },
  {
    q: "2026年版の業務用食器カタログや最新在庫写真はもらえますか？",
    a: "ページ上部のボタンから2026年カタログPDFをすぐにご覧いただけます。また在庫ロットは日々変動するため、ご検討中の品番またはご用途をお知らせいただければ、撮影日付入りの現物写真と最新パッキングリストをお送りします。",
  },
];

function rowWhatsApp(code: string) {
  const msg = `こんにちはJOZING様。品番 ${code} の日本向け卸売見積もりを依頼します（jozing.com${pagePath}）。希望港：___ / 数量：___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

function JaTable({ headers, rows, label }: { headers: string[]; rows: JaRow[]; label: string }) {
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
            <th scope="col">見積もり</th>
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
                      <small>品番: {product.code}</small>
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

export default function JapanWholesaleTablewarePage() {
  const heroProduct = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...commercialRows, ...mugRows, ...outletTonRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "業務用食器・陶器卸売（日本向け）", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "日本向け業務用食器・白い食器・マグカップ卸売リスト",
      inLanguage: "ja",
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
    <main lang="ja" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>中国・潮州 6,000㎡ 陶器倉庫 → 日本の業務用食器問屋・飲食店・雑貨バイヤー様向け直輸出</span>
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
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics トップページ">
            JOZING
            <span>CERAMICS · JAPAN B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="日本語メニュー・関連ページ">
            <Link href={pagePath} aria-current="page">
              日本語（業務用食器卸）
            </Link>
            <Link href="/ko/ceramic-tableware-wholesale/" lang="ko">
              한국어（그릇 도매）
            </Link>
            <Link href="/oem-odm/custom-ceramic-mugs/" lang="en">
              名入れOEMマグ（EN）
            </Link>
            <Link href="/stock/" lang="en">
              全在庫一覧（EN）
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            見積もり依頼 ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>中国・潮州倉庫直輸出 → 東京・横浜・大阪・神戸・名古屋・博多港</p>
          <h1>業務用食器・白い食器の中国直輸入卸売＆名入れマグカップOEM</h1>
          <p className={styles.badges}>白磁プレート US$0.34〜（5,000枚〜） · 60個箱売りマグ US$12.70（1,000箱〜） · トン売りアウトレット US$228/t（28t〜）</p>
          <p>
            JOZING Ceramics（{company.legalName}、陶磁器業界経験2003年〜・法人設立2017年）は、中国最大の陶磁器産地・広東省潮州の6,000㎡倉庫より、日本の<strong>業務用食器問屋</strong>、<strong>飲食店・ホテル資材バイヤー</strong>、<strong>ディスカウント・雑貨チェーン</strong>様向けに、即納在庫および<strong>名入れマグカップ・オリジナル食器（OEM/ODM）</strong>を直輸出しております。
          </p>
          <p>
            需要の高い<strong>白い食器</strong>、<strong>グラタン皿・ココット</strong>、<strong>持ち手付きスープカップ</strong>、<strong>ラーメン鉢</strong>、<strong>激安アウトレット在庫（トン売り）</strong>のUSD参考卸売価格を一覧で比較いただけます。
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsAppで相談 ↗
            </a>
            <a href="#quote" className={styles.secondaryButton}>
              日本語フォームで見積依頼 →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              業務用食器カタログ2026（PDF）
            </a>
          </div>
          <p className={styles.heroCaption}>
            法人・B2B卸売専用（200個〜 / 6カートン〜 / 1トン〜）。小口混載（LCL）から20GP/40HQコンテナ混載まで対応。
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="業務用白い食器・白磁プレート卸売 JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            品番 {heroProduct.code}：23.5 cm 業務用光沢白磁プレート（200〜999枚 US$0.38 / 5,000枚〜 US$0.34）。
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. 業務用 白い食器・グラタン皿・スープカップ・麺鉢 卸売価格表</h2>
        <p className={styles.disclaimer}>
          ※記載の単価は中国出荷基準の参考価格（USD）です。最新の在庫数・カートン梱包明細・FOB/CIF条件は正式見積書にてご案内いたします。
        </p>
        <JaTable
          label="業務用白い食器・グラタン皿・スープカップ卸売価格表"
          headers={["商品名（品番）", "サイズ・仕様", "公開卸売価格（USD）", "最小ロット / 数量帯", "主な用途"]}
          rows={commercialRows}
        />

        <h2>2. マグカップ箱売り（60個入）・コーヒーカップ＆名入れマグカップ OEM</h2>
        <p>
          カフェ・量販店向け即納マグカップに加え、企業ノベルティや飲食ブランド向けの<strong>名入れマグカップ（高温焼成ロゴ転写）・オリジナル釉薬OEM</strong>も小〜大ロットで承ります。{" "}
          <Link href="/oem-odm/custom-ceramic-mugs/" lang="en">OEMカスタムマグ詳細（英語）→</Link>
        </p>
        <JaTable
          label="マグカップ箱売り・カップ＆ソーサー卸売価格表"
          headers={["商品名（品番）", "容量・入数", "公開卸売価格（USD）", "最小ロット / 数量帯", "業態"]}
          rows={mugRows}
        />

        <h2>3. 業務用食器アウトレット・激安在庫ロット（トン売り）</h2>
        <p>
          コスト重視の量販店・均一ショップ・業務用アウトレット市場向けに、複数アイテムを重量単位で仕入れられるトン売り在庫をご用意しています。
        </p>
        <JaTable
          label="アウトレット業務用食器トン売り価格表"
          headers={["在庫ロット（品番）", "構成", "公開価格（USD / トン）", "数量帯", "梱包・用途"]}
          rows={outletTonRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>日本向け輸入の流れ（短納期海上輸送・食品衛生法確認）</h2>
              <ol>
                <li>
                  <strong>品番・数量のご連絡：</strong>ご希望の品番（複数混載可）、数量（個数・箱数・トン数）、荷揚げ港（東京・横浜・大阪・神戸・名古屋・博多）をお知らせください。
                </li>
                <li>
                  <strong>最新写真とパッキングリスト確認：</strong>日付入りの現物写真、カートン寸法・CBM・総重量、FOB/CIF見積書をお送りします。
                </li>
                <li>
                  <strong>食品衛生法・検査確認：</strong>日本への商業輸入では<strong>食品衛生法（食品等輸入届出）</strong>に基づく鉛・カドミウム溶出試験等の確認が重要です。該当品番の材質・釉薬情報やサンプル手配について事前にご相談ください。
                </li>
                <li>
                  <strong>梱包・出荷：</strong>輸出用強化カートンで梱包し、華南港より日本主要港へ出荷いたします。
                </li>
              </ol>
            </div>

            <div className={styles.infoBox}>
              <h2>第三者試験報告書（SGS・ZTS）の公開範囲について</h2>
              <p>
                JOZINGでは2023年発行の第三者機関試験報告書2件を公開しています：<strong>SGS CANHG2307611901</strong>（磁器スープ皿サンプル・ISO 6486-1参照：鉛 &lt;0.1 mg/L、カドミウム &lt;0.01 mg/L）および <strong>ZTS23090909ZRCR1</strong>（提出サンプルにてPass）。
              </p>
              <p>
                これらは<strong>提出された特定サンプルのみを対象とした記録</strong>であり、すべての在庫ロットや日本の登録検査機関試験を代替するものではありません。ご発注品目に合わせた検査・検品条件を事前にすり合わせいたします。{" "}
                <Link href="/factory/test-reports/" lang="en">試験報告書PDF原本を見る（英語）→</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="faq-ja">
        <h2 id="faq-ja">よくあるご質問 — 業務用食器・陶器の中国直輸入卸売</h2>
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
            <p className={styles.eyebrow}>中国・潮州倉庫 直輸出お見積もり</p>
            <h2>最新在庫写真・パッキングリスト・卸売見積もりを依頼する</h2>
            <p>
              品番、ご希望数量、名入れOEMの有無、日本の荷揚げ港をご記入ください。担当チームよりメールまたはWhatsAppにてご返信いたします。
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                WhatsAppで問い合わせ（{company.whatsapp}）↗
              </a>
            </p>
            <div className={styles.quoteContacts}>
              <p>
                <strong>WhatsApp B2B：</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </p>
              <p>
                <strong>輸出担当メール：</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          </div>
          <InquiryForm locale="ja" initialProduct="日本向け業務用食器・白い食器・マグカップ卸売" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics（{company.legalName}）</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>
              {company.facilityArea} 潮州倉庫：{company.address}
            </p>
          </div>
          <nav className={styles.footerLinks} aria-label="フッターリンク">
            <Link href="/ko/ceramic-tableware-wholesale/" lang="ko">
              한국어（그릇 도매）
            </Link>
            <Link href="/stock/ceramic-plates/" lang="en">
              Wholesale Plates (EN)
            </Link>
            <Link href="/oem-odm/custom-ceramic-mugs/" lang="en">
              OEM Custom Mugs (EN)
            </Link>
            <Link href="/guides/chaozhou-ceramic-container-ton-benchmark-2026/" lang="en">
              2026 Container Guide (EN)
            </Link>
            <Link href="/inquiry-privacy/">Privacy</Link>
          </nav>
        </div>
      </footer>

      <a
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.waFloat}
        aria-label="WhatsAppでJOZINGに問い合わせる"
      >
        <b>WA</b>
        <span>WhatsApp</span>
      </a>
    </main>
  );
}
