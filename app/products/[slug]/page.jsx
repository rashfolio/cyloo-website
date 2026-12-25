import { Preview } from "@/components/catalog";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { products, demoLinks } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site";
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  return p ? { title: p.name, description: p.desc } : {};
}
export default async function Product({ params }) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  if (!p) notFound();
  const url = demoLinks[slug];
  const demo =
    URL.canParse(url) && new URL(url).protocol === "https:" ? url : null;
  return (
    <div className="wrap section">
      <Link href="/#products" className="flex gap-2 items-center text-sm">
        <ArrowLeft size={16} /> All products
      </Link>
      <section className="producthero">
        <div>
          <span className="eyebrow">CYLOO / {p.name.toUpperCase()}</span>
          <h1>{p.tag}</h1>
          <p className="intro">{p.desc}</p>
          <Button asChild>
            <a
              href={
                demo ||
                "mailto:sales@cyloo.ai?subject=" +
                  encodeURIComponent("Cyloo " + p.name + " demo request")
              }
              target={demo ? "_blank" : undefined}
              rel={demo ? "noreferrer" : undefined}
            >
              {demo ? "Use Demo" : "Request a demo"} <ArrowUpRight size={17} />
            </a>
          </Button>
        </div>
        <Preview p={p} />
      </section>
      <h2>Designed for connected work.</h2>
      <div className="techgrid">
        {p.features.map((f, i) => (
          <Reveal key={f} className="feature">
            <small>0{i + 1}</small>
            <h3 id={"feature-" + i}>{f}</h3>
            <p>{p.benefits[i]}</p>
          </Reveal>
        ))}
      </div>
      {slug === "e-invoicing" && (
        <p className="notice">
          Cyloo is not an accredited service provider. Regulated invoice
          exchange and reporting will depend on integration with an accredited
          ASP and applicable requirements.
        </p>
      )}
    </div>
  );
}
