export const sources = {
  portal: "https://mof.gov.ae/en/about-us/initiatives/einvoicing/",
  schedule:
    "https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-No.-244-of-2025-on-the-Implementation-of-the-Electronic-Invoicing-System.pdf",
  amendment:
    "https://mof.gov.ae/wp-content/uploads/2026/05/Ministerial-Resolution-No.-66-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-244-of-2025-Regarding-the-Implementation-of-the-Electronic-Invoicing-System-En-20260514.pdf",
  scope:
    "https://mof.gov.ae/wp-content/uploads/2026/12/Ministerial-Decision-No.-243-of-2025-and-its-amendments-%E2%80%93-Consolidated-version-En.pdf",
  fta: "https://tax.gov.ae/en/media.centre/News/federal.tax.authority.calls.on.persons.subject.to.einvoicing.to.comply.wit.the.prescribed.legal.deadlines.and.avoid.administrative.penalties.aspx",
  penalties:
    "https://mof.gov.ae/en/news/mof-announces-updated-administrative-penalties-related-to-the-uae-einvoicing-system-to-enhance-clarity-and-support-business-compliance/",
  spec: "https://docs.peppol.eu/poac/ae/v1.0.5/pint-ae/specialized-release-notes/",
  framework: "https://peppol.org/peppol-interoperability-framework/",
  fields:
    "https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoice-Mandatory-Field-Requirements.pdf",
} as const;
export const verified = "2026-12-30";
export const launch = "2026-07-01";
export const threshold = "AED 50 million";
const original = {
  sourceUrl: sources.schedule,
  sourcePublicationDate: "2025-09-29",
  lastVerifiedDate: verified,
};
export const phases = [
  {
    ...original,
    phaseId: "large",
    phaseName: "Phase 1",
    businessCategory: "Business",
    revenueThreshold: threshold + " or more",
    applicabilityConditions: "In-scope business at or above the threshold",
    aspAppointmentDeadline: "2026-10-30",
    mandatoryImplementationDate: "2027-01-01",
    sourceUrl: sources.amendment,
    sourcePublicationDate: "2026-05-10",
  },
  {
    ...original,
    phaseId: "small",
    phaseName: "Phase 2",
    businessCategory: "Business",
    revenueThreshold: "Below " + threshold,
    applicabilityConditions: "In-scope business below the threshold",
    aspAppointmentDeadline: "2027-03-31",
    mandatoryImplementationDate: "2027-07-01",
  },
  {
    ...original,
    phaseId: "public",
    phaseName: "Government",
    businessCategory: "Government entity",
    revenueThreshold: null,
    applicabilityConditions: "Government entity with covered transactions",
    aspAppointmentDeadline: "2027-03-31",
    mandatoryImplementationDate: "2027-10-01",
  },
] as const;
export type Phase = (typeof phases)[number];
export function category(p: Phase) {
  return p.revenueThreshold ?? p.businessCategory;
}
const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dubai",
  dateStyle: "long",
});
export const dubaiStart = (day: string) => Date.parse(day + "T00:00:00+04:00");
export const dateLabel = (day: string) => format.format(dubaiStart(day));
export function milestone(now: number, scope: readonly Phase[] = phases) {
  return scope
    .flatMap((phase) =>
      [phase.aspAppointmentDeadline, phase.mandatoryImplementationDate].map(
        (day, i) => ({
          phase,
          day,
          kind: i ? "Mandatory implementation" : "Appoint an ASP",
          time: dubaiStart(day),
        }),
      ),
    )
    .filter(
      (m) =>
        m.time > now ||
        (m.kind === "Appoint an ASP" &&
          now < m.time + 86400000 &&
          now >= m.time),
    )
    .sort((a, b) => a.time - b.time)[0];
}
export function remaining(time: number, now: number) {
  const s = Math.max(0, Math.ceil((time - now) / 1000));
  return [
    Math.floor(s / 86400),
    Math.floor(s / 3600) % 24,
    Math.floor(s / 60) % 60,
    s % 60,
  ].map((n) => String(n).padStart(2, "0"));
}
