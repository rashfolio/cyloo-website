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
import { Reveal } from "./site";
import { Button } from "./ui/button";
export function SectionHeading({ label, title, description }) {
  return (
    <div className="heading">
      {label && <span className="eyebrow">{label}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function Hero({
  product = "hero",
  label,
  title,
  description,
  children,
  background = "cognitive",
}) {
  return (
    <section className="hero">
      <AtmosphericBackdrop variant={background} />
      <div className="wrap">
        <div className="heroCopy">
          <div className="eyebrow">{label}</div>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="actions">{children}</div>
        </div>
        <ProductShowcase
          product={product}
          priority
          variant="floating"
          backgroundVariant={null}
        />
      </div>
    </section>
  );
}
function ProductCard({ p }) {
  return (
    <Link className="product" href={"/products/" + p.slug}>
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
export function ProductEcosystemGrid() {
  return (
    <section id="products" className="wrap section">
      <SectionHeading
        label="01 / Products"
        title="One ecosystem. Endless possibilities."
        description="Connected business software designed around the way modern organisations operate."
      />
      <div className="catalog">
        {products.map((p) => (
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
}) {
  return (
    <Reveal className={"editorial " + (reverse ? "reverse" : "")}>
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
    </Reveal>
  );
}
export function TechnologyBentoGrid() {
  return (
    <section id="technology" className="night section">
      <div className="wrap">
        <SectionHeading
          label="02 / Technology"
          title="Intelligence at the core of everything we build."
        />
        <div className="techgrid">
          {[
            [
              "ai",
              "Artificial intelligence",
              "Make better-informed decisions.",
              "intelligence",
              "deep",
            ],
            [
              "automation",
              "Business automation",
              "Connect workflows and simplify repetitive work.",
              "automation",
              "violet",
            ],
            [
              "analytics",
              "Business intelligence",
              "Turn business data into actionable insights.",
              "analytics",
              "light",
            ],
          ].map(([id, name, text, key, bg]) => (
            <article id={id} key={id}>
              <h3>{name}</h3>
              <p>{text}</p>
              <ProductShowcase
                product={key}
                title={name}
                backgroundVariant={bg}
                variant="bento"
              />
            </article>
          ))}
        </div>
        <div className="capabilities">
          {[
            [Cloud, "Cloud technology"],
            [Network, "System integration"],
            [ShieldCheck, "Security & reliability"],
            [Code2, "Software engineering"],
            [PanelsTopLeft, "Digital experience"],
          ].map(([Icon, name]) => (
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
export function ConversionSection({ product }) {
  return (
    <section className="section contact" id="contact">
      <AtmosphericBackdrop variant="horizon" />
      <div className="wrap">
        <SectionHeading
          label="05 / Connect"
          title={
            product
              ? "Talk to us about Cyloo " + product.name
              : "Ready for what comes next?"
          }
          description="Let’s explore what connected intelligence can do for your business."
        />
        <div className="actions">
          <Button asChild>
            <a
              href={
                "mailto:sales@cyloo.ai" +
                (product
                  ? "?subject=" + encodeURIComponent("Cyloo " + product.name)
                  : "")
              }
            >
              Start a conversation <ArrowUpRight size={16} />
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/#products">Explore products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
