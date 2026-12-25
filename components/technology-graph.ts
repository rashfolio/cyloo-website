import {
  MessageCircle,
  Mail,
  MessagesSquare,
  Share2,
  Database,
  Braces,
  Cloud,
  Workflow,
  Bot,
  Plug,
  UsersRound,
  Layers,
  ChartNoAxesCombined,
  Sparkles,
  Webhook,
  Network,
} from "lucide-react";
export const groups = [
  {
    side: "top",
    title: "AI Intelligence",
    nodes: [
      ["AI Models", Sparkles, "Interpret the request and suggest a next step."],
      [
        "Intelligent Agents",
        Network,
        "Coordinate a response using the available business context.",
      ],
      [
        "Business Context",
        Database,
        "Bring relevant account history into the conversation.",
      ],
    ],
  },
  {
    side: "left",
    title: "Omnichannel",
    nodes: [
      [
        "WhatsApp",
        MessageCircle,
        "Receive a customer question about an order.",
      ],
      ["Email", Mail, "Receive a purchase request from a customer."],
      [
        "Live Chat",
        MessagesSquare,
        "Bring a support question into the workspace.",
      ],
      ["Social Media", Share2, "Route a product enquiry to the right team."],
    ],
  },
  {
    side: "right",
    title: "Connectivity",
    nodes: [
      [
        "API Providers",
        Braces,
        "Receive a stock update from an external service.",
      ],
      ["Integrations", Plug, "Match incoming data to a business record."],
      ["Webhooks", Webhook, "Notify a workflow when an order changes."],
      [
        "Cloud Services",
        Cloud,
        "Supply shared information to a connected application.",
      ],
    ],
  },
  {
    side: "bottom",
    title: "Business Applications",
    nodes: [
      ["Automation", Workflow, "Check the request against a purchasing rule."],
      [
        "Intelligent Bots",
        Bot,
        "Prepare a reply for the support team to review.",
      ],
      ["CRM", UsersRound, "Attach the update to the customer record."],
      ["ERP", Layers, "Record the approved order in operations."],
      [
        "Analytics",
        ChartNoAxesCombined,
        "Show how the order changes the sales summary.",
      ],
    ],
  },
] as const;
export type NodeName = (typeof groups)[number]["nodes"][number][0];
export const flows: { title: string; steps: NodeName[] }[] = [
  {
    title: "Intelligent Customer Communication",
    steps: ["WhatsApp", "AI Models", "Intelligent Bots", "CRM"],
  },
  {
    title: "Automated Business Operations",
    steps: ["Email", "Automation", "ERP", "Analytics"],
  },
  {
    title: "Connected Business Infrastructure",
    steps: ["API Providers", "Integrations", "Business Context", "CRM"],
  },
];
export const nodes = groups.flatMap((g) =>
  g.nodes.map(([name, Icon, description], i) => ({
    name,
    Icon,
    description,
    side: g.side,
    index: i - (g.nodes.length - 1) / 2,
  })),
);
type Point = [number, number];
function corner(a: Point, b: Point, c: Point) {
  const r = Math.min(
    12,
    Math.hypot(a[0] - b[0], a[1] - b[1]) / 2,
    Math.hypot(c[0] - b[0], c[1] - b[1]) / 2,
  );
  const near = (p: Point) => b.map((v, i) => v + Math.sign(p[i] - v) * r);
  return "L" + near(a) + " Q" + b + " " + near(c);
}
// Work in CSS pixels in the untransformed SVG viewport. Fan outer
// routes around the inner elbows to keep the traces in order.
export function connect(
  node: (typeof nodes)[number],
  rect: DOMRect,
  core: DOMRect,
  box: DOMRect,
) {
  const mobile = box.width < 660;
  const vertical = mobile || node.side === "top" || node.side === "bottom";
  const sign = (
    mobile ? rect.top < core.top : node.side === "left" || node.side === "top"
  )
    ? -1
    : 1;
  const cx = box.width / 2,
    cy = box.height / 2;
  const across = vertical ? cx : cy,
    along = vertical ? cy : cx;
  const convert = (u: number, v: number): Point => (vertical ? [u, v] : [v, u]);
  const offset = mobile ? 0 : node.index * 19;
  const start = convert(
    across + offset,
    along + sign * Math.sqrt((core.width / 2) ** 2 - offset ** 2),
  );
  const x = rect.left - box.left + rect.width / 2,
    y = rect.top - box.top + rect.height / 2;
  const end: Point = mobile
    ? [x < cx ? x + rect.width / 2 : x - rect.width / 2, y]
    : vertical
      ? [x, y - (sign * rect.height) / 2]
      : [x - (sign * rect.width) / 2, y];
  const origin = vertical ? start[1] : start[0],
    dest = vertical ? end[1] : end[0];
  const bend =
    origin +
    (dest - origin) *
      (vertical
        ? 0.78 - Math.abs(node.index) * 0.1
        : 0.65 - Math.abs(node.index) * 0.16);
  const a = convert(across + offset, bend),
    b = convert(vertical ? x : y, bend);
  const d =
    "M" +
    start +
    (mobile
      ? corner(start, [cx, y], end)
      : Math.abs((vertical ? x : y) - across - offset) < 0.1
        ? ""
        : corner(start, a, b) + corner(a, b, end)) +
    "L" +
    end;
  return {
    name: node.name,
    start,
    end,
    d,
    length:
      Math.abs(dest - origin) +
      Math.abs((vertical ? end[0] : end[1]) - across - offset),
  };
}
