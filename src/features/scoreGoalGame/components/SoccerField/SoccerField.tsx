import { BALL, GOAL } from "../../constants/scoreGoalGame.constants";

/**
 * Stylised pitch with strong perspective. Drawn between the background
 * and the goal frame. Pure SVG, viewBox 400x800.
 */
export function SoccerField() {
  return (
    <g>
      <defs>
        <linearGradient id="tf-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a4a2a" />
          <stop offset="25%" stopColor="#0f6c3e" />
          <stop offset="55%" stopColor="#17a25b" />
          <stop offset="100%" stopColor="#1ec774" />
        </linearGradient>
        <linearGradient id="tf-grass-strip" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="tf-grass-vignette" cx="50%" cy="100%" r="80%">
          <stop offset="0%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      {/* Pitch trapezoid */}
      <path d="M 0 240 L 400 240 L 400 800 L 0 800 Z" fill="url(#tf-grass)" />

      {/* Mowing stripes (alternating subtle bands) */}
      {Array.from({ length: 6 }).map((_, i) => {
        const yTop = 240 + i * 95;
        const height = 48;
        return (
          <rect
            key={i}
            x="0"
            y={yTop}
            width="400"
            height={height}
            fill="url(#tf-grass-strip)"
            opacity={i % 2 === 0 ? 0.45 : 0.18}
          />
        );
      })}

      {/* Penalty box (perspective trapezoid behind goal) */}
      <path
        d={`M 30 ${GOAL.groundLine} L 370 ${GOAL.groundLine} L 320 ${GOAL.groundLine + 110} L 80 ${GOAL.groundLine + 110} Z`}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.7"
        strokeWidth="2"
      />
      {/* Goal area (smaller box) */}
      <path
        d={`M 110 ${GOAL.groundLine} L 290 ${GOAL.groundLine} L 268 ${GOAL.groundLine + 45} L 132 ${GOAL.groundLine + 45} Z`}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      {/* Penalty arc (top of box) */}
      <path
        d={`M 160 ${GOAL.groundLine + 110} Q 200 ${GOAL.groundLine + 70} 240 ${GOAL.groundLine + 110}`}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />

      {/* Penalty spot */}
      <circle
        cx={BALL.start.x}
        cy={BALL.start.y + 18}
        r="3"
        fill="#ffffff"
        opacity="0.9"
      />

      {/* Vignette */}
      <rect
        x="0"
        y="240"
        width="400"
        height="560"
        fill="url(#tf-grass-vignette)"
      />

      {/* Light bloom near goal */}
      <ellipse
        cx="200"
        cy={GOAL.groundLine + 8}
        rx="170"
        ry="22"
        fill="#29e7ff"
        opacity="0.08"
      />
    </g>
  );
}
