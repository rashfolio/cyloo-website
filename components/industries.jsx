"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
const industries = [
  [
    "Real estate",
    "property",
    "Bring tenant relationships, rental activity and maintenance into view.",
  ],
  [
    "Retail and commerce",
    "pos",
    "Review stock and sales alongside everyday checkout activity.",
  ],
  [
    "Logistics and transport",
    "erp",
    "Plan resources around upcoming work and review operations.",
  ],
  [
    "Hospitality",
    "pos",
    "Connect everyday transactions with stock information.",
  ],
  [
    "Government",
    "erp",
    "Consider resource planning and reporting across teams.",
  ],
  [
    "Education",
    "erp",
    "Match resources to upcoming work and connect finance teams.",
  ],
  [
    "Manufacturing",
    "erp",
    "Review resource needs alongside operational activity.",
  ],
  [
    "Professional services",
    "crm",
    "Follow client conversations from initial contact to a sales opportunity.",
  ],
  [
    "Trading and distribution",
    "e-invoicing",
    "Keep invoices organised and follow documents through review.",
  ],
  [
    "Corporate enterprises",
    "erp",
    "Connect resource planning with financial reporting.",
  ],
  ["SMEs", "crm", "Keep track of new leads and customer conversations."],
  [
    "Technology and IT",
    "crm",
    "Review sales opportunities alongside interaction history.",
  ],
];
export function IndustryExplorer({ children }) {
  const [active, set] = useState(0);
  const [name, slug, description] = industries[active];
  const index = products.findIndex((p) => p.slug === slug);
  const panel = (
    <div className="industryPanel" key={name} id="context" aria-live="polite">
      {children[index]}
      <h3>{name}</h3>
      <p>{description}</p>
      <Link href={"/products/" + slug} className="more">
        Explore Cyloo {products[index].name}
        <ArrowRight />
      </Link>
    </div>
  );
  return (
    <div className="explorer">
      {industries.map(([label], i) => (
        <div className="industryRow" key={label}>
          <button aria-pressed={i === active} onClick={() => set(i)}>
            {label}
            <ArrowRight size={18} />
          </button>
          {active === i && panel}
        </div>
      ))}
    </div>
  );
}
