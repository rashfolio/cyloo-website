import { office } from "@/lib/contact";
import { OfficePhones } from "./office-phones";
import { Horizon } from "./geometry";
import type { Product } from "@/lib/products";
import { TechnologyArchitecture } from "./technology-architecture";
import { Enquiry } from "./interactions";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Network,
  ShieldCheck,
  Code2,
  PanelsTopLeft,
} from "lucide-react";
import { products } from "@/lib/products";
import { AtmosphericBackdrop, ProductShowcase } from "./showcase";

import { Button } from "./ui/button";
export function SectionHeading({
  label,
  title,
  description,
}: {
  label?: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="heading">
      {label && <span className="eyebrow">{label}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function Hero({
  showcase,
  product = "hero",
  label,
  title,
  description,
  children,
  background = "cognitive",
}: {
  showcase?: React.ReactNode;
  product?: string;
  label: string;
  title: React.ReactNode;
  description: string;
  children: React.ReactNode;
  background?: string;
}) {
  return (
    <section className="hero" data-product={product}>
      <AtmosphericBackdrop variant={background} />
      <Horizon />
      <div className="wrap">
        <div className="heroCopy">
          <div className="eyebrow">{label}</div>
          <h1>{typeof title === "string" ? <span>{title}</span> : title}</h1>
          <div className="introActions">
            <p>{description}</p>
            <div className="actions">{children}</div>
          </div>
        </div>
        {showcase ?? (
          <ProductShowcase
            product={product}
            priority
            variant="floating"
            backgroundVariant={null}
          />
        )}
      </div>
    </section>
  );
}
function ProductCard({ p }: { p: Product }) {
  return (
    <Link data-reveal className="product" href={"/products/" + p.slug}>
      <ProductShowcase
        product={p.slug}
        variant="bento"
        backgroundVariant={p.background}
      />
      <h3>Cyloo {p.name}</h3>
      <p>{p.summary}</p>
      <span className="more">
        Explore product <ArrowRight />
      </span>
    </Link>
  );
}
const productOrder = ["e-invoicing", "crm", "erp", "pos", "property"];
export function ProductEcosystemGrid() {
  return (
    <section id="products" className="wrap section">
      <SectionHeading
        label="01 / Products"
        title="One connected ecosystem."
        description="Connected business software designed around the way modern organisations operate."
      />
      <div className="catalog">
        {[...products]
          .sort(
            (a, b) =>
              productOrder.indexOf(a.slug) - productOrder.indexOf(b.slug),
          )
          .map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
      </div>
    </section>
  );
}
export function EditorialFeature({
  label,
  title,
  description,
  product,
  href,
  reverse,
  background,
  detail,
}: {
  label: string;
  title: string;
  description?: string;
  product: string;
  href?: string;
  reverse?: boolean;
  background?: string;
  detail?: boolean;
}) {
  return (
    <div data-reveal className={"editorial " + (reverse ? "reverse" : "")}>
      <div>
        <span className="eyebrow">{label}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        {href && (
          <Link className="more" href={href}>
            Explore {label}
            <ArrowRight />
          </Link>
        )}
      </div>
      <ProductShowcase
        product={product}
        title={label}
        variant={detail ? "detail" : "split"}
        backgroundVariant={background}
      />
    </div>
  );
}
export function TechnologyBentoGrid() {
  return (
    <section id="technology" className="night section">
      <div className="wrap">
        <SectionHeading
          label="THE TECHNOLOGY BEHIND CYLOO"
          title={
            <>
              Everything connected.
              <br /> Intelligence at the centre.
            </>
          }
          description="One connected architecture bringing communication, artificial intelligence, automation and business applications together."
        />
        <TechnologyArchitecture />
        <div className="capabilities">
          {(
            [
              [Cloud, "Cloud technology"],
              [Network, "System integration"],
              [ShieldCheck, "Security & reliability"],
              [Code2, "Software engineering"],
              [PanelsTopLeft, "Digital experience"],
            ] as const
          ).map(([Icon, name]) => (
            <div
              key={name}
              id={name === "System integration" ? "integration" : undefined}
            >
              <Icon />
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ConversionSection({ product }: { product?: Product }) {
  return (
    <section className="section contact" id="contact">
      <Horizon compact />
      <div className="wrap">
        <SectionHeading
          label="05 / Connect"
          title={
            product
              ? "Talk to us about Cyloo " + product.name
              : "Be ready for what's next."
          }
          description={
            product
              ? "Let’s explore what connected intelligence can do for your business."
              : "Explore how Cyloo can help your business prepare for UAE E-Invoicing and connected financial operations."
          }
        />
        <div className="actions">
          {product ? (
            <Enquiry product={product.name} />
          ) : (
            <Button asChild>
              <Link href="/e-invoicing#demo">
                Book a demo <ArrowUpRight size={16} />
              </Link>
            </Button>
          )}
          <Button asChild variant="outline">
            {product ? (
              <Link href="/#products">Explore products</Link>
            ) : (
              <Link href="/contact">Talk to our team</Link>
            )}
          </Button>
        </div>
        <div className="contactPhones">
          <a href="#dubai-office">{office.label}</a>
          <OfficePhones />
        </div>
      </div>
    </section>
  );
}
