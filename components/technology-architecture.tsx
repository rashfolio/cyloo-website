"use client";
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Accessibility } from "lucide-react";
import {
  connect,
  groups,
  legs,
  nodes,
  type NodeName,
} from "./technology-graph";
import "./technology.css";

function useConnections() {
  const canvas = useRef<HTMLDivElement>(null),
    core = useRef<HTMLDivElement>(null),
    buttons = useRef(new Map<NodeName, HTMLSpanElement>());
  const [paths, draw] = useState<ReturnType<typeof connect>[]>([]);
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
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, []);
  return { canvas, core, buttons, paths };
}

function useNetworkMotion(visible: boolean) {
  const [disabled, toggle] = useState(false),
    [reduced, reduce] = useState(false),
    [hidden, hide] = useState(false);
  const [index, advance] = useState(-1);
  const progress = useMotionValue(0);
  const stationary = disabled || reduced;
  const stopped = stationary || hidden || !visible;
  const clock = useRef<ReturnType<typeof animate<number>> | null>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => reduce(media.matches),
      visibility = () => hide(document.hidden);
    sync();
    visibility();
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  useEffect(() => {
    if (stationary) return;
    const leg = legs[index];
    const duration = leg ? 1.1 : 0.4;
    const hold = leg?.last ? 0.9 : 0;
    progress.set(0);
    const animation = animate(progress, [0, 1, 1], {
      duration: duration + hold,
      times: [0, duration / (duration + hold), 1],
      ease: "linear",
      onComplete: () => advance((index + 1) % legs.length),
    });
    animation.pause();
    clock.current = animation;
    return () => {
      animation.stop();
      clock.current = null;
    };
  }, [index, stationary, progress]);
  useEffect(() => {
    if (stopped) clock.current?.pause();
    else clock.current?.play();
  }, [stopped, index, stationary]);
  return {
    disabled,
    toggle,
    reduced,
    stationary,
    stopped,
    progress,
    leg: stationary ? undefined : legs[index],
  };
}

export function TechnologyArchitecture() {
  const { canvas, core, buttons, paths } = useConnections();
  const visible = useInView(canvas, { amount: 0.25 });
  const { disabled, toggle, reduced, stationary, stopped, progress, leg } =
    useNetworkMotion(visible && !!paths.length);
  const route = paths.find((p) => p.name === leg?.name);
  const x = useSpring(0, { stiffness: 220, damping: 30 }),
    y = useSpring(0, { stiffness: 220, damping: 30 });
  const offset = useTransform(
    progress,
    [0, 1],
    leg?.incoming ? [-100, 8] : [8, -100],
  );
  const opacity = useTransform(progress, [0, 0.08, 0.9, 1], [0, 1, 1, 0]);
  useEffect(() => {
    if (!route || stopped) {
      x.jump(0);
      y.jump(0);
      return;
    }
    const dx = route.end[0] - canvas.current!.clientWidth / 2,
      dy = route.end[1] - canvas.current!.clientHeight / 2;
    const factor = 3.9 / Math.hypot(dx, dy);
    x.set(dx * factor);
    y.set(dy * factor);
  }, [route, stopped, x, y, canvas]);
  const active = (name: NodeName) =>
    stationary
      ? ["WhatsApp", "AI Models", "CRM"].includes(name)
      : name === leg?.name;
  const state = !leg
    ? "idle"
    : leg.incoming
      ? "listening"
      : leg.last
        ? "success"
        : leg.name.startsWith("AI") || leg.name === "Business Context"
          ? "processing"
          : "executing";
  return (
    <>
      <button
        className="arch-preference"
        hidden={reduced}
        aria-pressed={disabled}
        onClick={() => toggle(!disabled)}
        title="Reduce diagram motion"
      >
        <Accessibility size={17} />
        <span>Reduce diagram motion</span>
      </button>
      <div
        className="architecture"
        role="group"
        aria-label="Conceptual Cyloo technology ecosystem"
        data-state={state}
        data-stop={stopped}
      >
        <span className="sr-only">
          The diagram illustrates possible connections through Cyloo. Channels
          and providers are examples.
        </span>
        <div className="arch-board" ref={canvas}>
          <svg className="arch-wires" aria-hidden="true">
            {paths.map((p) => (
              <g
                key={p.name}
                data-link={p.name}
                data-active={active(p.name)}
                data-related={leg?.related === p.name}
              >
                <path d={p.d} />
                <circle cx={p.start[0]} cy={p.start[1]} r="3" />
                <circle cx={p.end[0]} cy={p.end[1]} r="2.6" />
              </g>
            ))}
            {route && (
              <motion.g style={{ strokeDashoffset: offset, opacity }}>
                <path
                  className="arch-pulse"
                  d={route.d}
                  pathLength="100"
                  strokeDasharray={1200 / route.length + " 100"}
                />
              </motion.g>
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
                <span
                  key={name}
                  className="arch-node"
                  ref={(el) => {
                    if (el) buttons.current.set(name, el);
                    else buttons.current.delete(name);
                  }}
                  id={
                    name === "AI Models"
                      ? "ai"
                      : name === "Automation"
                        ? "automation"
                        : name === "Analytics"
                          ? "analytics"
                          : undefined
                  }
                  data-active={active(name)}
                  data-related={leg?.related === name}
                >
                  <Icon size={17} strokeWidth={1.5} />
                  {name}
                </span>
              ))}
            </div>
          ))}
          <div className="arch-core" ref={core} role="img" aria-label="Cyloo">
            <motion.svg
              viewBox="0 0 186 176"
              width="82"
              aria-hidden="true"
              animate={{ scale: stopped ? 1 : [1, 1.015, 1] }}
              transition={
                stopped
                  ? { duration: 0 }
                  : { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <use href="/brand/cyloo-mascot.svg#part0" />
              <motion.g style={{ x, y }}>
                <g className="arch-eyes">
                  <use href="/brand/cyloo-mascot.svg#part1" />
                  <use href="/brand/cyloo-mascot.svg#part2" />
                </g>
              </motion.g>
              <use href="/brand/cyloo-mascot.svg#part3" />
            </motion.svg>
          </div>
        </div>
      </div>
    </>
  );
}
