import {
  Building2,
  ShoppingBag,
  Truck,
  ConciergeBell,
  Landmark,
  GraduationCap,
  Factory,
  BriefcaseBusiness,
  Boxes,
  Building,
  Store,
  Monitor,
} from "lucide-react";

// Flow lines follow a common ridge, with a wider interval through the centre.
export function Horizon({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      className="horizonLines"
      aria-hidden="true"
      viewBox="0 0 1440 500"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={compact ? "closing" : "opening"}>
          <stop stopColor="#284def" />
          <stop offset=".45" stopColor="#3ece90" />
          <stop offset="1" stopColor="#5664e8" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={compact ? "url(#closing)" : "url(#opening)"}>
        {Array.from({ length: 48 }, (_, i) => (
          <path
            key={i}
            opacity={0.12 + i * 0.009}
            d={
              compact
                ? "M-120 " +
                  (80 + i * 4) +
                  " C180 " +
                  (810 - i * 6) +
                  " 245 " +
                  (-330 + i * 8) +
                  " 540 250 S1150 " +
                  (670 - i * 7) +
                  " 1550 " +
                  (60 + i * 4)
                : "M-80 " +
                  (92 + i * 5) +
                  " C220 " +
                  (30 + i * 11) +
                  " 205 " +
                  (510 - i * 3) +
                  " 570 322 S1030 " +
                  (590 - i * 10) +
                  " 1520 " +
                  (10 + i * 6)
            }
          />
        ))}
      </g>
    </svg>
  );
}
const symbols = [
  Building2,
  ShoppingBag,
  Truck,
  ConciergeBell,
  Landmark,
  GraduationCap,
  Factory,
  BriefcaseBusiness,
  Boxes,
  Building,
  Store,
  Monitor,
];
export function IndustryDrawing({ index }: { index: number }) {
  const Icon = symbols[index];
  return (
    <div className="blueprint" aria-hidden="true">
      <svg viewBox="0 0 280 220" fill="none" stroke="currentColor">
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={"M20 " + (93 + i * 7) + "l120 -58 120 58 -120 58Z"}
            opacity={0.14 + i * 0.07}
          />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <g
            key={i}
            transform={
              "translate(" +
              (70 + i * 44) +
              " " +
              (136 - Math.round(38 * Math.cos(i + index))) +
              ")"
            }
          >
            <path d="M0 0v-50" strokeDasharray="3 3" />
            <circle cy="-50" r="4" fill="currentColor" />
          </g>
        ))}
      </svg>
      <Icon strokeWidth={1.35} />
    </div>
  );
}
