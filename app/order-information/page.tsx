import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../site-shell";

export const metadata: Metadata = {
  title: "Wholesale Order Terms, Shipping & Damage Claims | JOZING",
  description: "What to confirm when ordering ceramic tableware, comparing FOB and CIF quotes, arranging payment or reporting breakage.",
  alternates: { canonical: "/order-information/" },
};

export default function OrderInformation() {
  return <main><SiteHeader />
    <article className="guide-article shell">
      <h1>Wholesale order terms</h1>
      <p className="guide-deck">Use your product codes, quantities and destination port to get written terms for your shipment.</p>
      <section id="payment"><h2>Prices and payment</h2>
        <p>Check the selling unit on each listing. A price per piece, carton or ton applies to a different quantity. Ask us to confirm availability, assortment, currency, price tier and packing in writing before placing your order.</p>
        <p>If you need payment by bank transfer (T/T) or letter of credit (L/C), include that requirement in your inquiry. Confirm the available method, deposit, balance and any bank charges in the written quotation before arranging payment.</p>
      </section>
      <section id="shipping"><h2>Shipping and delivery</h2>
        <p>For an FOB quote, request the named port of loading. For a CIF quote, give the destination port and ask for the freight and insurance details. Compare quotes for the same port, quantity and packing configuration.</p>
        <p>Ask for the carton count, gross weight, volume, preparation time and estimated sailing date. Confirm which destination charges and import costs your quote covers.</p>
      </section>
      <section id="breakage"><h2>Breakage and shortages</h2>
        <p>Before shipment, agree on inspection criteria, protective packing, the reporting period and the claim procedure for your order. At delivery, check the cartons and record any visible damage on the delivery receipt.</p>
        <p>If pieces are broken or missing, keep the cartons and packing materials. Email <a href="mailto:sales_b2b@jozing.com">sales_b2b@jozing.com</a> with your order reference, affected product codes, quantities and photos of the cartons and contents. The sales team can review the shipment against the agreed terms.</p>
      </section>
      <section><h2>Documents for your buying team</h2>
        <p><Link href="/factory/test-reports/">Review the food-contact test reports</Link> and check whether the tested samples match your selected items. You can also <Link href="/supplier-profile/">check the supplier profile</Link> or <Link href="/contact/">request a quotation</Link>.</p>
      </section>
    </article><SiteFooter /></main>;
}
