"use client";
import { IndustryDrawing } from "./geometry";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { industries } from "@/lib/industries";
export function IndustryExplorer() {
  const [active, set] = useState(0);
  const [name, slug, description] = industries[active];
  const index = products.findIndex((p) => p.slug === slug);
  const panel = (
    <div className="industryPanel" key={name} id="context" aria-live="polite">
      <IndustryPath index={active} />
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
          <button
            aria-pressed={i === active}
            onClick={(e) => {
              const button = e.currentTarget;
              set(i);
              if (matchMedia("(max-width:850px)").matches)
                requestAnimationFrame(() =>
                  button.scrollIntoView({ block: "nearest" }),
                );
            }}
          >
            {label}
            <ArrowRight size={18} />
          </button>
          {active === i && panel}
        </div>
      ))}
    </div>
  );
}
const paths = [
  ["Lease renewal", "Review tenancy", "Confirm terms", "Record renewal"],
  ["Shop floor", "Check stock", "Complete sale", "Review receipt"],
  ["Delivery planning", "Review orders", "Assign resources", "Review dispatch"],
  ["Café service", "Take order", "Prepare items", "Record payment"],
  [
    "Department planning",
    "Collect requests",
    "Review capacity",
    "Plan resources",
  ],
  ["Term planning", "Assess needs", "Plan materials", "Review budget"],
  ["Production run", "Review demand", "Plan resources", "Review output"],
  ["Client brief", "Log enquiry", "Discuss scope", "Follow up"],
  ["Trade invoice", "Prepare invoice", "Check details", "Track document"],
  ["Quarterly review", "Gather reports", "Review costs", "Plan next quarter"],
  ["Sales enquiry", "Record lead", "Call prospect", "Update pipeline"],
  ["Project proposal", "Review brief", "Share proposal", "Plan follow-up"],
];
function IndustryPath({ index }: { index: number }) {
  const [title, ...steps] = paths[index];
  return (
    <div className="pathPanel">
      <IndustryDrawing index={index} />
      <span>Example workflow</span>
      <strong>{title}</strong>
      {steps.map((step, i) => (
        <div className="pathStep" key={step}>
          <span>0{i + 1}</span>
          {step}
          <ArrowRight size={16} />
        </div>
      ))}
    </div>
  );
}
