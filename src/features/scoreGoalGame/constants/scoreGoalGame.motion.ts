import type { Transition, Variants } from "framer-motion";

export const easings = {
  /** crisp game-feel snap */
  snap: [0.2, 0.9, 0.25, 1.05] as [number, number, number, number],
  /** ball flight */
  flight: [0.32, 0.04, 0.18, 1] as [number, number, number, number],
  /** soft entrance */
  soft: [0.4, 0.0, 0.2, 1] as [number, number, number, number],
};

export const idleBreath: Variants = {
  idle: {
    y: [0, -3, 0],
    transition: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
  },
};

export const overlayMotion = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
  transition: { duration: 0.32, ease: easings.soft } satisfies Transition,
};

export const popMotion = {
  initial: { opacity: 0, scale: 0.6, y: 18 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.8, y: -8 },
  transition: { duration: 0.45, ease: easings.snap } satisfies Transition,
};
