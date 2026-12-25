import { origin, preview } from "@/lib/seo";
export default function robots() {
  return preview
    ? { rules: { userAgent: "*", disallow: "/" } }
    : {
        rules: { userAgent: "*", allow: "/" },
        sitemap: new URL("/sitemap.xml", origin).href,
      };
}
