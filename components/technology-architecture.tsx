"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useSpring } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";
import Image from "next/image";
import {
  groups,
  nodes,
  flows,
  connect,
  type NodeName,
} from "./technology-graph";
import "./technology.css";

export function TechnologyArchitecture() {
  const canvas = useRef<HTMLDivElement>(null),
    core = useRef<HTMLButtonElement>(null),
    buttons = useRef(new Map<NodeName, HTMLButtonElement>());
  const [paths, draw] = useState<ReturnType<typeof connect>[]>([]);
  const [selected, select] = useState<NodeName | null>(null),
    [hover, preview] = useState<NodeName | null>(null);
  const [flow, choose] = useState(0),
    [step, seek] = useState(-1),
    [paused, pause] = useState(false),
    [hidden, hide] = useState(false);
  const reduced = useReducedMotion(),
    visible = useInView(canvas),
    still = paused || hidden || !visible;
  const x = useSpring(0, { stiffness: 220, damping: 24 }),
    y = useSpring(0, { stiffness: 220, damping: 24 });
  useEffect(() => {
    const board = canvas.current!,
      hub = core.current!;
    function measure() {
      const box = board.getBoundingClientRect(),
        circle = hub.getBoundingClientRect();
      if (box.width)
        draw(
          nodes.map((n) =>
            connect(
              n,
              buttons.current.get(n.name)!.getBoundingClientRect(),
              circle,
              box,
            ),
          ),
        );
    }
    const observer = new ResizeObserver(measure);
    [board, hub, ...buttons.current.values()].forEach((el) =>
      observer.observe(el),
    );
    document.fonts.addEventListener("loadingdone", measure);
    const visibility = () => hide(document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  const steps = flows[flow].steps;
  const playing = step >= 0 && step < steps.length,
    done = step === steps.length;
  const current = playing ? steps[step] : (hover ?? selected);
  const info = nodes.find((n) => n.name === current);
  const route = paths.find((p) => p.name === current);
  const incoming = playing
    ? step === 0
    : info?.side === "left" || info?.side === "right";
  const state =
    done && !current
      ? "success"
      : !info
        ? "idle"
        : incoming
          ? "listening"
          : info.side === "top"
            ? "thinking"
            : info.side === "right"
              ? "processing"
              : "executing";
  const duration = reduced ? 1.5 : Math.max(1.15, (route?.length ?? 200) / 155);
  useEffect(() => {
    if (!reduced || !playing || still) return;
    const timer = setTimeout(() => seek((s) => s + 1), duration * 1000);
    return () => clearTimeout(timer);
  }, [duration, playing, reduced, still, step, flow]);
  function reset() {
    select(null);
    preview(null);
    seek(-1);
    pause(false);
  }
  function start() {
    reset();
    seek(0);
  }
  useEffect(() => {
    if (still || reduced || !route) {
      x.set(0);
      y.set(0);
      return;
    }
    const [a, b] = route.end,
      box = canvas.current!;
    x.set(Math.sign(a - box.clientWidth / 2) * 3);
    y.set(Math.sign(b - box.clientHeight / 2) * 3);
  }, [route, reduced, still, x, y]);
  return (
    <div
      className="architecture"
      role="region"
      aria-label="Interactive illustration of the Cyloo connected intelligence ecosystem"
      data-state={state}
      data-stop={still}
      onKeyDown={(e) => {
        if (e.key === "Escape") reset();
      }}
    >
      <span className="sr-only">
        Channels, AI and external services exchange information through Cyloo to
        coordinate business applications. Select a node to inspect its role or
        play an example.
      </span>
      <div
        className="arch-board"
        ref={canvas}
        onClick={(e) => {
          if (e.target === e.currentTarget) reset();
        }}
        onPointerMove={(e) => {
          if (current || still || reduced || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          x.set(((e.clientX - r.left - r.width / 2) * 6) / r.width);
          y.set(((e.clientY - r.top - r.height / 2) * 6) / r.height);
        }}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
      >
        <svg className="arch-wires" aria-hidden="true">
          {paths.map((p) => (
            <g key={p.name} data-link={p.name} data-active={p === route}>
              <path d={p.d} />
              <circle cx={p.start[0]} cy={p.start[1]} r="3" />
              <circle cx={p.end[0]} cy={p.end[1]} r="2.6" />
            </g>
          ))}
          {route && !reduced && (
            <path
              key={route.name + step}
              d={route.d}
              className="arch-pulse"
              pathLength="100"
              style={{
                animationDirection: incoming ? "reverse" : "normal",
                animationDuration: duration + "s",
                strokeDasharray: 1200 / route.length + " 100",
              }}
            />
          )}
        </svg>
        {groups.map((g) => (
          <div
            key={g.side}
            role="group"
            aria-label={g.title}
            className={"arch-group " + g.side}
          >
            <div className="arch-title">{g.title}</div>
            {g.nodes.map(([name, Icon]) => (
              <button
                key={name}
                ref={(el) => {
                  if (el) buttons.current.set(name, el);
                  else buttons.current.delete(name);
                }}
                id={
                  (
                    {
                      "AI Models": "ai",
                      Automation: "automation",
                      Analytics: "analytics",
                    } as Record<string, string>
                  )[name]
                }
                aria-pressed={selected === name}
                data-active={name === current}
                onMouseEnter={() => preview(name)}
                onMouseLeave={() => preview(null)}
                onFocus={() => preview(name)}
                onBlur={() => preview(null)}
                onClick={() => {
                  reset();
                  select(selected === name ? null : name);
                  const relevant = flows.findIndex((f) =>
                    f.steps.includes(name),
                  );
                  choose(relevant >= 0 ? relevant : g.side === "right" ? 2 : 0);
                }}
              >
                <Icon size={17} strokeWidth={1.5} />
                {name}
              </button>
            ))}
          </div>
        ))}
        <button
          className="arch-core"
          ref={core}
          onClick={start}
          aria-label="Play selected workflow through the Cyloo Intelligence Core"
        >
          <motion.span
            animate={{ scale: reduced || still ? 1 : [1, 1.015, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            whileHover={
              reduced
                ? {}
                : {
                    scale: 1.04,
                    transition: { type: "spring", stiffness: 220, damping: 24 },
                  }
            }
          >
            <svg viewBox="0 0 186 176" width="58" aria-hidden="true">
              <use href="/brand/cyloo-mascot.svg#part0" />
              <motion.g style={{ x, y }}>
                <g className="arch-eyes">
                  <use href="/brand/cyloo-mascot.svg#part1" />
                  <use href="/brand/cyloo-mascot.svg#part2" />
                </g>
              </motion.g>
              <use href="/brand/cyloo-mascot.svg#part3" />
            </svg>
            <Image
              src="/brand/cyloo-wordmark.svg"
              width={64}
              height={24}
              alt=""
            />
            <small>Intelligence Core</small>
          </motion.span>
        </button>
      </div>
      <div className="arch-foot">
        <label>
          Illustrative technology architecture
          <select
            aria-label="Illustrative workflow"
            value={flow}
            onChange={(e) => {
              reset();
              choose(+e.target.value);
            }}
          >
            {flows.map((f, i) => (
              <option key={f.title} value={i}>
                {f.title}
              </option>
            ))}
          </select>
        </label>
        <div className="arch-caption" aria-live="polite">
          <strong>
            {done && !current
              ? "Example complete"
              : (current ?? "Explore a connection")}
          </strong>
          {done && !current
            ? "Select another workflow or replay this example."
            : (info?.description ?? "Select a node or play a sample workflow.")}
        </div>
        <div className="arch-controls">
          <button onClick={() => (playing ? pause(!paused) : start())}>
            {playing && !paused ? <Pause /> : <Play />}
            {playing ? (paused ? "Resume" : "Pause") : "Play"}
          </button>
          <button aria-label="Reset architecture" title="Reset" onClick={reset}>
            <RotateCcw />
          </button>
          <button
            onClick={() => pause(!paused)}
            aria-label={paused ? "Resume motion" : "Pause motion"}
            hidden={playing || !!reduced}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
        {playing && !reduced && (
          <div
            className="arch-progress"
            key={flow + "-" + step}
            style={{ animationDuration: duration + "s" }}
            onAnimationEnd={() => seek((s) => s + 1)}
          />
        )}
      </div>
    </div>
  );
}
