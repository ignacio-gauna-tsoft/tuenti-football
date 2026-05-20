import type { SVGProps } from "react";
import { GOAL, GOAL_MOUTH } from "../../constants/scoreGoalGame.constants";

interface GoalNetSvgProps extends SVGProps<SVGGElement> {
  /** Slight stretch applied when ball hits the net */
  stretch?: number;
  /** Glow intensity 0..1 */
  glow?: number;
}

/**
 * Net rendered as a fine criss-cross of paths inside the goal mouth.
 * Pure SVG, no images. Supports stretch animation via transform on a sub-group.
 */
export function GoalNetSvg({
  stretch = 0,
  glow = 0,
  ...props
}: GoalNetSvgProps) {
  const { left, right, top, bottom } = GOAL_MOUTH;
  const width = right - left;
  const height = bottom - top;

  const verticals = 14;
  const horizontals = 8;

  return (
    <g {...props}>
      <defs>
        <linearGradient id="tf-net-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0530" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#0a0530" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id="tf-net-glow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#29e7ff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#29e7ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Net background */}
      <path
        d={`M ${left} ${top} L ${right} ${top} L ${right - 6} ${bottom} L ${left + 6} ${bottom} Z`}
        fill="url(#tf-net-bg)"
      />

      {/* Glow on goal */}
      {glow > 0 && (
        <ellipse
          cx={(left + right) / 2}
          cy={top + height * 0.35}
          rx={width * 0.55}
          ry={height * 0.45}
          fill="url(#tf-net-glow)"
          opacity={glow}
        />
      )}

      <g
        style={{
          transform: `scaleY(${1 + stretch * 0.05}) translateY(${stretch * 4}px)`,
          transformOrigin: `${(left + right) / 2}px ${top}px`,
        }}
      >
        {/* Vertical strands */}
        {Array.from({ length: verticals }).map((_, i) => {
          const t = i / (verticals - 1);
          const x = left + t * width;
          // Slight perspective: ends pinch inward at bottom
          const xBottom = left + 6 + t * (width - 12);
          return (
            <line
              key={`v${i}`}
              x1={x}
              y1={top}
              x2={xBottom}
              y2={bottom}
              stroke="#ffffff"
              strokeOpacity="0.22"
              strokeWidth="0.7"
            />
          );
        })}
        {/* Horizontal strands */}
        {Array.from({ length: horizontals }).map((_, i) => {
          const t = i / (horizontals - 1);
          const y = top + t * height;
          const inset = t * 6;
          return (
            <line
              key={`h${i}`}
              x1={left + inset}
              y1={y}
              x2={right - inset}
              y2={y}
              stroke="#ffffff"
              strokeOpacity="0.18"
              strokeWidth="0.6"
            />
          );
        })}
      </g>

      {/* Subtle bottom shadow */}
      <rect
        x={left}
        y={GOAL.groundLine - 3}
        width={right - left}
        height={3}
        fill="#000"
        opacity="0.4"
      />
    </g>
  );
}
