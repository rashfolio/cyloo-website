"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import {
  animate,
  AnimatePresence,
  cubicBezier,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";
import styles from "./loop.module.css";

const stages = [
  ["Learn.", "Understand information and context."],
  ["Think.", "Connect knowledge and intelligence."],
  ["Act.", "Turn intelligence into meaningful action."],
  ["Evolve.", "Improve with every cycle."],
] as const;
const duration = 2.8;
const ease = cubicBezier(0.22, 1, 0.36, 1);
const count = stages.length;
const number = (value: number) => String(value).padStart(2, "0");

function Stage({
  clock,
  index,
}: {
  clock: MotionValue<number>;
  index: number;
}) {
  const [word, description] = stages[index];
  const fill = useTransform(clock, (time) => {
    const age = (time - index + count) % count;
    const reveal = ease(Math.min(1, ((age % 1) * duration) / 0.65)) * 100;
    if (age < 1) return reveal;
    if (age < 2) return -reveal;
    return 0;
  });
  const clipPath = useTransform(fill, (v) =>
    v >= 0 ? `inset(0 ${100 - v}% 0 0)` : `inset(0 0 0 ${-v}%)`,
  );
  const outline = useTransform(fill, (v) =>
    v >= 0 ? `inset(0 0 0 ${v}%)` : `inset(0 ${100 + v}% 0 0)`,
  );
  return (
    <li>
      <span className={styles.word}>
        <motion.span style={{ clipPath: outline }}>{word}</motion.span>
        <motion.span aria-hidden="true" style={{ clipPath }}>
          {word}
        </motion.span>
      </span>
      <span className="sr-only">{description}</span>
    </li>
  );
}

// The four line centres are 100 SVG units apart. The return leg includes
// both semicircles, so the same signal travels the entire closed path.
const path = "M10 50 V350 a24 24 0 0 0 48 0 V50 a24 24 0 0 0 -48 0 Z";
const length = 600 + 48 * Math.PI;
function Circuit({ clock }: { clock: MotionValue<number> }) {
  const offset = useTransform(clock, (time) => {
    const stage = Math.floor(time) % count;
    const travel = ease(Math.min(1, ((time % 1) * duration) / 0.65));
    const from = stage === 0 ? 300 : (stage - 1) * 100;
    const to = stage === 0 ? length : stage * 100;
    return -(from + (to - from) * travel);
  });
  return (
    <svg
      className={styles.circuit}
      viewBox="0 0 68 400"
      fill="none"
      aria-hidden="true"
    >
      <path d={path} stroke="currentColor" vectorEffect="non-scaling-stroke" />
      {stages.map(([word], i) => (
        <circle
          key={word}
          cx="10"
          cy={50 + i * 100}
          r="5"
          fill="var(--soft)"
          stroke="var(--muted)"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <motion.path
        d={path}
        stroke="var(--green)"
        strokeWidth="13"
        strokeLinecap="round"
        strokeDasharray={`0.01 ${length - 0.01}`}
        style={{ strokeDashoffset: offset }}
      />
    </svg>
  );
}

export function Loop() {
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [index, setIndex] = useState(0);
  const [visitedLast, setVisitedLast] = useState(false);
  const clock = useMotionValue(0);
  const progress = useTransform(clock, (time) => time / count);
  const opacity = useTransform(
    clock,
    [0, 0.07, count - 0.08, count],
    [0, 1, 1, 0],
  );
  const current = useTransform(clock, (t) => Math.floor(t) % count);
  useMotionValueEvent(current, "change", (stage) => {
    if (stage === count - 1) setVisitedLast(true);
    setIndex(stage);
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced) {
      clock.set(0.5);
      return;
    }
    // Resume from the exact fractional stage, including mid-reveal pauses.
    if (!visible || paused) return;
    const elapsed = clock.get();
    const player = animate(clock, [0, count], {
      duration: duration * count,
      repeat: Infinity,
      ease: "linear",
      autoplay: false,
    });
    player.time = elapsed * duration;
    const sync = () => (document.hidden ? player.pause() : player.play());
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      player.stop();
    };
  }, [visible, paused, reduced, clock]);

  return (
    <div ref={root} className={styles.loop} data-stage={index + 1}>
      <div className={styles.meta}>
        <span>The Cognitive Loop</span>
        <span aria-hidden="true">
          <motion.b
            key={index}
            initial={reduced ? false : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
          >
            {number(index + 1)}
          </motion.b>{" "}
          / {number(count)}
        </span>
      </div>
      <div className={styles.stack}>
        <ol data-initial={!visitedLast}>
          {stages.map(([word], i) => (
            <Stage key={word} index={i} clock={clock} />
          ))}
        </ol>
        <Circuit clock={clock} />
      </div>
      <div className={styles.track} aria-hidden="true">
        <motion.div style={{ scaleX: progress, opacity }} />
      </div>
      <div className={styles.caption} aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.span
            key={index}
            initial={{ y: 6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -6, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.35, ease }}
          >
            {stages[index][1]}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className={styles.meta}>
        <span>Continuous intelligence</span>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={(paused ? "Resume" : "Pause") + " cognitive loop"}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        )}
      </div>
    </div>
  );
}
