import { useState } from "react";
import { motion } from "framer-motion";
import {
  actions,
  invoice,
  money,
  months,
  newLead,
  records,
  sales,
  stages,
  tasks,
  type Message,
  type Screen,
  type Tools,
} from "./data";
type Props = { tools: Tools };
function Tasks({ tools: { data, update } }: Props) {
  const count = data.completed.filter(Boolean).length;
  return (
    <div className="cd-stack">
      <b aria-live="polite">
        {count} of {tasks.length} tasks complete
      </b>
      <div className="cd-progress">
        <motion.div animate={{ width: (100 * count) / tasks.length + "%" }} />
      </div>
      {tasks.map((t, i) => (
        <label key={t}>
          <input
            type="checkbox"
            checked={data.completed[i]}
            onChange={() =>
              update({
                completed: data.completed.map((v, j) => (j === i ? !v : v)),
              })
            }
          />
          {t}
        </label>
      ))}
    </div>
  );
}
function Automation({ tools: { data, update } }: Props) {
  const [i, choose] = useState(0);
  return (
    <div className="cd-stack">
      <select
        aria-label="Workflow"
        value={i}
        onChange={(e) => choose(+e.target.value)}
      >
        <option value="0">Customer follow-up</option>
        <option value="1">Project review</option>
      </select>
      <div className="cd-nodes" key={i}>
        {(i
          ? ["Project updated", "Review due", "Flag task"]
          : ["New lead", "No reply in 2 days", "Prepare reminder"]
        ).map((step, j) => (
          <motion.div
            key={step}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            transition={{ delay: j * 0.1 }}
          >
            <b>{["Trigger", "Condition", "Action"][j]}</b>
            {step}
          </motion.div>
        ))}
      </div>
      <label>
        <input
          type="checkbox"
          checked={data.automation[i]}
          onChange={() =>
            update({
              automation: data.automation.map((v, j) => (j === i ? !v : v)),
            })
          }
        />
        Enable simulation
      </label>
      No messages or reminders will be sent.
    </div>
  );
}
function Report() {
  const [start, set] = useState(0);
  return (
    <div className="cd-stack">
      <select
        aria-label="Report period"
        value={start}
        onChange={(e) => set(+e.target.value)}
      >
        <option value="0">January – June</option>
        <option value="3">April – June</option>
      </select>
      <b>
        Sample revenue ·{" "}
        {money(sales.slice(start).reduce((a, b) => a + b) * 1000)}
      </b>
      <div className="cd-bars">
        {sales.slice(start).map((n, i) => (
          <div key={n}>
            {n}k<div style={{ height: n / 20 + "em" }} />
            {months[i + start]}
          </div>
        ))}
      </div>
      June sales reached AED 128,000, up AED 24,000 (23.1%) from May.
    </div>
  );
}
function Directory({
  screen,
  tools: { data, update },
}: Props & { screen: keyof typeof records }) {
  const [q, query] = useState(""),
    [selected, select] = useState(0);
  const items = records[screen]
    .map(([label, body], i) => ({ label, body, i }))
    .filter((r) =>
      (r.label + " " + r.body).toLowerCase().includes(q.toLowerCase()),
    );
  const current = items.find((r) => r.i === selected) ?? items[0];
  return (
    <div className="cd-stack">
      <input
        aria-label={"Filter " + screen}
        placeholder={"Filter " + screen.toLowerCase()}
        value={q}
        onChange={(e) => query(e.target.value)}
      />
      {items.map((row) => (
        <button
          key={row.i}
          aria-pressed={current === row}
          onClick={() => select(row.i)}
        >
          {row.label}
        </button>
      ))}
      {current ? (
        <div className="cd-card">
          <b>{current.label}</b>
          {current.body}
          {screen === "Support" && (
            <select
              aria-label="Ticket status"
              value={data.tickets[current.i]}
              onChange={(e) =>
                update({
                  tickets: data.tickets.map((v, j) =>
                    j === current.i ? e.target.value : v,
                  ),
                })
              }
            >
              {["Open", "In progress", "Resolved"].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          )}
        </div>
      ) : (
        "No results"
      )}
    </div>
  );
}
function Pipeline({
  tools: { data, update, prompt },
  highlight,
}: Props & { highlight?: boolean }) {
  const [index, select] = useState(0);
  const lead = data.leads[index];
  return (
    <div className="cd-stack">
      <button onClick={() => prompt(actions[1][2])}>Create new lead</button>
      {data.leads.map((item, i) => (
        <button
          key={i}
          className={highlight && i === 0 ? "cd-highlight" : ""}
          aria-pressed={index === i}
          onClick={() => select(i)}
        >
          {item.company} · {item.stage} · {money(item.value)}
        </button>
      ))}
      <label>
        {lead.contact}
        <select
          aria-label="Opportunity stage"
          value={lead.stage}
          onChange={(e) =>
            update({
              leads: data.leads.map((l, j) =>
                j === index ? { ...l, stage: e.target.value } : l,
              ),
            })
          }
        >
          {stages.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
function Projects({ tools }: Props) {
  const [project, set] = useState(0);
  return (
    <div className="cd-stack">
      <select
        aria-label="Project"
        value={project}
        onChange={(e) => set(+e.target.value)}
      >
        {tools.data.projects.map((p, i) => (
          <option value={i} key={i}>
            {p}
          </option>
        ))}
      </select>
      <b>{tools.data.projects[project]}</b>
      {project === 0 ? (
        <Tasks tools={tools} />
      ) : (
        <span>Planning · No tasks assigned</span>
      )}
      <button onClick={() => tools.prompt("Create a demo project.")}>
        Create project
      </button>
    </div>
  );
}
function Module({
  screen,
  tools,
  highlight,
}: Props & { screen: Screen; highlight?: boolean }) {
  switch (screen) {
    case "Home":
      return null;
    case "Sales":
      return <Pipeline tools={tools} highlight={highlight} />;
    case "Projects":
      return <Projects tools={tools} />;
    case "Automation & AI":
      return <Automation tools={tools} />;
    case "Reports":
      return <Report />;
    case "Settings":
      return (
        <div className="cd-stack">
          <button onClick={tools.toggle}>Switch preview theme</button>
          <label>
            <input
              type="checkbox"
              checked={tools.data.reduced}
              onChange={(e) => tools.update({ reduced: e.target.checked })}
            />
            Reduce demo motion
          </label>
          <button onClick={tools.reset}>Reset demo</button>
        </div>
      );
    default:
      return <Directory screen={screen} tools={tools} />;
  }
}
export default function Panels({
  screen,
  tools,
  highlight,
  message,
  confirm,
}: Props & {
  screen: Screen;
  highlight?: boolean;
  message?: Message;
  confirm: (text: string) => void;
}) {
  return (
    <div className="cd-card">
      <strong>
        {message ? "Local simulation" : screen + " · Illustrative preview"}
      </strong>
      {message ? (
        <Response tools={tools} message={message} confirm={confirm} />
      ) : (
        <Module tools={tools} screen={screen} highlight={highlight} />
      )}
    </div>
  );
}
function Response({
  tools,
  message,
  confirm,
}: Props & { message: Message; confirm: (text: string) => void }) {
  const { data, update, go } = tools;
  const [bill, edit] = useState(() => invoice(1048 + data.invoices.length)),
    [lead, set] = useState(newLead);
  const total =
    bill.items.reduce((sum, item) => sum + Math.round(item.amount * 100), 0) /
    100;
  if (message.done)
    return (
      <>
        <b>{message.done}</b>
        {message.kind === "lead" && (
          <button onClick={() => go("Sales")}>View pipeline</button>
        )}
      </>
    );
  switch (message.kind) {
    case "invoice":
      return (
        <form
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            update({ invoices: [...data.invoices, bill] });
            confirm(bill.number + " saved in this preview · " + money(total));
          }}
        >
          <b>{bill.number} · Palm &amp; Pine Studio</b>
          <span>Fictional draft only. No tax invoice will be issued.</span>
          {bill.items.map((item, i) => (
            <div key={i} className="cd-line">
              <input
                required
                pattern=".*\S.*"
                maxLength={60}
                aria-label={"Item " + (i + 1)}
                value={item.label}
                onChange={(e) =>
                  edit({
                    ...bill,
                    items: bill.items.map((v, j) =>
                      i === j ? { ...v, label: e.target.value } : v,
                    ),
                  })
                }
              />
              <input
                aria-label={"Amount " + (i + 1)}
                type="number"
                step=".01"
                min="0.01"
                max="9999999"
                required
                value={item.amount || ""}
                onChange={(e) =>
                  edit({
                    ...bill,
                    items: bill.items.map((v, j) =>
                      i === j ? { ...v, amount: +e.target.value } : v,
                    ),
                  })
                }
              />
            </div>
          ))}
          <b>Subtotal · {money(total)}</b>
          <button>Confirm demo invoice</button>
        </form>
      );
    case "lead":
      return (
        <form
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            update({ leads: [lead, ...data.leads] });
            confirm(lead.company + " added to demo Sales");
          }}
        >
          {(["company", "contact"] as const).map((k) => (
            <label key={k}>
              {k === "company" ? "Company" : "Contact"}
              <input
                required
                pattern=".*\S.*"
                maxLength={48}
                value={lead[k]}
                onChange={(e) => set({ ...lead, [k]: e.target.value })}
              />
            </label>
          ))}
          <label>
            Estimated value (AED)
            <input
              type="number"
              required
              min={1}
              max={99999999}
              value={lead.value || ""}
              onChange={(e) => set({ ...lead, value: +e.target.value })}
            />
          </label>
          <label>
            Stage
            <select
              value={lead.stage}
              onChange={(e) => set({ ...lead, stage: e.target.value })}
            >
              {stages.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <button>Confirm demo lead</button>
        </form>
      );
    case "tasks":
      return <Tasks tools={tools} />;
    case "automation":
      return <Automation tools={tools} />;
    case "reports":
      return (
        <>
          <Report />
          <button onClick={() => go("Reports")}>Open Reports</button>
        </>
      );
    case "project":
      return (
        <>
          <b>New project · Studio concept {data.projects.length + 1}</b>
          <button
            onClick={() => {
              update({
                projects: [
                  ...data.projects,
                  "Studio concept " + (data.projects.length + 1),
                ],
              });
              confirm("Project added to demo Projects");
            }}
          >
            Confirm demo project
          </button>
        </>
      );
    case "summary":
      return (
        <>
          {data.leads.length} opportunities · {data.invoices.length} demo
          invoices · {data.completed.filter(Boolean).length} tasks complete
          <button onClick={() => go("Sales")}>Open Sales</button>
        </>
      );
    case "customers":
      return <Directory screen="Customers" tools={tools} />;
    case "search":
      return (
        <button onClick={() => tools.open("Search")}>
          Search demo modules and actions
        </button>
      );
    default:
      return (
        <>
          This preview supports selected sample workflows. Try one of these
          actions.
          {actions.slice(0, 3).map(([label, , text]) => (
            <button key={label} onClick={() => tools.prompt(text)}>
              {label}
            </button>
          ))}
        </>
      );
  }
}
