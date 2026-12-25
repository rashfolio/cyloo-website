"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import styles from "./loop.module.css";

const stages = [
  ["Learn.", "Understand information and context."],
  ["Think.", "Connect knowledge and intelligence."],
  ["Act.", "Turn intelligence into meaningful action."],
  ["Evolve.", "Improve with every cycle."],
] as const;

const number = (value: number) => String(value).padStart(2, "0");
const stageAt = (progress: number) =>
  Math.min(stages.length - 1, Math.floor(progress * stages.length));
const transition = { duration: 0.18, ease: [0.22, 1, 0.36, 1] as const };

function Circuit({ index, reduced }: { index: number; reduced: boolean }) {
  return (
    <svg
      className={styles.circuit}
      viewBox="0 0 68 400"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 50 V350 a24 24 0 0 0 48 0 V50 a24 24 0 0 0 -48 0 Z"
        stroke="currentColor"
        vectorEffect="non-scaling-stroke"
      />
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
      <motion.circle
        cx="10"
        r="7"
        fill="var(--green)"
        initial={false}
        animate={{ cy: 50 + index * 100 }}
        transition={reduced ? { duration: 0 } : transition}
      />
    </svg>
  );
}

export function Loop() {
  const id = useId();
  const words = useRef<HTMLOListElement>(null);
  // Measure the words within Our Story so the stacked mobile introduction
  // doesn't consume any of the four scroll ranges.
  const { scrollYProgress } = useScroll({
    target: words,
    offset: ["start 78%", "end 28%"],
  });
  const current = useTransform(scrollYProgress, stageAt);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const [tap, setTap] = useState<number | null>(null);
  const [reduced, setReduced] = useState(false);

  useMotionValueEvent(current, "change", setScrollIndex);
  useMotionValueEvent(scrollYProgress, "change", () => {
    if (tap !== null) setTap(null);
  });
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const override = hover ?? focus ?? tap;
  const index = override ?? scrollIndex;
  const progress = useTransform(scrollYProgress, (p) =>
    override === null ? p : (override + 1) / stages.length,
  );
  const smooth = useSpring(progress, {
    duration: transition.duration,
    bounce: 0,
  });
  const timing = reduced ? { duration: 0 } : transition;

  return (
    <div className={styles.loop} data-stage={index + 1}>
      <div className={styles.meta}>
        <span>The Cognitive Loop</span>
        <span aria-hidden="true">
          <b>{number(index + 1)}</b> / {number(stages.length)}
        </span>
      </div>
      <div className={styles.stack}>
        <ol ref={words} aria-label="The Cognitive Loop">
          {stages.map(([word], i) => (
            <li key={word} aria-current={index === i ? "step" : undefined}>
              <span
                className={styles.word}
                tabIndex={0}
                aria-describedby={id + i}
                onPointerEnter={(event) => {
                  if (
                    event.pointerType === "mouse" &&
                    window.matchMedia("(hover: hover) and (pointer: fine)")
                      .matches
                  )
                    setHover(i);
                }}
                onPointerLeave={() => setHover(null)}
                onPointerCancel={() => setHover(null)}
                onPointerUp={(event) => {
                  if (event.pointerType !== "mouse") setTap(i);
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) {
                    setHover(null);
                    setTap(null);
                    setFocus(i);
                  }
                }}
                onBlur={() => setFocus(null)}
                onKeyDown={(event) => {
                  const next = (
                    {
                      ArrowDown: i + 1,
                      ArrowUp: i - 1,
                      Home: 0,
                      End: stages.length - 1,
                    } as Record<string, number>
                  )[event.key];
                  if (typeof next !== "number") return;
                  event.preventDefault();
                  words.current
                    ?.querySelectorAll<HTMLElement>("[tabindex]")
                    [(next + stages.length) % stages.length].focus();
                }}
              >
                {word}
              </span>
            </li>
          ))}
        </ol>
        <Circuit index={index} reduced={reduced} />
      </div>
      <div className={styles.track} aria-hidden="true">
        <motion.div style={{ scaleX: reduced ? progress : smooth }} />
      </div>
      <div className={styles.caption}>
        {stages.map(([word, description], i) => (
          <motion.span
            key={word}
            id={id + i}
            aria-hidden={i !== index}
            initial={false}
            animate={{ opacity: i === index ? 1 : 0 }}
            transition={timing}
          >
            {description}
          </motion.span>
        ))}
      </div>
      <div className={styles.meta}>Continuous intelligence</div>
    </div>
  );
}
