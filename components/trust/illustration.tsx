import { useId } from "react";

export type Scene =
  | "review"
  | "exchange"
  | "fields"
  | "modules"
  | "workflow"
  | "expand"
  | "workspace"
  | "setup"
  | "ready";

export function Illustration({ scene }: { scene: Scene }) {
  const id = useId(),
    blue = "url(#" + id + "b)",
    mint = "url(#" + id + "g)",
    glass = "url(#" + id + "s)";
  const sheet = (
    <g>
      <rect x="15" y="12" width="47" height="62" rx="6" fill={glass} />
      <path
        d="M25 25h17M25 34h26M25 43h19M25 58h12"
        stroke="#455ce0"
        strokeWidth="3"
      />
    </g>
  );
  const tick = (
    <path d="m46 54 6 6 11-13" stroke="white" strokeWidth="3.5" fill="none" />
  );
  const tile = (
    <path d="M9 43 44 26 79 43 44 60Z" strokeLinejoin="round" strokeWidth="4" />
  );
  const scenes = {
    review: (
      <>
        <rect x="8" y="19" width="46" height="61" rx="6" fill={blue} />
        {sheet}
        <g>
          <path
            d="M55 32q12 8 22 8 1 24-22 37-22-11-22-37 12 0 22-8"
            fill={mint}
          />
          {tick}
        </g>
      </>
    ),
    exchange: (
      <>
        <path
          d="M16 18v26h56v26M16 70V44m56-26v26"
          stroke="#8499fa"
          fill="none"
          strokeWidth="3"
        />
        {[16, 72].map((x) => (
          <g key={x}>
            <rect x={x - 10} y="8" width="20" height="20" rx="5" fill={glass} />
            <rect x={x - 10} y="60" width="20" height="20" rx="5" fill={blue} />
          </g>
        ))}
        <path d="M44 25 63 44 44 63 25 44Z" fill={mint} />
        <path
          d="M36 44h15l-5-5m5 5-5 5"
          stroke="white"
          fill="none"
          strokeWidth="2.5"
        />
      </>
    ),
    fields: (
      <>
        {sheet}
        <rect x="33" y="33" width="50" height="45" rx="7" fill={blue} />
        <path
          d="m48 49-7 7 7 7m19-14 7 7-7 7"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />
        <path d="m61 44-7 24" stroke="#72ffbc" strokeWidth="3" />
      </>
    ),
    modules: (
      <>
        {[17, 0, -17].map((y, i) => (
          <g
            fill={[blue, mint, glass][i]}
            stroke={[blue, mint, glass][i]}
            transform={"translate(0 " + y + ")"}
            key={y}
          >
            {tile}
          </g>
        ))}
        <path d="m28 26 16 8 16-8-16-8Z" fill={blue} />
      </>
    ),
    workflow: (
      <>
        <path
          d="M14 22h47a11 11 0 0 1 0 22H26a11 11 0 0 0 0 22h42"
          stroke={blue}
          fill="none"
          strokeWidth="7"
        />
        <circle cx="14" cy="22" r="11" fill={glass} />
        <path d="m58 49 23 17-23 17Z" fill={mint} />
      </>
    ),
    expand: (
      <>
        <path
          d="M44 18v26M15 66V44h58v22M44 44v22"
          stroke="#8499fa"
          strokeWidth="3"
          fill="none"
        />
        {[5, 34, 63].map((x) => (
          <rect
            key={x}
            x={x}
            y="55"
            width="20"
            height="22"
            rx="4"
            fill={blue}
          />
        ))}
        <rect x="29" y="5" width="30" height="30" rx="7" fill={mint} />
        <path d="M37 20h14M44 13v14" stroke="white" strokeWidth="3" />
      </>
    ),
    workspace: (
      <>
        <rect x="6" y="13" width="70" height="54" rx="7" fill={blue} />
        <path d="M17 25h4m6 0h4m6 0h4" stroke="white" strokeWidth="3" />
        <rect x="18" y="34" width="62" height="43" rx="5" fill={glass} />
        <path d="M31 66V51m13 15V43m13 23V55" stroke={mint} strokeWidth="7" />
      </>
    ),
    setup: (
      <>
        {sheet}
        <path
          d="M34 51h18v15h23M52 51V31h23"
          stroke="#839ffc"
          strokeWidth="3"
          fill="none"
        />
        {[31, 66].map((y) => (
          <circle key={y} cx="72" cy={y} r="10" fill={mint} />
        ))}
        <circle cx="34" cy="51" r="8" fill={blue} />
      </>
    ),
    ready: (
      <>
        <circle cx="44" cy="44" r="34" fill={glass} />
        <circle
          cx="44"
          cy="44"
          r="33"
          fill="none"
          stroke={blue}
          strokeWidth="7"
          strokeDasharray="151 60"
          transform="rotate(-45 44 44)"
        />
        <circle cx="44" cy="44" r="22" fill={mint} />
        <g transform="translate(-10 -10)">{tick}</g>
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 88 88"
      width="80"
      height="80"
      aria-hidden="true"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        {[
          ["b", "#819aff", "#2f40cf"],
          ["g", "#62efbe", "#098867"],
          ["s", "#f3fbff", "#9daffc"],
        ].map(([key, start, end]) => (
          <linearGradient key={key} id={id + key} x2="0.65" y2="1">
            <stop stopColor={start} />
            <stop offset="1" stopColor={end} />
          </linearGradient>
        ))}
      </defs>
      {scenes[scene]}
    </svg>
  );
}
