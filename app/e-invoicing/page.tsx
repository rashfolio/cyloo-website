import { Framework } from "@/components/trust/sections";
import { Plus } from "lucide-react";
import Link from "next/link";
import { origin, pageMetadata, StructuredData } from "@/lib/seo";
import {
  Flagship,
  Education,
  Questions,
  NetworkFlow,
  Benefits,
} from "@/components/invoicing/sections";
import { Schedule, Showcase, Readiness } from "@/components/invoicing/tools";
import { ContactForm } from "../contact/form";
import s from "@/components/invoicing/invoice.module.css";
const title = "UAE E-Invoicing Software | Cyloo";
export const metadata = {
  ...pageMetadata(
    title,
    "Prepare your business for UAE E-Invoicing with Cyloo. Explore electronic invoicing, accredited ASP connectivity, accounting and connected business operations.",
    "/e-invoicing",
  ),
  title: { absolute: title },
};
export default function Invoicing() {
  return (
    <>
      <StructuredData
        value={{
          "@type": "SoftwareApplication",
          name: "Cyloo E-Invoicing",
          applicationCategory: "BusinessApplication",
          url: new URL("/e-invoicing", origin).href,
          description:
            "Invoice preparation, finance review and document tracking.",
        }}
      />
      <StructuredData
        value={{
          "@type": "BreadcrumbList",
          itemListElement: ["Cyloo", "UAE E-Invoicing"].map((name, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: new URL(i ? "/e-invoicing" : "/", origin).href,
          })),
        }}
      />
      <Flagship guide />
      <Framework guide />
      <Schedule>
        <Education guide />
      </Schedule>
      <NetworkFlow />
      <section className={"wrap section " + s.split}>
        <div>
          <span className="eyebrow">Cyloo E-Invoicing</span>
          <h2>Keep the review trail in sight.</h2>
        </div>
        <div>
          <h3>Finance and document tracking</h3>
          <p>
            Organise invoices for review and follow their progress across
            finance tasks. Agree with your provider how to reconcile delivery
            and reporting messages.
          </p>
          <p>
            For a connected <Link href="/products/erp">ERP</Link> or{" "}
            <Link href="/products/crm">CRM</Link> rollout, bring a quotation, a
            stock movement and the matching invoice. Ask which approvals,
            vouchers, sales registers and ageing reports your package covers.
          </p>
          <Link className="more" href="/products/e-invoicing">
            Explore the product overview →
          </Link>
        </div>
      </section>
      <Showcase />
      <section className="soft">
        <div className={"wrap section " + s.split}>
          <div>
            <span className="eyebrow">Integration planning</span>
            <h2>What should your ERP share?</h2>
            <p>
              Use these prompts to scope your demo. Confirm module coverage,
              data access and automation with our team before choosing a
              package.
            </p>
          </div>
          <div className={s.faq}>
            {[
              [
                "Sales and purchases",
                "Compare a quotation, order, delivery note and final invoice. Which references need to carry across? How do you handle supplier invoices and returns?",
              ],
              [
                "Inventory and master data",
                "Check item codes, units, price lists and stock locations. Identify who maintains customer, supplier and currency records across branches.",
              ],
              [
                "Accounts and vouchers",
                "Trace a receipt or payment to the open invoice. Review receivables, payables, bank entries, adjustments and voucher approvals.",
              ],
              [
                "Reporting and reconciliation",
                "Bring examples of your sales and purchase registers, day closing, post-dated cheques, monthly statements and customer ageing. Decide how to match totals and flag exceptions.",
              ],
            ].map(([topic, description]) => (
              <details key={topic}>
                <summary>
                  {topic}
                  <Plus size={18} />
                </summary>
                <p>{description}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Benefits />
      <Readiness />
      <Questions guide />
      <section id="demo" className="soft">
        <div className={"wrap section " + s.split}>
          <div>
            <span className="eyebrow">UAE E-Invoicing</span>
            <h2>Book a demo</h2>
            <p>
              Request a walkthrough for your team. Tell us which invoicing tasks
              you want to explore. We’ll agree a time with you.
            </p>
            <Link className="more" href="/contact">
              Talk to our team →
            </Link>
          </div>
          <ContactForm
            demo
            enabled={Boolean(
              process.env.RESEND_API_KEY && process.env.CYLOO_CONTACT_FROM,
            )}
          />
        </div>
      </section>
    </>
  );
}
