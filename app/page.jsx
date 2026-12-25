import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Loop } from "@/components/loop";
import {
  Hero,
  SectionHeading,
  ProductEcosystemGrid,
  EditorialFeature,
  TechnologyBentoGrid,
  ConversionSection,
} from "@/components/catalog";
import { ProductShowcase } from "@/components/showcase";
import { IndustryExplorer } from "@/components/industries";
import { products } from "@/lib/products";

function BrandStory() {
  return (
    <section id="about" className="soft">
      <div className="wrap story section">
        <div>
          <SectionHeading
            label="04 / Our story"
            title="Learn. Think. Act. Evolve."
          />
          <h3>Born in Dubai. Built for the world.</h3>
          <p>
            The Cognitive Loop inspired Cyloo. Each cycle of learning, thinking
            and acting informs the next decision.
          </p>
          <p>
            We envision businesses where people, software and AI work together.
            Our mission is to make that technology accessible in everyday work.
          </p>
        </div>
        <div id="philosophy">
          <Loop />
        </div>
      </div>
    </section>
  );
}
function StrategicCollaboration() {
  return (
    <section className="wrap partner section" id="collaboration">
      <SectionHeading
        label="Cyloo × Starline Group"
        title="Built on innovation. Strengthened by experience."
      />
      <div>
        <p>
          Our strategic collaboration brings together Starline Group’s industry
          experience dating back to 2005 and Cyloo’s focus on software and
          automation.
        </p>
        <a
          className="more"
          href="https://starlinetrack.com/"
          target="_blank"
          rel="noreferrer"
        >
          Explore Starline <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <Hero
        label="Intelligent business platform"
        title={
          <>
            Connected intelligence. <em>Smarter business.</em>
          </>
        }
        description="Software, automation and AI in one connected ecosystem for sales, operations and finance."
      >
        <Button asChild>
          <Link href="#products">
            Explore products <ArrowRight size={17} />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="#contact">
            Talk to us <ArrowUpRight size={17} />
          </Link>
        </Button>
      </Hero>
      <ProductEcosystemGrid />
      <section className="soft">
        <div className="wrap section">
          <SectionHeading title="Built for the way business moves." />
          <EditorialFeature
            label="CRM"
            title="Every relationship. Every opportunity."
            description="Bring customer information, sales activities and opportunities into one connected workspace."
            product="pipeline"
            href="/products/crm"
          />
          <EditorialFeature
            label="ERP"
            title="Clarity across every operation."
            description="Connect business processes and operational information through a unified enterprise experience."
            product="operations"
            href="/products/erp"
            reverse
            background="violet"
          />
          <EditorialFeature
            label="Connected intelligence"
            title="Intelligence where it matters."
            description="Bring information, automation and decision-making closer to everyday business workflows."
            product="intelligence"
            href="#technology"
            background="light"
          />
        </div>
      </section>
      <TechnologyBentoGrid />
      <section className="wrap section" id="industries">
        <SectionHeading
          label="03 / Industries"
          title="Built around real business."
          description="Connected technology for the diverse environments in which modern businesses operate."
        />
        <IndustryExplorer>
          {products.map((p) => (
            <ProductShowcase
              key={p.slug}
              product={p.slug}
              backgroundVariant={p.background}
              variant="split"
            />
          ))}
        </IndustryExplorer>
      </section>
      <BrandStory />
      <StrategicCollaboration />
      <ConversionSection />
    </>
  );
}
