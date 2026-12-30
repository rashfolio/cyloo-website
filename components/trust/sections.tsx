import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  resources,
  adoption,
  adoptionTitle,
  allowedLogo,
  base,
  provider,
  publishable,
} from "@/lib/trust";
import { industries } from "@/lib/industries";
import { Illustration, type Scene } from "./illustration";
import s from "./trust.module.css";

export function Framework({ guide = false }: { guide?: boolean }) {
  return (
    <section className={"wrap " + s.framework} id="regulatory-ecosystem">
      <div className={s.intro}>
        <div>
          <span className="eyebrow">Regulatory &amp; technology ecosystem</span>
          <h2>Built around the UAE’s evolving digital framework.</h2>
        </div>
        <p>
          {publishable(provider) && provider.relationshipDescription} The
          following resources explain how the UAE system works.
        </p>
      </div>
      <div className={s.directory} data-reveal>
        {resources.filter(publishable).map((r) => {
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
                  alt={r.displayLabel}
                  width={150}
                  height={44}
                  style={{ objectFit: "contain" }}
                />
              ) : (
                <strong>{r.displayLabel}</strong>
              )}
              <span>{r.relationshipDescription}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          );
        })}
      </div>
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
    "Find your business category and separate the provider appointment date from your implementation date.",
    "#implementation-timeline",
  ],
  [
    "exchange",
    publishable(provider) ? provider.displayLabel : "Accredited exchange",
    "See where your provider handles regulated exchange and tax reporting.",
    "#invoice-data-flow",
  ],
  [
    "fields",
    "Structured electronic invoicing",
    "Follow invoice amounts and identifiers into machine-readable fields.",
    "#why-e-invoicing",
  ],
  [
    "modules",
    "Connected business ecosystem",
    "Explore how sales, finance and inventory teams can work from the same invoice reference.",
    "#products",
  ],
  [
    "workflow",
    "Intelligent workflows",
    "Trace a purchase from the original order to the supplier bill and see where a review belongs.",
    "#product-platform",
  ],
  [
    "expand",
    "Scalable architecture",
    "Map the applications and services you may need as your operations grow.",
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

const routes = [
  "M470 120 Q350 1 245 80",
  "M470 120 Q490 35 615 79",
  "M470 120 Q549 117 629 228",
  "M470 120 Q337 87 305 240",
  "M470 120 Q250 -60 125 105",
];
export function GlobalPresence() {
  if (!publishable(base)) return null;
  return (
    <section className={s.global} id="global-presence">
      <div className="wrap">
        <div>
          <span className="eyebrow">Connected beyond boundaries</span>
          <h2>
            Built in the UAE.
            <br />
            Designed for a connected world.
          </h2>
          <p>
            Enterprise technology built around the evolving needs of modern
            businesses.
          </p>
          <dl>
            {[
              ["UAE", "Current focus"],
              ["GCC", "Growth vision"],
              ["Global", "Technology ambition"],
            ].map(([place, scope]) => (
              <div key={place}>
                <dt>{place}</dt>
                <dd>{scope}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure data-flow="">
          <svg aria-hidden="true" viewBox="0 0 720 300">
            {routes.map((d, i) => (
              <g key={d}>
                <path d={d} />
                <path
                  d={d}
                  pathLength="100"
                  style={{ animationDelay: -2 * i + "s" }}
                />
              </g>
            ))}
            {publishable(base) && (
              <g>
                <circle cx="470" cy="120" r="15" fill="#3ece9033" />
                <circle
                  cx="470"
                  cy="120"
                  r="6"
                  fill="#3ece90"
                  stroke="white"
                  strokeWidth="2"
                />
                <path d="M470 130v39h-22" />
                <text x="440" y="176" textAnchor="end">
                  {base.displayLabel}
                </text>
              </g>
            )}
          </svg>
          <figcaption>
            <span>{base.displayLabel} · Illustrative routes</span>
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
