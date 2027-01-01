import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/ro/farfurii-vesela-horeca-en-gros/";
const pageTitle = "Farfurii și Veselă HoReCa En Gros din China | JOZING";
const pageDescription =
  "Farfurii HoReCa din porțelan alb ($0,17–$0,51), veselă restaurant, căni en gros (60 buc/cutie) și loturi la tonă ($228/t) spre Portul Constanța.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Bun%C4%83%20JOZING%2C%20sunt%20distribuitor%20%2F%20importator%20%C3%AEn%20Rom%C3%A2nia%20(pagina%20ro%2Ffarfurii-vesela-horeca-en-gros).%20Ora%C8%99%2FPort%3A%20___%20%2F%20Cod%3A%20___%20%2F%20Cantitate%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "ro-RO": pagePath,
      en: "/eu/wholesale-clearance-crockery-uk/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "ro_RO",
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
    label: "Boluri ramekin albe canelate pentru sosuri și desert (9 și 10 cm)",
    cells: ["9 cm · 10 cm", "$0,10–$0,12 USD / buc.", "≥200 buc.", "Restaurante, bistrouri și catering"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Farfurii albe economice simple și compartimentate (16,5 și 20 cm)",
    cells: ["16,5 cm · 20 cm", "$0,17–$0,23 USD / buc.", "≥200 buc.", "Cantine, autoservire și en-gros"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Farfurii și boluri din porțelan alb striat pentru hoteluri",
    cells: ["20,6 cm · 25,9 cm", "$0,22 · $0,42 USD / buc.", "≥200 buc.", "Veselă HoReCa și hoteluri"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Farfurie întinsă albă lucioasă HoReCa 23,5 cm (9,3\")",
    cells: ["23,5 cm rotundă", "$0,38 · $0,36 · $0,34 USD / buc.", "200–999 · 1.000–4.999 · ≥5.000", "Farfurie standard restaurante"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Farfurie întinsă porțelan HoReCa 26,9 cm (10,6\", 5 modele)",
    cells: ["26,9 cm", "$0,51 USD / buc.", "≥200 buc.", "Săli de evenimente, nunți și hoteluri"],
  },
  {
    slug: "wholesale-7-5-inch-white-porcelain-shallow-serving-bowls-with-banded-rim",
    label: "Farfurie adâncă / bol paste porțelan alb 19 cm",
    cells: ["19 cm · 0,53 kg", "$0,39 · $0,37 · $0,36 USD / buc.", "200–499 · 500–999 · ≥1.000", "Paste, supe creme și salate"],
  },
  {
    slug: "wholesale-white-porcelain-serving-platters-curved-rectangular-trays-in-3-sizes",
    label: "Platouri dreptunghiulare curbe din porțelan alb (31, 37 și 47 cm)",
    cells: ["31 · 37 · 47 cm", "$0,40 · $0,54 · $1,26 USD / buc.", "≥200 buc. / mărime", "Bufet suedez, platouri evenimente"],
  },
];

const mugRows: Row[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Căni ceramică 12 oz asortate la cutie master (60 bucăți)",
    cells: ["350–400 ml (60 buc./cutie)", "$16,10 · $14,60 · $13,40 · $12,70 / cutie", "6–39 · 40–99 · 100–999 · ≥1.000 cutii", "De la ~$0,21 USD/cană (en-gros)"],
  },
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Căni cafea ceramică texturată 300–350 ml",
    cells: ["50–55 buc. / cutie", "$0,23 · $0,22 · $0,21 USD / buc.", "200–1.999 · 2.000–9.999 · ≥10.000", "Magazine discount și cadouri"],
  },
  {
    slug: "wholesale-450-ml-bohemian-ceramic-coffee-mugs-in-5-geometric-designs",
    label: "Căni boeme din ceramică 450 ml în 5 modele geometrice",
    cells: ["450 ml", "$0,45 · $0,42 · $0,39 USD / buc.", "200–999 · 1.000–4.899 · ≥4.900", "Cafenele și retail modern"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Ceașcă albă cafea/ceai 220 ml cu farfurioară",
    cells: ["220 ml + farfurioară", "$0,45 · $0,40 · $0,35 USD / set", "200–999 · 1.000–4.999 · ≥5.000", "Cafenele, hoteluri și restaurante"],
  },
];

const tonRows: Row[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lot lichidare stoc: farfurii și boluri albe vândute la tonă",
    cells: ["Sortiment alb economic", "$258 · $242 · $228 USD / tonă", "1–9 · 10–27 · ≥28 tone", "Distribuitori Dragonul Roșu & en-gros"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Porțelan alb HoReCa (farfurii, boluri, platouri) la tonă",
    cells: ["Porțelan alb hotel", "$460 · $450 · $435 USD / tonă", "1–27 · 28–99 · ≥100 tone", "Furnizori HoReCa România"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Veselă din porțelan negru pentru restaurante la tonă",
    cells: ["Farfurii și boluri negre", "$515 · $485 · $455 USD / tonă", "1–14 · 15–27 · ≥28 tone", "Restaurante moderne și lounge"],
  },
];

const faqs = [
  {
    q: "Cum pot importa farfurii HoReCa și veselă en gros direct din China în România?",
    a: "Trimite-ne codurile SKU dorite, cantitatea estimată (de la 200 bucăți/model, 6+ cutii de 60 căni sau loturi la tonă) și destinația (Portul Constanța, București, Cluj, Timișoara sau Iași). Îți transmitem fotografii datate din depozitul nostru de 6.000 m² din Chaozhou, packing list cu greutate netă/brută și ofertă FOB sau CIF.",
  },
  {
    q: "Aveți rapoarte de testare contact alimentar UE 84/500/EEC pentru vama din România?",
    a: "JOZING publică două rapoarte de laborator din 2023 pe numele Xiamen Jozing Industrial Co., Ltd.: raportul ZTS ZTS23090909ZRCR1 (migrare plumb și cadmiu conform Directivei UE 84/500/EEC și 2005/31/EC, rezultat Pass pentru mostrele de ceașcă albă și farfurie colorată) și raportul SGS CANHG2307611901 (ISO 6486-1 pentru mostra de farfurie adâncă). Acestea acoperă strict mostrele testate în 2023; confirmă înainte de încărcare dacă lotul tău necesită testare dedicată.",
  },
  {
    q: "Ce coduri TARIC și taxe trebuie verificate la importul de ceramică prin Portul Constanța?",
    a: "Prețurile publicate în USD sunt prețuri de referință în origine (fără transport maritim, taxe vamale UE, eventuale taxe antidumping sau TVA). Vesela din porțelan se încadrează uzual la codul 6911.10, iar ceramica neporțelanată la 6912.00; verifică întotdeauna cu comisionarul tău vamal din Constanța sau București cota TARIC aplicabilă înainte de expediere.",
  },
  {
    q: "Putem combina farfurii HoReCa, platouri și cutii de 60 căni într-un singur container 20GP sau 40HQ?",
    a: "Da. Consolidăm mai multe coduri în același container 20GP/40HQ din depozitul Chaozhou, cu farfuriile grele la bază și cutiile mai ușoare de 60 căni deasupra, pentru un cost optim per bucată.",
  },
];

function buildRowWa(code: string) {
  const msg = `Bună JOZING, doresc ofertă en gros pentru România la codul ${code} (pagina jozing.com${pagePath}). Oraș/Port: ___ / Cantitate: ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function RomaniaHorecaVeselaPage() {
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
        inLanguage: "ro-RO",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Acasă", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "UK & Europe Wholesale", item: "https://www.jozing.com/eu/wholesale-clearance-crockery-uk/" },
          { "@type": "ListItem", position: 3, name: "Farfurii și Veselă HoReCa România", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Farfurii HoReCa, veselă din porțelan și căni ceramică en gros pentru România — JOZING",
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
    <main className={styles.page} lang="ro-RO">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Depozit Chaozhou (China) → Portul Constanța · București (Dragonul Roșu) · Cluj · Timișoara · Iași</span>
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
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics acasă">
            JOZING
            <span>CERAMICS · ROMÂNIA HORECA</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Navigare veselă HoReCa România">
            <Link href={pagePath} aria-current="page">
              România (HoReCa)
            </Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">
              Europa (EN)
            </Link>
            <Link href="/nl/servies-horeca-groothandel/" lang="nl">
              Nederland (NL)
            </Link>
            <Link href="/de/geschirr-restposten-grosshandel/" lang="de">
              Deutsch (DE)
            </Link>
            <Link href="/factory/test-reports/">Rapoarte UE 84/500</Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Cere ofertă →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>ROMÂNIA B2B · FARFURII HORECA, VESELĂ PORȚELAN &amp; CĂNI EN GROS</span>
          <h1>Farfurii HoReCa, Veselă din Porțelan și Căni En Gros Direct din Fabrică</h1>
          <p>
            Aprovizionează-ți depozitul HoReCa, rețeaua de restaurante sau afacerea de distribuție din România direct
            din depozitul nostru de 6.000 m² din Chaozhou, China: <strong>farfurii HoReCa din porțelan alb de la $0,17–$0,51 USD/buc.</strong>{" "}
            (MOQ 200 buc.), <strong>căni ceramică en gros în cutii de 60 buc. de la $12,70 USD/cutie (≥1.000 cutii)</strong>{" "}
            și <strong>loturi de veselă albă la tonă de la $228 USD/tonă (≥28 t)</strong> cu expediere spre Portul
            Constanța.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Cere poze din stoc și ofertă Constanța pe WhatsApp
            </a>
            <a href="#farfurii-horeca" className={styles.secondaryButton}>
              Vezi prețurile pentru farfurii și căni ↓
            </a>
            <Link href="/blog/how-many-plates-does-a-restaurant-need/" className={styles.textLink} lang="en">
              Calculator necesar farfurii restaurant (EN) →
            </Link>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>De la $0,17 – $0,51 / buc.</strong>
              <span>Farfurii albe HoReCa și platouri (MOQ 200)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>De la $12,70 / cutie (60 buc.)</strong>
              <span>Căni ceramică 12 oz en gros (≥1.000 cutii)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>De la $228 / tonă (≥28 t)</strong>
              <span>Loturi de lichidare veselă albă en gros</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Raport UE 84/500/EEC (2023)</strong>
              <span>ZTS23090909ZRCR1 (pentru mostrele testate)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={horecaItems[3].product.image}
            alt="Farfurii albe HoReCa din porțelan și veselă restaurant en gros din China pentru România — JOZING"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Stoc real în Chaozhou:</strong> Oferim poze datate, volum CBM și greutate netă/brută pe cod TARIC
            înainte de încărcarea containerului spre Portul Constanța.
          </figcaption>
        </figure>
      </section>

      <section id="farfurii-horeca" className={styles.section}>
        <h2>1. Farfurii HoReCa din porțelan alb, boluri și platouri pentru restaurante (MOQ 200 buc.)</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Produs și cod SKU</th>
                <th scope="col">Dimensiune</th>
                <th scope="col">Preț publicat (USD)</th>
                <th scope="col">MOQ / Praguri</th>
                <th scope="col">Utilizare HoReCa</th>
                <th scope="col">Ofertă</th>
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
                      Ofertă
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="cani-romania" className={styles.section}>
        <h2>2. Căni ceramică en gros (60 buc./cutie), căni boeme 450 ml și cești cu farfurioară</h2>
        <p>
          <em>Notă: cănile din stoc imediat nu au strat de sublimare; pentru căni personalizate cu logo realizăm producție OEM cu decal ars în cuptor.</em>
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Produs și cod SKU</th>
                <th scope="col">Capacitate / Cutie</th>
                <th scope="col">Preț publicat (USD)</th>
                <th scope="col">MOQ / Praguri</th>
                <th scope="col">Canal România</th>
                <th scope="col">Ofertă</th>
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
                      Ofertă
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ton-romania" className={styles.section}>
        <h2>3. Veselă en gros vândută la tonă (de la $228 USD/tonă la ≥28 t)</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Lot și cod SKU</th>
                <th scope="col">Sortiment</th>
                <th scope="col">Preț publicat (USD/tonă)</th>
                <th scope="col">Praguri tonaj</th>
                <th scope="col">Profil cumpărător</th>
                <th scope="col">Ofertă</th>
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
                      Ofertă
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>Notă comercială și vamală UE:</strong> Prețurile în USD sunt tarife de referință în origine (fără
          transport maritim, taxe TARIC 6911/6912, antidumping sau TVA). Confirmăm stocul real, CBM și oferta FOB/CIF
          Portul Constanța în scris.
        </p>
      </section>

      <section id="faq" className={styles.section}>
        <h2>4. Întrebări frecvente pentru importatorii HoReCa din România</h2>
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
            <span className={styles.eyebrow}>OFERTĂ DIRECTĂ DE FABRICĂ · CHAOZHOU → ROMÂNIA</span>
            <h2>Primește poze din depozit, packing list și ofertă FOB/CIF Constanța</h2>
            <p>
              Trimite-ne codurile de farfurii HoReCa sau căni, cantitatea estimată și orașul sau portul de destinație.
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
                <strong>Furnizor:</strong> {company.legalName} (experiență ceramică din 2003; înregistrată 2017)
              </li>
            </ul>
            <p>
              Alte pagini europene: <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">UK &amp; Europe (EN)</Link> ·{" "}
              <Link href="/nl/servies-horeca-groothandel/" lang="nl">Nederland (NL)</Link> ·{" "}
              <Link href="/de/geschirr-restposten-grosshandel/" lang="de">Deutschland (DE)</Link> ·{" "}
              <Link href="/factory/test-reports/">Rapoarte UE 84/500 și SGS</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm locale="ro" initialProduct="Farfurii HoReCa, veselă porțelan și căni en gros (România)" compact />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2027 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Home (EN)</Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">UK &amp; Europe</Link>
            <Link href="/nl/servies-horeca-groothandel/" lang="nl">Nederland</Link>
            <Link href="/es/vajilla-hosteleria-espana/" lang="es-ES">España</Link>
            <Link href="/factory/test-reports/">Rapoarte UE 84/500</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactează JOZING pe WhatsApp pentru România"
      >
        <b>WA</b>
        <span>WhatsApp România</span>
      </a>
    </main>
  );
}
