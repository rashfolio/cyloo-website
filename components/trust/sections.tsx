import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  resources,
  digitalGovernment,
  adoption,
  adoptionTitle,
  allowedLogo,
  base,
  provider,
  publishable,
} from "@/lib/trust";
import { products } from "@/lib/products";
import { industries } from "@/lib/industries";
import { Illustration, type Scene } from "./illustration";
import s from "./trust.module.css";

export function Framework({ guide = false }: { guide?: boolean }) {
  return (
    <section className={"wrap " + s.framework} id="regulatory-ecosystem">
      <div className={s.intro}>
        <div>
          <span className="eyebrow">Regulatory &amp; technology ecosystem</span>
          <h2>
            Built for the UAE.
            <br />
            Designed for a <span className={s.future}>connected world.</span>
          </h2>
        </div>
        <p>
          Connecting business operations with the evolving digital invoicing
          landscape.
        </p>
      </div>
      <div className={s.directory} data-reveal>
        {resources.filter(publishable).map((r, i) => {
          const logo = allowedLogo(r);
          return (
            <a
              key={r.claimId}
              href={r.evidenceReference!}
              target="_blank"
              rel="noopener noreferrer"
            >
              {logo ? (
                <Image
                  src={logo}
                  alt=""
                  width={170}
                  height={56}
                  className={s.mark}
                />
              ) : (
                <span className={s.domain}>
                  <b aria-hidden="true">0{i + 1}</b>
                  {new URL(r.evidenceReference!).hostname}
                </span>
              )}
              <strong>{r.displayLabel}</strong>
              <span>{r.relationshipDescription}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          );
        })}
      </div>
      <p className={s.disclosure}>
        Regulatory and technology references.{" "}
        {resources.some(allowedLogo)
          ? "Logos identify the respective organisations and do not imply endorsement."
          : "These links do not imply endorsement of Cyloo."}
      </p>
      {!guide && (
        <div className={s.coverage}>
          <div>
            <span className="eyebrow">
              Designed for diverse business operations
            </span>
            <h3>{adoptionTitle(adoption)}</h3>
          </div>
          <div>
            {[
              "Trading and distribution",
              "Retail and commerce",
              "Professional services",
              "Real estate",
              "Manufacturing",
              "Corporate enterprises",
            ].map((name) => {
              const industry = industries.find(([label]) => label === name);
              return (
                industry && (
                  <Link key={name} href={"/products/" + industry[1]}>
                    {name}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                )
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

type Feature = [Scene, string, string, string];
const features: Feature[] = [
  [
    "review",
    "UAE regulatory readiness",
    "Plan provider appointment and implementation around the dates that apply to your business.",
    "#implementation-timeline",
  ],
  [
    "exchange",
    publishable(provider)
      ? "Accredited provider connectivity"
      : "Accredited exchange",
    "Your accredited provider handles regulated exchange and tax reporting while your team manages invoices in Cyloo.",
    "#invoice-data-flow",
  ],
  [
    "fields",
    "Structured electronic invoicing",
    "Machine-readable fields help finance teams carry amounts and invoice references across systems.",
    "#why-e-invoicing",
  ],
  [
    "modules",
    "Connected business ecosystem",
    "A shared invoice reference helps sales, finance and inventory teams reconcile the same transaction.",
    "#products",
  ],
  [
    "workflow",
    "Intelligent workflows",
    "Comparing orders, receipts and supplier bills helps teams catch discrepancies before payment.",
    "#product-platform",
  ],
  [
    "expand",
    "Scalable architecture",
    "Plan connections between applications and services as business needs change.",
    "#technology",
  ],
];
export function Advantages() {
  return (
    <section className="wrap section" id="advantage">
      <div className={s.intro}>
        <div>
          <span className="eyebrow">The Cyloo advantage</span>
          <h2>
            Built for trust.
            <br />
            Engineered for tomorrow.
          </h2>
        </div>
        <p>
          Start with an invoice. Follow its data through the teams, software and
          providers that keep your business moving.
        </p>
      </div>
      <div className={s.features} data-reveal>
        {features.map(([scene, title, copy, href]) => (
          <a key={scene} href={href}>
            <Illustration scene={scene} />
            <div>
              <h3>
                {title} <ArrowUpRight size={16} aria-hidden="true" />
              </h3>
              <p>{copy}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

// Orthographic globe centred on 40° E, 16° N. Dubai city reference from UNGEGN.
const hub = "M346.24 183.10";
const routes = [
  "Q228 27 134 143",
  "Q392 53 466 125",
  "Q482 127 486 259",
  "Q327 278 235 323",
  "Q248 101 170 250",
];
export function GlobalPresence() {
  if (!publishable(base)) return null;
  return (
    <section className={s.global} id="global-presence">
      <div className="wrap">
        <div>
          <span className="eyebrow">The Cyloo Standard</span>
          <h2>
            Rooted in the UAE.
            <br />
            Engineered for a <span className={s.future}>global future.</span>
          </h2>
          <p>
            Intelligent technology connecting businesses, financial operations
            and digital ecosystems.
          </p>
          <dl>
            {[
              ["UAE", "Market focus"],
              [products.length.toString(), "Product solutions"],
              ["Global", "Technology vision"],
            ].map(([place, scope]) => (
              <div key={place}>
                <dt>{place}</dt>
                <dd>{scope}</dd>
              </div>
            ))}
          </dl>
          {publishable(digitalGovernment) && (
            <aside className={s.digital}>
              <span>UAE digital ecosystem</span>
              <a
                href={digitalGovernment.evidenceReference!}
                target="_blank"
                rel="noopener noreferrer"
              >
                {digitalGovernment.displayLabel} · Information and Digital
                Government <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </aside>
          )}
        </div>
        <figure data-flow="">
          <svg aria-hidden="true" viewBox="0 0 600 432">
            <image href="/brand/globe.svg" width="600" height="432" />
            {routes.map((curve, i) => (
              <g key={curve}>
                <path d={hub + curve} />
                <path
                  d={hub + curve}
                  pathLength="100"
                  style={{ animationDelay: -2.35 * i + "s" }}
                />
              </g>
            ))}
            <circle cx="346.24" cy="183.1" r="16" fill="#3ece9044" />
            <circle
              cx="346.24"
              cy="183.1"
              r="6"
              fill="#3ece90"
              stroke="white"
              strokeWidth="2"
            />
            <path d="M353 190l27 27h21" />
            <rect
              x="401"
              y="196"
              width="151"
              height="42"
              rx="8"
              fill="#101f43"
              stroke="#5476aa"
            />
            <text x="476" y="224" textAnchor="middle">
              {base.displayLabel}
            </text>
          </svg>
          <figcaption>
            <span>Illustrative connections · Technology vision</span>
            <label className={s.freeze}>
              <input
                className="sr-only"
                type="checkbox"
                aria-label="Pause connectivity animation"
              />
              <Pause size={16} aria-hidden="true" />
              <Play size={16} aria-hidden="true" />
            </label>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
const steps: [Scene, string, string][] = [
  [
    "workspace",
    "Connect your business",
    "Walk us through your sales, invoicing and finance systems. Bring a sample invoice with sensitive details removed.",
  ],
  [
    "setup",
    "Prepare your infrastructure",
    "Map the fields your systems use and agree on the exchange format with your accredited provider.",
  ],
  [
    "ready",
    "Move forward with confidence",
    "Review a test exchange, check how exceptions are handled and confirm who owns each step.",
  ],
];
export function GettingStarted() {
  return (
    <section id="getting-started" className={s.start}>
      <div className="wrap section">
        <div className={s.intro}>
          <div>
            <span className="eyebrow">Getting started</span>
            <h2>Your next step starts with Cyloo.</h2>
          </div>
          <div className="actions">
            <Button asChild>
              <Link href="/e-invoicing#demo">
                Get started with Cyloo{" "}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Button>
            <Link href="/contact" className="more">
              Talk to our team <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <ol data-reveal>
          {steps.map(([scene, title, copy], i) => (
            <li key={scene}>
              <div>
                <Illustration scene={scene} />
                <span>0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
