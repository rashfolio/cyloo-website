import { origin, preview } from "@/lib/seo";
import { products } from "@/lib/products";
export default function sitemap() {
  return preview
    ? []
    : [
        "/",
        "/contact",
        "/e-invoicing",
        ...products.map((p) => "/products/" + p.slug),
      ].map((path) => ({
        url: new URL(path, origin).href,
      }));
}
