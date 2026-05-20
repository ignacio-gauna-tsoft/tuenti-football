import { AnimatePresence, motion } from "framer-motion";
import styles from "./StartOverlay.module.css";
import { COPY } from "../../constants/scoreGoalGame.copy";

interface StartOverlayProps {
  visible: boolean;
  onStart: () => void;
}

export function StartOverlay({ visible, onStart }: StartOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className={styles.panel}
            initial={{ y: 30, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -10, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.9, 0.25, 1.05] }}
          >
            <motion.span
              className={styles.eyebrow}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Tuenti · Oráculo
            </motion.span>
            <motion.h1
              className={styles.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              {COPY.intro.headline}
            </motion.h1>
            <motion.p
              className={styles.sub}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.5 }}
            >
              {COPY.intro.sub}
            </motion.p>
            <motion.button
              className={styles.cta}
              type="button"
              onClick={onStart}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.45 }}
              whileTap={{ scale: 0.96 }}
              whileHover={{ scale: 1.03 }}
            >
              <span>{COPY.intro.cta}</span>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </motion.button>
            <motion.span
              className={styles.hint}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Arrastrá · Soltá · Clavala
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
