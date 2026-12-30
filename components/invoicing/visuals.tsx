"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Braces,
  Building2,
  Check,
  CheckCheck,
  Cloud,
  FileText,
  Landmark,
  Network,
  Pause,
  Play,
  ShieldCheck,
  Store,
  Waypoints,
} from "lucide-react";
import {
  category,
  dateLabel,
  milestone,
} from "@/lib/uae-e-invoicing-regulations";
import v from "./visuals.module.css";

const fields = [
  ["Invoice number", "ID", "INV-001", "INV-001"],
  ["Net amount", "TaxExclusiveAmount", "1,000.00", "1000.00"],
  ["VAT · 5%", "TaxAmount", "50.00", "50.00"],
  ["Amount due", "PayableAmount", "1,050.00", "1050.00"],
];

export function NextDate() {
  const [today, set] = useState<number>();
  useEffect(() => {
    const refresh = () => set(Date.now());
    refresh();
    const id = setInterval(refresh, 60000);
    return () => clearInterval(id);
  }, []);
  const next = today && milestone(today);
  return (
    <small>
      {next
        ? category(next.phase) + " · " + next.kind + " · " + dateLabel(next.day)
        : "Published milestones"}
    </small>
  );
}

function Cable({ paths }: { paths: string[] }) {
  return (
    <svg
      className={v.cable}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} />
          <path
            pathLength="100"
            style={{ animationDelay: -i * 0.42 + "s" }}
            d={d}
          />
        </g>
      ))}
    </svg>
  );
}
const bridge = [
  "M0 24H13Q20 24 20 28V46Q20 50 27 50H73Q80 50 80 46V28Q80 24 87 24H100",
  "M0 50H100",
  "M0 76H13Q20 76 20 72V54Q20 50 27 50H73Q80 50 80 54V72Q80 76 87 76H100",
];
const stages = ["Prepare", "Structure", "Exchange"];
export function InvoicePreview({ guide }: { guide: boolean }) {
  const [step, setStep] = useState(guide ? 1 : 0);
  const [paused, pause] = useState(false);
  const [reduced, reduce] = useState(false);
  const [visible, show] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let inside = false;
    const sync = () => {
      reduce(media.matches);
      show(inside && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inside = entry.isIntersecting;
      sync();
    });
    observer.observe(root.current!);
    sync();
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  useEffect(() => {
    if (paused || reduced || !visible) return;
    const timer = setInterval(() => setStep((i) => (i + 1) % 3), 3400);
    return () => clearInterval(timer);
  }, [paused, reduced, visible]);
  return (
    <div
      ref={root}
      className={v.studio}
      data-step={step}
      data-running={visible && !paused && !reduced}
    >
      <div
        className={v.controls}
        role="group"
        aria-label="Illustrative invoice stages"
      >
        {stages.map((name, i) => (
          <button
            key={name}
            aria-pressed={i === step}
            onClick={() => {
              pause(true);
              setStep(i);
            }}
          >
            <span>0{i + 1}</span>
            {name}
          </button>
        ))}
        {!reduced && (
          <button
            aria-label={paused ? "Resume illustration" : "Pause illustration"}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <div className={v.flow}>
        <div className={v.paper}>
          <div className={v.bar}>
            <span className="logo" role="img" aria-label="Cyloo" />
            <small>Illustrative invoice</small>
          </div>
          <div className={v.amount}>
            <small>Amount due</small>
            <strong>
              <span>AED</span> 1,050.00
            </strong>
          </div>
          {fields.slice(0, 3).map(([label, , val]) => (
            <div className={v.line} key={label}>
              <span>{label}</span>
              <b>{val}</b>
            </div>
          ))}
        </div>
        <div className={v.bridge}>
          <Cable paths={bridge} />
          <span>
            <Braces />
          </span>
        </div>
        <div className={v.terminal}>
          <div className={v.bar}>
            <span>
              <FileText />
              invoice.xml
            </span>
            <small>XML excerpt</small>
          </div>
          <div className={v.code}>
            {fields.map(([, field, , raw]) => (
              <code key={field}>
                &lt;{field}&gt; <b>{raw}</b>
              </code>
            ))}
          </div>
          <div className={v.status}>
            <ShieldCheck />
            {
              [
                "Awaiting field mapping",
                "Sample fields checked",
                "Sample exchange complete",
              ][step]
            }
          </div>
        </div>
        <div className={v.outlet}>
          <Cable paths={["M0 50H100"]} />
        </div>
        <div className={v.provider}>
          <span>{step === 2 ? <CheckCheck /> : <Cloud />}</span>
          <div>
            Accredited <br />
            provider
          </div>
        </div>
      </div>
    </div>
  );
}

export function Comparison() {
  const [active, set] = useState(3);
  return (
    <div className={v.comparison} data-flow="">
      <div>
        <h3>
          <FileText />
          Traditional invoice
        </h3>
        <small>PDF · Manual entry</small>
        {fields.map(([label, , val], i) => (
          <button
            key={label}
            aria-pressed={active === i}
            onFocus={() => set(i)}
            onPointerMove={(event) => {
              if (event.pointerType === "mouse" && active !== i) set(i);
            }}
            onClick={() => set(i)}
          >
            {label}
            <b>{val}</b>
          </button>
        ))}
      </div>
      <div className={v.mapping} aria-hidden="true">
        {fields.map(([label], i) => (
          <div key={label} data-active={i === active}>
            <Cable paths={["M0 50H100"]} />
          </div>
        ))}
      </div>
      <div>
        <h3>
          <Braces />
          Structured invoice
        </h3>
        <small>XML excerpt · System exchange</small>
        {fields.map(([, name, , raw], i) => (
          <button
            key={name}
            aria-pressed={active === i}
            onFocus={() => set(i)}
            onPointerMove={(event) => {
              if (event.pointerType === "mouse" && active !== i) set(i);
            }}
            onClick={() => set(i)}
          >
            <code>&lt;{name}&gt;</code>
            <b>
              {raw} {active === i && <Check />}
            </b>
          </button>
        ))}
      </div>
    </div>
  );
}

const nodes = [
  [
    Store,
    "Supplier",
    "Starts the exchange by sending agreed invoice data to its provider.",
  ],
  [
    Waypoints,
    "Supplier ASP",
    "Validates and converts data, exchanges XML and reports tax data in parallel.",
  ],
  [
    Network,
    "Buyer ASP",
    "Checks the incoming invoice. On success, it delivers the invoice and reports tax data.",
  ],
  [
    Building2,
    "Buyer",
    "Receives the invoice through its provider for processing.",
  ],
  [
    Landmark,
    "Tax reporting",
    "Receives tax data documents from the two providers in this successful exchange.",
  ],
] as const;
const routes = [
  ["M65 62V122", 0, 1, 0],
  ["M130 153H230", 1, 2, 1],
  ["M295 122V62", 2, 3, 2],
  ["M65 184V210Q65 220 75 220H143Q153 220 153 230V248", 1, 4, 1],
  ["M295 184V210Q295 220 285 220H217Q207 220 207 230V248", 2, 4, 2],
] as const;
export function Corners() {
  const [focus, set] = useState<number | null>(null);
  const [stop, pause] = useState(false);
  return (
    <div className={v.network}>
      <div className={v.diagram} data-flow="" data-paused={stop}>
        <svg
          viewBox="0 0 360 310"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {routes.map(([d, from, to, phase]) => (
            <g key={d} data-selected={focus === from || focus === to}>
              <path d={d} />
              <path
                d={d}
                className={v.packet}
                pathLength="100"
                style={{ animationDelay: phase * 1.6 + "s" }}
              />
            </g>
          ))}
        </svg>
        {nodes.map(([Icon, name], i) => (
          <button
            key={name}
            onClick={() => set(i === focus ? null : i)}
            aria-pressed={focus === i}
          >
            {i === 0 ? (
              <span className={v.supplier} role="img" aria-label="Cyloo" />
            ) : (
              <Icon aria-hidden="true" />
            )}
            <small>C{i + 1}</small>
            {name}
          </button>
        ))}
        <span className={v.reports}>Tax data</span>
        <span>
          XML <ArrowRight aria-hidden="true" />
        </span>
      </div>
      <div className={v.caption}>
        <div aria-live="polite">
          {focus === null
            ? "Select a corner to inspect the exchange."
            : nodes[focus][2]}
        </div>
        <button
          aria-label={stop ? "Resume data flow" : "Pause data flow"}
          onClick={() => pause(!stop)}
        >
          {stop ? <Play /> : <Pause />}
        </button>
      </div>
      <small>Successful exchange · Status messages omitted</small>
    </div>
  );
}
