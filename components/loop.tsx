"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const phases = ["Learn", "Think", "Act", "Evolve"];
const tau = Math.PI * 2;
// Each strand winds around a tilted, undulating ring.
const strands = Array.from({ length: 72 }, (_, i) => {
  const a = (tau * i) / 72;
  return (
    Array.from({ length: 121 }, (_, j) => {
      const t = (tau * j) / 120,
        b = a + 3 * t;
      const r = 191 + 32 * Math.sin(3 * t + 0.8) + 64 * Math.cos(b);
      const x = r * Math.cos(t),
        y = 0.79 * r * Math.sin(t) + 54 * Math.sin(b) + 33 * Math.cos(2 * t);
      return (j ? "L" : "M") + Math.round(320 + x) + " " + Math.round(320 + y);
    }).join("") + "Z"
  );
});
export function Loop() {
  const [step, set] = useState(0);
  return (
    <div className="art">
      <svg
        viewBox="0 0 640 640"
        aria-hidden="true"
        style={{ transform: "rotate(" + (-30 + step * 17) + "deg)" }}
      >
        <defs>
          <linearGradient id="blue" x2="85%" y2="100%">
            <stop stopColor="#3ece90" />
            <stop offset=".32" stopColor="#368dff" />
            <stop offset=".6" stopColor="#243aff" />
            <stop offset="1" stopColor="#785aff" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#blue)" strokeWidth="1.8" opacity=".85">
          {strands.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </svg>
      <div className="controls">
        <button aria-label="Previous phase" onClick={() => set((step + 3) % 4)}>
          <ArrowLeft size={16} />
        </button>
        <span aria-live="polite">
          0{step + 1} / {phases[step]}
        </span>
        <button aria-label="Next phase" onClick={() => set((step + 1) % 4)}>
          <ArrowRight size={16} />
        </button>
      </div>
      <p aria-live="polite">
        {
          [
            "Understand information and context.",
            "Transform information into understanding.",
            "Turn understanding into purposeful action.",
            "Continuously improve through experience.",
          ][step]
        }
      </p>
    </div>
  );
}
