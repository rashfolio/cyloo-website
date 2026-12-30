import { CylooInteractiveProductExperience } from "@/components/cyloo-demo";
import { pageMetadata } from "@/lib/seo";
import {
  Flagship,
  Education,
  Questions,
  NetworkFlow,
} from "@/components/invoicing/sections";
import { Schedule, Showcase, Readiness } from "@/components/invoicing/tools";
export const metadata = pageMetadata(
  "Cyloo | UAE E-Invoicing & Intelligent Business Software",
  "Explore UAE E-Invoicing deadlines, check your business readiness and connect invoicing to finance, sales and operations with Cyloo.",
  "/",
);
import {
  Framework,
  Advantages,
  GettingStarted,
  GlobalPresence,
} from "@/components/trust/sections";
import { allowedLogo, publishable, starline } from "@/lib/trust";
import Image from "next/image";

import { ArrowUpRight } from "lucide-react";

import { Loop } from "@/components/loop";
import {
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
function ConnectedEcosystem() {
  if (!publishable(starline)) return null;
  const mark = allowedLogo(starline);
  return (
    <section className="wrap partner section" id="collaboration" data-reveal>
      <SectionHeading
        label="One connected ecosystem"
        title={
          <>
            <span>United by vision.</span> <span>Connected by innovation.</span>
          </>
        }
      />
      <div>
        <div className="lockup">
          <span className="logo" role="img" aria-label="Cyloo" />
          <span aria-hidden="true">×</span>
          {mark ? (
            <span className="starline" role="img" aria-label="Starline Group">
              <Image src={mark} width={1115} height={314} unoptimized alt="" />
              <Image
                src={starline.darkLogo}
                width={1115}
                height={314}
                unoptimized
                alt=""
              />
            </span>
          ) : (
            starline.displayLabel
          )}
        </div>
        <p>{starline.relationshipDescription}</p>
        <a
          className="more"
          href="https://starlinetrack.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore Starline Group <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <Flagship />
      <Framework />
      <Schedule>
        <Advantages />
        <Education />
      </Schedule>
      <Showcase />
      <NetworkFlow />

      <Readiness />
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
      <section className="wrap section">
        <SectionHeading
          label="Explore Cyloo CRM"
          title="Connected intelligence. Smarter business."
        />
        <CylooInteractiveProductExperience />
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
      <GlobalPresence />
      <ConnectedEcosystem />
      <GettingStarted />
      <Questions />
      <ConversionSection />
    </>
  );
}
