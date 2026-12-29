import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const path = "/fr/vaisselle-professionnelle/";
const englishPath = "/stock/dinner-set-tableware/";
const pageTitle = "Vaisselle en Gros Afrique | Assiettes & Lots | JOZING";
const pageDescription =
  "Fournisseur chinois de vaisselle en gros : assiettes porcelaine dès 0,17 $, mugs et lots à la tonne vers Dakar, Abidjan, Cotonou, Douala, Lomé et RDC.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Bonjour%20JOZING%2C%20je%20souhaite%20un%20devis%20de%20vaisselle%20en%20gros%20(page%20fr%2Fvaisselle-professionnelle).%20Pays%20%3A%20___%20%2F%20Port%20ou%20ville%20%3A%20___%20%2F%20R%C3%A9f%C3%A9rence%20%3A%20___%20%2F%20Quantit%C3%A9%20%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: path,
    languages: {
      en: englishPath,
      fr: path,
      "fr-SN": path,
      "fr-CI": path,
      "fr-BJ": path,
      "fr-CD": path,
      "fr-CM": path,
      "fr-TG": path,
      "fr-MA": "/fr/grossiste-vaisselle-maroc-maghreb/",
      "fr-DZ": "/fr/grossiste-vaisselle-maroc-maghreb/",
      "fr-TN": "/fr/grossiste-vaisselle-maroc-maghreb/",
      "fr-FR": "/fr/destockage-vaisselle-grossiste/",
      ar: "/ar/restaurant-tableware/",
      "x-default": englishPath,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${path}`,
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

type FrRow = {
  slug: string;
  label: string;
  cells: string[];
};

const tonRows: FrRow[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lot de vaisselle blanche assortie (assiettes, bols, plats)",
    cells: ["Céramique blanche mixte", "258 · 242 · 228 $ US / tonne", "1–9 · 10–27 · ≥28 tonnes", "À confirmer sur colisage"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Grand lot mixte de vaisselle blanche en stock",
    cells: ["Assiettes et bols blancs assortis", "299 · 284 · 269 $ US / tonne", "1–14 · 15–27 · ≥28 tonnes", "60–70 pièces / carton"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Vaisselle blanche hôtelière en porcelaine à la tonne",
    cells: ["Assiettes, bols et plats CHR", "460 · 450 · 435 $ US / tonne", "1–27 · 28–99 · ≥100 tonnes", "À confirmer sur colisage"],
  },
  {
    slug: "ready-stock-black-porcelain-dinnerware-by-the-ton",
    label: "Lot de vaisselle noire à la tonne",
    cells: ["Pièces noires assorties", "515 · 485 · 455 $ US / tonne", "1–14 · 15–27 · ≥28 tonnes", "À confirmer sur colisage"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Céramique colorée assortie (mugs, bols et assiettes)",
    cells: ["Assortiment magasins discount", "588 · 559 · 529 $ US / tonne", "1–4 · 5–27 · ≥28 tonnes", "60–70 pièces / carton"],
  },
];

const plateRows: FrRow[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Ramequins blancs cannelés (9 cm et 10 cm)",
    cells: ["9 cm · 10 cm", "0,10–0,12 $ US / pièce", "≥200 pièces", "Restauration & grossistes"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Assiettes blanches plates et compartimentées",
    cells: ["16,5 cm · 20 cm", "0,17–0,23 $ US / pièce", "≥200 pièces", "Cantines, marchés & discount"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Assiettes blanches striées pour hôtels",
    cells: ["20,6 cm (8,1\") · 25,9 cm (10,2\")", "0,22 · 0,42 $ US / pièce", "≥200 pièces", "Hôtels & restaurants (CHR)"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Assiette plate blanche brillante 23,5 cm (9,3\")",
    cells: ["23,5 cm", "0,38 · 0,36 · 0,34 $ US / pièce", "200–999 · 1 000–4 999 · ≥5 000 pièces", "Porcelaine / céramique empilable"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Assiette en porcelaine 26,9 cm (10,6\"), 5 modèles",
    cells: ["26,9 cm", "0,51 $ US / pièce", "≥200 pièces", "Porcelaine hôtelière"],
  },
  {
    slug: "wholesale-vintage-embossed-white-ceramic-8-inch-and-10-inch-dinnerware-set-for-wedding",
    label: "Ensemble de 2 assiettes blanches en relief (8\" + 10\")",
    cells: ["2 assiettes assorties", "0,90 · 0,80 · 0,70 $ US / ensemble", "200–999 · 1 000–4 999 · ≥5 000 ens.", "Mariages, réceptions & location"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Service de vaisselle bleu nordique 4 pièces",
    cells: ["Coffret 4 pièces", "2,32 $ US / ensemble", "≥200 ensembles", "Boutiques maison & distribution"],
  },
];

const mugRows: FrRow[] = [
  {
    slug: "manufacturer-price-porcelain-coffee-cup-12oz-stock-ceramic-mugs",
    label: "Mugs en céramique texturés assortis (300–350 ml)",
    cells: ["300–350 ml", "0,23 · 0,22 · 0,21 $ US / pièce", "200–1 999 · 2 000–9 999 · ≥10 000 pièces", "50–55 pièces / carton"],
  },
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Mugs 12 oz (350–400 ml) assortis vendus par carton",
    cells: ["350–400 ml", "16,10 · 14,60 · 13,40 · 12,70 $ US / carton", "6–39 · 40–99 · 100–999 · ≥1 000 cartons", "60 mugs / carton"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Tasse à café 220 ml avec soucoupe",
    cells: ["220 ml", "0,45 · 0,40 · 0,35 $ US / ensemble", "200–999 · 1 000–4 999 · ≥5 000 ens.", "Cafés, hôtels & revente"],
  },
  {
    slug: "250ml-white-ceramic-coffee-cup-and-saucer-set-in-three-styles",
    label: "Tasse blanche 250 ml avec soucoupe (3 styles)",
    cells: ["250 ml", "0,45 $ US / ensemble", "≥200 ensembles", "Service café & thé"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Mug noir zodiaque 450 ml avec boîte cadeau",
    cells: ["450 ml en coffret", "0,52 · 0,51 · 0,49 $ US / pièce", "200–499 · 500–999 · ≥1 000 pièces", "Cadeaux & fêtes"],
  },
];

const faqs = [
  {
    q: "Quelle est la quantité minimale pour commander de la vaisselle en gros depuis la Chine ?",
    a: "Le minimum dépend de la référence : la plupart des assiettes, bols et tasses à la pièce commencent à 200 pièces (ou 6 cartons de 60 mugs pour le lot en carton), tandis que les lots de déstockage vendus au poids commencent à 1 tonne. Aucune vente au détail à l’unité.",
  },
  {
    q: "Expédiez-vous vers le Sénégal, la Côte d’Ivoire, le Bénin, le Cameroun, le Togo et la RD Congo ?",
    a: "Oui. Nous préparons des offres FOB port chinois ou CIF vers le Port de Dakar (Sénégal), le Port d’Abidjan (Côte d’Ivoire), le Port de Cotonou (Bénin), le Port de Douala (Cameroun), le Port de Lomé (Togo) et Matadi pour Kinshasa ou Dar es Salaam / Durban pour Lubumbashi (RD Congo). Pour le Maroc, l’Algérie et la Tunisie, consultez notre page dédiée /fr/grossiste-vaisselle-maroc-maghreb/.",
  },
  {
    q: "Pourquoi acheter des lots de vaisselle à la tonne pour un magasin discount ou un marché de gros ?",
    a: "L’achat à la tonne (228 $ US/t dès 28 tonnes sur la vaisselle blanche assortie STOCK · 15) permet aux grands grossistes d’obtenir un coût par pièce très bas pour la revente en gros et demi-gros. Demandez toujours la liste de colisage (nombre de pièces vendables, poids net céramique vs poids brut emballé) avant de calculer votre prix de revient.",
  },
  {
    q: "Peut-on mélanger plusieurs modèles dans un conteneur 20GP ou 40HQ ou expédier en groupage (LCL) ?",
    a: "Oui. Vous pouvez combiner plusieurs références en stock dans un conteneur mixte 20GP ou 40HQ, ou livrer quelques cartons à votre transitaire en Chine pour un envoi en groupage maritime (LCL).",
  },
  {
    q: "Proposez-vous des tasses personnalisées avec logo pour entreprises ou cafés ?",
    a: "Les mugs en stock présentés ici ne disposent pas d’un revêtement polymère pour sublimation thermique. En revanche, notre service OEM/ODM à Chaozhou fabrique des tasses et assiettes personnalisées avec logo cuit au four (décalcomanie haute température ou marquage sous la base).",
  },
  {
    q: "Disposez-vous de rapports d’analyse pour le contact alimentaire et l’inspection avant embarquement ?",
    a: "Nous publions deux rapports de laboratoire de 2023 (SGS CANHG2307611901 et ZTS23090909ZRCR1) portant uniquement sur les échantillons testés. Si la douane de votre pays exige un certificat de conformité ou une inspection avant expédition (VOC / BIVAC / SGS), précisez-le avant la commande afin de l’organiser avant le chargement.",
  },
];

function rowWhatsApp(code: string) {
  const msg = `Bonjour JOZING, je souhaite un devis pour la référence ${code} (page jozing.com${path}). Pays : ___ / Port ou ville : ___ / Quantité : ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

function FrTable({ headers, rows, label }: { headers: string[]; rows: FrRow[]; label: string }) {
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
            <th scope="col">Devis</th>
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
                      <small>Réf. : {product.code}</small>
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

export default function ProfessionalTableware() {
  const heroProduct = getEsProduct("wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters");
  const allSlugs = Array.from(new Set([...tonRows, ...plateRows, ...mugRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Vaisselle en gros (Français)", item: `https://www.jozing.com${path}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Vaisselle en gros et lots de porcelaine depuis la Chine",
      inLanguage: "fr",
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
    <main lang="fr" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Entrepôt de 6 000 m² à Chaozhou, Chine → Grossistes, Magasins Discount &amp; Importateurs CHR</span>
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
          <Link href="/" className={styles.brand} aria-label="JOZING, accueil en anglais">
            JOZING
            <span>CERAMICS · GROSSISTE B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Navigation internationale">
            <Link href={path} aria-current="page">
              Afrique Ouest &amp; Centrale
            </Link>
            <Link href="/fr/grossiste-vaisselle-maroc-maghreb/">Maroc &amp; Maghreb</Link>
            <Link href="/africa/wholesale-crockery/" lang="en">
              Africa Hub (EN)
            </Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt">
              Angola &amp; MZ (PT)
            </Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">
              مصر وشمال أفريقيا
            </Link>
          </nav>
          <a href="#devis" className={styles.navCta}>
            Demander un devis ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>FOURNISSEUR CHINOIS DIRECT · SÉNÉGAL · CÔTE D&apos;IVOIRE · CAMEROUN · BÉNIN · TOGO · RD CONGO</p>
          <h1>Vaisselle en gros depuis la Chine : assiettes, tasses et lots à la tonne pour grossistes</h1>
          <p className={styles.badges}>Lots à 228 $ US/tonne dès 28 tonnes · Assiettes dès 0,17 $ US · Mugs par carton ou conteneur</p>
          <p>
            JOZING Ceramics ({company.legalName}, expérience céramique depuis 2003) est un{" "}
            <strong>fournisseur chinois de vaisselle en gros</strong> disposant d&apos;un entrepôt de 6 000 m² à
            Chaozhou (Guangdong, Chine). Nous approvisionnons les grands grossistes, magasins discount, distributeurs de
            marchés et équipements CHR en <strong>assiettes en porcelaine</strong>, bols, tasses à café et{" "}
            <strong>lots de déstockage vendus à la tonne</strong>.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Devis rapide sur WhatsApp ↗
            </a>
            <a href="#devis" className={styles.secondaryButton}>
              Formulaire de devis →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Catalogue 2026 (PDF en anglais)
            </a>
          </div>
          <p className={styles.heroCaption}>
            Vente strictement B2B en gros (à partir de 200 pièces, 6 cartons ou 1 tonne). Pas de vente à l&apos;unité.
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={heroProduct.image}
            alt="Lot de vaisselle blanche en porcelaine à la tonne JOZING"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Référence {heroProduct.code} : lot de porcelaine blanche hôtelière vendu à la tonne (435–460 $ US/t).
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. Lots de vaisselle à la tonne (pour grands grossistes et magasins discount)</h2>
        <p>
          Pour les importateurs approvisionnant les marchés de gros de <strong>Dakar</strong> (Sandaga / Petersen),{" "}
          <strong>Abidjan</strong> (Adjamé), <strong>Cotonou</strong> (Dantokpa), <strong>Kinshasa</strong> ou{" "}
          <strong>Lubumbashi</strong>, les lots de stock à la tonne offrent le coût d&apos;achat le plus compétitif en
          conteneur 20GP ou 40HQ.
        </p>
        <p className={styles.disclaimer}>
          Prix de référence publiés en dollars US (USD) ; l&apos;Incoterm (FOB / CIF), le fret maritime et la
          disponibilité du lot actuel sont confirmés lors du devis.
        </p>

        <FrTable
          label="Tarifs des lots de vaisselle à la tonne"
          headers={["Lot (Référence)", "Composition", "Prix publié (USD / tonne)", "Paliers", "Conditionnement"]}
          rows={tonRows}
        />

        <p>
          <strong>Calcul du prix de revient par pièce :</strong> divisez le montant total du lot par le nombre de pièces
          vendables confirmé sur la liste de colisage (packing list), puis ajoutez le fret et le dédouanement.
        </p>

        <h2>2. Assiettes en porcelaine, bols et vaisselle professionnelle à la pièce</h2>
        <p>
          Besoin d&apos;un service uniforme pour hôtels, restaurants, traiteurs, location de mariages ou rayons
          supermarchés ? Comparez nos assiettes blanches empilables et ensembles assortis.
        </p>

        <FrTable
          label="Tarifs des assiettes en porcelaine et ensembles de vaisselle"
          headers={["Modèle (Référence)", "Dimensions", "Prix publié (USD)", "Minimum / Paliers", "Usage B2B"]}
          rows={plateRows}
        />

        <h2>3. Tasses à café, mugs en gros par carton et coffrets cadeaux</h2>
        <FrTable
          label="Tarifs des tasses et mugs en céramique en gros"
          headers={["Modèle (Référence)", "Capacité", "Prix publié (USD)", "Minimum / Paliers", "Usage / Colisage"]}
          rows={mugRows}
        />
        <p>
          Vous recherchez des <strong>tasses personnalisées</strong> avec votre logo ? Les mugs en stock ne sont pas
          traités pour la sublimation, mais notre atelier OEM/ODM réalise des{" "}
          <Link href="/oem-odm/custom-ceramic-mugs/">mugs personnalisés avec marquage cuit au four (en anglais) →</Link>
        </p>
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <h2>Expédition depuis la Chine vers l&apos;Afrique de l&apos;Ouest, l&apos;Afrique Centrale et le Maghreb</h2>
          <p>
            Nous travaillons aussi bien en conteneur complet (FCL 20GP / 40HQ) qu&apos;en livraison à votre transitaire
            en Chine (Guangzhou, Shenzhen, Yiwu) pour le groupage maritime (LCL).
          </p>

          <div className={styles.tableWrap} role="region" aria-label="Ports africains desservis" tabIndex={0}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Pays / Marché</th>
                  <th scope="col">Port ou corridor habituel</th>
                  <th scope="col">Informations à préciser dans votre demande</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Sénégal</strong></td>
                  <td>Port Autonome de Dakar</td>
                  <td>Volume souhaité (cartons LCL ou conteneur), assortiment accepté et exigences d&apos;inspection.</td>
                </tr>
                <tr>
                  <td><strong>Côte d&apos;Ivoire</strong></td>
                  <td>Port Autonome d&apos;Abidjan (ou San-Pédro)</td>
                  <td>Quantités par référence et besoin éventuel de certificat de conformité VOC avant embarquement.</td>
                </tr>
                <tr>
                  <td><strong>Bénin</strong></td>
                  <td>Port de Cotonou</td>
                  <td>Distribution locale ou réexportation régionale ; préciser le poids maximal autorisé par conteneur.</td>
                </tr>
                <tr>
                  <td><strong>RD Congo (RDC)</strong></td>
                  <td>Matadi (pour Kinshasa) · Dar es Salaam ou Durban (pour Lubumbashi / Est)</td>
                  <td>Ville finale et corridor choisi avec votre transitaire ; emballage renforcé recommandé pour le transit terrestre.</td>
                </tr>
                <tr>
                  <td><strong>Cameroun &amp; Afrique Centrale</strong></td>
                  <td>Port Autonome de Douala (transit Tchad / RCA) · Libreville</td>
                  <td>Grossistes de Douala et Yaoundé ; préciser les exigences d&apos;inspection avant embarquement (PECAE / SGS) avant chargement.</td>
                </tr>
                <tr>
                  <td><strong>Togo &amp; Corridor Sahel</strong></td>
                  <td>Port Autonome de Lomé (transit Burkina Faso / Mali / Niger)</td>
                  <td>Cartons export renforcés recommandés pour les acheminements routiers longue distance vers Ouagadougou, Bamako ou Niamey.</td>
                </tr>
                <tr>
                  <td><strong>Maroc, Algérie &amp; Tunisie</strong></td>
                  <td>Casablanca, Tanger Med, Alger, Oran, Radès</td>
                  <td>Consultez notre page dédiée <Link href="/fr/grossiste-vaisselle-maroc-maghreb/">Grossiste vaisselle Maroc &amp; Maghreb →</Link></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.labBox}>
            <h3>Rapports de laboratoire (contact alimentaire) et inspection</h3>
            <p>
              JOZING publie deux rapports d&apos;essais de 2023 : <strong>SGS CANHG2307611901</strong> (assiette creuse
              en porcelaine ; plomb &lt;0,1 mg/L et cadmium &lt;0,01 mg/L selon ISO 6486-1) et{" "}
              <strong>ZTS23090909ZRCR1</strong> (conclusion « Pass » sur les échantillons testés). Ces documents
              s&apos;appliquent uniquement aux échantillons soumis et ne constituent pas un certificat global pour tous
              les lots mixtes. Toute inspection avant expédition (SGS, Bureau Veritas, Intertek / VOC) doit être
              demandée avant confirmation de commande.{" "}
              <Link href="/factory/test-reports/">Consulter les rapports PDF (en anglais) →</Link>
            </p>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="faq-fr">
        <h2 id="faq-fr">Questions fréquentes — Importation de vaisselle en gros</h2>
        <div className={styles.faqList}>
          {faqs.map((item) => (
            <article key={item.q} className={styles.faqItem}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="devis" className={styles.quoteSection}>
        <div className={styles.quoteGrid}>
          <div>
            <p className={styles.eyebrow}>DEMANDE DE DEVIS DIRECT USINE / ENTREPÔT</p>
            <h2>Demander les photos du stock actuel et un devis FOB / CIF</h2>
            <p>
              Indiquez votre pays, le port de destination (Dakar, Abidjan, Cotonou, Matadi, Dar es Salaam, Casablanca…),
              les codes produits et les quantités souhaitées.
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                Écrire sur WhatsApp ({company.whatsapp}) ↗
              </a>
            </p>
            <div className={styles.quoteContacts}>
              <p>
                <strong>WhatsApp B2B :</strong>{" "}
                <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer">
                  {company.whatsapp}
                </a>
              </p>
              <p>
                <strong>E-mail export :</strong> <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          </div>
          <InquiryForm locale="fr" initialProduct="Vaisselle professionnelle et lots en gros" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>
              Entrepôt de {company.facilityArea} : {company.address}
            </p>
          </div>
          <nav className={styles.footerLinks} aria-label="Liens de pied de page">
            <Link href="/fr/grossiste-vaisselle-maroc-maghreb/">Maroc &amp; Maghreb (FR)</Link>
            <Link href="/fr/destockage-vaisselle-grossiste/">Déstockage France &amp; UE</Link>
            <Link href="/africa/wholesale-crockery/" lang="en">
              Africa Wholesale Crockery (EN)
            </Link>
            <Link href="/africa/east-africa-kenya-tanzania-crockery/" lang="en">
              East Africa (KE / TZ)
            </Link>
            <Link href="/pt/louca-por-grosso-angola/" lang="pt">
              Angola &amp; Moçambique (PT)
            </Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">
              مصر وشمال أفريقيا
            </Link>
            <Link href="/inquiry-privacy/">Confidentialité</Link>
          </nav>
        </div>
      </footer>

      <a
        href={pageWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.waFloat}
        aria-label="Contacter JOZING sur WhatsApp"
      >
        <b>WA</b>
        <span>WhatsApp B2B</span>
      </a>
    </main>
  );
}
