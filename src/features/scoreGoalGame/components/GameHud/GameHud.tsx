import { motion } from "framer-motion";
import styles from "./GameHud.module.css";
import { COPY } from "../../constants/scoreGoalGame.copy";
import type { GamePhase } from "../../types/scoreGoalGame.types";

interface GameHudProps {
  phase: GamePhase;
  goalsScored: number;
  attempts: number;
}

export function GameHud({ phase, goalsScored, attempts }: GameHudProps) {
  if (phase === "intro") return null;
  return (
    <motion.header
      className={styles.hud}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 }}
    >
      <div className={styles.brand}>
        <span className={styles.dot} />
        <span className={styles.brandText}>{COPY.title}</span>
      </div>
      <div className={styles.score} aria-live="polite">
        <div className={styles.scoreItem}>
          <span className={styles.scoreLabel}>Goles</span>
          <span className={styles.scoreValue}>{goalsScored}</span>
        </div>
        <span className={styles.divider}>·</span>
        <div className={styles.scoreItem}>
          <span className={styles.scoreLabel}>Intentos</span>
          <span className={styles.scoreValue}>{attempts}</span>
        </div>
      </div>
    </motion.header>
  );
}
