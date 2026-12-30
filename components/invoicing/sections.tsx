import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Hero } from "@/components/catalog";
import {
  category,
  phases,
  dateLabel,
  sources,
} from "@/lib/uae-e-invoicing-regulations";
import { InvoicePreview } from "./tools";
import s from "./invoice.module.css";

export function Flagship({ guide = false }: { guide?: boolean }) {
  return (
    <div className={s.flagship}>
      {!guide && (
        <a
          className={s.strip}
          href="#implementation-timeline"
          id="regulatory-announcement"
        >
          UAE E-Invoicing{" "}
          <span>
            View implementation timeline <ArrowRight size={15} />
          </span>
        </a>
      )}
      <Hero
        label={guide ? "Cyloo E-Invoicing" : "Built for UAE businesses"}
        title={
          guide ? (
            <>
              <span>UAE E-Invoicing.</span> <em>From data to delivery.</em>
            </>
          ) : (
            <>
              <span>UAE E-Invoicing.</span> <em>Ready for what&apos;s next.</em>
            </>
          )
        }
        description={
          guide
            ? "See what changes for your finance team, which dates apply and how to prepare your systems."
            : "Prepare for UAE E-Invoicing with Cyloo. Connect invoices, finance and business operations through one intelligent platform."
        }
        showcase={
          <>
            <InvoicePreview />
            <p className={s.trust}>
              Built for UAE businesses. Connected through accredited service
              provider infrastructure.
            </p>
          </>
        }
      >
        <Button asChild>
          <Link href={guide ? "#demo" : "/e-invoicing#demo"}>
            Book a demo <ArrowUpRight size={16} />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={guide ? "#readiness-assessment" : "/e-invoicing"}>
            {guide ? "Check your readiness" : "Explore E-Invoicing"}
          </Link>
        </Button>
      </Hero>
    </div>
  );
}
export function Education({ guide = false }: { guide?: boolean }) {
  return (
    <section id="why-e-invoicing" className="soft">
      <div className={"wrap section " + s.split}>
        <div>
          <span className="eyebrow">Structured exchange</span>
          <h2>
            {guide
              ? "What changes for your business?"
              : "A new era for business in the UAE."}
          </h2>
          <p>
            With structured electronic invoices, the buyer’s software can read
            the same amounts, dates and identifiers the seller records. This
            reduces rekeying and gives tax authorities more consistent reporting
            data.
          </p>
          {guide ? (
            <p>
              Review business and government sales separately from consumer
              transactions. Check{" "}
              <a href={sources.scope}>Article 4 exclusions</a> before mapping
              your invoices, including temporary rules for members of the same
              Tax Group.
            </p>
          ) : (
            <Link className="more" href="/e-invoicing">
              Understand UAE E-Invoicing <ArrowRight />
            </Link>
          )}
        </div>
        <div className={s.compare} data-reveal>
          <div>
            <small>PDF by email</small>
            <h3>A document to read</h3>
            <p>
              A person can read the total. A PDF alone does not meet UAE
              structured exchange requirements.
            </p>
          </div>
          <div>
            <small>Structured invoice</small>
            <h3>Data systems can use</h3>
            <code>
              &lt;PayableAmount currencyID=&quot;AED&quot;&gt;
              <br />
              　1050.00
              <br />
              &lt;/PayableAmount&gt;
            </code>
            <small>Illustrative field • XML excerpt</small>
          </div>
        </div>
      </div>
    </section>
  );
}
export function NetworkFlow() {
  return (
    <section id="invoice-data-flow" className={s.navy}>
      <div className={"wrap section " + s.split}>
        <div>
          <span className="eyebrow">The UAE five-corner model</span>
          <h2>Every transaction. Intelligently connected.</h2>
          <p>
            Cyloo helps your business prepare and track invoices. Regulated
            exchange and tax reporting run through accredited service providers.
            Cyloo is not an ASP.
          </p>
          <p>
            The supplier’s ASP validates the data, exchanges XML with the
            buyer’s ASP and reports tax data in parallel. After successful
            validation, the buyer’s ASP delivers the invoice and reports tax
            data too.
          </p>
          <a href={sources.portal}>
            Explore the Ministry’s model <ArrowUpRight size={16} />
          </a>
        </div>
        <div className={s.network}>
          <div className={s.diagram} data-flow="">
            <svg
              viewBox="0 0 320 300"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {[
                "M72 60V112",
                "M144 142H176",
                "M248 112V60",
                "M72 172V193Q72 205 84 205H128Q140 205 140 217V240",
                "M248 172V193Q248 205 236 205H192Q180 205 180 217V240",
              ].map((d, i) => (
                <g key={d}>
                  <path d={d} />
                  <path
                    d={d}
                    className={s.trace}
                    pathLength="100"
                    style={{ animationDelay: [0, -1, -2, -1, -2][i] + "s" }}
                  />
                </g>
              ))}
            </svg>
            {[
              "Supplier",
              "Supplier ASP",
              "Buyer ASP",
              "Buyer",
              "Tax reporting",
            ].map((name, i) => (
              <span key={name}>
                <small>C{1 + i}</small>
                {name}
              </span>
            ))}
          </div>
          <small>Successful exchange · Status messages omitted</small>
        </div>
      </div>
    </section>
  );
}
export function Benefits({ guide = false }: { guide?: boolean }) {
  const items = guide
    ? [
        [
          "01 / Define scope",
          "List legal entities and sales channels. A retailer may have both consumer receipts and B2B invoices. A contractor may need to separate government orders.",
        ],
        [
          "02 / Map your ERP",
          "Compare a sample export with required fields. Check party identifiers, invoice dates, currencies, line amounts, VAT breakdowns and totals.",
        ],
        [
          "03 / Agree responsibilities",
          "Ask your ASP about supported formats, onboarding and test access. Decide where approvals, exception handling and reporting checks belong.",
        ],
        [
          "04 / Rehearse the lifecycle",
          "Test creation, validation, transmission and receipt. Check status messages, credit notes and record retrieval before switching over.",
        ],
      ]
    : [
        [
          "Less rekeying",
          "Reuse invoice data across finance and operations to reduce manual entry and transcription errors.",
        ],
        [
          "Clearer handoffs",
          "Give sales and finance a shared document reference for reviews, follow-ups and corrections.",
        ],
        [
          "Room to grow",
          "Standardise how teams check records and prepare for changes to reporting requirements.",
        ],
      ];
  return (
    <section className={"wrap section " + s.benefits}>
      <h2>
        {guide ? "From first review to go-live." : "Built for better business."}
      </h2>
      <div>
        {items.map(([title, text]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
const faq = [
  [
    "What is UAE E-Invoicing?",
    "A system for exchanging machine-readable invoice and credit note data between trading partners and reporting tax data through accredited providers.",
  ],
  [
    "Why is the UAE introducing E-Invoicing?",
    "To improve digital trade, simplify invoice processing and give the tax authority more consistent information.",
  ],
  [
    "When does E-Invoicing become mandatory in the UAE?",
    phases
      .map(
        (p) =>
          category(p) + " — " + dateLabel(p.mandatoryImplementationDate) + ".",
      )
      .join(" ") +
      " Earlier ASP appointment dates apply. See the timeline above.",
  ],
  [
    "Which businesses are required to implement E-Invoicing?",
    "Persons conducting business in the UAE generally fall within scope for covered transactions. Check the Ministry’s exclusions for your activities and transaction types.",
  ],
  [
    "Does the mandate apply to small businesses?",
    "Size alone does not exempt a business. The lower revenue phase applies to smaller in-scope businesses.",
  ],
  [
    "Does the mandate apply to B2B and B2G transactions?",
    "Generally yes, subject to exclusions. A business selling to government follows its own phase. Consumer transactions and exclusively B2C operators remain outside the mandate pending a further decision.",
  ],
  [
    "Are PDF invoices considered electronic invoices?",
    "Emailing a PDF alone does not provide the structured data exchange and reporting required under this system.",
  ],
  [
    "What is an Accredited Service Provider?",
    "An ASP is a provider accredited under the UAE framework to handle regulated exchange and reporting. Check current status with the Ministry before appointment.",
  ],
  [
    "Is Cyloo an Accredited Service Provider?",
    "No. Cyloo provides business software and works with accredited service provider infrastructure.",
  ],
  [
    "How does Cyloo connect with accredited infrastructure?",
    "Cyloo supports invoice preparation and review on the business side. An accredited provider handles regulated exchange. Confirm the interface and onboarding steps for your system with our team.",
  ],
  [
    "What is PINT-AE?",
    "The UAE specification for structured invoice and credit note data. It defines how business fields are represented and checked.",
  ],
  [
    "What is the Peppol network?",
    "A framework of shared rules and technical standards that lets trading partners exchange structured documents through interoperable providers.",
  ],
  [
    "Can Cyloo work with existing ERP and accounting systems?",
    "Bring a sample export and your system version to a demo. We’ll review field mapping, integration options and what your provider accepts.",
  ],
  [
    "Does Cyloo support electronic credit notes?",
    "The UAE framework requires electronic credit notes in cases such as returns and corrections. Confirm support for your specific workflow with Cyloo and your ASP before rollout.",
  ],
  [
    "Can Cyloo support multiple companies and branches?",
    "Share your entity structure and registration requirements. Our team can check package coverage and onboarding for each entity.",
  ],
  [
    "How should my business prepare?",
    "Identify covered transactions and dates, appoint an ASP, clean master data and test both sending and receiving. Retain invoices, credit notes and related data for the applicable Tax Procedures Law period and keep them available for FTA requests.",
  ],
  [
    "What happens if my business misses its applicable deadline?",
    "Administrative penalties may apply. Check Cabinet Decision 173 of 2026 and contact the FTA or a qualified adviser promptly.",
  ],
  [
    "How can I book a Cyloo E-Invoicing demo?",
    "Choose Book a demo, tell us how you invoice today and send your request. If a draft opens, send it from your email app. Our team will arrange the session with you.",
  ],
];
export function Questions({ guide = false }: { guide?: boolean }) {
  return (
    <section className={"wrap section " + s.split} id="faq">
      <div>
        <span className="eyebrow">UAE E-Invoicing FAQ</span>
        <h2>Everything you need to know.</h2>
        <p>
          General guidance only. Confirm your obligations with the relevant
          authority or a qualified adviser.
        </p>
        {guide ? (
          <div className={s.resources}>
            {[
              ["Ministry of Finance", sources.portal],
              ["FTA deadlines", sources.fta],
              ["Scope and exclusions", sources.scope],
              ["Administrative penalties", sources.penalties],
              ["Mandatory fields", sources.fields],
              ["PINT-AE specifications", sources.spec],
              ["Peppol interoperability", sources.framework],
            ].map(([name, url]) => (
              <a href={url} key={name}>
                {name}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        ) : (
          <Link href="/e-invoicing" className="more">
            All questions and resources <ArrowRight />
          </Link>
        )}
      </div>
      <div className={s.faq}>
        {faq.map(([q, a], i) =>
          guide || [0, 2, 5, 6, 8, 15].includes(i) ? (
            <details key={q}>
              <summary>
                {q}
                <Plus size={18} />
              </summary>
              <p>{a}</p>
            </details>
          ) : null,
        )}
      </div>
    </section>
  );
}
