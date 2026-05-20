import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import { COLORS } from "../../constants/scoreGoalGame.constants";

interface ConfettiBurstProps {
  active: boolean;
  origin?: { x: number; y: number };
  intensity?: "normal" | "perfect";
}

const COLORS_ARR = [
  COLORS.lime,
  COLORS.cyan,
  COLORS.magenta,
  COLORS.gold,
  COLORS.white,
];

export function ConfettiBurst({
  active,
  origin = { x: 200, y: 220 },
  intensity = "normal",
}: ConfettiBurstProps) {
  const pieces = useMemo(() => {
    const count = intensity === "perfect" ? 36 : 22;
    return Array.from({ length: count }).map((_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
      const distance = 90 + Math.random() * 140;
      return {
        id: i,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance - 30,
        rotate: Math.random() * 360,
        color: COLORS_ARR[i % COLORS_ARR.length],
        size: 4 + Math.random() * 5,
        delay: Math.random() * 0.1,
      };
    });
  }, [intensity, active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.g
          key="confetti"
          pointerEvents="none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {pieces.map((p) => (
            <motion.rect
              key={p.id}
              x={origin.x - p.size / 2}
              y={origin.y - p.size / 2}
              width={p.size}
              height={p.size * 0.4}
              fill={p.color}
              rx="1"
              initial={{
                x: origin.x - p.size / 2,
                y: origin.y - p.size / 2,
                opacity: 1,
                rotate: 0,
              }}
              animate={{
                x: origin.x - p.size / 2 + p.dx,
                y: origin.y - p.size / 2 + p.dy + 120,
                rotate: p.rotate + 540,
                opacity: [1, 1, 0],
              }}
              transition={{
                duration: 1.4,
                delay: p.delay,
                ease: [0.2, 0.7, 0.3, 1],
              }}
            />
          ))}
        </motion.g>
      )}
    </AnimatePresence>
  );
}
