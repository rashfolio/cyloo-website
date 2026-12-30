"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileText,
  Braces,
  Network,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  category,
  phases,
  dateLabel,
  verified,
  launch,
  milestone,
  remaining,
  sources,
  type Phase,
} from "@/lib/uae-e-invoicing-regulations";
import s from "./invoice.module.css";

export function InvoicePreview() {
  const [view, setView] = useState(0);
  const steps = [
    [FileText, "Prepare", "Start with an invoice from your finance system."],
    [Braces, "Structure", "Match each value to a machine-readable field."],
    [Network, "Exchange", "Your provider checks the data before exchange."],
  ] as const;
  return (
    <div className={s.preview}>
      <div className={s.sheet}>
        <div className={s.row}>
          <span className="logo" role="img" aria-label="Cyloo" />
          <small>Illustrative invoice</small>
        </div>
        <div className={s.total}>
          <small>Amount due</small>
          <strong>AED 1,050.00</strong>
        </div>
        <div key={view} className={s.values}>
          {[
            ["Invoice number", "ID", "INV-001"],
            ["Net amount", "TaxExclusiveAmount", "1,000.00"],
            ["VAT · 5%", "TaxAmount", "50.00"],
            ["Currency", "DocumentCurrencyCode", "AED"],
          ].map(([label, field, value]) => (
            <div className={s.row} key={field}>
              <span>{view === 1 ? <code>{field}</code> : label}</span>
              <span>
                {view === 2 && <Check aria-hidden size={15} />}
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className={s.rail} data-flow="">
        <small>Explore the invoice flow</small>
        {steps.map(([Icon, title, copy], i) => (
          <button
            type="button"
            aria-pressed={view === i}
            onClick={() => setView(i)}
            key={title}
          >
            {view === i && (
              <svg
                key={i}
                className={s.progress}
                viewBox="0 0 100 2"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path className={s.trace} d="M0 1H100" pathLength="100" />
              </svg>
            )}
            <Icon size={21} />
            <span>
              {title}
              <small>{copy}</small>
            </span>
          </button>
        ))}
        <p className={s.mobileTip}>{steps[view][2]}</p>
      </div>
    </div>
  );
}

function Clock({ group }: { group: string }) {
  const [now, setNow] = useState<number>();
  const [paused, pause] = useState(false);
  useEffect(() => {
    if (paused || group === "unsure") return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const tick = () => setNow(Date.now());
    function sync() {
      clearInterval(timer);
      if (!document.hidden) {
        tick();
        timer = setInterval(tick, 1000);
      }
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, group]);
  const event =
    now === undefined
      ? undefined
      : milestone(
          now,
          phases.filter((p) => !group || group === p.phaseId),
        );
  if (group === "unsure")
    return (
      <p>
        Scope depends on your transactions and any exclusions.{" "}
        <a href={sources.scope}>Review the Ministry’s scope rules</a> before
        choosing a phase.
      </p>
    );
  if (now === undefined)
    return <p>See all published dates in the timeline below.</p>;
  if (!event)
    return (
      <p>
        This implementation milestone has been reached.{" "}
        <a href={sources.portal}>Review current requirements</a>.
      </p>
    );
  const { phase, kind, day, time } = event;
  return (
    <div>
      <div>
        {category(phase)} · {kind}
      </div>
      <div className={s.digits} aria-hidden="true">
        {remaining(time, now).map((value, i) => (
          <span key={i}>
            <b key={value}>{value}</b>
            <small>{["Days", "Hours", "Minutes", "Seconds"][i]}</small>
          </span>
        ))}
      </div>
      <div>
        <a href={phase.sourceUrl}>{dateLabel(day)}</a> ·{" "}
        {time <= now ? "Due today" : "Until the start of the date in Dubai"}
      </div>
      <button className={s.pause} onClick={() => pause(!paused)}>
        {paused ? "Resume live countdown" : "Pause countdown"}
      </button>
    </div>
  );
}
export function Schedule({ children }: { children?: React.ReactNode }) {
  const [group, setGroup] = useState("");
  return (
    <>
      <section id="countdown" className={s.navy}>
        <div className={"wrap " + s.split}>
          <div>
            <h2>The countdown to E‑Invoicing has begun.</h2>
            <label htmlFor="business-phase">
              Find your implementation timeline
            </label>
            <select
              id="business-phase"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
            >
              <option value="">Next published milestone</option>
              {phases.map((p) => (
                <option key={p.phaseId} value={p.phaseId}>
                  {category(p)}
                </option>
              ))}
              <option value="unsure">Unsure or B2C only</option>
            </select>
          </div>
          <Clock key={group} group={group} />
        </div>
      </section>
      {children}
      <section
        className={"wrap section " + s.split}
        id="implementation-timeline"
      >
        <div>
          <span className="eyebrow">UAE implementation timeline</span>
          <h2>Know your timeline. Be ready.</h2>
          <p>
            The pilot for selected taxpayers and separate voluntary rollout
            began on {dateLabel(launch)}. For businesses, use gross income from
            your latest accounting period. ASP means Accredited Service
            Provider. Review exclusions before deciding which dates apply.
          </p>
          <p>
            <a href={sources.schedule}>Decision 244</a> ·{" "}
            <a href={sources.amendment}>Amendment 66</a>
            <br />
            Checked {dateLabel(verified)}
          </p>
        </div>
        <div className={s.schedule}>
          {phases.map((p) => (
            <button
              key={p.phaseId}
              aria-expanded={group === p.phaseId}
              onClick={() => setGroup(group === p.phaseId ? "" : p.phaseId)}
            >
              <strong>
                {category(p)}
                <ChevronDown size={16} />
              </strong>
              <span>
                Appoint an ASP<b>{dateLabel(p.aspAppointmentDeadline)}</b>
              </span>
              <span>
                Implement by<b>{dateLabel(p.mandatoryImplementationDate)}</b>
              </span>
              {group === p.phaseId && (
                <small>
                  {p.applicabilityConditions}. Confirm your scope and arrange
                  tests with an Accredited Service Provider (ASP).
                </small>
              )}
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
const systems = [
  "Manual invoices",
  "Excel or spreadsheets",
  "Accounting software",
  "ERP system",
  "Custom business software",
];
const questions = [
  [
    "What type of organisation are you?",
    ["Business", "Government entity", "Unsure"],
  ],
  [
    "What is your annual revenue range?",
    [category(phases[0]), category(phases[1]), "Unsure"],
  ],
  ["How do you currently manage invoicing?", systems],
  [
    "Which transactions do you manage?",
    [
      "Business to business",
      "Business to government",
      "Business to consumer only",
      "Multiple transaction types",
      "Unsure",
    ],
  ],
  [
    "Have you selected an Accredited Service Provider?",
    ["Yes", "No", "Currently evaluating", "Not sure"],
  ],
  [
    "How prepared is your business?",
    [
      "Ready to implement",
      "Evaluating solutions",
      "Need technical guidance",
      "Just getting started",
    ],
  ],
] as const;
function Result({ answers: a }: { answers: number[] }) {
  const phase: Phase | undefined =
    a[3] === 2 || a[3] === 4 || a[0] === 2
      ? undefined
      : a[0] === 1
        ? phases[2]
        : a[1] < 2
          ? phases[a[1]]
          : undefined;
  return (
    <>
      <h3>
        {phase ? "Potential phase · " + category(phase) : "Confirm your scope"}
      </h3>
      <p>
        {phase ? (
          <>
            For covered transactions, the ASP appointment date is{" "}
            {dateLabel(phase.aspAppointmentDeadline)} and mandatory
            implementation is {dateLabel(phase.mandatoryImplementationDate)}. If
            a date has passed, check your position promptly with your provider.
          </>
        ) : a[3] === 2 ? (
          "B2C-only activity is excluded pending a further ministerial decision. Review your position if your sales mix changes."
        ) : (
          "Confirm your organisation type, revenue and transactions before relying on a date."
        )}
      </p>
      <ul>
        <li>
          {a[2] < 2
            ? "List recurring invoice fields and check customer tax details."
            : "Export a sample from your system and map identifiers, tax and totals."}
        </li>
        <li>
          {!phase
            ? "Confirm that your transactions are covered before arranging provider onboarding."
            : a[4] === 0
              ? "Confirm your appointment and test both sending and receiving."
              : "Check current accreditation and agree onboarding steps with a provider."}
        </li>
        <li>
          {
            [
              "Rehearse corrections before launch.",
              "Compare document tracking and finance handoffs.",
              "Review your data format with an integration specialist.",
              "Assign a finance lead and document one sale.",
            ][a[5]]
          }{" "}
          Ask to see Cyloo invoice review and tracking.
        </li>
      </ul>
      <p>
        Planning guidance only.{" "}
        <a href={phase?.sourceUrl ?? sources.portal}>
          Check the official requirements
        </a>
        .
      </p>
      <a className="more" href="/e-invoicing#demo">
        Book a consultation <ArrowRight />
      </a>
    </>
  );
}
export function Readiness() {
  const [step, advance] = useState(-1);
  const [answers, save] = useState<number[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const question = questions[step];
  function go(next: number) {
    advance(next);
    box.current?.focus({ preventScroll: true });
  }
  return (
    <section className={"soft " + s.readiness} id="readiness-assessment">
      <div className={"wrap section " + s.split}>
        <div>
          <span className="eyebrow">Business readiness</span>
          <h2>Is your business E‑Invoicing ready?</h2>
          <p>
            Up to six questions, no contact details. Your answers stay on this
            page.
          </p>
        </div>
        <div ref={box} tabIndex={-1} aria-live="polite">
          {step === -1 ? (
            <Button onClick={() => go(0)}>
              Check your readiness <ArrowRight size={16} />
            </Button>
          ) : (
            <>
              {question ? (
                <>
                  <small>
                    Question {step + 1} of {questions.length}
                  </small>
                  <h3>{question[0]}</h3>
                  {question[1].map((choice, i) => (
                    <button
                      key={choice}
                      className={s.choice}
                      aria-pressed={answers[step] === i}
                      onClick={() => {
                        const next = [...answers];
                        next[step] = i;
                        save(next);
                        go(step === 0 && i === 1 ? 2 : step + 1);
                      }}
                    >
                      {choice}
                      <ArrowRight size={16} />
                    </button>
                  ))}
                </>
              ) : (
                <Result answers={answers} />
              )}
              <div>
                <button
                  className={s.back}
                  onClick={() => {
                    if (!question) save([]);
                    go(
                      !question
                        ? -1
                        : step === 2 && answers[0] === 1
                          ? 0
                          : step - 1,
                    );
                  }}
                >
                  {question ? "Back" : "Start again"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

const modules = [
  [
    "Electronic invoicing",
    "Prepare a document for review",
    "Invoice",
    "Finance review",
    "Document tracking",
  ],
  [
    "Accounting and finance",
    "Trace an open balance back to its invoice",
    "Invoice",
    "Receivables",
    "Payment",
  ],
  [
    "Sales management",
    "Follow a sale from the first quote",
    "Quotation",
    "Order",
    "Sales invoice",
  ],
  [
    "Purchase management",
    "Match a supplier bill to the original order",
    "Order",
    "Receipt",
    "Purchase invoice",
  ],
  [
    "Inventory management",
    "Check quantities before billing",
    "Item",
    "Stock ledger",
    "Delivery",
  ],
  [
    "Financial reporting",
    "Review the effect of an invoice at month end",
    "Register",
    "Ledger",
    "Statement",
  ],
  [
    "Business intelligence",
    "Investigate overdue balances",
    "Due date",
    "Ageing",
    "Follow-up",
  ],
];
export function Showcase() {
  const [active, select] = useState(0);
  const [, title, ...steps] = modules[active];
  return (
    <section id="product-platform" className={"wrap section " + s.platform}>
      <h2>
        More than an invoice. <br />A connected business.
      </h2>
      <div className={s.split}>
        <div
          role="tablist"
          aria-label="Connected finance workflows"
          aria-orientation="vertical"
        >
          {modules.map(([name], i) => (
            <button
              role="tab"
              aria-selected={active === i}
              id={"module-" + i}
              aria-controls="module-view"
              key={name}
              tabIndex={active === i ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => {
                const next = (
                  {
                    ArrowDown: (i + 1) % modules.length,
                    ArrowUp: (i + modules.length - 1) % modules.length,
                    Home: 0,
                    End: modules.length - 1,
                  } as Record<string, number>
                )[e.key];
                if (next === undefined) return;
                e.preventDefault();
                select(next);
                document.getElementById("module-" + next)?.focus();
              }}
            >
              {name}
              <ArrowRight size={17} />
            </button>
          ))}
        </div>
        <div
          id="module-view"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={"module-" + active}
        >
          <small>Illustrative workflow</small>
          <h3>{title}</h3>
          <ol key={active}>
            {steps.map((step, i) => (
              <li key={step}>
                <span>0{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <p>
            Explore this workflow with our team. Module availability and
            integration depend on your setup.
          </p>
        </div>
      </div>
    </section>
  );
}
