import { sources } from "./uae-e-invoicing-regulations";

// Server-rendered content only. Store references to public evidence, never contracts or customer records.
export type Claim = {
  claimId: string;
  displayLabel: string;
  claimType:
    "resource" | "accreditation" | "adoption" | "relationship" | "presence";
  verifiedValue: string | number | null;
  verificationStatus: "verified" | "unconfirmed";
  evidenceReference: string | null;
  lastVerifiedDate: string | null;
  logoAsset: string | null;
  logoUsagePermission: boolean;
  relationshipDescription: string;
  fallbackCopy: string;
  publishEnabled: boolean;
};
const withheld = {
  verifiedValue: null,
  verificationStatus: "unconfirmed",
  evidenceReference: null,
  lastVerifiedDate: null,
  logoAsset: null,
  logoUsagePermission: false,
  relationshipDescription: "",
  fallbackCopy: "",
  publishEnabled: false,
} as const;
function reviewed(
  claimId: string,
  displayLabel: string,
  claimType: Claim["claimType"],
  relationshipDescription: string,
  evidenceReference: string,
): Claim {
  return {
    ...withheld,
    claimId,
    displayLabel,
    claimType,
    verifiedValue: displayLabel,
    verificationStatus: "verified",
    lastVerifiedDate: "2026-12-30",
    relationshipDescription,
    evidenceReference,
    publishEnabled: true,
  };
}
export const resources: Claim[] = [
  reviewed(
    "mof",
    "UAE Ministry of Finance",
    "resource",
    "E-Invoicing regulatory framework",
    sources.portal,
  ),
  reviewed(
    "fta",
    "Federal Tax Authority",
    "resource",
    "Tax reporting authority",
    sources.fta,
  ),
  reviewed(
    "peppol",
    "Peppol",
    "resource",
    "International electronic exchange framework",
    sources.framework,
  ),
];
// A digital-government reading link only. Keep out of the invoicing directory.
export const digitalGovernment = reviewed(
  "tdra",
  "TDRA",
  "resource",
  "UAE digital government",
  "https://tdra.gov.ae/en/About/tdra-sectors/information-and-digital-government",
);
export const adoption: Claim = {
  ...withheld,
  claimId: "active-uae-e-invoicing",
  displayLabel: "UAE businesses using Cyloo E-Invoicing",
  claimType: "adoption",
  fallbackCopy: "Built for ambitious businesses across the UAE.",
};
export const pending: Claim[] = [
  "Direct ASP status",
  "Government approval",
  "FTA accreditation",
  "TDRA registration",
  "Peppol certification",
].map((displayLabel) => ({
  ...withheld,
  claimId: displayLabel.toLowerCase().replaceAll(" ", "-"),
  displayLabel,
  claimType: "accreditation",
}));
pending.push(
  {
    ...withheld,
    claimId: "offices",
    displayLabel: "International offices",
    claimType: "presence",
  },
  {
    ...withheld,
    claimId: "international",
    displayLabel: "International customers",
    claimType: "adoption",
  },
  {
    ...withheld,
    claimId: "total",
    displayLabel: "Total customers",
    claimType: "adoption",
  },
);
export const provider = reviewed(
  "asp",
  "ASP-connected infrastructure",
  "relationship",
  "Cyloo connects business invoicing and financial operations with accredited service provider infrastructure.",
  "docs/uae-e-invoicing-research.md",
);
export const base = reviewed(
  "base",
  "Dubai, UAE",
  "presence",
  "Operational base",
  "lib/contact.ts",
);
export const starline = {
  ...reviewed(
    "starline",
    "Starline Group",
    "relationship",
    "Cyloo and Starline Group bring technology, industry experience and a shared vision together to build what’s next.",
    "docs/trust.md",
  ),
  logoAsset: "/brands/starline/starline-logo.png",
  darkLogo: "/brands/starline/starline-logo-white.png",
  logoUsagePermission: true,
};
export function publishable(c: Claim) {
  return (
    c.publishEnabled &&
    c.verificationStatus === "verified" &&
    !!c.evidenceReference &&
    !!c.lastVerifiedDate &&
    (c.claimType === "adoption"
      ? typeof c.verifiedValue === "number" &&
        Number.isSafeInteger(c.verifiedValue) &&
        c.verifiedValue > 0
      : c.verifiedValue === c.displayLabel)
  );
}
export function allowedLogo(c: Claim) {
  return publishable(c) && c.logoUsagePermission && c.claimType !== "adoption"
    ? c.logoAsset
    : null;
}
export function adoptionTitle(c: Claim) {
  return c.claimType === "adoption" &&
    publishable(c) &&
    typeof c.verifiedValue === "number"
    ? c.verifiedValue.toLocaleString("en-US") + " " + c.displayLabel
    : c.fallbackCopy;
}
