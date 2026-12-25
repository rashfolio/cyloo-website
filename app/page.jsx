import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Loop } from "@/components/loop";
import { ProductCard } from "@/components/catalog";
import { Reveal } from "@/components/site";
import { products } from "@/lib/products";
const tech = [
  ["Artificial intelligence", "Make better-informed decisions."],
  ["Business automation", "Connect workflows and simplify repetitive work."],
  ["Cloud technology", "Build on flexible digital infrastructure."],
  ["Business intelligence", "Turn business data into actionable insights."],
  ["Software engineering", "Purpose-built around real business needs."],
  ["System integration", "Connect applications, data and operations."],
  ["Security & reliability", "Designed with resilience and trust in mind."],
  ["Digital experience", "Human-centred interfaces that simplify technology."],
];
export default function Home() {
  return (
    <>
      <section className="sky">
        <div className="hero wrap">
          <div className="heroCopy">
            <span className="eyebrow">
              <i /> INTELLIGENT BUSINESS PLATFORM
            </span>
            <h1>
              Connected
              <br />
              intelligence.
              <br />
              <em>Smarter business.</em>
            </h1>
            <p>
              Software, automation and AI in one ecosystem for sales, operations
              and finance.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="#products">
                  Explore products <ArrowRight size={17} />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="#contact">
                  Talk to us <ArrowUpRight size={17} />
                </Link>
              </Button>
            </div>
          </div>
          <Loop />
        </div>
      </section>
      <section id="products" className="wrap catalog">
        <h2>Explore our products</h2>
        <div className="productgrid">
          {products.map((p) => (
            <Reveal key={p.slug}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>
      <section id="technology" className="tech section">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">02 / TECHNOLOGY</span>
            <h2>
              Intelligence at the core
              <br />
              of everything we build.
            </h2>
          </Reveal>
          <div className="techgrid">
            {tech.map(([n, d], i) => (
              <Reveal key={n} className="techitem">
                <small>0{i + 1}</small>
                <h3>{n}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="industries" className="wrap section">
        <Reveal>
          <span className="eyebrow">03 / INDUSTRIES</span>
          <h2>Built around real business.</h2>
          <div className="chips">
            {[
              "Real estate",
              "Retail & commerce",
              "Logistics & transport",
              "Hospitality",
              "Government",
              "Education",
              "Manufacturing",
              "Professional services",
              "Trading & distribution",
              "Corporate enterprises",
              "SMEs",
              "Technology & IT",
            ].map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        </Reveal>
      </section>
      <section id="about" className="wrap section about">
        <Reveal>
          <span className="eyebrow">04 / OUR STORY</span>
          <h2>
            Learn. Think.
            <br />
            Act. Evolve.
          </h2>
          <p>
            Born in Dubai. Built for the world. Inspired by the Cognitive Loop,
            Cyloo represents a continuously evolving ecosystem of connected
            intelligence. Our purpose is to make intelligence an integral part
            of everyday business.
          </p>
          <p>
            Our vision is to shape the future of connected, automated and
            AI-driven enterprises. Our mission is to simplify complexity through
            accessible, scalable technology.
          </p>
        </Reveal>
        <Reveal className="partner">
          <span className="eyebrow">CYLOO × STARLINE GROUP</span>
          <h3>
            Built on innovation.
            <br />
            Strengthened by experience.
          </h3>
          <p>
            Our strategic collaboration draws on Starline’s industry heritage
            dating back to 2005, connecting established enterprise experience
            with Cyloo’s software and automation focus.
          </p>
          <a href="https://starlinetrack.com/" target="_blank" rel="noreferrer">
            Explore Starline <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </section>
      <section id="contact" className="wrap section">
        <div className="contact">
          <span className="eyebrow">05 / CONNECT</span>
          <h2>Ready for what comes next?</h2>
          <p>
            Let&apos;s explore what connected intelligence can do for your
            business.
          </p>
          <Button asChild className="bg-white text-ink hover:bg-mint">
            <a href="mailto:sales@cyloo.ai">
              Start a conversation <ArrowUpRight size={17} />
            </a>
          </Button>
          <p className="address">
            Dubai, United Arab Emirates
            <br />
            <a href="mailto:hello@cyloo.ai">hello@cyloo.ai</a>
          </p>
        </div>
      </section>
    </>
  );
}
