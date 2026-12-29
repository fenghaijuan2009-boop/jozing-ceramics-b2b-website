import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../../../lib/company";
import { getEsProduct } from "../../es/es-components";
import styles from "../../es/es-landing.module.css";
import { InquiryForm } from "../../inquiry-form";

const pagePath = "/fr/grossiste-vaisselle-maroc-maghreb/";
const pageTitle = "Grossiste Vaisselle Maroc & Maghreb | Porcelaine | JOZING";
const pageDescription =
  "Grossiste vaisselle Chine vers Maroc (Casablanca, Tanger Med), Algérie & Tunisie : service de table, assiettes porcelaine dès 0,17 $ et lots à la tonne.";

const pageWhatsApp =
  "https://wa.me/8617825907898?text=Bonjour%20JOZING%2C%20je%20recherche%20un%20grossiste%20vaisselle%20pour%20le%20Maghreb%20(page%20fr%2Fgrossiste-vaisselle-maroc-maghreb).%20Pays%2FPort%20(Casablanca%20%2F%20Tanger%20Med%20%2F%20Alger%20%2F%20Rad%C3%A8s)%20%3A%20___%20%2F%20R%C3%A9f%C3%A9rence%20%3A%20___%20%2F%20Quantit%C3%A9%20%3A%20___";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
    languages: {
      "fr-MA": pagePath,
      "fr-DZ": pagePath,
      "fr-TN": pagePath,
      "fr-SN": "/fr/vaisselle-professionnelle/",
      "fr-FR": "/fr/destockage-vaisselle-grossiste/",
      "ar-EG": "/ar/egypt-porcelain-plates-wholesale/",
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `https://www.jozing.com${pagePath}`,
    locale: "fr_MA",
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

type FrRow = { slug: string; label: string; cells: string[] };

const tonRows: FrRow[] = [
  {
    slug: "factory-direct-white-ceramic-plates-bowls-dishes-mix-packaging",
    label: "Lot déstockage vaisselle blanche assortie (assiettes, bols, plats)",
    cells: ["Mix blanc économique", "258 · 242 · 228 $ US / t", "1–9 · 10–27 · ≥28 tonnes", "Grossistes Derb Omar, El Eulma & discount"],
  },
  {
    slug: "large-white-ceramic-dinnerware-mixed-stock-by-the-ton",
    label: "Grand lot mixte d'assiettes et bols blancs à la tonne",
    cells: ["60–70 pièces / carton", "299 · 284 · 269 $ US / t", "1–14 · 15–27 · ≥28 tonnes", "Importateurs conteneur 20GP / 40HQ"],
  },
  {
    slug: "wholesale-white-hotel-dinnerware-by-the-ton-porcelain-plates-bowls-serving-platters",
    label: "Vaisselle blanche hôtelière en porcelaine à la tonne",
    cells: ["Assiettes, bols & plats CHR", "460 · 450 · 435 $ US / t", "1–27 · 28–99 · ≥100 tonnes", "Hôtels, riads, restaurants (Marrakech / Agadir)"],
  },
  {
    slug: "wholesale-colorful-porcelain-mix-mugs-bowls-plates-by-the-ton",
    label: "Lot céramique colorée (mugs, bols et assiettes) à la tonne",
    cells: ["60–70 pièces / carton", "588 · 559 · 529 $ US / t", "1–4 · 5–27 · ≥28 tonnes", "Bazars, magasins maison & marchés"],
  },
];

const plateSetRows: FrRow[] = [
  {
    slug: "white-fluted-ceramic-ramekins-in-two-sizes",
    label: "Ramequins blancs cannelés en céramique (9 et 10 cm)",
    cells: ["9 cm · 10 cm", "0,10–0,12 $ US / pièce", "≥200 pièces", "Pâtisseries, cafés & grossistes CHR"],
  },
  {
    slug: "white-ceramic-divided-and-plain-lunch-plates",
    label: "Assiettes blanches plates et compartimentées (16,5 / 20 cm)",
    cells: ["16,5 cm · 20 cm", "0,17–0,23 $ US / pièce", "≥200 pièces", "Magasins prix bas & collectivités"],
  },
  {
    slug: "wholesale-white-ribbed-porcelain-plates-and-bowls-for-hotels",
    label: "Assiettes et bols blancs striés en porcelaine hôtelière",
    cells: ["20,6 cm · 25,9 cm", "0,22 · 0,42 $ US / pièce", "≥200 pièces", "Vaisselle professionnelle hôtels & cafés"],
  },
  {
    slug: "9-3inch-glossy-white-ceramic-dinner-plates",
    label: "Assiette plate blanche brillante 23,5 cm",
    cells: ["23,5 cm rond", "0,38 · 0,36 · 0,34 $ US / pièce", "200–999 · 1 000–4 999 · ≥5 000", "Format standard gros volume"],
  },
  {
    slug: "wholesale-10-6-inch-porcelain-dinner-plates-in-five-designs-for-hotels-restaurants",
    label: "Grandes assiettes porcelaine 26,9 cm (5 modèles)",
    cells: ["26,9 cm", "0,51 $ US / pièce", "≥200 pièces", "Traiteurs, mariages & hôtellerie"],
  },
  {
    slug: "4-piece-nordic-blue-porcelain-dinnerware-set",
    label: "Service de table en porcelaine bleu nordique 4 pièces",
    cells: ["Service de table 4 pcs", "2,32 $ US / ensemble", "≥200 ensembles", "Boutiques déco & magasins maison"],
  },
];

const cupTeaRows: FrRow[] = [
  {
    slug: "assorted-12oz-ceramic-coffee-mugs-by-the-carton",
    label: "Mugs café 12 oz assortis vendus par carton de 60 pièces",
    cells: ["350–400 ml", "16,10 · 14,60 · 13,40 · 12,70 $ / carton", "6–39 · 40–99 · 100–999 · ≥1 000 cartons", "60 mugs / carton"],
  },
  {
    slug: "dinnerware-supplier-stock-lot-coffee-cup-set",
    label: "Tasse à café blanche 220 ml avec soucoupe",
    cells: ["220 ml tasse + soucoupe", "0,45 · 0,40 · 0,35 $ US / set", "200–999 · 1 000–4 999 · ≥5 000 sets", "Cafés, salons de thé & hôtels"],
  },
  {
    slug: "90ml-capacity-porcelain-espresso-cup-and-saucer-set-sell-by-ton",
    label: "Tasses expresso porcelaine blanche 90 ml à la tonne",
    cells: ["90 ml porcelaine", "808,80 · 779,40 · 735,30 $ US / t", "1–27 · 28–99 · ≥100 tonnes", "Torréfacteurs & grossistes CHR"],
  },
  {
    slug: "wholesale-white-porcelain-tea-set-with-900ml-teapot-six-cups-and-tray",
    label: "Service à thé porcelaine blanche (théière 900 ml + 6 tasses)",
    cells: ["Théière + 6 tasses + plateau", "2,99 · 2,84 · 2,54 $ US / set", "48–103 · 104–299 · ≥300 sets", "Boutiques cadeaux & arts de la table"],
  },
  {
    slug: "450ml-black-zodiac-ceramic-mug-with-gold-constellation-gift-box",
    label: "Mug noir zodiaque 450 ml avec coffret cadeau",
    cells: ["450 ml en coffret", "0,52 · 0,51 · 0,49 $ US / pièce", "200–499 · 500–999 · ≥1 000 pièces", "Cadeaux, Ramadan & fêtes"],
  },
];

const faqs = [
  {
    q: "Comment importer de la vaisselle en gros depuis la Chine vers Casablanca ou Tanger Med ?",
    a: "Sélectionnez vos références (assiettes en porcelaine dès 200 pièces, cartons de 60 mugs dès 6 cartons ou lots à la tonne dès 1 tonne), validez nos photos datées du stock et la liste de colisage (cartons, poids brut et volume CBM), puis choisissez FOB Chine (via votre transitaire) ou CIF Casablanca / Tanger Med.",
  },
  {
    q: "Quels contrôles de conformité prévoir pour l'importation de vaisselle au Maroc, en Algérie ou en Tunisie ?",
    a: "JOZING fournit la facture commerciale, la liste de colisage détaillée (positions SH 6911.10 pour la porcelaine et 6912.00 pour la céramique) et nos deux rapports d'analyse de 2023 sur échantillons (SGS CANHG2307611901 et ZTS23090909ZRCR1). Ces rapports ne couvrent que les échantillons testés ; si votre douane ou organisme de contrôle (CoC Maroc / contrôle sanitaire / inspection avant embarquement en Algérie ou Tunisie) exige un certificat par expédition, confirmez-le avant validation de la commande.",
  },
  {
    q: "Quelle différence entre acheter un service de table en porcelaine à la pièce et un lot à la tonne ?",
    a: "Les articles à la pièce (assiettes blanches dès 0,17–0,51 $ US ou services 4 pièces à 2,32 $ US) garantissent des dimensions et formes uniformes pour les hôtels, riads, restaurants et magasins de décoration. Les lots à la tonne (258 $ US/t pour 1–9 t jusqu'à 228 $ US/t dès 28 t sur le lot blanc STOCK · 15) abaissent fortement le coût unitaire pour les grossistes de Derb Omar, El Eulma et les bazars discount.",
  },
  {
    q: "Livrez-vous aussi les importateurs en Algérie (Alger, Oran, El Eulma) et en Tunisie (Radès, Sfax) ?",
    a: "Oui. Nous préparons des cotations FOB Chine ou CIF vers les ports d'Alger, Oran, Béjaïa et Radès (Tunis), en conteneur mixte 20GP/40HQ ou livraison vers votre groupeur en Chine. Confirmez toujours les modalités bancaires et documentaires locales avec votre transitaire avant l'expédition.",
  },
  {
    q: "Peut-on panacher assiettes porcelaine, services à thé et cartons de 60 mugs dans un seul conteneur ?",
    a: "Oui. Notre entrepôt de 6 000 m² à Chaozhou consolide plusieurs références en stock dans un même conteneur 20GP ou 40HQ, en plaçant les cartons lourds d'assiettes en partie basse et les cartons de mugs ou coffrets en partie supérieure.",
  },
  {
    q: "Quelle page consulter si mon entreprise est basée en Afrique de l'Ouest ou Centrale (Dakar, Abidjan, RDC) ?",
    a: "Consultez notre page dédiée Afrique de l'Ouest et Centrale (/fr/vaisselle-professionnelle/) couvrant Dakar, Abidjan, Cotonou, Douala et Matadi/Lubumbashi, ou notre page arabe dédiée à l'Égypte et à l'Afrique du Nord (/ar/egypt-porcelain-plates-wholesale/).",
  },
];

function rowWa(code: string) {
  const msg = `Bonjour JOZING, merci de me coter la référence ${code} pour le Maroc / Maghreb (page jozing.com${pagePath}). Pays/Port (Casablanca / Tanger Med / Alger / Radès) : ___ / Quantité : ___`;
  return `https://wa.me/8617825907898?text=${encodeURIComponent(msg)}`;
}

function Table({ headers, rows, label }: { headers: string[]; rows: FrRow[]; label: string }) {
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
            const p = getEsProduct(row.slug);
            return (
              <tr key={`${row.slug}-${idx}`}>
                <td>
                  <div className={styles.productCell}>
                    <Image src={p.image} alt={row.label} width={52} height={52} className={styles.productThumb} loading="lazy" />
                    <div className={styles.productMeta}>
                      <Link href={`/products/${row.slug}/`}>{row.label}</Link>
                      <small>Réf. : {p.code}</small>
                    </div>
                  </div>
                </td>
                {row.cells.map((cell, ci) => (
                  <td key={ci}>{cell}</td>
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

export default function MaghrebMoroccoWholesaleTablewarePage() {
  const hero = getEsProduct("9-3inch-glossy-white-ceramic-dinner-plates");
  const allSlugs = Array.from(new Set([...tonRows, ...plateSetRows, ...cupTeaRows].map((r) => r.slug)));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "JOZING", item: "https://www.jozing.com/" },
        { "@type": "ListItem", position: 2, name: "Vaisselle en gros Afrique", item: "https://www.jozing.com/fr/vaisselle-professionnelle/" },
        { "@type": "ListItem", position: 3, name: "Grossiste Vaisselle Maroc & Maghreb", item: `https://www.jozing.com${pagePath}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Grossiste vaisselle, service de table et assiettes porcelaine — Maroc & Maghreb",
      inLanguage: "fr",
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
    <main lang="fr" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Entrepôt 6 000 m² Chaozhou (Chine) → Casablanca · Tanger Med · Marrakech · Alger · Oran · Tunis</span>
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
          <Link href="/" className={styles.brand} aria-label="JOZING Ceramics accueil">
            JOZING
            <span>CERAMICS · MAGHREB B2B</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Hubs Afrique et Maghreb">
            <Link href={pagePath} aria-current="page">
              Maroc &amp; Maghreb
            </Link>
            <Link href="/fr/vaisselle-professionnelle/">Afrique de l&apos;Ouest &amp; Centrale</Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">
              مصر وشمال أفريقيا (AR)
            </Link>
            <Link href="/africa/wholesale-crockery/" lang="en">
              Africa Hub (EN)
            </Link>
            <Link href="/fr/destockage-vaisselle-grossiste/">France &amp; UE</Link>
          </nav>
          <a href="#devis" className={styles.navCta}>
            Devis Casablanca / Tanger ↗
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>DIRECT USINE CHINE → MAROC · ALGÉRIE · TUNISIE · GROSSISTES &amp; CHR</p>
          <h1>Grossiste vaisselle depuis la Chine pour le Maroc &amp; le Maghreb : assiettes porcelaine, services de table et lots à la tonne</h1>
          <p className={styles.badges}>Lots à 228 $ US/tonne dès 28 t · Assiettes dès 0,17 $ US · Cartons de 60 mugs dès 12,70 $ (≥1 000 ctns)</p>
          <p>
            Vous cherchez un <strong>grossiste vaisselle pour Casablanca</strong> (Derb Omar),{" "}
            <strong>Marrakech</strong>, <strong>Tanger</strong>, <strong>Alger / El Eulma</strong> ou{" "}
            <strong>Tunis</strong> sans intermédiaire ? JOZING Ceramics ({company.legalName}, expérience céramique
            depuis 2003) expédie directement depuis son entrepôt de 6 000 m² à Chaozhou vos{" "}
            <strong>assiettes en porcelaine</strong>, <strong>services de table</strong>, tasses, théières et lots de
            déstockage à la tonne.
          </p>
          <div className={styles.heroActions}>
            <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
              Photos de stock sur WhatsApp ↗
            </a>
            <a href="#devis" className={styles.secondaryButton}>
              Demander un devis FOB / CIF →
            </a>
            <a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf" className={styles.textLink}>
              Catalogue 2026 (PDF)
            </a>
          </div>
          <p className={styles.heroCaption}>
            Vente strictement B2B en gros (à partir de 200 pièces, 6 cartons ou 1 tonne). Idéal pour importateurs,
            centrales discount, grossistes arts de la table et équipements hôteliers (CHR).
          </p>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src={hero.image}
            alt="Assiettes blanches en porcelaine en gros depuis la Chine pour grossistes au Maroc et au Maghreb"
            width={760}
            height={700}
            priority
          />
          <p className={styles.heroCaption}>
            Référence {hero.code} : assiette plate blanche brillante 23,5 cm dès 0,34–0,38 $ US/pièce (MOQ 200 pièces).
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>1. Lots de vaisselle à la tonne (pour grossistes conteneur et bazars)</h2>
        <p>
          Solution privilégiée par les importateurs approvisionnant les marchés de gros de Casablanca, Marrakech,
          Fès, El Eulma et Sfax pour réduire le prix de revient unitaire par assiette ou bol en conteneur 20GP/40HQ.
        </p>
        <p className={styles.disclaimer}>
          Prix catalogue de référence en USD départ Chine ; Incoterm (FOB ou CIF Casablanca / Tanger Med / Alger /
          Radès), base poids net/brut et disponibilité du lot confirmés sur devis écrit.
        </p>
        <Table
          label="Lots de vaisselle à la tonne pour le Maghreb"
          headers={["Lot (Référence)", "Assortiment / Colisage", "Prix publié (USD / tonne)", "Paliers", "Canal cible"]}
          rows={tonRows}
        />

        <h2>2. Assiettes en porcelaine &amp; services de table en gros (USD)</h2>
        <p>
          Pour les distributeurs de <strong>service de table au Maroc</strong>, hôtels, riads, restaurants et boutiques
          maison cherchant des diamètres réguliers prêts à charger.
        </p>
        <Table
          label="Assiettes en porcelaine et services de table en gros"
          headers={["Modèle (Référence)", "Format / Diamètre", "Prix publié (USD)", "MOQ / Paliers", "Usage B2B"]}
          rows={plateSetRows}
        />

        <h2>3. Tasses café, services à thé porcelaine et mugs par carton</h2>
        <Table
          label="Tasses, services à thé et mugs en gros pour le Maghreb"
          headers={["Modèle (Référence)", "Contenance", "Prix publié (USD)", "MOQ / Paliers", "Colisage / Canal"]}
          rows={cupTeaRows}
        />
      </section>

      <div className={styles.sectionAlt}>
        <section className={styles.section}>
          <h2>Ports du Maghreb, marchés de gros et contrôles douaniers</h2>
          <div className={styles.tableWrap} role="region" aria-label="Ports du Maghreb et points de contrôle" tabIndex={0}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Pays</th>
                  <th scope="col">Ports principaux</th>
                  <th scope="col">Pôles de gros &amp; points douaniers à anticiper</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Maroc</strong></td>
                  <td>Port de Casablanca · Tanger Med · Agadir</td>
                  <td>Derb Omar (Casablanca), Marrakech &amp; Tanger ; confirmez les exigences de contrôle de conformité (CoC / normes contact alimentaire) et codes SH 6911.10 / 6912.00 avec votre transitaire avant chargement.</td>
                </tr>
                <tr>
                  <td><strong>Algérie</strong></td>
                  <td>Port d&apos;Alger · Port d&apos;Oran · Béjaïa</td>
                  <td>Grossistes d&apos;El Eulma, Alger &amp; Oran ; vérifiez les règles bancaires locales, domiciliation et certificats d&apos;inspection avant embarquement avec votre commissionnaire en douane.</td>
                </tr>
                <tr>
                  <td><strong>Tunisie</strong></td>
                  <td>Port de Radès (Tunis) · Port de Sfax</td>
                  <td>Distribution gros, hôtellerie côtière et magasins maison ; facture commerciale, liste de colisage (poids net/brut, CBM) et contrôle technique préalable si requis.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.labBox}>
            <h3>Rapports de laboratoire 2023 (contact alimentaire) &amp; inspection avant expédition</h3>
            <p>
              JOZING publie deux rapports d&apos;essais de 2023 : <strong>SGS CANHG2307611901</strong> (assiette creuse
              porcelaine ; plomb &lt;0,1 mg/L et cadmium &lt;0,01 mg/L, ISO 6486-1) et <strong>ZTS23090909ZRCR1</strong>{" "}
              (directive UE 84/500/EEC, résultat « Pass » sur les échantillons soumis). Ces documents portent uniquement
              sur les échantillons 2023 testés et ne constituent pas un certificat universel pour tout lot mixte ;
              demandez une inspection tierce ou un test sur lot si exigé au dédouanement.{" "}
              <Link href="/factory/test-reports/">Voir les rapports PDF originaux →</Link>
            </p>
          </div>
        </section>
      </div>

      <section className={styles.section} aria-labelledby="maghreb-faq">
        <h2 id="maghreb-faq">Questions fréquentes — Importation vaisselle au Maroc et au Maghreb</h2>
        <div className={styles.faqList}>
          {faqs.map((f) => (
            <article key={f.q} className={styles.faqItem}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="devis" className={styles.quoteSection}>
        <div className={styles.quoteGrid}>
          <div>
            <p className={styles.eyebrow}>DEVIS DIRECT CHAOZHOU → MAROC · ALGÉRIE · TUNISIE</p>
            <h2>Recevez nos photos du stock actuel et le colisage FOB / CIF</h2>
            <p>
              Indiquez votre pays, votre port d&apos;arrivée (Casablanca, Tanger Med, Alger, Oran ou Radès), les
              références souhaitées et le tonnage ou nombre de cartons.
            </p>
            <p style={{ margin: "18px 0" }}>
              <a href={pageWhatsApp} target="_blank" rel="noopener noreferrer" className={styles.waButton}>
                Écrire sur WhatsApp ({company.whatsapp}) ↗
              </a>
            </p>
          </div>
          <InquiryForm locale="fr" initialProduct="Grossiste vaisselle Maroc & Maghreb (porcelaine / tonne)" compact />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>JOZING Ceramics ({company.legalName})</strong>
            <p style={{ margin: "6px 0 0", opacity: 0.85, fontSize: "12px" }}>{company.address}</p>
          </div>
          <nav className={styles.footerLinks} aria-label="Liens de pied de page">
            <Link href="/fr/vaisselle-professionnelle/">Afrique de l&apos;Ouest &amp; Centrale (FR)</Link>
            <Link href="/fr/destockage-vaisselle-grossiste/">Déstockage France &amp; UE</Link>
            <Link href="/ar/egypt-porcelain-plates-wholesale/" lang="ar" dir="rtl">
              مصر وشمال أفريقيا (AR)
            </Link>
            <Link href="/africa/wholesale-crockery/" lang="en">
              Africa Wholesale Hub (EN)
            </Link>
            <Link href="/stock/" lang="en">
              Catalogue complet (EN)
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
        <span>Devis WhatsApp</span>
      </a>
    </main>
  );
}
