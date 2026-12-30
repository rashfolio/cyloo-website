import { emails } from "@/lib/contact";
import { pageMetadata, StructuredData } from "@/lib/seo";
import { industries } from "@/lib/industries";
type Props = { params: Promise<{ slug: string }> };
import {
  Hero,
  SectionHeading,
  EditorialFeature,
  ConversionSection,
} from "@/components/catalog";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { products, demoLinks } from "@/lib/products";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  return p ? pageMetadata("Cyloo " + p.name, p.desc, "/products/" + slug) : {};
}
export default async function Product({ params }: Props) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  if (!p) notFound();
  const url = demoLinks[slug];
  const demo =
    url && URL.canParse(url) && new URL(url).protocol === "https:" ? url : null;

  return (
    <div className="producthero">
      <StructuredData
        value={{
          "@type": "SoftwareApplication",
          name: "Cyloo " + p.name,
          description: p.desc,
          applicationCategory: "BusinessApplication",
        }}
      />
      <Hero
        label={"Cyloo " + p.name}
        title={p.tag}
        description={p.desc}
        product={slug}
        background={p.background}
      >
        <Button asChild>
          <a
            href={
              demo ||
              "mailto:" +
                emails.sales +
                "?subject=" +
                encodeURIComponent("Cyloo " + p.name + " demo request")
            }
            target={demo ? "_blank" : undefined}
            rel={demo ? "noreferrer" : undefined}
          >
            {demo ? "Use Demo" : "Request a demo"} <ArrowUpRight size={17} />
          </a>
        </Button>
        <Button asChild variant="outline">
          <Link href="/#products">
            <ArrowLeft size={16} /> All products
          </Link>
        </Button>
      </Hero>
      <section className="wrap section">
        <SectionHeading label={"Cyloo " + p.name} title={p.position} />
        {slug === "e-invoicing" && (
          <p className="notice">
            Cyloo is not an accredited service provider. Cyloo works with
            accredited provider infrastructure for regulated exchange and
            reporting.{" "}
            <Link href="/e-invoicing">
              See UAE requirements and book a demo →
            </Link>
          </p>
        )}

        <EditorialFeature
          reverse
          detail
          product={slug + "-detail"}
          label={p.features[2]}
          title={p.benefits[2]}
          description={p.workflow}
          background="horizon"
        />
      </section>
      <section className="soft">
        <div className="wrap section applications">
          <div>
            <SectionHeading title="Everyday business applications" />
            <div className="features">
              {p.features.map((f, i) => (
                <article className="feature" key={f} id={"feature-" + i}>
                  <span className="eyebrow">0{i + 1}</span>
                  <h3>{f}</h3>
                  <p>{p.benefits[i]}</p>
                </article>
              ))}
            </div>
          </div>
          <aside className="usecases">
            <h3>Industry examples</h3>
            {industries
              .filter(([, key]) => key === slug)
              .map(([name, , text]) => (
                <div key={name}>
                  <b>{name}</b>
                  <p>{text}</p>
                </div>
              ))}
            <h3>Related products</h3>
            {products
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <Link
                  className="more"
                  key={item.slug}
                  href={"/products/" + item.slug}
                >
                  {item.name}
                  <ArrowUpRight />
                </Link>
              ))}
          </aside>
        </div>
      </section>
      <ConversionSection product={p} />
    </div>
  );
}
