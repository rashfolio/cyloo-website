import { Workspace } from "./visuals";
import Image from "next/image";
import { screenshots, asset } from "@/lib/assets";
import { products } from "@/lib/products";
type Shot = {
  product: string;
  title: string;
  priority?: boolean;
  src?: string;
  darkSrc?: string;
  alt?: string;
  objectPosition?: string;
};
type Frame = Shot & { showWindowChrome?: boolean; aspectRatio: string };
type Showcase = Partial<Frame> & {
  product: string;
  variant?: string;
  backgroundVariant?: string | null;
  caption?: string;
  secondary?: string;
};
export function AtmosphericBackdrop({ variant = "cognitive" }) {
  return <div aria-hidden="true" className={"atmosphere " + variant} />;
}
function ProductScreenshot({
  product,
  src,
  darkSrc,
  alt,
  priority,
  objectPosition,
  title,
}: Shot) {
  const entry = screenshots[product];
  const light = src ? asset(src) : entry?.light,
    dark = darkSrc ? asset(darkSrc) : entry?.dark;
  const mobile = screenshots[product + "-mobile"];
  const base = light?.available ? light : dark;
  if (!base?.available) return <Workspace product={product} title={title} />;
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
function ApplicationWindow({ showWindowChrome, aspectRatio, ...props }: Frame) {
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
  product,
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
}: Showcase) {
  const device = ["mobile", "tablet"].includes(variant);
  const ratio =
    aspectRatio ||
    (variant === "mobile"
      ? "6/13"
      : variant === "tablet" || variant === "detail"
        ? "4/3"
        : "16/10");
  return (
    <figure
      data-product={product}
      className={"showcase " + variant + (device ? " device" : "")}
    >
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
