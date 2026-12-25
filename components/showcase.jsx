import Image from "next/image";
import {
  LayoutDashboard,
  Users,
  Layers,
  ReceiptText,
  Building2,
  ShoppingBag,
  ChartNoAxesCombined,
  PanelLeft,
} from "lucide-react";
import { screenshots, asset } from "@/lib/assets";
import { products } from "@/lib/products";

export function AtmosphericBackdrop({ variant = "cognitive" }) {
  return <div aria-hidden="true" className={"atmosphere " + variant} />;
}
const icons = [Users, Layers, ReceiptText, Building2, ShoppingBag];
const curves = [
  "M0 68 Q24 62 32 49 T62 45 T99 36 T142 31 T184 19 L200 9",
  "M0 60 Q22 22 42 42 T84 47 T116 26 T152 32 T200 11",
  "M0 57 Q22 72 44 51 T76 36 T106 39 T141 23 T178 19 L200 14",
];
function Trend({ index }) {
  return (
    <svg
      className={"trend tone" + index}
      viewBox="0 0 200 80"
      preserveAspectRatio="none"
    >
      <path d={curves[index] + " V80 H0Z"} fill="currentColor" opacity=".09" />
      <path
        d={curves[index]}
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        fill="none"
      />
    </svg>
  );
}
function ProductScreenshotPlaceholder({ product, title }) {
  const kind = product.replace("-detail", "");
  const board = ["crm", "pipeline", "pos", "property"].includes(kind);
  const list = kind === "e-invoicing";
  return (
    <div
      className="sketch"
      role="img"
      aria-label={title + " illustrative preview placeholder"}
    >
      <div className="rail" aria-hidden="true">
        <span className="logo" />
        <div className="current">
          <LayoutDashboard />
          Overview
        </div>
        {products.map(({ slug, name }, i) => {
          const Icon = icons[i];
          return (
            <div key={slug} className={slug === product ? "selected" : ""}>
              <Icon />
              {name}
            </div>
          );
        })}
      </div>
      <div className="workspace" aria-hidden="true">
        <div className="toolbar">
          <PanelLeft />
          Workspace <span> / </span> {title}
          <i />
        </div>
        <div className="canvas">
          <div className="dashTitle">
            {title}
            <span>Illustrative preview</span>
          </div>
          <div className="metrics">
            {[0, 1, 2].map((i) => (
              <div key={i}>
                <i />
                <b />
                <Trend index={i} />
              </div>
            ))}
          </div>
          {["automation", "intelligence"].includes(kind) ? (
            <div className="flow">
              <svg viewBox="0 0 600 300" preserveAspectRatio="none">
                <path
                  d="M80 60 C220 60 170 150 300 150 S380 60 520 60 M80 240 C220 240 170 150 300 150 S380 240 520 240"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="3"
                />
              </svg>
              {[
                Users,
                Layers,
                ChartNoAxesCombined,
                ReceiptText,
                ShoppingBag,
              ].map((Icon, i) => (
                <div key={i}>
                  <Icon />
                  <i />
                </div>
              ))}
            </div>
          ) : board ? (
            <div className={"board " + kind}>
              {[0, 1, 2].map((i) => (
                <div key={i}>
                  <i />
                  {[0, 1, 2].map((j) => (
                    <section key={j}>
                      <b />
                      <i />
                      <i />
                    </section>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className={"charts " + (list ? "hidden" : "")}>
                <div>
                  <ChartNoAxesCombined />
                  <i />
                  {["erp", "operations", "analytics"].includes(kind) ? (
                    <div className="bars">
                      {[42, 62, 50, 77, 56, 87, 80, 68, 93, 72, 83, 99].map(
                        (n) => (
                          <b key={n} style={{ height: n + "%" }} />
                        ),
                      )}
                    </div>
                  ) : (
                    <Trend index={0} />
                  )}
                </div>
                <div>
                  <i />
                  <div className="ring" />
                </div>
              </div>
              <div className="rows">
                {Array.from({ length: list ? 9 : 4 }, (_, i) => (
                  <div key={i}>
                    <b />
                    <i />
                    <i />
                    <i />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
function ProductScreenshot({
  product,
  src,
  darkSrc,
  alt,
  priority,
  objectPosition,
  title,
}) {
  const entry = screenshots[product];
  const light = src ? asset(src) : entry?.light,
    dark = darkSrc ? asset(darkSrc) : entry?.dark;
  const mobile = screenshots[product + "-mobile"];
  const base = light?.available ? light : dark;
  if (!base?.available)
    return <ProductScreenshotPlaceholder product={product} title={title} />;
  const pairs = [base, dark?.available ? dark : base];
  if (priority && mobile?.light.available)
    pairs.push(
      mobile.light,
      mobile.dark.available ? mobile.dark : mobile.light,
    );
  return (
    <div className={"shots " + (pairs.length === 4 ? "responsive" : "")}>
      {[...new Set(pairs)].map((item) => (
        <Image
          key={item.src}
          src={item.src}
          fill
          className={pairs
            .map((v, i) => (v === item ? "shot" + i : ""))
            .join(" ")}
          alt={alt || "Cyloo " + title + " interface"}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          sizes={
            priority
              ? "(max-width: 1200px) 92vw, 1120px"
              : "(max-width: 800px) 94vw, 680px"
          }
          style={{ objectPosition }}
        />
      ))}
    </div>
  );
}
function ApplicationWindow({ showWindowChrome, aspectRatio, ...props }) {
  return (
    <div className="window">
      {showWindowChrome && (
        <div className="chrome" aria-hidden="true">
          ● ● ●
        </div>
      )}
      <div className="screen" style={{ aspectRatio }}>
        <ProductScreenshot {...props} />
      </div>
    </div>
  );
}
export function ProductShowcase({
  product = "hero",
  src,
  darkSrc,
  alt,
  variant = "desktop",
  aspectRatio,
  backgroundVariant = "cognitive",
  objectPosition = "center",
  caption,
  priority = false,
  showWindowChrome = variant === "browser",
  secondary,
  title = products.find((p) => p.slug === product)?.name || "Business overview",
}) {
  const device = ["mobile", "tablet"].includes(variant);
  const ratio =
    aspectRatio ||
    (variant === "mobile"
      ? "6/13"
      : variant === "tablet" || variant === "detail"
        ? "4/3"
        : "16/10");
  return (
    <figure className={"showcase " + variant + (device ? " device" : "")}>
      {backgroundVariant && <AtmosphericBackdrop variant={backgroundVariant} />}
      {variant === "layered" && (
        <ApplicationWindow
          product={secondary || product}
          aspectRatio={ratio}
          title={title}
        />
      )}
      <ApplicationWindow
        {...{
          product,
          src,
          darkSrc,
          alt,
          priority,
          objectPosition,
          title,
          showWindowChrome,
        }}
        aspectRatio={ratio}
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
