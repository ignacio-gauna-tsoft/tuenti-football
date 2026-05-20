import { motion } from "framer-motion";
import { COLORS } from "../../constants/scoreGoalGame.constants";
import type { TargetZone } from "../../types/scoreGoalGame.types";

interface TargetZoneProps {
  target: TargetZone;
  highlighted: boolean;
  visible: boolean;
}

export function TargetZoneMarker({
  target,
  highlighted,
  visible,
}: TargetZoneProps) {
  return (
    <motion.g
      pointerEvents="none"
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Outer halo */}
      <motion.circle
        cx={target.position.x}
        cy={target.position.y}
        r={target.radius + 14}
        fill={COLORS.lime}
        opacity={0.15}
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.12, 0.28, 0.12],
        }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          transformOrigin: `${target.position.x}px ${target.position.y}px`,
          filter: "blur(2px)",
        }}
      />

      {/* Hex/circle target */}
      <motion.circle
        cx={target.position.x}
        cy={target.position.y}
        r={target.radius}
        fill="none"
        stroke={highlighted ? COLORS.lime : COLORS.cyan}
        strokeWidth={highlighted ? 3 : 2.2}
        strokeDasharray="5 4"
        animate={{
          rotate: 360,
          scale: highlighted ? [1, 1.12, 1] : 1,
        }}
        transition={{
          rotate: { duration: 9, repeat: Infinity, ease: "linear" },
          scale: {
            duration: 0.5,
            repeat: highlighted ? Infinity : 0,
            ease: "easeInOut",
          },
        }}
        style={{
          transformOrigin: `${target.position.x}px ${target.position.y}px`,
          filter: `drop-shadow(0 0 6px ${highlighted ? COLORS.lime : COLORS.cyan})`,
        }}
      />

      {/* Crosshair */}
      <g
        stroke={highlighted ? COLORS.lime : COLORS.white}
        strokeWidth="1.4"
        opacity="0.85"
      >
        <line
          x1={target.position.x - target.radius * 0.5}
          y1={target.position.y}
          x2={target.position.x + target.radius * 0.5}
          y2={target.position.y}
        />
        <line
          x1={target.position.x}
          y1={target.position.y - target.radius * 0.5}
          x2={target.position.x}
          y2={target.position.y + target.radius * 0.5}
        />
      </g>

      {/* Inner dot */}
      <circle
        cx={target.position.x}
        cy={target.position.y}
        r="3"
        fill={highlighted ? COLORS.lime : COLORS.white}
      />
    </motion.g>
  );
}
