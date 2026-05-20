import type { SVGProps } from "react";

interface GoalkeeperSvgProps extends SVGProps<SVGGElement> {
  /** -1 (full left) .. 1 (full right) — arm/torso lean */
  lean?: number;
  /** 0 (relaxed) .. 1 (arms wide) */
  armSpread?: number;
  /** vertical stretch when jumping up */
  reach?: number;
}

/**
 * Stylised goalkeeper. Centered at (0, 0) at hips. The whole figure is ~96px tall.
 * Animate via transform on the parent. lean/armSpread/reach allow simple pose variants.
 */
export function GoalkeeperSvg({
  lean = 0,
  armSpread = 0,
  reach = 0,
  ...props
}: GoalkeeperSvgProps) {
  // Clamp inputs
  const l = Math.max(-1, Math.min(1, lean));
  const s = Math.max(0, Math.min(1, armSpread));
  const r = Math.max(0, Math.min(1, reach));

  // Pose math
  const torsoLean = l * 8;
  const headX = l * 6;
  const armLen = 16 + s * 12 + r * 4;
  const armDrop = 8 - s * 4 - r * 6;
  const handR = 5;

  return (
    <g {...props}>
      <defs>
        <linearGradient id="tf-keeper-jersey" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffa600" />
          <stop offset="100%" stopColor="#ff3d00" />
        </linearGradient>
        <linearGradient id="tf-keeper-pants" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b1240" />
          <stop offset="100%" stopColor="#0a0625" />
        </linearGradient>
        <radialGradient id="tf-keeper-head" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffd9b3" />
          <stop offset="100%" stopColor="#c98c5d" />
        </radialGradient>
      </defs>

      {/* Shadow */}
      <ellipse cx="0" cy="46" rx="28" ry="6" fill="#000" opacity="0.4" />

      {/* Legs */}
      <g fill="url(#tf-keeper-pants)">
        <rect
          x="-12"
          y="20"
          width="9"
          height="26"
          rx="3"
          transform={`rotate(${l * 6} 0 30)`}
        />
        <rect
          x="3"
          y="20"
          width="9"
          height="26"
          rx="3"
          transform={`rotate(${l * -6} 0 30)`}
        />
      </g>
      {/* Boots */}
      <g fill="#0a0b1f">
        <ellipse cx={-7 + l * 2} cy="46" rx="6.5" ry="3" />
        <ellipse cx={7 + l * 2} cy="46" rx="6.5" ry="3" />
      </g>

      {/* Torso */}
      <g transform={`translate(0 ${-r * 6}) rotate(${torsoLean} 0 0)`}>
        <path
          d="M -16 -18 Q -20 -2 -16 22 L 16 22 Q 20 -2 16 -18 Q 8 -22 0 -22 Q -8 -22 -16 -18 Z"
          fill="url(#tf-keeper-jersey)"
        />
        {/* Chest detail */}
        <rect
          x="-2"
          y="-16"
          width="4"
          height="22"
          fill="#ffffff"
          opacity="0.25"
        />
        {/* Number */}
        <text
          x="0"
          y="6"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="#ffffff"
          opacity="0.85"
          fontFamily="'Segoe UI', sans-serif"
        >
          1
        </text>

        {/* Arms */}
        <g
          stroke="url(#tf-keeper-jersey)"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        >
          <line x1={-12} y1={-12} x2={-12 - armLen} y2={-12 + armDrop} />
          <line x1={12} y1={-12} x2={12 + armLen} y2={-12 + armDrop} />
        </g>
        {/* Gloves */}
        <g fill="#c8ff3d" stroke="#0a0b1f" strokeWidth="0.6">
          <circle cx={-12 - armLen} cy={-12 + armDrop} r={handR} />
          <circle cx={12 + armLen} cy={-12 + armDrop} r={handR} />
        </g>

        {/* Head */}
        <circle cx={headX} cy="-30" r="9" fill="url(#tf-keeper-head)" />
        {/* Hair */}
        <path
          d={`M ${headX - 9} -32 Q ${headX} -42 ${headX + 9} -32`}
          fill="#2c1810"
        />
      </g>
    </g>
  );
}
