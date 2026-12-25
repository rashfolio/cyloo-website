import {
  LayoutGrid,
  MessagesSquare,
  Users,
  Handshake,
  Send,
  LifeBuoy,
  Workflow,
  ChartNoAxesColumn,
  Store,
  FolderKanban,
  Settings,
  FileText,
  UserRoundPlus,
  CalendarDays,
  ChartNoAxesCombined,
} from "lucide-react";

export const modules = [
  ["Home", LayoutGrid, "blue"],
  ["Inbox", MessagesSquare, "blue"],
  ["Customers", Users, "purple"],
  ["Sales", Handshake, "green"],
  ["Marketing", Send, "blue"],
  ["Support", LifeBuoy, "amber"],
  ["Automation & AI", Workflow, "purple"],
  ["Reports", ChartNoAxesColumn, "green"],
  ["Store", Store, "green"],
  ["Projects", FolderKanban, "amber"],
  ["Settings", Settings, "slate"],
] as const;
export type Screen = (typeof modules)[number][0];
export const actions = [
  [
    "Create new invoice",
    FileText,
    "Create a new invoice for a demo customer.",
    "green",
  ],
  ["Create new lead", UserRoundPlus, "Create a new sales lead.", "purple"],
  [
    "Manage today's tasks",
    CalendarDays,
    "Show and organize today's tasks.",
    "blue",
  ],
  [
    "Update CRM & ERP",
    ChartNoAxesColumn,
    "Show a summary of CRM and ERP activity.",
    "amber",
  ],
  [
    "Analyse sales",
    ChartNoAxesCombined,
    "Analyse this month's demo sales performance.",
    "blue",
  ],
  [
    "Automate follow-up",
    Workflow,
    "Create a customer follow-up workflow.",
    "purple",
  ],
] as const;
export const commands = [
  ...modules.map(([label]) => ({ label, screen: label })),
  ...actions.map(([label, , prompt]) => ({ label, prompt })),
  { label: "Create project", prompt: "Create a demo project." },
];
export function intent(query: string) {
  const text = query.toLowerCase();
  if (/invoice|billing/.test(text)) return "invoice";
  if (/lead|opportunit/.test(text)) return "lead";
  if (/task|to-do/.test(text)) return "tasks";
  if (/follow.?up|automat|workflow/.test(text)) return "automation";
  if (/project/.test(text)) return "project";
  if (/summary|overview|erp/.test(text)) return "summary";
  if (/sales|revenue|report/.test(text)) return "reports";
  if (/search|find|look up/.test(text)) return "search";
  if (/customer|contact/.test(text)) return "customers";
  return "unknown";
}
export const newLead = {
  company: "Vista Works",
  contact: "Demo Contact",
  stage: "New lead",
  value: 16000,
};
export const stages = ["New lead", "Proposal", "Negotiation", "Won"];
export const tasks = [
  "High · Review the Palm & Pine brief",
  "Medium · Prepare a proposal",
  "Low · Organise project notes",
];
export const records = {
  Inbox: [
    ["Palm & Pine Studio", "Could you share the installation schedule?"],
    ["Dune Design", "Thank you for the proposal. Let’s review on Tuesday."],
  ],
  Customers: [
    ["Palm & Pine Studio", "Design services · Dubai · Studio account"],
    ["Harbour Atelier", "Retail · Abu Dhabi · Trade account"],
    ["Dune Design", "Interiors · Sharjah · Studio account"],
  ],
  Marketing: [
    ["June studio update", "120 sample recipients · 48 opens · 40% open rate"],
    ["Summer catalogue", "Draft · 64 sample recipients"],
  ],
  Support: [
    [
      "#021 · Delivery question",
      "Confirm the delivery window for the studio order.",
    ],
    [
      "#022 · Account access",
      "Review workspace permissions for a team member.",
    ],
  ],
  Store: [
    [
      "Sales planner",
      "Illustrative add-on for organising weekly opportunities.",
    ],
    ["Brief library", "Illustrative templates for collecting project briefs."],
  ],
};
export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
export const sales = [68, 92, 84, 112, 104, 128];
export const money = (n: number) =>
  "AED " + n.toLocaleString("en-GB", { maximumFractionDigits: 2 });
export type Invoice = {
  number: string;
  items: { label: string; amount: number }[];
};
export function invoice(number: number): Invoice {
  return {
    number: "DEMO-" + number,
    items: [
      { label: "Design services", amount: 6400 },
      { label: "Installation", amount: 1800 },
    ],
  };
}
export type Message = {
  id: number;
  text: string;
  kind: ReturnType<typeof intent>;
  done?: string;
  hidden?: boolean;
};
export type Popover =
  | "Workspace"
  | "Search"
  | "Create"
  | "Notifications"
  | "Profile"
  | "Attachments"
  | "Composer settings"
  | "Model setup"
  | "Voice"
  | null;
export function initialData() {
  return {
    leads: [
      {
        company: "Dune Design",
        contact: "Sample Buyer",
        stage: "Proposal",
        value: 12000,
      },
      {
        company: "Harbour Atelier",
        contact: "Demo Buyer",
        stage: "Negotiation",
        value: 18000,
      },
    ],
    invoices: [] as Invoice[],
    projects: ["Studio launch", "Catalogue refresh"],
    completed: [false, false, true],
    automation: [false, true],
    tickets: ["Open", "Open"],
    notifications: ["Project brief ready for review."],
    enter: true,
    reduced: false,
  };
}
export type Data = ReturnType<typeof initialData>;
export type Tools = {
  data: Data;
  update: (changes: Partial<Data>) => void;
  go: (screen: Screen) => void;
  prompt: (value: string) => void;
  open: (popover: Popover) => void;
  toggle: () => void;
  reset: () => void;
};
