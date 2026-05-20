import type { SVGProps } from "react";

interface SoccerBallSvgProps extends SVGProps<SVGGElement> {
  radius?: number;
}

/**
 * Stylised soccer ball. Centered at (0, 0) so the parent can position it
 * via transform. Includes shading and a subtle highlight for depth.
 */
export function SoccerBallSvg({ radius = 18, ...props }: SoccerBallSvgProps) {
  const r = radius;
  return (
    <g {...props}>
      <defs>
        <radialGradient id="tf-ball-body" cx="35%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#e7ecf7" />
          <stop offset="100%" stopColor="#9098b8" />
        </radialGradient>
        <radialGradient id="tf-ball-shine" cx="30%" cy="25%" r="40%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="0" cy="0" r={r} fill="url(#tf-ball-body)" />
      {/* Pentagonal pattern (stylized) */}
      <g fill="#0a0b1f" opacity="0.92">
        <polygon
          points={`0,${-r * 0.55} ${r * 0.5},${-r * 0.18} ${r * 0.3},${r * 0.4} ${-r * 0.3},${r * 0.4} ${-r * 0.5},${-r * 0.18}`}
        />
      </g>
      <g stroke="#0a0b1f" strokeWidth={r * 0.07} fill="none" opacity="0.85">
        <line x1={0} y1={-r * 0.55} x2={0} y2={-r * 0.95} />
        <line x1={r * 0.5} y1={-r * 0.18} x2={r * 0.9} y2={-r * 0.32} />
        <line x1={-r * 0.5} y1={-r * 0.18} x2={-r * 0.9} y2={-r * 0.32} />
        <line x1={r * 0.3} y1={r * 0.4} x2={r * 0.55} y2={r * 0.78} />
        <line x1={-r * 0.3} y1={r * 0.4} x2={-r * 0.55} y2={r * 0.78} />
      </g>
      {/* Shine */}
      <ellipse
        cx={-r * 0.3}
        cy={-r * 0.35}
        rx={r * 0.45}
        ry={r * 0.3}
        fill="url(#tf-ball-shine)"
      />
      {/* Outline */}
      <circle
        cx="0"
        cy="0"
        r={r}
        fill="none"
        stroke="#0a0b1f"
        strokeWidth="0.6"
        opacity="0.4"
      />
    </g>
  );
}
