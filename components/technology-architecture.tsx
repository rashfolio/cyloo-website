"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Accessibility } from "lucide-react";
import { connect, groups, nodes, type NodeName } from "./technology-graph";
import "./technology.css";

function useConnections() {
  const canvas = useRef<HTMLDivElement>(null),
    core = useRef<HTMLDivElement>(null),
    anchors = useRef(new Map<NodeName, HTMLSpanElement>());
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
              anchors.current.get(n.name)!.getBoundingClientRect(),
              circle,
              box,
            ),
          ),
        );
    }
    const observer = new ResizeObserver(measure);
    [board, hub, ...anchors.current.values()].forEach((el) =>
      observer.observe(el),
    );
    document.fonts.addEventListener("loadingdone", measure);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, []);
  return { canvas, core, anchors, paths };
}

function useNetworkMotion(visible: boolean) {
  const [disabled, toggle] = useState(false),
    [reduced, reduce] = useState(false),
    [hidden, hide] = useState(false);
  const stationary = disabled || reduced;
  const stopped = stationary || hidden || !visible;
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
  return { disabled, toggle, reduced, stationary, stopped };
}

// Two signals per path. Nested dashes share a leading edge, so the fade
// follows the actual elbows instead of a gradient fixed to the SVG viewport.
const trail = [13, 11, 9, 7, 5, 3, 1] as const;
const speed = 150;

function Trace({
  route,
  phase,
  emphasized,
  stationary,
}: {
  route: ReturnType<typeof connect>;
  phase: number;
  emphasized: boolean;
  stationary: boolean;
}) {
  const line = useRef<SVGPathElement>(null);
  useLayoutEffect(() => {
    const path = line.current!;
    const period = path.getTotalLength() / (2 * speed);
    path.parentElement!.style.setProperty("--period", period + "s");
    path.parentElement!.style.setProperty("--delay", -phase * period + "s");
  }, [route.d, phase]);
  return (
    <g data-link={route.name} data-group={route.side} data-hover={emphasized}>
      <path className="arch-trace" ref={line} d={route.d} />
      {!stationary && (
        <g className="arch-pulse">
          {trail.map((size, i) => (
            <path
              key={size}
              d={route.d}
              pathLength="100"
              strokeDasharray={size + " " + (50 - size)}
              strokeOpacity={0.12 + i * 0.065}
            />
          ))}
        </g>
      )}
      <circle cx={route.start[0]} cy={route.start[1]} r="3" />
      <circle cx={route.end[0]} cy={route.end[1]} r="2.6" />
    </g>
  );
}

export function TechnologyArchitecture() {
  const { canvas, core, anchors, paths } = useConnections();
  const visible = useInView(canvas);
  const { disabled, toggle, reduced, stationary, stopped } = useNetworkMotion(
    visible && !!paths.length,
  );
  const [hover, setHover] = useState<NodeName | null>(null);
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
        data-stop={stopped}
      >
        <span className="sr-only">
          The diagram illustrates possible connections through Cyloo. Channels
          and providers are examples.
        </span>
        <div className="arch-board" ref={canvas}>
          <svg className="arch-wires" aria-hidden="true">
            {paths.map((p, i) => (
              <Trace
                key={p.name}
                route={p}
                phase={(i * 0.382) % 1}
                emphasized={hover === p.name}
                stationary={stationary}
              />
            ))}
          </svg>
          {groups.map((g) => (
            <div
              key={g.side}
              role="group"
              aria-label={g.title}
              className={"arch-group " + g.side}
              data-group={g.side}
            >
              <div className="arch-title">{g.title}</div>
              {g.nodes.map(([name, Icon]) => (
                <span
                  key={name}
                  className="arch-node"
                  ref={(el) => {
                    if (el) anchors.current.set(name, el);
                    else anchors.current.delete(name);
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
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "touch") setHover(name);
                  }}
                  onPointerLeave={() => setHover(null)}
                  onPointerCancel={() => setHover(null)}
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
              <motion.g
                animate={
                  stopped
                    ? { x: 0, y: 0 }
                    : { x: [0, -3.8, 0, 3.8, 0], y: [0, -0.4, -3.8, 0.4, 0] }
                }
                transition={
                  stopped
                    ? { duration: 0 }
                    : { duration: 12, repeat: Infinity, ease: "easeInOut" }
                }
              >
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
