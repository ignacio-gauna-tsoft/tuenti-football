import { AnimatePresence, motion } from "framer-motion";
import styles from "./ResultOverlay.module.css";
import { COPY } from "../../constants/scoreGoalGame.copy";
import { TrophyBadgeSvg } from "../../assets/svg/TrophyBadgeSvg";
import type { ShotOutcome } from "../../types/scoreGoalGame.types";

interface ResultOverlayProps {
  visible: boolean;
  outcome: ShotOutcome | null;
  onReplay: () => void;
  onExit: () => void;
}

const accentByOutcome: Record<ShotOutcome, string> = {
  perfectGoal: "gold",
  goal: "cyan",
  saved: "magenta",
  post: "gold",
  crossbar: "gold",
  miss: "cool",
};

export function ResultOverlay({
  visible,
  outcome,
  onReplay,
  onExit,
}: ResultOverlayProps) {
  const copy = outcome ? COPY.results[outcome] : null;
  const badge = outcome ? COPY.badges[outcome] : "";
  const accent = outcome ? accentByOutcome[outcome] : "cool";

  return (
    <AnimatePresence>
      {visible && outcome && copy && (
        <motion.div
          className={styles.overlay}
          data-accent={accent}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className={styles.backdrop} />

          <motion.div
            className={styles.panel}
            initial={{ y: 40, opacity: 0, scale: 0.92 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.9, 0.25, 1.05] }}
          >
            {outcome === "perfectGoal" && (
              <motion.div
                className={styles.trophy}
                initial={{ scale: 0.4, rotate: -25, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{
                  delay: 0.1,
                  duration: 0.6,
                  ease: [0.2, 0.9, 0.25, 1.05],
                }}
              >
                <TrophyBadgeSvg width={110} height={110} />
              </motion.div>
            )}

            <motion.span
              className={styles.badge}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              {badge}
            </motion.span>

            <motion.h2
              className={styles.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
            >
              {copy.title}
            </motion.h2>

            <motion.p
              className={styles.sub}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.45 }}
            >
              {copy.sub}
            </motion.p>

            <motion.div
              className={styles.actions}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.45 }}
            >
              <motion.button
                type="button"
                className={styles.primary}
                onClick={onReplay}
                whileTap={{ scale: 0.96 }}
                whileHover={{ scale: 1.03 }}
              >
                {COPY.replay}
              </motion.button>
              <button
                type="button"
                className={styles.secondary}
                onClick={onExit}
              >
                {COPY.exitDemo}
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
