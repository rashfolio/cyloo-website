export const office = {
  label: "Dubai Office",
  street: "Office No. 703, Al-Zarooni Building",
  mapBuilding: "Al Zarooni Building, 71 Al Rigga Road",
  area: "Al-Rigga",
  city: "Dubai",
  country: "UAE",
  countryCode: "AE",
  box: "186904",
} as const;

export const phones = ["+971 54 169 3343", "+971 50 994 8336"].map(
  (display) => ({
    display,
    number: display.replaceAll(" ", ""),
  }),
);

export const emails = {
  general: "hello@cyloo.ai",
  sales: "sales@cyloo.ai",
  support: "support@cyloo.ai",
  finance: "finance@cyloo.ai",
} as const;

export const profiles = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/145558752/" },
  { name: "Instagram", url: "https://www.instagram.com/cyloo.ai/" },
  {
    name: "Facebook",
    url: "https://www.facebook.com/people/Cylooai/61597350720069/",
  },
  { name: "X", url: "https://x.com/cylooai" },
  { name: "Pinterest", url: "https://www.pinterest.com/cylooai/" },
  { name: "Threads", url: "https://www.threads.com/@cyloo.ai" },
] as const;

export const whatsapp =
  "https://wa.me/" +
  phones[0].number.slice(1) +
  "?text=" +
  encodeURIComponent(
    "Hello Cyloo, I would like to learn more about your UAE E-Invoicing platform and arrange a demo.",
  ).replaceAll("'", "%27");

export const interests = [
  "CRM",
  "ERP",
  "E-Invoicing",
  "Property Management",
  "POS",
  "AI and Automation",
  "Enterprise Solutions",
  "Product Demonstration",
  "Strategic Partnerships",
  "Investment Opportunities",
  "Technical Support",
  "General Enquiry",
];

export function recipient(interest: string) {
  switch (interest) {
    case "Technical Support":
      return emails.support;
    case "General Enquiry":
    case "Investment Opportunities":
      return emails.general;
    default:
      return interests.includes(interest) ? emails.sales : emails.general;
  }
}
