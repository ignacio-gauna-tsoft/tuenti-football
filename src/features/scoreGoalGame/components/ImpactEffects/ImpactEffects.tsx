import { AnimatePresence, motion } from "framer-motion";
import { COLORS } from "../../constants/scoreGoalGame.constants";
import type { ShotResult } from "../../types/scoreGoalGame.types";

interface ImpactEffectsProps {
  result: ShotResult | null;
  visible: boolean;
}

export function ImpactEffects({ result, visible }: ImpactEffectsProps) {
  return (
    <AnimatePresence>
      {visible && result && (
        <motion.g
          key={`impact-${result.outcome}`}
          pointerEvents="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {(result.outcome === "saved" ||
            result.outcome === "post" ||
            result.outcome === "crossbar") && (
            <motion.g
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: 1.6, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{
                transformOrigin:
                  result.outcome === "saved"
                    ? `${result.keeper.reach.x}px ${result.keeper.reach.y}px`
                    : `${result.destination.position.x}px ${result.destination.position.y}px`,
              }}
            >
              <circle
                cx={
                  result.outcome === "saved"
                    ? result.keeper.reach.x
                    : result.destination.position.x
                }
                cy={
                  result.outcome === "saved"
                    ? result.keeper.reach.y
                    : result.destination.position.y
                }
                r="22"
                fill="none"
                stroke={
                  result.outcome === "saved" ? COLORS.magenta : COLORS.gold
                }
                strokeWidth="3"
                opacity="0.9"
              />
            </motion.g>
          )}

          {(result.outcome === "goal" || result.outcome === "perfectGoal") && (
            <>
              {/* Net glow burst */}
              <motion.circle
                cx={result.destination.position.x}
                cy={result.destination.position.y}
                r="30"
                fill={
                  result.outcome === "perfectGoal" ? COLORS.lime : COLORS.cyan
                }
                opacity="0.55"
                initial={{ scale: 0.1 }}
                animate={{ scale: [0.1, 2.4], opacity: [0.7, 0] }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                style={{
                  filter: "blur(6px)",
                  transformOrigin: `${result.destination.position.x}px ${result.destination.position.y}px`,
                }}
              />
              {/* Spark lines */}
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i / 8) * Math.PI * 2;
                const x2 = result.destination.position.x + Math.cos(angle) * 40;
                const y2 = result.destination.position.y + Math.sin(angle) * 40;
                return (
                  <motion.line
                    key={i}
                    x1={result.destination.position.x}
                    y1={result.destination.position.y}
                    x2={x2}
                    y2={y2}
                    stroke={
                      result.outcome === "perfectGoal"
                        ? COLORS.lime
                        : COLORS.cyan
                    }
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: [1, 0] }}
                    transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
                  />
                );
              })}
            </>
          )}
        </motion.g>
      )}
    </AnimatePresence>
  );
}
