import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ko/ceramic-tableware-wholesale/";
const pageTitle = "업소용 그릇 도매·도자기 식기·머그컵 주문 제작(OEM) | JOZING";
const pageDescription =
  "중국 차오저우 6,000㎡ 창고 직수출 도자기 그릇 도매·업소용 식기·머그컵 제작(OEM). 톤 단위 땡처리(28톤~ US$228/t), 60개 박스 머그컵, 부산·인천항 FOB/CIF 견적 및 패킹리스트 제공.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=%EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94%20JOZING%2C%20%ED%95%9C%EA%B5%AD%20%EC%97%85%EC%86%8C%EC%9A%A9%20%EA%B7%B8%EB%A6%87%20%EB%8F%84%EB%A7%A4%20%EB%B0%8F%20%EB%A8%B8%EA%B7%B8%EC%BB%B5%20%EC%A0%9C%EC%9E%91%20%EA%B2%AC%EC%A0%81%20%EB%AC%B8%EC%9D%98%EB%93%9C%EB%A6%BD%EB%8B%88%EB%8B%A4%20(ko%2Fceramic-tableware-wholesale).%20%EB%8F%84%EC%B0%A9%ED%95%AD(%EB%B6%80%EC%82%B0%2F%EC%9D%B8%EC%B2%9C)%3A%20___%20%2F%20%ED%92%88%EB%B2%88%3A%20___%20%2F%20%EC%88%98%EB%9F%89%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      ko: pagePath,
      "ko-KR": pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "ko_KR",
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

type KoRow = {
  slug: string;
  label: string;
  cells: string[];
};

const tablewareRows: KoRow[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "화이트 플루티드 소스볼·라메킨 (9 cm · 10 cm)",
    cells: ["9 cm · 10 cm", "US$ 0.10–0.12 / 개", "200개~", "식당 반찬·디저트·소스용"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "업소용 화이트 유광 도자기 접시 23.5 cm (9.3인치)",
    cells: ["지름 23.5 cm", "US$ 0.38 · 0.36 · 0.34 / 개", "200~999 · 1,000~4,999 · 5,000개~", "식당·뷔페·도매 유통"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "호텔·레스토랑용 26.9 cm 화이트 메인 접시 (5종)",
    cells: ["지름 26.9 cm", "US$ 0.51 / 개", "200개~", "호텔·양식당·케이터링"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "19 cm 화이트 도자기 파스타·샐러드 볼",
    cells: ["19 cm · 0.53 kg", "US$ 0.39 · 0.37 · 0.36 / 개", "200~499 · 500~999 · 1,000개~", "파스타·브런치 카페"],
  },
  {
    slug: "wholesale-ceramic-soup-bowls-7-inch-white-deep-round-bulk-bowls",
    label: "17.8 cm 업소용 화이트 깊은 국그릇·면기 (7인치)",
    cells: ["지름 17.8 cm", "US$ 1.27 / 개", "200개~", "면기·탕기·국물 요리"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "화이트 곡선 직사각 서빙 접시 (31 / 37 / 47 cm)",
    cells: ["12 / 15 / 19인치", "US$ 0.40 · 0.54 · 1.26 / 개", "사이즈별 200개~", "뷔페·이자카야·연회"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "빈티지 엠보싱 화이트 도자기 2종 접시 세트 (8\"+10\")",
    cells: ["2피스 세트", "US$ 0.90 · 0.80 · 0.70 / 세트", "200~999 · 1,000~4,999 · 5,000세트~", "빈티지 그릇 도매·소품샵"],
  },
];

const mugRows: KoRow[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "텍스처 도자기 머그컵 믹스 (300–350 ml)",
    cells: ["300–350 ml", "US$ 0.23 · 0.22 · 0.21 / 개", "200~1,999 · 2,000~9,999 · 10,000개~", "50–55개 / 박스"],
  },
  {
    slug: "12oz-stock-ceramic-mugs-wholesale",
    label: "화이트 도자기 머그컵 12 oz (350–400 ml)",
    cells: ["350–400 ml", "US$ 0.24 · 0.22 · 0.21 / 개", "1,000~2,999 · 3,000~9,999 · 10,000개~", "대량 도매·기업 납품"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "12 oz 도자기 머그컵 60개 박스 도매",
    cells: ["60개 / 박스", "US$ 16.10 · 14.60 · 13.40 · 12.70 / 박스", "6~39 · 40~99 · 100~999 · 1,000박스~", "생활용품 할인점·도매상"],
  },
  {
    slug: "wholesale-400-450-ml-round-belly-porcelain-coffee-mugs-with-color-matched-rims-handles",
    label: "400–450 ml 컬러 라인 라운드 카페 머그컵 (4색)",
    cells: ["400–450 ml", "US$ 0.42 / 개", "200개~", "카페·리빙 편집샵"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 ml 카페 커피잔·소서 세트",
    cells: ["220 ml + 받침", "US$ 0.45 · 0.40 · 0.35 / 세트", "200~999 · 1,000~4,999 · 5,000세트~", "카페·호텔 조식"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "선물박스 포함 450 ml 블랙 별자리 머그컵",
    cells: ["450 ml 기프트박스", "US$ 0.52 · 0.51 · 0.49 / 개", "200~499 · 500~999 · 1,000개~", "기프트·판촉 도매"],
  },
];

const tonRows: KoRow[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "화이트 도자기 그릇 믹스 재고 (톤 단위 땡처리)",
    cells: ["접시·볼·찬기 믹스", "US$ 258 · 242 · 228 / 톤", "1~9 · 10~27 · 28톤~", "대형 도매·창고형 할인매장"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "화이트 중·대형 식기 믹스 재고 (톤 단위)",
    cells: ["화이트 접시·볼 믹스", "US$ 299 · 284 · 269 / 톤", "1~14 · 15~27 · 28톤~", "60–70개 / 박스"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "호텔용 화이트 도자기 식기 톤 단위 스톡",
    cells: ["접시·볼·플래터", "US$ 460 · 450 · 435 / 톤", "1~27 · 28~99 · 100톤~", "패킹리스트 별도 확인"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "컬러 생활 도자기 믹스 (머그·볼·접시 톤 단위)",
    cells: ["리빙·균일가 매장용", "US$ 588 · 559 · 529 / 톤", "1~4 · 5~27 · 28톤~", "60–70개 / 박스"],
  },
];

const faqs = [
  {
    q: "업소용 그릇 도매 및 도자기 식기 최소 주문 수량(MOQ)은 어떻게 되나요?",
    a: "JOZING은 B2B 사업자 도매 전용 수출업체입니다(소매 낱개 판매 불가). 기성 재고 접시·볼·커피잔 세트는 품목당 200개(세트)부터, 60개입 머그컵 박스는 6박스(360개)부터, 톤 단위 땡처리 재고는 1톤부터 주문 가능합니다.",
  },
  {
    q: "브랜드 로고 인쇄·머그컵 주문 제작(OEM/ODM)도 가능한가요?",
    a: "네, 가능합니다. 기성 재고 머그컵은 승화전사(열프레스) 코팅 제품이 아니므로, 기업 판촉물·카페 굿즈·자체 브랜드 식기가 필요하신 경우 차오저우 공장 OEM/ODM 생산을 통해 고온 소성 전사 로고, 원하는 유약 컬러, 개별 선물박스로 맞춤 제작해 드립니다.",
  },
  {
    q: "한국 수입 시 식약처 정밀검사(식품용 기구·용기)는 어떻게 준비해야 하나요?",
    a: "도자기·식기류를 한국으로 최초 상업 수입할 때는 품목·재질·유약별로 식품의약품안전처(식약처) 수입식품 정밀검사(납·카드뮴 용출 기준 등)가 요구될 수 있습니다. JOZING은 2023년 발행 샘플 시험성적서(SGS CANHG2307611901, ZTS23090909ZRCR1)를 공개하고 있으나 이는 제출 샘플에만 해당하므로, 발주 전 관세사를 통해 수입 요건과 시험용 샘플 필요 여부를 꼭 확인하시기 바랍니다.",
  },
  {
    q: "부산항·인천항으로 LCL 소량 혼적이나 20GP/40HQ 컨테이너 선적이 가능한가요?",
    a: "네. 중국 화남권(광둥성 차오저우 창고)에서 부산항·인천항·평택항 직항 FOB/CIF 컨테이너(여러 품번 혼적 가능) 선적 또는 고객사 지정 중국 배대지·포워더(광저우/이우/선전) 창고 입고(LCL) 모두 지원합니다.",
  },
  {
    q: "공개된 달러(USD) 가격에 해상 운임과 관세가 포함되어 있나요?",
    a: "아니요. 표기된 USD 단가는 중국 출고 기준 수량별 참고가입니다. 실제 재고 수량, 박스 규격(CBM)·총중량, FOB/CIF 조건 및 운임은 공식 견적서에서 확정해 드립니다.",
  },
  {
    q: "여러 종류의 접시·볼·머그컵을 한 번에 섞어서 견적받을 수 있나요?",
    a: "네. 영문 카탈로그나 상품 페이지에서 '+ Quote List' 버튼으로 여러 품번을 담아 한 번에 혼적 견적을 요청하시거나, 아래 양식에 관심 품번과 수량을 적어 보내주시면 패킹리스트와 함께 견적서를 회신드립니다.",
  },
];

function rowWhatsApp(code: string) {
  const msg = `안녕하세요 JOZING, 품번 ${code} 한국 수입 도매 견적 요청드립니다 (jozing.com${pagePath}). 도착항(부산/인천): ___ / 수량: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

function KoTable({ headers, rows, label }: { headers: string[]; rows: KoRow[]; label: string }) {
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
            <th scope="col">견적 문의</th>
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
                      <small>품번: {product.code}</small>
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

export default function KoreaWholesaleTablewarePage() {
  const heroProduct = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...tablewareRows, ...mugRows, ...tonRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "업소용 그릇·도자기 도매 (한국)", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "한국 수입업체용 업소용 그릇 도매·도자기 식기·머그컵 OEM 리스트",
      inLanguage: "ko",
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
    <main lang="ko" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>중국 차오저우 6,000㎡ 도자기 창고 → 한국 그릇 도매상·외식 프랜차이즈·머그컵 제작 바이어 직수출</span>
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
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics 홈">
            JOZING
            <span>CERAMICS · KOREA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="한국어 메뉴 및 관련 페이지">
            <Link href={pagePath} aria-current="page">
              한국어（그릇·머그컵 도매）
            </Link>
            <Link href="/ja/ceramic-tableware-wholesale/" lang="ja">
              日本語（業務用食器）
            </Link>
            <Link href="/oem-odm/custom-ceramic-mugs/" lang="en">
              머그컵 OEM（EN）
            </Link>
            <Link href="/stock/" lang="en">
              전체 재고（EN）
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            견적 문의 ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>중국 차오저우 직수출 → 부산항 · 인천항 · 평택항 FOB / CIF</p>
          <h1>업소용 그릇 도매·생활 도자기 식기·머그컵 주문 제작(OEM)</h1>
          <p className={styles.badges}>화이트 접시 US$0.34~ (5,000개~) · 60개 박스 머그컵 US$12.70 (1,000박스~) · 톤 단위 재고 US$228/t (28t~)</p>
          <p>
            JOZING Ceramics({company.legalName}, 2003년부터 도자기 무역 경력·2017년 법인 설립)는 중국 광둥성 차오저우
            6,000㎡ 창고에서 한국의 <strong>그릇 도매상</strong>, <strong>업소용 식기 유통사</strong>,{" "}
            <strong>빈티지·리빙 편집샵</strong> 및 <strong>머그컵 주문 제작(OEM/ODM)</strong> 바이어에게 직접 수출합니다.
          </p>
          <p>
            <strong>화이트 업소용 접시·면기·파스타볼</strong>, <strong>빈티지 엠보싱 접시</strong>,{" "}
            <strong>60개입 도자기 머그컵 박스</strong>와 <strong>톤 단위 땡처리 식기</strong>의 수량별 USD 기준 가격을
            한눈에 비교해 보세요.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsApp 견적 문의 ↗
            </a>
            <a href="#quote" className={styles.secondaryButton}>
              한국어 견적 양식 →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              2026 카탈로그 (PDF)
            </a>
          </div>
          <p className={styles.heroCaption}>
            사업자 B2B 도매 전용 (최소 200개 / 6박스 / 1톤부터). LCL 배대지 입고 및 20GP/40HQ 컨테이너 혼적 지원.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="업소용 화이트 도자기 접시 그릇 도매 JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            품번 {heroProduct.code}: 23.5 cm 화이트 유광 도자기 접시 (200~999개 US$0.38 / 5,000개 이상 US$0.34).
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. 업소용 그릇 도매 · 생활 도자기 접시 · 볼 · 빈티지 식기</h2>
        <p className={styles.disclaimer}>
          표기된 가격은 중국 출고 기준 참고가(USD)입니다. 현재 재고 여부, 박스 입수량(CBM·중량) 및 FOB/CIF 운임은
          견적서에서 확정해 드립니다.
        </p>
        <KoTable
          label="업소용 그릇 도매 및 도자기 식기 가격표"
          headers={["제품명 (품번)", "규격", "공개 단가 (USD)", "최소 수량 / 구간", "추천 채널"]}
          rows={tablewareRows}
        />

        <h2>2. 도자기 머그컵 도매 (60개 박스) &amp; 머그컵 주문 제작 (OEM)</h2>
        <p>
          기성 도매 머그컵 외에도 카페·기업 굿즈용 <strong>머그컵 제작 / 로고 전사 인쇄 / 맞춤 유약 OEM</strong>을
          지원합니다.{" "}
          <Link href="/oem-odm/custom-ceramic-mugs/" lang="en">머그컵 OEM 상세 안내 (영문) →</Link>
        </p>
        <KoTable
          label="도자기 머그컵 도매 및 카페 커피잔 가격표"
          headers={["제품명 (품번)", "용량 / 박스 입수", "공개 단가 (USD)", "최소 수량 / 구간", "용도"]}
          rows={mugRows}
        />

        <h2>3. 톤 단위 도자기 그릇 땡처리·스톡 재고 (대형 도매·수입상용)</h2>
        <KoTable
          label="톤 단위 도자기 그릇 믹스 재고 가격표"
          headers={["스톡 로트 (품번)", "구성", "공개 단가 (USD / 톤)", "수량 구간", "추천 바이어"]}
          rows={tonRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>중국 → 한국 도자기 수입 절차 (부산·인천항 / 식약처 정밀검사 안내)</h2>
              <ol>
                <li>
                  <strong>품번 및 수량 확인:</strong> 원하시는 품번(혼적 가능), 수량, 도착항(부산항·인천항·평택항)을
                  알려주시면 최신 재고 사진과 패킹리스트(박스 수, CBM, 순중량·총중량)를 보내드립니다.
                </li>
                <li>
                  <strong>관세사 및 식약처 정밀검사 사전 확인:</strong> 한국 최초 수입 품목은 관세사·식약처(MFDS) 기준에
                  따라 수입식품 정밀검사가 필요할 수 있으므로, 발주 전 HS 6911/6912 세율과 한중 FTA 원산지증명서(C/O)
                  적용 여부를 확인해 주세요.
                </li>
                <li>
                  <strong>LCL 입고 또는 컨테이너 선적:</strong> 중국 내 포워더 창고 입고 또는 20GP/40HQ 컨테이너 직선적
                  모두 가능합니다.
                </li>
              </ol>
            </div>

            <div className={styles.infoBox}>
              <h2>시험성적서 (SGS · ZTS) 공개 범위 안내</h2>
              <p>
                JOZING은 2023년 발행된 <strong>SGS CANHG2307611901</strong>(도자기 수프 접시 샘플, ISO 6486-1 기준 납
                &lt;0.1 mg/L, 카드뮴 &lt;0.01 mg/L) 및 <strong>ZTS23090909ZRCR1</strong>(제출 샘플 Pass) 원본 PDF를
                공개하고 있습니다.
              </p>
              <p>
                위 성적서는 <strong>제출된 특정 샘플에만 적용</strong>되며 한국 식약처 정밀검사나 모든 재고 로트를 자동
                대체하지 않습니다. 주문 품목에 맞는 시험·검수 조건을 사전 협의해 드립니다.{" "}
                <Link href="/factory/test-reports/" lang="en">SGS·ZTS 원본 성적서 보기 (영문) →</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="faq-ko">
        <h2 id="faq-ko">자주 묻는 질문 — 업소용 그릇 도매·중국 도자기 수입</h2>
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
            <p className={styles.eyebrow}>중국 차오저우 창고 직수출 견적</p>
            <h2>최신 재고 사진·패킹리스트·도매 견적 요청하기</h2>
            <p>
              원하시는 품번, 수량, 머그컵 OEM 로고 제작 여부, 한국 도착항(부산/인천)을 남겨주시면 빠르게 회신드립니다.
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                WhatsApp 상담 ({company.whatsapp}) ↗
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
                <strong>수출 문의 이메일:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          </div>
          <InquiryForm locale="ko" initialProduct="한국 업소용 그릇 도매 및 머그컵 OEM 문의" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>
              {company.facilityArea} 차오저우 창고: {company.address}
            </p>
          </div>
          <nav className={styles.footerLinks} aria-label="하단 링크">
            <Link href="/ja/ceramic-tableware-wholesale/" lang="ja">
              日本語（業務用食器）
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
        aria-label="WhatsApp으로 JOZING에 문의하기"
      >
        <b>WA</b>
        <span>WhatsApp</span>
      </a>
    </main>
  );
}
