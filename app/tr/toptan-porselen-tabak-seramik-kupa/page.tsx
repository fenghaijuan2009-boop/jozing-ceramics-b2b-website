import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/tr/toptan-porselen-tabak-seramik-kupa/";
const pageTitle = "Toptan Seramik Kupa & Porselen Tabak Çin'den | JOZING";
const pageDescription =
  "Çin'den toptan seramik kupa (60'lı koli $12,70), 450 ml kupalar, otel porselen tabak ($0,17+) ve tonluk stok ($228/t) Ambarlı ve Mersin limanına.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Merhaba%20JOZING%2C%20T%C3%BCrkiye'den%20toptan%20seramik%20kupa%20ve%20porselen%20tabak%20teklifi%20istiyorum%20(sayfa%20tr%2Ftoptan-porselen-tabak-seramik-kupa).%20Liman%2F%C5%9Eehir%3A%20___%20%2F%20Kod%3A%20___%20%2F%20Miktar%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "tr-TR": pagePath,
      en: "/stock/ceramic-mug-cup/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "tr_TR",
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

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Karışık 12 oz Toptan Seramik Kupa (60 Adet / Master Koli)",
    cells: ["350–400 ml (60'lı koli)", "$16,10 · $14,60 · $13,40 · $12,70 / koli", "6–39 · 40–99 · 100–999 · ≥1.000 koli", "Koli bazlı ~$0,21/adet (İstoç / toptan)"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Dokulu Seramik Kahve Kupası 300–350 ml",
    cells: ["50–55 adet / koli", "$0,23 · $0,22 · $0,21 USD / adet", "200–1.999 · 2.000–9.999 · ≥10.000", "Züccaciye ve promosyon toptancıları"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "450 ml Bohem Desenli Seramik Kupa (5 Geometrik Tasarım)",
    cells: ["450 ml (15,2 oz)", "$0,45 · $0,42 · $0,39 USD / adet", "200–999 · 1.000–4.899 · ≥4.900", "Hediyelik, kafe ve zincir mağazalar"],
  },
  {
    slug: "wholesale-ready-stock-ceramic-coffee-mug-cute-3d-porcelain-cups",
    label: "3D Figürlü Tasarım Seramik Kupalar (54 Adet / Koli)",
    cells: ["54 adet/koli (0,07 CBM)", "$0,42 · $0,38 · $0,33 USD / adet", "1.000–9.999 · 10.000–29.999 · ≥30.000", "Hediyelik ve sezonluk toptan satış"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "450 ml Siyah Burç Desenli Hediyelik Kutulu Seramik Kupa",
    cells: ["450 ml kutulu", "$0,52 · $0,51 · $0,49 USD / adet", "200–499 · 500–999 · ≥1.000", "Hediye kutulu hazır perakende ürünü"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "90 ml Beyaz Porselen Kahve / Espresso Fincanı Takımı (Tonluk)",
    cells: ["90 ml porselen", "$808,80 · $779,40 · $735,30 / ton", "1–27 · 28–99 · ≥100 ton", "Kahve tedarikçileri ve otel grubu"],
  },
];

const plateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Beyaz Oluklu Sufle / Sosluk Kase (9 ve 10 cm)",
    cells: ["9 cm · 10 cm", "$0,10–$0,12 USD / adet", "≥200 adet", "Restoran, pastane ve otel mutfakları"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Ekonomik Beyaz Düz ve Bölmeli Seramik Tabaklar (16,5–20 cm)",
    cells: ["16,5 cm · 20 cm", "$0,17–$0,23 USD / adet", "≥200 adet", "Yemekhane ve ucuzluk pazarı toptan"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "23,5 cm Parlak Beyaz Seramik Servis Tabağı",
    cells: ["23,5 cm yuvarlak", "$0,38 · $0,36 · $0,34 USD / adet", "200–999 · 1.000–4.999 · ≥5.000", "Restoran ve catering standart tabak"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "26,9 cm Otel Porselen Servis Tabağı (5 Model)",
    cells: ["26,9 cm", "$0,51 USD / adet", "≥200 adet", "Otel, ziyafet ve büyük restoranlar"],
  },
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Tonluk Karışık Beyaz Seramik Tabak ve Kase Stok Lotu",
    cells: ["Karışık beyaz stok", "$258 · $242 · $228 USD / ton", "1–9 · 10–27 · ≥28 ton", "Büyük ithalatçılar ve transit ticaret"],
  },
];

const faqs = [
  {
    q: "Çin'den Türkiye'ye toptan seramik kupa ve porselen tabak nasıl ithal edilir?",
    a: "İlgilendiğiniz ürün kodlarını, miktarı (200+ adet, 6+ koli veya ton bazlı stok lotu) ve varış limanınızı (Ambarlı İstanbul, Mersin veya İzmir Aliağa) bize iletin. Chaozhou'daki 6.000 m² depomuzdan güncel tarihli stok fotoğrafları, koli CBM/ağırlık listesi ve FOB/CIF teklif paylaşıyoruz.",
  },
  {
    q: "Türkiye gümrüğünde GTİP 6911/6912, ek mali yükümlülük ve TAREKS için nelere dikkat edilmelidir?",
    a: "Yayınlanan USD fiyatları Çin çıkış referans ürün fiyatlarıdır; deniz navlunu, gümrük vergisi, ilave gümrük vergisi, gözetim/anti-damping uygulamaları, TAREKS ve KDV hariçtir. Porselen sofra eşyası genelde 6911.10, diğer seramik sofra eşyası 6912.00 GTİP koduyla sınıflandırılır; konteyner yüklemeden önce yetkili gümrük müşavirinizle güncel vergi ve gözetim mevzuatını mutlaka teyit edin.",
  },
  {
    q: "Hazır stoktaki toptan seramik kupalar süblimasyon baskıya uygun mu?",
    a: "Hayır. Bu sayfadaki hazır stok kupalarda süblimasyon kaplaması bulunmaz. Kendi markanız veya kurumsal logonuz için fırınlanmış yüksek ısı seramik dekal baskılı OEM/ODM kupa üretimi yapıyoruz.",
  },
  {
    q: "JOZING gıda temas test raporları hangi kapsamı içerir?",
    a: "JOZING, Xiamen Jozing Industrial Co., Ltd. adına düzenlenmiş 2023 tarihli iki laboratuvar raporunu yayınlar: SGS CANHG2307611901 (ISO 6486-1 çorba tabağı numunesi) ve ZTS ZTS23090909ZRCR1 (AB 84/500/EEC beyaz kupa ve renkli tabak numuneleri). Bu raporlar yalnızca 2023'te test edilen numuneler içindir; Türkiye ithalatında partiye özel test gerekiyorsa yükleme öncesi teyit edilmelidir.",
  },
];

function buildRowWa(code: string) {
  const msg = `Merhaba JOZING, Türkiye için ${code} kodlu ürüne toptan teklif istiyorum (sayfa jozing.com${pagePath}). Liman/Şehir: ___ / Miktar: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function TurkeyCeramicMugsPlatesPage() {
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const plateItems = plateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...mugItems, ...plateItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "tr-TR",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "Wholesale Ceramic Mugs", item: "https://www.jozing.com/stock/ceramic-mug-cup/" },
          { "@type": "ListItem", position: 3, name: "Türkiye Toptan Seramik Kupa & Tabak", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Türkiye için Çin'den toptan seramik kupa ve porselen tabak — JOZING",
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
    <main className={styles.page} lang="tr-TR">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Chaozhou Deposu (Çin) → Ambarlı (İstanbul) · Mersin · İzmir · İstoç · Antalya · Transit Ticaret</span>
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
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics ana sayfa">
            JOZING
            <span>CERAMICS · TÜRKİYE B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Türkiye toptan seramik navigasyon">
            <Link href={pagePath} aria-current="page">
              Türkiye (Toptan)
            </Link>
            <Link href="/stock/ceramic-mug-cup/" lang="en">Bulk Mugs (EN)</Link>
            <Link href="/stock/ceramic-plates/" lang="en">Ceramic Plates (EN)</Link>
            <Link href="/mena/wholesale-crockery-dubai/" lang="en">MENA / Transit</Link>
            <Link href="/factory/test-reports/">SGS &amp; ZTS Raporları</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Teklif Al →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>TÜRKİYE B2B · TOPTAN SERAMİK KUPA, PORSELEN TABAK &amp; TONLUK STOK</span>
          <h1>Çin&apos;den Toptan Seramik Kupa, Otel Porselen Tabak ve Tonluk Stok Lotları</h1>
          <p>
            Chaozhou&apos;daki 6.000 m² hazır stok depomuzdan doğrudan ithalat ve transit ticaret için:{" "}
            <strong>60&apos;lı kolide toptan seramik kupa ($12,70 USD/koli ≥1.000 koli)</strong>, yeni{" "}
            <strong>450 ml bohem desenli kupalar ($0,39–$0,45)</strong>, hediyelik kutulu kupalar,{" "}
            <strong>otel porselen tabaklar ($0,17+)</strong> ve <strong>tonluk beyaz seramik stok lotları ($228/ton ≥28 t)</strong>.
            İstanbul (İstoç), Mersin, İzmir, Antalya ve bölge re-export toptancıları için karma 20GP/40HQ konteyner
            yükleme desteği sunuyoruz.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              WhatsApp&apos;tan Güncel Stok Fotoğrafı ve FOB/CIF Teklif İste
            </a>
            <a href="#toptan-kupa" className={styles.secondaryButton}>
              Kupa ve Tabak Fiyatlarını İncele ↓
            </a>
            <Link href="/oem-odm/custom-ceramic-mugs/" className={styles.textLink} lang="en">
              OEM Logolu Kupa Üretimi (EN) →
            </Link>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>$12,70 / koli (60 adet)</strong>
              <span>12 oz toptan seramik kupa (≥1.000 koli)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>$0,39 – $0,45 / adet</strong>
              <span>450 ml bohem kupa (MOQ 200 adet)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>$228 / ton (≥28 t)</strong>
              <span>Beyaz seramik tabak &amp; kase stok lotu</span>
            </div>
            <div className={styles.trustItem}>
              <strong>6.000 m² Chaozhou Depo</strong>
              <span>{company.legalName} (2003 deneyim; 2017 kayıt)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={mugItems[2].product.image}
            alt="Çin'den Türkiye'ye toptan seramik kupa 450 ml bohem tasarım ve porselen tabaklar — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Doğrudan Chaozhou deposundan:</strong> Ambarlı, Mersin veya serbest bölge yüklemeleri öncesi güncel
            stok fotoğrafı, koli CBM ve net/brüt ağırlık listesi paylaşıyoruz.
          </figcaption>
        </figure>
      </section>

      <section id="toptan-kupa" className={styles.section}>
        <h2>1. Toptan Seramik Kupa, Hediyelik Kutulu Kupalar ve Espresso Fincanları</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Ürün &amp; SKU Kodu</th>
                <th scope="col">Hacim / Koli</th>
                <th scope="col">Yayınlanan Fiyat (USD)</th>
                <th scope="col">MOQ / Kademeler</th>
                <th scope="col">Uygun Kanal</th>
                <th scope="col">Teklif</th>
              </tr>
            </thead>
            <tbody>
              {mugItems.map((item) => (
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
                      Teklif Al
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="toptan-tabak" className={styles.section}>
        <h2>2. Otel Porselen Tabak, Restoran Servis Tabakları ve Tonluk Stok Lotları</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Ürün &amp; SKU Kodu</th>
                <th scope="col">Ölçü / Format</th>
                <th scope="col">Yayınlanan Fiyat (USD)</th>
                <th scope="col">MOQ / Kademeler</th>
                <th scope="col">Kullanım Alanı</th>
                <th scope="col">Teklif</th>
              </tr>
            </thead>
            <tbody>
              {plateItems.map((item) => (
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
                      Teklif Al
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>İthalat ve vergi uyarısı:</strong> USD fiyatları Çin çıkış katalog referanslarıdır (navlun, GTİP
          6911/6912 vergileri, ilave gümrük vergisi/gözetim ve KDV hariç). Yükleme öncesi gümrük müşavirinizle tüm
          ithalat koşullarını doğrulayın.
        </p>
      </section>

      <section id="faq" className={styles.section}>
        <h2>3. Türkiye&apos;deki İthalatçılar İçin Sık Sorulan Sorular</h2>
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
            <span className={styles.eyebrow}>DOĞRUDAN FABRİKA TEKLİFİ · CHAOZHOU → TÜRKİYE</span>
            <h2>Güncel Depo Fotoğrafları, Çeki Listesi ve FOB/CIF Teklif Alın</h2>
            <p>
              Hedef limanınızı (Ambarlı, Mersin veya İzmir), ürün kodlarını ve tahmini koli/ton miktarını paylaşın.
            </p>
            <ul>
              <li>
                <strong>WhatsApp B2B:</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <strong>E-posta:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <strong>Tedarikçi:</strong> {company.legalName} (2003&apos;ten beri seramik deneyimi; 2017 tescil)
              </li>
            </ul>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="tr" initialProduct="Toptan seramik kupa ve porselen tabak (Türkiye)" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Home (EN)</Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">Europe (EN)</Link>
            <Link href="/ro/farfurii-vesela-horeca-en-gros/" lang="ro">România</Link>
            <Link href="/mena/wholesale-crockery-dubai/" lang="en">MENA / Dubai</Link>
            <Link href="/factory/test-reports/">SGS &amp; ZTS Raporları</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="JOZING ile WhatsApp üzerinden iletişime geçin"
      >
        <b>WA</b>
        <span>WhatsApp Türkiye</span>
      </a>
    </main>
  );
}
