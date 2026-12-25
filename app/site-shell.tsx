import { company, companySameAs } from "../lib/company";
import Link from "next/link";
import { FactoryMenu } from "./factory-menu";
import { HeaderTools } from "./header-tools";
import { PrimaryNavigation } from "./primary-navigation";
import { StockMenu } from "./stock-menu";
export function SiteHeader() {
  return <><div className="topbar"><span>China · Bulk Ceramic Tableware Supply</span><span>Ready stock · OEM / ODM · FOB · CIF · FCL · Mixed Container · Global shipping</span><div className="topbar-contacts"><a href="mailto:sales_b2b@jozing.cn">{company.email}</a><a href="https://wa.me/8617825907898" target="_blank" rel="noreferrer">WhatsApp: {company.whatsapp}</a></div><HeaderTools /></div><header className="nav shell"><Link className="brand-logo" href="/" aria-label="JOZING home"><img src="/jozing-icon-192.png" alt="JOZING" width="192" height="192" /></Link><PrimaryNavigation><Link href="/">Home</Link><StockMenu /><Link href="/oem-odm/">OEM/ODM</Link><FactoryMenu /><Link href="/stock/catalog/">Product Catalog</Link><Link href="/blog/">Blog</Link><Link href="/about/">About Us</Link><Link href="/faq/">FAQ</Link></PrimaryNavigation><Link className="nav-cta" href="/contact/">Get a quote <span>→</span></Link></header></>;
}

const socialChannels = [
  { label: "Alibaba", url: companySameAs[0] },
  { label: "LinkedIn", url: companySameAs[1] },
  { label: "YouTube", url: companySameAs[2] },
  { label: "Facebook", url: companySameAs[3] },
  { label: "Instagram", url: companySameAs[4] },
];

export function SiteFooter() {
  return <><footer><div className="shell footer-grid"><Link className="brand-logo footer-logo" href="/" aria-label="JOZING home"><img src="/jozing-icon-192.png" alt="JOZING" width="192" height="192" /></Link><p>Flexible ceramic tableware supply<br/>for global B2B buyers.</p><div><Link href="/stock/">All Ready Stock</Link><Link href="/guides/">Download Catalog (PDF)</Link><Link href="/oem-odm/">OEM/ODM</Link><Link href="/stock/catalog/">Product Catalog</Link><Link href="/knowledge-base/">Knowledge Base</Link><Link href="/blog/">Blog</Link><Link href="/about/">About Us</Link><Link href="/supplier-profile/">Supplier Facts</Link><Link href="/factory/test-reports/">Test Reports</Link><Link href="/factory/culture/">Our Culture</Link><Link href="/faq/">FAQ</Link><a href="mailto:sales_b2b@jozing.cn">Email</a><Link href="/contact/">Contact</Link><Link href="/inquiry-privacy/">Privacy &amp; cookies</Link><Link href="/order-information/">Wholesale order terms</Link><Link href="/order-information/#shipping">Shipping</Link><Link href="/order-information/#breakage">Breakage claims</Link><Link href="/es/vajilla-por-mayor/" lang="es">Español (Latinoamérica)</Link><Link href="/na/wholesale-closeout-dinnerware-us-canada/">US &amp; Canada Closeouts</Link><Link href="/es/vajillas-mayoreo-mexico/" lang="es">México (Mayoreo)</Link><Link href="/eu/wholesale-clearance-crockery-uk/">UK &amp; Europe Clearance Crockery</Link><Link href="/de/geschirr-restposten-grosshandel/" lang="de">Deutsch (Restposten)</Link><Link href="/fr/destockage-vaisselle-grossiste/" lang="fr">Français (Déstockage UE)</Link><Link href="/mena/wholesale-crockery-dubai/">Middle East &amp; Dubai Wholesale</Link><Link href="/ar/restaurant-tableware/" lang="ar" dir="rtl">العربية (أطباق بالجملة)</Link><Link href="/ar/import-ceramic-china-wholesale/" lang="ar" dir="rtl">استيراد سيراميك من الصين</Link><Link href="/africa/wholesale-crockery/">Africa Wholesale Crockery</Link><Link href="/sea/wholesale-ceramic-tableware/">Southeast Asia Wholesale</Link><Link href="/vi/bat-dia-nha-hang-gia-si/" lang="vi">Tiếng Việt (Bát đĩa giá sỉ)</Link><Link href="/id/grosir-piring-keramik-hotel/" lang="id">Bahasa Indonesia (Grosir Piring)</Link><Link href="/th/ceramic-tableware-wholesale/" lang="th">ภาษาไทย (จานชามราคาส่ง)</Link><Link href="/fr/vaisselle-professionnelle/" lang="fr">Français (Vaisselle en gros)</Link><Link href="/pt/louca-por-grosso-angola/" lang="pt">Português (Angola)</Link>{socialChannels.map(({ label, url }) => <a key={label} href={url} target="_blank" rel="me noopener noreferrer">{label}</a>)}<a href="/llms.txt">LLMs Reference</a></div></div><div className="shell copyright"><span>© 2026 JOZING Ceramics. All rights reserved.</span><span>{company.address}</span></div></footer><a className="whatsapp-float" href="https://wa.me/8617825907898?text=Hello%20JOZING%2C%20I%20am%20looking%20for%20ceramic%20tableware." target="_blank" rel="noreferrer" aria-label="Contact JOZING on WhatsApp"><b>WA</b><span>WhatsApp</span></a></>;
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return <section className="page-hero"><div className="shell"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{intro}</p></div></section>;
}
