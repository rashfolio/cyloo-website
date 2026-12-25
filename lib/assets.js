import { existsSync } from "node:fs";
import path from "node:path";

// Resolved on the server at build time. Keep the public URL list finite.
const files = {
  hero: "products/hero/cyloo-platform-desktop",
  crm: "products/crm/crm-overview",
  erp: "products/erp/erp-overview",
  "e-invoicing": "products/e-invoicing/invoicing-overview",
  property: "products/property-management/property-overview",
  pos: "products/pos/pos-overview",
  pipeline: "products/crm/crm-pipeline",
  operations: "products/erp/erp-operations",
  intelligence: "technology/connected-intelligence",
  automation: "technology/automation",
  analytics: "technology/analytics",
};
for (const key of ["crm", "erp", "e-invoicing", "property", "pos"]) {
  for (const suffix of ["detail", "mobile"])
    files[key + "-" + suffix] = files[key].replace("overview", suffix);
}
files["hero-mobile"] = "products/hero/cyloo-platform-mobile";
export function asset(src) {
  const available = Boolean(
    src?.startsWith("/images/") &&
    !src.includes("..") &&
    existsSync(path.join(process.cwd(), "public", src)),
  );
  return { src, available };
}
export const screenshots = Object.fromEntries(
  Object.entries(files).map(([key, file]) => [
    key,
    {
      light: asset("/images/" + file + ".webp"),
      dark: asset("/images/" + file + "-dark.webp"),
    },
  ]),
);
