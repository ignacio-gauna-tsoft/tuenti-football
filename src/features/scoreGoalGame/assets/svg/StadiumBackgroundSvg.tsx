import type { SVGProps } from "react";

/**
 * Full stadium background rendered inside the main scene SVG.
 * Includes night sky gradient, distant stands, light pylons and crowd dots.
 * Intended to be drawn first (behind everything else).
 */
export function StadiumBackgroundSvg(props: SVGProps<SVGGElement>) {
  return (
    <g {...props}>
      <defs>
        <linearGradient id="tf-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#160938" />
          <stop offset="55%" stopColor="#251260" />
          <stop offset="100%" stopColor="#39177a" />
        </linearGradient>
        <radialGradient id="tf-sky-glow" cx="50%" cy="0%" r="80%">
          <stop offset="0%" stopColor="#ff3df2" stopOpacity="0.45" />
          <stop offset="40%" stopColor="#5b2bd9" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#5b2bd9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tf-stand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0c0530" />
          <stop offset="100%" stopColor="#1a0a52" />
        </linearGradient>
        <radialGradient id="tf-floodlight" cx="50%" cy="0%" r="120%">
          <stop offset="0%" stopColor="#fff7d6" stopOpacity="0.7" />
          <stop offset="40%" stopColor="#ffd24a" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#ffd24a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="400" height="350" fill="url(#tf-sky)" />
      <rect x="0" y="0" width="400" height="350" fill="url(#tf-sky-glow)" />

      {/* Distant lights cone */}
      <ellipse cx="80" cy="40" rx="90" ry="180" fill="url(#tf-floodlight)" />
      <ellipse cx="320" cy="40" rx="90" ry="180" fill="url(#tf-floodlight)" />

      {/* Stadium roof silhouette */}
      <path
        d="M 0 110 Q 80 70 200 70 Q 320 70 400 110 L 400 165 L 0 165 Z"
        fill="url(#tf-stand)"
        opacity="0.9"
      />
      {/* Floodlights */}
      <g fill="#ffe69a">
        <circle cx="60" cy="80" r="2.5" />
        <circle cx="100" cy="74" r="2.5" />
        <circle cx="140" cy="72" r="2.5" />
        <circle cx="260" cy="72" r="2.5" />
        <circle cx="300" cy="74" r="2.5" />
        <circle cx="340" cy="80" r="2.5" />
      </g>

      {/* Stands */}
      <path d="M 0 165 L 400 165 L 400 230 Q 200 215 0 230 Z" fill="#120746" />

      {/* Crowd dots */}
      <g fill="#5b2bd9" opacity="0.85">
        {Array.from({ length: 110 }).map((_, i) => {
          const x = (i * 37) % 400;
          const y = 175 + ((i * 13) % 50);
          return <circle key={i} cx={x} cy={y} r="1.4" />;
        })}
      </g>
      <g fill="#ff3df2" opacity="0.85">
        {Array.from({ length: 30 }).map((_, i) => {
          const x = (i * 71) % 400;
          const y = 180 + ((i * 19) % 40);
          return <circle key={`m${i}`} cx={x} cy={y} r="1.4" />;
        })}
      </g>
      <g fill="#29e7ff" opacity="0.8">
        {Array.from({ length: 22 }).map((_, i) => {
          const x = (i * 101) % 400;
          const y = 185 + ((i * 7) % 35);
          return <circle key={`c${i}`} cx={x} cy={y} r="1.4" />;
        })}
      </g>

      {/* Pitch perimeter board */}
      <rect x="0" y="226" width="400" height="14" fill="#0a0427" />
      <rect
        x="0"
        y="226"
        width="400"
        height="2"
        fill="#29e7ff"
        opacity="0.35"
      />
    </g>
  );
}
