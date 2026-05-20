import { AnimatePresence, motion } from "framer-motion";
import styles from "./ShotInstruction.module.css";
import { COPY } from "../../constants/scoreGoalGame.copy";
import type { GamePhase } from "../../types/scoreGoalGame.types";

interface ShotInstructionProps {
  phase: GamePhase;
}

export function ShotInstruction({ phase }: ShotInstructionProps) {
  const text =
    phase === "ready"
      ? COPY.ready
      : phase === "aiming"
        ? COPY.aiming
        : phase === "shooting"
          ? COPY.shooting
          : null;
  return (
    <AnimatePresence mode="wait">
      {text && (
        <motion.div
          key={text}
          className={styles.instruction}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
        >
          {text}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
