import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/fr/destockage-vaisselle-grossiste/";
const pageTitle = "Déstockage Vaisselle & Grossiste Assiettes Tonne | JOZING";
const pageDescription =
  "Déstockage vaisselle, lots d'assiettes blanches pas cher et mugs par carton ou tonne depuis la Chine pour solderies et grossistes en France/UE.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Bonjour%20JOZING%2C%20je%20recherche%20du%20d%C3%A9stockage%20vaisselle%20et%20des%20lots%20d%27assiettes%20blanches%20en%20gros%20(page%20fr%2Fdestockage-vaisselle-grossiste).%20Pays%2FPort%20%3A%20___%20%2F%20R%C3%A9f%C3%A9rence%20%3A%20___%20%2F%20Quantit%C3%A9%20%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "fr-FR": pagePath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "fr_FR",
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
    label: "Lot déstockage vaisselle blanche assortie (assiettes, bols, plats)",
    cells: ["Mix blanc économique", "258 · 242 · 228 $ US / t", "1–9 · 10–27 · ≥28 tonnes", "Solderies, discounters & déstockeurs"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Grand lot mixte d’assiettes et bols blancs à la tonne",
    cells: ["60–70 pièces / carton", "299 · 284 · 269 $ US / t", "1–14 · 15–27 · ≥28 tonnes", "Grossistes & importateurs conteneur"],
  },
  {
    slug: "pure-white-assorted-ceramic-salad-plates-by-the-ton",
    label: "Lots d’assiettes blanches pures 8\"–16\" à la tonne",
    cells: ["Assiettes blanches 20–40 cm", "430 · 418 · 398 $ US / t", "1–27 · 28–99 · ≥100 tonnes", "Traiteurs & revendeurs d’assiettes"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Vaisselle blanche hôtelière en porcelaine à la tonne",
    cells: ["Assiettes, bols & plats CHR", "460 · 450 · 435 $ US / t", "1–27 · 28–99 · ≥100 tonnes", "Grossistes CHR, hôtels & collectivités"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Lot de vaisselle noire en porcelaine à la tonne",
    cells: ["Assiettes & bols noirs mixtes", "515 · 485 · 455 $ US / t", "1–14 · 15–27 · ≥28 tonnes", "Brasseries, cafés & concepts modernes"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Lot céramique colorée (mugs, bols et assiettes) à la tonne",
    cells: ["Assortiment 60–70 pcs/carton", "588 · 559 · 529 $ US / t", "1–4 · 5–27 · ≥28 tonnes", "Magasins bazar, discount & marchés"],
  },
];

const whitePlateRows: Row[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Ramequins blancs cannelés en céramique (9 et 10 cm)",
    cells: ["9 cm · 10 cm", "0,10–0,12 $ US / pièce", "≥200 pièces", "CHR, boulangeries & lots discount"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Assiettes blanches pas cher plates et compartimentées",
    cells: ["16,5 cm · 20 cm", "0,17–0,23 $ US / pièce", "≥200 pièces", "Solderies & restauration collective"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Assiettes et bols blancs striés en porcelaine hôtelière",
    cells: ["20,6 cm · 25,9 cm", "0,22 · 0,42 $ US / pièce", "≥200 pièces", "Grossistes vaisselle professionnelle"],
  },
  {
    slug: "white-square-pierced-ceramic-plates-in-two-lattice-designs",
    label: "Assiettes carrées blanches ajourées (19 et 27 cm)",
    cells: ["19 cm · 27 cm carré", "0,32–0,56 $ US / pièce", "≥200 pièces", "Buffets, réception & bazar"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Assiettes plates blanches brillantes 23,5 cm",
    cells: ["23,5 cm rond", "0,38 · 0,36 · 0,34 $ US / pièce", "200–999 · 1 000–4 999 · ≥5 000", "Format standard gros volume"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Grandes assiettes porcelaine 26,9 cm (5 modèles)",
    cells: ["26,9 cm", "0,51 $ US / pièce", "≥200 pièces", "Restaurants, traiteurs & banquets"],
  },
];

const mugRows: Row[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Mugs céramique texturés 300–350 ml prix usine",
    cells: ["300–350 ml", "0,23 · 0,22 · 0,21 $ US / pièce", "200–1 999 · 2 000–9 999 · ≥10 000", "50–55 pièces / carton"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Mugs café céramique 12 oz assortis au carton (60 pcs)",
    cells: ["350–400 ml", "16,10 · 14,60 · 13,40 · 12,70 $ / ctn", "6–39 · 40–99 · 100–999 · ≥1 000 ctns", "60 mugs / carton (déstockage)"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Tasse à café blanche 220 ml avec soucoupe",
    cells: ["220 ml tasse + soucoupe", "0,45 · 0,40 · 0,35 $ US / set", "200–999 · 1 000–4 999 · ≥5 000 sets", "Cafés, brasseries & hôtels"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Tasses expresso porcelaine blanche 90 ml à la tonne",
    cells: ["90 ml porcelaine blanche", "808,80 · 779,40 · 735,30 $ US / t", "1–27 · 28–99 · ≥100 tonnes", "Grossistes CHR & torréfacteurs"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Service de table 4 pièces bleu nordique en boîte",
    cells: ["Coffret 4 pièces", "2,32 $ US / set", "≥200 sets", "Opérations promotionnelles & discount"],
  },
];

const faqs = [
  {
    q: "Comment commander des lots de déstockage vaisselle à la tonne ou au carton pour la France ou la Belgique ?",
    a: "Transmettez-nous les références choisies, le volume visé (en tonnes, cartons ou conteneur mixte 20GP/40HQ) et votre port d’arrivée (Le Havre, Fos-sur-Mer ou Anvers). Nous confirmons par écrit le stock disponible, des photos datées du lot, la base de poids (net céramique ou brut emballé) et la liste de colisage avant toute réservation.",
  },
  {
    q: "Disposez-vous de rapports de laboratoire conformes à la directive européenne 84/500/EEC ?",
    a: "JOZING publie deux rapports complets de 2023 au nom de Xiamen Jozing Industrial Co., Ltd. : le rapport ZTS ZTS23090909ZRCR1 (migration plomb et cadmium selon la directive européenne 84/500/EEC et l’amendement 2005/31/EC, conclusion « Pass » sur les échantillons soumis : tasse blanche et assiette colorée) et le rapport SGS CANHG2307611901 (ISO 6486-1:2019). Ces documents portent uniquement sur les échantillons testés en 2023 et ne constituent pas un certificat global ; des analyses spécifiques sur lot peuvent être organisées avant expédition.",
  },
  {
    q: "Quels points douaniers (TARIC / droits antidumping UE) vérifier avant d’importer de Chine ?",
    a: "La vaisselle en porcelaine (NC 6911 10 00) et en céramique (NC 6912 00) importée de Chine dans l’Union européenne peut être soumise aux droits de douane usuels ainsi qu’aux droits antidumping européens selon la classification TARIC. Nos prix catalogue en USD s’entendent hors fret maritime, droits de douane et TVA : confirmez toujours le taux exact auprès de votre transitaire en France ou en Belgique (pour la Suisse, le tarif douanier suisse s’applique).",
  },
  {
    q: "Peut-on panacher assiettes blanches à la tonne et cartons de 60 mugs dans un seul conteneur ?",
    a: "Oui. Depuis notre entrepôt de 6 000 m² à Chaozhou, nous préparons des conteneurs mixtes 20GP ou 40HQ sous réserve du minimum par référence. Les cartons lourds d’assiettes sont chargés en partie basse dans la limite de charge utile, et les cartons de mugs complètent le volume supérieur.",
  },
  {
    q: "Quelle différence entre cette page Déstockage France/UE et votre page Vaisselle Professionnelle ?",
    a: "Cette page cible spécifiquement les solderies, déstockeurs, centrales discount et grossistes en France, Belgique et Suisse (ports du Havre, Fos-sur-Mer et Anvers, repères UE 84/500/EEC et TARIC). Pour les importateurs d’Afrique de l’Ouest, d’Afrique centrale et du Maghreb, consultez notre page dédiée /fr/vaisselle-professionnelle/.",
  },
  {
    q: "Est-il possible d’inspecter le lot de déstockage avant le chargement du conteneur ?",
    a: "Oui. Vous pouvez visiter notre entrepôt à Chaozhou ou mandater un organisme tiers d’inspection avant expédition afin de vérifier l’état de l’émail, le ratio des pièces, la solidité des cartons et le comptage exact avant le règlement final.",
  },
];

function buildRowWa(code: string) {
  const msg = `Bonjour JOZING, merci de m'envoyer le devis gros / déstockage (photos et colisage) pour la référence ${code} (page jozing.com${pagePath}). Pays/Port : ___ / Quantité : ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

export default function FrenchDestockageVaissellePage() {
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
        inLanguage: "fr",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.jozing.com/" },
          { "@type": "ListItem", position: 2, name: "Vaisselle en gros", item: "https://www.jozing.com/fr/vaisselle-professionnelle/" },
          { "@type": "ListItem", position: 3, name: "Déstockage vaisselle France & UE", item: `https://www.jozing.com${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Déstockage vaisselle, lots d'assiettes blanches et mugs en gros — JOZING",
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
    <main className={styles.page} lang="fr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Direct usine Chaozhou (Chine) → Le Havre · Marseille (Fos) · Anvers · France · Belgique · Suisse</span>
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
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics Accueil">
            JOZING
            <span>CERAMICS · B2B EUROPE</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Navigation déstockage vaisselle France">
            <Link href={pagePath} aria-current="page">
              Déstockage France &amp; UE
            </Link>
            <Link href="/fr/vaisselle-professionnelle/">Vaisselle Afrique &amp; Int.</Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">
              UK &amp; Europe (EN)
            </Link>
            <Link href="/de/geschirr-restposten-grosshandel/" lang="de">
              Deutsch (DE)
            </Link>
            <Link href="/factory/test-reports/" lang="en">
              Rapports UE 84/500/EEC
            </Link>
          </nav>
          <a href="#quote" className={styles.navCta}>
            Demander un devis →
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>FRANCE · BELGIQUE · SUISSE · DÉSTOCKAGE &amp; GROSSISTE VAISSELLE</span>
          <h1>Déstockage vaisselle, lots d’assiettes blanches et mugs en gros depuis la Chine</h1>
          <p>
            Approvisionnez-vous directement dans notre entrepôt de 6 000 m² à Chaozhou : lots d’assiettes et bols blancs
            à la tonne dès <strong>228 $ US/tonne à partir de 28 tonnes</strong>, ramequins blancs dès <strong>0,10 $ US/pièce</strong>,
            assiettes blanches pas cher dès <strong>0,17 $ US/pièce</strong> et cartons de 60 mugs café dès{" "}
            <strong>12,70 $ US/carton</strong>. Conçu pour solderies, déstockeurs, enseignes discount et grossistes CHR.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Photos de stock &amp; tarif FOB/CIF sur WhatsApp
            </a>
            <a href="#ton-lots" className={styles.secondaryButton}>
              Voir les tarifs à la tonne et au carton ↓
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Catalogue stock 2026 (PDF)
            </a>
          </div>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <strong>228 $ US / tonne dès 28 tonnes</strong>
              <span>Lots déstockage vaisselle blanche (≥28 tonnes)</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Dès 12,70 $ US / carton</strong>
              <span>Carton de 60 mugs café 12 oz assortis</span>
            </div>
            <div className={styles.trustItem}>
              <strong>ZTS UE 84/500/EEC (2023)</strong>
              <span>Rapport publié sur échantillons + tests de lot sur demande</span>
            </div>
            <div className={styles.trustItem}>
              <strong>Expérience depuis 2003</strong>
              <span>Xiamen Jozing Industrial Co., Ltd. (enregistrée en 2017)</span>
            </div>
          </div>
        </div>

        <figure className={styles.heroMedia}>
          <Image
            src={tonItems[0].product.image}
            alt="Déstockage vaisselle et lots d'assiettes blanches en céramique à la tonne depuis la Chine pour grossistes et solderies en France"
            width={640}
            height={640}
            priority
          />
          <figcaption className={styles.heroCaption}>
            <strong>Stock prêt à charger à Chaozhou :</strong> Photos datées du lot, base poids net/brut et colisage
            confirmés avant réservation du conteneur.
          </figcaption>
        </figure>
      </section>

      <section id="ton-lots" className={styles.section}>
        <h2>1. Déstockage vaisselle &amp; lots d’assiettes à la tonne (228 $ US/t dès 28 tonnes)</h2>
        <p>
          Solution privilégiée par les soldeurs, enseignes discount et grossistes en conteneur complet (20GP / 40HQ)
          pour abaisser le prix unitaire rendu par assiette ou bol. Confirmez la base de poids (net vs brut) et le
          détail des formes avant commande.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Lot &amp; Référence SKU</th>
                <th scope="col">Assortiment / Colisage</th>
                <th scope="col">Tarif catalogue (USD/tonne)</th>
                <th scope="col">Paliers de tonnage</th>
                <th scope="col">Canal cible</th>
                <th scope="col">Devis</th>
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
                      Devis
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="plates" className={styles.section}>
        <h2>2. Assiettes blanches pas cher, assiettes carrées et ramequins à la pièce</h2>
        <p>
          Besoin de diamètres homogènes pour la restauration ou la mise en rayon ? Associez nos assiettes blanches à
          rotation rapide dès 200 pièces par référence à vos lots à la tonne.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Article &amp; Référence</th>
                <th scope="col">Diamètre / Format</th>
                <th scope="col">Tarif catalogue (USD)</th>
                <th scope="col">MOQ / Paliers</th>
                <th scope="col">Débouché</th>
                <th scope="col">Devis</th>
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
                      Devis
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mugs" className={styles.section}>
        <h2>3. Mugs en gros au carton (60 pcs), tasses café et services en coffret</h2>
        <p>
          Optimisez le volume supérieur de vos conteneurs avec des cartons de 60 mugs assortis dès 12,70 $ US/carton,
          des tasses 220 ml avec soucoupe, des tasses expresso 90 ml à la tonne et des coffrets 4 pièces.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Article &amp; Référence</th>
                <th scope="col">Contenance / Format</th>
                <th scope="col">Tarif catalogue (USD)</th>
                <th scope="col">MOQ / Paliers</th>
                <th scope="col">Conditionnement</th>
                <th scope="col">Devis</th>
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
                      Devis
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>
          <strong>Précision tarifaire :</strong> Les montants en USD correspondent aux paliers publiés pour chaque code
          SKU et unité de vente. Disponibilité réelle, cubage (CBM), poids net/brut et fret FOB ou CIF vers Le Havre,
          Fos-sur-Mer ou Anvers sont confirmés par écrit sur votre devis.
        </p>
      </section>

      <section id="import" className={styles.section}>
        <h2>4. Importer vos lots vers la France, la Belgique et la Suisse : 4 étapes clés</h2>
        <div className={styles.stepGrid}>
          <div className={styles.stepCard}>
            <span>01</span>
            <h3>Sélection des lots &amp; port d’arrivée</h3>
            <p>
              Indiquez les codes produits, le tonnage ou nombre de cartons souhaité et votre port (Le Havre,
              Marseille/Fos-sur-Mer, Anvers ou transit vers la Suisse).
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>02</span>
            <h3>Vérification des rapports UE 84/500/EEC</h3>
            <p>
              Consultez nos{" "}
              <Link href="/factory/test-reports/">
                rapports originaux 2023 ZTS (ZTS23090909ZRCR1 — UE 84/500/EEC &amp; 2005/31/EC) et SGS (CANHG2307611901)
              </Link>{" "}
              (valables pour les échantillons soumis) et confirmez vos besoins d’analyse sur lot.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>03</span>
            <h3>Contrôle TARIC &amp; droits antidumping UE</h3>
            <p>
              Validez auprès de votre commissionnaire en douane les taux NC 6911 10 00 / 6912 00, droits antidumping UE
              éventuels et marquages d’emballage locaux avant validation.
            </p>
          </div>
          <div className={styles.stepCard}>
            <span>04</span>
            <h3>Inspection &amp; chargement conteneur mixte</h3>
            <p>
              Après contrôle qualité (sur place ou tiers), nous chargeons votre conteneur 20GP/40HQ avec facture
              commerciale, liste de colisage et connaissement (B/L).
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <h2>5. Questions fréquentes — Déstockage vaisselle &amp; grossistes UE</h2>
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
            <span className={styles.eyebrow}>DEVIS DIRECT USINE · ENTREPÔT CHAOZHOU</span>
            <h2>Recevez nos photos de stock, colisages et tarifs FOB/CIF France &amp; UE</h2>
            <p>
              Indiquez vos références, quantités (tonnes ou cartons) et port de destination. Notre équipe export vous
              transmet les disponibilités réelles et le plan de chargement.
            </p>
            <ul>
              <li>
                <strong>WhatsApp :</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </li>
              <li>
                <strong>E-mail :</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <strong>Fournisseur :</strong> {company.legalName} (expérience céramique depuis 2003, enregistrée 2017)
              </li>
            </ul>
            <p>
              Pages utiles :{" "}
              <Link href="/fr/vaisselle-professionnelle/">Vaisselle en gros Afrique &amp; International</Link> ·{" "}
              <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">
                UK &amp; Europe Wholesale (EN)
              </Link>{" "}
              · <Link href="/factory/test-reports/">Rapports SGS &amp; ZTS</Link>
            </p>
          </div>
          <div className={styles.quoteCard}>
            <InquiryForm
              locale="fr"
              initialProduct="Déstockage vaisselle & lots d'assiettes blanches (tonne / carton)"
              compact
            />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2026 JOZING Ceramics · {company.legalName}</span>
          <div className={styles.footerLinks}>
            <Link href="/">Accueil (EN)</Link>
            <Link href="/fr/vaisselle-professionnelle/">Vaisselle Afrique &amp; Int.</Link>
            <Link href="/eu/wholesale-clearance-crockery-uk/" lang="en">
              UK &amp; Europe (EN)
            </Link>
            <Link href="/de/geschirr-restposten-grosshandel/" lang="de">
              Deutsch (Restposten)
            </Link>
            <Link href="/factory/test-reports/">Rapports UE 84/500/EEC</Link>
          </div>
        </div>
      </footer>
      <a
        className={styles.waFloat}
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter JOZING sur WhatsApp"
      >
        <b>WA</b>
        <span>Devis WhatsApp</span>
      </a>
    </main>
  );
}
