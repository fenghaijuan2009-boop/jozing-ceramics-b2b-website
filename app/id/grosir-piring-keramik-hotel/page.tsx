import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/id/grosir-piring-keramik-hotel/";
const pageTitle = "Grosir Piring Keramik & Hotel Murah Per Ton/Lusin | JOZING";
const pageDescription =
  "Grosir piring keramik putih & peralatan hotel murah dari China mulai US$ 228/ton & US$ 2,04/lusin (terhitung). Kirim ke Tanjung Priok Jakarta & Surabaya.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Halo%20JOZING%2C%20saya%20dari%20Indonesia%20ingin%20minta%20penawaran%20grosir%20piring%20keramik%20%26%20peralatan%20hotel%20(halaman%20id%2Fgrosir-piring-keramik-hotel).%20Kota%20%2F%20Pelabuhan%3A%20___%20%2F%20Kode%20produk%3A%20___%20%2F%20Jumlah%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "id-ID": pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "id_ID",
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

const plateLusinRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Ramekin / Mangkok Saus Putih Garis (9 cm & 10 cm)",
    cells: ["9 cm · 10 cm", "US$ 0,10–0,12 / pcs", "US$ 1,20–1,44 / lusin", "≥200 pcs"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Piring Keramik Putih Polos & Sekat Murah",
    cells: ["16,5 cm · 20 cm", "US$ 0,17–0,23 / pcs", "US$ 2,04–2,76 / lusin", "≥200 pcs"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Piring Porselen Putih Garis untuk Hotel",
    cells: ["20,6 cm (8,1\") · 25,9 cm (10,2\")", "US$ 0,22 · 0,42 / pcs", "US$ 2,64 · 5,04 / lusin", "≥200 pcs"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Piring Makan Putih Glossy 23,5 cm (9,3\")",
    cells: ["23,5 cm", "US$ 0,38 · 0,36 · 0,34 / pcs", "US$ 4,56 · 4,32 · 4,08 / lusin", "200–999 · 1.000–4.999 · ≥5.000"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Piring Porselen Hotel 26,9 cm (10,6\"), 5 Desain",
    cells: ["26,9 cm", "US$ 0,51 / pcs", "US$ 6,12 / lusin", "≥200 pcs"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "Set 2 Piring Putih Emboss (8\" + 10\") untuk Katering",
    cells: ["2 piring / set", "US$ 0,90 · 0,80 · 0,70 / set", "US$ 10,80 · 9,60 · 8,40 / lusin set", "200–999 · 1.000–4.999 · ≥5.000"],
  },
];

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lot Stok Clearance Keramik Putih Campur (Piring, Mangkok, Baki)",
    cells: ["Keramik putih campur", "US$ 258 · 242 · 228 / ton", "1–9 · 10–27 · ≥28 ton", "Konfirmasi di packing list"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Stok Piring & Mangkok Putih Ukuran Besar Per Ton",
    cells: ["Piring & mangkok putih", "US$ 299 · 284 · 269 / ton", "1–14 · 15–27 · ≥28 ton", "60–70 pcs / karton"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Piring Putih Polos Campur 8\"–16\" Per Ton",
    cells: ["Piring putih 20–40 cm", "US$ 430 · 418 · 398 / ton", "1–27 · 28–99 · ≥100 ton", "Konfirmasi di packing list"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Peralatan Makan Porselen Putih Hotel Per Ton",
    cells: ["Piring, mangkok & platter hotel", "US$ 460 · 450 · 435 / ton", "1–27 · 28–99 · ≥100 ton", "Konfirmasi di packing list"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Lot Keramik Warna Campur (Mug, Mangkok, Piring)",
    cells: ["Toko serba murah & grosir pasar", "US$ 588 · 559 · 529 / ton", "1–4 · 5–27 · ≥28 ton", "60–70 pcs / karton"],
  },
];

const mugRows: Row[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Mug Keramik Tekstur 300–350 ml (Campur)",
    cells: ["300–350 ml", "US$ 0,23 · 0,22 · 0,21 / pcs", "US$ 2,76 · 2,64 · 2,52 / lusin", "50–55 pcs / karton"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Grosir Mug Kopi 12 oz Per Karton (Isi 60 pcs)",
    cells: ["350–400 ml", "US$ 16,10 · 14,60 · 13,40 · 12,70 / karton", "US$ 3,22–2,54 / lusin (terhitung)", "Min. 6 karton (60 pcs/ktn)"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "Mug Keramik Karakter Hewan 3D Lucu",
    cells: ["300–400 ml", "US$ 0,42 · 0,38 · 0,33 / pcs", "US$ 5,04 · 4,56 · 3,96 / lusin", "54 pcs / karton (0,07 CBM)"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Set Cangkir Kopi Putih 220 ml + Lepek",
    cells: ["220 ml", "US$ 0,45 · 0,40 · 0,35 / set", "US$ 5,40 · 4,80 · 4,20 / lusin set", "Min. 200 set"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Mug Zodiak Hitam 450 ml dengan Kotak Hadiah",
    cells: ["450 ml + gift box", "US$ 0,52 · 0,51 · 0,49 / pcs", "US$ 6,24 · 6,12 · 5,88 / lusin", "Min. 200 pcs"],
  },
];

const faqs = [
  {
    q: "Berapa harga piring keramik 1 lusin jika import langsung dari gudang China?",
    a: "Berdasarkan harga satuan yang dipublikasikan (dikalikan 12), harga piring keramik putih polos 16,5–20 cm mulai sekitar US$ 2,04–2,76 per lusin, dan piring makan putih glossy 23,5 cm mulai US$ 4,08–4,56 per lusin di gudang China sebelum ongkos kirim laut, asuransi, dan pajak impor Indonesia.",
  },
  {
    q: "Berapa minimal pemesanan (MOQ) untuk grosir piring keramik dan mug?",
    a: "Sebagian besar piring putih, mangkok, dan set cangkir kopi memiliki MOQ 200 pcs per kode. Mug 12 oz campur dapat dibeli mulai 6 karton (isi 60 pcs/karton), sedangkan stok clearance per ton mulai 1 ton. Kami hanya melayani grosir B2B, tidak menjual eceran.",
  },
  {
    q: "Bagaimana cara import piring keramik dari China ke Jakarta atau Surabaya?",
    a: "Untuk pesanan 1 kontainer (20GP/40HQ), kami menyiapkan penawaran FOB China atau CIF Pelabuhan Tanjung Priok (Jakarta) / Tanjung Perak (Surabaya). Untuk pesanan skala menengah (misalnya 10–50 karton), barang dapat dikirim ke gudang forwarder LCL Anda di Guangzhou atau Shenzhen lengkap dengan packing list (jumlah karton, berat kotor, dan CBM).",
  },
  {
    q: "Bagaimana dengan ketentuan SNI keramik dan Form E saat masuk bea cukai Indonesia?",
    a: "JOZING menyediakan commercial invoice, packing list lengkap, serta laporan uji lab sampel tahun 2023 (SGS & ZTS). Mengingat piring dan peralatan makan keramik impor di Indonesia memiliki regulasi kepabeanan khusus (termasuk persyaratan SNI atau ketentuan impor resmi), pastikan Anda mengonfirmasi prosedur perizinan dan kebutuhan Form E bersama PPJK / forwarder berizin Anda sebelum konfirmasi pesanan.",
  },
  {
    q: "Apakah mug grosir ini bisa untuk sablon sublimasi?",
    a: "Mug stok siap kirim di halaman ini tidak dilapisi coating sublimasi. Jika hotel, kafe, atau brand Anda membutuhkan mug atau piring custom logo bakar kiln (decal keramik tahan cuci), silakan konsultasi jalur produksi OEM/ODM kami.",
  },
  {
    q: "Apakah JOZING memiliki laporan uji keamanan pangan (timbal & kadmium)?",
    a: "Ya, kami mempublikasikan dua laporan laboratorium independen tahun 2023: SGS CANHG2307611901 dan ZTS23090909ZRCR1. Laporan tersebut berlaku khusus untuk sampel yang diuji dan bukan sertifikat menyeluruh untuk setiap lot campuran.",
  },
];

function rowWa(code: string) {
  return `https://wa.me/8617825907898?text=${encodeURIComponent(
    `Halo JOZING, saya ingin minta harga grosir kode ${code} ke Indonesia (halaman jozing.com${pagePath}). Kota/Pelabuhan: ___ / Jumlah: ___`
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
            <th scope="col">Penawaran</th>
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
                      <small>Kode: {p.code}</small>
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

export default function IndonesiaWholesaleCeramicPage() {
  const hero = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...plateLusinRows, ...tonRows, ...mugRows].map((r) => r.slug)));
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Southeast Asia B2B", item: "https://www.jozing.com/sea/wholesale-ceramic-tableware/" },
        { "@type": "ListItem", position: 3, name: "Grosir Piring Keramik Indonesia", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Grosir Piring Keramik & Peralatan Hotel Murah dari China",
      inLanguage: "id",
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
    <main lang="id" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Gudang 6.000 m² di Chaozhou, China → Distributor, Grosir Pasar &amp; Supplier Hotel Indonesia</span>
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
            <span>CERAMICS · INDONESIA B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Pasar Asia Tenggara">
            <Link href={pagePath} aria-current="page">
              Indonesia (Grosir)
            </Link>
            <Link href="/sea/wholesale-ceramic-tableware/" lang="en">
              English (ASEAN)
            </Link>
            <Link href="/vi/bat-dia-nha-hang-gia-si/" lang="vi">
              Tiếng Việt
            </Link>
            <Link href="/th/ceramic-tableware-wholesale/" lang="th">
              ภาษาไทย
            </Link>
          </nav>
          <a href="#penawaran" className={styles.navCta}>
            Minta Harga Grosir ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>IMPORT LANGSUNG GUDANG CHINA → JAKARTA · SURABAYA · MEDAN · BALI</p>
          <h1>Grosir Piring Keramik Putih &amp; Peralatan Hotel Murah Per Ton dan Karton dari China</h1>
          <p className={styles.badges}>Clearance mulai US$ 228/Ton · Piring mulai US$ 2,04/Lusin (terhitung) · Mug 60 pcs/Karton</p>
          <p>
            JOZING Ceramics ({company.legalName}, berpengalaman di industri keramik sejak 2003) melayani{" "}
            <strong>grosir piring keramik</strong>, piring makan putih hotel, mangkok, dan mug keramik langsung dari
            gudang 6.000 m² di Chaozhou, China. Dirancang untuk importir kontainer, distributor HORECA, dan pedagang
            grosir besar di Indonesia.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Tanya Stok via WhatsApp ↗
            </a>
            <a href="#penawaran" className={styles.secondaryButton}>
              Formulir Penawaran →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Download Katalog 2026 (PDF)
            </a>
          </div>
          <p className={styles.heroCaption}>
            Khusus pembelian grosir B2B (MOQ mulai 200 pcs, 6 karton, atau 1 ton). Tidak melayani eceran satuan.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image src={hero.image} alt="Grosir piring keramik putih murah untuk hotel dan distributor Indonesia JOZING" width={760} height={700} priority />
          <p className={styles.heroCaption}>
            Kode {hero.code}: piring makan putih glossy 23,5 cm mulai US$ 0,34–0,38/pcs (≈ US$ 4,08–4,56/lusin).
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. Daftar Harga Piring Keramik Putih (Satuan &amp; Hitungan Per 1 Lusin)</h2>
        <p>
          Untuk memudahkan perbandingan <strong>harga piring keramik 1 lusin</strong> bagi grosir dan distributor
          restoran/hotel, kami menampilkan harga satuan resmi USD beserta estimasi per 1 lusin (harga satuan × 12).
        </p>
        <p className={styles.disclaimer}>
          Harga dipublikasikan dalam USD di gudang China; Incoterm (FOB / CIF Tanjung Priok atau Tanjung Perak),
          ongkos kirim, dan ketersediaan stok dikonfirmasi pada penawaran resmi.
        </p>
        <Table
          label="Harga grosir piring keramik per satuan dan per lusin"
          headers={["Model (Kode)", "Ukuran", "Harga Publikasi (USD)", "Harga 1 Lusin (Terhitung)", "MOQ"]}
          rows={plateLusinRows}
        />

        <h2>2. Stok Clearance Keramik Murah Per Ton (Untuk Kontainer 20GP / 40HQ)</h2>
        <Table
          label="Harga stok clearance piring dan mangkok keramik per ton"
          headers={["Lot Stok (Kode)", "Isi Lot", "Harga Publikasi (USD / Ton)", "Tingkat Volume", "Kemasan Karton"]}
          rows={tonRows}
        />

        <h2>3. Grosir Mug Keramik Per Karton (60 pcs) &amp; Cangkir Kopi</h2>
        <Table
          label="Harga grosir mug keramik dan cangkir kopi"
          headers={["Model (Kode)", "Kapasitas", "Harga Publikasi (USD)", "Harga 1 Lusin (Terhitung)", "MOQ / Kemasan"]}
          rows={mugRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <h2>Cara Import Piring Keramik dari China ke Indonesia</h2>
              <ol>
                <li>
                  <strong>Pilih kode produk atau lot per ton:</strong> kirim daftar produk dan target jumlah (karton,
                  ton, atau kontainer 20GP/40HQ).
                </li>
                <li>
                  <strong>Cek foto gudang terbaru &amp; Packing List:</strong> kami kirim data jumlah karton, berat
                  kotor, dan volume CBM agar forwarder Anda menghitung ongkir laut dengan tepat.
                </li>
                <li>
                  <strong>Pengiriman FCL atau LCL:</strong> muat kontainer langsung ke{" "}
                  <strong>Tanjung Priok (Jakarta)</strong> / <strong>Tanjung Perak (Surabaya)</strong>, atau kirim ke
                  gudang forwarder Anda di Guangzhou/Shenzhen. Konfirmasikan kebutuhan dokumen impor (SNI / Form E)
                  dengan PPJK Anda sebelum produksi atau pemuatan.
                </li>
              </ol>
            </div>

            <div className={styles.infoBox}>
              <h2>Laporan Uji Laboratorium Keamanan Pangan (SGS &amp; ZTS)</h2>
              <p>
                Kami mempublikasikan dua laporan laboratorium tahun 2023: <strong>SGS CANHG2307611901</strong> (piring
                sup porselen; timbal &lt;0,1 mg/L dan kadmium &lt;0,01 mg/L referensi ISO 6486-1) dan{" "}
                <strong>ZTS23090909ZRCR1</strong> (hasil &quot;Pass&quot; untuk sampel yang diuji). Laporan ini hanya
                berlaku untuk sampel tersebut dan bukan sertifikat otomatis untuk semua lot stok.{" "}
                <Link href="/factory/test-reports/">Unduh PDF laporan asli (Bahasa Inggris) →</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="id-faq">
        <h2 id="id-faq">Pertanyaan Umum — Grosir &amp; Import Piring Keramik dari China</h2>
        <div className={styles.faqList}>
          {faqs.map((f) => (
            <article key={f.q} className={styles.faqItem}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="penawaran" className={styles.quoteSection}>
        <div className={styles.quoteGrid}>
          <div>
            <p className={styles.eyebrow}>PENAWARAN LANGSUNG GUDANG CHAOZHOU</p>
            <h2>Minta Foto Stok Terbaru, Packing List &amp; Harga USD</h2>
            <p>
              Tuliskan kota atau pelabuhan tujuan Anda (Jakarta, Surabaya, Medan, Bali), kode produk, serta jumlah
              karton atau ton yang dibutuhkan.
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                Chat WhatsApp ({company.whatsapp}) ↗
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
                <strong>Email Ekspor:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          </div>
          <InquiryForm locale="id" initialProduct="Grosir piring keramik & peralatan hotel per ton" compact />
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
            <Link href="/vi/bat-dia-nha-hang-gia-si/" lang="vi">
              Vietnam (VI)
            </Link>
            <Link href="/th/ceramic-tableware-wholesale/" lang="th">
              Thailand (TH)
            </Link>
            <Link href="/stock/hot-sale-by-ton-carton/" lang="en">
              All Stocklots by Ton
            </Link>
            <Link href="/inquiry-privacy/">Privasi</Link>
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
