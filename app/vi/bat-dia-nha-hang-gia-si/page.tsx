import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/vi/bat-dia-nha-hang-gia-si/";
const pageTitle = "Bát Đĩa Nhà Hàng & Sứ Trắng Giá Sỉ Theo Tấn | JOZING";
const pageDescription =
  "Bát đĩa nhà hàng, chén dĩa sứ trắng giá sỉ theo tấn & theo thùng từ Triều Châu, Trung Quốc. Nhập hàng về Hải Phòng & TP.HCM. Báo giá WhatsApp.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Xin%20ch%C3%A0o%20JOZING%2C%20t%C3%B4i%20mu%E1%BB%91n%20b%C3%A1o%20gi%C3%A1%20b%C3%A1t%20%C4%91%C4%A9a%20nh%C3%A0%20h%C3%A0ng%20v%C3%A0%20ch%C3%A9n%20d%C4%A9a%20gi%C3%A1%20s%E1%BB%89%20t%E1%BB%AB%20Trung%20Qu%E1%BB%91c%20(trang%20vi%2Fbat-dia-nha-hang-gia-si).%20C%E1%BA%A3ng%20%2F%20T%E1%BB%89nh%3A%20___%20%2F%20M%C3%A3%20h%C3%A0ng%3A%20___%20%2F%20S%E1%BB%91%20l%C6%B0%E1%BB%A3ng%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "vi-VN": pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "vi_VN",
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

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lô bát đĩa sứ trắng thanh lý tổng hợp (đĩa, tô, khay)",
    cells: ["Sứ trắng hỗn hợp", "$258 · $242 · $228 / tấn", "1–9 · 10–27 · ≥28 tấn", "Xác nhận theo packing list"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Lô chén dĩa sứ trắng cỡ lớn giá sỉ theo tấn",
    cells: ["Đĩa & tô sứ trắng", "$299 · $284 · $269 / tấn", "1–14 · 15–27 · ≥28 tấn", "60–70 chiếc / thùng"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Đĩa sứ trắng trơn 8\"–16\" thanh lý theo tấn",
    cells: ["Đĩa trắng 20–40 cm", "$430 · $418 · $398 / tấn", "1–27 · 28–99 · ≥100 tấn", "Xác nhận theo packing list"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Bát đĩa nhà hàng khách sạn sứ trắng theo tấn",
    cells: ["Đĩa, tô, khay khách sạn", "$460 · $450 · $435 / tấn", "1–27 · 28–99 · ≥100 tấn", "Xác nhận theo packing list"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Lô bát đĩa sứ đen nhà hàng theo tấn",
    cells: ["Sứ đen tổng hợp", "$515 · $485 · $455 / tấn", "1–14 · 15–27 · ≥28 tấn", "Xác nhận theo packing list"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Lô gốm sứ nhiều màu (ly, tô, đĩa) thanh lý theo tấn",
    cells: ["Cửa hàng đồng giá & sỉ chợ", "$588 · $559 · $529 / tấn", "1–4 · 5–27 · ≥28 tấn", "60–70 chiếc / thùng"],
  },
];

const plateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Chén nướng / bát sốt sứ trắng có rãnh (9 cm & 10 cm)",
    cells: ["9 cm · 10 cm", "$0.10–$0.12 / chiếc", "≥200 chiếc", "Quán ăn & nhà hàng buffet"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Đĩa sứ trắng trơn & đĩa chia ngăn giá rẻ",
    cells: ["16.5 cm · 20 cm", "$0.17–$0.23 / chiếc", "≥200 chiếc", "Suất ăn, nhà hàng & sỉ chợ"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Đĩa & tô sứ trắng gân nổi cho khách sạn",
    cells: ["20.6 cm (8.1\") · 25.9 cm (10.2\")", "$0.22 · $0.42 / chiếc", "≥200 chiếc", "Khách sạn, tiệc cưới & HORECA"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Đĩa cạn sứ trắng men bóng 23.5 cm (9.3\")",
    cells: ["23.5 cm", "$0.38 · $0.36 · $0.34 / chiếc", "200–999 · 1.000–4.999 · ≥5.000 chiếc", "Bát đĩa nhà hàng bán chạy"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Đĩa sứ trắng nhà hàng 26.9 cm (10.6\"), 5 kiểu dáng",
    cells: ["26.9 cm", "$0.51 / chiếc", "≥200 chiếc", "Nhà hàng & trung tâm tiệc cưới"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "Bộ 2 đĩa sứ trắng hoa văn nổi 8\" + 10\"",
    cells: ["Set 2 đĩa", "$0.90 · $0.80 · $0.70 / bộ", "200–999 · 1.000–4.999 · ≥5.000 bộ", "Tiệc cưới & sự kiện"],
  },
];

const mugRows: Row[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Ly sứ giá sỉ vân nổi 300–350 ml (nhiều mẫu)",
    cells: ["300–350 ml", "$0.23 · $0.22 · $0.21 / chiếc", "200–1.999 · 2.000–9.999 · ≥10.000 chiếc", "50–55 chiếc / thùng"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Ly sứ 12 oz đóng thùng 60 chiếc (bán theo thùng)",
    cells: ["350–400 ml", "$16.10 · $14.60 · $13.40 · $12.70 / thùng", "6–39 · 40–99 · 100–999 · ≥1.000 thùng", "60 chiếc / thùng"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Cốc sứ 3D hình thú dễ thương (quà tặng & sỉ)",
    cells: ["300–400 ml", "$0.42 · $0.38 · $0.33 / chiếc", "1.000–9.999 · 10.000–29.999 · ≥30.000 chiếc", "54 chiếc / thùng (0.07 CBM)"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Bộ tách cà phê sứ trắng 220 ml kèm đĩa lót",
    cells: ["220 ml", "$0.45 · $0.40 · $0.35 / bộ", "200–999 · 1.000–4.999 · ≥5.000 bộ", "Quán cà phê & khách sạn"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Cốc sứ đen cung hoàng đạo 450 ml kèm hộp quà",
    cells: ["450 ml kèm hộp", "$0.52 · $0.51 · $0.49 / chiếc", "200–499 · 500–999 · ≥1.000 chiếc", "Quà tặng doanh nghiệp & bán sỉ"],
  },
];

const faqs = [
  {
    q: "Số lượng tối thiểu (MOQ) khi nhập sỉ bát đĩa nhà hàng từ Trung Quốc là bao nhiêu?",
    a: "Các mẫu đĩa trắng, tô và bộ tách cà phê bán theo chiếc có MOQ từ 200 chiếc/mã; ly sứ đóng thùng 60 chiếc bán từ 6 thùng; các lô thanh lý bát đĩa sứ trắng bán theo tấn bắt đầu từ 1 tấn. Chúng tôi chỉ bán sỉ B2B, không bán lẻ từng chiếc.",
  },
  {
    q: "Làm sao tính giá vốn mỗi chiếc khi mua bát đĩa sứ trắng theo tấn?",
    a: "Công thức chuẩn: Giá vốn/chiếc = Tổng tiền lô hàng ÷ Tổng số chiếc đạt chuẩn trong packing list, sau đó cộng thêm cước vận chuyển và thuế nhập khẩu. Ví dụ lô STOCK · 15 có giá công bố $258/tấn cho 1–9 tấn và $228/tấn từ 28 tấn; chúng tôi gửi hình ảnh lô hàng thực tế, trọng lượng tịnh/tổng và số lượng từng mẫu trước khi chốt đơn.",
  },
  {
    q: "JOZING giao hàng về Cảng Hải Phòng, Cảng Cát Lái TP.HCM hay kho ghép hàng đường bộ?",
    a: "Cả hai hình thức đều hỗ trợ. Đơn hàng nguyên container 20GP/40HQ có thể báo giá FOB cảng Trung Quốc hoặc CIF Cảng Hải Phòng / Cảng Cát Lái (TP.HCM). Với đơn lẻ vài thùng hoặc vài tấn, chúng tôi hỗ trợ giao hàng đến kho đơn vị vận chuyển/ký gửi của anh/chị tại Quảng Châu, Thâm Quyến hoặc Bằng Tường.",
  },
  {
    q: "Nhập hàng bát đĩa gốm sứ từ Trung Quốc về Việt Nam có hỗ trợ C/O Form E không?",
    a: "Vui lòng trao đổi nhu cầu chứng từ nhập khẩu chính ngạch (Hóa đơn thương mại, Packing List, Vận đơn B/L và khả năng cấp C/O Form E) ngay khi yêu cầu báo giá để chúng tôi xác nhận chi phí và điều kiện áp dụng theo từng lô hàng cụ thể.",
  },
  {
    q: "Các mẫu ly sứ tồn kho có in chuyển nhiệt (sublimation) hoặc in logo nhà hàng được không?",
    a: "Các mẫu ly sứ tồn kho trên trang này không phủ lớp polymer in chuyển nhiệt. Nếu nhà hàng, chuỗi cà phê hoặc doanh nghiệp cần in logo nung nhiệt độ cao (decal sứ bền với máy rửa chén) hoặc in dấu đáy, JOZING nhận sản xuất OEM/ODM trực tiếp tại Triều Châu.",
  },
  {
    q: "Sản phẩm có báo cáo kiểm nghiệm an toàn thực phẩm (chì & cadimi) không?",
    a: "JOZING công bố 2 báo cáo phòng thí nghiệm năm 2023 là SGS CANHG2307611901 và ZTS23090909ZRCR1 (áp dụng riêng cho các mẫu đã gửi thử nghiệm, không phải chứng nhận chung cho toàn bộ các lô tồn kho). Nếu đơn hàng nhập khẩu yêu cầu kiểm nghiệm riêng cho mã hàng cụ thể, vui lòng báo trước khi đặt cọc.",
  },
];

function rowWa(code: string) {
  return `https://wa.me/8617825907898?text=${encodeURIComponent(
    `Xin chào JOZING, tôi muốn hỏi giá sỉ mã ${code} (trang jozing.com${pagePath}). Cảng/Thành phố: ___ / Số lượng: ___`
  )}`;
}

function Table({ headers, rows, label }: { headers: string[]; rows: Row[]; label: string }) {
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
            <th scope="col">Báo giá</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const p = getEsProduct(r.slug);
            return (
              <tr key={`${r.slug}-${i}`}>
                <td>
                  <div className={styles.productCell}>
                    <Image src={p.image} alt={r.label} width={52} height={52} className={styles.productThumb} loading="lazy" />
                    <div className={styles.productMeta}>
                      <Link href={`/products/${r.slug}/`}>{r.label}</Link>
                      <small>Mã: {p.code}</small>
                    </div>
                  </div>
                </td>
                {r.cells.map((c, ci) => (
                  <td key={ci}>{c}</td>
                ))}
                <td>
                  <a href={rowWa(p.code)} target="_blank" rel="noopener noreferrer" className={styles.rowWa}>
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

export default function VietnamWholesaleTablewarePage() {
  const hero = getEsProduct("wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters");
  const allSlugs = Array.from(new Set([...tonRows, ...plateRows, ...mugRows].map((r) => r.slug)));
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Southeast Asia B2B", item: "https://www.jozing.com/sea/wholesale-ceramic-tableware/" },
        { "@type": "ListItem", position: 3, name: "Bát đĩa nhà hàng giá sỉ (Việt Nam)", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Bát đĩa nhà hàng & sứ trắng giá sỉ theo tấn từ Trung Quốc",
      inLanguage: "vi",
      numberOfItems: allSlugs.length,
      itemListElement: allSlugs.map((slug, idx) => {
        const p = getEsProduct(slug);
        return { "@type": "ListItem", position: idx + 1, name: p.name, sku: p.code, url: `https://www.jozing.com/products/${slug}/` };
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <main lang="vi" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Kho 6.000 m² tại Triều Châu, Quảng Đông, Trung Quốc → Tổng kho &amp; Nhà nhập khẩu Việt Nam</span>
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
          <Link href="/" className={styles.brand}>
            JOZING
            <span>CERAMICS · VIỆT NAM B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Thị trường Đông Nam Á">
            <Link href={pagePath} aria-current="page">
              Tiếng Việt (Bát đĩa giá sỉ)
            </Link>
            <Link href="/sea/wholesale-ceramic-tableware/" lang="en">
              English (ASEAN)
            </Link>
            <Link href="/id/grosir-piring-keramik-hotel/" lang="id">
              Indonesia
            </Link>
            <Link href="/th/ceramic-tableware-wholesale/" lang="th">
              ภาษาไทย
            </Link>
          </nav>
          <a href="#baogia" className={styles.navCta}>
            Nhận báo giá sỉ ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>NHẬP HÀNG TRUNG QUỐC TRỰC TIẾP · TỔNG KHO SỨ TRIỀU CHÂU → VIỆT NAM</p>
          <h1>Bát đĩa nhà hàng, chén dĩa sứ trắng giá sỉ theo tấn &amp; thùng trực tiếp từ Trung Quốc</h1>
          <p className={styles.badges}>Thanh lý theo tấn từ $228/tấn cho đơn từ 28 tấn · Đĩa trắng từ $0.17 · Ly sứ thùng 60 chiếc</p>
          <p>
            JOZING Ceramics ({company.legalName}, kinh nghiệm gốm sứ từ năm 2003) cung cấp <strong>bát đĩa nhà hàng</strong>,{" "}
            <strong>chén dĩa giá sỉ</strong>, <strong>bát đĩa sứ trắng</strong> và <strong>ly sứ giá sỉ</strong> trực tiếp
            từ tổng kho 6.000 m² tại Triều Châu (Quảng Đông, Trung Quốc) cho tổng kho phân phối, đại lý đồ gia dụng,
            chuỗi nhà hàng khách sạn và nhà nhập khẩu tại Hà Nội, Hải Phòng, Đà Nẵng và TP.HCM.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Nhắn WhatsApp nhận ảnh kho ↗
            </a>
            <a href="#baogia" className={styles.secondaryButton}>
              Gửi yêu cầu báo giá →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Tải Catalog 2026 (PDF)
            </a>
          </div>
          <p className={styles.heroCaption}>
            Chuyên bán sỉ B2B (tối thiểu từ 200 chiếc, 6 thùng hoặc 1 tấn). Không bán lẻ từng chiếc.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image src={hero.image} alt="Lô bát đĩa sứ trắng nhà hàng khách sạn bán theo tấn JOZING" width={760} height={700} priority />
          <p className={styles.heroCaption}>
            Mã {hero.code}: lô bát đĩa sứ trắng khách sạn bán theo tấn ($435–$460/tấn).
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. Bảng giá bát đĩa sứ trắng &amp; hàng thanh lý theo tấn (cho tổng kho &amp; container)</h2>
        <p className={styles.disclaimer}>
          Giá công bố tham khảo bằng USD tại kho; điều kiện giao hàng (FOB / CIF Hải Phòng hoặc Cát Lái), cước vận
          chuyển và tồn kho thực tế được xác nhận trong báo giá chính thức.
        </p>
        <Table
          label="Bảng giá bát đĩa sứ trắng theo tấn"
          headers={["Lô hàng (Mã)", "Thành phần", "Giá công bố (USD / tấn)", "Mức số lượng", "Đóng gói"]}
          rows={tonRows}
        />

        <h2>2. Đĩa sứ trắng &amp; bát đĩa nhà hàng bán theo chiếc (từ 200 chiếc)</h2>
        <Table
          label="Bảng giá đĩa sứ trắng và bát đĩa nhà hàng"
          headers={["Sản phẩm (Mã)", "Kích thước", "Giá công bố (USD)", "MOQ / Bậc giá", "Ứng dụng B2B"]}
          rows={plateRows}
        />

        <h2>3. Ly sứ giá sỉ, cốc cà phê đóng thùng 60 chiếc &amp; cốc hộp quà</h2>
        <Table
          label="Bảng giá ly sứ và cốc cà phê giá sỉ"
          headers={["Sản phẩm (Mã)", "Dung tích", "Giá công bố (USD)", "MOQ / Bậc giá", "Đóng thùng / Kênh bán"]}
          rows={mugRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Quy trình nhập hàng gốm sứ từ Trung Quốc về Việt Nam</h2>
              <ol>
                <li>
                  <strong>Chọn mã hàng hoặc lô theo tấn:</strong> gửi mã sản phẩm, số lượng (thùng, tấn hoặc container
                  20GP/40HQ) và địa điểm nhận hàng.
                </li>
                <li>
                  <strong>Nhận ảnh kho mới nhất &amp; Packing List:</strong> chúng tôi gửi ảnh/video lô hàng hiện có,
                  trọng lượng tịnh/tổng và số khối (CBM) để đơn vị vận chuyển báo cước chính xác.
                </li>
                <li>
                  <strong>Đường biển hoặc đường bộ:</strong> đi nguyên container FOB/CIF về <strong>Cảng Hải Phòng</strong>{" "}
                  hoặc <strong>Cảng Cát Lái (TP.HCM)</strong>, hoặc giao kho đơn vị ký gửi của anh/chị tại Quảng Châu /
                  Thâm Quyến. Nhu cầu C/O Form E được xác nhận trước khi chốt đơn.
                </li>
              </ol>
            </div>

            <div className={styles.infoBox}>
              <h2>Báo cáo kiểm nghiệm an toàn thực phẩm (SGS &amp; ZTS)</h2>
              <p>
                JOZING công bố công khai 2 báo cáo thí nghiệm năm 2023: <strong>SGS CANHG2307611901</strong> (đĩa súp
                sứ; chì &lt;0.1 mg/L và cadimi &lt;0.01 mg/L theo chuẩn tham chiếu ISO 6486-1) và{" "}
                <strong>ZTS23090909ZRCR1</strong> (kết luận &quot;Pass&quot; trên mẫu gửi thử). Các báo cáo này chỉ áp
                dụng cho đúng mẫu thử năm 2023, không thay thế kiểm nghiệm riêng cho từng lô tồn kho hỗn hợp.{" "}
                <Link href="/factory/test-reports/">Xem bản PDF gốc (tiếng Anh) →</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="vi-faq">
        <h2 id="vi-faq">Câu hỏi thường gặp — Nhập sỉ bát đĩa nhà hàng Trung Quốc</h2>
        <div className={styles.faqList}>
          {faqs.map((f) => (
            <article key={f.q} className={styles.faqItem}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="baogia" className={styles.quoteSection}>
        <div className={styles.quoteGrid}>
          <div>
            <p className={styles.eyebrow}>BÁO GIÁ TRỰC TIẾP TỪ KHO TRIỀU CHÂU</p>
            <h2>Nhận danh sách tồn kho mới nhất, Packing List &amp; Báo giá USD</h2>
            <p>
              Hãy để lại mã sản phẩm, số lượng dự kiến (tấn, thùng hoặc container) và cảng đến (Hải Phòng / TP.HCM /
              kho Quảng Châu) để đội ngũ xuất khẩu phản hồi nhanh nhất.
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                Nhắn WhatsApp ({company.whatsapp}) ↗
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
                <strong>Email xuất khẩu:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          </div>
          <InquiryForm locale="vi" initialProduct="Bát đĩa nhà hàng & sứ trắng giá sỉ theo tấn" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>{company.address}</p>
          </div>
          <nav className={styles.footerLinks}>
            <Link href="/sea/wholesale-ceramic-tableware/" lang="en">
              Southeast Asia Hub (EN)
            </Link>
            <Link href="/id/grosir-piring-keramik-hotel/" lang="id">
              Indonesia (ID)
            </Link>
            <Link href="/th/ceramic-tableware-wholesale/" lang="th">
              Thailand (TH)
            </Link>
            <Link href="/stock/hot-sale-by-ton-carton/" lang="en">
              All Stocklots by Ton
            </Link>
            <Link href="/inquiry-privacy/">Chính sách bảo mật</Link>
          </nav>
        </div>
      </footer>

      <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waFloat} aria-label="WhatsApp JOZING">
        <b>WA</b>
        <span>WhatsApp B2B</span>
      </a>
    </main>
  );
}
