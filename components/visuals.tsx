import {
  LayoutGrid,
  BriefcaseBusiness,
  CircleCheck,
  CalendarCheck,
  Users,
  Layers,
  ReceiptText,
  Building2,
  ShoppingBag,
  CalendarDays,
  ArrowUpRight,
  Clock3,
  Coffee,
  CupSoda,
  Croissant,
  Check,
  GitBranch,
  FileCheck2,
  Mail,
  ArrowRight,
  ChartNoAxesCombined,
} from "lucide-react";
import { products } from "@/lib/products";

const icons = [Users, Layers, ReceiptText, Building2, ShoppingBag];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const income = [68, 92, 84, 112, 104, 128];
const costs = [45, 56, 51, 64, 61, 76];
function RevenueChart({ bars = false }: { bars?: boolean }) {
  const series = (data: number[]) =>
    data.map((n, i) => i * 100 + "," + (150 - n)).join(" ");
  return (
    <div className="plot">
      <div className="scale">
        {[150, 100, 50, 0].map((n) => (
          <span key={n}>{n}k</span>
        ))}
      </div>
      <svg viewBox="0 0 500 150" preserveAspectRatio="none">
        {[0, 50, 100, 150].map((y) => (
          <path
            key={y}
            d={"M0 " + y + "h500"}
            stroke="var(--line)"
            strokeDasharray="4 4"
          />
        ))}
        {[income, costs].map((data, i) => (
          <g key={i} color={i ? "#31b98c" : "#5264ee"}>
            {bars ? (
              data.map((n, j) => (
                <rect
                  key={j}
                  x={j * 85 + 14 + i * 24}
                  y={150 - n}
                  width="21"
                  height={n}
                  rx="3"
                  fill="currentColor"
                />
              ))
            ) : (
              <>
                <polygon
                  points={"0,150 " + series(data) + " 500,150"}
                  fill="currentColor"
                  opacity=".075"
                />
                <polyline
                  points={series(data)}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
                {data.map((n, j) => (
                  <circle
                    key={j}
                    cx={j * 100}
                    cy={150 - n}
                    r="4"
                    fill="currentColor"
                    stroke="var(--paper)"
                    strokeWidth="2"
                  />
                ))}
              </>
            )}
          </g>
        ))}
      </svg>
      <div className="months">
        {months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}
function SalesActivity() {
  return (
    <div className="salesActivity">
      <b>Sales activity</b>
      <strong>AED {pipelineTotal},000</strong>
      <span>6 open opportunities</span>
      <div className="stageTrack">
        <i />
        <i />
        <i />
      </div>
      {["New leads", "Proposals", "Negotiations"].map((stage, i) => (
        <div key={stage} className="share">
          {stage}
          <b>{stageTotals[i]}k</b>
        </div>
      ))}
      <div className="nextCall">
        <CalendarCheck />
        <div>
          <b>Vista Works</b>
          <span>Proposal review · 25 Jun</span>
        </div>
      </div>
    </div>
  );
}
function Finance({ erp = false }: { erp?: boolean }) {
  return (
    <>
      <div className="kpis">
        {[
          ["Revenue", "128,000", "23.1"],
          ["Expenses", "76,000", "24.6"],
          ["Net income", "52,000", "20.9"],
        ].map(([label, value, change], i) => (
          <div key={label}>
            <span>{label}</span>
            <strong>
              <small>AED</small> {value}
            </strong>
            <div>
              <span className={i === 1 ? "neutralChange" : "increase"}>
                <ArrowUpRight />
                {change}%
              </span>{" "}
              vs May
            </div>
          </div>
        ))}
      </div>
      <div className="reports">
        <div>
          <b>{erp ? "Income and expenses" : "Financial performance"}</b>
          <div className="legend">
            AED <span>Revenue</span>
            <span>Expenses</span>
          </div>
          <RevenueChart bars={erp} />
        </div>
        {!erp ? (
          <SalesActivity />
        ) : (
          <div>
            <b>June expenses</b>
            <div className="donut">
              <b>
                76k
                <small>AED</small>
              </b>
            </div>
            {["Purchases", "Payroll", "Other"].map((n, i) => (
              <div className="share" key={n}>
                {n}
                <b>{[50, 30, 20][i]}%</b>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="ledger">
        <b>{erp ? "Purchase orders" : "Recent invoices"}</b>
        {["Palm & Pine", "Harbour Studio", "Northline"].map((n, i) => (
          <div key={n}>
            {erp ? "PO" : "INV"}-10{48 - i}
            <b>{n}</b>
            <span>{28 - i} Jun</span>
            <strong>AED {["8,200", "6,400", "3,750"][i]}</strong>
            <span>{erp ? "Received" : i === 1 ? "Due" : "Paid"}</span>
          </div>
        ))}
      </div>
    </>
  );
}
const deals = [
  ["Palm & Pine", "Harbour Studio"],
  ["Vista Works", "Saha Design"],
  ["Northline", "Bay Atelier"],
];
function dealAmount(stage: number, index: number) {
  return 12 + stage * 4 + index * 2;
}
const stageTotals = deals.map((names, stage) =>
  names.reduce((total, _, index) => total + dealAmount(stage, index), 0),
);
const pipelineTotal = stageTotals.reduce((sum, value) => sum + value, 0);
function PipelineBoard() {
  return (
    <div className="pipeline">
      {["New lead", "Proposal", "Negotiation"].map((stage, i) => (
        <div key={stage}>
          <b>{stage} · 2</b>
          {deals[i].map((name, j) => (
            <div key={name}>
              <span className="avatar">{name[0]}</span>
              <b>{name}</b>
              <strong>AED {dealAmount(i, j)},000</strong>
              <span>
                <Clock3 />
                {j ? " Call" : " Review"} · {24 + i + j} Jun
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
function InvoicePreview() {
  return (
    <div className="invoice">
      <div>
        <ReceiptText />
        <b>Invoice #1048</b>
        <span>Paid</span>
      </div>
      <p>
        Bill to <b>Palm &amp; Pine</b>28 June
      </p>
      {[
        ["Design services", "6,400"],
        ["Installation", "1,800"],
        ["Total paid", "8,200"],
      ].map(([n, v]) => (
        <div key={n}>
          {n}
          <b>AED {v}</b>
        </div>
      ))}
    </div>
  );
}
function Properties() {
  return (
    <div className="properties">
      {["Creek House", "Dune Heights"].map((name, i) => (
        <div key={name}>
          <div className="building">
            <i />
            <i />
            <i />
          </div>
          <b>{name}</b>
          <span>{i ? "36 of 40" : "18 of 20"} units occupied</span>
          <div className="occupancy" />
          <span>
            {i ? "Lease review" : "Maintenance"} · {26 + i} Jun
          </span>
        </div>
      ))}
    </div>
  );
}
function Checkout() {
  return (
    <div className="checkout">
      <div>
        {(
          [
            [Coffee, "Flat white", 18],
            [Croissant, "Croissant", 12],
            [CupSoda, "Iced tea", 16],
            [Coffee, "Espresso", 10],
          ] as const
        ).map(([Icon, name, price]) => (
          <div key={name}>
            <Icon />
            <b>{name}</b>AED {price}
          </div>
        ))}
      </div>
      <div>
        <b>Order #108</b>
        <span>2 × Flat white</span>AED 36<span>1 × Croissant</span>AED 12
        <hr />
        Total<strong>AED 48</strong>
      </div>
    </div>
  );
}
const activity: Record<string, string[]> = {
  pipeline: [
    "Palm & Pine · New enquiry",
    "Brief received",
    "Discovery call",
    "Proposal review",
  ],
  operations: [
    "June purchasing",
    "Stock review",
    "Purchase order · AED 8,200",
    "Delivery received",
  ],
  "crm-detail": [
    "Vista Works · AED 16,000",
    "Initial enquiry",
    "Proposal shared",
    "Follow-up call",
  ],
  "erp-detail": [
    "Resource planning",
    "Review workload",
    "Allocate capacity",
    "Team review",
  ],
  "e-invoicing-detail": [
    "Invoice #1048 · AED 8,200",
    "Draft prepared",
    "Document reviewed",
    "Payment recorded",
  ],
  "property-detail": [
    "Creek House · Unit 204",
    "Tenant enquiry",
    "Lease review",
    "Move-in inspection",
  ],
  "pos-detail": [
    "Order #108 · AED 48",
    "Items selected",
    "Order confirmed",
    "Payment received",
  ],
  intelligence: [
    "Sales review",
    "Review pipeline",
    "Identify priority deals",
    "Plan follow-ups",
  ],
};
function StoryFocus({ product }: { product: string }) {
  if (product === "pipeline")
    return (
      <div className="profile">
        <span className="initials">PP</span>
        <div>
          <b>Palm &amp; Pine</b>
          <span>New lead · Discovery call</span>
        </div>
        <strong>AED 12,000</strong>
      </div>
    );
  if (product === "operations")
    return (
      <div className="profile">
        <BriefcaseBusiness />
        <div>
          <b>PO-1048</b>
          <span>Purchasing · 28 June</span>
        </div>
        <strong>AED 8,200</strong>
      </div>
    );
  return (
    <div className="profile">
      <CircleCheck />
      <div>
        <b>Pipeline review</b>
        <span>6 open opportunities</span>
      </div>
      <strong>AED {pipelineTotal},000</strong>
    </div>
  );
}
function WorkflowDetail({ product }: { product: string }) {
  if (product === "operations")
    return (
      <div className="purchaseSteps">
        {activity.operations.slice(1).map((step, i) => (
          <div key={step}>
            <span>{[24, 26, 28][i]} Jun</span>
            <Check />
            <b>{step}</b>
          </div>
        ))}
      </div>
    );
  if (product === "intelligence")
    return (
      <div className="opportunities">
        {stageTotals.map((value, i) => (
          <div key={i}>
            <span>{["New leads", "Proposals", "Negotiations"][i]}</span>
            <i
              style={{ width: (value / Math.max(...stageTotals)) * 100 + "%" }}
            />
            <b>{value}k</b>
          </div>
        ))}
        <div className="nextCall">
          <CalendarCheck />
          Next review · Vista Works
        </div>
      </div>
    );
  return <Timeline data={activity[product] || activity.intelligence} />;
}
function Timeline({ data }: { data: string[] }) {
  return (
    <div className="timeline">
      <strong>{data[0]}</strong>
      {data.slice(1).map((step, i) => (
        <div key={step}>
          <Check />
          {step}
          <span>Step {i + 1}</span>
        </div>
      ))}
    </div>
  );
}
const labels: Record<string, string> = {
  hero: "Business overview",
  crm: "Sales pipeline",
  erp: "Finance overview",
  "e-invoicing": "Invoices",
  property: "Property portfolio",
  pos: "Point of sale",
};
export function Workspace({
  product,
  title,
}: {
  product: string;
  title: string;
}) {
  const main = product === "hero",
    finance = main || product === "erp";
  const name = labels[product] || title;
  return (
    <div
      className={
        "workspace " + (main ? "command" : "") + (finance ? " financial" : "")
      }
      role="img"
      aria-label={
        "Illustrative " +
        name +
        " workspace with fictional sample data. " +
        (finance
          ? "June revenue AED 128,000 and expenses AED 76,000."
          : activity[product]?.join(". ") || "")
      }
    >
      {main && (
        <div className="rail">
          <span className="logo" />
          <span className="selected">
            <LayoutGrid />
            Overview
          </span>
          <small>Applications</small>
          {products.map((p, i) => {
            const Icon = icons[i];
            return (
              <span key={p.slug}>
                <Icon />
                {p.name}
              </span>
            );
          })}
          <span>
            <ChartNoAxesCombined />
            Reports
          </span>
        </div>
      )}
      <div className="desk">
        <div className="topbar">
          <b>{name}</b>
          <span>Concept · Sample data</span>
          {finance && (
            <span className="date">
              <CalendarDays />
              June 2026
            </span>
          )}
        </div>
        {finance ? (
          <Finance erp={!main} />
        ) : product === "crm" ? (
          <PipelineBoard />
        ) : product === "e-invoicing" ? (
          <InvoicePreview />
        ) : product === "property" ? (
          <Properties />
        ) : product === "pos" ? (
          <Checkout />
        ) : (
          <>
            {["pipeline", "operations", "intelligence"].includes(product) && (
              <StoryFocus product={product} />
            )}
            <WorkflowDetail product={product} />
          </>
        )}
      </div>
    </div>
  );
}
export function TechnologyArt({ id }: { id: string }) {
  if (id === "ai")
    return (
      <svg
        className="networkArt"
        viewBox="0 0 520 340"
        role="img"
        aria-label="Signals converging into a connected network"
      >
        <defs>
          <linearGradient id="signal">
            <stop stopColor="#5bf3c8" />
            <stop offset=".52" stopColor="#668afa" />
            <stop offset="1" stopColor="#c09cff" />
          </linearGradient>
        </defs>
        {Array.from({ length: 37 }, (_, i) => {
          const y = 26 + i * 8,
            end = 170 + Math.round(134 * Math.sin(i * 0.68));
          return (
            <g key={i} stroke="url(#signal)" fill="none">
              <path
                d={
                  "M24 " +
                  y +
                  " C180 " +
                  y +
                  " 150 " +
                  (315 - y) +
                  " 260 170 S400 " +
                  end +
                  " 496 " +
                  end
                }
                opacity=".57"
              />
              <circle cx="24" cy={y} r="2" fill="#5bf3c8" />
              <circle cx="496" cy={end} r="2" fill="#bda8ff" />
            </g>
          );
        })}
        <circle cx="260" cy="170" r="38" fill="#10142b" stroke="#809aff" />
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse
            key={i}
            cx="260"
            cy="170"
            rx="32"
            ry="13"
            fill="none"
            stroke="#8ab9ff"
            opacity=".67"
            transform={"rotate(" + i * 15 + " 260 170)"}
          />
        ))}
        <circle cx="260" cy="170" r="6" fill="#66efca" />
      </svg>
    );
  if (id === "automation")
    return (
      <div className="workflow">
        {(
          [
            [Mail, "Enquiry"],
            [GitBranch, "Review"],
            [FileCheck2, "Follow-up"],
          ] as const
        ).map(([Icon, n], i) => (
          <div key={n}>
            {i > 0 && <ArrowRight />}
            <Icon />
            {n}
          </div>
        ))}
      </div>
    );
  return (
    <div className="analytics">
      <span>Sample revenue · Jan–Jun · AED</span>
      <div>
        {income.map((v, i) => (
          <span key={i} style={{ height: v * 0.62 + "%" }}>
            {v}k
          </span>
        ))}
      </div>
    </div>
  );
}
