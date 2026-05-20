import type { SVGProps } from "react";

/** Premium golden badge with "GOLAZO" style. Used in result overlay. */
export function TrophyBadgeSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" {...props}>
      <defs>
        <radialGradient id="tf-trophy-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff7d6" />
          <stop offset="60%" stopColor="#ffd24a" />
          <stop offset="100%" stopColor="#b07a00" />
        </radialGradient>
        <linearGradient id="tf-trophy-ring" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff7d6" />
          <stop offset="100%" stopColor="#b07a00" />
        </linearGradient>
      </defs>
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="url(#tf-trophy-ring)"
        opacity="0.9"
      />
      <circle cx="60" cy="60" r="46" fill="url(#tf-trophy-glow)" />
      <g fill="#3a2200" fontFamily="'Segoe UI', sans-serif" fontWeight="900">
        <text x="60" y="58" textAnchor="middle" fontSize="18" letterSpacing="2">
          AL
        </text>
        <text x="60" y="80" textAnchor="middle" fontSize="22" letterSpacing="2">
          ÁNGULO
        </text>
      </g>
      <g stroke="#fff7d6" strokeWidth="2" opacity="0.7" fill="none">
        <circle cx="60" cy="60" r="50" />
      </g>
    </svg>
  );
}
