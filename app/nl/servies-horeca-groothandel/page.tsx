import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/nl/servies-horeca-groothandel/";
const pageTitle = "Servies & Horeca Servies Groothandel uit China | JOZING";
const pageDescription =
  "Horeca servies groothandel direct uit China: witte borden ($0,17–$0,51), mokken groothandel (60 st/doos $12,70) en restpartijen per ton ($228/t) via Rotterdam.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Hallo%20JOZING%2C%20wij%20zijn%20een%20groothandel%20%2F%20horeca-inkoper%20in%20Nederland%20of%20Belgi%C3%AB%20(pagina%20nl%2Fservies-horeca-groothandel).%20Haven%2FStad%3A%20___%20%2F%20Code%3A%20___%20%2F%20Aantal%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "nl-NL": pagePath,
      "nl-BE": pagePath,
      en: "/eu/wholesale-clearance-crockery-uk/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "nl_NL",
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
    label: "Witte geribbelde ramekins / sausbakjes (9 en 10 cm)",
    cells: ["9 cm · 10 cm", "$0,10–$0,12 USD / st.", "≥200 st.", "Horeca, catering en tapas"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Voordelige witte borden glad & vakjesbord (16,5 en 20 cm)",
    cells: ["16,5 cm · 20 cm", "$0,17–$0,23 USD / st.", "≥200 st.", "Partijhandel, kantines en discount"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Witte geribbelde hotelporselein borden & schalen",
    cells: ["20,6 cm · 25,9 cm", "$0,22 · $0,42 USD / st.", "≥200 st.", "Horeca servies groothandel"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Wit glanzend dinerbord 23,5 cm (9,3\") voor horeca",
    cells: ["23,5 cm rond", "$0,38 · $0,36 · $0,34 USD / st.", "200–999 · 1.000–4.999 · ≥5.000", "Basismodel borden groothandel"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Porseleinen dinerbord 26,9 cm (10,6\", 5 uitvoeringen)",
    cells: ["26,9 cm", "$0,51 USD / st.", "≥200 st.", "Hotels, restaurants & eventverhuur"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "Wit porseleinen pastabord / lage kom 19 cm",
    cells: ["19 cm · 0,53 kg", "$0,39 · $0,37 · $0,36 USD / st.", "200–499 · 500–999 · ≥1.000", "Pasta, salades & bistro's"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "Witte porseleinen serveerschalen (31, 37 en 47 cm)",
    cells: ["31 · 37 · 47 cm", "$0,40 · $0,54 · $1,26 USD / st.", "≥200 st. / maat", "Buffetten en partycatering"],
  },
];

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Assorti 12 oz keramische koffiemokken per omdoos (60 st.)",
    cells: ["350–400 ml (60 st./doos)", "$16,10 · $14,60 · $13,40 · $12,70 / doos", "6–39 · 40–99 · 100–999 · ≥1.000 dozen", "Vanaf ~$0,21 USD/mok (partijhandel)"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Keramische koffiemokken met structuur 300–350 ml",
    cells: ["50–55 st. / doos", "$0,23 · $0,22 · $0,21 USD / st.", "200–1.999 · 2.000–9.999 · ≥10.000", "Mokken groothandel & retail"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "Bohemien keramische mokken 450 ml (5 geometrische dessins)",
    cells: ["450 ml", "$0,45 · $0,42 · $0,39 USD / st.", "200–999 · 1.000–4.899 · ≥4.900", "Cadeauwinkels, conceptstores & horeca"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Witte koffiekop en schotel 220 ml (set)",
    cells: ["220 ml kop + schotel", "$0,45 · $0,40 · $0,35 USD / set", "200–999 · 1.000–4.999 · ≥5.000", "Koffiezaken, lunchrooms & hotels"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Witte porseleinen espressokopjes 90 ml met schotel per ton",
    cells: ["90 ml porselein", "$808,80 · $779,40 · $735,30 / ton", "1–27 · 28–99 · ≥100 ton", "Koffiebranders & horecagroothandels"],
  },
];

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Restpartij wit keramiek (borden, kommen & schalen) per ton",
    cells: ["Wit voordeelassortiment", "$258 · $242 · $228 USD / ton", "1–9 · 10–27 · ≥28 ton", "Partijhandel & discountketens NL/BE"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Wit hotelporselein voor horeca per ton",
    cells: ["Hotelborden, kommen & schalen", "$460 · $450 · $435 USD / ton", "1–27 · 28–99 · ≥100 ton", "Horeca servies groothandels"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Zwart porseleinen restaurantservies per ton",
    cells: ["Zwarte borden & kommen", "$515 · $485 · $455 USD / ton", "1–14 · 15–27 · ≥28 ton", "Moderne horeca & groothandel"],
  },
];

const faqs = [
  {
    q: "Hoe kopen Nederlandse en Belgische groothandels horeca servies en mokken rechtstreeks in China?",
    a: "Stuur de gewenste artikelcodes, aantallen (vanaf 200 stuks per model, 6+ omdozen van 60 mokken of restpartijen per ton) en uw voorkeurshaven (Rotterdam of Antwerpen). Wij bevestigen de actuele voorraad in ons magazijn van 6.000 m² in Chaozhou met gedateerde foto's, paklijst (CBM en netto/brutogewicht) en FOB- of CIF-offerte.",
  },
  {
    q: "Beschikt JOZING over EU 84/500/EEC testrapporten voor voedselcontactmateriaal?",
    a: "JOZING publiceert twee originele laboratoriumrapporten uit 2023 op naam van Xiamen Jozing Industrial Co., Ltd.: ZTS-rapport ZTS23090909ZRCR1 (lood- en cadmiummigratie met verwijzing naar EU-richtlijn 84/500/EEC en 2005/31/EC, resultaat Pass voor de ingediende monsters witte beker en gekleurd bord) en SGS-rapport CANHG2307611901 (ISO 6486-1 voor een porseleinen soepbord). Deze rapporten gelden uitsluitend voor de geteste monsters uit 2023; bevestig vooraf of uw specifieke partij aanvullende batchtesten vereist.",
  },
  {
    q: "Waar moeten importeurs op letten bij TARIC-codes en antidumpingheffingen in Rotterdam of Antwerpen?",
    a: "Alle gepubliceerde USD-prijzen zijn referentieprijzen af-fabriek/oorsprong (exclusief zeevracht, invoerrechten, eventuele EU-antidumpingheffing en btw). Porseleinen tafelservies valt doorgaans onder TARIC 6911.10 en overig keramiek onder 6912.00; laat uw douane-expediteur in Rotterdam of Antwerpen altijd het actuele tarief bevestigen vóór verscheping.",
  },
  {
    q: "Zijn de voorraadmokken geschikt voor sublimatie of leveren jullie bedrukte mokken?",
    a: "De direct leverbare mokken op deze pagina hebben geen sublimatiecoating. Voor mokken met eigen logo of huisstijl verzorgen wij OEM/ODM-productie met op hoge temperatuur ingebrande keramische transfers (vaatwasserbestendig voor horecagebruik).",
  },
];

function buildRowWa(code: string) {
  const msg = `Hallo JOZING, graag een B2B-offerte voor Nederland/België voor artikel ${code} (pagina jozing.com${pagePath}). Haven/Stad: ___ / Aantal: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function NetherlandsServiesGroothandelPage() {
  const horecaItems = horecaRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const mugItems = mugRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const tonItems = tonRows.map((row) => ({ ...row, product: getEsProduct(row.slug) }));
  const allItems = [...horecaItems, ...mugItems, ...tonItems];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pageTitle,
        description: pageDescription,
        url: `https://www.jozing.com${pagePath}`,
        inLanguage: "nl-NL",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "UK & Europe Wholesale", item: "https://www.jozing.com/eu/wholesale-clearance-crockery-uk/" },
          { "@type": "ListItem", position: 3, name: "Servies & Horeca Groothandel NL/BE", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Servies groothandel, horeca borden, mokken en restpartijen voor Nederland & België — JOZING",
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
    <main className={styles.page} lang="nl-NL">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Magazijn Chaozhou (China) → Rotterdam · Antwerpen · Amsterdam · Utrecht · Eindhoven · Vlaanderen</span>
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
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics home">
            JOZING
            <span>CERAMICS · NL &amp; BE B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Servies groothandel navigatie">
            <Link href={pagePath} aria-current="page">
              Nederland &amp; België
            </Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">
              Europa (EN)
            </Link>
            <Link href="/de/geschirr-restposten-grosshandel/" lang="de">
              Deutsch (DE)
            </Link>
            <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">
              Français (BE/FR)
            </Link>
            <Link href="/factory/test-reports/">EU 84/500 Rapporten</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Offerte aanvragen →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>NEDERLAND &amp; BELGIË · SERVIES GROOTHANDEL, HORECA BORDEN &amp; MOKKEN</span>
          <h1>Servies, Horeca Borden en Mokken Groothandel Direct uit China</h1>
          <p>
            Koop rechtstreeks in bij ons 6.000 m² magazijn in Chaozhou als <strong>servies groothandel</strong>,{" "}
            <strong>horeca servies groothandel</strong> of partijhandelaar in Nederland en België: witte horecaborden
            vanaf <strong>$0,17–$0,51 USD/st.</strong> (MOQ 200 st.), <strong>mokken groothandel per omdoos van 60 stuks vanaf $12,70 USD/doos (≥1.000 dozen)</strong>{" "}
            en gemengde witte <strong>restpartijen servies per ton vanaf $228 USD/ton (≥28 t)</strong> met directe
            containerlevering via Rotterdam of Antwerpen.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Vraag voorraadfoto&rsquo;s &amp; FOB/CIF Rotterdam aan via WhatsApp
            </a>
            <a href="#horeca-borden" className={styles.secondaryButton}>
              Bekijk prijzen voor borden, mokken &amp; tonpartijen ↓
            </a>
            <Link href="/blog/how-many-plates-does-a-restaurant-need/" className={styles.textLink} lang="en">
              Gratis horeca-bordencalculator (EN) →
            </Link>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>Vanaf $0,17 – $0,51 / st.</strong>
              <span>Witte horecaborden &amp; schalen (MOQ 200)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Vanaf $12,70 / doos (60 st.)</strong>
              <span>12 oz koffiemokken groothandel (≥1.000 dozen)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Vanaf $228 / ton (≥28 t)</strong>
              <span>Restpartijen wit keramiek voor partijhandel</span>
            </div>
            <div className={styles.trustItem}>
              <strong>2023 ZTS EU 84/500/EEC</strong>
              <span>Gepubliceerd monsterrapport + batchtest optie</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={horecaItems[3].product.image}
            alt="Witte porseleinen horecaborden en servies groothandel direct uit China voor Nederland en België — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Directe export naar Rotterdam &amp; Antwerpen:</strong> Gedateerde magazijnfoto&rsquo;s, CBM per
            doos en netto/bruto paklijst per TARIC-code vóór belading.
          </figcaption>
        </figure>
      </section>

      <section id="horeca-borden" className={styles.section}>
        <h2>1. Horeca servies groothandel: witte borden, kommen en serveerschalen (MOQ 200 st.)</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Product &amp; SKU-code</th>
                <th scope="col">Maat / Specificatie</th>
                <th scope="col">Gepubliceerde prijs (USD)</th>
                <th scope="col">MOQ / Staffels</th>
                <th scope="col">Toepassing</th>
                <th scope="col">Offerte</th>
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
                      Offerte
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mokken-nl" className={styles.section}>
        <h2>2. Mokken groothandel (60 st./doos), 450 ml bohemien mokken &amp; koffiekopjes</h2>
        <p>
          Combineer zware borden onderin de container met lichtere dozen van 60 koffiemokken bovenin.{" "}
          <em>Let op: voorraadmokken zijn niet voorzien van sublimatiecoating; eigen logo&rsquo;s leveren wij via OEM-ovendecal.</em>
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Product &amp; SKU-code</th>
                <th scope="col">Inhoud / Verpakking</th>
                <th scope="col">Gepubliceerde prijs (USD)</th>
                <th scope="col">MOQ / Staffels</th>
                <th scope="col">Kanaal NL / BE</th>
                <th scope="col">Offerte</th>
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
                      Offerte
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="restpartijen-nl" className={styles.section}>
        <h2>3. Restpartijen servies en hotelporselein per ton (vanaf $228 USD/ton bij ≥28 t)</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Partij &amp; SKU-code</th>
                <th scope="col">Assortiment</th>
                <th scope="col">Gepubliceerde prijs (USD/ton)</th>
                <th scope="col">Tonnage-staffels</th>
                <th scope="col">Kopersprofiel</th>
                <th scope="col">Offerte</th>
              </tr>
            </thead>
            <tbody>
              {tonItems.map((item) => (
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
                      Offerte
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>Prijs- en douanenotitie EU:</strong> Alle USD-bedragen zijn referentietarieven af-oorsprong (excl.
          zeevracht, TARIC 6911/6912 invoerrechten, eventuele EU-antidumpingheffing en btw). Bevestig actuele voorraad,
          CBM en FOB/CIF Rotterdam of Antwerpen per schriftelijke offerte.
        </p>
      </section>

      <section id="faq" className={styles.section}>
        <h2>4. Veelgestelde vragen van Nederlandse &amp; Belgische serviesinkopers</h2>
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
            <span className={styles.eyebrow}>DIRECTE B2B-OFFERTE · CHAOZHOU → ROTTERDAM / ANTWERPEN</span>
            <h2>Ontvang actuele voorraadfoto&rsquo;s, paklijst en containerofferte</h2>
            <p>
              Geef uw gewenste SKU-codes, aantal dozen of tonnen en bestemmingshaven (Rotterdam of Antwerpen) door voor
              een gerichte B2B-offerte.
            </p>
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
                <strong>Leverancier:</strong> {company.legalName} (keramiekervaring sinds 2003; geregistreerd 2017)
              </li>
            </ul>
            <p>
              Meer Europese pagina&rsquo;s: <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">UK &amp; Europe (EN)</Link> ·{" "}
              <Link href="/de/geschirr-restposten-grosshandel/" lang="de">Deutschland (DE)</Link> ·{" "}
              <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">France / Belgique (FR)</Link> ·{" "}
              <Link href="/ro/farfurii-vesela-horeca-en-gros/" lang="ro">România (RO)</Link> ·{" "}
              <Link href="/factory/test-reports/">EU 84/500 &amp; SGS Rapporten</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="nl" initialProduct="Servies, horeca borden en mokken groothandel (NL/BE)" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Home (EN)</Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">UK &amp; Europe</Link>
            <Link href="/de/geschirr-restposten-grosshandel/" lang="de">Deutsch</Link>
            <Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">Français</Link>
            <Link href="/ro/farfurii-vesela-horeca-en-gros/" lang="ro">România</Link>
            <Link href="/factory/test-reports/">EU Test Reports</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Neem contact op met JOZING via WhatsApp"
      >
        <b>WA</b>
        <span>WhatsApp NL/BE</span>
      </a>
    </main>
  );
}
