export const products = [
  {
    slug: "crm",
    name: "CRM",
    background: "cognitive",
    summary:
      "Connect customer relationships, sales pipelines and business opportunities.",
    position: "Every relationship. Every opportunity.",
    workflow:
      "Before a call, review the last conversation and where the proposal stands. Use that context to decide which deal to follow up first.",
    tag: "Build relationships. Drive growth.",
    desc: "Bring leads, customer relationships and sales workflows into one connected workspace.",
    features: [
      "Lead management",
      "Customer relationships",
      "Sales pipeline",
      "Interaction history",
    ],
    benefits: [
      "Keep new opportunities in view.",
      "Give sales teams context for each conversation.",
      "See which deals need attention.",
      "Pick up where the last conversation ended.",
    ],
  },
  {
    slug: "erp",
    name: "ERP",
    background: "violet",
    summary:
      "Bring business operations, resources and finance into a connected system.",
    position: "Clarity across every operation.",
    workflow:
      "Compare upcoming work with available resources. Review the impact on finance before committing your team to a plan.",
    tag: "Connect every business operation.",
    desc: "Unify resources, finance and everyday operations for a clearer view of your business.",
    features: [
      "Resource planning",
      "Financial workflows",
      "Operational visibility",
      "Reporting",
    ],
    benefits: [
      "Match available resources to upcoming work.",
      "Keep finance and operations aligned.",
      "Spot gaps in everyday operations.",
      "Bring business activity together for review.",
    ],
  },
  {
    slug: "e-invoicing",
    name: "E-Invoicing",
    background: "horizon",
    summary: "Simplify digital invoicing and connected financial workflows.",
    position: "Simplify every transaction.",
    workflow:
      "Follow a document from preparation through review, so finance teams can see where each invoice stands.",
    tag: "Simplify invoicing. Embrace digital compliance.",
    desc: "Streamline invoice management and prepare for the UAE electronic invoicing ecosystem.",
    features: [
      "Invoice management",
      "Financial workflows",
      "Document tracking",
      "Planned accredited ASP connectivity",
    ],
    benefits: [
      "Keep invoices organised for review.",
      "Coordinate invoice work with finance.",
      "Follow documents through the invoicing process.",
      "Prepare for future exchange through an accredited provider.",
    ],
  },
  {
    slug: "property",
    name: "Property Management",
    background: "light",
    summary:
      "Connect property operations, portfolios and management workflows.",
    position: "Connected property operations.",
    workflow:
      "Trace the steps between a tenant enquiry and a move-in. Keep lease activity in view alongside maintenance needs.",
    tag: "Manage properties. Create better experiences.",
    desc: "Connect property operations, tenant relationships, rentals and maintenance.",
    features: [
      "Property portfolio",
      "Tenant management",
      "Rental workflows",
      "Maintenance",
    ],
    benefits: [
      "See your properties together.",
      "Keep tenant relationships organised.",
      "Follow rental activity across properties.",
      "Coordinate maintenance with daily property operations.",
    ],
  },
  {
    slug: "pos",
    name: "POS",
    background: "mist",
    summary: "Create a more connected point-of-sale experience.",
    position: "Commerce without complexity.",
    workflow:
      "See how items and quantities add up at checkout. Review the transaction alongside stock and daily sales.",
    tag: "Smarter transactions. Seamless experiences.",
    desc: "Simplify retail transactions, inventory and everyday customer experiences.",
    features: [
      "Retail transactions",
      "Inventory",
      "Customer experience",
      "Business reporting",
    ],
    benefits: [
      "Keep checkout work in one place.",
      "Review stock alongside sales.",
      "Simplify everyday service at checkout.",
      "Review retail activity to inform planning.",
    ],
  },
];
export type Product = (typeof products)[number];
export const demoLinks: Record<string, string | undefined> = {
  crm: process.env.NEXT_PUBLIC_CRM_DEMO,
  erp: process.env.NEXT_PUBLIC_ERP_DEMO,
  "e-invoicing": process.env.NEXT_PUBLIC_EINVOICING_DEMO,
  property: process.env.NEXT_PUBLIC_PROPERTY_DEMO,
  pos: process.env.NEXT_PUBLIC_POS_DEMO,
};
