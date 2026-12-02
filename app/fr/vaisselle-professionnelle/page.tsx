import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { stockLots } from "../../page";
import { productSlug } from "../../product-utils";
import { InquiryForm } from "../../inquiry-form";
import styles from "../../es/vajilla-por-tonelada/page.module.css";

const path = "/fr/vaisselle-professionnelle/";
const englishPath = "/stock/dinner-set-tableware/";
export const metadata: Metadata = {
  title: "Vaisselle professionnelle en gros | Porcelaine et lots | JOZING",
  description: "Vaisselle pour restaurants, hôtels et distributeurs. Comparez les assiettes à la pièce, les tasses avec soucoupe et les lots de porcelaine blanche à la tonne.",
  alternates: { canonical: path, languages: { en: englishPath, fr: path, ar: "/ar/restaurant-tableware/" } },
};

const examples = [
  { code: "JZ-A11000036994605", title: "Assiette plate blanche", detail: "Modèle rond empilable de 9,3 pouces, soit 23,5 cm. Précisez le nombre d’assiettes identiques souhaité et demandez le conditionnement par carton." },
  { code: "STOCK · 12", title: "Tasse de 220 ml avec soucoupe", detail: "Ensemble blanc en relief. Comptez une tasse et une soucoupe par service et indiquez le nombre d’ensembles ou de cartons souhaité." },
  { code: "JZ-A1601694009977", title: "Lot de porcelaine blanche à la tonne", detail: "Assiettes, bols et plats de service assortis. Avant de comparer le coût par pièce, demandez la répartition par forme, le poids net et le nombre de pièces utilisables." },
];

export default function ProfessionalTableware() {
  const range = examples.flatMap(example => {
    const product = stockLots.find(item => item.code === example.code);
    return product ? [{ ...example, product }] : [];
  });
  return <main lang="fr" className={styles.page}>
    <header className={styles.nav}><Link href="/" aria-label="JOZING, accueil en anglais">JOZING<span>CERAMICS</span></Link><a href="#devis">Demander un devis</a></header>
    <section className={styles.section}>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 4.25rem)", lineHeight: 1.12 }}>Vaisselle professionnelle en gros</h1>
      <p>Vous achetez pour un restaurant, un hôtel ou un réseau de distribution ? Comparez trois offres de vaisselle en céramique en stock en Chine. Les assiettes se commandent à la pièce, les tasses avec leur soucoupe par ensemble et les lots assortis à la tonne.</p>
      <p><a href="/JOZING-Stock-Ceramic-Catalog-2026.pdf">Télécharger le catalogue de vaisselle (PDF en anglais) →</a></p>
      <div className={styles.grid}>{range.map(({ code, product, title, detail }) =>
        <article key={code}><Image src={product.image} alt={title} width={520} height={440} /><div>
          <h2 style={{ fontSize: "1.4rem" }}>{title}</h2><p>{detail}</p>
          <p>Référence {code} · Minimum : {product.stock.replace("pieces", "pièces").replace("sets", "ensembles").replace(/\bton\b/, "tonne")}</p>
          <Link href={`/products/${productSlug(product.name)}/`}>Voir les tarifs par quantité (en anglais) →</Link>
        </div></article>)}</div>
    </section>
    <section className={styles.process}><h2>Un service assorti ou un lot de déstockage ?</h2><div>
      <p>Pour équiper des tables à l’identique, indiquez les diamètres, les quantités par référence et vos besoins de réassort. La disponibilité d’un modèle se vérifie pour chaque commande.</p>
      <p>Pour la revente en lots mixtes, précisez les formes et décors acceptés. Demandez des photos du lot disponible, les dimensions des cartons et leur poids brut pour chiffrer le transport jusqu’à votre destination.</p>
    </div></section>
    <section id="devis" className={styles.quote}>
      <div>
        <h2>Demander un devis de vaisselle</h2>
        <p>Vous êtes grossiste en vaisselle et vous achetez pour la revente ? Précisez les références, les quantités par modèle et le nombre de pièces souhaité par carton. Pour un lot vendu à la tonne, indiquez le poids recherché et les formes que vous acceptez.</p>
        <p>Pour une livraison au Maroc, indiquez le port de destination, par exemple Casablanca ou Tanger Med, ainsi que la ville de livraison finale si nécessaire. Précisez si vous souhaitez un prix départ ou une offre incluant le fret.</p>
      </div>
      <InquiryForm locale="fr" initialProduct="Vaisselle professionnelle en gros" compact />
    </section>
    <footer className={styles.footer}><span>JOZING Ceramics</span><Link href={englishPath} lang="en">Wholesale dinnerware in English</Link><Link href="/ar/restaurant-tableware/" lang="ar" dir="rtl">أواني مائدة للمطاعم بالجملة</Link></footer>
  </main>;
}
