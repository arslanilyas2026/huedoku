import { motion } from "motion/react";

// The 9 game colors in color-wheel order with glow-friendly values
const RING_SEGMENTS = [
  { color: "#FF3B5C", label: "red" },
  { color: "#FF8C42", label: "orange" },
  { color: "#FFD166", label: "yellow" },
  { color: "#06D6A0", label: "green" },
  { color: "#00CED1", label: "teal" },
  { color: "#4361EE", label: "blue" },
  { color: "#7B2D8B", label: "purple" },
  { color: "#FF6B9D", label: "pink" },
  { color: "#F8F9FA", label: "white" },
] as const;

const TOTAL = RING_SEGMENTS.length; // 9
const SWEEP = (2 * Math.PI) / TOTAL;

// SVG ring geometry
const CX = 50;
const CY = 50;
const R_OUT = 46; // outer radius
const R_IN = 26; // inner radius (ring thickness: medium)
const GAP_DEG = 3; // gap between segments in degrees

function polarToXY(cx: number, cy: number, r: number, angleRad: number) {
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
}

function buildSegmentPath(i: number): string {
  const gapRad = (GAP_DEG * Math.PI) / 180;
  const startAngle = i * SWEEP - Math.PI / 2 + gapRad / 2;
  const endAngle = (i + 1) * SWEEP - Math.PI / 2 - gapRad / 2;

  const p1 = polarToXY(CX, CY, R_OUT, startAngle);
  const p2 = polarToXY(CX, CY, R_OUT, endAngle);
  const p3 = polarToXY(CX, CY, R_IN, endAngle);
  const p4 = polarToXY(CX, CY, R_IN, startAngle);

  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

  return [
    `M ${p1.x.toFixed(3)} ${p1.y.toFixed(3)}`,
    `A ${R_OUT} ${R_OUT} 0 ${largeArc} 1 ${p2.x.toFixed(3)} ${p2.y.toFixed(3)}`,
    `L ${p3.x.toFixed(3)} ${p3.y.toFixed(3)}`,
    `A ${R_IN} ${R_IN} 0 ${largeArc} 0 ${p4.x.toFixed(3)} ${p4.y.toFixed(3)}`,
    "Z",
  ].join(" ");
}

// Pre-compute all paths
const SEGMENT_PATHS = RING_SEGMENTS.map((_, i) => buildSegmentPath(i));

interface HueDokuLogoProps {
  /** CSS font-size value, e.g. "3rem", "2.2rem", "clamp(1.8rem,8vw,2.4rem)" */
  fontSize?: string;
  /** When true: segments animate in one-by-one, then ring glows */
  animated?: boolean;
  className?: string;
}

export function HueDokuLogo({
  fontSize = "2.5rem",
  animated = false,
  className = "",
}: HueDokuLogoProps) {
  return (
    <span
      className={`inline-flex items-baseline select-none font-display font-bold tracking-tight ${className}`}
      style={{ fontSize, lineHeight: 1 }}
    >
      {/* "Hue D" */}
      <span
        style={{
          background:
            "linear-gradient(145deg, #ffffff 0%, #d0c4ff 40%, #9b87f5 80%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        HueD
      </span>

      {/* Colorful ring replacing the "O" — the 5th letter in HueDoku */}
      <span
        className="inline-flex items-center justify-center"
        aria-hidden="true"
        style={{
          // Size the ring to match cap height of the current font.
          // width = 0.7em (o is roughly square), height = 0.75em matches cap-height offset.
          display: "inline-block",
          width: "0.72em",
          height: "0.72em",
          // Shift up slightly so it aligns optically with capital letters
          verticalAlign: "0.04em",
          position: "relative",
        }}
      >
        <svg
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          style={{
            width: "100%",
            height: "100%",
            overflow: "visible",
            filter:
              "drop-shadow(0 0 6px rgba(155,135,245,0.55)) drop-shadow(0 0 14px rgba(255,100,150,0.25))",
          }}
        >
          {SEGMENT_PATHS.map((d, i) => {
            const seg = RING_SEGMENTS[i];
            if (animated) {
              return (
                <motion.path
                  key={seg.label}
                  d={d}
                  fill={seg.color}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.15 + i * 0.12,
                    duration: 0.35,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  style={{ transformOrigin: "50px 50px" }}
                />
              );
            }
            return <path key={seg.label} d={d} fill={seg.color} />;
          })}

          {/* Glow pulse after all segments appear (animated only) */}
          {animated && (
            <motion.circle
              cx={CX}
              cy={CY}
              r={R_OUT + 4}
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth={2}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: [0, 0.7, 0], scale: [0.9, 1.05, 1] }}
              transition={{
                delay: 0.15 + TOTAL * 0.12 + 0.1,
                duration: 0.7,
                ease: "easeOut",
              }}
              style={{ transformOrigin: "50px 50px" }}
            />
          )}
        </svg>
      </span>

      {/* "ku" */}
      <span
        style={{
          background:
            "linear-gradient(145deg, #ffffff 0%, #d0c4ff 40%, #9b87f5 80%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        ku
      </span>
    </span>
  );
}
