"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUp,
  Bell,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Mic,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Sun,
  X,
} from "lucide-react";
import {
  actions,
  commands,
  initialData,
  intent,
  modules,
  newLead,
  type Message,
  type Popover,
  type Screen,
  type Tools,
} from "./data";
import "./demo.css";

const Panels = dynamic(() => import("./panels"), {
  loading: () => <div role="status">Opening preview…</div>,
});
const times = [1800, 800, 1200, 700, 2200, 2200, 1800];
const transition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };
export function CylooInteractiveProductExperience() {
  const [version, change] = useState(0);
  return <Demo key={version} reset={() => change((v) => v + 1)} />;
}

function Demo({ reset }: { reset: () => void }) {
  const root = useRef<HTMLDivElement>(null),
    scroller = useRef<HTMLDivElement>(null),
    input = useRef<HTMLTextAreaElement>(null),
    trigger = useRef<HTMLElement | null>(null);
  const [screen, navigate] = useState<Screen>("Home"),
    [panel, show] = useState<Popover>(null);
  const [theme, colour] = useState<"dark" | "light" | undefined>(),
    [compact, collapse] = useState(false),
    [drawer, slide] = useState(false);
  const [data, setData] = useState(initialData),
    [text, type] = useState(""),
    [history, record] = useState<Message[]>([]),
    [waiting, wait] = useState(false);
  const [tour, step] = useState(-1),
    [running, play] = useState(false),
    [visible, visibility] = useState(true);
  const [small, size] = useState(false);
  useEffect(() => {
    const observer = new ResizeObserver(([e]) => {
      const mobile = e.contentRect.width <= 900;
      size(mobile);
      if (!mobile) slide(false);
      else collapse(false);
    });
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);
  const current = history.at(-1);
  const systemReduced = useReducedMotion(),
    reduced = systemReduced || data.reduced;
  const inView = useInView(root, { amount: 0.2 });
  const popup = useRef<HTMLDivElement>(null);
  const [toast, notify] = useState("");
  function stop() {
    if (tour !== -1) {
      step(-1);
      play(false);
    }
  }
  function close() {
    show(null);
    if (trigger.current?.isConnected)
      trigger.current.focus({ preventScroll: true });
  }
  function open(p: Popover) {
    if (!panel) trigger.current = document.activeElement as HTMLElement;
    show(p);
  }
  function home() {
    navigate("Home");
    slide(false);
    show(null);
    record((h) => h.map((m) => ({ ...m, hidden: true })));
    wait(false);
  }
  function dismissDrawer() {
    slide(false);
    requestAnimationFrame(() =>
      root.current
        ?.querySelector<HTMLButtonElement>(".cd-toggle")
        ?.focus({ preventScroll: true }),
    );
  }
  function go(s: Screen) {
    if (s === "Home") home();
    else {
      navigate(s);
      slide(false);
      show(null);
    }
    requestAnimationFrame(() =>
      scroller.current?.focus({ preventScroll: true }),
    );
  }
  const focusNext = useRef(false);
  const attachInput = useCallback((node: HTMLTextAreaElement | null) => {
    input.current = node;
    if (node && focusNext.current) {
      node.focus({ preventScroll: true });
      focusNext.current = false;
    }
  }, []);
  function prompt(value: string) {
    home();
    type(value);
    if (input.current) input.current.focus({ preventScroll: true });
    else focusNext.current = true;
  }
  function toggle() {
    colour(
      (theme ?? document.documentElement.dataset.theme) === "dark"
        ? "light"
        : "dark",
    );
  }
  const tools: Tools = {
    data,
    update: (changes) => setData((d) => ({ ...d, ...changes })),
    go,
    prompt,
    open,
    toggle,
    reset,
  };
  const submit = useCallback(
    (value: string) => {
      if (!value.trim() || waiting) return;
      if (scroller.current?.contains(document.activeElement))
        scroller.current.focus({ preventScroll: true });
      record((list) => [
        ...list,
        { id: list.length, text: value.trim(), kind: intent(value) },
      ]);
      type("");
      wait(true);
    },
    [waiting],
  );
  function confirm(done: string) {
    record((h) => h.map((m) => (m.id === current?.id ? { ...m, done } : m)));
    setData((d) => ({ ...d, notifications: [done, ...d.notifications] }));
    notify(done);
  }
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => notify(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    if (!waiting || tour !== -1) return;
    const timer = setTimeout(() => wait(false), 650);
    return () => clearTimeout(timer);
  }, [waiting, tour]);
  useEffect(() => {
    const onVisibility = () => visibility(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);
  useEffect(() => {
    if (!panel && !drawer) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) {
        show(null);
        slide(false);
      }
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [panel, drawer]);
  useEffect(() => {
    if (panel)
      popup.current
        ?.querySelector<HTMLElement>("input,button")
        ?.focus({ preventScroll: true });
  }, [panel]);
  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [screen, current?.id, waiting, current?.done]);
  function start() {
    if (tour >= 0) {
      play(!running);
      return;
    }
    if (text || waiting || (current && !current.hidden && !current.done))
      return;
    home();
    root.current?.querySelector(".cd-chips")?.scrollTo(0, 0);
    step(0);
    play(true);
  }
  useEffect(() => {
    if (!running || tour < 0 || !visible || !inView) return;
    const timer = setTimeout(() => {
      const next = tour + 1;
      if (next === 2) type(actions[1][2]);
      if (next === 3) submit(actions[1][2]);
      if (next === 4) wait(false);
      if (next === 5) {
        setData((d) => ({
          ...d,
          leads: [newLead, ...d.leads],
          notifications: [
            "Vista Works added to demo Sales",
            ...d.notifications,
          ],
        }));
        navigate("Sales");
      }
      if (next === times.length) {
        play(false);
        step(-1);
      } else step(next);
    }, times[tour]);
    return () => clearTimeout(timer);
  }, [tour, running, inView, visible, submit]);
  const localHome = screen === "Home" && (!current || current.hidden);
  const canPlay =
    tour >= 0 ||
    (!text && !waiting && (!current || current.hidden || current.done));

  return (
    <MotionConfig
      reducedMotion={data.reduced ? "always" : "user"}
      transition={transition}
    >
      <div
        className="cyloo-demo"
        ref={root}
        data-mode={theme}
        data-still={reduced || undefined}
      >
        <motion.div
          className={
            "cd-frame" +
            (compact ? " cd-compact" : "") +
            (drawer ? " cd-drawer" : "")
          }
          role="region"
          aria-label="Cyloo CRM interactive preview"
          onBlurCapture={(e) => {
            if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
              slide(false);
              show(null);
            }
          }}
          initial={{ opacity: 0.8, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onPointerDownCapture={stop}
          onWheelCapture={stop}
          onKeyDownCapture={(e) => {
            stop();
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
              e.preventDefault();
              open("Search");
            }
            if (e.key === "Escape") {
              if (panel) close();
              else if (drawer) dismissDrawer();
            }
            if (panel && e.key === "Tab") {
              const items = popup.current?.querySelectorAll<HTMLElement>(
                "button:not(:disabled),input,select",
              );
              if (!items?.length) return;
              if (e.shiftKey && document.activeElement === items[0]) {
                e.preventDefault();
                items[items.length - 1].focus();
              } else if (
                !e.shiftKey &&
                document.activeElement === items[items.length - 1]
              ) {
                e.preventDefault();
                items[0].focus();
              }
            }
          }}
        >
          <aside className="cd-side" aria-label="Demo sidebar">
            <div className="cd-brand">
              <button aria-label="Cyloo CRM Home" onClick={() => go("Home")}>
                <span className="cd-logo" />
              </button>
              <button
                className="cd-mobile"
                aria-label="Close sidebar"
                onClick={dismissDrawer}
              >
                <X />
              </button>
            </div>
            <button
              className="cd-workspace"
              title="Cyloo Demo Workspace"
              aria-expanded={panel === "Workspace"}
              onClick={() => open("Workspace")}
            >
              <span className="cd-avatar">CD</span>
              <span>
                <b>Cyloo Demo Workspace</b>
                <small>Free · member</small>
              </span>
              <ChevronsUpDown />
            </button>
            <nav aria-label="CRM modules">
              {modules.map(([name, Icon, tone]) => (
                <motion.button
                  key={name}
                  title={name}
                  aria-label={name}
                  aria-current={name === screen ? "page" : undefined}
                  whileTap={reduced ? {} : { scale: 0.985 }}
                  onClick={() => go(name)}
                >
                  {screen === name && (
                    <motion.span
                      className="cd-active"
                      layoutId={reduced ? undefined : "crm-current"}
                    />
                  )}
                  <span className={"cd-icon " + tone}>
                    <Icon />
                  </span>
                  <span>{name}</span>
                  <ChevronRight />
                </motion.button>
              ))}
            </nav>
          </aside>
          {drawer && (
            <div className="cd-scrim cd-mobile" onClick={dismissDrawer} />
          )}
          <div className="cd-main" inert={drawer}>
            <div className="cd-top">
              <button
                className="cd-toggle"
                aria-label="Toggle demo sidebar"
                aria-expanded={small ? drawer : !compact}
                onClick={() => {
                  if (root.current!.clientWidth <= 900) {
                    slide(true);
                    requestAnimationFrame(() =>
                      root.current
                        ?.querySelector<HTMLButtonElement>(".cd-brand button")
                        ?.focus(),
                    );
                  } else collapse(!compact);
                }}
              >
                {compact ? <PanelLeftOpen /> : <PanelLeftClose />}
              </button>
              <button
                className="cd-search"
                aria-label="Ask CYLOO anything, @ context, / for commands ⌘K · Search demo workspace"
                aria-expanded={panel === "Search"}
                onClick={() => open("Search")}
              >
                <Search />
                <span>Ask CYLOO anything, @ context, / for commands</span>
                <kbd>⌘K</kbd>
              </button>
              <button
                className="cd-create"
                aria-label="Create"
                aria-expanded={panel === "Create"}
                onClick={() => open("Create")}
              >
                <Plus />
                <span>Create</span>
              </button>
              <button
                className="cd-square"
                aria-label="Toggle demo theme"
                onClick={toggle}
              >
                <Sun className="cd-day" />
                <Moon className="cd-night" />
              </button>
              <button
                className="cd-square cd-bell"
                aria-label="Notifications"
                aria-expanded={panel === "Notifications"}
                onClick={() => open("Notifications")}
              >
                <Bell />
              </button>
              <button
                className="cd-profile"
                title="Demo profile"
                aria-expanded={panel === "Profile"}
                onClick={() => open("Profile")}
              >
                <span className="cd-avatar">
                  <span aria-hidden="true">D</span>
                  <span className="sr-only">Demo profile</span>
                </span>
                <span>
                  Demo User <small>demo@example.com</small>
                </span>
              </button>
            </div>
            <div className="cd-scroll" tabIndex={-1} ref={scroller}>
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={
                    localHome
                      ? "home"
                      : screen === "Home"
                        ? "reply" + current?.id
                        : screen
                  }
                  className={localHome ? "cd-home" : "cd-page"}
                  initial={{ opacity: 0.4, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: reduced ? 0 : 0.16 }}
                >
                  {localHome ? (
                    <>
                      <div className="cd-logo" />
                      <h2>What would you like to create or do today?</h2>
                      <div className="cd-composer">
                        <textarea
                          ref={attachInput}
                          aria-label="Demo prompt"
                          autoComplete="off"
                          spellCheck={false}
                          maxLength={1000}
                          value={text}
                          onChange={(e) => {
                            stop();
                            type(e.target.value);
                          }}
                          placeholder="Describe what you want to create, update or analyse..."
                          onKeyDown={(e) => {
                            if (
                              e.key === "Enter" &&
                              !e.shiftKey &&
                              data.enter &&
                              !e.nativeEvent.isComposing
                            ) {
                              e.preventDefault();
                              submit(text);
                            }
                          }}
                        />
                        <div>
                          <button
                            aria-label="Demo attachments"
                            onClick={() => open("Attachments")}
                          >
                            <Plus />
                          </button>
                          <button
                            aria-label="Composer settings"
                            onClick={() => open("Composer settings")}
                          >
                            <Settings />
                          </button>
                          <button
                            className="cd-model"
                            onClick={() => open("Model setup")}
                          >
                            Model setup
                          </button>
                          <button
                            aria-label="Simulate voice"
                            onClick={() => open("Voice")}
                          >
                            <Mic />
                          </button>
                          <motion.button
                            className="cd-send"
                            aria-label="Submit demo prompt"
                            disabled={!text.trim() || waiting}
                            onClick={() => submit(text)}
                            whileTap={reduced ? {} : { scale: 0.94 }}
                          >
                            <ArrowUp />
                          </motion.button>
                        </div>
                      </div>
                      <QuickActions
                        choose={prompt}
                        highlight={tour === 1}
                        reduced={!!reduced}
                      />
                      <div className="cd-usage">
                        {history.length > 0 ? "Simulated · " : ""}
                        {history.length} requests today　
                        {history.reduce(
                          (n, m) => n + Math.ceil(m.text.length / 4),
                          0,
                        )}{" "}
                        tokens today
                      </div>
                    </>
                  ) : (
                    <>
                      <button className="cd-back" onClick={home}>
                        ‹ Back to Home
                      </button>
                      {screen === "Home" && (
                        <div className="cd-message">{current?.text}</div>
                      )}
                      {waiting && screen === "Home" ? (
                        <div role="status">Simulating request…</div>
                      ) : (
                        <Panels
                          tools={tools}
                          screen={screen}
                          highlight={tour === 6}
                          message={screen === "Home" ? current : undefined}
                          confirm={confirm}
                        />
                      )}
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          {panel && (
            <div
              className="cd-scrim"
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
            >
              <motion.div
                className="cd-popup"
                role="dialog"
                aria-modal="true"
                aria-label={panel}
                ref={popup}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <strong>{panel}</strong>
                <Popup key={panel} name={panel} tools={tools} close={close} />
                <button onClick={close}>Close</button>
              </motion.div>
            </div>
          )}
          <div role="status" className="cd-status">
            {toast && (
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {toast}
              </motion.span>
            )}
          </div>
        </motion.div>
        <div className="cd-controls">
          <span>Interactive product preview · Local simulation</span>
          <button disabled={!canPlay} onClick={start}>
            {running ? <Pause /> : <Play />}
            {running ? "Pause" : tour >= 0 ? "Resume" : "Play demo"}
          </button>
          <button onClick={reset}>
            <RotateCcw />
            Reset demo
          </button>
        </div>
      </div>
    </MotionConfig>
  );
}
function QuickActions({
  choose,
  highlight,
  reduced,
}: {
  choose: (text: string) => void;
  highlight: boolean;
  reduced: boolean;
}) {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (highlight) {
      const strip = row.current,
        lead = strip?.children[1];
      if (strip && lead)
        strip.scrollLeft = Math.max(
          0,
          lead.getBoundingClientRect().right -
            strip.getBoundingClientRect().right +
            4,
        );
    }
  }, [highlight]);
  const [ends, mark] = useState([true, false]);
  function move(dir: number) {
    row.current?.scrollBy({
      left: dir * row.current.clientWidth * 0.72,
      behavior: reduced ? "instant" : "smooth",
    });
  }
  return (
    <>
      <div className="cd-quick">
        <b>Quick actions</b>
        <button
          aria-label="Previous quick actions"
          disabled={ends[0]}
          onClick={() => move(-1)}
        >
          <ChevronLeft />
        </button>
        <button
          aria-label="Next quick actions"
          disabled={ends[1]}
          onClick={() => move(1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div
        className="cd-chips"
        ref={row}
        onScroll={(e) => {
          const r = e.currentTarget;
          mark([
            r.scrollLeft < 1,
            r.scrollLeft + r.clientWidth >= r.scrollWidth - 1,
          ]);
        }}
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            const target = e.target as HTMLElement;
            const next =
              e.key === "ArrowLeft"
                ? target.previousElementSibling
                : target.nextElementSibling;
            if (next instanceof HTMLElement) next.focus();
          }
        }}
      >
        {actions.map(([label, Icon, value, tone], i) => (
          <button
            className={tone + (highlight && i === 1 ? " cd-highlight" : "")}
            key={label}
            onClick={() => choose(value)}
          >
            <Icon />
            {label}
          </button>
        ))}
      </div>
    </>
  );
}
function Popup({
  name,
  tools,
  close,
}: {
  name: Popover;
  tools: Tools;
  close: () => void;
}) {
  const [q, set] = useState(""),
    [active, select] = useState(0);
  const list = commands.filter((c) =>
    c.label.toLowerCase().includes(q.toLowerCase()),
  );
  function pick(i: number) {
    const c = list[i];
    if (!c) return;
    close();
    if ("screen" in c) tools.go(c.screen);
    else tools.prompt(c.prompt);
  }
  switch (name) {
    case "Search":
      return (
        <>
          <input
            aria-label="Find command"
            placeholder="Search modules and actions"
            value={q}
            onChange={(e) => {
              set(e.target.value);
              select(0);
            }}
            onKeyDown={(e) => {
              if (!list.length) return;
              if (e.key === "Enter") {
                e.preventDefault();
                pick(active);
              }
              if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                e.preventDefault();
                const i =
                  (active + (e.key === "ArrowDown" ? 1 : -1) + list.length) %
                  list.length;
                select(i);
                document
                  .getElementById("cd-option-" + i)
                  ?.scrollIntoView({ block: "nearest" });
              }
            }}
          />
          {!list.length && "No matching commands"}
          {list.map((c, i) => (
            <button
              key={c.label}
              id={"cd-option-" + i}
              aria-pressed={active === i}
              onClick={() => pick(i)}
            >
              {c.label}
            </button>
          ))}
        </>
      );
    case "Workspace":
      return (
        <>
          Cyloo Demo Workspace · Free · member
          <br />
          Only this fictional workspace is available.
        </>
      );
    case "Create":
      return (
        <>
          {commands
            .filter((c) => "prompt" in c && c.label.startsWith("Create"))
            .map((c) => (
              <button key={c.label} onClick={() => pick(list.indexOf(c))}>
                {c.label}
              </button>
            ))}
        </>
      );
    case "Profile":
      return (
        <>
          Demo User · demo@example.com
          <button onClick={() => tools.go("Settings")}>
            Preview preferences
          </button>
        </>
      );
    case "Notifications":
      return (
        <>
          {tools.data.notifications.map((n, i) => (
            <span key={i}>{n}</span>
          ))}
        </>
      );
    case "Attachments":
      return <>File uploads are unavailable in this preview.</>;
    case "Model setup":
      return <>Local simulation only. Live AI models are unavailable.</>;
    case "Voice":
      return (
        <>
          Simulated voice · No microphone access.
          <button onClick={() => tools.prompt(actions[4][2])}>
            Use sample transcription · Analyse sales
          </button>
        </>
      );
    case "Composer settings":
      return (
        <label>
          <input
            type="checkbox"
            checked={tools.data.enter}
            onChange={(e) => tools.update({ enter: e.target.checked })}
          />
          Enter to submit
        </label>
      );
  }
}
