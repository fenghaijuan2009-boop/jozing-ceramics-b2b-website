import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { productSlug } from "../../product-utils";
import { stockLots } from "../../page";
import { InquiryForm } from "../../inquiry-form";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Vajilla al por mayor de China | Lotes por tonelada | JOZING",
  description: "Compra vajilla al por mayor para reventa o restaurantes. Compara lotes surtidos y porcelana blanca por tonelada. Solicita fotos, lista de empaque y cotización.",
  alternates: { canonical: "/es/vajilla-por-tonelada/", languages: { en: "/stock/hot-sale-by-ton-carton/", es: "/es/vajilla-por-tonelada/" } },
};
const selection = [
  { code: "JZ-A1601694009977", title: "Vajilla blanca para restaurantes", note: "Lote de porcelana blanca con platos, cuencos y fuentes. Solicita el número de piezas por forma y medida." },
  { code: "STOCK · 13", title: "Cerámica de colores surtida", note: "Mezclas de tazas, cuencos y platos para venta mayorista." },
  { code: "STOCK · 14", title: "Vajilla negra", note: "Solicita las fotos y el listado de piezas del lote actual." },
];
export default function TonLanding() {
  return <main lang="es" className={styles.page}>
    <header className={styles.nav}><Link href="/" aria-label="JOZING inicio">JOZING<span> CERAMICS</span></Link><a href="#cotizar">Solicitar cotización ↗</a></header>
    <section className={styles.hero}><div><p className={styles.eyebrow}>CHINA → IMPORTADORES Y MAYORISTAS</p><h1>Vajilla al por mayor<br /><em>por tonelada.</em></h1><p>Importa desde China platos, cuencos y tazas de cerámica para reventa o para equipar restaurantes. Elige un lote surtido o pide platos del mismo tamaño para completar un servicio.</p><a className={styles.button} href="#cotizar">Recibir fotos y cotización →</a><p className={styles.caption}>Compra B2B · Consulta lotes desde 1 tonelada · Sin venta por unidad</p></div><Image src={stockLots.find(p => p.code === selection[0].code)!.image} alt="Lote de vajilla blanca de cerámica JOZING" width={800} height={700} priority /></section>
    <section className={styles.section}><p className={styles.eyebrow}>ELIGE EL TIPO DE LOTE</p><h2>Stock para comprar a granel</h2><div className={styles.grid}>{selection.map(item => { const product = stockLots.find(p => p.code === item.code)!; return <article key={item.code}><Image src={product.image} alt={item.title} width={520} height={440} /><div><h3>{item.title}</h3><p>{item.note}</p><Link href={`/products/${productSlug(product.name)}/`}>Ver ficha y precios (en inglés) →</Link></div></article>; })}</div><p>¿Necesitas platos de un solo modelo? <Link href="/stock/ceramic-plates/">Consulta los diámetros, mínimos y precios por pieza (en inglés) →</Link></p><p className={styles.caption}>Las fotos muestran referencias de catálogo. Confirma fotos actuales, calidad, surtido y cantidades por lote. La disponibilidad cambia.</p></section>
    <section className={styles.process}><div><p className={styles.eyebrow}>ANTES DE IMPORTAR</p><h2>Una cotización clara,<br />lote por lote.</h2></div><ol><li><strong>Cuéntanos qué necesitas.</strong><p>Indica qué piezas necesitas, el tonelaje y el destino. Para Perú, Chile, Venezuela, Argentina, Ecuador o Colombia, incluye el puerto o la ciudad de entrega. Para Bolivia, indica la ciudad final y, si ya lo conoces, el puerto de tránsito.</p></li><li><strong>Revisa el lote disponible.</strong><p>Para comprar platos al por mayor, pide diámetros y cantidades por modelo. Para un surtido, solicita fotos recientes, piezas vendibles por caja, peso neto de cerámica y peso bruto con embalaje.</p></li><li><strong>Confirma el coste de importación.</strong><p>La cotización debe indicar el Incoterm. Flete, seguro, aranceles e impuestos se calculan según el destino; no se incluyen salvo acuerdo expreso.</p></li></ol></section>
    <section id="cotizar" className={styles.quote}><div><p className={styles.eyebrow}>HABLEMOS DE TU PRÓXIMO LOTE</p><h2>Solicita fotos y precio por tonelada.</h2><p>Incluye país, puerto o ciudad de entrega, cantidad y si aceptas un surtido de diseños. Si necesitas reposiciones de un mismo modelo, indícalo en la consulta.</p><p>Exportación y distribución de vajilla cerámica desde China.</p><a href="mailto:sales_b2b@jozing.cn">sales_b2b@jozing.cn</a></div><InquiryForm locale="es" initialProduct="Lotes de vajilla por tonelada" compact /></section>
    <footer className={styles.footer}><span>JOZING · Cerámica al por mayor</span><Link href="/stock/hot-sale-by-ton-carton/">Catálogo completo (inglés)</Link><a href="/inquiry-privacy/">Privacidad</a></footer>
  </main>;
}
