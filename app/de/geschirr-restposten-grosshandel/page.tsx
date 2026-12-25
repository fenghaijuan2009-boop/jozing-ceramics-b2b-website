import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/de/geschirr-restposten-grosshandel/";
const pageTitle = "Geschirr Restposten & Keramik Großhandel ab Tonne | JOZING";
const pageDescription =
  "Geschirr Restposten, weiße Teller & Tassen im Großhandel direkt aus China nach Gewicht oder Karton. EU 84/500/EEC-Musterbericht & Containerversand.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hallo%20JOZING%2C%20ich%20suche%20Geschirr%20Restposten%20%2F%20Keramikgeschirr%20im%20Gro%C3%9Fhandel%20(Seite%20de%2Fgeschirr-restposten-grosshandel).%20Land%2FHafen%3A%20___%20%2F%20Artikelcode%3A%20___%20%2F%20Menge%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      de: pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "de_DE",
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
    label: "Weißes Keramikgeschirr Restposten-Mix (Teller, Schalen, Platten)",
    cells: ["Weißer Sonderposten-Mix", "$258 · $242 · $228 / Tonne", "1–9 · 10–27 · ≥28 Tonnen", "Sonderpostenmärkte & Discounter"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Großposten weißes Geschirr ab Tonne (60–70 Stk./Karton)",
    cells: ["Weiße Teller & Schüsseln", "$299 · $284 · $269 / Tonne", "1–14 · 15–27 · ≥28 Tonnen", "Container-Großhändler & Postenhandel"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Reinweiße Keramikteller 8\"–16\" sortiert pro Tonne",
    cells: ["8–16 Zoll weiße Teller", "$430 · $418 · $398 / Tonne", "1–27 · 28–99 · ≥100 Tonnen", "Catering & Teller-Großhandel"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Weißes Hotelporzellan Restposten nach Tonnen",
    cells: ["Hotel-Teller, Schalen & Platten", "$460 · $450 · $435 / Tonne", "1–27 · 28–99 · ≥100 Tonnen", "Gastronomie- & Hotelausstatter"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Schwarzes Gastronomie-Porzellan nach Tonnen",
    cells: ["Schwarze Teller & Bowls Mix", "$515 · $485 · $455 / Tonne", "1–14 · 15–27 · ≥28 Tonnen", "Moderne Gastronomie & Cafés"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Farbiges Porzellan-Mischlos (Tassen, Schalen, Teller)",
    cells: ["Aktions-Mix (60–70 Stk./Ktn.)", "$588 · $559 · $529 / Tonne", "1–4 · 5–27 · ≥28 Tonnen", "Aktionsware & Einzelhandelsketten"],
  },
];

const whitePlateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Weiße geriffelte Keramik-Ramekins / Souffléförmchen (9 & 10 cm)",
    cells: ["9 cm · 10 cm", "$0,10–$0,12 / Stk.", "≥200 Stk.", "Gastronomie, Bäckereien & Discounter"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Günstige weiße Teller glatt & unterteilt (16,5 & 20 cm)",
    cells: ["16,5 cm · 20 cm", "$0,17–$0,23 / Stk.", "≥200 Stk.", "Kantinen & Sonderposten-Handel"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Weiße gerippte Hotelporzellan-Teller & Schalen",
    cells: ["20,6 cm · 25,9 cm", "$0,22 · $0,42 / Stk.", "≥200 Stk.", "Gastronomie-Geschirr günstig"],
  },
  {
    slug: "white-square-pierced-ceramic-plates-in-two-lattice-designs",
    label: "Weiße eckige Keramikteller mit Lochrand (19 & 27 cm)",
    cells: ["19 cm · 27 cm eckig", "$0,32–$0,56 / Stk.", "≥200 Stk.", "Buffet, Deko & Fachhandel"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Weiße glänzende Speiseteller 23,5 cm (9,3 Zoll)",
    cells: ["23,5 cm rund", "$0,38 · $0,36 · $0,34 / Stk.", "200–999 · 1.000–4.999 · ≥5.000 Stk.", "Bestseller im Teller-Großhandel"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Porzellan-Speiseteller 26,9 cm (5 Gastro-Designs)",
    cells: ["26,9 cm", "$0,51 / Stk.", "≥200 Stk.", "Hotels, Bankett & Großküchen"],
  },
];

const mugRows: Row[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Strukturierte Keramik-Kaffeebecher 300–350 ml",
    cells: ["300–350 ml", "$0,23 · $0,22 · $0,21 / Stk.", "200–1.999 · 2.000–9.999 · ≥10.000 Stk.", "50–55 Stk. / Karton"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Sortierte 12-oz-Kaffeetassen im Großhandelskarton",
    cells: ["350–400 ml", "$16,10 · $14,60 · $13,40 · $12,70 / Ktn.", "6–39 · 40–99 · 100–999 · ≥1.000 Kartons", "60 Tassen / Karton (Restposten)"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "220 ml weiße Kaffeetasse mit Untertasse (Set)",
    cells: ["220 ml Tasse + Untertasse", "$0,45 · $0,40 · $0,35 / Set", "200–999 · 1.000–4.999 · ≥5.000 Sets", "Cafés, Bäckereien & Hotellerie"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "90 ml Porzellan-Espressotassen & Untertassen pro Tonne",
    cells: ["90 ml weißes Porzellan", "$808,80 · $779,40 · $735,30 / Tonne", "1–27 · 28–99 · ≥100 Tonnen", "Gastronomie- & Kaffee-Großhandel"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "4-teiliges Porzellan-Geschirrset Nordic Blau im Karton",
    cells: ["4-tlg. Set im Karton", "$2,32 / Set", "≥200 Sets", "Sonderposten & Saisonaktionen"],
  },
];

const faqs = [
  {
    q: "Wie kaufe ich Geschirr Restposten und Sonderposten nach Tonnen oder Kartons bei JOZING?",
    a: "Senden Sie uns die gewünschten Artikelcodes, die Zielmenge (in Tonnen, Kartons oder als 20GP-/40HQ-Mischcontainer) sowie Ihren Zielhafen (z. B. Hamburg, Bremerhaven oder Rotterdam). Vor einer Bestellung erhalten Sie tagesaktuelle Lagerfotos, Angaben zum Netto- bzw. Bruttogewicht und die vorläufige Packliste.",
  },
  {
    q: "Liegen EU-Lebensmittelkontakt-Prüfberichte nach Richtlinie 84/500/EEC vor?",
    a: "JOZING veröffentlicht zwei originale Prüfberichte aus dem Jahr 2023 auf den Namen Xiamen Jozing Industrial Co., Ltd.: den ZTS-Bericht ZTS23090909ZRCR1 (Blei- und Cadmium-Migration gemäß EU-Richtlinie 84/500/EEC und 2005/31/EC, Bewertung „Pass“ für die eingereichten Muster: weißer Keramikbecher und farbiger Teller) sowie den SGS-Bericht CANHG2307611901 (ISO 6486-1:2019). Diese Dokumente gelten ausschließlich für die geprüften Muster von 2023 und sind kein pauschales Zertifikat für jeden Restposten – chargenbezogene EU-/LFGB-Tests können vor Versand abgestimmt werden.",
  },
  {
    q: "Was müssen Importeure in Deutschland/EU zu TARIC-Codes und EU-Antidumpingzöllen beachten?",
    a: "Keramik- und Porzellangeschirr aus China (üblicherweise TARIC/KN 6911 10 00 für Porzellan bzw. 6912 00 für anderes Keramikgeschirr) unterliegt bei der Einfuhr in die EU ggf. regulären Zöllen sowie EU-Antidumpingzöllen. Da unsere veröffentlichten USD-Preise reine Warenpreise ohne Seefracht, Zoll und Einfuhrumsatzsteuer sind, prüfen Sie den genauen Zollsatz bitte vorab mit Ihrem Zollagenten (in der Schweiz gelten separate Schweizer Zolltarife).",
  },
  {
    q: "Worauf muss ich beim Vergleich von Tonnenpreisen achten (Netto vs. Brutto)?",
    a: "Klären Sie vor der Kalkulation immer schriftlich, ob sich der Preis pro Tonne auf 1.000 kg reines Keramik-Nettogewicht oder auf das verpackte Bruttogewicht inkl. Exportkartons bezieht, und fragen Sie die ungefähre verkaufsfähige Stückzahl pro Größe an.",
  },
  {
    q: "Können weiße Teller, Tonnen-Restposten und 60er-Tassenkartons in einem Container gemischt werden?",
    a: "Ja. Aus unserem 6.000 m² großen Lager in Chaozhou stellen wir gemischte 20GP- oder 40HQ-Container zusammen (jeweils vorbehaltlich Mindestmenge und Verfügbarkeit pro Los). Schwere Teller-Kartons werden unten gestaut, leichtere Kaffeebecher-Kartons darüber, unter Beachtung des zulässigen Container-Maximalgewichts.",
  },
  {
    q: "Ist eine Qualitätsprüfung der Restposten vor dem Versand möglich?",
    a: "Ja, selbstverständlich. Sie können die reservierte Ware direkt in Chaozhou besichtigen oder einen unabhängigen Prüfdienstleister (z. B. SGS/TÜV/QIMA) beauftragen, Sortierung, Glasur, Kartonstabilität und Stückzahl vor der Verladung zu kontrollieren.",
  },
];

function buildRowWa(code: string) {
  const msg = `Hallo JOZING, bitte senden Sie ein Großhandelsangebot (Fotos & Packliste) für Artikelcode ${code} (Seite jozing.com${pagePath}). Land/Hafen: ___ / Menge: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function GermanRestpostenGrosshandelPage() {
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const plateItems = whitePlateRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...tonItems, ...plateItems, ...mugItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "de",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "Lagerware", item: "https://www.jozing.com/stock/" },
          { "@type": "ListItem", position: 3, name: "Geschirr Restposten & Großhandel", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "JOZING Geschirr Restposten, weiße Teller & Tassen im Großhandel",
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
    <main className={styles.page} lang="de">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Direkt ab Lager Chaozhou (China) → Hamburg · Bremerhaven · Rotterdam · Deutschland · Österreich · Schweiz</span>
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
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics Startseite">
            JOZING
            <span>CERAMICS · B2B DACH</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Deutsche Großhandelsnavigation">
            <Link href={pagePath} aria-current="page">
              Restposten &amp; Großhandel (DE)
            </Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">
              UK &amp; Europe (EN)
            </Link>
            <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">
              Déstockage (FR)
            </Link>
            <Link href="/stock/hot-sale-by-ton-carton/" lang="en">
              Ton Stocklots
            </Link>
            <Link href="/factory/test-reports/" lang="en">
              EU 84/500/EEC Berichte
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Angebot anfordern →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>DEUTSCHLAND · ÖSTERREICH · SCHWEIZ · RESTPOSTEN &amp; SONDERPOSTEN</span>
          <h1>Geschirr Restposten, weiße Teller &amp; Tassen im Großhandel direkt ab Lager China</h1>
          <p>
            Beziehen Sie ab unserem 6.000 m² großen Lager in Chaozhou weiße Keramikteller und Schalen als Restposten ab{" "}
            <strong>$228/Tonne ab 28 Tonnen</strong>, weiße Ramekins ab <strong>$0,10/Stück</strong>, günstige weiße Teller ab{" "}
            <strong>$0,17/Stück</strong> sowie 60er-Kartons Kaffeebecher ab <strong>$12,70/Karton</strong>. Ideal für
            Sonderpostenmärkte, Postenhändler, Discounter und Gastronomie-Großhändler.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Aktuelle Bestandsliste &amp; Fotos per WhatsApp
            </a>
            <a href="#ton-lots" className={styles.secondaryButton}>
              Tonnen- &amp; Kartonpreise ansehen ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Katalog 2026 (PDF, EN)
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>Ab 28 Tonnen für $228 / Tonne</strong>
              <span>Weiße Keramik-Restposten (Teller &amp; Schalen ab 28 t)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Ab $12,70 / Karton</strong>
              <span>60 Stk./Karton sortierte 12-oz-Kaffeebecher</span>
            </div>
            <div className={styles.trustItem}>
              <strong>ZTS EU 84/500/EEC (2023)</strong>
              <span>Veröffentlichter Muster-Prüfbericht + Chargentest möglich</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Erfahrung seit 2003</strong>
              <span>Xiamen Jozing Industrial Co., Ltd. (registriert 2017)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={tonItems[0].product.image}
            alt="Geschirr Restposten und weiße Keramikteller im Großhandel pro Tonne direkt ab Lager Chaozhou für Deutschland und Europa"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Sofort verfügbare Postenware:</strong> Tagesaktuelle Fotos, Netto-/Bruttogewicht und Packliste
            werden vor Containerbuchung schriftlich bestätigt.
          </figcaption>
        </figure>
      </section>

      <section id="ton-lots" className={styles.section}>
        <h2>1. Geschirr &amp; Porzellan Restposten nach Tonnen ($228/Tonne ab 28 Tonnen)</h2>
        <p>
          Besonders attraktiv für Postenhändler, Sonderpostenketten und Gastronomie-Importeure mit eigenem
          Containervolumen (20GP / 40HQ). Bitte prüfen Sie im Angebot stets das exakte Sortiment sowie die
          Gewichtsbasis (Netto vs. Brutto).
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Restposten &amp; Artikelcode</th>
                <th scope="col">Sortierung / Verpackung</th>
                <th scope="col">Katalogpreis (USD/Tonne)</th>
                <th scope="col">Staffelmengen</th>
                <th scope="col">Typischer Einsatz</th>
                <th scope="col">Anfrage</th>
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
                      Anfragen
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="plates" className={styles.section}>
        <h2>2. Günstige weiße Teller, Gastro-Teller &amp; Ramekins pro Stück</h2>
        <p>
          Wenn Sie feste Durchmesser für Gastronomie-Kunden oder den Wiederverkauf suchen, kombinieren Sie unsere
          sofort lieferbaren weißen Teller ab 200 Stück pro Modell mit Ihren Tonnen-Restposten.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Produkt &amp; Artikelcode</th>
                <th scope="col">Größe / Durchmesser</th>
                <th scope="col">Katalogpreis (USD)</th>
                <th scope="col">Mindestmenge / Staffeln</th>
                <th scope="col">Kanal / Verwendung</th>
                <th scope="col">Anfrage</th>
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
                      Anfragen
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mugs" className={styles.section}>
        <h2>3. Tassen Großhandel im Karton, Kaffeetassen-Sets &amp; Aktionssets</h2>
        <p>
          Nutzen Sie das obere Containervolumen optimal mit 60er-Kartons Kaffeebecher ab $12,70/Karton, weißen
          220-ml-Kaffeetassen mit Untertasse, 90-ml-Espressotassen nach Tonnen sowie verpackten 4er-Sets.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Produkt &amp; Artikelcode</th>
                <th scope="col">Volumen / Typ</th>
                <th scope="col">Katalogpreis (USD)</th>
                <th scope="col">Mindestmenge / Staffeln</th>
                <th scope="col">Verpackung / Kanal</th>
                <th scope="col">Anfrage</th>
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
                      Anfragen
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>Preishinweis:</strong> Alle USD-Angaben sind veröffentlichte Referenz-Staffeln für den jeweiligen
          Artikelcode. Verfügbarkeit, Karton-CBM, Netto-/Bruttogewicht sowie FOB- oder CIF-Seefracht nach Hamburg,
          Bremerhaven oder Rotterdam werden im schriftlichen Angebot bestätigt.
        </p>
      </section>

      <section id="import" className={styles.section}>
        <h2>4. Container-Import nach Deutschland, Österreich &amp; Schweiz: Zoll, EU-Prüfberichte &amp; Ablauf</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Artikelcodes &amp; Zielhafen senden</h3>
            <p>
              Nennen Sie uns die gewünschten Codes, Tonnage oder Kartonzahl und Ihren Hafen (Hamburg, Bremerhaven,
              Rotterdam oder Koper/Triest für Österreich/Süddeutschland).
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>EU-84/500/EEC-Musterberichte prüfen</h3>
            <p>
              Laden Sie unseren{" "}
              <Link href="/factory/test-reports/">
                ZTS-Prüfbericht 2023 (ZTS23090909ZRCR1, EU 84/500/EEC &amp; 2005/31/EC) sowie SGS CANHG2307611901
              </Link>{" "}
              herunter und klären Sie, ob für Ihre Charge zusätzliche LFGB-/EU-Tests erforderlich sind.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>TARIC &amp; EU-Antidumpingzoll vorab klären</h3>
            <p>
              Prüfen Sie mit Ihrer Zollspedition den anwendbaren TARIC-Satz (KN 6911 10 00 / 6912 00) inkl. eventueller
              EU-Antidumpingzölle bzw. Schweizer Einfuhrabgaben vor Auftragsbestätigung.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Inspektion &amp; Mischcontainer-Verladung</h3>
            <p>
              Nach Prüfung der tagesaktuellen Fotos bzw. Drittinspektion in Chaozhou verladen wir Ihren 20GP- oder
              40HQ-Container inklusive Handelsrechnung, Packliste und Konnossement (B/L).
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Häufige Fragen zu Geschirr Restposten &amp; China-Import</h2>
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
            <span className={styles.eyebrow}>DIREKTANFRAGE · LAGER CHAOZHOU</span>
            <h2>Aktuelle Restposten-Liste, Packliste &amp; FOB/CIF-Angebot anfordern</h2>
            <p>
              Teilen Sie uns Artikelcodes, Zielmenge (Tonnen/Kartons) und Zielhafen mit. Unser Exportteam antwortet mit
              aktueller Verfügbarkeit, Fotos und Container-Ladeplan.
            </p>
            <ul>
              <li>
                <strong>WhatsApp:</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <strong>E-Mail:</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <strong>Lieferant:</strong> {company.legalName} (Keramik-Erfahrung seit 2003, registriert 2017)
              </li>
            </ul>
            <p>
              Weitere Infos:{" "}
              <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">
                UK &amp; Europe Wholesale (EN)
              </Link>{" "}
              ·{" "}
              <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">
                Déstockage Vaisselle (FR)
              </Link>{" "}
              · <Link href="/factory/test-reports/">SGS &amp; ZTS Prüfberichte</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="de"
              initialProduct="Geschirr Restposten & weiße Keramikteller im Großhandel (Tonne / Karton)"
              compact
            />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2026 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Startseite (EN)</Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">
              UK &amp; Europe (EN)
            </Link>
            <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">
              Déstockage (FR)
            </Link>
            <Link href="/stock/hot-sale-by-ton-carton/" lang="en">
              Ton Stocklots
            </Link>
            <Link href="/factory/test-reports/">EU 84/500/EEC Berichte</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="JOZING über WhatsApp kontaktieren"
      >
        <b>WA</b>
        <span>WhatsApp Angebot</span>
      </a>
    </main>
  );
}
