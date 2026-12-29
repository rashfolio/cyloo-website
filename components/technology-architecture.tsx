"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { AudioWaveform } from "lucide-react";
import { connect, groups, nodes, type NodeName } from "./technology-graph";
import "./technology.css";

// Equal insets at both ends feather the band symmetrically along the path.
// One period includes the whole path plus the band, so reversals happen offscreen.
const bandWidth = 30;
const period = 100 + bandWidth;
const layers = [0, 2, 4, 6, 8].map((inset) =>
  [0, inset, bandWidth - inset * 2, period - bandWidth + inset].join(" "),
);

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
        <AudioWaveform size={17} />
        <span>Reduce diagram motion</span>
      </button>
      <div
        className="architecture"
        role="group"
        aria-label="Conceptual Cyloo technology ecosystem"
        data-stop={stopped}
        data-static={stationary}
      >
        <span className="sr-only">
          The diagram illustrates possible connections through Cyloo. Channels
          and providers are examples.
        </span>
        <div className="arch-board" ref={canvas}>
          <svg className="arch-wires" aria-hidden="true">
            {paths.map(({ name, side, d, start, end }) => (
              <g
                key={name}
                data-link={name}
                data-group={side}
                data-hover={hover === name}
              >
                <path className="arch-trace" d={d} />
                <circle cx={start[0]} cy={start[1]} r="2.5" />
                <circle cx={end[0]} cy={end[1]} r="2" />
              </g>
            ))}
            {/* Paint above every base stroke where mobile routes share a spine. */}
            {!stationary &&
              paths.map(({ name, side, d }, i) => (
                <g
                  key={"flow-" + name}
                  data-flow={name}
                  data-group={side}
                  className="arch-flow"
                  style={{ animationDelay: -((i * 0.381966) % 1) * 2.8 + "s" }}
                >
                  {layers.map((dashes) => (
                    <path
                      key={dashes}
                      d={d}
                      pathLength="100"
                      strokeDasharray={dashes}
                    />
                  ))}
                </g>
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
            <svg viewBox="0 0 186 176" width="82" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <use key={i} href={"/brand/cyloo-mascot.svg#part" + i} />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
