"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import styles from "./integration-marquee.module.css";

const platforms = [
  "SAP",
  "Oracle",
  "Microsoft",
  "Odoo",
  "Zoho",
  "Tally",
  "Sage",
  "ERPNext",
  "Xero",
  "Salesforce",
  "HubSpot",
  "Shopify",
  "WooCommerce",
  "QuickBooks",
  "IFS",
];

export function IntegrationMarquee() {
  const strip = useRef<HTMLDivElement>(null);
  const visible = useInView(strip);
  // Fetch the full row before it enters view, including horizontally hidden images.
  const nearby = useInView(strip, { once: true, margin: "600px 0px" });
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const sync = () => setHidden(document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  // Transition a complete artboard before its ink can touch the clipping edge.
  // The 8px inset covers the 120ms exit at 35px/s, even with a late frame.
  useEffect(() => {
    const root = strip.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          entry.target.toggleAttribute(
            "data-edge",
            entry.intersectionRatio < 0.999,
          );
      },
      { root, rootMargin: "0px -8px", threshold: 0.999 },
    );
    root.querySelectorAll("li").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return (
    <section
      className={`wrap ${styles.section}`}
      aria-labelledby="ecosystem-title"
    >
      <h2 id="ecosystem-title">A connected business ecosystem.</h2>
      <p>
        Examples of software across finance, operations, sales and commerce.
      </p>
      <div
        ref={strip}
        className={styles.strip}
        role="group"
        aria-label="Business software logos"
        tabIndex={0}
        data-running={visible && !hidden}
      >
        <div
          className={styles.track}
          style={{ "--count": platforms.length } as CSSProperties}
        >
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} aria-hidden={duplicate}>
              {platforms.map((name) => (
                <li key={name}>
                  <Image
                    src={`/logos/integrations/${name.toLowerCase()}.png`}
                    alt={duplicate ? "" : name}
                    width={600}
                    height={300}
                    loading={nearby ? "eager" : "lazy"}
                    unoptimized
                    draggable={false}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
