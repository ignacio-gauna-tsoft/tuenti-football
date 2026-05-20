import { motion } from "framer-motion";
import { BALL, COLORS } from "../../constants/scoreGoalGame.constants";
import type { DragVector } from "../../types/scoreGoalGame.types";

interface PowerMeterProps {
  drag: DragVector | null;
}

const RADIUS = 30;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * Ring power meter rendered around the ball during aiming.
 */
export function PowerMeter({ drag }: PowerMeterProps) {
  if (!drag) return null;
  const power = drag.power;
  const color =
    power > 0.8
      ? COLORS.lime
      : power > 0.5
        ? COLORS.cyan
        : power > 0.25
          ? COLORS.magenta
          : COLORS.magenta;

  return (
    <g pointerEvents="none">
      <circle
        cx={BALL.start.x}
        cy={BALL.start.y}
        r={RADIUS}
        fill="none"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="3"
      />
      <motion.circle
        cx={BALL.start.x}
        cy={BALL.start.y}
        r={RADIUS}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={CIRCUMFERENCE * (1 - power)}
        transform={`rotate(-90 ${BALL.start.x} ${BALL.start.y})`}
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      />
    </g>
  );
}
