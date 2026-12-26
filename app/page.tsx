import { CylooInteractiveProductExperience } from "@/components/cyloo-demo";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Cyloo — Intelligent Business Platform",
  "Explore connected business software, automation and AI from Dubai for sales, operations and finance in the UAE and beyond.",
  "/",
);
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
import { Stories } from "@/components/interactions";
import { IntegrationMarquee } from "@/components/integration-marquee";
import { IndustryExplorer } from "@/components/industries";

function BrandStory() {
  return (
    <section id="about" className="soft">
      <div className="wrap story section">
        <div>
          <SectionHeading
            label="04 / Our story"
            title={
              <>
                Intelligence.
                <br />
                Without limits.
              </>
            }
          />
          <h3>Born in Dubai. Built for the world.</h3>
          <p>
            Inspired by the Cognitive Loop, Cyloo brings people, software and
            artificial intelligence together to build a more connected and
            intelligent business world.
          </p>
          <p>
            Our mission is to make intelligent technology accessible, meaningful
            and integral to everyday business.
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
        label="Strategic collaboration"
        title="Built on innovation. Strengthened by experience."
      />
      <div>
        <div className="lockup">
          <span className="logo" role="img" aria-label="Cyloo" />
          <span aria-hidden="true">×</span>Starline Group
        </div>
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
        showcase={<CylooInteractiveProductExperience />}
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
          <Stories>
            <EditorialFeature
              label="CRM"
              title="Every relationship. Every opportunity."
              description="See the conversations behind a deal before making your next call."
              product="pipeline"
              href="/products/crm"
            />
            <EditorialFeature
              label="ERP"
              title="Clarity across every operation."
              description="Follow a purchase from the first stock review to delivery, keeping resources and finance in view."
              product="operations"
              href="/products/erp"
              background="violet"
            />
            <EditorialFeature
              label="Connected intelligence"
              title="Intelligence where it matters."
              description="Use sales activity to decide which opportunities need attention and what to do next."
              product="intelligence"
              href="#technology"
              background="light"
            />
          </Stories>
        </div>
      </section>
      <TechnologyBentoGrid />
      <IntegrationMarquee />
      <section className="wrap section" id="industries">
        <SectionHeading
          label="03 / Industries"
          title="Built around real business."
          description="Connected technology for the diverse environments in which modern businesses operate."
        />
        <IndustryExplorer />
      </section>
      <BrandStory />
      <StrategicCollaboration />
      <ConversionSection />
    </>
  );
}
